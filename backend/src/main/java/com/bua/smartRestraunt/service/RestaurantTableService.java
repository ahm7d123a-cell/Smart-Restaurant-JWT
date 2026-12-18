package com.bua.smartRestraunt.service;

import com.bua.smartRestraunt.model.RestaurantTable;

import java.util.List;

public interface RestaurantTableService {
    RestaurantTable createRestaurantTableService(RestaurantTable restaurantTable);
    List<RestaurantTable> getRestaurantTable();
    RestaurantTable getRestaurantTableById(int id );
    void deleteRestaurantTable(int id );
    RestaurantTable updateRestaurantTable(int id ,RestaurantTable restaurantTable );
    RestaurantTable updateTableStatus(int id, String status);
}
