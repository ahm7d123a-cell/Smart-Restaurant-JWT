package com.bua.smartRestraunt.controller;

import com.bua.smartRestraunt.model.OrderItem;
import com.bua.smartRestraunt.service.OrderItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/order-item")
public class OrderItemController {
    @Autowired
    private OrderItemService orderItemService;

    @PostMapping("/create")
    public ResponseEntity<Void> createOrderItem(@RequestBody OrderItem orderItem) {
        OrderItem newItem = orderItemService.createOrderItem(orderItem);
        if (newItem != null) {
            return ResponseEntity.status(HttpStatus.CREATED).build();
        } else {
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }
    }

    @GetMapping("/get-orderItem")
    public List<OrderItem> getOrderItem() {
        return orderItemService.getOrderItem();
    }

    @GetMapping("/get-orderItem-by-id/{id}")
    public OrderItem getOrderItemById(@PathVariable int id) {
        return orderItemService.getOrderItemById(id);
    }
    @DeleteMapping("/delete-order/{id}")
    public void deleteOrderItem(@PathVariable int id) {
        orderItemService.deleteOrderItem(id);
    }
    @PutMapping("/update-orderItem/{id}")
    public ResponseEntity<OrderItem> updateOrderItem(
            @PathVariable int id,
            @RequestBody OrderItem orderItem) {
        OrderItem newItem = orderItemService.updateOrderItem(id, orderItem);
        if (newItem != null) {
            return ResponseEntity.status(HttpStatus.OK).body(newItem);
        } else {
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }
    }
}


