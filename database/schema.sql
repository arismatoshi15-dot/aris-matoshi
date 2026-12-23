-- Skema relacionale për projektin Explore Kosovo (MySQL 8+).
CREATE DATABASE IF NOT EXISTS explore_kosovo
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE explore_kosovo;

CREATE TABLE regions (
  region_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE categories (
  category_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(40) NOT NULL UNIQUE
);

CREATE TABLE users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  display_name VARCHAR(80) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE destinations (
  destination_id INT AUTO_INCREMENT PRIMARY KEY,
  region_id INT NOT NULL,
  category_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  description VARCHAR(500) NOT NULL,
  image_url VARCHAR(500),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_destination_region FOREIGN KEY (region_id) REFERENCES regions(region_id),
  CONSTRAINT fk_destination_category FOREIGN KEY (category_id) REFERENCES categories(category_id),
  CONSTRAINT uq_destination_region_name UNIQUE (region_id, name)
);

CREATE TABLE favorites (
  user_id INT NOT NULL,
  destination_id INT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, destination_id),
  CONSTRAINT fk_favorite_user FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
  CONSTRAINT fk_favorite_destination FOREIGN KEY (destination_id) REFERENCES destinations(destination_id) ON DELETE CASCADE
);

-- Lidhjet: regions 1:N destinations; categories 1:N destinations;
-- users N:M destinations përmes tabelës lidhëse favorites.
