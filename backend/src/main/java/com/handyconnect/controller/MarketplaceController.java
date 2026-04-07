package com.handyconnect.controller;

import com.handyconnect.entity.MarketplaceItem;
import com.handyconnect.entity.User;
import com.handyconnect.repository.MarketplaceItemRepository;
import com.handyconnect.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/marketplace")
public class MarketplaceController {

    private final MarketplaceItemRepository itemRepo;
    private final UserRepository userRepo;

    public MarketplaceController(MarketplaceItemRepository itemRepo, UserRepository userRepo) {
        this.itemRepo = itemRepo;
        this.userRepo = userRepo;
    }

    @GetMapping
    public ResponseEntity<List<MarketplaceItem>> getAll() {
        return ResponseEntity.ok(itemRepo.findByIsSoldFalseAndIsActiveTrueOrderByCreatedAtDesc());
    }

    @GetMapping("/search")
    public ResponseEntity<List<MarketplaceItem>> search(@RequestParam String keyword) {
        return ResponseEntity.ok(itemRepo.searchByKeyword(keyword));
    }

    @GetMapping("/my")
    public ResponseEntity<List<MarketplaceItem>> getMy(@AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepo.findByEmail(userDetails.getUsername()).orElseThrow();
        return ResponseEntity.ok(itemRepo.findBySellerId(user.getId()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<MarketplaceItem> getById(@PathVariable Long id) {
        return itemRepo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<MarketplaceItem> create(@AuthenticationPrincipal UserDetails userDetails,
                                                   @RequestBody Map<String, Object> body) {
        User user = userRepo.findByEmail(userDetails.getUsername()).orElseThrow();
        MarketplaceItem item = new MarketplaceItem();
        item.setSeller(user);
        item.setTitle(body.get("title").toString());
        if (body.get("description") != null) item.setDescription(body.get("description").toString());
        item.setPrice(new BigDecimal(body.get("price").toString()));
        if (body.get("category") != null) item.setCategory(body.get("category").toString());
        if (body.get("conditionType") != null) item.setConditionType(MarketplaceItem.ItemCondition.valueOf(body.get("conditionType").toString()));
        if (body.get("imageUrl") != null) item.setImageUrl(body.get("imageUrl").toString());
        if (body.get("latitude") != null) item.setLatitude(Double.parseDouble(body.get("latitude").toString()));
        if (body.get("longitude") != null) item.setLongitude(Double.parseDouble(body.get("longitude").toString()));
        return ResponseEntity.ok(itemRepo.save(item));
    }

    @PutMapping("/{id}/mark-sold")
    public ResponseEntity<MarketplaceItem> markSold(@PathVariable Long id) {
        MarketplaceItem item = itemRepo.findById(id).orElseThrow();
        item.setIsSold(true);
        return ResponseEntity.ok(itemRepo.save(item));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        MarketplaceItem item = itemRepo.findById(id).orElseThrow();
        item.setIsActive(false);
        itemRepo.save(item);
        return ResponseEntity.ok(Map.of("message", "Item removed"));
    }
}
