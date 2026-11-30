# VeloRent™ | Vehicle Rental Management System

> A full-stack vehicle rental management system combining a premium automotive interface with a structured MySQL relational database.

---

## Project Contributors

**Satyam Bhagat**
**Siddhi Shetye**
**Siya Dicholkar**

---

![HTML5](https://img.shields.io/badge/HTML5-Frontend-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Styling-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Frontend-F7DF1E?logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933?logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-Backend-000000?logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?logo=mysql&logoColor=white)

---

## Table of Contents

- [Project Overview](#project-overview)
- [Problem Statement](#problem-statement)
- [Objectives](#objectives)
- [Key Features](#key-features)
- [System Modules](#system-modules)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Project Structure](#project-structure)
- [Database Design](#database-design)
- [Entity Relationship Diagram](#entity-relationship-diagram)
- [Relational Schema](#relational-schema)
- [Database Constraints](#database-constraints)
- [Database Views](#database-views)
- [SQL Queries](#sql-queries)
- [Reports and Analytics](#reports-and-analytics)
- [API Documentation](#api-documentation)
- [Business Logic](#business-logic)
- [Installation and Setup](#installation-and-setup)
- [Application Workflow](#application-workflow)
- [Validation and Error Handling](#validation-and-error-handling)
- [Testing](#testing)
- [DBMS Requirements](#dbms-requirements)
- [Limitations](#limitations)
- [Future Enhancements](#future-enhancements)
- [Troubleshooting](#troubleshooting)
- [Contributors](#contributors)
- [Conclusion](#conclusion)

---

## Project Overview

**VeloRent** is a full-stack Vehicle Rental Management System developed as a Database Management Systems (DBMS) academic project.

The application provides a centralized platform for managing customers, vehicles, employees, rental transactions, vehicle returns, payments and maintenance records.

VeloRent combines a luxury automotive-inspired frontend with a relational MySQL database and an Express.js REST API. The application demonstrates practical database operations, relational database design, referential integrity, transaction management, data validation, advanced SQL queries and analytical reporting.

The frontend follows a premium visual identity featuring forest green, ivory and muted champagne accents, complemented by automotive imagery, elegant typography and a cinematic dashboard.

### Project Highlights

| Component | Details |
|---|---|
| Project Name | VeloRent |
| Project Type | DBMS Academic Project |
| Application Type | Full-Stack Web Application |
| Database | MySQL |
| Backend | Node.js and Express.js |
| Frontend | HTML, CSS and JavaScript |
| Database Tables | 7 |
| Original Sample Records | 95 |
| Database Views | 5 |
| SQL Demonstration Queries | 20 |
| Management Modules | 7 |
| Analytical Reports | 13 |
| API Architecture | REST |
| Version Control | Git and GitHub |

---

## Problem Statement

Traditional vehicle rental businesses often rely on manual registers, spreadsheets or disconnected applications to manage customers, vehicles, bookings, payments and maintenance activities.

Such approaches can lead to:

- Duplicate customer and vehicle records.
- Inconsistent vehicle availability information.
- Overlapping rental bookings.
- Incorrect rental amount calculations.
- Difficulty tracking vehicle returns.
- Inaccurate late fee calculations.
- Unorganized payment records.
- Difficulty monitoring vehicle maintenance.
- Limited access to business performance reports.
- Inconsistent relationships between operational records.

VeloRent addresses these problems through a centralized relational database and an interactive web-based management interface.

---

## Objectives

The primary objectives of VeloRent are:

1. Design a structured relational database for vehicle rental operations.
2. Establish meaningful relationships between database entities.
3. Implement primary keys, foreign keys and integrity constraints.
4. Provide complete CRUD functionality for operational records.
5. Manage vehicle availability based on rental and maintenance activities.
6. Reduce overlapping rental bookings.
7. Automate rental amount and late fee calculations.
8. Track payments and outstanding balances.
9. Implement search, filtering and analytical reporting.
10. Demonstrate advanced SQL concepts through practical business operations.
11. Provide a visually consistent and user-friendly management interface.
12. Integrate the frontend with a MySQL database through REST APIs.

---

## Key Features

### Premium Automotive Dashboard

- Cinematic automotive video.
- Luxury-inspired visual design.
- Featured vehicle collection.
- Individual vehicle detail pages.
- Dashboard statistics retrieved from the backend.
- Customer and vehicle counts.
- Active rental statistics.
- Revenue overview.
- Recent rental transactions.
- Vehicle availability breakdown.

### Database Management

- Seven interconnected relational tables.
- Primary and foreign key relationships.
- UNIQUE, NOT NULL, CHECK and DEFAULT constraints.
- Parameterized SQL queries.
- Referential integrity.
- Transaction-based operations.
- Database indexes.
- Five reusable SQL views.

### Rental Management

- Customer, vehicle and employee selection.
- Rental date and expected return date management.
- Automatic rental amount calculation.
- Live rental cost preview.
- Vehicle daily rate and status display.
- Overlapping booking validation.
- Rental status tracking.
- Automatic vehicle status synchronization.

### Return Management

- Active rental selection.
- Actual return date recording.
- Automatic late fee calculation during return creation.
- Live return charge preview.
- Damage fee recording.
- Return remarks.
- Automatic rental completion.
- Vehicle availability updates.

### Payment Management

- Multiple payments associated with a rental.
- Payment amount tracking.
- Payment method selection.
- Payment status tracking.
- Completed payment revenue calculation.
- Outstanding balance reporting.

### Maintenance Management

- Vehicle service records.
- Maintenance descriptions.
- Service dates.
- Maintenance costs.
- Maintenance status tracking.
- Vehicle status synchronization.
- Validation against starting maintenance on actively rented vehicles.

### Search and Reporting

- Live record searching.
- Multiple-criteria filtering.
- Partial city-name matching.
- Date-range filters.
- Category filters.
- Status filters.
- Price-range filters.
- Analytical reports.
- SQL query previews.
- Aggregate calculations.

---

## System Modules

### 1. Dashboard

The dashboard provides an overview of the vehicle rental business.

It retrieves summarized information from the backend and displays:

- Total customers.
- Total vehicles.
- Active rentals.
- Completed payment revenue.
- Vehicle availability statistics.
- Recent rental transactions.
- Featured automotive collection.

The dashboard also provides navigation to all management modules.

### 2. Customer Management

The Customer Management module maintains customer information.

#### Stored Information

- Customer ID.
- Full name.
- Email address.
- Phone number.
- Driving license number.
- Residential address.
- City.
- Record creation date.

#### Operations

- Add new customers.
- View existing customers.
- Update customer details.
- Delete eligible customer records.
- Search by name, email, phone or license number.
- Filter customers using partial city names.

Unique constraints prevent duplicate email addresses, phone numbers and driving license numbers.

Customers associated with rental records cannot be deleted directly because of foreign key restrictions.

### 3. Vehicle Management

The Vehicle Management module maintains the rental fleet.

#### Stored Information

- Vehicle ID.
- Registration number.
- Brand.
- Model.
- Category.
- Manufacturing year.
- Daily rental rate.
- Vehicle status.

#### Vehicle Categories

- Sedan
- SUV
- Hatchback
- Luxury
- Sports
- Electric

#### Vehicle Statuses

- Available
- Rented
- Maintenance
- Inactive

#### Operations

- Register new vehicles.
- View fleet information.
- Update vehicle details.
- Delete eligible vehicles.
- Search by registration number, brand or model.
- Filter by category and status.
- Filter using minimum and maximum rental rates.

### 4. Employee Management

The Employee Management module maintains staff records.

#### Stored Information

- Employee ID.
- Full name.
- Role.
- Phone number.
- Email address.
- Hire date.

#### Employee Roles

- Manager
- Rental Agent
- Mechanic
- Accountant

#### Operations

- Add employee records.
- View employee information.
- Update employee details.
- Delete eligible employee records.
- Search employee records.
- Filter employees by role.

Employee records are associated with rental transactions to identify the employee responsible for handling each rental.

Employee roles are descriptive database attributes and do not currently implement authentication or role-based access control.

### 5. Rental Management

The Rental Management module is the central transactional component of VeloRent.

It connects customers, vehicles and employees.

#### Stored Information

- Rental ID.
- Customer ID.
- Vehicle ID.
- Employee ID.
- Rental date.
- Expected return date.
- Total rental amount.
- Rental status.

#### Rental Statuses

- Active
- Completed
- Cancelled

#### Operations

- Create rental transactions.
- View rental history.
- Update rental information.
- Delete rental records.
- Calculate rental amounts.
- Validate rental date ranges.
- Detect overlapping active bookings.
- Update associated vehicle status.
- Filter rentals by date and status.

### 6. Return Management

The Return Management module records the completion of rental transactions.

#### Stored Information

- Return ID.
- Rental ID.
- Actual return date.
- Late fee.
- Damage fee.
- Remarks.

#### Operations

- Record vehicle returns.
- Calculate late fees during return creation.
- Record damage charges.
- Update return information.
- Delete return records.
- Search and filter return history.

A rental can have at most one return record.

When a return is successfully recorded, the associated rental is marked as Completed and the vehicle status is synchronized.

### 7. Payment Management

The Payment Management module maintains financial transaction records.

#### Stored Information

- Payment ID.
- Rental ID.
- Payment amount.
- Payment date.
- Payment method.
- Payment status.

#### Supported Payment Methods

- UPI
- Cash
- Card
- Bank Transfer

#### Payment Statuses

- Completed
- Pending
- Failed

#### Operations

- Record payments.
- View payment history.
- Update payment records.
- Delete payment records.
- Filter payments by method, status and date.
- Calculate completed payment revenue.
- Identify outstanding rental balances.

A rental may have multiple payment records, allowing partial payments and additional charge payments.

Payment records represent administrative transaction entries. The application does not process real online payments.

### 8. Maintenance Management

The Maintenance Management module maintains vehicle servicing records.

#### Stored Information

- Maintenance ID.
- Vehicle ID.
- Service date.
- Service description.
- Maintenance cost.
- Maintenance status.

#### Maintenance Statuses

- Pending
- In Progress
- Completed

#### Operations

- Create maintenance records.
- View service history.
- Update maintenance details.
- Delete maintenance records.
- Track maintenance expenditure.
- Filter maintenance records.
- Synchronize vehicle availability.

Maintenance records marked In Progress affect vehicle availability.

### 9. Reports and Analytics

The Reports module provides business-oriented database analysis using SQL queries, joins, aggregate functions, nested queries and database views.

Reports include revenue analysis, vehicle performance, customer activity, outstanding balances, maintenance costs and employee performance.

---

## Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and forms |
| CSS3 | Layout, responsive styling and visual design |
| JavaScript | Dynamic rendering, validation and API communication |
| Fetch API | Asynchronous HTTP requests |
| Lucide Icons | Interface icons |
| Google Fonts | Typography |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API and static file serving |
| mysql2 | MySQL connectivity and parameterized queries |
| dotenv | Environment variable management |
| cors | Cross-origin resource sharing |
| nodemon | Development server restarting |

### Database

| Technology | Purpose |
|---|---|
| MySQL 8.0 | Relational database management |
| InnoDB | Transactions and foreign key enforcement |
| SQL | Data definition, manipulation and retrieval |
| MySQL Workbench | Optional database administration |

### Development Tools

- Visual Studio Code
- Windows PowerShell
- Git
- GitHub
- MySQL Command Line Client
- Mermaid

---

## System Architecture

VeloRent follows a three-tier architecture consisting of a presentation layer, application layer and database layer.

```mermaid
flowchart TD
    U["User / Administrator"]

    subgraph Presentation["Presentation Layer"]
        UI["HTML and CSS Interface"]
        JS["JavaScript and Fetch API"]
        UI <--> JS
    end

    subgraph Application["Application Layer"]
        E["Express.js Server"]
        R["API Routes"]
        V["Validation Middleware"]
        C["Controllers and Business Logic"]
        H["Error Handling Middleware"]
        P["MySQL Connection Pool"]

        E --> R
        R --> V
        V --> C
        C --> P
        C --> H
    end

    subgraph Database["Database Layer"]
        DB[("MySQL - velorent_db")]
        T["Seven Relational Tables"]
        VW["Five SQL Views"]
        DB --- T
        DB --- VW
    end

    U <--> UI
    JS <-->|"HTTP Requests / JSON Responses"| E
    P <-->|"Parameterized SQL Queries"| DB
```

### Presentation Layer

The presentation layer provides the dashboard, management pages, dynamic forms, tables, search controls and reports.

JavaScript communicates with the backend using HTTP requests and processes JSON responses.

### Application Layer

The application layer handles:

- API routing.
- Request validation.
- Business logic.
- SQL query execution.
- Transaction management.
- Error handling.
- JSON response generation.

### Database Layer

The database layer stores application records using MySQL relational tables.

It enforces primary keys, foreign keys, unique constraints and check constraints.

Database views provide reusable representations of related and aggregated information.

### Request Lifecycle

```mermaid
sequenceDiagram
    actor User
    participant Frontend
    participant API as Express API
    participant Controller
    participant DB as MySQL

    User->>Frontend: Submit rental form
    Frontend->>API: POST /api/rentals
    API->>API: Validate request
    API->>Controller: Process rental
    Controller->>DB: Check vehicle and booking dates
    DB-->>Controller: Validation results
    Controller->>DB: Insert rental and synchronize status
    DB-->>Controller: Transaction result
    Controller-->>API: Success or error
    API-->>Frontend: JSON response
    Frontend-->>User: Display result and refresh records
```

---

## Project Structure

```text
VeloRent/
│
├── index.html
├── customers.html
├── vehicles.html
├── employees.html
├── rentals.html
├── returns.html
├── payments.html
├── maintenance.html
├── reports.html
│
├── car-porsche-911.html
├── car-mercedes-amg.html
├── car-bmw-m4.html
├── car-range-rover.html
├── car-audi-r8.html
├── car-mustang-gt.html
├── car-jaguar-ftype.html
├── car-lamborghini-huracan.html
│
├── assets/
│   └── videos/
│       └── car-360.mp4
│
├── css/
│   ├── style.css
│   ├── dashboard-luxury.css
│   ├── management-premium.css
│   ├── car-details.css
│   └── car-premium.css
│
├── js/
│   ├── app.js
│   ├── cars.js
│   ├── car-details.js
│   ├── dashboard-collection.js
│   ├── customers.js
│   ├── vehicles.js
│   ├── rentals.js
│   ├── returns.js
│   ├── payments.js
│   ├── maintenance.js
│   └── reports.js
│
├── backend/
│   ├── config/
│   │   └── database.js
│   │
│   ├── controllers/
│   │   ├── customerController.js
│   │   ├── vehicleController.js
│   │   ├── employeeController.js
│   │   ├── rentalController.js
│   │   ├── returnController.js
│   │   ├── paymentController.js
│   │   ├── maintenanceController.js
│   │   ├── dashboardController.js
│   │   ├── reportController.js
│   │   └── helpers.js
│   │
│   ├── routes/
│   │   ├── customerRoutes.js
│   │   ├── vehicleRoutes.js
│   │   ├── employeeRoutes.js
│   │   ├── rentalRoutes.js
│   │   ├── returnRoutes.js
│   │   ├── paymentRoutes.js
│   │   ├── maintenanceRoutes.js
│   │   ├── dashboardRoutes.js
│   │   └── reportRoutes.js
│   │
│   ├── middleware/
│   │   ├── validation.js
│   │   └── errorHandler.js
│   │
│   ├── scripts/
│   │   └── setup-db.js
│   │
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   ├── .env.example
│   └── .gitignore
│
├── database/
│   ├── schema.sql
│   ├── seed.sql
│   ├── queries.sql
│   └── views.sql
│
├── .gitignore
└── README.md
```

The tree shows the principal source files. Local environment files, installed dependencies and backup directories are excluded from version control.

The integrated management interface primarily uses `js/app.js`. Additional module-specific JavaScript files are retained in the repository.

---

## Database Design

### Database Name

```sql
velorent_db
```

### Database Tables

| Table | Primary Key | Purpose |
|---|---|---|
| customers | customer_id | Customer information |
| vehicles | vehicle_id | Vehicle inventory |
| employees | employee_id | Employee information |
| rentals | rental_id | Rental transactions |
| returns | return_id | Vehicle return records |
| payments | payment_id | Payment transactions |
| maintenance | maintenance_id | Vehicle service records |

### Original Sample Dataset

| Table | Records |
|---|---:|
| customers | 13 |
| vehicles | 14 |
| employees | 5 |
| rentals | 20 |
| returns | 13 |
| payments | 20 |
| maintenance | 10 |
| **Total** | **95** |

These counts represent the original seeded dataset. Actual record counts may change as users perform CRUD operations.

### Database Characteristics

- Seven relational entities.
- Forty-eight attributes.
- Seven primary keys.
- Six foreign keys.
- Auto-incrementing identifiers.
- One-to-many relationships.
- Optional one-to-one relationship.
- Referential integrity constraints.
- InnoDB storage engine.
- UTF-8 compatible character encoding.

---

## Entity Relationship Diagram

```mermaid
erDiagram
    CUSTOMERS ||--o{ RENTALS : makes
    VEHICLES ||--o{ RENTALS : assigned_to
    EMPLOYEES ||--o{ RENTALS : handles
    RENTALS ||--o| RETURNS : has
    RENTALS ||--o{ PAYMENTS : receives
    VEHICLES ||--o{ MAINTENANCE : undergoes

    CUSTOMERS {
        INT customer_id PK "AUTO_INCREMENT"
        VARCHAR(100) full_name "NOT NULL"
        VARCHAR(120) email UK "NOT NULL"
        VARCHAR(15) phone UK "10-15 digits"
        VARCHAR(30) license_no UK "NOT NULL"
        VARCHAR(200) address "Nullable"
        VARCHAR(60) city "DEFAULT Goa"
        DATE created_at "DEFAULT CURRENT_DATE"
    }

    VEHICLES {
        INT vehicle_id PK "AUTO_INCREMENT"
        VARCHAR(20) registration_no UK "NOT NULL"
        VARCHAR(50) brand "NOT NULL"
        VARCHAR(60) model "NOT NULL"
        ENUM category "DEFAULT Sedan"
        SMALLINT manufacture_year "2000-2030"
        DECIMAL(10,2) daily_rate "Positive"
        ENUM status "DEFAULT Available"
    }

    EMPLOYEES {
        INT employee_id PK "AUTO_INCREMENT"
        VARCHAR(100) full_name "NOT NULL"
        ENUM role "DEFAULT Rental Agent"
        VARCHAR(15) phone UK "10-15 digits"
        VARCHAR(120) email UK "NOT NULL"
        DATE hire_date "DEFAULT CURRENT_DATE"
    }

    RENTALS {
        INT rental_id PK "AUTO_INCREMENT"
        INT customer_id FK "NOT NULL"
        INT vehicle_id FK "NOT NULL"
        INT employee_id FK "NOT NULL"
        DATE rental_date "NOT NULL"
        DATE expected_return_date "Valid date range"
        DECIMAL(12,2) total_amount "Non-negative"
        ENUM status "DEFAULT Active"
    }

    RETURNS {
        INT return_id PK "AUTO_INCREMENT"
        INT rental_id FK,UK "NOT NULL"
        DATE return_date "NOT NULL"
        DECIMAL(10,2) late_fee "DEFAULT 0"
        DECIMAL(10,2) damage_fee "DEFAULT 0"
        VARCHAR(255) remarks "Nullable"
    }

    PAYMENTS {
        INT payment_id PK "AUTO_INCREMENT"
        INT rental_id FK "NOT NULL"
        DECIMAL(12,2) amount "Positive"
        DATE payment_date "NOT NULL"
        ENUM method "DEFAULT UPI"
        ENUM status "DEFAULT Pending"
    }

    MAINTENANCE {
        INT maintenance_id PK "AUTO_INCREMENT"
        INT vehicle_id FK "NOT NULL"
        DATE service_date "NOT NULL"
        VARCHAR(200) description "NOT NULL"
        DECIMAL(10,2) cost "DEFAULT 0"
        ENUM status "DEFAULT Pending"
    }
```

### Relationship Cardinalities

| Relationship | Cardinality | Description |
|---|---|---|
| Customers - Rentals | 1 : 0..N | A customer may make multiple rentals |
| Vehicles - Rentals | 1 : 0..N | A vehicle may be rented multiple times |
| Employees - Rentals | 1 : 0..N | An employee may handle multiple rentals |
| Rentals - Returns | 1 : 0..1 | A rental may have at most one return |
| Rentals - Payments | 1 : 0..N | A rental may receive multiple payments |
| Vehicles - Maintenance | 1 : 0..N | A vehicle may undergo multiple services |

The Rentals table acts as the central transactional entity connecting customers, vehicles and employees.

The Returns table contains a unique foreign key referencing Rentals, enforcing the optional one-to-one relationship.

Database views are not included as independent ERD entities because they are derived from the base tables.

---

## Relational Schema

### CUSTOMERS

```text
CUSTOMERS(
    customer_id PK,
    full_name,
    email UK,
    phone UK,
    license_no UK,
    address,
    city,
    created_at
)
```

### VEHICLES

```text
VEHICLES(
    vehicle_id PK,
    registration_no UK,
    brand,
    model,
    category,
    manufacture_year,
    daily_rate,
    status
)
```

### EMPLOYEES

```text
EMPLOYEES(
    employee_id PK,
    full_name,
    role,
    phone UK,
    email UK,
    hire_date
)
```

### RENTALS

```text
RENTALS(
    rental_id PK,
    customer_id FK,
    vehicle_id FK,
    employee_id FK,
    rental_date,
    expected_return_date,
    total_amount,
    status
)
```

### RETURNS

```text
RETURNS(
    return_id PK,
    rental_id FK UK,
    return_date,
    late_fee,
    damage_fee,
    remarks
)
```

### PAYMENTS

```text
PAYMENTS(
    payment_id PK,
    rental_id FK,
    amount,
    payment_date,
    method,
    status
)
```

### MAINTENANCE

```text
MAINTENANCE(
    maintenance_id PK,
    vehicle_id FK,
    service_date,
    description,
    cost,
    status
)
```

### Schema Legend

- PK: Primary Key
- FK: Foreign Key
- UK: Unique Key

---

## Database Constraints

### Primary Key

A primary key uniquely identifies each record within a table.

All seven tables use integer-based, auto-incrementing primary keys.

Example:

```sql
customer_id INT AUTO_INCREMENT PRIMARY KEY
```

### Foreign Key

Foreign keys establish relationships between tables and prevent invalid references.

Example:

```sql
FOREIGN KEY (customer_id)
REFERENCES customers(customer_id)
ON UPDATE CASCADE
ON DELETE RESTRICT
```

### UNIQUE Constraint

Unique constraints prevent duplicate values in attributes that must uniquely identify records.

Examples include:

- Customer email.
- Customer phone number.
- Driving license number.
- Vehicle registration number.
- Employee email.
- Employee phone number.
- Rental ID in the Returns table.

```sql
registration_no VARCHAR(20) NOT NULL UNIQUE
```

### NOT NULL Constraint

The NOT NULL constraint ensures that mandatory attributes cannot contain NULL values.

```sql
full_name VARCHAR(100) NOT NULL
```

### CHECK Constraint

CHECK constraints restrict values according to predefined conditions.

Examples:

```sql
CHECK (daily_rate > 0)
```

```sql
CHECK (manufacture_year BETWEEN 2000 AND 2030)
```

```sql
CHECK (expected_return_date >= rental_date)
```

```sql
CHECK (late_fee >= 0 AND damage_fee >= 0)
```

### DEFAULT Constraint

DEFAULT constraints assign predefined values when an attribute is omitted during insertion.

Examples:

```sql
city VARCHAR(60) NOT NULL DEFAULT 'Goa'
```

```sql
created_at DATE NOT NULL DEFAULT (CURRENT_DATE)
```

```sql
status ENUM(
    'Available',
    'Rented',
    'Maintenance',
    'Inactive'
) NOT NULL DEFAULT 'Available'
```

### Referential Integrity

| Foreign Key | Referenced Table | ON DELETE | ON UPDATE |
|---|---|---|---|
| rentals.customer_id | customers | RESTRICT | CASCADE |
| rentals.vehicle_id | vehicles | RESTRICT | CASCADE |
| rentals.employee_id | employees | RESTRICT | CASCADE |
| returns.rental_id | rentals | CASCADE | CASCADE |
| payments.rental_id | rentals | CASCADE | CASCADE |
| maintenance.vehicle_id | vehicles | CASCADE | CASCADE |

RESTRICT prevents deletion of referenced parent records.

CASCADE propagates relevant parent record deletions or key updates to dependent records.

Deleting a rental also deletes its associated return and payment records. The frontend displays a confirmation warning before this operation.

### Database Indexes

The database includes indexes for frequently queried attributes.

| Index | Table | Columns |
|---|---|---|
| idx_rentals_status | rentals | status |
| idx_rentals_dates | rentals | rental_date, expected_return_date |
| idx_payments_status | payments | status |
| idx_vehicles_status | vehicles | status |

Indexes support efficient filtering and record retrieval. No formal performance benchmark has been conducted.

### Database Normalization

The schema separates customer, employee, vehicle, rental, payment, return and maintenance information into individual relational tables.

This design reduces unnecessary duplication and supports normalization principles:

- Atomic attribute values support First Normal Form.
- Single-column primary keys avoid partial key dependencies.
- Separating customer, vehicle and employee details from rental transactions reduces transitive dependencies.

The schema is designed around Third Normal Form principles. Stored rental totals and vehicle statuses represent deliberate operational values that require application-level consistency management.

---

## Database Views

Database views provide reusable SQL representations of frequently accessed information.

VeloRent includes five views.

| View | Purpose |
|---|---|
| vw_available_vehicles | Displays available vehicles |
| vw_rental_details | Combines rental, customer, vehicle and employee information |
| vw_payment_summary | Summarizes rental charges, payments and outstanding balances |
| vw_overdue_rentals | Identifies active rentals beyond their expected return date |
| vw_vehicle_performance | Summarizes vehicle rental revenue and maintenance expenditure |

### Available Vehicles

```sql
SELECT *
FROM vw_available_vehicles;
```

### Rental Details

```sql
SELECT *
FROM vw_rental_details
WHERE status = 'Active';
```

### Outstanding Balances

```sql
SELECT *
FROM vw_payment_summary
WHERE balance_due > 0;
```

### Overdue Rentals

```sql
SELECT *
FROM vw_overdue_rentals;
```

### Vehicle Performance

```sql
SELECT *
FROM vw_vehicle_performance;
```

The complete view definitions are available in:

```text
database/views.sql
```

---

## SQL Queries

The project includes twenty SQL demonstration queries covering data manipulation, data retrieval, filtering, joins, nested queries and aggregation.

### Query Catalogue

| No. | Query Purpose | SQL Concepts |
|---:|---|---|
| 1 | Insert a test customer | INSERT |
| 2 | Increase Sedan rental rates | UPDATE, WHERE |
| 3 | Delete the test customer | DELETE, WHERE |
| 4 | Retrieve affordable available vehicles | SELECT, WHERE, ORDER BY |
| 5 | Search customers by city and name | IN, LIKE |
| 6 | Retrieve rentals within a date range | BETWEEN |
| 7 | Display detailed rental transactions | Multiple INNER JOINs |
| 8 | Count rentals for each vehicle | LEFT JOIN, COUNT, GROUP BY |
| 9 | Identify returns with additional charges | Multiple JOINs, WHERE |
| 10 | Calculate monthly payment revenue | COUNT, SUM, AVG, GROUP BY |
| 11 | Analyze vehicle rates by category | COUNT, AVG, MIN, MAX |
| 12 | Identify repeat customers | GROUP BY, HAVING |
| 13 | Identify employees handling multiple rentals | GROUP BY, HAVING |
| 14 | Find vehicles priced above average | Nested query |
| 15 | Identify customers without rentals | NOT IN |
| 16 | Find vehicles available within a date range | NOT EXISTS |
| 17 | Identify the customer associated with the highest rental amount | MAX, nested query |
| 18 | Retrieve outstanding rental balances | SQL view, WHERE |
| 19 | Analyze vehicle profitability | SQL view, calculated column |
| 20 | Display active rental details | SQL view, WHERE |

### Representative SQL Examples

The following examples demonstrate the SQL concepts used in the application. The complete original query collection is available in `database/queries.sql`.

#### INSERT

```sql
INSERT INTO customers (
    full_name,
    email,
    phone,
    license_no,
    address,
    city
)
VALUES (
    'Test Customer',
    'test.customer@example.com',
    '9000000001',
    'GA99-2026-0099',
    'Demo Street',
    'Panjim'
);
```

#### UPDATE

```sql
UPDATE vehicles
SET daily_rate = ROUND(daily_rate * 1.10, 2)
WHERE category = 'Sedan';
```

#### DELETE

```sql
DELETE FROM customers
WHERE email = 'test.customer@example.com';
```

#### SELECT with Multiple Conditions

```sql
SELECT *
FROM vehicles
WHERE status = 'Available'
AND daily_rate < 10000
ORDER BY daily_rate ASC;
```

#### Pattern Matching

```sql
SELECT *
FROM customers
WHERE city IN ('Margao', 'Panjim')
AND full_name LIKE '%a%'
ORDER BY full_name;
```

#### Multiple Table JOIN

```sql
SELECT
    r.rental_id,
    c.full_name AS customer_name,
    v.registration_no,
    v.brand,
    v.model,
    e.full_name AS employee_name,
    r.rental_date,
    r.expected_return_date,
    r.total_amount,
    r.status
FROM rentals r
JOIN customers c
    ON r.customer_id = c.customer_id
JOIN vehicles v
    ON r.vehicle_id = v.vehicle_id
JOIN employees e
    ON r.employee_id = e.employee_id;
```

#### Aggregate Functions

```sql
SELECT
    category,
    COUNT(*) AS vehicle_count,
    AVG(daily_rate) AS average_rate,
    MIN(daily_rate) AS minimum_rate,
    MAX(daily_rate) AS maximum_rate
FROM vehicles
GROUP BY category;
```

#### GROUP BY and HAVING

```sql
SELECT
    c.customer_id,
    c.full_name,
    COUNT(r.rental_id) AS rental_count
FROM customers c
JOIN rentals r
    ON c.customer_id = r.customer_id
WHERE r.status <> 'Cancelled'
GROUP BY c.customer_id, c.full_name
HAVING COUNT(r.rental_id) >= 2;
```

#### Nested Query

```sql
SELECT
    brand,
    model,
    daily_rate
FROM vehicles
WHERE daily_rate > (
    SELECT AVG(daily_rate)
    FROM vehicles
);
```

#### Monthly Revenue

```sql
SELECT
    DATE_FORMAT(payment_date, '%Y-%m') AS month,
    COUNT(*) AS payment_count,
    SUM(amount) AS revenue,
    AVG(amount) AS average_payment
FROM payments
WHERE status = 'Completed'
GROUP BY DATE_FORMAT(payment_date, '%Y-%m')
ORDER BY month;
```

### Safe Query Demonstration

The demonstration file contains INSERT, UPDATE and DELETE statements that modify database records.

For temporary demonstrations, execute the relevant statements within a transaction:

```sql
START TRANSACTION;

-- Execute demonstration queries here.

ROLLBACK;
```

ROLLBACK reverses transactional data changes.

Repeatedly executing the Sedan rate UPDATE outside a rolled-back transaction will permanently increase the corresponding rental rates.

---

## Reports and Analytics

VeloRent provides thirteen analytical reports.

| Report | Description |
|---|---|
| Rental History | Displays detailed rental transactions |
| Revenue by Month | Calculates completed payment revenue by month |
| Category Summary | Analyzes fleet size and rental rates by category |
| Top Customers | Identifies customers with multiple rental transactions |
| Employee Performance | Summarizes employee-handled rental transactions |
| Vehicle Performance | Compares vehicle revenue and maintenance costs |
| Outstanding Balances | Identifies rentals with unpaid amounts |
| Overdue Rentals | Displays overdue active rentals |
| Payment Methods | Summarizes payments by method and status |
| Available Vehicles | Searches for vehicles within a requested date range |
| Above Average Vehicles | Identifies vehicles priced above the average daily rate |
| Customers Never Rented | Identifies customers without rental transactions |
| Maintenance Cost | Summarizes maintenance expenditure |

### Reporting Features

- Dynamic report selection.
- Report-specific parameters.
- Date-range filtering.
- Status filtering.
- Category filtering.
- Minimum rental count.
- Maximum rental rate.
- Minimum maintenance cost.
- Dynamic result tables.
- SQL query previews.
- Summary totals where applicable.

### Vehicle Performance Calculation

The vehicle performance report calculates a simplified profitability indicator:

```text
Vehicle Performance =
Recorded Rental Revenue - Recorded Maintenance Cost
```

This is not a complete accounting profit calculation because depreciation, insurance, fuel, taxes and other operational expenses are not included.

---

## API Documentation

### Base URL

```text
http://127.0.0.1:5000/api
```

The Express server also serves the frontend pages.

### CRUD Endpoints

| Module | GET | POST | PUT | DELETE |
|---|---|---|---|---|
| Customers | /customers | /customers | /customers/:id | /customers/:id |
| Vehicles | /vehicles | /vehicles | /vehicles/:id | /vehicles/:id |
| Employees | /employees | /employees | /employees/:id | /employees/:id |
| Rentals | /rentals | /rentals | /rentals/:id | /rentals/:id |
| Returns | /returns | /returns | /returns/:id | /returns/:id |
| Payments | /payments | /payments | /payments/:id | /payments/:id |
| Maintenance | /maintenance | /maintenance | /maintenance/:id | /maintenance/:id |

Customers and vehicles also support individual record retrieval through their respective `GET /:id` endpoints.

### Dashboard and Reports

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /dashboard | Retrieve dashboard statistics |
| GET | /reports | Retrieve available report definitions |
| GET | /reports/:key | Execute a selected report |

### Report API Keys

```text
rental-history
revenue-by-month
category-summary
top-customers
employee-performance
vehicle-performance
outstanding-balances
overdue-rentals
payment-methods
available-vehicles
above-average-vehicles
customers-never-rented
maintenance-cost
```

### Example API Requests

Retrieve all customers:

```http
GET /api/customers
```

Search customers:

```http
GET /api/customers?q=Aarav
```

Filter customers by partial city name:

```http
GET /api/customers?city=Pan
```

Filter vehicles:

```http
GET /api/vehicles?category=SUV&status=Available
```

Filter vehicles by rental rate:

```http
GET /api/vehicles?minRate=4000&maxRate=10000
```

Retrieve active rentals:

```http
GET /api/rentals?status=Active
```

Retrieve monthly revenue:

```http
GET /api/reports/revenue-by-month
```

Search available vehicles for a date range:

```http
GET /api/reports/available-vehicles?start=2026-12-05&end=2026-12-10
```

### Create Customer Request

```http
POST /api/customers
Content-Type: application/json
```

```json
{
  "full_name": "Demo Customer",
  "email": "demo@example.com",
  "phone": "9999901234",
  "license_no": "DEMO-GA-2026",
  "address": "Demo Street",
  "city": "Panjim"
}
```

### Create Rental Request

```http
POST /api/rentals
Content-Type: application/json
```

```json
{
  "customer_id": 1,
  "vehicle_id": 1,
  "employee_id": 1,
  "rental_date": "2026-12-05",
  "expected_return_date": "2026-12-08",
  "status": "Active"
}
```

The referenced identifiers must exist in the database, and the selected vehicle must satisfy booking validation rules.

When the total amount is omitted, the backend calculates it using the vehicle's daily rental rate.

### Response Structure

Successful API responses follow a JSON structure containing a success indicator and the relevant data or message.

Example retrieval response:

```json
{
  "success": true,
  "data": []
}
```

Example error response:

```json
{
  "success": false,
  "message": "Request validation failed"
}
```

The exact message and response data depend on the endpoint and operation.

### HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Record created |
| 400 | Invalid request or validation failure |
| 404 | Record or endpoint not found |
| 409 | Duplicate record or business conflict |
| 500 | Internal server error |
| 503 | Database connection unavailable |

---

## Business Logic

### Rental Duration Calculation

Rental duration is calculated using the difference between the rental date and expected return date.

```text
Rental Duration =
MAX(1, Expected Return Date - Rental Date)
```

A same-day rental is treated as a minimum one-day rental.

### Rental Amount Calculation

```text
Rental Amount =
Rental Duration × Daily Rental Rate
```

Example:

| Parameter | Value |
|---|---:|
| Daily rental rate | Rs. 5,500 |
| Rental duration | 3 days |
| Total rental amount | Rs. 16,500 |

The frontend provides a live estimate. The backend calculates the amount when the amount field is omitted.

The current application also permits an explicitly entered rental amount.

### Late Fee Calculation

Late fees are calculated using the number of overdue days and 50% of the vehicle's daily rental rate.

```text
Overdue Days =
MAX(0, Actual Return Date - Expected Return Date)

Late Fee =
ROUND(Overdue Days × Daily Rental Rate × 0.50)
```

Example:

| Parameter | Value |
|---|---:|
| Daily rental rate | Rs. 5,500 |
| Overdue days | 2 |
| Late fee per day | Rs. 2,750 |
| Total late fee | Rs. 5,500 |

The backend automatically calculates the late fee during return creation when the late fee field is omitted.

### Additional Return Charges

```text
Additional Charges =
Late Fee + Damage Fee
```

### Total Rental Charges

```text
Total Charges =
Rental Amount + Late Fee + Damage Fee
```

### Outstanding Balance

```text
Outstanding Balance =
Total Charges - Completed Payments
```

Only completed payment records contribute to the completed payment total.

### Vehicle Status Management

```mermaid
stateDiagram-v2
    [*] --> Available

    Available --> Rented: Active rental created
    Rented --> Available: Rental completed or cancelled

    Available --> Maintenance: Service starts
    Maintenance --> Available: Service completed

    Available --> Inactive: Administratively disabled
    Inactive --> Available: Administratively enabled
```

The diagram represents the intended normal operational workflow.

The backend synchronizes vehicle status using active rental records and in-progress maintenance records. Active rentals take priority over maintenance when determining the synchronized status.

### Rental Conflict Detection

The backend checks whether an existing active rental overlaps a requested rental period.

The overlap condition is based on:

```text
Existing Rental Start <= Requested Return Date

AND

Existing Rental End >= Requested Rental Date
```

Overlapping active bookings are rejected.

The rental controller uses transactions and vehicle row locking to strengthen concurrent booking protection.

### Transaction Management

Transactions are used for operations involving multiple related database changes.

Examples include:

- Creating rentals.
- Updating rentals.
- Recording returns.
- Deleting rentals.
- Updating maintenance records.
- Synchronizing vehicle statuses.

A typical transaction follows:

```mermaid
flowchart TD
    A["Begin Transaction"] --> B["Validate Related Records"]
    B --> C{"Validation Successful?"}
    C -->|Yes| D["Execute Database Changes"]
    C -->|No| R["Rollback Transaction"]
    D --> E{"Operation Successful?"}
    E -->|Yes| F["Commit Transaction"]
    E -->|No| R
    F --> G["Return Success Response"]
    R --> H["Return Error Response"]
```

Transactions reduce the risk of partially completed multi-table operations.

---

## Installation and Setup

### Prerequisites

Install the following software:

- Node.js and npm.
- MySQL Server 8.0.
- Git.
- A modern web browser.
- Visual Studio Code or another code editor.

MySQL Workbench is optional.

### Step 1: Clone the Repository

```bash
git clone https://github.com/lu-sid/VeloRent_Vehical_Rental_System.git
```

Navigate to the project:

```bash
cd VeloRent_Vehical_Rental_System
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm ci
```

### Step 3: Configure Environment Variables

Create a file named `.env` inside the backend directory.

```env
PORT=5000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=velorent_db
```

Replace `your_mysql_password` with the password configured for your local MySQL account.

For a Windows PowerShell environment, the file can be created using:

```powershell
notepad .env
```

The `.env` file contains local database credentials and must not be committed to GitHub.

### Step 4: Start MySQL

Ensure the MySQL Server is running.

For a Windows installation using the MYSQL80 service:

```powershell
Get-Service MYSQL80
```

If the service is stopped, start it using an administrator terminal:

```powershell
Start-Service MYSQL80
```

The service name may differ depending on the installation.

### Step 5: Initialize the Database

From the backend directory:

```bash
npm run setup-db
```

The setup script executes:

1. `database/schema.sql`
2. `database/seed.sql`
3. `database/views.sql`

It creates the database, inserts sample records and creates the SQL views.

> [!WARNING]
> The setup script drops and recreates `velorent_db`.
> Run this command only for initial installation or an intentional database reset.
> Running it again will delete existing application records.

### Step 6: Start the Application

```bash
npm start
```

Expected terminal output:

```text
VeloRent running on http://localhost:5000
MySQL connected.
```

For development with automatic server restarting:

```bash
npm run dev
```

### Step 7: Open the Website

Navigate to:

```text
http://127.0.0.1:5000
```

On Windows PowerShell:

```powershell
Start-Process "http://127.0.0.1:5000"
```

The backend serves the frontend directly. A separate Live Server instance is not required.

Keep the backend terminal running while using the application.

### Verify the Database

Connect to MySQL:

```bash
mysql -h 127.0.0.1 -P 3306 -u root -p
```

Execute:

```sql
USE velorent_db;

SHOW TABLES;

SHOW FULL TABLES
WHERE Table_type = 'VIEW';
```

Verify sample record counts:

```sql
SELECT 'customers' AS table_name, COUNT(*) AS records
FROM customers

UNION ALL

SELECT 'vehicles', COUNT(*) FROM vehicles

UNION ALL

SELECT 'employees', COUNT(*) FROM employees

UNION ALL

SELECT 'rentals', COUNT(*) FROM rentals

UNION ALL

SELECT 'returns', COUNT(*) FROM returns

UNION ALL

SELECT 'payments', COUNT(*) FROM payments

UNION ALL

SELECT 'maintenance', COUNT(*) FROM maintenance;
```

---

## Application Workflow

```mermaid
flowchart TD
    A["Open VeloRent Dashboard"]
    A --> B["Register Customer"]
    A --> C["Register Vehicle"]
    A --> D["Register Employee"]

    B --> E["Create Rental"]
    C --> E
    D --> E

    E --> F{"Rental Validation"}
    F -->|Invalid| G["Display Error"]
    G --> E

    F -->|Valid| H["Save Rental"]
    H --> I["Synchronize Vehicle Status"]
    H --> J["Record Payment"]
    H --> K["Process Vehicle Return"]

    K --> L["Calculate Late and Damage Fees"]
    L --> M["Complete Rental"]
    M --> N["Synchronize Vehicle Availability"]

    N --> O["Schedule Maintenance"]
    O --> P["Complete Maintenance"]
    P --> Q["Vehicle Available"]

    J --> R["Generate Reports"]
    M --> R
    P --> R
```

### Typical Rental Lifecycle

1. Register a customer.
2. Register a vehicle.
3. Register an employee.
4. Create a rental transaction.
5. Validate the selected vehicle and rental dates.
6. Calculate the rental amount.
7. Save the rental and synchronize vehicle status.
8. Record one or more payments.
9. Process the vehicle return.
10. Calculate applicable late fees and damage charges.
11. Mark the rental as Completed.
12. Synchronize the vehicle status.
13. Record maintenance activities when required.
14. Review reports and outstanding balances.

---

## Validation and Error Handling

VeloRent implements validation at the frontend, backend and database levels.

### Frontend Validation

- Required form fields.
- Numeric input restrictions.
- Email input validation.
- Date input restrictions.
- Rental date-range validation.
- Return date validation.
- Live rental amount previews.
- Live return charge previews.
- Confirmation before record deletion.
- Error and success notifications.

### Backend Validation

- Required request attributes.
- Valid record identifiers.
- Email format validation.
- Phone number validation.
- Numeric range validation.
- Valid date formats.
- Valid ENUM values.
- Rental date consistency.
- Vehicle availability checks.
- Overlapping rental checks.
- Maintenance conflict checks.

### Database Validation

- Primary key uniqueness.
- Foreign key enforcement.
- Unique constraints.
- Mandatory attributes.
- Numeric check constraints.
- Date consistency constraints.
- ENUM restrictions.

### Error Handling

The centralized error handling middleware converts database and application errors into readable API responses.

Handled error categories include:

- Duplicate entries.
- Missing referenced records.
- Restricted parent record deletion.
- Invalid request data.
- Invalid numeric values.
- Constraint violations.
- Database connection errors.
- Unexpected server errors.

### Security Considerations

The application uses:

- Parameterized SQL queries for user-supplied values.
- Environment variables for database credentials.
- Input validation middleware.
- Restricted static access to sensitive backend and database paths.
- Git ignore rules for local credentials and dependencies.
- Centralized error handling.

The application is intended for local academic demonstration. It does not currently implement production authentication, authorization or deployment security controls.

---

## Testing

Testing was performed using:

- MySQL Command Line Client.
- Windows PowerShell.
- REST API requests.
- Browser-based manual testing.
- JavaScript syntax validation.

### Database Testing

| Test | Result |
|---|---|
| MySQL connection | Passed |
| Database creation | Passed |
| Seven relational tables | Verified |
| Original 95 sample records | Verified |
| Five database views | Verified |
| SQL demonstration queries | 20/20 passed |

The twenty SQL queries were executed inside a transaction and rolled back after testing to preserve the sample dataset.

### API Testing

All nine primary GET endpoints passed the post-upgrade API smoke test.

| Endpoint | Result |
|---|---|
| /api/dashboard | Passed |
| /api/customers | Passed |
| /api/vehicles | Passed |
| /api/employees | Passed |
| /api/rentals | Passed |
| /api/returns | Passed |
| /api/payments | Passed |
| /api/maintenance | Passed |
| /api/reports | Passed |

### Report Testing

All thirteen report endpoints executed successfully during the initial report testing phase.

| Report | Execution Result |
|---|---|
| Rental History | Passed |
| Revenue by Month | Passed |
| Category Summary | Passed |
| Top Customers | Passed |
| Employee Performance | Passed |
| Vehicle Performance | Passed |
| Outstanding Balances | Passed |
| Overdue Rentals | Passed |
| Payment Methods | Passed |
| Available Vehicles | Passed |
| Above Average Vehicles | Passed |
| Customers Never Rented | Passed |
| Maintenance Cost | Passed |

A report returning zero matching records is considered a successful execution when the request completes without an error.

### Manual Functional Testing

Manual testing covered the following operational workflows:

- Customer searching and partial city filtering.
- Vehicle creation, editing and filtering.
- Employee management.
- Rental creation and amount calculation.
- Rental conflict validation.
- Payment recording.
- Vehicle return processing.
- Vehicle status synchronization.

The latest frontend enhancements passed JavaScript syntax validation, and the backend restarted successfully after integration.

Complete regression testing of every upgraded frontend interaction and all business-rule edge cases remains pending.

### API Smoke Test Script

Run the following PowerShell script while the backend is running in a separate terminal:

```powershell
$base = "http://127.0.0.1:5000/api"

$endpoints = @(
    "dashboard",
    "customers",
    "vehicles",
    "employees",
    "rentals",
    "returns",
    "payments",
    "maintenance",
    "reports"
)

foreach ($endpoint in $endpoints) {
    try {
        $response = Invoke-RestMethod `
            -Uri "$base/$endpoint" `
            -TimeoutSec 5

        if ($response.success) {
            Write-Host "PASS - $endpoint" `
                -ForegroundColor Green
        }
        else {
            Write-Host "FAIL - $endpoint" `
                -ForegroundColor Red
        }
    }
    catch {
        Write-Host "FAIL - $endpoint" `
            -ForegroundColor Red
    }
}
```

### Test Summary

| Test Category | Result |
|---|---|
| Primary API endpoints | 9/9 passed |
| SQL queries | 20/20 passed |
| Report endpoints | 13/13 passed |

These results represent successful execution tests, not exhaustive verification of every possible input or concurrency scenario.

---

## DBMS Requirements

The project demonstrates the following academic database management requirements.

| Requirement | VeloRent Implementation |
|---|---|
| Minimum 5-8 related tables | Seven relational tables |
| Minimum 50 sample records | 95 original sample records |
| Minimum 10 useful SQL queries | Twenty SQL demonstration queries |
| Minimum 5 frontend forms | Seven dynamic management forms |
| Minimum 3 database views | Five SQL views |
| Entity identification | Seven database entities |
| Entity relationships | Six foreign key relationships |
| ER diagram | Mermaid ER diagram |
| Relational schema | Defined for all seven entities |
| Primary keys | Implemented |
| Foreign keys | Implemented |
| NOT NULL constraints | Implemented |
| UNIQUE constraints | Implemented |
| CHECK constraints | Implemented |
| DEFAULT constraints | Implemented |
| CREATE DATABASE | Implemented in schema.sql |
| CREATE TABLE | Implemented in schema.sql |
| INSERT | Implemented |
| UPDATE | Implemented |
| DELETE | Implemented |
| SELECT | Implemented |
| WHERE | Implemented |
| ORDER BY | Implemented |
| JOIN | Implemented |
| Nested queries | Implemented |
| Aggregate functions | Implemented |
| GROUP BY | Implemented |
| HAVING | Implemented |
| Multiple-criteria searching | Implemented |
| Date, status and category filtering | Implemented |
| Summary reports | Thirteen reports |
| Multi-table reports | Implemented |
| CRUD functionality | Implemented across seven entities |
| Input validation | Implemented |
| Error handling | Implemented |

---

## Limitations

The current implementation is an academic prototype and has the following limitations:

- No user authentication or login system.
- No role-based access control.
- No real payment gateway integration.
- No production cloud deployment.
- No automated email or SMS notifications.
- Featured vehicle imagery and specifications are maintained separately from the operational database.
- Car detail reservation matching depends on corresponding vehicle names in the database.
- Historical rental calculations may be affected by subsequent vehicle rate changes during editing or return processing.
- Some rental, return and vehicle status consistency edge cases require further validation.
- Availability reporting may require additional handling for ongoing maintenance outside the selected date range.
- Simplified profitability reporting excludes several operational expenses.
- No comprehensive automated regression or concurrency test suite.
- No formal database performance benchmarking.

---

## Future Enhancements

Potential improvements include:

- Administrator and customer authentication.
- Role-based access control.
- Dedicated customer booking portal.
- Real-time database-driven vehicle collection.
- Online payment gateway integration.
- Downloadable rental invoices.
- PDF and CSV report exports.
- Email and SMS notifications.
- Vehicle insurance management.
- Rental agreement generation.
- Maintenance reminders.
- Advanced dashboard charts.
- Historical rental rate tracking.
- Improved payment balance validation.
- Comprehensive automated testing.
- Cloud deployment.
- Database backup and recovery automation.

These features are proposed enhancements and are not part of the current implemented functionality.

---

## Troubleshooting

### MySQL Connection Failed

Check whether:

- MySQL Server is running.
- The configured MySQL port is correct.
- The username and password are correct.
- The database exists.
- The backend `.env` file is configured correctly.

### MySQL Command Not Recognized

For a standard Windows MySQL 8.0 installation:

```powershell
$mysqlBin = "C:\Program Files\MySQL\MySQL Server 8.0\bin"

$env:Path = "$mysqlBin;$env:Path"

mysql --version
```

Adjust the installation path if necessary.

### Unable to Connect to the Backend

Ensure the backend is running:

```bash
npm start
```

Test the server port:

```powershell
Test-NetConnection 127.0.0.1 -Port 5000
```

Test the dashboard endpoint:

```powershell
Invoke-RestMethod "http://127.0.0.1:5000/api/dashboard"
```

If `localhost` does not work, use:

```text
http://127.0.0.1:5000
```

### Port Already in Use

Check which process is using port 5000:

```powershell
Get-NetTCPConnection -LocalPort 5000 -State Listen
```

Stop the existing server using its terminal before starting another instance.

### Frontend Changes Not Visible

Perform a hard refresh:

```text
Ctrl + F5
```

### Foreign Key Deletion Error

A parent record may be associated with existing rental transactions.

Review the dependent records before deleting the parent record.

Do not disable foreign key checks merely to bypass referential integrity restrictions.

### Database Records Missing

Verify the database name and table contents.

Do not rerun `npm run setup-db` unless an intentional database reset is required.

---

## Version Control

The project uses Git and GitHub for source code management and collaboration.

Repository:

https://github.com/lu-sid/VeloRent_Vehical_Rental_System

### Retrieve Latest Changes

```bash
git pull origin main
```

Commit or stash unfinished local changes before pulling.

### Create a Development Branch

```bash
git switch -c feature/your-feature-name
```

### Commit Changes

```bash
git add .
git commit -m "Describe the implemented changes"
```

### Push a Development Branch

```bash
git push -u origin feature/your-feature-name
```

Create a pull request on GitHub to review and integrate changes into the main branch.

### Excluded Files

The repository excludes local configuration and generated files, including:

```text
node_modules/
.env
.env.*
backups/
*.bak
*.backup.html
*.backup.css
*.log
```

The `.env.example` template may be tracked because it should contain configuration placeholders rather than actual credentials.

The running MySQL database is not stored directly in GitHub. Database initialization is performed using the included SQL scripts.

---

## Contributors

VeloRent was developed collaboratively as an academic Database Management Systems project.

The project combines frontend development, backend implementation, relational database design, SQL query development, system integration and testing.

For contribution history, refer to the GitHub repository:

https://github.com/lu-sid/VeloRent_Vehical_Rental_System/graphs/contributors

---
## Copyright and Intellectual Property

**Copyright © 2026 VeloRent Development Team. All rights reserved.**

VeloRent™ is a collaboratively developed academic software project. Copyright in the original source code, documentation, custom interface components and project-specific implementations belongs to their respective copyright holders.

Unauthorized reproduction, redistribution or commercial use of the original project materials is prohibited except as permitted by applicable law or expressly authorized by the copyright holders.

### Trademark Notice

The VeloRent™ name and associated project branding are used to identify this academic project.

All third-party automotive brand names, logos, images, videos and trademarks belong to their respective owners. VeloRent is an independent academic project and is not affiliated with, endorsed by or sponsored by any vehicle manufacturer.

Third-party libraries and assets remain subject to their respective licenses and usage terms.

### License

No general open-source license is granted for the original project materials. Permission must be obtained from the respective copyright holders for uses beyond those permitted by applicable law.

---

## Conclusion

VeloRent demonstrates the practical implementation of relational database management concepts through a full-stack vehicle rental management application.

The system integrates seven interconnected database entities with a web-based management interface, REST APIs, SQL queries, database views and analytical reports.

It demonstrates CRUD operations, referential integrity, transaction management, input validation, joins, nested queries, aggregate functions and multi-criteria searching.

By combining database-driven functionality with a premium automotive-inspired interface, VeloRent provides a structured and interactive approach to managing vehicle rental operations.

---

---

<div align="center">

<h1>V E L O R E N T ™</h1>

<strong>Vehicle Rental Management System</strong>

<i>Refined design. Structured data. Seamless management.</i>

Developed as a Database Management Systems Academic Project.

© 2026 VeloRent Development Team. All Rights Reserved.

</div>