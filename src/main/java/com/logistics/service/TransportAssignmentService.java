package com.logistics.service;

import com.logistics.model.TransportAssignment;
import com.logistics.model.Truck;
import com.logistics.model.Shipment;
import com.logistics.repository.TransportAssignmentRepository;
import com.logistics.repository.TruckRepository;
import com.logistics.repository.ShipmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TransportAssignmentService {
    
    @Autowired
    private TransportAssignmentRepository transportAssignmentRepository;

    @Autowired
    private TruckRepository truckRepository;

    @Autowired
    private ShipmentRepository shipmentRepository;

    private void setTruckStatus(Truck truck, String status) {
        if (truck == null || truck.getId() == null) return;
        // Reload from DB to avoid overwriting NOT NULL fields with nulls
        truckRepository.findById(truck.getId()).ifPresent(t -> {
            t.setStatus(status);
            truckRepository.save(t);
        });
    }

    private void setShipmentStatus(Shipment shipment, String status) {
        if (shipment == null || shipment.getId() == null) return;
        shipmentRepository.findById(shipment.getId()).ifPresent(s -> {
            s.setStatus(status);
            shipmentRepository.save(s);
        });
    }
    
    public List<TransportAssignment> getAllTransportAssignments() {
        return transportAssignmentRepository.findAll();
    }
    
    public TransportAssignment getTransportAssignmentById(Long id) {
        return transportAssignmentRepository.findById(id).orElse(null);
    }
    
    public TransportAssignment createTransportAssignment(TransportAssignment transportAssignment) {
        Long shipmentId = transportAssignment.getShipment().getId();
        TransportAssignment existing = transportAssignmentRepository.findByShipmentId(shipmentId).orElse(null);
        if (existing != null) {
            existing.setTruck(transportAssignment.getTruck());
            existing.setDriverName(transportAssignment.getDriverName());
            existing.setDriverContact(transportAssignment.getDriverContact());
            existing.setEstimatedDelivery(transportAssignment.getEstimatedDelivery());
            existing.setAssignmentStatus("in_progress");
            TransportAssignment saved = transportAssignmentRepository.save(existing);
            setTruckStatus(saved.getTruck(), "in_transit");
            setShipmentStatus(saved.getShipment(), "in_transit");
            return saved;
        }
        TransportAssignment saved = transportAssignmentRepository.save(transportAssignment);
        saved.setAssignmentStatus("in_progress");
        saved = transportAssignmentRepository.save(saved);
        setTruckStatus(saved.getTruck(), "in_transit");
        setShipmentStatus(saved.getShipment(), "in_transit");
        return saved;
    }
    
    public TransportAssignment updateTransportAssignment(Long id, TransportAssignment assignmentDetails) {
        Optional<TransportAssignment> assignmentOptional = transportAssignmentRepository.findById(id);
        if (assignmentOptional.isPresent()) {
            TransportAssignment assignment = assignmentOptional.get();
            String oldStatus = assignment.getAssignmentStatus();
            if (assignmentDetails.getAssignedDate() != null) assignment.setAssignedDate(assignmentDetails.getAssignedDate());
            if (assignmentDetails.getEstimatedDelivery() != null) assignment.setEstimatedDelivery(assignmentDetails.getEstimatedDelivery());
            if (assignmentDetails.getActualDelivery() != null) assignment.setActualDelivery(assignmentDetails.getActualDelivery());
            if (assignmentDetails.getAssignmentStatus() != null) assignment.setAssignmentStatus(assignmentDetails.getAssignmentStatus());
            if (assignmentDetails.getDriverName() != null) assignment.setDriverName(assignmentDetails.getDriverName());
            if (assignmentDetails.getDriverContact() != null) assignment.setDriverContact(assignmentDetails.getDriverContact());
            TransportAssignment saved = transportAssignmentRepository.save(assignment);
            String newStatus = saved.getAssignmentStatus();
            if (newStatus != null && !newStatus.equals(oldStatus)) {
                if (newStatus.equals("completed")) {
                    saved.setActualDelivery(java.time.LocalDateTime.now());
                    transportAssignmentRepository.save(saved);
                    setTruckStatus(saved.getTruck(), "available");
                    setShipmentStatus(saved.getShipment(), "delivered");
                } else if (newStatus.equals("cancelled")) {
                    setTruckStatus(saved.getTruck(), "available");
                    setShipmentStatus(saved.getShipment(), "cancelled");
                } else if (newStatus.equals("in_progress")) {
                    setTruckStatus(saved.getTruck(), "in_transit");
                    setShipmentStatus(saved.getShipment(), "in_transit");
                } else if (newStatus.equals("assigned")) {
                    setTruckStatus(saved.getTruck(), "in_transit");
                    setShipmentStatus(saved.getShipment(), "assigned");
                }
            }
            return saved;
        }
        return null;
    }
    
    public void deleteTransportAssignment(Long id) {
        transportAssignmentRepository.deleteById(id);
    }
    
    public TransportAssignment getTransportAssignmentByShipmentId(Long shipmentId) {
        return transportAssignmentRepository.findByShipmentId(shipmentId).orElse(null);
    }
    
    public List<TransportAssignment> getTransportAssignmentsByTruckId(Long truckId) {
        return transportAssignmentRepository.findByTruckId(truckId);
    }
    
    public List<TransportAssignment> getTransportAssignmentsByStatus(String status) {
        return transportAssignmentRepository.findByAssignmentStatus(status);
    }

    public List<TransportAssignment> getTransportAssignmentsByUserId(Long userId) {
        return transportAssignmentRepository.findByShipmentUserId(userId);
    }

    public List<TransportAssignment> getTransportAssignmentsByProviderId(Long providerId) {
        return transportAssignmentRepository.findByTruckTransportProviderId(providerId);
    }
}
