package com.handyconnect.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Entity
@Table(name = "bookings")
@EntityListeners(AuditingEntityListener.class)
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "provider_id")
    private ServiceProvider provider;

    @Enumerated(EnumType.STRING)
    private ServiceProvider.ServiceCategory category;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String address;

    @Column(name = "scheduled_date", nullable = false)
    private LocalDate scheduledDate;

    @Column(name = "scheduled_time", nullable = false)
    private LocalTime scheduledTime;

    @Enumerated(EnumType.STRING)
    private BookingStatus status = BookingStatus.PENDING;

    @Column(name = "total_amount", precision = 10, scale = 2)
    private BigDecimal totalAmount;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @CreatedDate
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public enum BookingStatus {
        PENDING, ACCEPTED, IN_PROGRESS, COMPLETED, CANCELLED, REJECTED
    }

    public Booking() {}

    // Getters
    public Long getId() { return id; }
    public User getUser() { return user; }
    public ServiceProvider getProvider() { return provider; }
    public ServiceProvider.ServiceCategory getCategory() { return category; }
    public String getDescription() { return description; }
    public String getAddress() { return address; }
    public LocalDate getScheduledDate() { return scheduledDate; }
    public LocalTime getScheduledTime() { return scheduledTime; }
    public BookingStatus getStatus() { return status; }
    public BigDecimal getTotalAmount() { return totalAmount; }
    public String getNotes() { return notes; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setUser(User user) { this.user = user; }
    public void setProvider(ServiceProvider provider) { this.provider = provider; }
    public void setCategory(ServiceProvider.ServiceCategory category) { this.category = category; }
    public void setDescription(String description) { this.description = description; }
    public void setAddress(String address) { this.address = address; }
    public void setScheduledDate(LocalDate scheduledDate) { this.scheduledDate = scheduledDate; }
    public void setScheduledTime(LocalTime scheduledTime) { this.scheduledTime = scheduledTime; }
    public void setStatus(BookingStatus status) { this.status = status; }
    public void setTotalAmount(BigDecimal totalAmount) { this.totalAmount = totalAmount; }
    public void setNotes(String notes) { this.notes = notes; }

    // Builder
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final Booking b = new Booking();
        public Builder user(User v) { b.user = v; return this; }
        public Builder provider(ServiceProvider v) { b.provider = v; return this; }
        public Builder category(ServiceProvider.ServiceCategory v) { b.category = v; return this; }
        public Builder description(String v) { b.description = v; return this; }
        public Builder address(String v) { b.address = v; return this; }
        public Builder scheduledDate(LocalDate v) { b.scheduledDate = v; return this; }
        public Builder scheduledTime(LocalTime v) { b.scheduledTime = v; return this; }
        public Builder status(BookingStatus v) { b.status = v; return this; }
        public Builder totalAmount(BigDecimal v) { b.totalAmount = v; return this; }
        public Builder notes(String v) { b.notes = v; return this; }
        public Booking build() { return b; }
    }
}
