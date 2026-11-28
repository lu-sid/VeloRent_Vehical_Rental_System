-- ============================================================
-- VeloRent - database/queries.sql
-- 20 demonstration queries (DDL/DML/SELECT/JOIN/nested/aggregate)
-- Run after schema.sql, seed.sql and views.sql
-- ============================================================
USE velorent_db;

-- ---------- A. DML: INSERT / UPDATE / DELETE ----------------

-- Q1  INSERT a new customer
INSERT INTO customers (full_name,email,phone,license_no,address,city)
VALUES ('Test Customer','test.customer@example.com','9000000001','GA99-2026-0099','Demo Street','Panjim');

-- Q2  UPDATE the daily rate of every Sedan by 10%
UPDATE vehicles SET daily_rate = ROUND(daily_rate * 1.10, 2) WHERE category = 'Sedan';

-- Q3  DELETE the test customer inserted in Q1
DELETE FROM customers WHERE email = 'test.customer@example.com';

-- ---------- B. SELECT with WHERE / ORDER BY -----------------

-- Q4  Available vehicles under Rs. 10,000 per day, cheapest first
SELECT registration_no, brand, model, category, daily_rate
FROM vehicles
WHERE status = 'Available' AND daily_rate < 10000
ORDER BY daily_rate ASC;

-- Q5  Customers from Margao or Panjim, sorted by name (IN, LIKE)
SELECT full_name, phone, city
FROM customers
WHERE city IN ('Margao','Panjim') AND full_name LIKE '%a%'
ORDER BY full_name;

-- Q6  Rentals started in a date range (BETWEEN)
SELECT rental_id, rental_date, expected_return_date, total_amount, status
FROM rentals
WHERE rental_date BETWEEN '2026-09-01' AND '2026-10-31'
ORDER BY rental_date DESC;

-- ---------- C. JOINs ----------------------------------------

-- Q7  INNER JOIN (3 tables): who rented what and who handled it
SELECT r.rental_id, c.full_name AS customer, CONCAT(v.brand,' ',v.model) AS vehicle,
       e.full_name AS agent, r.rental_date, r.total_amount, r.status
FROM rentals r
INNER JOIN customers c ON c.customer_id = r.customer_id
INNER JOIN vehicles  v ON v.vehicle_id  = r.vehicle_id
INNER JOIN employees e ON e.employee_id = r.employee_id
ORDER BY r.rental_date DESC;

-- Q8  LEFT JOIN: all vehicles with their number of rentals (0 if never rented)
SELECT v.registration_no, v.brand, v.model, COUNT(r.rental_id) AS times_rented
FROM vehicles v
LEFT JOIN rentals r ON r.vehicle_id = v.vehicle_id AND r.status <> 'Cancelled'
GROUP BY v.vehicle_id, v.registration_no, v.brand, v.model
ORDER BY times_rented DESC, v.brand;

-- Q9  JOIN across 4 tables: returns with late/damage fees and payment status
SELECT rt.return_id, c.full_name AS customer, v.registration_no,
       rt.return_date, rt.late_fee, rt.damage_fee, p.status AS payment_status
FROM returns rt
JOIN rentals   r ON r.rental_id   = rt.rental_id
JOIN customers c ON c.customer_id = r.customer_id
JOIN vehicles  v ON v.vehicle_id  = r.vehicle_id
JOIN payments  p ON p.rental_id   = r.rental_id
WHERE rt.late_fee > 0 OR rt.damage_fee > 0;

-- ---------- D. Aggregate functions / GROUP BY / HAVING ------

-- Q10 Revenue by month (SUM, GROUP BY) - completed payments only
SELECT DATE_FORMAT(payment_date,'%Y-%m') AS month,
       COUNT(*) AS payments, SUM(amount) AS revenue, ROUND(AVG(amount),2) AS avg_payment
FROM payments
WHERE status = 'Completed'
GROUP BY DATE_FORMAT(payment_date,'%Y-%m')
ORDER BY month;

-- Q11 Category summary: count, average and max daily rate
SELECT category, COUNT(*) AS vehicles, ROUND(AVG(daily_rate),2) AS avg_rate,
       MIN(daily_rate) AS min_rate, MAX(daily_rate) AS max_rate
FROM vehicles
GROUP BY category
ORDER BY avg_rate DESC;

-- Q12 HAVING: customers who made 2 or more rentals
SELECT c.full_name, COUNT(r.rental_id) AS rentals, SUM(r.total_amount) AS total_spent
FROM customers c
JOIN rentals r ON r.customer_id = c.customer_id
WHERE r.status <> 'Cancelled'
GROUP BY c.customer_id, c.full_name
HAVING COUNT(r.rental_id) >= 2
ORDER BY total_spent DESC;

-- Q13 HAVING: employees who handled more than 3 rentals
SELECT e.full_name, e.role, COUNT(r.rental_id) AS rentals_handled
FROM employees e
JOIN rentals r ON r.employee_id = e.employee_id
GROUP BY e.employee_id, e.full_name, e.role
HAVING COUNT(r.rental_id) > 3;

-- ---------- E. Nested queries (sub-queries) -----------------

-- Q14 Vehicles priced above the fleet average (scalar sub-query)
SELECT registration_no, brand, model, daily_rate
FROM vehicles
WHERE daily_rate > (SELECT AVG(daily_rate) FROM vehicles)
ORDER BY daily_rate DESC;

-- Q15 Customers who have never rented a vehicle (NOT IN)
SELECT full_name, email
FROM customers
WHERE customer_id NOT IN (SELECT DISTINCT customer_id FROM rentals);

-- Q16 Vehicles free for a given period (NOT EXISTS, correlated)
SELECT v.registration_no, v.brand, v.model, v.daily_rate
FROM vehicles v
WHERE v.status <> 'Inactive'
  AND NOT EXISTS (
        SELECT 1 FROM rentals r
        WHERE r.vehicle_id = v.vehicle_id
          AND r.status = 'Active'
          AND r.rental_date <= '2026-12-10' AND r.expected_return_date >= '2026-12-05')
  AND NOT EXISTS (
        SELECT 1 FROM maintenance m
        WHERE m.vehicle_id = v.vehicle_id AND m.status <> 'Completed'
          AND m.service_date BETWEEN '2026-12-05' AND '2026-12-10');

-- Q17 Customer with the highest single rental (nested with MAX)
SELECT c.full_name, r.total_amount
FROM rentals r JOIN customers c ON c.customer_id = r.customer_id
WHERE r.total_amount = (SELECT MAX(total_amount) FROM rentals);

-- ---------- F. Queries that use the VIEWS -------------------

-- Q18 Outstanding balances (vw_payment_summary)
SELECT * FROM vw_payment_summary WHERE balance_due > 0 ORDER BY balance_due DESC;

-- Q19 Most profitable vehicles after maintenance cost (vw_vehicle_performance)
SELECT vehicle_name, total_rentals, rental_revenue, maintenance_cost,
       rental_revenue - maintenance_cost AS net_profit
FROM vw_vehicle_performance
ORDER BY net_profit DESC
LIMIT 5;

-- Q20 Currently active rentals with customer contact (vw_rental_details)
SELECT rental_id, customer_name, customer_phone, vehicle_name, expected_return_date
FROM vw_rental_details
WHERE status = 'Active';
