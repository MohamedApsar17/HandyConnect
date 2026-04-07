package com.handyconnect.controller;

import com.handyconnect.entity.Booking;
import com.handyconnect.entity.ServiceProvider;
import com.handyconnect.entity.User;
import com.handyconnect.repository.BookingRepository;
import com.handyconnect.repository.ServiceProviderRepository;
import com.handyconnect.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/bookings")
public class BookingController {

    private final BookingRepository bookingRepo;
    private final UserRepository userRepo;
    private final ServiceProviderRepository providerRepo;

    public BookingController(BookingRepository bookingRepo, UserRepository userRepo,
                              ServiceProviderRepository providerRepo) {
        this.bookingRepo = bookingRepo;
        this.userRepo = userRepo;
        this.providerRepo = providerRepo;
    }

    @PostMapping
    public ResponseEntity<Booking> createBooking(@AuthenticationPrincipal UserDetails userDetails,
                                                  @RequestBody Map<String, Object> body) {
        User user = userRepo.findByEmail(userDetails.getUsername()).orElseThrow();
        ServiceProvider provider = providerRepo.findById(Long.parseLong(body.get("providerId").toString())).orElseThrow();
        Booking booking = new Booking();
        booking.setUser(user);
        booking.setProvider(provider);
        booking.setCategory(ServiceProvider.ServiceCategory.valueOf(body.get("category").toString()));
        if (body.get("description") != null) booking.setDescription(body.get("description").toString());
        booking.setAddress(body.get("address").toString());
        booking.setScheduledDate(LocalDate.parse(body.get("scheduledDate").toString()));
        booking.setScheduledTime(LocalTime.parse(body.get("scheduledTime").toString()));
        if (body.get("totalAmount") != null) booking.setTotalAmount(new BigDecimal(body.get("totalAmount").toString()));
        return ResponseEntity.ok(bookingRepo.save(booking));
    }

    @GetMapping("/my")
    public ResponseEntity<List<Booking>> getMyBookings(@AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepo.findByEmail(userDetails.getUsername()).orElseThrow();
        return ResponseEntity.ok(bookingRepo.findByUserOrderByCreatedAtDesc(user));
    }

    @GetMapping("/provider")
    public ResponseEntity<List<Booking>> getProviderBookings(@AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepo.findByEmail(userDetails.getUsername()).orElseThrow();
        ServiceProvider provider = providerRepo.findByUser(user).orElseThrow();
        return ResponseEntity.ok(bookingRepo.findByProviderOrderByCreatedAtDesc(provider));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Booking> getById(@PathVariable Long id) {
        return bookingRepo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Booking> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        Booking booking = bookingRepo.findById(id).orElseThrow();
        booking.setStatus(Booking.BookingStatus.valueOf(body.get("status")));
        return ResponseEntity.ok(bookingRepo.save(booking));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> cancelBooking(@PathVariable Long id) {
        Booking booking = bookingRepo.findById(id).orElseThrow();
        booking.setStatus(Booking.BookingStatus.CANCELLED);
        bookingRepo.save(booking);
        return ResponseEntity.ok(Map.of("message", "Booking cancelled"));
    }
}
