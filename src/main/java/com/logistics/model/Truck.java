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
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "trucks")
public class Truck {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "transport_provider_id", nullable = false)
    @JsonIgnoreProperties({"operator", "trucks"})
    private TransportProvider transportProvider;
    
    @Column(nullable = false, unique = true)
    private String licensePlate;
    
    @Column(nullable = false)
    private String truckType;
    
    private Double capacity; // in tons
    
    private String status; // "available", "in_transit", "maintenance"
    
    private String currentLocation;
    
    @OneToMany(mappedBy = "truck", cascade = CascadeType.ALL)
    @JsonIgnoreProperties({"truck"})
    private List<TransportAssignment> transportAssignments;
    
    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(nullable = false)
    private LocalDateTime updatedAt;

	public Truck() {
		super();
		// TODO Auto-generated constructor stub
	}

	public Truck(Long id, TransportProvider transportProvider, String licensePlate, String truckType, Double capacity,
			String status, String currentLocation, List<TransportAssignment> transportAssignments,
			LocalDateTime createdAt, LocalDateTime updatedAt) {
		super();
		this.id = id;
		this.transportProvider = transportProvider;
		this.licensePlate = licensePlate;
		this.truckType = truckType;
		this.capacity = capacity;
		this.status = status;
		this.currentLocation = currentLocation;
		this.transportAssignments = transportAssignments;
		this.createdAt = createdAt;
		this.updatedAt = updatedAt;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public TransportProvider getTransportProvider() {
		return transportProvider;
	}

	public void setTransportProvider(TransportProvider transportProvider) {
		this.transportProvider = transportProvider;
	}

	public String getLicensePlate() {
		return licensePlate;
	}

	public void setLicensePlate(String licensePlate) {
		this.licensePlate = licensePlate;
	}

	public String getTruckType() {
		return truckType;
	}

	public void setTruckType(String truckType) {
		this.truckType = truckType;
	}

	public Double getCapacity() {
		return capacity;
	}

	public void setCapacity(Double capacity) {
		this.capacity = capacity;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public String getCurrentLocation() {
		return currentLocation;
	}

	public void setCurrentLocation(String currentLocation) {
		this.currentLocation = currentLocation;
	}

	public List<TransportAssignment> getTransportAssignments() {
		return transportAssignments;
	}

	public void setTransportAssignments(List<TransportAssignment> transportAssignments) {
		this.transportAssignments = transportAssignments;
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
		return "Truck [id=" + id + ", transportProvider=" + transportProvider + ", licensePlate=" + licensePlate
				+ ", truckType=" + truckType + ", capacity=" + capacity + ", status=" + status + ", currentLocation="
				+ currentLocation + ", transportAssignments=" + transportAssignments + ", createdAt=" + createdAt
				+ ", updatedAt=" + updatedAt + "]";
	}
    
    
    
}
