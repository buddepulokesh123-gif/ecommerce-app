package com.store.ecommerce.controller;

import com.store.ecommerce.dto.ApiResponse;
import com.store.ecommerce.dto.order.OrderRequest;
import com.store.ecommerce.dto.order.OrderResponse;
import com.store.ecommerce.dto.order.OrderStatusUpdateRequest;
import com.store.ecommerce.model.Order;
import com.store.ecommerce.security.AuthUtil;
import com.store.ecommerce.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;
    private final AuthUtil authUtil;

    // Checkout - place an order from the current cart
    @PostMapping
    public ResponseEntity<ApiResponse<OrderResponse>> placeOrder(@Valid @RequestBody OrderRequest request) {
        Long userId = authUtil.getCurrentUserId();
        OrderResponse order = orderService.placeOrder(userId, request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Order placed successfully", order));
    }

    // Current user's order history
    @GetMapping("/my")
    public ResponseEntity<ApiResponse<List<OrderResponse>>> getMyOrders() {
        Long userId = authUtil.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.success(orderService.getOrdersForUser(userId)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<OrderResponse>> getOrderById(@PathVariable Long id) {
        Long userId = authUtil.getCurrentUserId();
        boolean isAdmin = authUtil.isAdmin();
        return ResponseEntity.ok(ApiResponse.success(orderService.getOrderById(id, userId, isAdmin)));
    }

    @PutMapping("/{id}/cancel")
    public ResponseEntity<ApiResponse<OrderResponse>> cancelOrder(@PathVariable Long id) {
        Long userId = authUtil.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.success("Order cancelled", orderService.cancelOrder(id, userId)));
    }

    // Admin: view all orders, optionally filtered by status
    @GetMapping("/all")
    public ResponseEntity<ApiResponse<Page<OrderResponse>>> getAllOrders(
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {

        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());

        Page<OrderResponse> result;
        if (status != null && !status.isBlank()) {
            Order.OrderStatus orderStatus = Order.OrderStatus.valueOf(status.toUpperCase());
            result = orderService.getOrdersByStatus(orderStatus, pageable);
        } else {
            result = orderService.getAllOrders(pageable);
        }

        return ResponseEntity.ok(ApiResponse.success(result));
    }

    // Admin: update order status (e.g., mark as shipped, delivered)
    @PutMapping("/{id}/status")
    public ResponseEntity<ApiResponse<OrderResponse>> updateOrderStatus(
            @PathVariable Long id, @Valid @RequestBody OrderStatusUpdateRequest request) {
        OrderResponse updated = orderService.updateOrderStatus(id, request.getStatus());
        return ResponseEntity.ok(ApiResponse.success("Order status updated", updated));
    }
}
