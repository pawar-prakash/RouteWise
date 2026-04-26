package com.logistics.service;

import com.logistics.model.TransportProvider;
import com.logistics.repository.TransportProviderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TransportProviderService {
    
    @Autowired
    private TransportProviderRepository transportProviderRepository;
    
    public List<TransportProvider> getAllTransportProviders() {
        return transportProviderRepository.findAll();
    }
    
    public TransportProvider getTransportProviderById(Long id) {
        return transportProviderRepository.findById(id).orElse(null);
    }
    
    public TransportProvider createTransportProvider(TransportProvider transportProvider) {
        return transportProviderRepository.save(transportProvider);
    }
    
    public TransportProvider updateTransportProvider(Long id, TransportProvider providerDetails) {
        Optional<TransportProvider> providerOptional = transportProviderRepository.findById(id);
        if (providerOptional.isPresent()) {
            TransportProvider provider = providerOptional.get();
            provider.setProviderType(providerDetails.getProviderType());
            provider.setFleetSize(providerDetails.getFleetSize());
            provider.setOperatingRegions(providerDetails.getOperatingRegions());
            if (providerDetails.getPricePerKm() != null) provider.setPricePerKm(providerDetails.getPricePerKm());
            if (providerDetails.getMinCapacityTons() != null) provider.setMinCapacityTons(providerDetails.getMinCapacityTons());
            if (providerDetails.getMaxCapacityTons() != null) provider.setMaxCapacityTons(providerDetails.getMaxCapacityTons());
            if (providerDetails.getMaxVolumeCubicM() != null) provider.setMaxVolumeCubicM(providerDetails.getMaxVolumeCubicM());
            return transportProviderRepository.save(provider);
        }
        return null;
    }
    
    public void deleteTransportProvider(Long id) {

        TransportProvider provider = transportProviderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Provider not found"));

        if (provider.getTrucks() != null) {
            provider.getTrucks().clear();
        }

        if (provider.getOperator() != null) {
            provider.getOperator().setTransportProvider(null);
        }

        transportProviderRepository.delete(provider);
    }
    
    public TransportProvider getTransportProviderByOperatorId(Long operatorId) {
        return transportProviderRepository.findByOperatorId(operatorId).orElse(null);
    }
}
