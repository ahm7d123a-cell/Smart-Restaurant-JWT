package com.bua.smartRestraunt.repository;

import com.bua.smartRestraunt.model.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderItemRepository extends JpaRepository<OrderItem,Integer> {
}
