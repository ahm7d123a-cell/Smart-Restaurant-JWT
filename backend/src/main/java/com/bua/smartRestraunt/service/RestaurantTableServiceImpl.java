package com.bua.smartRestraunt.service;

import com.bua.smartRestraunt.model.RestaurantTable;
import com.bua.smartRestraunt.repository.RestaurantTableRepository;
import org.jspecify.annotations.NonNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class RestaurantTableServiceImpl implements RestaurantTableService {
    @Autowired
    private RestaurantTableRepository restaurantTableRepository;
    @Override
    public RestaurantTable createRestaurantTableService(RestaurantTable restaurantTable) {
        return restaurantTableRepository.save(restaurantTable);
    }

    @Override
    public List<RestaurantTable> getRestaurantTable() {
        return restaurantTableRepository.findAll();
    }

    @Override
    public RestaurantTable getRestaurantTableById(int id) {
        return restaurantTableRepository.findById(id).get();
    }

    @Override
    public void deleteRestaurantTable(int id) {
        restaurantTableRepository.deleteById(id);

    }

    @Override
    public RestaurantTable updateRestaurantTable(int id, @NonNull RestaurantTable restaurantTable) {
        RestaurantTable updateRestaurantTable= restaurantTableRepository.findById(id).get();
        updateRestaurantTable.setTableNumber(restaurantTable.getTableNumber());
        updateRestaurantTable.setCapacity(restaurantTable.getCapacity());
        updateRestaurantTable.setStatus(restaurantTable.getStatus());


        return restaurantTableRepository.save(updateRestaurantTable);
    }

    @Override
    public RestaurantTable updateTableStatus(int id, String status) {
     RestaurantTable updateTableStatus =restaurantTableRepository.findById(id).get();

     updateTableStatus.setStatus(status);

        return restaurantTableRepository.save(updateTableStatus) ;
    }
}
