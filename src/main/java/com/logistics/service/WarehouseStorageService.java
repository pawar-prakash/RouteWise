package com.logistics.service;

import com.logistics.model.Shipment;
import com.logistics.model.Warehouse;
import com.logistics.model.WarehouseStorage;
import com.logistics.repository.ShipmentRepository;
import com.logistics.repository.WarehouseRepository;
import com.logistics.repository.WarehouseStorageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class WarehouseStorageService {
    
    @Autowired
    private WarehouseStorageRepository warehouseStorageRepository;
    
    public List<WarehouseStorage> getAllWarehouseStorages() {
        return warehouseStorageRepository.findAll();
    }
    
    public WarehouseStorage getWarehouseStorageById(Long id) {
        return warehouseStorageRepository.findById(id).orElse(null);
    }
    
    public WarehouseStorage createWarehouseStorage(WarehouseStorage warehouseStorage) {

        // Validate shipment
        Long shipmentId = warehouseStorage.getShipment().getId();
        Shipment shipment = shipmentRepository.findById(shipmentId)
                .orElseThrow(() -> new RuntimeException("Shipment not found"));

        // Validate warehouse
        Long warehouseId = warehouseStorage.getWarehouse().getId();
        Warehouse warehouse = warehouseRepository.findById(warehouseId)
                .orElseThrow(() -> new RuntimeException("Warehouse not found"));

        // Set managed entities
        warehouseStorage.setShipment(shipment);
        warehouseStorage.setWarehouse(warehouse);
        warehouseStorage.setStorageStatus("pending");

        WarehouseStorage saved = warehouseStorageRepository.save(warehouseStorage);
        // No space adjustment on pending — only when owner marks as stored
        return saved;
    }

    private void recalculateAvailableSpace(Warehouse warehouse) {
        // No-op: available space is managed by delta adjustments and manual owner edits
    }

    private void adjustAvailableSpace(Warehouse warehouse, double delta) {
        if (warehouse == null) return;
        Warehouse fresh = warehouseRepository.findById(warehouse.getId()).orElse(null);
        if (fresh == null) return;
        double current = fresh.getAvailableSpace() != null ? fresh.getAvailableSpace() : 0;
        double capacity = fresh.getCapacity() != null ? fresh.getCapacity() : Double.MAX_VALUE;
        fresh.setAvailableSpace(Math.max(0, Math.min(capacity, current + delta)));
        warehouseRepository.save(fresh);
    }

    private void syncWarehouseSpace(Warehouse warehouse, String oldStatus, String newStatus, Double volume) {
        if (volume == null || volume <= 0) return;
        // Deduct space when goods are physically stored
        if (!"stored".equals(oldStatus) && "stored".equals(newStatus)) {
            adjustAvailableSpace(warehouse, -volume);
        }
        // Restore space when goods leave storage
        if ("stored".equals(oldStatus) && ("retrieved".equals(newStatus) || "cancelled".equals(newStatus))) {
            adjustAvailableSpace(warehouse, +volume);
        }
    }
    
    public WarehouseStorage updateWarehouseStorage(Long id, WarehouseStorage storageDetails) {
        Optional<WarehouseStorage> storageOptional = warehouseStorageRepository.findById(id);
        if (storageOptional.isPresent()) {
            WarehouseStorage storage = storageOptional.get();
            String oldStatus = storage.getStorageStatus();
            String newStatus = storageDetails.getStorageStatus();
            Double volume = storage.getShipment() != null ? storage.getShipment().getVolume() : null;
            storage.setStorageStartDate(storageDetails.getStorageStartDate());
            storage.setStorageEndDate(storageDetails.getStorageEndDate());
            storage.setStorageStatus(newStatus);
            storage.setStorageLocation(storageDetails.getStorageLocation());
            storage.setStorageFee(storageDetails.getStorageFee());
            WarehouseStorage saved = warehouseStorageRepository.save(storage);
            if (newStatus != null && !newStatus.equals(oldStatus)) {
                syncWarehouseSpace(storage.getWarehouse(), oldStatus, newStatus, volume);
                syncShipmentStatusForStorage(saved, newStatus);
            }
            return saved;
        }
        return null;
    }
    
    @Autowired
    private ShipmentRepository shipmentRepository;

    private void syncShipmentStatusForStorage(WarehouseStorage storage, String newStorageStatus) {
        if (storage.getShipment() == null) return;
        Shipment shipment = shipmentRepository.findById(storage.getShipment().getId()).orElse(null);
        if (shipment == null) return;
        if (newStorageStatus.equals("stored")) {
            shipment.setStatus("stored");
        } else if (newStorageStatus.equals("approved")) {
            // approved = request accepted, shipment not yet physically stored
            // no shipment status change needed
        } else if (newStorageStatus.equals("retrieved") || newStorageStatus.equals("cancelled")) {
            // Only reset if it was stored — don't override transport statuses
            if ("stored".equals(shipment.getStatus())) {
                shipment.setStatus("delivered");
            }
        }
        shipmentRepository.save(shipment);
    }

    @Autowired
    private WarehouseRepository warehouseRepository;
    
    
    
    public void deleteWarehouseStorage(Long id) {
        WarehouseStorage storage = warehouseStorageRepository.findById(id).orElse(null);
        if (storage != null && "stored".equals(storage.getStorageStatus())) {
            Double volume = storage.getShipment() != null
                ? shipmentRepository.findById(storage.getShipment().getId())
                    .map(s -> s.getVolume()).orElse(null)
                : null;
            warehouseStorageRepository.deleteById(id);
            if (volume != null) adjustAvailableSpace(storage.getWarehouse(), +volume);
        } else {
            warehouseStorageRepository.deleteById(id);
        }
    }
    
    public List<WarehouseStorage> getStorageByUserId(Long userId) {
        return warehouseStorageRepository.findByShipmentUserId(userId);
    }

    public List<WarehouseStorage> getStorageByOperatorId(Long operatorId) {
        return warehouseStorageRepository.findByWarehouseOperatorId(operatorId);
    }

    public WarehouseStorage updateStorageStatus(Long id, String newStatus) {
        WarehouseStorage storage = warehouseStorageRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Storage record not found"));
        String oldStatus = storage.getStorageStatus();
        Double volume = storage.getShipment() != null
            ? shipmentRepository.findById(storage.getShipment().getId())
                .map(s -> s.getVolume()).orElse(null)
            : null;
        storage.setStorageStatus(newStatus);
        WarehouseStorage saved = warehouseStorageRepository.save(storage);
        syncWarehouseSpace(storage.getWarehouse(), oldStatus, newStatus, volume);
        syncShipmentStatusForStorage(saved, newStatus);
        return saved;
    }

    public List<WarehouseStorage> getWarehouseStoragesByShipmentId(Long shipmentId) {
        return warehouseStorageRepository.findByShipmentId(shipmentId);
    }
    
    public List<WarehouseStorage> getWarehouseStoragesByWarehouseId(Long warehouseId) {
        return warehouseStorageRepository.findByWarehouseId(warehouseId);
    }
    
    public List<WarehouseStorage> getWarehouseStoragesByStatus(String status) {
        return warehouseStorageRepository.findByStorageStatus(status);
    }
}
