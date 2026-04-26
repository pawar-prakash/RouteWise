package com.logistics.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.logistics.model.WarehouseStorage;

import java.util.List;

@Repository
public interface WarehouseStorageRepository extends JpaRepository<WarehouseStorage, Long> {
    List<WarehouseStorage> findByShipmentId(Long shipmentId);
    List<WarehouseStorage> findByWarehouseId(Long warehouseId);
    List<WarehouseStorage> findByStorageStatus(String storageStatus);
    List<WarehouseStorage> findByShipmentUserId(Long userId);
    List<WarehouseStorage> findByWarehouseOperatorId(Long operatorId);
}
