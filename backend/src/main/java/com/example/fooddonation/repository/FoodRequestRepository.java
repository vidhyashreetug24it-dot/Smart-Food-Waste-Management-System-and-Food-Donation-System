package com.example.fooddonation.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.fooddonation.entity.FoodRequest;

public interface FoodRequestRepository extends JpaRepository<FoodRequest, Long> {

}