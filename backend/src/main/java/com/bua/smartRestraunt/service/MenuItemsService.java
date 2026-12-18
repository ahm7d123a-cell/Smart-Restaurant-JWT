package com.bua.smartRestraunt.service;

import com.bua.smartRestraunt.model.MenuItems;

import java.util.List;

public interface MenuItemsService {
    MenuItems createMenuItems(MenuItems menuItems);
    List<MenuItems> getMenuItems();
    MenuItems getMenuItemsById(int id );
    void deleteMenuItems(int id);
    MenuItems updateMenuItems(int id, MenuItems menuItems);
    MenuItems updateAvailability(int id ,boolean avilable);
}
