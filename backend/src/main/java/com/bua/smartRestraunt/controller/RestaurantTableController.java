package com.bua.smartRestraunt.controller;

import com.bua.smartRestraunt.model.RestaurantTable;
import com.bua.smartRestraunt.service.RestaurantTableService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/restaurantTable")
public class RestaurantTableController {
    @Autowired
    private RestaurantTableService restaurantTableService;
    @PostMapping("/create")
    public ResponseEntity<Void> createRestaurantTable(@RequestBody RestaurantTable restaurantTable){
         restaurantTableService.createRestaurantTableService(restaurantTable);
         return ResponseEntity.status(HttpStatus.CREATED).build();
    }
    @GetMapping("/get-tables")
    public List<RestaurantTable>getRestaurantTable(){
        return restaurantTableService.getRestaurantTable();
    }
    @GetMapping("/get-table-by-id/{id}")
    public RestaurantTable getRestaurantTableById(@PathVariable int id){
        return restaurantTableService.getRestaurantTableById(id);
    }
@DeleteMapping("/delete-by-id/{id}")
     public void deleteRestaurantTable(@PathVariable int id){
        restaurantTableService.deleteRestaurantTable(id);
}
@PutMapping("/update-table/{id}")
public  RestaurantTable updateRestaurantTable(@PathVariable int id , @RequestBody RestaurantTable  restaurantTable){
        return restaurantTableService.updateRestaurantTable(id ,restaurantTable);
}

 @PatchMapping("/update-Status/{id}")
    public  RestaurantTable  updateTableStatus(@PathVariable int id ,
                                               @RequestParam String statue){

        return restaurantTableService.updateTableStatus(id ,statue);
 }
}
