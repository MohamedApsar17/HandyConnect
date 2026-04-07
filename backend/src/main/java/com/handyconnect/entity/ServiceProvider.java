package com.handyconnect.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "service_providers")
public class ServiceProvider {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", unique = true)
    private User user;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ServiceCategory category;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "experience_years")
    private Integer experienceYears = 0;

    @Column(name = "hourly_rate", precision = 10, scale = 2)
    private BigDecimal hourlyRate;

    @Column(name = "is_available")
    private Boolean isAvailable = true;

    @Column(name = "avg_rating", precision = 3, scale = 2)
    private BigDecimal avgRating = BigDecimal.ZERO;

    @Column(name = "total_reviews")
    private Integer totalReviews = 0;

    @Column(name = "total_earnings", precision = 12, scale = 2)
    private BigDecimal totalEarnings = BigDecimal.ZERO;

    @Column(name = "service_radius_km")
    private Integer serviceRadiusKm = 10;

    private Boolean verified = false;

    public enum ServiceCategory {
        ELECTRICIAN, PLUMBER, IRONING, CLEANING, MECHANIC, COOKING, HELPMAN
    }

    public ServiceProvider() {}

    // Getters
    public Long getId() { return id; }
    public User getUser() { return user; }
    public ServiceCategory getCategory() { return category; }
    public String getDescription() { return description; }
    public Integer getExperienceYears() { return experienceYears; }
    public BigDecimal getHourlyRate() { return hourlyRate; }
    public Boolean getIsAvailable() { return isAvailable; }
    public BigDecimal getAvgRating() { return avgRating; }
    public Integer getTotalReviews() { return totalReviews; }
    public BigDecimal getTotalEarnings() { return totalEarnings; }
    public Integer getServiceRadiusKm() { return serviceRadiusKm; }
    public Boolean getVerified() { return verified; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setUser(User user) { this.user = user; }
    public void setCategory(ServiceCategory category) { this.category = category; }
    public void setDescription(String description) { this.description = description; }
    public void setExperienceYears(Integer experienceYears) { this.experienceYears = experienceYears; }
    public void setHourlyRate(BigDecimal hourlyRate) { this.hourlyRate = hourlyRate; }
    public void setIsAvailable(Boolean isAvailable) { this.isAvailable = isAvailable; }
    public void setAvgRating(BigDecimal avgRating) { this.avgRating = avgRating; }
    public void setTotalReviews(Integer totalReviews) { this.totalReviews = totalReviews; }
    public void setTotalEarnings(BigDecimal totalEarnings) { this.totalEarnings = totalEarnings; }
    public void setServiceRadiusKm(Integer serviceRadiusKm) { this.serviceRadiusKm = serviceRadiusKm; }
    public void setVerified(Boolean verified) { this.verified = verified; }

    // Builder
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final ServiceProvider sp = new ServiceProvider();
        public Builder user(User v) { sp.user = v; return this; }
        public Builder category(ServiceCategory v) { sp.category = v; return this; }
        public Builder description(String v) { sp.description = v; return this; }
        public Builder experienceYears(Integer v) { sp.experienceYears = v; return this; }
        public Builder hourlyRate(BigDecimal v) { sp.hourlyRate = v; return this; }
        public Builder isAvailable(Boolean v) { sp.isAvailable = v; return this; }
        public Builder serviceRadiusKm(Integer v) { sp.serviceRadiusKm = v; return this; }
        public Builder verified(Boolean v) { sp.verified = v; return this; }
        public ServiceProvider build() { return sp; }
    }
}
