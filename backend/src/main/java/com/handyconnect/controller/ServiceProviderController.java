package com.handyconnect.controller;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.handyconnect.entity.ServiceProvider;
import com.handyconnect.entity.User;
import com.handyconnect.repository.ServiceProviderRepository;
import com.handyconnect.repository.UserRepository;

@RestController
@RequestMapping("/providers")
public class ServiceProviderController {

    private final ServiceProviderRepository providerRepo;
    private final UserRepository userRepo;

    public ServiceProviderController(ServiceProviderRepository providerRepo, UserRepository userRepo) {
        this.providerRepo = providerRepo;
        this.userRepo = userRepo;
    }

    @GetMapping
    public ResponseEntity<List<ServiceProvider>> getAll() {
        return ResponseEntity.ok(providerRepo.findAll());
    }

    @GetMapping("/available")
    public ResponseEntity<List<ServiceProvider>> getAvailable() {
        return ResponseEntity.ok(providerRepo.findByIsAvailableTrue());
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<List<ServiceProvider>> getByCategory(@PathVariable String category) {
        ServiceProvider.ServiceCategory cat = ServiceProvider.ServiceCategory.valueOf(category.toUpperCase());
        return ResponseEntity.ok(providerRepo.findByCategoryAndAvailableOrderByRating(cat));
    }

   @GetMapping("/nearby")
   public ResponseEntity<List<ServiceProvider>> getNearby(
        @RequestParam Double lat, @RequestParam Double lng,
        @RequestParam(required = false) String category) {
    return ResponseEntity.ok(providerRepo.findNearbyProviders(category));
}

    @GetMapping("/{id}")
    public ResponseEntity<ServiceProvider> getById(@PathVariable Long id) {
        return providerRepo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/me")
    public ResponseEntity<ServiceProvider> getMyProfile(@AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepo.findByEmail(userDetails.getUsername()).orElseThrow();
        return providerRepo.findByUser(user).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/register")
    public ResponseEntity<ServiceProvider> register(@AuthenticationPrincipal UserDetails userDetails,
                                                     @RequestBody Map<String, Object> body) {
        User user = userRepo.findByEmail(userDetails.getUsername()).orElseThrow();
        ServiceProvider provider = new ServiceProvider();
        provider.setUser(user);
        provider.setCategory(ServiceProvider.ServiceCategory.valueOf(body.get("category").toString()));
        if (body.get("description") != null) provider.setDescription(body.get("description").toString());
        if (body.get("experienceYears") != null) provider.setExperienceYears(Integer.parseInt(body.get("experienceYears").toString()));
        if (body.get("hourlyRate") != null) provider.setHourlyRate(new BigDecimal(body.get("hourlyRate").toString()));
        if (body.get("serviceRadiusKm") != null) provider.setServiceRadiusKm(Integer.parseInt(body.get("serviceRadiusKm").toString()));
        user.setRole(User.Role.PROVIDER);
        userRepo.save(user);
        return ResponseEntity.ok(providerRepo.save(provider));
    }

    @PutMapping("/me")
    public ResponseEntity<ServiceProvider> updateProfile(@AuthenticationPrincipal UserDetails userDetails,
                                                          @RequestBody Map<String, Object> body) {
        User user = userRepo.findByEmail(userDetails.getUsername()).orElseThrow();
        ServiceProvider provider = providerRepo.findByUser(user).orElseThrow();
        if (body.get("description") != null) provider.setDescription(body.get("description").toString());
        if (body.get("hourlyRate") != null) provider.setHourlyRate(new BigDecimal(body.get("hourlyRate").toString()));
        if (body.get("isAvailable") != null) provider.setIsAvailable(Boolean.parseBoolean(body.get("isAvailable").toString()));
        if (body.get("serviceRadiusKm") != null) provider.setServiceRadiusKm(Integer.parseInt(body.get("serviceRadiusKm").toString()));
        return ResponseEntity.ok(providerRepo.save(provider));
    }
}
