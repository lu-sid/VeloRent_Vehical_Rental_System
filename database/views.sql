-- ============================================================
-- VeloRent - database/views.sql  (5 views)
-- Run after schema.sql and seed.sql
-- ============================================================
USE velorent_db;

-- View 1: every rental with customer, vehicle, employee (3-table JOIN)
CREATE OR REPLACE VIEW vw_rental_details AS
SELECT r.rental_id,
       c.customer_id, c.full_name AS customer_name, c.phone AS customer_phone,
       v.vehicle_id,  v.registration_no, CONCAT(v.brand,' ',v.model) AS vehicle_name,
       e.full_name AS handled_by,
       r.rental_date, r.expected_return_date,
       DATEDIFF(r.expected_return_date, r.rental_date) AS rental_days,
       r.total_amount, r.status
FROM rentals r
JOIN customers c ON c.customer_id = r.customer_id
JOIN vehicles  v ON v.vehicle_id  = r.vehicle_id
JOIN employees e ON e.employee_id = r.employee_id;

-- View 2: how much each rental has paid vs. what is still due
--         (cancelled rentals are not billed)
CREATE OR REPLACE VIEW vw_payment_summary AS
SELECT t.rental_id, t.customer_name, t.amount_billed, t.amount_paid,
       GREATEST(t.amount_billed - t.amount_paid, 0) AS balance_due,
       t.rental_status
FROM (
    SELECT r.rental_id,
           c.full_name AS customer_name,
           CASE WHEN r.status = 'Cancelled' THEN 0
                ELSE r.total_amount + COALESCE(rt.late_fee,0) + COALESCE(rt.damage_fee,0)
           END AS amount_billed,
           COALESCE(SUM(CASE WHEN p.status = 'Completed' THEN p.amount END),0) AS amount_paid,
           r.status AS rental_status
    FROM rentals r
    JOIN customers c       ON c.customer_id = r.customer_id
    LEFT JOIN returns rt   ON rt.rental_id  = r.rental_id
    LEFT JOIN payments p   ON p.rental_id   = r.rental_id
    GROUP BY r.rental_id, c.full_name, r.total_amount, rt.late_fee, rt.damage_fee, r.status
) t;

-- View 3: revenue, rentals and maintenance cost for each vehicle
CREATE OR REPLACE VIEW vw_vehicle_performance AS
SELECT v.vehicle_id, v.registration_no,
       CONCAT(v.brand,' ',v.model) AS vehicle_name,
       v.category, v.status,
       (SELECT COUNT(*) FROM rentals r
         WHERE r.vehicle_id = v.vehicle_id AND r.status <> 'Cancelled')            AS total_rentals,
       (SELECT COALESCE(SUM(r.total_amount),0) FROM rentals r
         WHERE r.vehicle_id = v.vehicle_id AND r.status <> 'Cancelled')            AS rental_revenue,
       (SELECT COALESCE(SUM(m.cost),0) FROM maintenance m
         WHERE m.vehicle_id = v.vehicle_id)                                         AS maintenance_cost
FROM vehicles v;

-- View 4: currently available vehicles (single-table filtered view)
CREATE OR REPLACE VIEW vw_available_vehicles AS
SELECT vehicle_id, registration_no, brand, model, category, daily_rate
FROM vehicles
WHERE status = 'Available';

-- View 5: rentals that are Active and past their expected return date
CREATE OR REPLACE VIEW vw_overdue_rentals AS
SELECT r.rental_id, c.full_name AS customer_name, c.phone,
       v.registration_no, CONCAT(v.brand,' ',v.model) AS vehicle_name,
       r.expected_return_date,
       DATEDIFF(CURRENT_DATE, r.expected_return_date) AS days_overdue
FROM rentals r
JOIN customers c ON c.customer_id = r.customer_id
JOIN vehicles  v ON v.vehicle_id  = r.vehicle_id
WHERE r.status = 'Active'
  AND r.expected_return_date < CURRENT_DATE;
