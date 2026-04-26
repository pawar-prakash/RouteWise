package com.logistics.model;

import com.fasterxml.jackson.annotation.JsonIgnore;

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
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "shipments")
public class Shipment {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    
    @Column(nullable = false)
    private String trackingNumber;
    
    @Column(nullable = false)
    private String origin;
    
    @Column(nullable = false)
    private String destination;
    
    private Double weight; // in kg
    
    private Double volume; // in cubic meters
    
    private String cargoType;
    
    @Column(nullable = false)
    private String status; // "pending", "assigned", "in_transit", "stored", "delivered", "cancelled"

    private String cancellationReason;

    private LocalDateTime pickupDate;
    
    private LocalDateTime deliveryDate;
    
    @OneToOne(mappedBy = "shipment", cascade = CascadeType.ALL)
    @JsonIgnore
    private TransportAssignment transportAssignment;
    
    @OneToMany(mappedBy = "shipment", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<WarehouseStorage> warehouseStorages;
    
    @OneToOne(mappedBy = "shipment", cascade = CascadeType.ALL)
    @JsonIgnore
    private Payment payment;
    
    @OneToMany(mappedBy = "shipment", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<Review> reviews;
    
    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(nullable = false)
    private LocalDateTime updatedAt;

	public Shipment() {
		super();
		// TODO Auto-generated constructor stub
	}

	public Shipment(Long id, User user, String trackingNumber, String origin, String destination, Double weight,
			Double volume, String cargoType, String status, LocalDateTime pickupDate, LocalDateTime deliveryDate,
			TransportAssignment transportAssignment, List<WarehouseStorage> warehouseStorages, Payment payment,
			List<Review> reviews, LocalDateTime createdAt, LocalDateTime updatedAt) {
		super();
		this.id = id;
		this.user = user;
		this.trackingNumber = trackingNumber;
		this.origin = origin;
		this.destination = destination;
		this.weight = weight;
		this.volume = volume;
		this.cargoType = cargoType;
		this.status = status;
		this.pickupDate = pickupDate;
		this.deliveryDate = deliveryDate;
		this.transportAssignment = transportAssignment;
		this.warehouseStorages = warehouseStorages;
		this.payment = payment;
		this.reviews = reviews;
		this.createdAt = createdAt;
		this.updatedAt = updatedAt;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public User getUser() {
		return user;
	}

	public void setUser(User user) {
		this.user = user;
	}

	public String getTrackingNumber() {
		return trackingNumber;
	}

	public void setTrackingNumber(String trackingNumber) {
		this.trackingNumber = trackingNumber;
	}

	public String getOrigin() {
		return origin;
	}

	public void setOrigin(String origin) {
		this.origin = origin;
	}

	public String getDestination() {
		return destination;
	}

	public void setDestination(String destination) {
		this.destination = destination;
	}

	public Double getWeight() {
		return weight;
	}

	public void setWeight(Double weight) {
		this.weight = weight;
	}

	public Double getVolume() {
		return volume;
	}

	public void setVolume(Double volume) {
		this.volume = volume;
	}

	public String getCargoType() {
		return cargoType;
	}

	public void setCargoType(String cargoType) {
		this.cargoType = cargoType;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public String getCancellationReason() {
		return cancellationReason;
	}

	public void setCancellationReason(String cancellationReason) {
		this.cancellationReason = cancellationReason;
	}

	public LocalDateTime getPickupDate() {
		return pickupDate;
	}

	public void setPickupDate(LocalDateTime pickupDate) {
		this.pickupDate = pickupDate;
	}

	public LocalDateTime getDeliveryDate() {
		return deliveryDate;
	}

	public void setDeliveryDate(LocalDateTime deliveryDate) {
		this.deliveryDate = deliveryDate;
	}

	public TransportAssignment getTransportAssignment() {
		return transportAssignment;
	}

	public void setTransportAssignment(TransportAssignment transportAssignment) {
		this.transportAssignment = transportAssignment;
	}

	public List<WarehouseStorage> getWarehouseStorages() {
		return warehouseStorages;
	}

	public void setWarehouseStorages(List<WarehouseStorage> warehouseStorages) {
		this.warehouseStorages = warehouseStorages;
	}

	public Payment getPayment() {
		return payment;
	}

	public void setPayment(Payment payment) {
		this.payment = payment;
	}

	public List<Review> getReviews() {
		return reviews;
	}

	public void setReviews(List<Review> reviews) {
		this.reviews = reviews;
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
		return "Shipment [id=" + id + ", user=" + user + ", trackingNumber=" + trackingNumber + ", origin=" + origin
				+ ", destination=" + destination + ", weight=" + weight + ", volume=" + volume + ", cargoType="
				+ cargoType + ", status=" + status + ", pickupDate=" + pickupDate + ", deliveryDate=" + deliveryDate
				+ ", transportAssignment=" + transportAssignment + ", warehouseStorages=" + warehouseStorages
				+ ", payment=" + payment + ", reviews=" + reviews + ", createdAt=" + createdAt + ", updatedAt="
				+ updatedAt + "]";
	}
    
    
}
