package com.handyconnect.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;
import java.time.LocalDateTime;

@Entity
@Table(name = "reviews")
@EntityListeners(AuditingEntityListener.class)
public class Review {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "booking_id", unique = true)
    private Booking booking;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "provider_id")
    private ServiceProvider provider;

    @Column(nullable = false)
    private Integer rating;

    @Column(columnDefinition = "TEXT")
    private String comment;

    @CreatedDate
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    public Review() {}

    // Getters
    public Long getId() { return id; }
    public Booking getBooking() { return booking; }
    public User getUser() { return user; }
    public ServiceProvider getProvider() { return provider; }
    public Integer getRating() { return rating; }
    public String getComment() { return comment; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setBooking(Booking booking) { this.booking = booking; }
    public void setUser(User user) { this.user = user; }
    public void setProvider(ServiceProvider provider) { this.provider = provider; }
    public void setRating(Integer rating) { this.rating = rating; }
    public void setComment(String comment) { this.comment = comment; }

    // Builder
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final Review r = new Review();
        public Builder booking(Booking v) { r.booking = v; return this; }
        public Builder user(User v) { r.user = v; return this; }
        public Builder provider(ServiceProvider v) { r.provider = v; return this; }
        public Builder rating(Integer v) { r.rating = v; return this; }
        public Builder comment(String v) { r.comment = v; return this; }
        public Review build() { return r; }
    }
}
