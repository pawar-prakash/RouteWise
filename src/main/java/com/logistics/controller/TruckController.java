package com.logistics.controller;

import com.logistics.model.Truck;
import com.logistics.service.TruckService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/trucks")
public class TruckController {
    
    @Autowired
    private TruckService truckService;
    
    @GetMapping
    public List<Truck> getAllTrucks() {
        return truckService.getAllTrucks();
    }
    
    @GetMapping("/{id}")
    public Truck getTruckById(@PathVariable Long id) {
        return truckService.getTruckById(id);
    }
    
    @PostMapping
    public ResponseEntity<?> createTruck(@RequestBody Truck truck) {
        try {
            return ResponseEntity.ok(truckService.createTruck(truck));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(409).body(e.getMessage());
        }
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> updateTruck(@PathVariable Long id, @RequestBody Truck truck) {
        try {
            Truck updated = truckService.updateTruck(id, truck);
            return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(409).body(e.getMessage());
        }
    }
    
    @DeleteMapping("/{id}")
    public void deleteTruck(@PathVariable Long id) {
        truckService.deleteTruck(id);
    }
    
    @GetMapping("/provider/{transportProviderId}")
    public List<Truck> getTrucksByTransportProviderId(@PathVariable Long transportProviderId) {
        return truckService.getTrucksByTransportProviderId(transportProviderId);
    }
    
    @GetMapping("/status/{status}")
    public List<Truck> getTrucksByStatus(@PathVariable String status) {
        return truckService.getTrucksByStatus(status);
    }
}
