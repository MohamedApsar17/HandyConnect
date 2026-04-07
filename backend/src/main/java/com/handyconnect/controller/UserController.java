package com.handyconnect.controller;

import com.handyconnect.entity.User;
import com.handyconnect.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/users")
public class UserController {

    private final UserRepository userRepo;

    public UserController(UserRepository userRepo) {
        this.userRepo = userRepo;
    }

    @GetMapping("/me")
    public ResponseEntity<User> getMe(@AuthenticationPrincipal UserDetails userDetails) {
        return userRepo.findByEmail(userDetails.getUsername())
                .map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/me")
    public ResponseEntity<User> updateMe(@AuthenticationPrincipal UserDetails userDetails,
                                          @RequestBody Map<String, Object> body) {
        User user = userRepo.findByEmail(userDetails.getUsername()).orElseThrow();
        if (body.get("name") != null) user.setName(body.get("name").toString());
        if (body.get("phone") != null) user.setPhone(body.get("phone").toString());
        if (body.get("address") != null) user.setAddress(body.get("address").toString());
        if (body.get("latitude") != null) user.setLatitude(Double.parseDouble(body.get("latitude").toString()));
        if (body.get("longitude") != null) user.setLongitude(Double.parseDouble(body.get("longitude").toString()));
        if (body.get("avatarUrl") != null) user.setAvatarUrl(body.get("avatarUrl").toString());
        return ResponseEntity.ok(userRepo.save(user));
    }

    @GetMapping("/{id}")
    public ResponseEntity<User> getById(@PathVariable Long id) {
        return userRepo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
}
