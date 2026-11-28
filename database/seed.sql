-- VeloRent sample data (>= 50 records across 7 tables)
USE velorent_db;

INSERT INTO customers (full_name,email,phone,license_no,address,city,created_at) VALUES
('Aarav Mehta','aarav.mehta@example.com','9876543210','MH12-2020-0001','Dona Paula','Panjim','2025-01-10'),
('Ananya Rao','ananya.rao@example.com','9876543211','GA03-2021-0002','Fatorda','Margao','2025-02-14'),
('Rohan Desai','rohan.desai@example.com','9876543212','GA01-2022-0003','Porvorim','Mapusa','2025-03-05'),
('Mira Fernandes','mira.fernandes@example.com','9876543213','GA05-2020-0004','Baina','Vasco','2025-04-18'),
('Kabir Shah','kabir.shah@example.com','9876543214','MH14-2021-0005','Farmagudi','Ponda','2025-06-02'),
('Sneha Naik','sneha.naik@example.com','9876543215','GA02-2019-0006','Miramar','Panjim','2025-07-21'),
('Vikram Kamat','vikram.kamat@example.com','9876543216','GA03-2018-0007','Navelim','Margao','2025-08-30'),
('Isha Pai','isha.pai@example.com','9876543217','KA19-2022-0008','Calangute','Mapusa','2025-09-12'),
('Dev Borkar','dev.borkar@example.com','9876543218','GA07-2020-0009','Ribandar','Panjim','2025-10-08'),
('Tanvi Gaonkar','tanvi.gaonkar@example.com','9876543219','GA08-2021-0010','Candolim','Bardez','2025-11-15'),
('Neil D''Souza','neil.dsouza@example.com','9876543220','GA06-2017-0011','Colva','Margao','2026-01-20'),
('Pooja Kulkarni','pooja.kulkarni@example.com','9876543221','MH09-2023-0012','Siolim','Bardez','2026-03-11'),
('Farhan Sheikh','farhan.sheikh@example.com','9876543222','GA02-2024-0013','Altinho','Panjim','2026-11-02');

INSERT INTO vehicles (registration_no,brand,model,category,manufacture_year,daily_rate,status) VALUES
('GA-06-F-6144','Porsche','911 Carrera','Sports',2024,12000,'Available'),
('GA-07-G-7001','Chevrolet','Corvette Stingray','Sports',2023,15000,'Available'),
('GA-08-H-8002','Ford','Mustang GT','Sports',2023,9000,'Rented'),
('GA-03-B-2048','Mercedes','AMG GT','Luxury',2024,22000,'Available'),
('GA-03-A-1024','BMW','M4 Competition','Sports',2024,16000,'Rented'),
('GA-09-J-9003','Land Rover','Range Rover Sport','SUV',2023,19000,'Available'),
('GA-10-K-1004','Audi','R8 V10','Sports',2022,28000,'Available'),
('GA-11-L-1105','Lamborghini','Huracan','Sports',2024,45000,'Maintenance'),
('GA-01-C-3096','Toyota','Fortuner','SUV',2024,5000,'Rented'),
('GA-05-D-4096','Hyundai','Creta','SUV',2022,2800,'Maintenance'),
('GA-02-E-5120','Honda','City','Sedan',2023,2200,'Rented'),
('GA-04-M-1206','Maruti Suzuki','Swift','Hatchback',2023,1500,'Available'),
('GA-12-N-1307','Tesla','Model 3','Electric',2024,6000,'Available'),
('GA-03-P-1408','Mercedes','C-Class','Luxury',2023,7000,'Available');

INSERT INTO employees (full_name,role,phone,email,hire_date) VALUES
('Rajesh Prabhu','Manager','9822000001','rajesh.prabhu@velorent.com','2024-01-15'),
('Sunita Shetty','Rental Agent','9822000002','sunita.shetty@velorent.com','2024-03-01'),
('Anil Gawde','Rental Agent','9822000003','anil.gawde@velorent.com','2024-06-10'),
('Prakash Volvoikar','Mechanic','9822000004','prakash.v@velorent.com','2024-02-20'),
('Meera Salgaonkar','Accountant','9822000005','meera.s@velorent.com','2025-01-05');

INSERT INTO rentals (customer_id,vehicle_id,employee_id,rental_date,expected_return_date,total_amount,status) VALUES
(1,4,2,'2026-08-03','2026-08-06',66000,'Completed'),
(2,9,3,'2026-08-10','2026-08-13',15000,'Completed'),
(3,11,2,'2026-08-15','2026-08-18',6600,'Completed'),
(4,12,3,'2026-08-20','2026-08-25',7500,'Completed'),
(5,1,2,'2026-09-01','2026-09-04',36000,'Completed'),
(6,13,3,'2026-09-08','2026-09-12',24000,'Completed'),
(1,6,2,'2026-09-15','2026-09-18',57000,'Completed'),
(7,14,3,'2026-09-20','2026-09-23',21000,'Completed'),
(8,2,2,'2026-10-02','2026-10-05',45000,'Completed'),
(2,5,3,'2026-10-10','2026-10-13',48000,'Completed'),
(9,7,2,'2026-10-18','2026-10-20',56000,'Completed'),
(3,9,3,'2026-11-01','2026-11-05',20000,'Completed'),
(1,5,2,'2026-11-24','2026-11-30',96000,'Active'),
(4,3,3,'2026-11-25','2026-11-29',36000,'Active'),
(10,9,2,'2026-11-26','2026-12-01',25000,'Active'),
(6,11,3,'2026-11-27','2026-12-02',11000,'Active'),
(11,8,2,'2026-11-05','2026-11-08',135000,'Cancelled'),
(12,10,3,'2026-11-10','2026-11-12',5600,'Cancelled'),
(5,13,2,'2026-12-05','2026-12-08',18000,'Cancelled'),
(7,1,3,'2026-11-20','2026-11-22',24000,'Completed');

INSERT INTO returns (rental_id,return_date,late_fee,damage_fee,remarks) VALUES
(1,'2026-08-06',0,0,'Returned in good condition'),
(2,'2026-08-14',2500,0,'Late return'),
(3,'2026-08-18',0,0,'Returned in good condition'),
(4,'2026-08-25',0,1500,'Minor damage reported'),
(5,'2026-09-06',12000,0,'Late return'),
(6,'2026-09-12',0,0,'Returned in good condition'),
(7,'2026-09-18',0,0,'Returned in good condition'),
(8,'2026-09-24',3500,0,'Late return'),
(9,'2026-10-05',0,0,'Returned in good condition'),
(10,'2026-10-13',0,4000,'Minor damage reported'),
(11,'2026-10-20',0,0,'Returned in good condition'),
(12,'2026-11-06',2500,0,'Late return'),
(20,'2026-11-22',0,0,'Returned in good condition');

INSERT INTO payments (rental_id,amount,payment_date,method,status) VALUES
(1,66000,'2026-08-03','Card','Completed'),
(2,17500,'2026-08-10','Cash','Completed'),
(3,6600,'2026-08-15','Bank Transfer','Completed'),
(4,9000,'2026-08-20','UPI','Completed'),
(5,48000,'2026-09-01','Card','Completed'),
(6,24000,'2026-09-08','Cash','Completed'),
(7,57000,'2026-09-15','Bank Transfer','Completed'),
(8,24500,'2026-09-20','UPI','Completed'),
(9,45000,'2026-10-02','Card','Completed'),
(10,52000,'2026-10-10','Cash','Completed'),
(11,56000,'2026-10-18','Bank Transfer','Completed'),
(12,22500,'2026-11-01','UPI','Completed'),
(20,24000,'2026-11-20','UPI','Completed'),
(13,48000,'2026-11-24','UPI','Completed'),
(13,48000,'2026-11-28','UPI','Pending'),
(14,36000,'2026-11-25','Card','Completed'),
(15,25000,'2026-11-26','Cash','Pending'),
(16,11000,'2026-11-27','Bank Transfer','Completed'),
(17,67500,'2026-11-05','Card','Failed'),
(18,2000,'2026-11-10','UPI','Failed');

INSERT INTO maintenance (vehicle_id,service_date,description,cost,status) VALUES
(8,'2026-11-20','Engine diagnostics and oil change',18000,'In Progress'),
(10,'2026-11-27','Scheduled engine servicing',4500,'In Progress'),
(4,'2026-10-15','Tyre replacement',8500,'Completed'),
(5,'2026-10-25','Brake pad replacement',6200,'Completed'),
(1,'2026-09-05','Full service and detailing',9500,'Completed'),
(9,'2026-08-28','AC repair',3800,'Completed'),
(11,'2026-11-30','Periodic service due',2500,'Pending'),
(13,'2026-12-10','Battery health check',1500,'Pending'),
(7,'2026-10-22','Clutch inspection',5200,'Completed'),
(6,'2026-09-25','Suspension check',4200,'Completed');
