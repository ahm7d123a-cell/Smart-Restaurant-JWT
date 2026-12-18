package com.bua.smartRestraunt.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "menu_items")
public class MenuItems {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id ;
    @Column(name = "name")
    private String name;
    @Column(name = "description")
    private String description;
    @Column (name = "category")
    private String category;
    @Column(name = "price")
    private BigDecimal price;
    @Column(name = "avilable ")
    private boolean avilable ;

}
