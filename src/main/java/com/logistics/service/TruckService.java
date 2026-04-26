package com.logistics.service;

import com.logistics.model.Truck;
import com.logistics.model.TransportProvider;
import com.logistics.repository.TruckRepository;
import com.logistics.repository.TransportProviderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TruckService {
    
    @Autowired
    private TruckRepository truckRepository;

    @Autowired
    private TransportProviderRepository transportProviderRepository;

    private void syncFleetSize(Long providerId) {
        if (providerId == null) return;
        transportProviderRepository.findById(providerId).ifPresent(tp -> {
            int count = truckRepository.findByTransportProviderId(providerId).size();
            tp.setFleetSize(String.valueOf(count));
            transportProviderRepository.save(tp);
        });
    }
    
    public List<Truck> getAllTrucks() {
        return truckRepository.findAll();
    }
    
    public Truck getTruckById(Long id) {
        return truckRepository.findById(id).orElse(null);
    }
    
    public Truck createTruck(Truck truck) {
        if (truckRepository.findByLicensePlate(truck.getLicensePlate()).isPresent()) {
            throw new IllegalArgumentException("A truck with license plate '" + truck.getLicensePlate() + "' already exists");
        }
        Truck saved = truckRepository.save(truck);
        if (saved.getTransportProvider() != null) syncFleetSize(saved.getTransportProvider().getId());
        return saved;
    }
    
    public Truck updateTruck(Long id, Truck truckDetails) {
        Optional<Truck> truckOptional = truckRepository.findById(id);
        if (truckOptional.isPresent()) {
            Truck truck = truckOptional.get();
            if (truckDetails.getLicensePlate() != null) {
                Optional<Truck> existing = truckRepository.findByLicensePlate(truckDetails.getLicensePlate());
                if (existing.isPresent() && !existing.get().getId().equals(id)) {
                    throw new IllegalArgumentException("A truck with license plate '" + truckDetails.getLicensePlate() + "' already exists");
                }
                truck.setLicensePlate(truckDetails.getLicensePlate());
            }
            if (truckDetails.getTruckType() != null) truck.setTruckType(truckDetails.getTruckType());
            if (truckDetails.getCapacity() != null) truck.setCapacity(truckDetails.getCapacity());
            if (truckDetails.getStatus() != null) truck.setStatus(truckDetails.getStatus());
            if (truckDetails.getCurrentLocation() != null) truck.setCurrentLocation(truckDetails.getCurrentLocation());
            return truckRepository.save(truck);
        }
        return null;
    }
    
    public void deleteTruck(Long id) {
        Truck truck = truckRepository.findById(id).orElse(null);
        Long providerId = (truck != null && truck.getTransportProvider() != null) ? truck.getTransportProvider().getId() : null;
        truckRepository.deleteById(id);
        syncFleetSize(providerId);
    }
    
    public List<Truck> getTrucksByTransportProviderId(Long transportProviderId) {
        return truckRepository.findByTransportProviderId(transportProviderId);
    }
    
    public List<Truck> getTrucksByStatus(String status) {
        return truckRepository.findByStatus(status);
    }
}
