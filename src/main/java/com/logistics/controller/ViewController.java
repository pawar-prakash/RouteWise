package com.logistics.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class ViewController {

    // Auth
    @GetMapping({"/", "/login"})
    public String login() { return "auth/login"; }

    @GetMapping("/signup")
    public String signup() { return "auth/signup"; }

    // User dashboard
    @GetMapping("/user/dashboard")
    public String userDashboard() { return "user/overview"; }

    @GetMapping("/user/shipments")
    public String userShipments() { return "user/shipments"; }

    @GetMapping("/user/payments")
    public String userPayments() { return "user/payments"; }

    @GetMapping("/user/reviews")
    public String userReviews() { return "user/reviews"; }

    @GetMapping("/user/track")
    public String userTrack() { return "user/track"; }

    @GetMapping("/user/warehouses")
    public String userWarehouses() { return "user/warehouses"; }

    @GetMapping("/user/storage")
    public String userStorage() { return "user/storage"; }

    @GetMapping("/user/transport")
    public String userTransport() { return "user/transport"; }

    @GetMapping("/user/profile")
    public String userProfile() { return "user/profile"; }

    // Transport dashboard
    @GetMapping("/transport/dashboard")
    public String transportDashboard() { return "transport/overview"; }

    @GetMapping("/transport/trucks")
    public String transportTrucks() { return "transport/trucks"; }

    @GetMapping("/transport/assignments")
    public String transportAssignments() { return "transport/assignments"; }

    @GetMapping("/transport/shipments")
    public String transportShipments() { return "transport/shipments"; }

    @GetMapping("/transport/reviews")
    public String transportReviews() { return "transport/reviews"; }

    @GetMapping("/transport/profile")
    public String transportProfile() { return "transport/profile"; }

    // Warehouse dashboard
    @GetMapping("/warehouse/dashboard")
    public String warehouseDashboard() { return "warehouse/overview"; }

    @GetMapping("/warehouse/warehouses")
    public String warehouseWarehouses() { return "warehouse/warehouses"; }

    @GetMapping("/warehouse/storage")
    public String warehouseStorage() { return "warehouse/storage"; }

    @GetMapping("/warehouse/shipments")
    public String warehouseShipments() { return "warehouse/shipments"; }

    @GetMapping("/warehouse/reviews")
    public String warehouseReviews() { return "warehouse/reviews"; }

    @GetMapping("/warehouse/profile")
    public String warehouseProfile() { return "warehouse/profile"; }
}
