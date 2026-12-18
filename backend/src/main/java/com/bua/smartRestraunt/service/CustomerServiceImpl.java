package com.bua.smartRestraunt.service;

import com.bua.smartRestraunt.model.Customer;
import com.bua.smartRestraunt.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CustomerServiceImpl implements CustomerService {
@Autowired
private CustomerRepository customerRepository;

    @Override
    public Customer createCustomer(Customer customer) {
        return customerRepository.save(customer);
    }

    @Override
    public List<Customer> getCustomer() {
        return customerRepository.findAll();
    }

    @Override
    public Customer getCustomerById(int id) {
        return customerRepository.findById(id).get();
    }

    @Override
    public void deleteCustomer(int id) {
     customerRepository.deleteById(id);
    }

    @Override
    public Customer updateCustomer(int id, Customer customer) {
      Customer updateCustomer=customerRepository.findById(id).get();
      updateCustomer.setFirstName(customer.getFirstName());
      updateCustomer.setLastName(customer.getLastName());
      updateCustomer.setPhone(customer.getPhone());

        return customerRepository.save(updateCustomer);
    }
}
