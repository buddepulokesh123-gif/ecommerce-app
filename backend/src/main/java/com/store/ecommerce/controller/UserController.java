package com.store.ecommerce.controller;

import com.store.ecommerce.dto.ApiResponse;
import com.store.ecommerce.model.User;
import com.store.ecommerce.security.AuthUtil;
import com.store.ecommerce.service.UserService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;
    private final AuthUtil authUtil;

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<User>> getCurrentUser() {
        Long userId = authUtil.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.success(userService.getUserById(userId)));
    }

    @PutMapping("/me")
    public ResponseEntity<ApiResponse<User>> updateProfile(@RequestBody ProfileUpdateRequest request) {
        Long userId = authUtil.getCurrentUserId();
        User updated = userService.updateProfile(userId, request.getFullName(), request.getPhone(), request.getAddress());
        return ResponseEntity.ok(ApiResponse.success("Profile updated successfully", updated));
    }

    @Data
    public static class ProfileUpdateRequest {
        private String fullName;
        private String phone;
        private String address;
    }
}
