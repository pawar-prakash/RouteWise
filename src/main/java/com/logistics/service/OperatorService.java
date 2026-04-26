package com.logistics.service;

import com.logistics.model.Operator;
import com.logistics.repository.OperatorRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class OperatorService {
    
    @Autowired
    private OperatorRepository operatorRepository;
    
    public List<Operator> getAllOperators() {
        return operatorRepository.findAll();
    }
    
    public Operator getOperatorById(Long id) {
        return operatorRepository.findById(id).orElse(null);
    }
    
    public Operator createOperator(Operator operator) {
        return operatorRepository.save(operator);
    }
    
    public Operator updateOperator(Long id, Operator operatorDetails) {
        Optional<Operator> operatorOptional = operatorRepository.findById(id);
        if (operatorOptional.isPresent()) {
            Operator operator = operatorOptional.get();
            operator.setCompanyName(operatorDetails.getCompanyName());
            operator.setLicenseNumber(operatorDetails.getLicenseNumber());
            operator.setServiceType(operatorDetails.getServiceType());
            return operatorRepository.save(operator);
        }
        return null;
    }
    
//    public void deleteOperator(Long id) {
//        operatorRepository.deleteById(id);
//    }
    
    public Operator getOperatorByUserId(Long userId) {
        return operatorRepository.findByUserId(userId).orElse(null);
    }
}
