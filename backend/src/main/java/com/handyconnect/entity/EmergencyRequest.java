package com.handyconnect.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;
import java.time.LocalDateTime;

@Entity
@Table(name = "emergency_requests")
@EntityListeners(AuditingEntityListener.class)
public class EmergencyRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "requester_id")
    private User requester;

    @Column(name = "item_name", nullable = false, length = 200)
    private String itemName;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(name = "urgency_level")
    private UrgencyLevel urgencyLevel = UrgencyLevel.HIGH;

    @Enumerated(EnumType.STRING)
    private RequestStatus status = RequestStatus.OPEN;

    @Column
    private Double latitude;

    @Column
    private Double longitude;

    @Column(columnDefinition = "TEXT")
    private String address;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "responder_id")
    private User responder;

    @CreatedDate
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "fulfilled_at")
    private LocalDateTime fulfilledAt;

    public enum UrgencyLevel { LOW, MEDIUM, HIGH, CRITICAL }
    public enum RequestStatus { OPEN, RESPONDED, FULFILLED, CANCELLED }

    public EmergencyRequest() {}

    // Getters
    public Long getId() { return id; }
    public User getRequester() { return requester; }
    public String getItemName() { return itemName; }
    public String getDescription() { return description; }
    public UrgencyLevel getUrgencyLevel() { return urgencyLevel; }
    public RequestStatus getStatus() { return status; }
    public Double getLatitude() { return latitude; }
    public Double getLongitude() { return longitude; }
    public String getAddress() { return address; }
    public User getResponder() { return responder; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getFulfilledAt() { return fulfilledAt; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setRequester(User requester) { this.requester = requester; }
    public void setItemName(String itemName) { this.itemName = itemName; }
    public void setDescription(String description) { this.description = description; }
    public void setUrgencyLevel(UrgencyLevel urgencyLevel) { this.urgencyLevel = urgencyLevel; }
    public void setStatus(RequestStatus status) { this.status = status; }
    public void setLatitude(Double latitude) { this.latitude = latitude; }
    public void setLongitude(Double longitude) { this.longitude = longitude; }
    public void setAddress(String address) { this.address = address; }
    public void setResponder(User responder) { this.responder = responder; }
    public void setFulfilledAt(LocalDateTime fulfilledAt) { this.fulfilledAt = fulfilledAt; }

    // Builder
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final EmergencyRequest r = new EmergencyRequest();
        public Builder requester(User v) { r.requester = v; return this; }
        public Builder itemName(String v) { r.itemName = v; return this; }
        public Builder description(String v) { r.description = v; return this; }
        public Builder urgencyLevel(UrgencyLevel v) { r.urgencyLevel = v; return this; }
        public Builder status(RequestStatus v) { r.status = v; return this; }
        public Builder latitude(Double v) { r.latitude = v; return this; }
        public Builder longitude(Double v) { r.longitude = v; return this; }
        public Builder address(String v) { r.address = v; return this; }
        public EmergencyRequest build() { return r; }
    }
}
