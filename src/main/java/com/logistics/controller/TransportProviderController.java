package com.logistics.controller;

import com.logistics.model.Operator;
import com.logistics.model.TransportProvider;
import com.logistics.model.User;
import com.logistics.service.OperatorService;
import com.logistics.service.TransportProviderService;
import com.logistics.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/transport-providers")
public class TransportProviderController {
    
    @Autowired
    private TransportProviderService transportProviderService;

    @Autowired
    private OperatorService operatorService;

    @Autowired
    private UserService userService;
    
    @GetMapping
    public List<TransportProvider> getAllTransportProviders() {
        return transportProviderService.getAllTransportProviders();
    }
    
    @GetMapping("/{id}")
    public TransportProvider getTransportProviderById(@PathVariable Long id) {
        return transportProviderService.getTransportProviderById(id);
    }
    
    @PostMapping
    public TransportProvider createTransportProvider(@RequestBody TransportProvider transportProvider) {
        return transportProviderService.createTransportProvider(transportProvider);
    }
    
    @PutMapping("/{id}")
    public TransportProvider updateTransportProvider(@PathVariable Long id, @RequestBody TransportProvider transportProvider) {
        return transportProviderService.updateTransportProvider(id, transportProvider);
    }
    
    @DeleteMapping("/{id}")
    public void deleteTransportProvider(@PathVariable Long id) {
        transportProviderService.deleteTransportProvider(id);
    }
    
    @GetMapping("/operator/{operatorId}")
    public TransportProvider getTransportProviderByOperatorId(@PathVariable Long operatorId) {
        return transportProviderService.getTransportProviderByOperatorId(operatorId);
    }

    // Transport provider registration — creates User + Operator + TransportProvider in one call
    @PostMapping("/register")
    public TransportProvider register(@RequestBody Map<String, String> data) {
        String providerType = data.getOrDefault("providerType", "truck_company");
        boolean isIndividual = "individual_driver".equals(providerType);

        User user = new User();
        user.setName(data.get("name"));
        user.setEmail(data.get("email"));
        user.setPassword(data.get("password"));
        user.setPhone(data.get("phone"));
        user.setAddress(data.get("address"));
        user.setUserType(isIndividual ? "individual" : "company");
        User savedUser = userService.createUser(user);

        Operator operator = new Operator();
        operator.setUser(savedUser);
        // Individuals don't have a company name — use their own name as fallback
        String companyName = data.get("companyName");
        operator.setCompanyName((companyName != null && !companyName.isBlank()) ? companyName : data.get("name"));
        operator.setLicenseNumber(data.get("licenseNumber"));
        operator.setServiceType("transport");
        Operator savedOperator = operatorService.createOperator(operator);

        TransportProvider tp = new TransportProvider();
        tp.setOperator(savedOperator);
        tp.setProviderType(providerType);
        if (!isIndividual) tp.setFleetSize(data.get("fleetSize"));
        tp.setOperatingRegions(data.get("operatingRegions"));
        if (data.get("pricePerKm") != null && !data.get("pricePerKm").isEmpty())
            tp.setPricePerKm(Double.parseDouble(data.get("pricePerKm")));
        if (data.get("minCapacityTons") != null && !data.get("minCapacityTons").isEmpty())
            tp.setMinCapacityTons(Double.parseDouble(data.get("minCapacityTons")));
        if (data.get("maxCapacityTons") != null && !data.get("maxCapacityTons").isEmpty())
            tp.setMaxCapacityTons(Double.parseDouble(data.get("maxCapacityTons")));
        if (data.get("maxVolumeCubicM") != null && !data.get("maxVolumeCubicM").isEmpty())
            tp.setMaxVolumeCubicM(Double.parseDouble(data.get("maxVolumeCubicM")));
        return transportProviderService.createTransportProvider(tp);
    }
}
