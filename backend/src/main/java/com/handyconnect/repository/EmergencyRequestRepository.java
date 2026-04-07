package com.handyconnect.repository;

import com.handyconnect.entity.EmergencyRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface EmergencyRequestRepository extends JpaRepository<EmergencyRequest, Long> {
    List<EmergencyRequest> findByStatusOrderByCreatedAtDesc(EmergencyRequest.RequestStatus status);
    List<EmergencyRequest> findByRequesterId(Long requesterId);
    List<EmergencyRequest> findByResponderId(Long responderId);
}
