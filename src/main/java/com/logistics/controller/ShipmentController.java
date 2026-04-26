package com.logistics.controller;

import com.logistics.model.Shipment;
import com.logistics.service.ShipmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/shipments")
public class ShipmentController {
    
    @Autowired
    private ShipmentService shipmentService;
    
    @GetMapping
    public List<Shipment> getAllShipments() {
        return shipmentService.getAllShipments();
    }
    
    @GetMapping("/{id}")
    public Shipment getShipmentById(@PathVariable Long id) {
        return shipmentService.getShipmentById(id);
    }
    
    @PostMapping
    public Shipment createShipment(@RequestBody Shipment shipment) {
        return shipmentService.createShipment(shipment);
    }
    
    @PutMapping("/{id}")
    public Shipment updateShipment(@PathVariable Long id, @RequestBody Shipment shipment) {
        return shipmentService.updateShipment(id, shipment);
    }
    
    @DeleteMapping("/{id}")
    public void deleteShipment(@PathVariable Long id) {
        shipmentService.deleteShipment(id);
    }

    @GetMapping("/user/{userId}")
    public List<Shipment> getShipmentsByUser(@PathVariable Long userId) {
        return shipmentService.getShipmentsByUserId(userId);
    }

    @GetMapping("/track/{trackingNumber}")
    public Shipment trackShipment(@PathVariable String trackingNumber) {
        return shipmentService.getShipmentByTrackingNumber(trackingNumber);
    }

    @PatchMapping("/{id}/cancel")
    public Shipment cancelShipment(@PathVariable Long id, @RequestBody java.util.Map<String, String> body) {
        return shipmentService.cancelShipment(id, body.get("reason"));
    }

    @PatchMapping("/{id}/status")
    public Shipment updateStatus(@PathVariable Long id, @RequestBody java.util.Map<String, String> body) {
        return shipmentService.updateShipmentStatus(id, body.get("status"));
    }

    @GetMapping("/status/{status}")
    public List<Shipment> getByStatus(@PathVariable String status) {
        return shipmentService.getShipmentsByStatus(status);
    }
}
