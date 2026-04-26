package com.logistics.service;

import com.logistics.model.Review;
import com.logistics.model.Shipment;
import com.logistics.model.User;
import com.logistics.repository.ReviewRepository;
import com.logistics.repository.ShipmentRepository;
import com.logistics.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ReviewService {
    
    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private ShipmentRepository shipmentRepository;

    @Autowired
    private UserRepository userRepository;
    
    public List<Review> getAllReviews() {
        return reviewRepository.findAll();
    }
    
    public Review getReviewById(Long id) {
        return reviewRepository.findById(id).orElse(null);
    }
    
    public Review createReview(Review review) {
        Shipment shipment = shipmentRepository.findById(review.getShipment().getId())
                .orElseThrow(() -> new RuntimeException("Shipment not found"));
        User user = userRepository.findById(review.getUser().getId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        review.setShipment(shipment);
        review.setUser(user);
        return reviewRepository.save(review);
    }
    
    public Review updateReview(Long id, Review reviewDetails) {
        Optional<Review> reviewOptional = reviewRepository.findById(id);
        if (reviewOptional.isPresent()) {
            Review review = reviewOptional.get();
            review.setRating(reviewDetails.getRating());
            review.setComment(reviewDetails.getComment());
            review.setReviewType(reviewDetails.getReviewType());
            return reviewRepository.save(review);
        }
        return null;
    }
    
    public void deleteReview(Long id) {
        reviewRepository.deleteById(id);
    }
    
    public List<Review> getReviewsByUserId(Long userId) {
        return reviewRepository.findByUserId(userId);
    }
    
    public List<Review> getReviewsByShipmentId(Long shipmentId) {
        return reviewRepository.findByShipmentId(shipmentId);
    }
    
    public List<Review> getReviewsByRating(Integer rating) {
        return reviewRepository.findByRating(rating);
    }
}
