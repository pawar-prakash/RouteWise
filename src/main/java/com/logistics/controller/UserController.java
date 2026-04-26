package com.logistics.controller;

import com.logistics.model.Operator;
import com.logistics.model.TransportProvider;
import com.logistics.model.User;
import com.logistics.repository.OperatorRepository;
import com.logistics.repository.TransportProviderRepository;
import com.logistics.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/users")
public class UserController {
    
    @Autowired
    private UserService userService;

    @Autowired
    private OperatorRepository operatorRepository;

    @Autowired
    private TransportProviderRepository transportProviderRepository;
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");
        User user = userService.getUserByEmail(email);
        if (user == null || !user.getPassword().equals(password)) {
            return ResponseEntity.status(401).body("Invalid email or password");
        }
        Map<String, Object> response = new HashMap<>();
        response.put("userId", user.getId());
        response.put("name", user.getName());
        response.put("email", user.getEmail());
        response.put("userType", user.getUserType());

        Optional<Operator> operatorOpt = operatorRepository.findByUserId(user.getId());
        if (operatorOpt.isPresent()) {
            Operator op = operatorOpt.get();
            Map<String, Object> opMap = new HashMap<>();
            opMap.put("operatorId", op.getId());
            opMap.put("companyName", op.getCompanyName());
            opMap.put("serviceType", op.getServiceType());
            response.put("operator", opMap);

            String serviceType = op.getServiceType() != null ? op.getServiceType().toLowerCase() : "";
            if (serviceType.equals("transport")) {
                response.put("userType", "transport");
                Optional<TransportProvider> tpOpt = transportProviderRepository.findByOperatorId(op.getId());
                if (tpOpt.isPresent()) {
                    Map<String, Object> tpMap = new HashMap<>();
                    tpMap.put("providerId", tpOpt.get().getId());
                    tpMap.put("providerType", tpOpt.get().getProviderType());
                    response.put("transportProvider", tpMap);
                }
            } else if (serviceType.equals("warehouse")) {
                response.put("userType", "warehouse");
            } else {
                // fallback: check if transport provider record exists
                Optional<TransportProvider> tpOpt = transportProviderRepository.findByOperatorId(op.getId());
                if (tpOpt.isPresent()) {
                    Map<String, Object> tpMap = new HashMap<>();
                    tpMap.put("providerId", tpOpt.get().getId());
                    response.put("transportProvider", tpMap);
                    response.put("userType", "transport");
                } else {
                    response.put("userType", "warehouse");
                }
            }
        }
        return ResponseEntity.ok(response);
    }

    @GetMapping
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }
    
    @GetMapping("/{id}")
    public User getUserById(@PathVariable Long id) {
        return userService.getUserById(id);
    }
    
    @PostMapping
    public User createUser(@RequestBody User user) {
        return userService.createUser(user);
    }
    
    @PutMapping("/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User user) {
        return userService.updateUser(id, user);
    }
    
    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
    }
    
    @GetMapping("/email/{email}")
    public User getUserByEmail(@PathVariable String email) {
        return userService.getUserByEmail(email);
    }
}
