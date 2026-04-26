package com.logistics.service;

import com.logistics.model.Payment;
import com.logistics.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PaymentService {
    
    @Autowired
    private PaymentRepository paymentRepository;
    
    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }
    
    public Payment getPaymentById(Long id) {
        return paymentRepository.findById(id).orElse(null);
    }
    
    public Payment createPayment(Payment payment) {
        return paymentRepository.save(payment);
    }
    
    public Payment updatePayment(Long id, Payment paymentDetails) {
        Optional<Payment> paymentOptional = paymentRepository.findById(id);
        if (paymentOptional.isPresent()) {
            Payment payment = paymentOptional.get();
            payment.setAmount(paymentDetails.getAmount());
            payment.setPaymentMethod(paymentDetails.getPaymentMethod());
            payment.setPaymentStatus(paymentDetails.getPaymentStatus());
            payment.setTransactionId(paymentDetails.getTransactionId());
            payment.setPaymentDate(paymentDetails.getPaymentDate());
            return paymentRepository.save(payment);
        }
        return null;
    }
    
    public void deletePayment(Long id) {
        paymentRepository.deleteById(id);
    }
    
    public Payment getPaymentByShipmentId(Long shipmentId) {
        return paymentRepository.findByShipmentId(shipmentId).orElse(null);
    }
    
    public List<Payment> getPaymentsByStatus(String status) {
        return paymentRepository.findByPaymentStatus(status);
    }
    
    public Payment getPaymentByTransactionId(String transactionId) {
        return paymentRepository.findByTransactionId(transactionId).orElse(null);
    }

    public List<Payment> getPaymentsByUserId(Long userId) {
        return paymentRepository.findByShipmentUserId(userId);
    }
}
