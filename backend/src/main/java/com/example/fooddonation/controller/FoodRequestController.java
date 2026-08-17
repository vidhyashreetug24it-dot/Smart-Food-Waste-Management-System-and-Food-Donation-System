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

import com.example.fooddonation.entity.FoodRequest;
import com.example.fooddonation.service.FoodRequestService;

@RestController
@RequestMapping("/api/requests")
public class FoodRequestController {

    private final FoodRequestService foodRequestService;

    public FoodRequestController(FoodRequestService foodRequestService) {
        this.foodRequestService = foodRequestService;
    }

    @PostMapping
    public ResponseEntity<FoodRequest> createRequest(
            @RequestBody FoodRequest request) {

        FoodRequest savedRequest =
                foodRequestService.createRequest(request);

        return new ResponseEntity<>(savedRequest, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<FoodRequest>> getAllRequests() {

        return ResponseEntity.ok(
                foodRequestService.getAllRequests()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<FoodRequest> getRequestById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                foodRequestService.getRequestById(id)
        );
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<FoodRequest> updateRequestStatus(
            @PathVariable Long id,
            @RequestBody FoodRequest request) {

        FoodRequest updatedRequest =
                foodRequestService.updateRequestStatus(
                        id,
                        request.getStatus()
                );

        return ResponseEntity.ok(updatedRequest);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteRequest(
            @PathVariable Long id) {

        foodRequestService.deleteRequest(id);

        return ResponseEntity.ok(
                "Food request deleted successfully"
        );
    }
}