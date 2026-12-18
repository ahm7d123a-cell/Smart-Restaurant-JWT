package com.bua.smartRestraunt.controller;

import com.bua.smartRestraunt.model.Customer;
import com.bua.smartRestraunt.service.CustomerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/customer")
public class CustomerController {
    @Autowired
    private CustomerService customerService;
    @PostMapping("/create")
    public ResponseEntity<Void> createCustomer(@RequestBody Customer customer){
        customerService.createCustomer(customer);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }
    @GetMapping("/get-customers")
    public List<Customer> getCustomer() {
        return customerService.getCustomer();
    }
    @GetMapping("/get-customer-by-id/{id}")
    public Customer getCustomerById(@PathVariable int id){
        return customerService.getCustomerById(id);

    }

    @DeleteMapping("/delete-customer-by-id/{id}")
     public  void deleteCustomer(@PathVariable int id){
         customerService.deleteCustomer(id);
    }

     @PutMapping("/update-customer/{id}")
    public  Customer updateCustomer(@PathVariable int id, @RequestBody Customer customer ){
        return customerService.updateCustomer(id ,customer);
     }
}
