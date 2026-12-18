package com.bua.smartRestraunt.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "restaurant_tables")
public class RestaurantTable {
    @Id
    @GeneratedValue (strategy = GenerationType.IDENTITY)
       private Integer id;

@Column(name = "table_number")
    private int tableNumber;
@Column(name = "capacity")
    private int capacity;
@Column(name ="status" )
    private String status;


}