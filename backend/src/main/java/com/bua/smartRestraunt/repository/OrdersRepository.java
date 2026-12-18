package com.bua.smartRestraunt.repository;

import com.bua.smartRestraunt.model.Orders;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrdersRepository extends JpaRepository<Orders,Integer> {
    Page<Orders> findByCustomerId(int customerId, Pageable pageable);
    boolean existsByRestaurantTablesId(int restaurantTablesId);
}
