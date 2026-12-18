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
@Table(name ="orders")
public class Orders {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id ;
    @Column(name = "restaurant_tables_id")
    private int restaurantTablesId;
    @Column(name = "customer_id")
    private int customerId;
    @Column(name = "total_price")
    private BigDecimal totalPrice;
    @Column (name = "status")
    private String status;

}
