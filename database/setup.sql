-- ===========================================================
-- Cartly E-Commerce — MySQL Setup Script
-- ===========================================================
-- This script is OPTIONAL. The Spring Boot app will automatically
-- create the database and all tables on first run (via
-- spring.jpa.hibernate.ddl-auto=update and createDatabaseIfNotExist=true
-- in application.properties).
--
-- Use this script only if you prefer to set up the database manually
-- ahead of time, or want to inspect the expected schema.
-- ===========================================================

CREATE DATABASE IF NOT EXISTS ecommerce_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE ecommerce_db;

-- The tables below are created automatically by Hibernate/JPA based on
-- the entity classes in src/main/java/com/store/ecommerce/model/.
-- They are shown here for reference only:
--
--   users          (id, full_name, email, password, phone, address, role, enabled, created_at)
--   categories     (id, name, description)
--   products       (id, name, description, price, stock_quantity, image_url, brand, active,
--                   category_id, created_at, updated_at)
--   carts          (id, user_id)
--   cart_items     (id, cart_id, product_id, quantity)
--   orders         (id, user_id, total_amount, status, shipping_address, payment_method,
--                   created_at, updated_at)
--   order_items    (id, order_id, product_id, quantity, price_at_purchase)
--
-- On first run, the app also seeds:
--   - A default admin account: admin@store.com / admin123
--   - 5 sample categories and 13 sample products
--
-- No manual INSERTs are required — just start the Spring Boot app
-- after creating the empty database (or let it auto-create one too).
