# 🔧 HandyConnect – AI-Powered Community Service Platform

> A full-stack web application connecting users with local service providers and enabling emergency item sharing within neighborhoods.

---

## 📁 Project Structure

```
handyconnect/
├── frontend/                          # React Frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── shared/
│   │   │       └── Navbar.js          # Navigation bar
│   │   ├── context/
│   │   │   └── AuthContext.js         # JWT Auth state management
│   │   ├── pages/
│   │   │   ├── HomePage.js            # Landing page with hero & categories
│   │   │   ├── LoginPage.js           # User login
│   │   │   ├── RegisterPage.js        # User registration
│   │   │   ├── ServicesPage.js        # Browse & book service providers
│   │   │   ├── BookingsPage.js        # View & manage bookings
│   │   │   ├── MarketplacePage.js     # Buy/sell items locally
│   │   │   ├── EmergencyPage.js       # Emergency request board
│   │   │   ├── ChatPage.js            # Real-time messaging
│   │   │   ├── ProviderDashboard.js   # Provider management
│   │   │   ├── AdminDashboard.js      # Admin panel
│   │   │   └── ProfilePage.js         # User profile
│   │   ├── styles/
│   │   │   └── globals.css            # Design system & global styles
│   │   ├── utils/
│   │   │   └── api.js                 # Axios API client & endpoints
│   │   ├── App.js                     # Routes & Layout
│   │   └── index.js
│   └── package.json
│
├── backend/                           # Spring Boot Backend
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/handyconnect/
│       │   ├── HandyConnectApplication.java
│       │   ├── config/
│       │   │   └── SecurityConfig.java        # Spring Security + CORS
│       │   ├── controller/
│       │   │   ├── AuthController.java        # /auth/register, /auth/login
│       │   │   ├── UserController.java        # /users/me, /users/{id}
│       │   │   ├── ServiceProviderController.java  # /providers/**
│       │   │   ├── BookingController.java     # /bookings/**
│       │   │   ├── MarketplaceController.java # /marketplace/**
│       │   │   └── OtherControllers.java      # Emergency, Chat, Review, Admin
│       │   ├── entity/
│       │   │   ├── User.java
│       │   │   ├── ServiceProvider.java
│       │   │   ├── Booking.java
│       │   │   ├── MarketplaceItem.java
│       │   │   ├── EmergencyRequest.java
│       │   │   ├── ChatMessage.java
│       │   │   └── Review.java
│       │   ├── repository/            # Spring Data JPA repositories
│       │   ├── security/
│       │   │   ├── JwtUtils.java
│       │   │   ├── JwtAuthFilter.java
│       │   │   └── UserDetailsServiceImpl.java
│       │   └── dto/
│       │       └── AuthDTO.java
│       └── resources/
│           └── application.properties
│
└── database/
    └── schema.sql                     # Full MySQL schema + sample data
```

---

## 🚀 Prerequisites

- **Java 17+**
- **Node.js 18+** and npm
- **MySQL 8.0+**
- **Maven 3.8+**

---

## 🛠️ Setup Instructions

### Step 1: Database Setup

```bash
# Login to MySQL
mysql -u root -p

# Run the schema file
source /path/to/handyconnect/database/schema.sql

# Or manually:
mysql -u root -p < database/schema.sql
```

This creates the `handyconnect` database with all tables and sample data.

---

### Step 2: Backend Setup

```bash
cd backend

# Update database credentials
# Edit: src/main/resources/application.properties
# Change: spring.datasource.password=YOUR_MYSQL_PASSWORD

# Build and run
mvn clean install
mvn spring-boot:run
```

Backend starts at: **http://localhost:8080/api**

---

### Step 3: Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

Frontend starts at: **http://localhost:3000**

---

## 🔑 Demo Accounts

| Role     | Email                        | Password   |
|----------|------------------------------|------------|
| Admin    | admin@handyconnect.com       | Admin@123  |
| User     | arjun@example.com            | Test@123   |
| User     | priya@example.com            | Test@123   |
| Provider | suresh@example.com (Electrician) | Test@123  |
| Provider | mohan@example.com (Plumber)  | Test@123   |
| Provider | lakshmi@example.com (Cleaning)| Test@123  |
| Provider | raja@example.com (Mechanic)  | Test@123   |
| Provider | anitha@example.com (Cook)    | Test@123   |

---

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login & get JWT token |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/users/me | Get current user profile |
| PUT | /api/users/me | Update profile |
| GET | /api/users/{id} | Get user by ID |

### Service Providers
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/providers | List all providers |
| GET | /api/providers/available | List available providers |
| GET | /api/providers/category/{cat} | Filter by category |
| GET | /api/providers/nearby | Get nearby (with lat/lng) |
| GET | /api/providers/{id} | Get provider details |
| GET | /api/providers/me | My provider profile |
| POST | /api/providers/register | Register as provider |
| PUT | /api/providers/me | Update provider profile |

### Bookings
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/bookings | Create booking |
| GET | /api/bookings/my | My bookings (user) |
| GET | /api/bookings/provider | My requests (provider) |
| GET | /api/bookings/{id} | Get booking |
| PUT | /api/bookings/{id}/status | Update status |
| DELETE | /api/bookings/{id} | Cancel booking |

### Marketplace
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/marketplace | List all items |
| GET | /api/marketplace/search?keyword= | Search items |
| POST | /api/marketplace | Post item |
| GET | /api/marketplace/my | My listings |
| PUT | /api/marketplace/{id}/mark-sold | Mark as sold |
| DELETE | /api/marketplace/{id} | Remove listing |

### Emergency
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/emergency | List open requests |
| POST | /api/emergency | Create request |
| PUT | /api/emergency/{id}/respond | Respond to request |
| PUT | /api/emergency/{id}/fulfill | Mark fulfilled |

### Chat
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/chat/conversation/{partnerId} | Get messages |
| POST | /api/chat/send | Send message |
| GET | /api/chat/partners | Get all chat partners |

### Reviews
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/reviews/provider/{id} | Get provider reviews |
| POST | /api/reviews | Submit review |

### Admin (ADMIN role only)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/admin/stats | Platform statistics |
| GET | /api/admin/users | All users |
| PUT | /api/admin/users/{id}/deactivate | Deactivate user |
| GET | /api/admin/bookings | All bookings |
| DELETE | /api/admin/marketplace/{id} | Remove spam item |

---

## 🎨 Features Implemented

### ✅ User Features
- [x] JWT Authentication (Register / Login / Role-based)
- [x] Service Booking with Date, Time, Address, Description
- [x] Booking History with Status Tracking
- [x] AI-Ready Provider Recommendation (Nearby + Rating sort)
- [x] Marketplace – Post, Browse, Search items
- [x] Chat with Seller from Marketplace
- [x] Emergency Request Board
- [x] Real-time-ready Chat system
- [x] Ratings & Reviews after completion
- [x] Profile Management

### ✅ Provider Features
- [x] Accept / Reject bookings
- [x] Update booking status (Pending → Accepted → In Progress → Completed)
- [x] Toggle availability
- [x] View earnings
- [x] Rating tracking

### ✅ Admin Features
- [x] Platform statistics dashboard
- [x] User management (view & deactivate)
- [x] Booking oversight
- [x] Spam listing removal

---

## 🧠 AI Recommendation Logic

The `/providers/nearby` endpoint uses Haversine formula in SQL to:
1. Calculate distance from user's GPS coordinates to provider
2. Filter providers within their `serviceRadiusKm`
3. Sort by distance ASC, then avgRating DESC

This provides location-aware + quality-sorted recommendations.

---

## 🔐 Security

- Passwords hashed with BCrypt
- JWT tokens with 24h expiry (configurable)
- Role-based endpoint authorization (`@EnableMethodSecurity`)
- CORS configured for frontend origin only
- Stateless sessions (no server-side sessions)

---

## 🏗️ Production Checklist

- [ ] Change `spring.jpa.hibernate.ddl-auto` from `validate` to production setting
- [ ] Use environment variables for secrets (not hardcoded)
- [ ] Set up MySQL SSL in production
- [ ] Configure email notifications for bookings & emergency requests
- [ ] Add WebSocket support for real-time chat (Spring WebSocket is included in pom.xml)
- [ ] Deploy frontend to CDN (Vercel/Netlify)
- [ ] Deploy backend to cloud (AWS/GCP/Railway)
- [ ] Add Redis for session/caching
- [ ] Implement push notifications for emergency alerts
