package com.logistics.model;


import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "transport_providers")
public class TransportProvider {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @OneToOne
    @JoinColumn(name = "operator_id", nullable = false, unique = true)
    @JsonIgnoreProperties({"warehouses", "transportProvider"})
    private Operator operator;
    
    @Column(nullable = false)
    private String providerType; // "truck_company" or "individual_driver"
    
    private String fleetSize;
    
    private String operatingRegions;

    private Double pricePerKm;

    private Double minCapacityTons;

    private Double maxCapacityTons;

    private Double maxVolumeCubicM;
    
    @OneToMany(mappedBy = "transportProvider", cascade = CascadeType.ALL)
    private List<Truck> trucks;
    
    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(nullable = false)
    private LocalDateTime updatedAt;

	public TransportProvider() {
		super();
		// TODO Auto-generated constructor stub
	}

	public TransportProvider(Long id, Operator operator, String providerType, String fleetSize, String operatingRegions,
			List<Truck> trucks, LocalDateTime createdAt, LocalDateTime updatedAt) {
		super();
		this.id = id;
		this.operator = operator;
		this.providerType = providerType;
		this.fleetSize = fleetSize;
		this.operatingRegions = operatingRegions;
		this.trucks = trucks;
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

	public String getProviderType() {
		return providerType;
	}

	public void setProviderType(String providerType) {
		this.providerType = providerType;
	}

	public String getFleetSize() {
		return fleetSize;
	}

	public void setFleetSize(String fleetSize) {
		this.fleetSize = fleetSize;
	}

	public String getOperatingRegions() {
		return operatingRegions;
	}

	public void setOperatingRegions(String operatingRegions) {
		this.operatingRegions = operatingRegions;
	}

	public Double getPricePerKm() {
		return pricePerKm;
	}

	public void setPricePerKm(Double pricePerKm) {
		this.pricePerKm = pricePerKm;
	}

	public Double getMinCapacityTons() {
		return minCapacityTons;
	}

	public void setMinCapacityTons(Double minCapacityTons) {
		this.minCapacityTons = minCapacityTons;
	}

	public Double getMaxCapacityTons() {
		return maxCapacityTons;
	}

	public void setMaxCapacityTons(Double maxCapacityTons) {
		this.maxCapacityTons = maxCapacityTons;
	}

	public Double getMaxVolumeCubicM() {
		return maxVolumeCubicM;
	}

	public void setMaxVolumeCubicM(Double maxVolumeCubicM) {
		this.maxVolumeCubicM = maxVolumeCubicM;
	}

	public List<Truck> getTrucks() {
		return trucks;
	}

	public void setTrucks(List<Truck> trucks) {
		this.trucks = trucks;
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
		return "TransportProvider [id=" + id + ", operator=" + operator + ", providerType=" + providerType
				+ ", fleetSize=" + fleetSize + ", operatingRegions=" + operatingRegions + ", trucks=" + trucks
				+ ", createdAt=" + createdAt + ", updatedAt=" + updatedAt + "]";
	}
    
    
    
    
}
