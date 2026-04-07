package com.handyconnect.controller;

import com.handyconnect.entity.*;
import com.handyconnect.repository.*;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/emergency")
class EmergencyController {
    private final EmergencyRequestRepository emergencyRepo;
    private final UserRepository userRepo;

    EmergencyController(EmergencyRequestRepository emergencyRepo, UserRepository userRepo) {
        this.emergencyRepo = emergencyRepo;
        this.userRepo = userRepo;
    }

    @GetMapping
    public ResponseEntity<List<EmergencyRequest>> getOpen() {
        return ResponseEntity.ok(emergencyRepo.findByStatusOrderByCreatedAtDesc(EmergencyRequest.RequestStatus.OPEN));
    }

    @GetMapping("/all")
    public ResponseEntity<List<EmergencyRequest>> getAll() {
        return ResponseEntity.ok(emergencyRepo.findAll());
    }

    @GetMapping("/my")
    public ResponseEntity<List<EmergencyRequest>> getMy(@AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepo.findByEmail(userDetails.getUsername()).orElseThrow();
        return ResponseEntity.ok(emergencyRepo.findByRequesterId(user.getId()));
    }

    @PostMapping
    public ResponseEntity<EmergencyRequest> create(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody Map<String, Object> body) {
        User user = userRepo.findByEmail(userDetails.getUsername()).orElseThrow();
        EmergencyRequest req = new EmergencyRequest();
        req.setRequester(user);
        req.setItemName(body.get("itemName").toString());
        if (body.get("description") != null) req.setDescription(body.get("description").toString());
        if (body.get("urgencyLevel") != null)
            req.setUrgencyLevel(EmergencyRequest.UrgencyLevel.valueOf(body.get("urgencyLevel").toString()));
        req.setAddress(body.get("address") != null ? body.get("address").toString() : user.getAddress());
        req.setLatitude(body.get("latitude") != null ? Double.parseDouble(body.get("latitude").toString()) : user.getLatitude());
        req.setLongitude(body.get("longitude") != null ? Double.parseDouble(body.get("longitude").toString()) : user.getLongitude());
        return ResponseEntity.ok(emergencyRepo.save(req));
    }

    @PutMapping("/{id}/respond")
    public ResponseEntity<EmergencyRequest> respond(@PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepo.findByEmail(userDetails.getUsername()).orElseThrow();
        EmergencyRequest req = emergencyRepo.findById(id).orElseThrow();
        req.setStatus(EmergencyRequest.RequestStatus.RESPONDED);
        req.setResponder(user);
        return ResponseEntity.ok(emergencyRepo.save(req));
    }

    @PutMapping("/{id}/fulfill")
    public ResponseEntity<EmergencyRequest> fulfill(@PathVariable Long id) {
        EmergencyRequest req = emergencyRepo.findById(id).orElseThrow();
        req.setStatus(EmergencyRequest.RequestStatus.FULFILLED);
        req.setFulfilledAt(LocalDateTime.now());
        return ResponseEntity.ok(emergencyRepo.save(req));
    }
}

@RestController
@RequestMapping("/chat")
class ChatController {
    private final ChatMessageRepository chatRepo;
    private final UserRepository userRepo;

    ChatController(ChatMessageRepository chatRepo, UserRepository userRepo) {
        this.chatRepo = chatRepo;
        this.userRepo = userRepo;
    }

    @GetMapping("/conversation/{partnerId}")
    public ResponseEntity<List<ChatMessage>> getConversation(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long partnerId) {
        User user = userRepo.findByEmail(userDetails.getUsername()).orElseThrow();
        List<ChatMessage> messages = chatRepo.findConversation(user.getId(), partnerId);
        for (ChatMessage m : messages) {
            if (m.getReceiver().getId().equals(user.getId()) && !m.getIsRead()) {
                m.setIsRead(true);
                chatRepo.save(m);
            }
        }
        return ResponseEntity.ok(messages);
    }

    @PostMapping("/send")
    public ResponseEntity<ChatMessage> send(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody Map<String, Object> body) {
        User sender = userRepo.findByEmail(userDetails.getUsername()).orElseThrow();
        User receiver = userRepo.findById(Long.parseLong(body.get("receiverId").toString())).orElseThrow();
        ChatMessage msg = new ChatMessage();
        msg.setSender(sender);
        msg.setReceiver(receiver);
        msg.setMessage(body.get("message").toString());
        if (body.get("referenceType") != null)
            msg.setReferenceType(ChatMessage.ReferenceType.valueOf(body.get("referenceType").toString()));
        if (body.get("referenceId") != null)
            msg.setReferenceId(Long.parseLong(body.get("referenceId").toString()));
        return ResponseEntity.ok(chatRepo.save(msg));
    }

    @GetMapping("/partners")
    public ResponseEntity<List<Map<String, Object>>> getChatPartners(
            @AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepo.findByEmail(userDetails.getUsername()).orElseThrow();
        List<Long> partnerIds = chatRepo.findChatPartnerIds(user.getId());
        List<Map<String, Object>> partners = new ArrayList<>();
        for (Long pid : partnerIds) {
            User partner = userRepo.findById(pid).orElseThrow();
            long unread = chatRepo.countBySenderIdAndReceiverIdAndIsReadFalse(pid, user.getId());
            Map<String, Object> p = new HashMap<>();
            p.put("id", partner.getId());
            p.put("name", partner.getName());
            p.put("email", partner.getEmail());
            p.put("unreadCount", unread);
            partners.add(p);
        }
        return ResponseEntity.ok(partners);
    }
}

@RestController
@RequestMapping("/reviews")
class ReviewController {
    private final ReviewRepository reviewRepo;
    private final BookingRepository bookingRepo;
    private final ServiceProviderRepository providerRepo;
    private final UserRepository userRepo;

    ReviewController(ReviewRepository reviewRepo, BookingRepository bookingRepo,
                     ServiceProviderRepository providerRepo, UserRepository userRepo) {
        this.reviewRepo = reviewRepo;
        this.bookingRepo = bookingRepo;
        this.providerRepo = providerRepo;
        this.userRepo = userRepo;
    }

    @GetMapping("/provider/{providerId}")
    public ResponseEntity<List<Review>> getProviderReviews(@PathVariable Long providerId) {
        ServiceProvider provider = providerRepo.findById(providerId).orElseThrow();
        return ResponseEntity.ok(reviewRepo.findByProviderOrderByCreatedAtDesc(provider));
    }

    @PostMapping
    public ResponseEntity<Review> create(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody Map<String, Object> body) {
        User user = userRepo.findByEmail(userDetails.getUsername()).orElseThrow();
        Booking booking = bookingRepo.findById(Long.parseLong(body.get("bookingId").toString())).orElseThrow();
        ServiceProvider provider = booking.getProvider();

        Review review = new Review();
        review.setBooking(booking);
        review.setUser(user);
        review.setProvider(provider);
        review.setRating(Integer.parseInt(body.get("rating").toString()));
        if (body.get("comment") != null) review.setComment(body.get("comment").toString());
        Review saved = reviewRepo.save(review);

        Double avg = reviewRepo.findAvgRatingByProvider(provider);
        if (avg != null) {
            provider.setAvgRating(new BigDecimal(avg).setScale(2, RoundingMode.HALF_UP));
            provider.setTotalReviews(provider.getTotalReviews() + 1);
            providerRepo.save(provider);
        }
        return ResponseEntity.ok(saved);
    }
}

@RestController
@RequestMapping("/admin")
class AdminController {
    private final UserRepository userRepo;
    private final ServiceProviderRepository providerRepo;
    private final BookingRepository bookingRepo;
    private final MarketplaceItemRepository itemRepo;
    private final EmergencyRequestRepository emergencyRepo;

    AdminController(UserRepository userRepo, ServiceProviderRepository providerRepo,
                    BookingRepository bookingRepo, MarketplaceItemRepository itemRepo,
                    EmergencyRequestRepository emergencyRepo) {
        this.userRepo = userRepo;
        this.providerRepo = providerRepo;
        this.bookingRepo = bookingRepo;
        this.itemRepo = itemRepo;
        this.emergencyRepo = emergencyRepo;
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalUsers", userRepo.count());
        stats.put("totalProviders", providerRepo.count());
        stats.put("totalBookings", bookingRepo.count());
        stats.put("totalItems", itemRepo.count());
        stats.put("openEmergencies", emergencyRepo.findByStatusOrderByCreatedAtDesc(EmergencyRequest.RequestStatus.OPEN).size());
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userRepo.findAll());
    }

    @PutMapping("/users/{id}/deactivate")
    public ResponseEntity<?> deactivateUser(@PathVariable Long id) {
        User user = userRepo.findById(id).orElseThrow();
        user.setIsActive(false);
        userRepo.save(user);
        return ResponseEntity.ok(Map.of("message", "User deactivated"));
    }

    @GetMapping("/bookings")
    public ResponseEntity<List<Booking>> getAllBookings() {
        return ResponseEntity.ok(bookingRepo.findAll());
    }

    @DeleteMapping("/marketplace/{id}")
    public ResponseEntity<?> removeItem(@PathVariable Long id) {
        MarketplaceItem item = itemRepo.findById(id).orElseThrow();
        item.setIsActive(false);
        itemRepo.save(item);
        return ResponseEntity.ok(Map.of("message", "Item removed"));
    }
}
