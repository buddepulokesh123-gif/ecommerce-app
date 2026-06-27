package com.store.ecommerce.controller;

import com.store.ecommerce.dto.ApiResponse;
import com.store.ecommerce.dto.cart.CartItemRequest;
import com.store.ecommerce.dto.cart.CartResponse;
import com.store.ecommerce.security.AuthUtil;
import com.store.ecommerce.service.CartService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;
    private final AuthUtil authUtil;

    @GetMapping
    public ResponseEntity<ApiResponse<CartResponse>> getCart() {
        Long userId = authUtil.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.success(cartService.getCart(userId)));
    }

    @PostMapping("/items")
    public ResponseEntity<ApiResponse<CartResponse>> addToCart(@Valid @RequestBody CartItemRequest request) {
        Long userId = authUtil.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.success("Item added to cart", cartService.addToCart(userId, request)));
    }

    @PutMapping("/items/{itemId}")
    public ResponseEntity<ApiResponse<CartResponse>> updateCartItem(@PathVariable Long itemId, @RequestParam Integer quantity) {
        Long userId = authUtil.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.success("Cart updated", cartService.updateCartItem(userId, itemId, quantity)));
    }

    @DeleteMapping("/items/{itemId}")
    public ResponseEntity<ApiResponse<CartResponse>> removeFromCart(@PathVariable Long itemId) {
        Long userId = authUtil.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.success("Item removed from cart", cartService.removeFromCart(userId, itemId)));
    }

    @DeleteMapping
    public ResponseEntity<ApiResponse<Void>> clearCart() {
        Long userId = authUtil.getCurrentUserId();
        cartService.clearCart(userId);
        return ResponseEntity.ok(ApiResponse.success("Cart cleared", null));
    }
}
