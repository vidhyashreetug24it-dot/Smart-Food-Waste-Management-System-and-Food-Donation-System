package com.example.fooddonation.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.fooddonation.entity.FoodDonation;

public interface FoodDonationRepository extends JpaRepository<FoodDonation, Long> {

}