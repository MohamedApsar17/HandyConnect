package com.handyconnect.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "marketplace_items")
@EntityListeners(AuditingEntityListener.class)
public class MarketplaceItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "seller_id")
    private User seller;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    @Column(length = 100)
    private String category;

    @Enumerated(EnumType.STRING)
    @Column(name = "condition_type")
    private ItemCondition conditionType = ItemCondition.GOOD;

    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Column(name = "is_sold")
    private Boolean isSold = false;

    @Column(name = "is_active")
    private Boolean isActive = true;

    @Column
    private Double latitude;

    @Column
    private Double longitude;

    @CreatedDate
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    public enum ItemCondition { NEW, LIKE_NEW, GOOD, FAIR, POOR }

    public MarketplaceItem() {}

    // Getters
    public Long getId() { return id; }
    public User getSeller() { return seller; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public BigDecimal getPrice() { return price; }
    public String getCategory() { return category; }
    public ItemCondition getConditionType() { return conditionType; }
    public String getImageUrl() { return imageUrl; }
    public Boolean getIsSold() { return isSold; }
    public Boolean getIsActive() { return isActive; }
    public Double getLatitude() { return latitude; }
    public Double getLongitude() { return longitude; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setSeller(User seller) { this.seller = seller; }
    public void setTitle(String title) { this.title = title; }
    public void setDescription(String description) { this.description = description; }
    public void setPrice(BigDecimal price) { this.price = price; }
    public void setCategory(String category) { this.category = category; }
    public void setConditionType(ItemCondition conditionType) { this.conditionType = conditionType; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public void setIsSold(Boolean isSold) { this.isSold = isSold; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
    public void setLatitude(Double latitude) { this.latitude = latitude; }
    public void setLongitude(Double longitude) { this.longitude = longitude; }

    // Builder
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final MarketplaceItem item = new MarketplaceItem();
        public Builder seller(User v) { item.seller = v; return this; }
        public Builder title(String v) { item.title = v; return this; }
        public Builder description(String v) { item.description = v; return this; }
        public Builder price(BigDecimal v) { item.price = v; return this; }
        public Builder category(String v) { item.category = v; return this; }
        public Builder conditionType(ItemCondition v) { item.conditionType = v; return this; }
        public Builder imageUrl(String v) { item.imageUrl = v; return this; }
        public Builder isSold(Boolean v) { item.isSold = v; return this; }
        public Builder isActive(Boolean v) { item.isActive = v; return this; }
        public Builder latitude(Double v) { item.latitude = v; return this; }
        public Builder longitude(Double v) { item.longitude = v; return this; }
        public MarketplaceItem build() { return item; }
    }
}
