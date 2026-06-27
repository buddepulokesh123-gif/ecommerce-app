package com.store.ecommerce.service;

import com.store.ecommerce.dto.DashboardStats;
import com.store.ecommerce.model.Order;
import com.store.ecommerce.model.Product;
import com.store.ecommerce.repository.OrderRepository;
import com.store.ecommerce.repository.ProductRepository;
import com.store.ecommerce.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final OrderRepository orderRepository;

    private static final int LOW_STOCK_THRESHOLD = 10;

    public DashboardStats getStats() {
        List<Order> allOrders = orderRepository.findAll();

        BigDecimal totalRevenue = allOrders.stream()
                .filter(o -> o.getStatus() != Order.OrderStatus.CANCELLED)
                .map(Order::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        long pendingOrders = allOrders.stream()
                .filter(o -> o.getStatus() == Order.OrderStatus.PENDING)
                .count();

        long lowStock = productRepository.findAll().stream()
                .filter(Product::isActive)
                .filter(p -> p.getStockQuantity() <= LOW_STOCK_THRESHOLD)
                .count();

        return new DashboardStats(
                productRepository.count(),
                userRepository.count(),
                orderRepository.count(),
                totalRevenue,
                pendingOrders,
                lowStock
        );
    }
}
