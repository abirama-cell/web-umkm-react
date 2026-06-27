-- Create Database
CREATE DATABASE IF NOT EXISTS umkm_toko;
USE umkm_toko;

-- Table structure for products
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  stock INT NOT NULL,
  image TEXT
);

-- Table structure for orders
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(255),
  total_price DECIMAL(10, 2),
  items TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  payment_method VARCHAR(50) DEFAULT 'QRIS',
  payment_proof TEXT,
  order_date DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Table structure for payment_methods
CREATE TABLE IF NOT EXISTS payment_methods (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  qr_image TEXT,
  is_active BOOLEAN DEFAULT TRUE
);

-- Seed initial payment method
INSERT INTO payment_methods (name, qr_image) VALUES ('QRIS', 'default_qris.png');
