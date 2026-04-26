package com.logistics.controller;

import com.logistics.model.WarehouseStorage;
import com.logistics.service.WarehouseStorageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/warehouse-storages")
public class WarehouseStorageController {
    
    @Autowired
    private WarehouseStorageService warehouseStorageService;
    
    @GetMapping
    public List<WarehouseStorage> getAllWarehouseStorages() {
        return warehouseStorageService.getAllWarehouseStorages();
    }
    
    @GetMapping("/{id}")
    public WarehouseStorage getWarehouseStorageById(@PathVariable Long id) {
        return warehouseStorageService.getWarehouseStorageById(id);
    }
    
    @PostMapping
    public ResponseEntity<?> createWarehouseStorage(@RequestBody WarehouseStorage warehouseStorage) {
        try {
            return ResponseEntity.ok(warehouseStorageService.createWarehouseStorage(warehouseStorage));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @PutMapping("/{id}")
    public WarehouseStorage updateWarehouseStorage(@PathVariable Long id, @RequestBody WarehouseStorage warehouseStorage) {
        return warehouseStorageService.updateWarehouseStorage(id, warehouseStorage);
    }
    
    @DeleteMapping("/{id}")
    public void deleteWarehouseStorage(@PathVariable Long id) {
        warehouseStorageService.deleteWarehouseStorage(id);
    }

    @GetMapping("/user/{userId}")
    public List<WarehouseStorage> getByUserId(@PathVariable Long userId) {
        return warehouseStorageService.getStorageByUserId(userId);
    }

    @GetMapping("/operator/{operatorId}")
    public List<WarehouseStorage> getByOperatorId(@PathVariable Long operatorId) {
        return warehouseStorageService.getStorageByOperatorId(operatorId);
    }

    @PatchMapping("/{id}/status")
    public WarehouseStorage updateStatus(@PathVariable Long id, @RequestBody java.util.Map<String, String> body) {
        return warehouseStorageService.updateStorageStatus(id, body.get("status"));
    }
}
