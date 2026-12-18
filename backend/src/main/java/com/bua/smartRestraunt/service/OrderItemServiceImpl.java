package com.bua.smartRestraunt.service;

import com.bua.smartRestraunt.model.MenuItems;
import com.bua.smartRestraunt.model.OrderItem;
import com.bua.smartRestraunt.model.Orders;
import com.bua.smartRestraunt.repository.MenuItemsRepository;
import com.bua.smartRestraunt.repository.OrderItemRepository;
import com.bua.smartRestraunt.repository.OrdersRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class OrderItemServiceImpl implements OrderItemService {
    @Autowired
    private OrderItemRepository orderItemRepository;
    @Autowired
    private MenuItemsRepository menuItemsRepository;
    @Autowired
    private OrdersRepository ordersRepository;
    @Override
    public OrderItem createOrderItem(OrderItem orderItem) {
        MenuItems menu = menuItemsRepository
                .findById(orderItem.getMenuItemsId()).get();
        Orders orders = ordersRepository
                .findById(orderItem.getOrdersId()).get();
        if (menu.isAvilable() && orderItem.getQuantity() > 0) {
            orderItem.setUnitPrice(menu.getPrice());
            BigDecimal price = menu.getPrice()
                    .multiply(BigDecimal.valueOf(orderItem.getQuantity()));
            orders.setTotalPrice(orders.getTotalPrice().add(price));
            OrderItem newItem = orderItemRepository.save(orderItem);
            ordersRepository.save(orders);
            return newItem;
        } else {
            return null;
        }
    }
    @Override
    public List<OrderItem> getOrderItem() {
        return orderItemRepository.findAll();
    }
    @Override
    public OrderItem getOrderItemById(int id) {
        return orderItemRepository.findById(id).get();
    }
    @Override
    public void deleteOrderItem(int id) {
        OrderItem orderItem = orderItemRepository.findById(id).get();
        Orders orders = ordersRepository
                .findById(orderItem.getOrdersId()).get();
        BigDecimal price = orderItem.getUnitPrice()
                .multiply(BigDecimal.valueOf(orderItem.getQuantity()));
        orders.setTotalPrice(orders.getTotalPrice().subtract(price));
        orderItemRepository.deleteById(id);
        ordersRepository.save(orders);
    }
    @Override
    public OrderItem updateOrderItem(int id, OrderItem orderItem) {
        OrderItem updateOrderItem = orderItemRepository.findById(id).get();
        Orders orders = ordersRepository
                .findById(updateOrderItem.getOrdersId()).get();
        if (orderItem.getQuantity() > 0) {
            BigDecimal oldPrice = updateOrderItem.getUnitPrice()
                    .multiply(BigDecimal.valueOf(updateOrderItem.getQuantity()));
            updateOrderItem.setQuantity(orderItem.getQuantity());
            BigDecimal newPrice = updateOrderItem.getUnitPrice()
                    .multiply(BigDecimal.valueOf(updateOrderItem.getQuantity()));
            orders.setTotalPrice(orders.getTotalPrice()
                    .subtract(oldPrice).add(newPrice));
            ordersRepository.save(orders);
            return orderItemRepository.save(updateOrderItem);
        } else {
            return null;
        }
    }
    }