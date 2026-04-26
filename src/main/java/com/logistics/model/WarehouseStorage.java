package com.logistics.model;

import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import java.time.LocalDateTime;

@Entity
@Table(name = "warehouse_storages")
public class WarehouseStorage {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "shipment_id", nullable = false)
    @JsonIgnoreProperties({"warehouseStorages", "transportAssignment", "payment", "reviews"})
    private Shipment shipment;
    
    @ManyToOne
    @JoinColumn(name = "warehouse_id", nullable = false)
    @JsonIgnoreProperties({"warehouseStorages", "operator"})
    private Warehouse warehouse;
    
    private LocalDateTime storageStartDate;
    
    private LocalDateTime storageEndDate;
    
    @Column(nullable = false)
    private String storageStatus; // "stored", "retrieved"
    
    private String storageLocation; // specific location within warehouse
    
    private Double storageFee;
    
    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(nullable = false)
    private LocalDateTime updatedAt;

	public WarehouseStorage() {
		super();
		// TODO Auto-generated constructor stub
	}

	public WarehouseStorage(Long id, Shipment shipment, Warehouse warehouse, LocalDateTime storageStartDate,
			LocalDateTime storageEndDate, String storageStatus, String storageLocation, Double storageFee,
			LocalDateTime createdAt, LocalDateTime updatedAt) {
		super();
		this.id = id;
		this.shipment = shipment;
		this.warehouse = warehouse;
		this.storageStartDate = storageStartDate;
		this.storageEndDate = storageEndDate;
		this.storageStatus = storageStatus;
		this.storageLocation = storageLocation;
		this.storageFee = storageFee;
		this.createdAt = createdAt;
		this.updatedAt = updatedAt;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public Shipment getShipment() {
		return shipment;
	}

	public void setShipment(Shipment shipment) {
		this.shipment = shipment;
	}

	public Warehouse getWarehouse() {
		return warehouse;
	}

	public void setWarehouse(Warehouse warehouse) {
		this.warehouse = warehouse;
	}

	public LocalDateTime getStorageStartDate() {
		return storageStartDate;
	}

	public void setStorageStartDate(LocalDateTime storageStartDate) {
		this.storageStartDate = storageStartDate;
	}

	public LocalDateTime getStorageEndDate() {
		return storageEndDate;
	}

	public void setStorageEndDate(LocalDateTime storageEndDate) {
		this.storageEndDate = storageEndDate;
	}

	public String getStorageStatus() {
		return storageStatus;
	}

	public void setStorageStatus(String storageStatus) {
		this.storageStatus = storageStatus;
	}

	public String getStorageLocation() {
		return storageLocation;
	}

	public void setStorageLocation(String storageLocation) {
		this.storageLocation = storageLocation;
	}

	public Double getStorageFee() {
		return storageFee;
	}

	public void setStorageFee(Double storageFee) {
		this.storageFee = storageFee;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}

	public LocalDateTime getUpdatedAt() {
		return updatedAt;
	}

	public void setUpdatedAt(LocalDateTime updatedAt) {
		this.updatedAt = updatedAt;
	}

	@Override
	public String toString() {
		return "WarehouseStorage [id=" + id + ", shipment=" + shipment + ", warehouse=" + warehouse
				+ ", storageStartDate=" + storageStartDate + ", storageEndDate=" + storageEndDate + ", storageStatus="
				+ storageStatus + ", storageLocation=" + storageLocation + ", storageFee=" + storageFee + ", createdAt="
				+ createdAt + ", updatedAt=" + updatedAt + "]";
	}
    
    
    
    
}
