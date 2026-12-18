package com.bua.smartRestraunt.service;

import com.bua.smartRestraunt.model.Orders;
import com.bua.smartRestraunt.model.RestaurantTable;
import com.bua.smartRestraunt.repository.OrdersRepository;
import com.bua.smartRestraunt.repository.RestaurantTableRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class OrdersServiceImpl implements OrdersService {
    @Autowired
    private OrdersRepository ordersRepository;
    @Autowired
    private RestaurantTableRepository restaurantTableRepository;
    @Override
    public Orders createOrders(Orders orders) {
        RestaurantTable table = restaurantTableRepository
                .findById(orders.getRestaurantTablesId()).get();
        if ("Available".equals(table.getStatus())) {
            orders.setStatus("Pending");
            orders.setTotalPrice(BigDecimal.ZERO);
            Orders newOrder = ordersRepository.save(orders);
            table.setStatus("Occupied");
            restaurantTableRepository.save(table);
            return newOrder;
        } else {
            return null;
        }
    }
    @Override
    public List<Orders> getOrders() {
        return ordersRepository.findAll();
    }
    @Override
    public Orders getOrdersById(int id) {
        return ordersRepository.findById(id).get();
    }
    @Override
    public void deleteOrders(int id) {
        Orders order = ordersRepository.findById(id).get();
        int restaurantTablesId = order.getRestaurantTablesId();
        ordersRepository.deleteById(id);

        if (!ordersRepository.existsByRestaurantTablesId(restaurantTablesId)) {
            RestaurantTable table = restaurantTableRepository
                    .findById(restaurantTablesId).get();
            table.setStatus("Available");
            restaurantTableRepository.save(table);
        }
    }
    @Override
    public Orders updateOrders(int id, Orders orders) {
        Orders updateOrders = ordersRepository.findById(id).get();
        updateOrders.setCustomerId(orders.getCustomerId());
        updateOrders.setRestaurantTablesId(orders.getRestaurantTablesId());
        updateOrders.setStatus(orders.getStatus());
        return ordersRepository.save(updateOrders);
    }

    @Override
    public Orders updateOrdersStatue(int id, String status) {
        Orders updateOrdersStatue = ordersRepository.findById(id).get();
        updateOrdersStatue.setStatus(status);
        return ordersRepository.save(updateOrdersStatue);
    }
    @Override
    public Page<Orders> getCustomerOrdersByCustomerId(
            int customerId, int pageNumber, int pageSize) {
        Pageable pageable = PageRequest.of(pageNumber, pageSize);
        return ordersRepository.findByCustomerId(customerId, pageable);
    }
}
