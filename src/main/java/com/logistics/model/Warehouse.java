package com.logistics.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "warehouses")
public class Warehouse {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "operator_id", nullable = false)
    @JsonIgnoreProperties({"transportProvider", "warehouses"})
    private Operator operator;
    
    @Column(nullable = false)
    private String name;
    
    @Column(nullable = false)
    private String location;
    
    private Double capacity; // in cubic meters
    
    private Double availableSpace;
    
    private String warehouseType; // "cold_storage", "dry_storage" etc.

    private Double pricePerVolume; // price per cubic meter (m³)
    
    @OneToMany(mappedBy = "warehouse", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<WarehouseStorage> warehouseStorages;
    
    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(nullable = false)
    private LocalDateTime updatedAt;

	public Warehouse() {
		super();
		// TODO Auto-generated constructor stub
	}

	public Warehouse(Long id, Operator operator, String name, String location, Double capacity, Double availableSpace,
			String warehouseType, List<WarehouseStorage> warehouseStorages, LocalDateTime createdAt,
			LocalDateTime updatedAt) {
		super();
		this.id = id;
		this.operator = operator;
		this.name = name;
		this.location = location;
		this.capacity = capacity;
		this.availableSpace = availableSpace;
		this.warehouseType = warehouseType;
		this.warehouseStorages = warehouseStorages;
		this.createdAt = createdAt;
		this.updatedAt = updatedAt;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public Operator getOperator() {
		return operator;
	}

	public void setOperator(Operator operator) {
		this.operator = operator;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getLocation() {
		return location;
	}

	public void setLocation(String location) {
		this.location = location;
	}

	public Double getCapacity() {
		return capacity;
	}

	public void setCapacity(Double capacity) {
		this.capacity = capacity;
	}

	public Double getAvailableSpace() {
		return availableSpace;
	}

	public void setAvailableSpace(Double availableSpace) {
		this.availableSpace = availableSpace;
	}

	public String getWarehouseType() {
		return warehouseType;
	}

	public void setWarehouseType(String warehouseType) {
		this.warehouseType = warehouseType;
	}

	public Double getPricePerVolume() {
		return pricePerVolume;
	}

	public void setPricePerVolume(Double pricePerVolume) {
		this.pricePerVolume = pricePerVolume;
	}

	public List<WarehouseStorage> getWarehouseStorages() {
		return warehouseStorages;
	}

	public void setWarehouseStorages(List<WarehouseStorage> warehouseStorages) {
		this.warehouseStorages = warehouseStorages;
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
		return "Warehouse [id=" + id + ", operator=" + operator + ", name=" + name + ", location=" + location
				+ ", capacity=" + capacity + ", availableSpace=" + availableSpace + ", warehouseType=" + warehouseType
				+ ", warehouseStorages=" + warehouseStorages + ", createdAt=" + createdAt + ", updatedAt=" + updatedAt
				+ "]";
	}
    
    
    
    
    
    
}
