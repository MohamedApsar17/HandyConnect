package com.handyconnect.repository;

import com.handyconnect.entity.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {

    @Query("SELECT cm FROM ChatMessage cm WHERE (cm.sender.id = :u1 AND cm.receiver.id = :u2) OR (cm.sender.id = :u2 AND cm.receiver.id = :u1) ORDER BY cm.createdAt ASC")
    List<ChatMessage> findConversation(@Param("u1") Long u1, @Param("u2") Long u2);

    @Query("SELECT DISTINCT CASE WHEN cm.sender.id = :userId THEN cm.receiver.id ELSE cm.sender.id END FROM ChatMessage cm WHERE cm.sender.id = :userId OR cm.receiver.id = :userId")
    List<Long> findChatPartnerIds(@Param("userId") Long userId);

    long countBySenderIdAndReceiverIdAndIsReadFalse(Long senderId, Long receiverId);
}
