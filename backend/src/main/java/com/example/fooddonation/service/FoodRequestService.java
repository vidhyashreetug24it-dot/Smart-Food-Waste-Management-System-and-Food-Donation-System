package com.example.fooddonation.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.fooddonation.entity.FoodRequest;
import com.example.fooddonation.repository.FoodRequestRepository;

@Service
public class FoodRequestService {

    private final FoodRequestRepository foodRequestRepository;

    public FoodRequestService(FoodRequestRepository foodRequestRepository) {
        this.foodRequestRepository = foodRequestRepository;
    }

    public FoodRequest createRequest(FoodRequest request) {

        if (request.getStatus() == null || request.getStatus().isBlank()) {
            request.setStatus("PENDING");
        }

        return foodRequestRepository.save(request);
    }

    public List<FoodRequest> getAllRequests() {
        return foodRequestRepository.findAll();
    }

    public FoodRequest getRequestById(Long id) {

        return foodRequestRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Food request not found with id: " + id));
    }

    public FoodRequest updateRequestStatus(Long id, String status) {

        FoodRequest request = getRequestById(id);

        request.setStatus(status);

        return foodRequestRepository.save(request);
    }

    public void deleteRequest(Long id) {

        FoodRequest request = getRequestById(id);

        foodRequestRepository.delete(request);
    }
}