package com.logistics.controller;

import com.logistics.model.TransportAssignment;
import com.logistics.service.TransportAssignmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/transport-assignments")
public class TransportAssignmentController {
    
    @Autowired
    private TransportAssignmentService transportAssignmentService;
    
    @GetMapping
    public List<TransportAssignment> getAllTransportAssignments() {
        return transportAssignmentService.getAllTransportAssignments();
    }
    
    @GetMapping("/{id}")
    public TransportAssignment getTransportAssignmentById(@PathVariable Long id) {
        return transportAssignmentService.getTransportAssignmentById(id);
    }
    
    @PostMapping
    public ResponseEntity<?> createTransportAssignment(@RequestBody TransportAssignment transportAssignment) {
        try {
            return ResponseEntity.ok(transportAssignmentService.createTransportAssignment(transportAssignment));
        } catch (Exception e) {
            String msg = e.getMessage() != null && e.getMessage().contains("Duplicate") 
                ? "This shipment already has a transport assignment" 
                : e.getMessage();
            return ResponseEntity.badRequest().body(msg);
        }
    }
    
    @PutMapping("/{id}")
    public TransportAssignment updateTransportAssignment(@PathVariable Long id, @RequestBody TransportAssignment transportAssignment) {
        return transportAssignmentService.updateTransportAssignment(id, transportAssignment);
    }
    
    @DeleteMapping("/{id}")
    public void deleteTransportAssignment(@PathVariable Long id) {
        transportAssignmentService.deleteTransportAssignment(id);
    }

    @GetMapping("/shipment/{shipmentId}")
    public TransportAssignment getByShipmentId(@PathVariable Long shipmentId) {
        return transportAssignmentService.getTransportAssignmentByShipmentId(shipmentId);
    }

    @GetMapping("/user/{userId}")
    public List<TransportAssignment> getByUserId(@PathVariable Long userId) {
        return transportAssignmentService.getTransportAssignmentsByUserId(userId);
    }

    @GetMapping("/provider/{providerId}")
    public List<TransportAssignment> getByProviderId(@PathVariable Long providerId) {
        return transportAssignmentService.getTransportAssignmentsByProviderId(providerId);
    }
}
