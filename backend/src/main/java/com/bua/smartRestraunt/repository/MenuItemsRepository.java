package com.bua.smartRestraunt.repository;

import com.bua.smartRestraunt.model.MenuItems;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MenuItemsRepository  extends JpaRepository<MenuItems,Integer> {
}
