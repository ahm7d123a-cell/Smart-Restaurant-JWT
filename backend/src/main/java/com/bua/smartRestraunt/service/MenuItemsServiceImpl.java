package com.bua.smartRestraunt.service;

import com.bua.smartRestraunt.model.MenuItems;
import com.bua.smartRestraunt.repository.MenuItemsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class MenuItemsServiceImpl implements MenuItemsService{
    @Autowired
    private MenuItemsRepository menuItemsRepository;
    @Override
    public MenuItems createMenuItems(MenuItems menuItems) {
        return menuItemsRepository.save(menuItems) ;
    }

    @Override
    public List<MenuItems> getMenuItems() {
        return menuItemsRepository.findAll();
    }

    @Override
    public MenuItems getMenuItemsById(int id) {
        return menuItemsRepository.findById(id).get();
    }

    @Override
    public void deleteMenuItems(int id) {
        menuItemsRepository.deleteById(id);

    }

    @Override
    public MenuItems updateMenuItems(int id, MenuItems menuItems) {

        MenuItems updateMenuItems= menuItemsRepository.findById(id).get();
        updateMenuItems.setCategory(menuItems.getCategory());
        updateMenuItems.setDescription(menuItems.getDescription());
        updateMenuItems.setName(menuItems.getName());
        updateMenuItems.setPrice(menuItems.getPrice());
        updateMenuItems.setAvilable(menuItems.isAvilable());

        return  menuItemsRepository.save(updateMenuItems);
    }

    @Override
    public MenuItems updateAvailability(int id, boolean avilable) {
        MenuItems updateAvailability=menuItemsRepository.findById(id).get();
        updateAvailability.setAvilable(avilable);

        return menuItemsRepository.save(updateAvailability);
    }
}
