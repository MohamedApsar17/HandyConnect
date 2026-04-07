-- HandyConnect Database Schema
CREATE DATABASE IF NOT EXISTS handyconnect;
USE handyconnect;

-- Users table
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    address TEXT,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    role ENUM('USER', 'PROVIDER', 'ADMIN') DEFAULT 'USER',
    avatar_url VARCHAR(500),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Service Providers (extends users)
CREATE TABLE service_providers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNIQUE NOT NULL,
    category ENUM('ELECTRICIAN','PLUMBER','IRONING','CLEANING','MECHANIC','COOKING','HELPMAN') NOT NULL,
    description TEXT,
    experience_years INT DEFAULT 0,
    hourly_rate DECIMAL(10,2),
    is_available BOOLEAN DEFAULT TRUE,
    avg_rating DECIMAL(3,2) DEFAULT 0.00,
    total_reviews INT DEFAULT 0,
    total_earnings DECIMAL(12,2) DEFAULT 0.00,
    service_radius_km INT DEFAULT 10,
    verified BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Service Bookings
CREATE TABLE bookings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    provider_id BIGINT NOT NULL,
    category ENUM('ELECTRICIAN','PLUMBER','IRONING','CLEANING','MECHANIC','COOKING','HELPMAN') NOT NULL,
    description TEXT,
    address TEXT NOT NULL,
    scheduled_date DATE NOT NULL,
    scheduled_time TIME NOT NULL,
    status ENUM('PENDING','ACCEPTED','IN_PROGRESS','COMPLETED','CANCELLED','REJECTED') DEFAULT 'PENDING',
    total_amount DECIMAL(10,2),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (provider_id) REFERENCES service_providers(id)
);

-- Reviews & Ratings
CREATE TABLE reviews (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    booking_id BIGINT UNIQUE NOT NULL,
    user_id BIGINT NOT NULL,
    provider_id BIGINT NOT NULL,
    rating INT CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (provider_id) REFERENCES service_providers(id)
);

-- Marketplace Items
CREATE TABLE marketplace_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    seller_id BIGINT NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    category VARCHAR(100),
    condition_type ENUM('NEW','LIKE_NEW','GOOD','FAIR','POOR') DEFAULT 'GOOD',
    image_url VARCHAR(500),
    is_sold BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (seller_id) REFERENCES users(id)
);

-- Emergency Requests
CREATE TABLE emergency_requests (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    requester_id BIGINT NOT NULL,
    item_name VARCHAR(200) NOT NULL,
    description TEXT,
    urgency_level ENUM('LOW','MEDIUM','HIGH','CRITICAL') DEFAULT 'HIGH',
    status ENUM('OPEN','RESPONDED','FULFILLED','CANCELLED') DEFAULT 'OPEN',
    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8),
    address TEXT,
    responder_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fulfilled_at TIMESTAMP,
    FOREIGN KEY (requester_id) REFERENCES users(id),
    FOREIGN KEY (responder_id) REFERENCES users(id)
);

-- Chat Messages
CREATE TABLE chat_messages (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    sender_id BIGINT NOT NULL,
    receiver_id BIGINT NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    reference_type ENUM('BOOKING','MARKETPLACE','EMERGENCY','GENERAL'),
    reference_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id),
    FOREIGN KEY (receiver_id) REFERENCES users(id)
);

-- Notifications
CREATE TABLE notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    title VARCHAR(200) NOT NULL,
    message TEXT,
    type ENUM('BOOKING','EMERGENCY','MARKETPLACE','CHAT','SYSTEM') DEFAULT 'SYSTEM',
    is_read BOOLEAN DEFAULT FALSE,
    reference_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- =========================================
-- SAMPLE DATA
-- =========================================

-- Admin user (password: Admin@123)
INSERT INTO users (name, email, password, phone, address, latitude, longitude, role) VALUES
('Admin User', 'admin@handyconnect.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh9i', '9999999999', 'HQ, Tech Park, Coimbatore', 11.0168, 76.9558, 'ADMIN');

-- Sample Users (password: Test@123)
INSERT INTO users (name, email, password, phone, address, latitude, longitude, role) VALUES
('Arjun Kumar', 'arjun@example.com', '$2a$10$slYQmyNdGzTn7ZLBXBChFOC9f6kNJMnPVHdpLW.E6eNz2/sXbWqxm', '9876543210', '12 Anna Nagar, Coimbatore', 11.0230, 76.9623, 'USER'),
('Priya Sharma', 'priya@example.com', '$2a$10$slYQmyNdGzTn7ZLBXBChFOC9f6kNJMnPVHdpLW.E6eNz2/sXbWqxm', '9876543211', '45 RS Puram, Coimbatore', 11.0030, 76.9508, 'USER'),
('Ravi Patel', 'ravi@example.com', '$2a$10$slYQmyNdGzTn7ZLBXBChFOC9f6kNJMnPVHdpLW.E6eNz2/sXbWqxm', '9876543212', '78 Gandhipuram, Coimbatore', 11.0118, 76.9718, 'USER');

-- Service Providers (password: Test@123)
INSERT INTO users (name, email, password, phone, address, latitude, longitude, role) VALUES
('Suresh Electricals', 'suresh@example.com', '$2a$10$slYQmyNdGzTn7ZLBXBChFOC9f6kNJMnPVHdpLW.E6eNz2/sXbWqxm', '9876543220', '15 Peelamedu, Coimbatore', 11.0340, 77.0230, 'PROVIDER'),
('Mohan Plumbing', 'mohan@example.com', '$2a$10$slYQmyNdGzTn7ZLBXBChFOC9f6kNJMnPVHdpLW.E6eNz2/sXbWqxm', '9876543221', '33 Saibaba Colony, Coimbatore', 11.0250, 76.9650, 'PROVIDER'),
('Lakshmi Cleaning', 'lakshmi@example.com', '$2a$10$slYQmyNdGzTn7ZLBXBChFOC9f6kNJMnPVHdpLW.E6eNz2/sXbWqxm', '9876543222', '22 Singanallur, Coimbatore', 10.9990, 77.0180, 'PROVIDER'),
('Raja Mechanic', 'raja@example.com', '$2a$10$slYQmyNdGzTn7ZLBXBChFOC9f6kNJMnPVHdpLW.E6eNz2/sXbWqxm', '9876543223', '5 Ukkadam, Coimbatore', 10.9870, 76.9620, 'PROVIDER'),
('Anitha Cook', 'anitha@example.com', '$2a$10$slYQmyNdGzTn7ZLBXBChFOC9f6kNJMnPVHdpLW.E6eNz2/sXbWqxm', '9876543224', '88 Vadavalli, Coimbatore', 11.0080, 76.8980, 'PROVIDER');

INSERT INTO service_providers (user_id, category, description, experience_years, hourly_rate, avg_rating, total_reviews, verified) VALUES
(5, 'ELECTRICIAN', 'Expert in all electrical works, wiring, inverter installation, panel repair', 8, 350.00, 4.7, 124, TRUE),
(6, 'PLUMBER', 'Specializes in pipe fitting, leakage repair, bathroom fitting, drainage', 6, 300.00, 4.5, 89, TRUE),
(7, 'CLEANING', 'Home, office, and deep cleaning expert. Bring own equipment.', 4, 250.00, 4.8, 201, TRUE),
(8, 'MECHANIC', 'Two-wheeler and four-wheeler repair at your doorstep', 10, 400.00, 4.6, 156, TRUE),
(9, 'COOKING', 'Expert in South Indian, North Indian, and Chinese cuisines for events', 5, 500.00, 4.9, 78, TRUE);

-- Sample Bookings
INSERT INTO bookings (user_id, provider_id, category, description, address, scheduled_date, scheduled_time, status, total_amount) VALUES
(2, 1, 'ELECTRICIAN', 'Fan not working and socket issue in bedroom', '12 Anna Nagar, Coimbatore', CURDATE() + INTERVAL 1 DAY, '10:00:00', 'PENDING', 700.00),
(3, 2, 'PLUMBER', 'Kitchen sink leakage repair', '45 RS Puram, Coimbatore', CURDATE() + INTERVAL 2 DAY, '09:00:00', 'ACCEPTED', 600.00),
(4, 3, 'CLEANING', 'Full home deep cleaning - 3BHK', '78 Gandhipuram, Coimbatore', CURDATE() - INTERVAL 3 DAY, '08:00:00', 'COMPLETED', 1500.00);

-- Sample Marketplace Items
INSERT INTO marketplace_items (seller_id, title, description, price, category, condition_type, is_sold, latitude, longitude) VALUES
(2, 'Samsung 43" Smart TV', 'Barely used, excellent condition. 2 years old. Remote and stand included.', 15000.00, 'Electronics', 'LIKE_NEW', FALSE, 11.0230, 76.9623),
(3, 'Wooden Study Table', 'Solid wood study table with drawer. 4 feet wide.', 3500.00, 'Furniture', 'GOOD', FALSE, 11.0030, 76.9508),
(4, 'Atlas Cycle', 'Working condition cycle, used for 1 year. Serviced recently.', 2500.00, 'Sports', 'GOOD', FALSE, 11.0118, 76.9718);

-- Sample Emergency Requests
INSERT INTO emergency_requests (requester_id, item_name, description, urgency_level, status, latitude, longitude, address) VALUES
(2, 'Baby Milk Powder', 'Need Nan Pro Stage 1 urgently for infant. Running out at midnight.', 'CRITICAL', 'OPEN', 11.0230, 76.9623, '12 Anna Nagar, Coimbatore'),
(3, 'Blood Pressure Medicine', 'Need Amlodipine 5mg for elderly parent. Pharmacy closed.', 'HIGH', 'RESPONDED', 11.0030, 76.9508, '45 RS Puram, Coimbatore');

-- Sample Reviews
INSERT INTO reviews (booking_id, user_id, provider_id, rating, comment) VALUES
(3, 4, 3, 5, 'Lakshmi did an amazing job! The house was spotless. Very professional and thorough.');
