# Cartly — Full-Stack E-Commerce Web Application

A complete online store built with **Java Spring Boot** (backend REST API) and **vanilla HTML/CSS/JS** (frontend), backed by **MySQL**. Includes product catalog, cart, checkout, order tracking, and a full admin panel for managing products, categories, orders, and users.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Java 17, Spring Boot 3.3, Spring Security, Spring Data JPA |
| Auth | JWT (JSON Web Tokens), BCrypt password hashing |
| Database | MySQL 8 |
| Frontend | HTML5, CSS3, vanilla JavaScript (no framework/build step needed) |
| Build tool | Maven |

---

## Features

**Shopper-facing**
- Browse products with search, category filters, price-range filters, sorting, and pagination
- Product detail pages with quantity selection
- Shopping cart with live stock validation
- Checkout with shipping address + payment method (simulated)
- Order history with step-by-step order tracking and cancellation
- Profile settings

**Admin panel** (role-based access)
- Dashboard with revenue, order, product, and user stats
- Full product CRUD, including image upload
- Category management
- Order management with status updates (Pending → Confirmed → Shipped → Delivered)
- User management (enable/disable accounts)

**Backend**
- REST API secured with JWT, role-based authorization (`ADMIN` / `USER`)
- Stock is deducted on checkout and restored automatically on cancellation
- Soft-delete for products (keeps order history intact even if a product is removed from the store)
- Centralized error handling with clean JSON error responses

---

## Project Structure

```
ecommerce-app/
├── backend/                  ← Spring Boot project (open this folder in VS Code for backend work)
│   ├── pom.xml
│   └── src/main/java/com/store/ecommerce/
│       ├── controller/        REST endpoints
│       ├── service/           business logic
│       ├── repository/        Spring Data JPA repositories
│       ├── model/              JPA entities
│       ├── dto/                 request/response objects
│       ├── security/           JWT + Spring Security
│       ├── config/              security config, data seeder, CORS
│       └── exception/          global error handling
│   └── src/main/resources/
│       └── application.properties   ← MySQL connection settings (edit this!)
│
├── frontend/                 ← Static site (open this folder in VS Code for frontend work)
│   ├── index.html, shop.html, cart.html, checkout.html, ...
│   ├── admin-*.html           admin panel pages
│   ├── css/                    design system + components
│   └── js/                     api.js (backend calls), ui.js (shared UI helpers)
│
└── database/
    └── setup.sql              reference schema (optional — app auto-creates tables)
```

---

## Prerequisites

Install these before you start:

1. **Java 17 or later** — [Adoptium Temurin](https://adoptium.net/) is a good free distribution
2. **Maven 3.8+** — [maven.apache.org](https://maven.apache.org/download.cgi)
3. **MySQL 8.x** — [dev.mysql.com/downloads](https://dev.mysql.com/downloads/mysql/) (or MySQL Workbench / XAMPP / Docker, whatever you're comfortable with)
4. **VS Code** with these extensions:
   - **Extension Pack for Java** (by Microsoft)
   - **Spring Boot Extension Pack** (by VMware/Pivotal)
   - **Live Server** (by Ritwick Dey) — for running the frontend

Verify installs in a terminal:
```bash
java -version     # should show 17 or higher
mvn -version
mysql --version
```

---

## Step 1 — Set up MySQL

You don't need to manually create tables — Spring Boot does that for you on first run. You only need MySQL **running**, and to know your root username/password.

1. Start your MySQL server (e.g. via MySQL Workbench, `mysql.server start`, or your OS service manager).
2. That's it — the app will auto-create the `ecommerce_db` database the first time it runs, thanks to `createDatabaseIfNotExist=true` in the connection URL.

*(Optional: if you'd rather create the database yourself first, run the `database/setup.sql` script in MySQL Workbench or the `mysql` CLI — it just creates an empty database.)*

---

## Step 2 — Configure the backend

Open **`backend/src/main/resources/application.properties`** and update these two lines to match your local MySQL credentials:

```properties
spring.datasource.username=root
spring.datasource.password=root
```

Change `root` / `root` to whatever your MySQL username and password actually are.

---

## Step 3 — Run the backend in VS Code

1. Open the **`backend`** folder in VS Code (`File → Open Folder` → select `ecommerce-app/backend`).
2. Wait for the Java extension to finish indexing (you'll see progress in the bottom status bar).
3. Open `src/main/java/com/store/ecommerce/EcommerceApplication.java`.
4. Click the **Run** button above the `main` method (or press `F5`).
   - Alternatively, in a terminal inside the `backend` folder, run:
     ```bash
     mvn spring-boot:run
     ```
5. Watch the console — you should see Spring Boot's startup banner, then:
   ```
   >>> Default admin created: admin@store.com / admin123
   >>> Sample categories and products seeded successfully
   ========================================
    E-Commerce Backend is running!
    API Base URL: http://localhost:8080/api
   ========================================
   ```

The backend is now live at **http://localhost:8080**. Leave this terminal/process running.

**Quick test:** open `http://localhost:8080/api/health` in a browser — you should see `{"status":"UP","service":"ecommerce-backend"}`.

---

## Step 4 — Run the frontend in VS Code

The frontend is plain HTML/CSS/JS, so it doesn't need Maven or a build step — just a local web server (opening the HTML file directly with `file://` will cause CORS issues, so use Live Server).

1. Open the **`frontend`** folder in VS Code (you can do this in a second VS Code window, or open the whole `ecommerce-app` folder so both `backend` and `frontend` are visible in the sidebar).
2. Right-click `index.html` → **"Open with Live Server"**.
   - If you don't have the Live Server extension yet, install it from the Extensions panel first.
3. Your browser will open automatically, usually at `http://127.0.0.1:5500/index.html`.

That's it — you now have a fully working full-stack app with the frontend talking to your local backend.

> **Note on CORS:** the backend's `application.properties` already whitelists `http://127.0.0.1:5500` and `http://localhost:5500` (Live Server's default ports) in `app.cors.allowed-origins`. If Live Server opens on a different port for you, add it to that comma-separated list and restart the backend.

---

## Step 5 — Try it out

**As a shopper:**
1. Click **Sign Up** and create an account.
2. Browse the shop, add items to your cart, and check out.
3. Go to **My Orders** to track your order's status.

**As an admin:**
1. Log in with the seeded admin account: **admin@store.com / admin123**
2. You'll see an **Admin** link in the header — click it.
3. From the dashboard you can add/edit products, manage categories, update order statuses, and manage users.

---

## API Overview

All endpoints are prefixed with `/api`. Public endpoints need no token; others require a `Authorization: Bearer <token>` header (the frontend handles this automatically once you're logged in).

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/register` | Public | Create a new shopper account |
| POST | `/auth/login` | Public | Log in, returns a JWT |
| GET | `/products` | Public | List/search/filter products (paginated) |
| GET | `/products/{id}` | Public | Product details |
| POST/PUT/DELETE | `/products/**` | Admin | Manage products |
| GET | `/categories` | Public | List categories |
| POST/PUT/DELETE | `/categories/**` | Admin | Manage categories |
| GET/POST/PUT/DELETE | `/cart/**` | User | Manage your cart |
| POST | `/orders` | User | Place an order (checkout) |
| GET | `/orders/my` | User | Your order history |
| PUT | `/orders/{id}/cancel` | User | Cancel your own order |
| GET | `/orders/all` | Admin | All orders, with status filter |
| PUT | `/orders/{id}/status` | Admin | Update order status |
| GET | `/admin/dashboard` | Admin | Stats for the dashboard |
| GET | `/admin/users` | Admin | List all users |
| POST | `/upload/product-image` | Admin | Upload a product image |

---

## Troubleshooting

**"Cannot reach the server" toast in the frontend**
→ The backend isn't running, or it crashed. Check the VS Code terminal where you ran it for errors (most often a MySQL connection issue — double check `application.properties`).

**`Access to fetch ... has been blocked by CORS policy`**
→ Your Live Server port isn't in `app.cors.allowed-origins` in `application.properties`. Add it (e.g. `http://127.0.0.1:5501`) and restart the backend.

**`Communications link failure` / can't connect to MySQL**
→ MySQL isn't running, or the port (default 3306) / credentials in `application.properties` don't match your setup.

**Login fails right after registering**
→ Make sure the backend console doesn't show a startup error. If you changed `app.jwt.secret`, restart the backend cleanly (old tokens won't validate against a new secret).

**Port 8080 already in use**
→ Either stop whatever else is using it, or change `server.port` in `application.properties` (and update `API_BASE` at the top of `frontend/js/api.js` to match).

---

## Notes on the Demo Payment Flow

Payment methods (Card / UPI / COD) at checkout are **simulated** — no real payment gateway is integrated, and no real money moves. This keeps the project focused on the core full-stack patterns (auth, CRUD, relational data, role-based access) without needing third-party payment provider credentials. Swapping in a real gateway like Razorpay or Stripe would mean adding a payment service in the backend and a client SDK call in `checkout.html`.
