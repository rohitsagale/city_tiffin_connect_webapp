create database city_tiffin_connect;
use city_tiffin_connect;
-- =============================================
-- City Tiffin Connect Database Schema
-- =============================================
-- Create database
CREATE DATABASE IF NOT EXISTS city_tiffin_connect;
USE city_tiffin_connect;
-- =============================================
-- Table: users
-- =============================================
CREATE TABLE users (
 id INT AUTO_INCREMENT PRIMARY KEY,
 email VARCHAR(255) UNIQUE NOT NULL,
 password_hash VARCHAR(255) NOT NULL,
 role ENUM('user', 'provider', 'admin') NOT NULL DEFAULT 'user',
 full_name VARCHAR(255) NOT NULL,
 phone VARCHAR(20),
 address TEXT,
 profile_image VARCHAR(500),
 is_active BOOLEAN DEFAULT TRUE,
 email_verified BOOLEAN DEFAULT FALSE,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
-- =============================================
-- Table: providers
-- =============================================
CREATE TABLE providers (
 id INT AUTO_INCREMENT PRIMARY KEY,
 user_id INT NOT NULL,
 business_name VARCHAR(255) NOT NULL,
 description TEXT,
 cuisine_type VARCHAR(100) NOT NULL,
 experience_years INT,
 fssai_license VARCHAR(100),
 price_range VARCHAR(50),
 service_areas TEXT,
 delivery_time VARCHAR(50),
 is_approved BOOLEAN DEFAULT FALSE,
 is_featured BOOLEAN DEFAULT FALSE,
 overall_rating DECIMAL(3, 2) DEFAULT 0.00,
 total_ratings INT DEFAULT 0,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
 INDEX idx_providers_user_id (user_id),
 INDEX idx_providers_approved (is_approved),
 INDEX idx_providers_cuisine (cuisine_type)
);
-- =============================================
-- Table: provider_menus
-- =============================================
CREATE TABLE provider_menus (
 id INT AUTO_INCREMENT PRIMARY KEY,
 provider_id INT NOT NULL,
 day_of_week ENUM('1', '2', '3', '4', '5', '6', '7') NOT NULL COMMENT '1=Monday, 7=Sunday',
 meal_type ENUM('breakfast', 'lunch', 'dinner') NOT NULL,
 items TEXT NOT NULL,
 price DECIMAL(10, 2),
 is_available BOOLEAN DEFAULT TRUE,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (provider_id) REFERENCES providers(id) ON DELETE CASCADE,
 INDEX idx_menu_provider (provider_id),
 INDEX idx_menu_day (day_of_week),
 UNIQUE KEY unique_menu_entry (provider_id, day_of_week, meal_type)
);
-- =============================================
-- Table: subscriptions
-- =============================================
CREATE TABLE subscriptions (
 id INT AUTO_INCREMENT PRIMARY KEY,
 user_id INT NOT NULL,
 provider_id INT NOT NULL,
 plan_type ENUM('weekly', 'monthly', 'quarterly') NOT NULL,
 price DECIMAL(10, 2) NOT NULL,
 start_date DATE NOT NULL,
 end_date DATE NOT NULL,
 status ENUM('active', 'cancelled', 'completed', 'paused') DEFAULT 'active',
 meals_per_day INT DEFAULT 2,
 delivery_address TEXT,
 special_instructions TEXT,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
 FOREIGN KEY (provider_id) REFERENCES providers(id) ON DELETE CASCADE,
 INDEX idx_subscriptions_user (user_id),
 INDEX idx_subscriptions_provider (provider_id),
 INDEX idx_subscriptions_status (status)
);
-- =============================================
-- Table: payments
-- =============================================
CREATE TABLE payments (
 id INT AUTO_INCREMENT PRIMARY KEY,
 subscription_id INT NOT NULL,
 user_id INT NOT NULL,
 amount DECIMAL(10, 2) NOT NULL,
 payment_method VARCHAR(50) NOT NULL,
 transaction_id VARCHAR(255) UNIQUE,
 payment_status ENUM('pending', 'success', 'failed', 'refunded') DEFAULT 'pending',
 razorpay_order_id VARCHAR(255),
 razorpay_payment_id VARCHAR(255),
 razorpay_signature VARCHAR(255),
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (subscription_id) REFERENCES subscriptions(id) ON DELETE CASCADE,
 FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
 INDEX idx_payments_user (user_id),
 INDEX idx_payments_status (payment_status),
 INDEX idx_payments_subscription (subscription_id)
);
-- =============================================
-- Table: feedback
-- =============================================
CREATE TABLE feedback (
 id INT AUTO_INCREMENT PRIMARY KEY,
 user_id INT NOT NULL,
 provider_id INT NOT NULL,
 subscription_id INT,
 rating DECIMAL(2, 1) NOT NULL CHECK (
  rating BETWEEN 1 AND 5
 ),
 comment TEXT,
 food_quality_rating INT CHECK (
  food_quality_rating BETWEEN 1 AND 5
 ),
 delivery_time_rating INT CHECK (
  delivery_time_rating BETWEEN 1 AND 5
 ),
 packaging_rating INT CHECK (
  packaging_rating BETWEEN 1 AND 5
 ),
 is_approved BOOLEAN DEFAULT TRUE,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
 FOREIGN KEY (provider_id) REFERENCES providers(id) ON DELETE CASCADE,
 FOREIGN KEY (subscription_id) REFERENCES subscriptions(id) ON DELETE
 SET NULL,
  INDEX idx_feedback_user (user_id),
  INDEX idx_feedback_provider (provider_id),
  INDEX idx_feedback_rating (rating)
);
-- =============================================
-- Table: complaints
-- =============================================
CREATE TABLE complaints (
 id INT AUTO_INCREMENT PRIMARY KEY,
 user_id INT NOT NULL,
 provider_id INT,
 subscription_id INT,
 type VARCHAR(50) NOT NULL,
 subject VARCHAR(255) NOT NULL,
 description TEXT NOT NULL,
 priority ENUM('low', 'medium', 'high', 'urgent') DEFAULT 'medium',
 status ENUM('pending', 'in_progress', 'resolved', 'rejected') DEFAULT 'pending',
 expected_resolution TEXT,
 admin_notes TEXT,
 resolved_by INT,
 resolved_at TIMESTAMP NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
 FOREIGN KEY (provider_id) REFERENCES providers(id) ON DELETE
 SET NULL,
  FOREIGN KEY (subscription_id) REFERENCES subscriptions(id) ON DELETE
 SET NULL,
  FOREIGN KEY (resolved_by) REFERENCES users(id) ON DELETE
 SET NULL,
  INDEX idx_complaints_user (user_id),
  INDEX idx_complaints_status (status),
  INDEX idx_complaints_priority (priority)
);
-- =============================================
-- Table: provider_hours
-- =============================================
CREATE TABLE provider_hours (
 id INT AUTO_INCREMENT PRIMARY KEY,
 provider_id INT NOT NULL,
 day_of_week ENUM('1', '2', '3', '4', '5', '6', '7') NOT NULL COMMENT '1=Monday, 7=Sunday',
 opening_time TIME,
 closing_time TIME,
 is_closed BOOLEAN DEFAULT FALSE,
 FOREIGN KEY (provider_id) REFERENCES providers(id) ON DELETE CASCADE,
 UNIQUE KEY unique_provider_day (provider_id, day_of_week)
);
-- =============================================
-- Table: provider_images
-- =============================================
CREATE TABLE provider_images (
 id INT AUTO_INCREMENT PRIMARY KEY,
 provider_id INT NOT NULL,
 image_url VARCHAR(500) NOT NULL,
 image_type ENUM('gallery', 'food', 'kitchen', 'license') NOT NULL,
 is_primary BOOLEAN DEFAULT FALSE,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (provider_id) REFERENCES providers(id) ON DELETE CASCADE,
 INDEX idx_images_provider (provider_id),
 INDEX idx_images_type (image_type)
);
-- =============================================
-- Table: user_favorites
-- =============================================
CREATE TABLE user_favorites (
 id INT AUTO_INCREMENT PRIMARY KEY,
 user_id INT NOT NULL,
 provider_id INT NOT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
 FOREIGN KEY (provider_id) REFERENCES providers(id) ON DELETE CASCADE,
 UNIQUE KEY unique_user_favorite (user_id, provider_id),
 INDEX idx_favorites_user (user_id)
);
-- =============================================
-- Table: notifications
-- =============================================
CREATE TABLE notifications (
 id INT AUTO_INCREMENT PRIMARY KEY,
 user_id INT NOT NULL,
 title VARCHAR(255) NOT NULL,
 message TEXT NOT NULL,
 type VARCHAR(50) NOT NULL,
 is_read BOOLEAN DEFAULT FALSE,
 related_entity_type VARCHAR(50),
 related_entity_id INT,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
 INDEX idx_notifications_user (user_id),
 INDEX idx_notifications_read (is_read),
 INDEX idx_notifications_type (type)
);
-- =============================================
-- Table: admin_settings
-- =============================================
CREATE TABLE admin_settings (
 id INT AUTO_INCREMENT PRIMARY KEY,
 setting_key VARCHAR(100) UNIQUE NOT NULL,
 setting_value TEXT NOT NULL,
 description TEXT,
 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
-- =============================================
-- Indexes for better performance
-- =============================================
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_providers_rating ON providers(overall_rating);
CREATE INDEX idx_subscriptions_dates ON subscriptions(start_date, end_date);
CREATE INDEX idx_payments_created ON payments(created_at);
CREATE INDEX idx_feedback_created ON feedback(created_at);
CREATE INDEX idx_complaints_created ON complaints(created_at);
-- =============================================
-- Sample Data Insertion
-- =============================================
-- Insert admin user
INSERT INTO users (
  email,
  password_hash,
  role,
  full_name,
  phone,
  address,
  is_active,
  email_verified
 )
VALUES (
  'admin@citytiffin.com',
  '$2b$12$LQv3c1yqBWVHxkd0g6f7OuBbT7g4Zz4JgVnV9V8e8n9nV8v7nV8v7',
  'admin',
  'System Admin',
  '+91 9876543210',
  'Admin Office, Pune',
  TRUE,
  TRUE
 );
-- Insert sample provider user
INSERT INTO users (
  email,
  password_hash,
  role,
  full_name,
  phone,
  address,
  is_active,
  email_verified
 )
VALUES (
  'mama@kitchen.com',
  '$2b$12$LQv3c1yqBWVHxkd0g6f7OuBbT7g4Zz4JgVnV9V8e8n9nV8v7nV8v7',
  'provider',
  'Mrs. Sharma',
  '+91 9876543211',
  'Kothrud, Pune',
  TRUE,
  TRUE
 );
-- Insert provider details
INSERT INTO providers (
  user_id,
  business_name,
  description,
  cuisine_type,
  experience_years,
  price_range,
  service_areas,
  delivery_time,
  is_approved,
  overall_rating,
  total_ratings
 )
VALUES (
  2,
  'Mama''s Kitchen',
  'Authentic Maharashtrian home-cooked meals prepared with traditional recipes and fresh ingredients. Family-run service with 15+ years of experience.',
  'Maharashtrian',
  15,
  '2000-2500',
  'Kothrud, FC Road, Shivajinagar',
  '30-40 mins',
  TRUE,
  4.5,
  120
 );
-- Insert sample menu
INSERT INTO provider_menus (
  provider_id,
  day_of_week,
  meal_type,
  items,
  price,
  is_available
 )
VALUES (
  1,
  '1',
  'lunch',
  'Puran Poli, Batata Bhaji, Rice, Dal, Salad',
  120.00,
  TRUE
 ),
 (
  1,
  '1',
  'dinner',
  'Masale Bhat, Aloo Sabzi, Papad, Curd',
  120.00,
  TRUE
 ),
 (
  1,
  '2',
  'lunch',
  'Varan Bhaat, Aloo Palak, Chapati, Pickle',
  120.00,
  TRUE
 ),
 (
  1,
  '2',
  'dinner',
  'Sabudana Khichdi, Peanut Sabzi, Buttermilk',
  120.00,
  TRUE
 );
-- Insert business hours
INSERT INTO provider_hours (
  provider_id,
  day_of_week,
  opening_time,
  closing_time,
  is_closed
 )
VALUES (1, '1', '09:00:00', '21:00:00', FALSE),
 (1, '2', '09:00:00', '21:00:00', FALSE),
 (1, '3', '09:00:00', '21:00:00', FALSE),
 (1, '4', '09:00:00', '21:00:00', FALSE),
 (1, '5', '09:00:00', '21:00:00', FALSE),
 (1, '6', '09:00:00', '21:00:00', FALSE),
 (1, '7', '09:00:00', '15:00:00', FALSE);
-- Insert admin settings
INSERT INTO admin_settings (setting_key, setting_value, description)
VALUES (
  'app_name',
  'City Tiffin Connect',
  'Application Name'
 ),
 (
  'support_email',
  'support@citytiffin.com',
  'Support Email Address'
 ),
 (
  'support_phone',
  '+91 9876543210',
  'Support Phone Number'
 ),
 (
  'razorpay_enabled',
  'true',
  'Enable Razorpay Payments'
 ),
 (
  'provider_approval_required',
  'true',
  'Require admin approval for providers'
 );
-- =============================================
-- Display created tables
-- =============================================
SELECT TABLE_NAME,
 TABLE_ROWS
FROM INFORMATION_SCHEMA.TABLES
WHERE TABLE_SCHEMA = 'city_tiffin_connect';