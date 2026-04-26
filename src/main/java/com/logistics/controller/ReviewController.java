package com.logistics.controller;

import com.logistics.model.Review;
import com.logistics.service.ReviewService;
import com.logistics.service.TransportAssignmentService;
import com.logistics.service.WarehouseStorageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/reviews")
public class ReviewController {
    
    @Autowired
    private ReviewService reviewService;

    @Autowired
    private TransportAssignmentService transportAssignmentService;

    @Autowired
    private WarehouseStorageService warehouseStorageService;
    
    @GetMapping
    public List<Review> getAllReviews() {
        return reviewService.getAllReviews();
    }
    
    @GetMapping("/{id}")
    public Review getReviewById(@PathVariable Long id) {
        return reviewService.getReviewById(id);
    }
    
    @PostMapping
    public Review createReview(@RequestBody Review review) {
        return reviewService.createReview(review);
    }
    
    @PutMapping("/{id}")
    public Review updateReview(@PathVariable Long id, @RequestBody Review review) {
        return reviewService.updateReview(id, review);
    }
    
    @DeleteMapping("/{id}")
    public void deleteReview(@PathVariable Long id) {
        reviewService.deleteReview(id);
    }

    @GetMapping("/user/{userId}")
    public List<Review> getByUserId(@PathVariable Long userId) {
        return reviewService.getReviewsByUserId(userId);
    }

    @GetMapping("/shipment/{shipmentId}")
    public List<Review> getByShipmentId(@PathVariable Long shipmentId) {
        return reviewService.getReviewsByShipmentId(shipmentId);
    }

    // Reviews for all shipments assigned to a transport provider
    @GetMapping("/provider/{providerId}")
    public List<Review> getByProviderId(@PathVariable Long providerId) {
        return transportAssignmentService.getTransportAssignmentsByProviderId(providerId)
            .stream()
            .filter(a -> a.getShipment() != null)
            .flatMap(a -> reviewService.getReviewsByShipmentId(a.getShipment().getId()).stream())
            .filter(r -> "transport".equals(r.getReviewType()))
            .collect(Collectors.toList());
    }

    // Reviews for all shipments stored in warehouses owned by this operator
    @GetMapping("/operator/{operatorId}")
    public List<Review> getByOperatorId(@PathVariable Long operatorId) {
        return warehouseStorageService.getStorageByOperatorId(operatorId)
            .stream()
            .filter(s -> s.getShipment() != null)
            .flatMap(s -> reviewService.getReviewsByShipmentId(s.getShipment().getId()).stream())
            .filter(r -> "warehouse".equals(r.getReviewType()))
            .collect(Collectors.toList());
    }
}
