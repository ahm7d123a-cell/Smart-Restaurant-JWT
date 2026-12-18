package com.bua.smartRestraunt.controller;

import com.bua.smartRestraunt.model.Orders;
import com.bua.smartRestraunt.service.OrdersService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/orders")
public class OrdersController {
    @Autowired
    private OrdersService ordersService;
    @PostMapping("/create")
    public ResponseEntity<Void> createOrder(@RequestBody Orders orders) {
        Orders newOrder = ordersService.createOrders(orders);
        if (newOrder != null) {
            return ResponseEntity.status(HttpStatus.CREATED).build();
        } else {
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }
    }
    @GetMapping ("/get-orders")
    public List<Orders> getOrders(){
        return ordersService.getOrders();
    }
    @GetMapping("/get-order-by-id/{id}")
    public Orders getOrderById(@PathVariable int id ){
        return ordersService.getOrdersById(id);
    }
    @GetMapping("/get-customer-orders/{customerId}")
    public Page<Orders> getCustomerOrdersByCustomerId(
            @PathVariable int customerId,
            @RequestParam(defaultValue = "0") int pageNumber,
            @RequestParam(defaultValue = "2") int pageSize) {
        return ordersService.getCustomerOrdersByCustomerId(
                customerId, pageNumber, pageSize);
    }
    @DeleteMapping("/delete-order/{id}")
    public  void deleteOrder(@PathVariable int id ){
        ordersService.deleteOrders(id);
    }
    @PutMapping("/update-order/{id}")
    public Orders updateOrder(@PathVariable int id ,
                                @RequestBody Orders orders){
        return ordersService.updateOrders(id , orders);
    }
    @PatchMapping ("/update-status/{id}")
    public  Orders updateStaus(@PathVariable int id ,
                                         @RequestParam String status){
        return ordersService.updateOrdersStatue(id ,status);
    }
}

