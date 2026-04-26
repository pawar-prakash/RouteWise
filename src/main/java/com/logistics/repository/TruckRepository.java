package com.logistics.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.logistics.model.Truck;

import java.util.List;
import java.util.Optional;

@Repository
public interface TruckRepository extends JpaRepository<Truck, Long> {
    List<Truck> findByTransportProviderId(Long transportProviderId);
    Optional<Truck> findByLicensePlate(String licensePlate);
    List<Truck> findByStatus(String status);
}
