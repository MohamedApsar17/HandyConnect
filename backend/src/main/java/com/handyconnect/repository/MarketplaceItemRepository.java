package com.handyconnect.repository;

import com.handyconnect.entity.MarketplaceItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MarketplaceItemRepository extends JpaRepository<MarketplaceItem, Long> {
    List<MarketplaceItem> findByIsSoldFalseAndIsActiveTrueOrderByCreatedAtDesc();
    List<MarketplaceItem> findBySellerId(Long sellerId);

    @Query(value = "SELECT mi.* FROM marketplace_items mi WHERE mi.is_sold = false AND mi.is_active = true AND mi.title LIKE CONCAT('%', :keyword, '%') ORDER BY mi.created_at DESC", nativeQuery = true)
    List<MarketplaceItem> searchByKeyword(@Param("keyword") String keyword);
}
