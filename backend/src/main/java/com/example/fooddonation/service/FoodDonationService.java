package com.example.fooddonation.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.fooddonation.entity.FoodDonation;
import com.example.fooddonation.repository.FoodDonationRepository;

@Service
public class FoodDonationService {

    private final FoodDonationRepository foodDonationRepository;

    public FoodDonationService(FoodDonationRepository foodDonationRepository) {
        this.foodDonationRepository = foodDonationRepository;
    }

    public FoodDonation addDonation(FoodDonation donation) {

        if (donation.getStatus() == null || donation.getStatus().isBlank()) {
            donation.setStatus("AVAILABLE");
        }

        return foodDonationRepository.save(donation);
    }

    public List<FoodDonation> getAllDonations() {
        return foodDonationRepository.findAll();
    }

    public FoodDonation getDonationById(Long id) {
        return foodDonationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Food donation not found with id: " + id));
    }

    public FoodDonation updateDonation(Long id, FoodDonation updatedDonation) {

        FoodDonation existingDonation = getDonationById(id);

        existingDonation.setDonorName(updatedDonation.getDonorName());
        existingDonation.setFoodName(updatedDonation.getFoodName());
        existingDonation.setFoodType(updatedDonation.getFoodType());
        existingDonation.setQuantity(updatedDonation.getQuantity());
        existingDonation.setUnit(updatedDonation.getUnit());
        existingDonation.setLocation(updatedDonation.getLocation());
        existingDonation.setExpiryDate(updatedDonation.getExpiryDate());
        existingDonation.setStatus(updatedDonation.getStatus());

        return foodDonationRepository.save(existingDonation);
    }

    public void deleteDonation(Long id) {

        FoodDonation donation = getDonationById(id);

        foodDonationRepository.delete(donation);
    }
}