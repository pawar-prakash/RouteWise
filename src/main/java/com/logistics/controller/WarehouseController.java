package com.logistics.controller;

import com.logistics.model.Warehouse;
import com.logistics.service.WarehouseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/warehouses")
public class WarehouseController {
    
    @Autowired
    private WarehouseService warehouseService;
    
    @GetMapping
    public List<Warehouse> getAllWarehouses() {
        return warehouseService.getAllWarehouses();
    }
    
    @GetMapping("/{id}")
    public Warehouse getWarehouseById(@PathVariable Long id) {
        return warehouseService.getWarehouseById(id);
    }
    
    @PostMapping
    public Warehouse createWarehouse(@RequestBody Warehouse warehouse) {
        System.out.println("WAREHOUSE OBJECT: " + warehouse);
        System.out.println("OPERATOR: " + warehouse.getOperator());
        return warehouseService.createWarehouse(warehouse);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> updateWarehouse(@PathVariable Long id, @RequestBody java.util.Map<String, Object> body) {
        try {
            Warehouse details = new Warehouse();
            if (body.get("name") != null) details.setName(body.get("name").toString());
            if (body.get("location") != null) details.setLocation(body.get("location").toString());
            if (body.get("capacity") != null) details.setCapacity(Double.parseDouble(body.get("capacity").toString()));
            if (body.get("availableSpace") != null) details.setAvailableSpace(Double.parseDouble(body.get("availableSpace").toString()));
            if (body.get("warehouseType") != null) details.setWarehouseType(body.get("warehouseType").toString());
            if (body.get("pricePerVolume") != null) details.setPricePerVolume(Double.parseDouble(body.get("pricePerVolume").toString()));
            return ResponseEntity.ok(warehouseService.updateWarehouse(id, details));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @DeleteMapping("/{id}")
    public void deleteWarehouse(@PathVariable Long id) {
        warehouseService.deleteWarehouse(id);
    }

    @GetMapping("/operator/{operatorId}")
    public List<Warehouse> getByOperatorId(@PathVariable Long operatorId) {
        return warehouseService.getWarehousesByOperatorId(operatorId);
    }

    @PostMapping("/{id}/recalculate")
    public Warehouse recalculate(@PathVariable Long id) {
        return warehouseService.recalculateAvailableSpace(id);
    }

    @GetMapping("/{id}/space")
    public Warehouse getWithRecalculation(@PathVariable Long id) {
        return warehouseService.recalculateAvailableSpace(id);
    }
}
