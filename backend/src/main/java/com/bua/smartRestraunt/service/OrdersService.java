package com.bua.smartRestraunt.service;

import com.bua.smartRestraunt.model.Orders;
import org.springframework.data.domain.Page;

import java.util.List;

public interface OrdersService {
    Orders  createOrders(Orders orders);
    List<Orders> getOrders();
    Orders getOrdersById(int id );
    void deleteOrders(int id );
    Orders updateOrders(int id ,Orders orders);
    Orders updateOrdersStatue(int id ,String status);
    Page<Orders> getCustomerOrdersByCustomerId(int customerId,
                                               int pageNumber,
                                               int pageSize);

}
