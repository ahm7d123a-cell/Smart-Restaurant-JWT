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
@Table(name = "customers")
public class Customer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id ;
@Column(name = "first_name")
    private String firstName ;
@Column(name = "last_name")
    private String lastName;
@Column(name = "phone")
    private String phone;
}
