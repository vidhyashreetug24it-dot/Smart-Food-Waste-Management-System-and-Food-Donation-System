package com.example.fooddonation.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.fooddonation.entity.FoodDonation;
import com.example.fooddonation.service.FoodDonationService;

@RestController
@RequestMapping("/api/donations")
public class FoodDonationController {

    private final FoodDonationService foodDonationService;

    public FoodDonationController(FoodDonationService foodDonationService) {
        this.foodDonationService = foodDonationService;
    }

    @PostMapping
    public ResponseEntity<FoodDonation> addDonation(
            @RequestBody FoodDonation donation) {

        FoodDonation savedDonation = foodDonationService.addDonation(donation);

        return new ResponseEntity<>(savedDonation, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<FoodDonation>> getAllDonations() {

        return ResponseEntity.ok(
                foodDonationService.getAllDonations()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<FoodDonation> getDonationById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                foodDonationService.getDonationById(id)
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<FoodDonation> updateDonation(
            @PathVariable Long id,
            @RequestBody FoodDonation donation) {

        return ResponseEntity.ok(
                foodDonationService.updateDonation(id, donation)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteDonation(
            @PathVariable Long id) {

        foodDonationService.deleteDonation(id);

        return ResponseEntity.ok("Food donation deleted successfully");
    }
}