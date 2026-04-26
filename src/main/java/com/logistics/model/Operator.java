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
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "operators")
public class Operator {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @OneToOne
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;
    
    @Column(nullable = false)
    private String companyName;
    
    private String licenseNumber;
    
    private String serviceType;
    
    
    @OneToOne(mappedBy = "operator", cascade = CascadeType.ALL)
    @JsonIgnore
    private TransportProvider transportProvider;
    
    @OneToMany(mappedBy = "operator", cascade = CascadeType.ALL)
    @JsonIgnoreProperties({"operator"})
    private List<Warehouse> warehouses;
    
    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(nullable = false)
    private LocalDateTime updatedAt;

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

	public String getCompanyName() {
		return companyName;
	}

	public void setCompanyName(String companyName) {
		this.companyName = companyName;
	}

	public String getLicenseNumber() {
		return licenseNumber;
	}

	public void setLicenseNumber(String licenseNumber) {
		this.licenseNumber = licenseNumber;
	}

	public String getServiceType() {
		return serviceType;
	}

	public void setServiceType(String serviceType) {
		this.serviceType = serviceType;
	}

	public TransportProvider getTransportProvider() {
		return transportProvider;
	}

	public void setTransportProvider(TransportProvider transportProvider) {
		this.transportProvider = transportProvider;
	}

	public List<Warehouse> getWarehouses() {
		return warehouses;
	}

	public void setWarehouses(List<Warehouse> warehouses) {
		this.warehouses = warehouses;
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
		return "Operator [id=" + id + ", user=" + user + ", companyName=" + companyName + ", licenseNumber="
				+ licenseNumber + ", serviceType=" + serviceType + ", transportProvider=" + transportProvider
				+ ", warehouses=" + warehouses + ", createdAt=" + createdAt + ", updatedAt=" + updatedAt + "]";
	}

	public Operator() {
		super();
		// TODO Auto-generated constructor stub
	}

	public Operator(Long id, User user, String companyName, String licenseNumber, String serviceType,
			TransportProvider transportProvider, List<Warehouse> warehouses, LocalDateTime createdAt,
			LocalDateTime updatedAt) {
		super();
		this.id = id;
		this.user = user;
		this.companyName = companyName;
		this.licenseNumber = licenseNumber;
		this.serviceType = serviceType;
		this.transportProvider = transportProvider;
		this.warehouses = warehouses;
		this.createdAt = createdAt;
		this.updatedAt = updatedAt;
	}
    
    
    
    
}
