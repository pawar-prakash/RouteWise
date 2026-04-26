package com.logistics.service;

import com.logistics.model.Shipment;
import com.logistics.model.User;
import com.logistics.repository.ShipmentRepository;
import com.logistics.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ShipmentService {
    
    @Autowired
    private ShipmentRepository shipmentRepository;
    
    public List<Shipment> getAllShipments() {
        return shipmentRepository.findAll();
    }
    
    public Shipment getShipmentById(Long id) {
        return shipmentRepository.findById(id).orElse(null);
    }
    
    @Autowired
    private UserRepository userRepository;

    public Shipment createShipment(Shipment shipment) {
        if (shipment.getUser() != null && shipment.getUser().getId() != null) {
            User user = userRepository.findById(shipment.getUser().getId())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            shipment.setUser(user);
        }
        if (shipment.getStatus() == null || shipment.getStatus().isBlank()) {
            shipment.setStatus("transport_requested");
        }
        if (shipment.getTrackingNumber() == null || shipment.getTrackingNumber().isBlank()) {
            shipment.setTrackingNumber("TRK-" + System.currentTimeMillis());
        }
        return shipmentRepository.save(shipment);
    }
    
    public Shipment updateShipment(Long id, Shipment shipmentDetails) {
        Optional<Shipment> shipmentOptional = shipmentRepository.findById(id);
        if (shipmentOptional.isPresent()) {
            Shipment shipment = shipmentOptional.get();
            shipment.setTrackingNumber(shipmentDetails.getTrackingNumber());
            shipment.setOrigin(shipmentDetails.getOrigin());
            shipment.setDestination(shipmentDetails.getDestination());
            shipment.setWeight(shipmentDetails.getWeight());
            shipment.setVolume(shipmentDetails.getVolume());
            shipment.setCargoType(shipmentDetails.getCargoType());
            shipment.setStatus(shipmentDetails.getStatus());
            shipment.setPickupDate(shipmentDetails.getPickupDate());
            shipment.setDeliveryDate(shipmentDetails.getDeliveryDate());
            return shipmentRepository.save(shipment);
        }
        return null;
    }
    
    public void deleteShipment(Long id) {
        shipmentRepository.deleteById(id);
    }
    
    public List<Shipment> getShipmentsByUserId(Long userId) {
        return shipmentRepository.findByUserId(userId);
    }
    
    public Shipment getShipmentByTrackingNumber(String trackingNumber) {
        return shipmentRepository.findByTrackingNumber(trackingNumber).orElse(null);
    }

    public Shipment cancelShipment(Long id, String reason) {
        Shipment shipment = shipmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Shipment not found"));
        shipment.setStatus("cancelled");
        shipment.setCancellationReason(reason);
        return shipmentRepository.save(shipment);
    }

    public Shipment updateShipmentStatus(Long id, String status) {
        Shipment shipment = shipmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Shipment not found"));
        shipment.setStatus(status);
        return shipmentRepository.save(shipment);
    }
    
    public List<Shipment> getShipmentsByStatus(String status) {
        return shipmentRepository.findByStatus(status);
    }
}
