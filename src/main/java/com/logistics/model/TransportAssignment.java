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
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

import java.time.LocalDateTime;

@Entity
@Table(name = "transport_assignments")

public class TransportAssignment {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @OneToOne
    @JoinColumn(name = "shipment_id", nullable = false, unique = true)
    @JsonIgnoreProperties({"user", "warehouseStorages", "reviews", "payment"})
    private Shipment shipment;
    
    @ManyToOne
    @JoinColumn(name = "truck_id", nullable = false)
    @JsonIgnoreProperties({"transportAssignments"})
    private Truck truck;
    
    private LocalDateTime assignedDate;
    
    private LocalDateTime estimatedDelivery;
    
    private LocalDateTime actualDelivery;
    
    @Column(nullable = false)
    private String assignmentStatus; // "assigned", "in_progress", "completed", "cancelled"
    
    private String driverName;
    
    private String driverContact;
    
    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(nullable = false)
    private LocalDateTime updatedAt;

	public TransportAssignment() {
		super();
		// TODO Auto-generated constructor stub
	}

	public TransportAssignment(Long id, Shipment shipment, Truck truck, LocalDateTime assignedDate,
			LocalDateTime estimatedDelivery, LocalDateTime actualDelivery, String assignmentStatus, String driverName,
			String driverContact, LocalDateTime createdAt, LocalDateTime updatedAt) {
		super();
		this.id = id;
		this.shipment = shipment;
		this.truck = truck;
		this.assignedDate = assignedDate;
		this.estimatedDelivery = estimatedDelivery;
		this.actualDelivery = actualDelivery;
		this.assignmentStatus = assignmentStatus;
		this.driverName = driverName;
		this.driverContact = driverContact;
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

	public Truck getTruck() {
		return truck;
	}

	public void setTruck(Truck truck) {
		this.truck = truck;
	}

	public LocalDateTime getAssignedDate() {
		return assignedDate;
	}

	public void setAssignedDate(LocalDateTime assignedDate) {
		this.assignedDate = assignedDate;
	}

	public LocalDateTime getEstimatedDelivery() {
		return estimatedDelivery;
	}

	public void setEstimatedDelivery(LocalDateTime estimatedDelivery) {
		this.estimatedDelivery = estimatedDelivery;
	}

	public LocalDateTime getActualDelivery() {
		return actualDelivery;
	}

	public void setActualDelivery(LocalDateTime actualDelivery) {
		this.actualDelivery = actualDelivery;
	}

	public String getAssignmentStatus() {
		return assignmentStatus;
	}

	public void setAssignmentStatus(String assignmentStatus) {
		this.assignmentStatus = assignmentStatus;
	}

	public String getDriverName() {
		return driverName;
	}

	public void setDriverName(String driverName) {
		this.driverName = driverName;
	}

	public String getDriverContact() {
		return driverContact;
	}

	public void setDriverContact(String driverContact) {
		this.driverContact = driverContact;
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
		return "TransportAssignment [id=" + id + ", shipment=" + shipment + ", truck=" + truck + ", assignedDate="
				+ assignedDate + ", estimatedDelivery=" + estimatedDelivery + ", actualDelivery=" + actualDelivery
				+ ", assignmentStatus=" + assignmentStatus + ", driverName=" + driverName + ", driverContact="
				+ driverContact + ", createdAt=" + createdAt + ", updatedAt=" + updatedAt + "]";
	}
    
    
    
    
    
}
