package com.handyconnect.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;
import java.time.LocalDateTime;

@Entity
@Table(name = "chat_messages")
@EntityListeners(AuditingEntityListener.class)
public class ChatMessage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "sender_id")
    private User sender;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "receiver_id")
    private User receiver;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String message;

    @Column(name = "is_read")
    private Boolean isRead = false;

    @Enumerated(EnumType.STRING)
    @Column(name = "reference_type")
    private ReferenceType referenceType;

    @Column(name = "reference_id")
    private Long referenceId;

    @CreatedDate
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    public enum ReferenceType { BOOKING, MARKETPLACE, EMERGENCY, GENERAL }

    public ChatMessage() {}

    // Getters
    public Long getId() { return id; }
    public User getSender() { return sender; }
    public User getReceiver() { return receiver; }
    public String getMessage() { return message; }
    public Boolean getIsRead() { return isRead; }
    public ReferenceType getReferenceType() { return referenceType; }
    public Long getReferenceId() { return referenceId; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setSender(User sender) { this.sender = sender; }
    public void setReceiver(User receiver) { this.receiver = receiver; }
    public void setMessage(String message) { this.message = message; }
    public void setIsRead(Boolean isRead) { this.isRead = isRead; }
    public void setReferenceType(ReferenceType referenceType) { this.referenceType = referenceType; }
    public void setReferenceId(Long referenceId) { this.referenceId = referenceId; }

    // Builder
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final ChatMessage m = new ChatMessage();
        public Builder sender(User v) { m.sender = v; return this; }
        public Builder receiver(User v) { m.receiver = v; return this; }
        public Builder message(String v) { m.message = v; return this; }
        public Builder isRead(Boolean v) { m.isRead = v; return this; }
        public Builder referenceType(ReferenceType v) { m.referenceType = v; return this; }
        public Builder referenceId(Long v) { m.referenceId = v; return this; }
        public ChatMessage build() { return m; }
    }
}
