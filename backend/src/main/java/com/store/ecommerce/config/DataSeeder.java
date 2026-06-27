package com.store.ecommerce.config;

import com.store.ecommerce.model.Category;
import com.store.ecommerce.model.Product;
import com.store.ecommerce.model.User;
import com.store.ecommerce.repository.CategoryRepository;
import com.store.ecommerce.repository.ProductRepository;
import com.store.ecommerce.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        seedAdmin();
        seedCategoriesAndProducts();
    }

    private void seedAdmin() {
        if (!userRepository.existsByEmail("admin@store.com")) {
            User admin = new User();
            admin.setFullName("Store Admin");
            admin.setEmail("admin@store.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(User.Role.ADMIN);
            admin.setPhone("9999999999");
            admin.setAddress("Head Office");
            userRepository.save(admin);
            System.out.println(">>> Default admin created: admin@store.com / admin123");
        }
    }

    private void seedCategoriesAndProducts() {
        if (categoryRepository.count() > 0) {
            return; // already seeded
        }

        Category electronics = new Category(null, "Electronics", "Phones, laptops, gadgets and accessories", null);
        Category fashion = new Category(null, "Fashion", "Clothing, footwear and accessories", null);
        Category home = new Category(null, "Home & Kitchen", "Furniture, appliances and decor", null);
        Category books = new Category(null, "Books", "Fiction, non-fiction and educational books", null);
        Category sports = new Category(null, "Sports & Fitness", "Sportswear, equipment and gym gear", null);

        categoryRepository.saveAll(java.util.List.of(electronics, fashion, home, books, sports));

        seedProduct("Wireless Bluetooth Headphones", "Over-ear headphones with active noise cancellation and 30-hour battery life.", "999.00", 50, electronics, "SoundMax",
                "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500");
        seedProduct("Smartphone 128GB", "6.5-inch display, 5000mAh battery, triple camera setup.", "15999.00", 30, electronics, "TechPro",
                "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500");
        seedProduct("Laptop 15.6-inch", "Intel i5, 8GB RAM, 512GB SSD, ideal for work and study.", "42999.00", 20, electronics, "CompuBrand",
                "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500");
        seedProduct("Smartwatch Fitness Tracker", "Heart rate monitor, sleep tracking, water resistant.", "2499.00", 60, electronics, "FitTech",
                "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500");

        seedProduct("Men's Cotton T-Shirt", "Comfortable regular-fit cotton t-shirt, available in multiple colors.", "499.00", 100, fashion, "UrbanWear",
                "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500");
        seedProduct("Women's Denim Jacket", "Classic denim jacket, perfect for layering in any season.", "1799.00", 40, fashion, "StyleCo",
                "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500");
        seedProduct("Running Shoes", "Lightweight breathable running shoes with cushioned sole.", "2299.00", 70, fashion, "SprintFit",
                "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500");

        seedProduct("Non-Stick Cookware Set", "5-piece non-stick cookware set, induction compatible.", "2999.00", 25, home, "KitchenPro",
                "https://images.unsplash.com/photo-1584990347449-a40c5b9cb2c8?w=500");
        seedProduct("LED Desk Lamp", "Adjustable brightness LED desk lamp with USB charging port.", "899.00", 80, home, "BrightHome",
                "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500");

        seedProduct("The Pragmatic Programmer", "A classic guide for software developers on best practices.", "899.00", 35, books, "Pearson",
                "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500");
        seedProduct("Atomic Habits", "Build good habits and break bad ones with proven strategies.", "599.00", 90, books, "Penguin",
                "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500");

        seedProduct("Yoga Mat", "Anti-slip 6mm thick yoga mat with carry strap.", "799.00", 55, sports, "FlexFit",
                "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=500");
        seedProduct("Adjustable Dumbbell Set", "5kg to 25kg adjustable dumbbells for home workouts.", "4499.00", 15, sports, "IronCore",
                "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500");

        System.out.println(">>> Sample categories and products seeded successfully");
    }

    private void seedProduct(String name, String description, String price, int stock, Category category, String brand, String imageUrl) {
        Product product = new Product();
        product.setName(name);
        product.setDescription(description);
        product.setPrice(new BigDecimal(price));
        product.setStockQuantity(stock);
        product.setCategory(category);
        product.setBrand(brand);
        product.setImageUrl(imageUrl);
        product.setActive(true);
        productRepository.save(product);
    }
}
