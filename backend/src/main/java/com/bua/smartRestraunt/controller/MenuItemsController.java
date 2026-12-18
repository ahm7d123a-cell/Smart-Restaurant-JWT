package com.bua.smartRestraunt.controller;

import com.bua.smartRestraunt.model.MenuItems;
import com.bua.smartRestraunt.service.MenuItemsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/menuItem")
public class MenuItemsController {
    @Autowired
    private MenuItemsService menuItemsService;
    @PostMapping("/create")

    public ResponseEntity<Void> createMenuItem(@RequestBody MenuItems menuItems)
    {
        menuItemsService.createMenuItems(menuItems);
        return ResponseEntity.status(HttpStatus.CREATED).build();

    }
    @GetMapping("/get-menus")
    public List<MenuItems> getMenus(){
        return menuItemsService.getMenuItems();
    }
    @GetMapping("/menu-by-id/{id}")
    public MenuItems getMenuById(@PathVariable int id ){
        return  menuItemsService.getMenuItemsById(id);

    }
    @DeleteMapping("/delete-menu/{id}")
    public  void deleteMenu(@PathVariable int id ){
        menuItemsService.deleteMenuItems(id);
    }
    @PutMapping("/update-menu/{id}")
    public MenuItems updateMenu(@PathVariable int id ,
                                @RequestBody MenuItems menuItems){
        return menuItemsService.updateMenuItems(id , menuItems);
    }
    @PatchMapping ("/update-availability/{id}")
    public  MenuItems updateAvailability(@PathVariable int id ,
                                   @RequestParam boolean availability){
        return menuItemsService.updateAvailability(id ,availability);
    }
}