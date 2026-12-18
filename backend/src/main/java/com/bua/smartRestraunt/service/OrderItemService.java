package com.bua.smartRestraunt.service;

import com.bua.smartRestraunt.model.OrderItem;

import java.util.List;

public interface OrderItemService {
    OrderItem  createOrderItem(OrderItem orderItem);
    List<OrderItem> getOrderItem();
    OrderItem getOrderItemById(int id);
    void deleteOrderItem(int id);
    OrderItem updateOrderItem(int id ,OrderItem orderItem);
}
