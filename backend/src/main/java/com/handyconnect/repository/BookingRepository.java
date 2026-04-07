package com.handyconnect.repository;

import com.handyconnect.entity.Booking;
import com.handyconnect.entity.ServiceProvider;
import com.handyconnect.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByUserOrderByCreatedAtDesc(User user);
    List<Booking> findByProviderOrderByCreatedAtDesc(ServiceProvider provider);
    List<Booking> findByStatus(Booking.BookingStatus status);
    long countByProvider(ServiceProvider provider);
    long countByProviderAndStatus(ServiceProvider provider, Booking.BookingStatus status);
}
