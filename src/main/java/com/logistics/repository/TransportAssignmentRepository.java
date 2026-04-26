package com.logistics.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.logistics.model.TransportAssignment;

import java.util.List;
import java.util.Optional;

@Repository
public interface TransportAssignmentRepository extends JpaRepository<TransportAssignment, Long> {
    Optional<TransportAssignment> findByShipmentId(Long shipmentId);
    List<TransportAssignment> findByTruckId(Long truckId);
    List<TransportAssignment> findByAssignmentStatus(String assignmentStatus);
    List<TransportAssignment> findByShipmentUserId(Long userId);
    List<TransportAssignment> findByTruckTransportProviderId(Long transportProviderId);
}
