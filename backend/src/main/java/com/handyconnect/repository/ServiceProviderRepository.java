package com.handyconnect.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.handyconnect.entity.ServiceProvider;
import com.handyconnect.entity.User;

@Repository
public interface ServiceProviderRepository extends JpaRepository<ServiceProvider, Long> {
    Optional<ServiceProvider> findByUser(User user);
    Optional<ServiceProvider> findByUserId(Long userId);
    List<ServiceProvider> findByCategory(ServiceProvider.ServiceCategory category);
    List<ServiceProvider> findByIsAvailableTrue();

    @Query("SELECT sp FROM ServiceProvider sp WHERE sp.category = :category AND sp.isAvailable = true ORDER BY sp.avgRating DESC")
    List<ServiceProvider> findByCategoryAndAvailableOrderByRating(@Param("category") ServiceProvider.ServiceCategory category);

    @Query("SELECT sp FROM ServiceProvider sp WHERE sp.isAvailable = true ORDER BY sp.avgRating DESC")
    List<ServiceProvider> findTopRatedProviders();

    @Query("SELECT sp FROM ServiceProvider sp WHERE sp.isAvailable = true AND (:category IS NULL OR CAST(sp.category AS string) = :category) ORDER BY sp.avgRating DESC")
    List<ServiceProvider> findNearbyProviders(@Param("category") String category);

}
