package com.bua.smartRestraunt.service;

import com.bua.smartRestraunt.model.Customer;


import java.util.List;


public interface CustomerService {
    Customer createCustomer(Customer customer);
    List<Customer> getCustomer();
    Customer getCustomerById(int id);
    void deleteCustomer(int id);
    Customer updateCustomer(int id ,Customer customer);

}
