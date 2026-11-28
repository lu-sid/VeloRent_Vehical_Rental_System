# VeloRent | Vehicle Rental Management System

**DBMS Mini Project** - Frontend (HTML/CSS/JavaScript) + Node.js/Express REST API + **MySQL** database.

VeloRent manages customers, vehicles, employees, rentals, returns, payments and maintenance, with searches and
reports built on real SQL queries (joins, nested queries, aggregates, GROUP BY / HAVING and views).

---

## 1. Project requirements and where they are covered

| Requirement | Where |
|---|---|
| Entities, relationships, ER diagram | Section 3 below |
| Relational tables, PK / FK | `database/schema.sql` (7 tables) |
| NOT NULL, UNIQUE, CHECK, DEFAULT | `database/schema.sql` |
| Frontend forms: insert, update, delete, view | 7 pages: Customers, Vehicles, Employees, Rentals, Returns, Payments, Maintenance |
| CREATE DATABASE / TABLE, INSERT, UPDATE, DELETE, SELECT | `schema.sql`, `seed.sql`, `queries.sql` (Q1-Q3) |
| WHERE, ORDER BY, JOIN, nested queries, aggregates, GROUP BY, HAVING | `database/queries.sql` (Q4-Q17) |
| Views (at least 3) | `database/views.sql` (5 views) |
| 10+ SQL queries | `database/queries.sql` (20 queries) + 13 live reports |
| 50+ sample records | `database/seed.sql` (95 records) |
| Multi-criteria search | Search box + filters on every page (status, category, rate range, date range ...) |
| Summary reports, totals, averages, date/status/category filters | Reports page (13 reports) |
| Report using multiple related tables | "Rental history", "Vehicle profitability", "Employee performance" ... |
| Full CRUD, validation, error handling | Express API + HTML5 validation + MySQL constraints |

---

## 2. Technology stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript (fetch API) |
| Backend | Node.js, Express 5, mysql2, cors, dotenv |
| Database | MySQL 8 (InnoDB) |

---

## 3. Database design

### Entities and relationships

- A **customer** makes many **rentals** (1 : M)
- A **vehicle** is used in many **rentals** (1 : M)
- An **employee** handles many **rentals** (1 : M)
- A **rental** has at most one **return** (1 : 1)
- A **rental** receives many **payments** (1 : M)
- A **vehicle** has many **maintenance** records (1 : M)

### ER diagram

```mermaid
erDiagram
    CUSTOMERS ||--o{ RENTALS : makes
    VEHICLES  ||--o{ RENTALS : "is rented in"
    EMPLOYEES ||--o{ RENTALS : handles
    RENTALS   ||--o| RETURNS : "ends with"
    RENTALS   ||--o{ PAYMENTS : "is paid by"
    VEHICLES  ||--o{ MAINTENANCE : "is serviced in"

    CUSTOMERS {
        int customer_id PK
        varchar full_name
        varchar email UK
        varchar phone UK
        varchar license_no UK
        varchar address
        varchar city
        date created_at
    }
    VEHICLES {
        int vehicle_id PK
        varchar registration_no UK
        varchar brand
        varchar model
        enum category
        smallint manufacture_year
        decimal daily_rate
        enum status
    }
    EMPLOYEES {
        int employee_id PK
        varchar full_name
        enum role
        varchar phone UK
        varchar email UK
        date hire_date
    }
    RENTALS {
        int rental_id PK
        int customer_id FK
        int vehicle_id FK
        int employee_id FK
        date rental_date
        date expected_return_date
        decimal total_amount
        enum status
    }
    RETURNS {
        int return_id PK
        int rental_id FK
        date return_date
        decimal late_fee
        decimal damage_fee
        varchar remarks
    }
    PAYMENTS {
        int payment_id PK
        int rental_id FK
        decimal amount
        date payment_date
        enum method
        enum status
    }
    MAINTENANCE {
        int maintenance_id PK
        int vehicle_id FK
        date service_date
        varchar description
        decimal cost
        enum status
    }
```

### Relational tables and constraints

| Table | Primary key | Foreign keys | UNIQUE | CHECK | DEFAULT |
|---|---|---|---|---|---|
| customers | customer_id | - | email, phone, license_no | phone = 10-15 digits, valid email | city = 'Goa', created_at = today |
| vehicles | vehicle_id | - | registration_no | year 2000-2030, daily_rate > 0 | category = 'Sedan', status = 'Available' |
| employees | employee_id | - | email, phone | phone = 10-15 digits | role = 'Rental Agent', hire_date = today |
| rentals | rental_id | customer_id, vehicle_id, employee_id | - | return date >= rental date, amount >= 0 | status = 'Active' |
| returns | return_id | rental_id (ON DELETE CASCADE) | rental_id | late_fee >= 0, damage_fee >= 0 | fees = 0 |
| payments | payment_id | rental_id (ON DELETE CASCADE) | - | amount > 0 | method = 'UPI', status = 'Pending' |
| maintenance | maintenance_id | vehicle_id (ON DELETE CASCADE) | - | cost >= 0 | cost = 0, status = 'Pending' |

Deleting a customer, vehicle or employee that still has rentals is blocked (`ON DELETE RESTRICT`).

### Views (`database/views.sql`)

| View | Purpose |
|---|---|
| `vw_rental_details` | Rental + customer + vehicle + employee (3-table join) |
| `vw_payment_summary` | Billed vs paid vs balance due for every rental |
| `vw_vehicle_performance` | Rentals, revenue and maintenance cost per vehicle |
| `vw_available_vehicles` | Vehicles currently available |
| `vw_overdue_rentals` | Active rentals past their return date |

### SQL queries (`database/queries.sql`)

| Q | Topic |
|---|---|
| 1-3 | INSERT, UPDATE, DELETE |
| 4-6 | SELECT with WHERE, IN, LIKE, BETWEEN, ORDER BY |
| 7-9 | INNER JOIN (3 tables), LEFT JOIN, 4-table JOIN |
| 10-13 | SUM / AVG / MIN / MAX / COUNT, GROUP BY, HAVING |
| 14-17 | Nested queries: scalar sub-query, NOT IN, NOT EXISTS, MAX |
| 18-20 | Queries on the views |

---

## 4. How to run (Windows / PowerShell)

**Requirements:** Node.js 18+ and MySQL 8 (the MySQL service must be running).

```powershell
git clone https://github.com/lu-sid/VeloRent_Vehical_Rental_System.git
cd VeloRent_Vehical_Rental_System\backend
npm ci
copy .env.example .env
```

Open `backend\.env` and write your MySQL password in `DB_PASSWORD`. Then:

```powershell
npm run setup-db     # creates velorent_db, tables, 95 sample records and views
npm start            # starts the server on port 5000
```

Open **http://localhost:5000** in the browser. (Open the site through this address, not by double-clicking the HTML files.)

Alternative to `npm run setup-db`, using the MySQL command line:

```powershell
mysql -u root -p < ..\database\schema.sql
mysql -u root -p < ..\database\seed.sql
mysql -u root -p < ..\database\views.sql
mysql -u root -p < ..\database\queries.sql   # optional demo queries
```

---

## 5. Application modules

| Page | What you can do |
|---|---|
| Dashboard | Live totals (customers, vehicles, active rentals, revenue), recent rentals, fleet availability |
| Customers | Add / edit / delete / search by name, email, phone, licence; filter by city |
| Vehicles | CRUD; search; filter by status, category and daily-rate range |
| Employees | CRUD; filter by role |
| Rentals | Book a vehicle (amount calculated automatically), edit, cancel, delete; filter by status and date range |
| Returns | Record a return; the late fee is calculated automatically, the rental becomes Completed and the vehicle Available |
| Payments | CRUD; filter by status, method and date range |
| Maintenance | CRUD; a service "In Progress" puts the vehicle under Maintenance automatically |
| Reports | 13 SQL reports with filters, totals and a "Show the SQL query" box |

### Business rules enforced by the backend
- A vehicle cannot be booked for overlapping dates, or while it is under maintenance or inactive.
- Return date cannot be before the rental date; only Active rentals can be returned, and only once.
- Late fee = 50% of the daily rate for every day returned after the expected date (when not entered manually).
- Vehicle status (Available / Rented / Maintenance) follows rentals, returns and maintenance automatically.

### Validation and error handling
- HTML5 validation in the forms (required fields, number ranges, phone pattern).
- Server-side validation of every field (types, lengths, dates, enums) with clear messages.
- Database constraints (UNIQUE, CHECK, FOREIGN KEY) reported as readable messages (for example "this email address already exists").

---

## 6. REST API

Base URL: `http://localhost:5000/api`

| Resource | Endpoints |
|---|---|
| customers, vehicles, employees, rentals, returns, payments, maintenance | `GET /` (with search query parameters), `POST /`, `PUT /:id`, `DELETE /:id` |
| dashboard | `GET /api/dashboard` |
| reports | `GET /api/reports`, `GET /api/reports/:key` |
| health | `GET /api/health` |

Examples: `GET /api/vehicles?category=SUV&maxRate=6000`, `GET /api/rentals?status=Active&from=2026-11-01`.

---

## 7. Project structure

```
VeloRent/
|-- index.html, customers.html, vehicles.html, employees.html, rentals.html,
|   returns.html, payments.html, maintenance.html, reports.html, car-*.html
|-- css/        style.css, dashboard-luxury.css, management-premium.css, ...
|-- js/         app.js (API client for all pages), cars.js, dashboard-collection.js, ...
|-- assets/     videos/car-360.mp4
|-- database/   schema.sql, seed.sql, views.sql, queries.sql
|-- backend/
|   |-- server.js
|   |-- config/database.js
|   |-- controllers/   one controller per table + dashboard + reports
|   |-- routes/
|   |-- middleware/    validation.js, errorHandler.js
|   |-- scripts/setup-db.js
|   |-- .env.example
|-- README.md
```

---

## 8. UI design

Old-money luxury automotive theme: forest green (#20382E), ivory (#F5F3ED) and champagne gold (#B49A69),
Playfair Display headings and DM Sans body text, cinematic 360 degree car video, eight featured vehicles on the dashboard.

---

## 9. Limitations and future work
- The featured vehicle collection on the dashboard uses static demo data.
- No login / role-based access yet.
- Invoices (PDF) and online payments are not implemented.

---

**VELORENT | EST. 2026** - *The art of driving. The science of management.*

---

## 10. Quick run guide (step by step)

### Before you start
1. Install **Node.js 18+** (https://nodejs.org) - check with `node -v`.
2. Install **MySQL 8** and make sure the service **MySQL80** is *Running* (`Win + R` -> `services.msc`).
3. Note the MySQL **root password** you set during installation.

### Step 1 - Open the backend folder
Open PowerShell inside the project folder, then:

```powershell
cd backend
```

(The prompt should end with `...\VeloRent_Vehical_Rental_System-main\backend>`.)

### Step 2 - Install the packages

```powershell
npm ci
```

### Step 3 - Connect to MySQL (`backend\.env`)
Create the settings file and open it:

```powershell
copy .env.example .env
notepad .env
```

The file must be inside the `backend` folder and look like this (put **your own** MySQL root password after `DB_PASSWORD=`, with no spaces or quotes):

```
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=<your MySQL root password>
DB_NAME=velorent_db
```

> `.env` is listed in `.gitignore`, so the password is never uploaded to GitHub. Never write real passwords in this README.

### Step 4 - Create the database, tables, sample data and views

```powershell
npm run setup-db
```

Expected output: three tick lines (`schema.sql`, `seed.sql`, `views.sql`) followed by a table of record counts
(customers 13, vehicles 14, employees 5, rentals 20, returns 13, payments 20, maintenance 10).
Running it again resets the data to the original sample.

### Step 5 - Start the application

```powershell
npm start
```

Expected output:

```
VeloRent running on http://localhost:5000
MySQL connected.
```

Open **http://localhost:5000** in the browser. Keep the PowerShell window open while using the site; stop with `Ctrl + C`.

### Step 6 - View the database in MySQL Workbench
1. Open a connection (host `127.0.0.1`, port `3306`, user `root`) and enter the password.
2. Click the refresh icon next to **SCHEMAS**, then expand **velorent_db** -> *Tables* and *Views*.
3. Run a query: `USE velorent_db; SELECT * FROM vw_rental_details;`
4. Open `database/queries.sql` (File -> Open SQL Script) to run the 20 demo queries.
5. For the ER diagram: *Database -> Reverse Engineer* -> choose `velorent_db`.

### Troubleshooting

| Problem | Solution |
|---|---|
| `Access denied for user 'root'` | `DB_PASSWORD` in `backend\.env` is wrong - correct it and rerun |
| `ECONNREFUSED` / cannot connect to MySQL | Start the **MySQL80** service |
| `.env` ignored | It must be inside the `backend` folder (not the project root) and named exactly `.env` |
| `Unknown database velorent_db` | Run `npm run setup-db` first |
| `EADDRINUSE` (port 5000 busy) | Close the other program using port 5000 |
| Pages show "Cannot reach the backend" | Start the server (`npm start`) and open `http://localhost:5000`, not the HTML file directly |
| `'mysql' is not recognized` | Use `npm run setup-db` instead of the `mysql` command |
