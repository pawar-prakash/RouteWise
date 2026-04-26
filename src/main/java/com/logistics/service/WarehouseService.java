package com.logistics.service;

import com.logistics.model.Warehouse;
import com.logistics.model.WarehouseStorage;
import com.logistics.repository.WarehouseRepository;
import com.logistics.repository.WarehouseStorageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class WarehouseService {
    
    @Autowired
    private WarehouseRepository warehouseRepository;

    @Autowired
    private WarehouseStorageRepository warehouseStorageRepository;

    @Autowired
    private com.logistics.repository.ShipmentRepository shipmentRepository;
    
    public List<Warehouse> getAllWarehouses() {
        return warehouseRepository.findAll();
    }
    
    public Warehouse getWarehouseById(Long id) {
        return warehouseRepository.findById(id).orElse(null);
    }
    
    public Warehouse createWarehouse(Warehouse warehouse) {
        // Initialize availableSpace to full capacity on creation
        if (warehouse.getAvailableSpace() == null && warehouse.getCapacity() != null) {
            warehouse.setAvailableSpace(warehouse.getCapacity());
        }
        return warehouseRepository.save(warehouse);
    }
    
    public Warehouse updateWarehouse(Long id, Warehouse warehouseDetails) {
        Optional<Warehouse> warehouseOptional = warehouseRepository.findById(id);
        if (warehouseOptional.isPresent()) {
            Warehouse warehouse = warehouseOptional.get();
            warehouse.setName(warehouseDetails.getName());
            warehouse.setLocation(warehouseDetails.getLocation());
            warehouse.setCapacity(warehouseDetails.getCapacity());
            warehouse.setWarehouseType(warehouseDetails.getWarehouseType());
            if (warehouseDetails.getPricePerVolume() != null) warehouse.setPricePerVolume(warehouseDetails.getPricePerVolume());

            if (warehouseDetails.getAvailableSpace() != null) {
                // Calculate total volume currently stored in this warehouse
                double storedVolume = warehouseStorageRepository.findByWarehouseId(id)
                    .stream()
                    .filter(s -> "stored".equals(s.getStorageStatus()))
                    .mapToDouble(s -> {
                        if (s.getShipment() == null) return 0;
                        return shipmentRepository.findById(s.getShipment().getId())
                            .map(ship -> ship.getVolume() != null ? ship.getVolume() : 0.0)
                            .orElse(0.0);
                    })
                    .sum();
                double newAvailable = warehouseDetails.getAvailableSpace();
                double capacity = warehouse.getCapacity() != null ? warehouse.getCapacity() : Double.MAX_VALUE;
                // Available space cannot exceed capacity
                if (newAvailable > capacity) {
                    throw new RuntimeException(
                        "Available space (" + newAvailable + " m³) cannot exceed total capacity (" + capacity + " m³)."
                    );
                }
                // Available space cannot be less than stored volume (used space)
                double usedSpace = capacity - newAvailable;
                if (usedSpace < storedVolume) {
                    throw new RuntimeException(
                        "Available space cannot be set this high — " + storedVolume + " m³ is already occupied by stored goods. " +
                        "Maximum available space is " + (capacity - storedVolume) + " m³."
                    );
                }
                // Also: available space cannot be negative
                if (newAvailable < 0) {
                    throw new RuntimeException("Available space cannot be negative.");
                }
                warehouse.setAvailableSpace(newAvailable);
            }
            return warehouseRepository.save(warehouse);
        }
        return null;
    }

    public Warehouse recalculateAvailableSpace(Long id) {
        Warehouse warehouse = warehouseRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Warehouse not found"));
        double capacity = warehouse.getCapacity() != null ? warehouse.getCapacity() : 0;
        List<WarehouseStorage> active = warehouseStorageRepository.findByWarehouseId(id)
            .stream()
            .filter(s -> s.getStorageStatus() != null
                && s.getStorageStatus().equals("stored"))
            .toList();
        double usedSpace = active.stream()
            .mapToDouble(s -> {
                if (s.getShipment() == null) return 0;
                return shipmentRepository.findById(s.getShipment().getId())
                    .map(ship -> ship.getVolume() != null ? ship.getVolume() : 0.0)
                    .orElse(0.0);
            })
            .sum();
        warehouse.setAvailableSpace(Math.max(0, capacity - usedSpace));
        return warehouseRepository.save(warehouse);
    }
    
    public void deleteWarehouse(Long id) {
        warehouseRepository.deleteById(id);
    }
    
    public List<Warehouse> getWarehousesByOperatorId(Long operatorId) {
        return warehouseRepository.findByOperatorId(operatorId);
    }
    
    public List<Warehouse> getWarehousesByLocation(String location) {
        return warehouseRepository.findByLocation(location);
    }
}
