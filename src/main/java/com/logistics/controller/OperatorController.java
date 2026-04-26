package com.logistics.controller;

import com.logistics.model.Operator;
import com.logistics.model.User;
import com.logistics.service.OperatorService;
import com.logistics.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/operators")
public class OperatorController {
    
    @Autowired
    private OperatorService operatorService;

    @Autowired
    private UserService userService;
    
    @GetMapping
    public List<Operator> getAllOperators() {
        return operatorService.getAllOperators();
    }
    
    @GetMapping("/{id}")
    public Operator getOperatorById(@PathVariable Long id) {
        return operatorService.getOperatorById(id);
    }
    
    @PostMapping
    public Operator createOperator(@RequestBody Operator operator) {
        return operatorService.createOperator(operator);
    }
    
    @PutMapping("/{id}")
    public Operator updateOperator(@PathVariable Long id, @RequestBody Operator operator) {
        return operatorService.updateOperator(id, operator);
    }
    
    @GetMapping("/user/{userId}")
    public Operator getOperatorByUserId(@PathVariable Long userId) {
        return operatorService.getOperatorByUserId(userId);
    }

    // Warehouse provider registration — creates User + Operator in one call
    @PostMapping("/register")
    public Operator register(@RequestBody Map<String, String> data) {
        User user = new User();
        user.setName(data.get("name"));
        user.setEmail(data.get("email"));
        user.setPassword(data.get("password"));
        user.setPhone(data.get("phone"));
        user.setAddress(data.get("address"));
        user.setUserType("company");
        User savedUser = userService.createUser(user);

        Operator operator = new Operator();
        operator.setUser(savedUser);
        operator.setCompanyName(data.get("companyName"));
        operator.setLicenseNumber(data.get("licenseNumber"));
        operator.setServiceType("warehouse");
        return operatorService.createOperator(operator);
    }
}
