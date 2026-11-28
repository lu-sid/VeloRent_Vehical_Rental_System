-- ============================================================
-- VeloRent - Vehicle Rental Management System
-- File   : database/schema.sql
-- Purpose: CREATE DATABASE + CREATE TABLE (7 related tables)
-- Run    : mysql -u root -p < database/schema.sql
-- ============================================================

DROP DATABASE IF EXISTS velorent_db;
CREATE DATABASE velorent_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;
USE velorent_db;

-- ------------------------------------------------------------
-- 1. CUSTOMERS
-- ------------------------------------------------------------
CREATE TABLE customers (
    customer_id   INT           NOT NULL AUTO_INCREMENT,
    full_name     VARCHAR(100)  NOT NULL,
    email         VARCHAR(120)  NOT NULL,
    phone         VARCHAR(15)   NOT NULL,
    license_no    VARCHAR(30)   NOT NULL,
    address       VARCHAR(200)  NULL,
    city          VARCHAR(60)   NOT NULL DEFAULT 'Goa',
    created_at    DATE          NOT NULL DEFAULT (CURRENT_DATE),
    CONSTRAINT pk_customers          PRIMARY KEY (customer_id),
    CONSTRAINT uq_customers_email    UNIQUE (email),
    CONSTRAINT uq_customers_phone    UNIQUE (phone),
    CONSTRAINT uq_customers_license  UNIQUE (license_no),
    CONSTRAINT ck_customers_phone    CHECK (phone REGEXP '^[0-9]{10,15}$'),
    CONSTRAINT ck_customers_email    CHECK (email LIKE '%_@_%._%')
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- 2. VEHICLES
-- ------------------------------------------------------------
CREATE TABLE vehicles (
    vehicle_id       INT           NOT NULL AUTO_INCREMENT,
    registration_no  VARCHAR(20)   NOT NULL,
    brand            VARCHAR(50)   NOT NULL,
    model            VARCHAR(60)   NOT NULL,
    category         ENUM('Sedan','SUV','Hatchback','Luxury','Sports','Electric')
                                   NOT NULL DEFAULT 'Sedan',
    manufacture_year SMALLINT      NOT NULL,
    daily_rate       DECIMAL(10,2) NOT NULL,
    status           ENUM('Available','Rented','Maintenance','Inactive')
                                   NOT NULL DEFAULT 'Available',
    CONSTRAINT pk_vehicles         PRIMARY KEY (vehicle_id),
    CONSTRAINT uq_vehicles_reg     UNIQUE (registration_no),
    CONSTRAINT ck_vehicles_year    CHECK (manufacture_year BETWEEN 2000 AND 2030),
    CONSTRAINT ck_vehicles_rate    CHECK (daily_rate > 0)
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- 3. EMPLOYEES (staff who process the rentals)
-- ------------------------------------------------------------
CREATE TABLE employees (
    employee_id   INT           NOT NULL AUTO_INCREMENT,
    full_name     VARCHAR(100)  NOT NULL,
    role          ENUM('Manager','Rental Agent','Mechanic','Accountant')
                                NOT NULL DEFAULT 'Rental Agent',
    phone         VARCHAR(15)   NOT NULL,
    email         VARCHAR(120)  NOT NULL,
    hire_date     DATE          NOT NULL DEFAULT (CURRENT_DATE),
    CONSTRAINT pk_employees        PRIMARY KEY (employee_id),
    CONSTRAINT uq_employees_email  UNIQUE (email),
    CONSTRAINT uq_employees_phone  UNIQUE (phone),
    CONSTRAINT ck_employees_phone  CHECK (phone REGEXP '^[0-9]{10,15}$')
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- 4. RENTALS  (Customer 1--M Rentals, Vehicle 1--M Rentals,
--              Employee 1--M Rentals)
-- ------------------------------------------------------------
CREATE TABLE rentals (
    rental_id             INT           NOT NULL AUTO_INCREMENT,
    customer_id           INT           NOT NULL,
    vehicle_id            INT           NOT NULL,
    employee_id           INT           NOT NULL,
    rental_date           DATE          NOT NULL,
    expected_return_date  DATE          NOT NULL,
    total_amount          DECIMAL(12,2) NOT NULL,
    status                ENUM('Active','Completed','Cancelled')
                                        NOT NULL DEFAULT 'Active',
    CONSTRAINT pk_rentals            PRIMARY KEY (rental_id),
    CONSTRAINT fk_rentals_customer   FOREIGN KEY (customer_id)
        REFERENCES customers (customer_id) ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT fk_rentals_vehicle    FOREIGN KEY (vehicle_id)
        REFERENCES vehicles (vehicle_id)   ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT fk_rentals_employee   FOREIGN KEY (employee_id)
        REFERENCES employees (employee_id) ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT ck_rentals_dates      CHECK (expected_return_date >= rental_date),
    CONSTRAINT ck_rentals_amount     CHECK (total_amount >= 0)
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- 5. RETURNS  (Rental 1--1 Return)
-- ------------------------------------------------------------
CREATE TABLE returns (
    return_id     INT           NOT NULL AUTO_INCREMENT,
    rental_id     INT           NOT NULL,
    return_date   DATE          NOT NULL,
    late_fee      DECIMAL(10,2) NOT NULL DEFAULT 0,
    damage_fee    DECIMAL(10,2) NOT NULL DEFAULT 0,
    remarks       VARCHAR(255)  NULL,
    CONSTRAINT pk_returns          PRIMARY KEY (return_id),
    CONSTRAINT uq_returns_rental   UNIQUE (rental_id),
    CONSTRAINT fk_returns_rental   FOREIGN KEY (rental_id)
        REFERENCES rentals (rental_id) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT ck_returns_fees     CHECK (late_fee >= 0 AND damage_fee >= 0)
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- 6. PAYMENTS  (Rental 1--M Payments)
-- ------------------------------------------------------------
CREATE TABLE payments (
    payment_id    INT           NOT NULL AUTO_INCREMENT,
    rental_id     INT           NOT NULL,
    amount        DECIMAL(12,2) NOT NULL,
    payment_date  DATE          NOT NULL,
    method        ENUM('UPI','Cash','Card','Bank Transfer')
                                NOT NULL DEFAULT 'UPI',
    status        ENUM('Completed','Pending','Failed')
                                NOT NULL DEFAULT 'Pending',
    CONSTRAINT pk_payments          PRIMARY KEY (payment_id),
    CONSTRAINT fk_payments_rental   FOREIGN KEY (rental_id)
        REFERENCES rentals (rental_id) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT ck_payments_amount   CHECK (amount > 0)
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- 7. MAINTENANCE  (Vehicle 1--M Maintenance)
-- ------------------------------------------------------------
CREATE TABLE maintenance (
    maintenance_id  INT           NOT NULL AUTO_INCREMENT,
    vehicle_id      INT           NOT NULL,
    service_date    DATE          NOT NULL,
    description     VARCHAR(200)  NOT NULL,
    cost            DECIMAL(10,2) NOT NULL DEFAULT 0,
    status          ENUM('Pending','In Progress','Completed')
                                  NOT NULL DEFAULT 'Pending',
    CONSTRAINT pk_maintenance          PRIMARY KEY (maintenance_id),
    CONSTRAINT fk_maintenance_vehicle  FOREIGN KEY (vehicle_id)
        REFERENCES vehicles (vehicle_id) ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT ck_maintenance_cost     CHECK (cost >= 0)
) ENGINE=InnoDB;

-- Helpful indexes for searching / joins
CREATE INDEX idx_rentals_status   ON rentals (status);
CREATE INDEX idx_rentals_dates    ON rentals (rental_date, expected_return_date);
CREATE INDEX idx_payments_status  ON payments (status);
CREATE INDEX idx_vehicles_status  ON vehicles (status);
