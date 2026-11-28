# VeloRent | The Art of Driving

### Vehicle Rental Management System

**Exceptional automobiles. Extraordinary journeys.**

VeloRent is a Vehicle Rental Management System developed as a DBMS mini-project to simplify vehicle rental operations, customer management, reservations, returns, payments, maintenance and business reporting through a unified management interface.

The application combines database management concepts with a premium automotive-inspired user interface.

---

## Project Objectives

- Centralize vehicle rental operations.
- Maintain customer and vehicle records.
- Manage rental bookings and vehicle returns.
- Track rental payments and revenue.
- Monitor vehicle availability and maintenance.
- Provide business statistics and operational reports.
- Deliver a responsive and user-friendly management interface.

---

## User Interface and Design

VeloRent follows an old-money luxury automotive aesthetic inspired by premium automobile brands.

### Colour Palette

| Colour | Hex Code | Purpose |
|--------|----------|---------|
| Forest Green | #20382E | Primary brand colour |
| Deep Green | #172B23 | Sidebar and navigation |
| Ivory | #F5F3ED | Page background |
| Champagne Gold | #B49A69 | Decorative accents |
| Porcelain | #FFFEFA | Cards and panels |
| Charcoal | #252B26 | Primary text |
| Muted Grey | #777B71 | Secondary text |

### Typography

- Playfair Display: Editorial headings, vehicle names and statistics.
- DM Sans: Navigation, body text, forms, buttons and tables.

### Design Features

- Premium forest-green sidebar.
- Elegant serif typography.
- Cinematic automotive video.
- Responsive vehicle collection.
- Subtle hover animations.
- Consistent navigation across management modules.
- Refined tables and input fields.
- Premium action buttons.
- Colour-coded status indicators.
- Responsive desktop, tablet and mobile layouts.

---

## Application Modules

### 1. Dashboard

The dashboard provides a centralized overview of rental operations and the featured vehicle collection.

Features:

- Cinematic looping car rotation video.
- Featured collection of eight luxury automobiles.
- Vehicle specifications and daily rental prices.
- Quick navigation to rental management.
- Total customer statistics.
- Total vehicle statistics.
- Active rental statistics.
- Revenue overview.
- Recent rental records.
- Fleet availability visualization.

### 2. Customer Management

Designed to manage customer information and rental-related records.

Features:

- View customer records.
- Add new customers.
- Update customer information.
- Delete customer records.
- Maintain customer contact details.

### 3. Vehicle Management

Designed to maintain the rental fleet and vehicle information.

Features:

- View registered vehicles.
- Add vehicles to the fleet.
- Update vehicle details.
- Remove vehicle records.
- Maintain registration information.
- Manage rental rates.
- Monitor vehicle availability.

### 4. Rental Management

Designed to manage vehicle reservations and rental transactions.

Features:

- View rental records.
- Create rental bookings.
- Associate customers with vehicles.
- Maintain rental and expected return dates.
- Track rental amounts.
- Update rental records.
- Delete rental records.
- Monitor rental status.

### 5. Return Management

Designed to manage the vehicle return process.

Features:

- Maintain vehicle return records.
- Record actual return dates.
- Track completed rentals.
- Manage return-related charges.
- Support vehicle availability updates.

### 6. Payment Management

Designed to maintain financial records associated with rentals.

Features:

- Record rental payments.
- Maintain transaction information.
- Track payment amounts.
- Monitor payment status.
- View payment history.

### 7. Maintenance Management

Designed to maintain vehicle servicing and maintenance information.

Features:

- Maintain vehicle maintenance records.
- Track servicing information.
- Record maintenance expenses.
- Monitor maintenance status.
- Support fleet availability management.

### 8. Reports and Analytics

Designed to provide insights into rental operations.

Features:

- Customer statistics.
- Vehicle statistics.
- Rental activity.
- Revenue information.
- Fleet availability.
- Operational reporting.

---

## Featured Vehicle Collection

The dashboard showcases eight premium automobiles.

| Vehicle | Category | Daily Rental Rate |
|---------|----------|-------------------|
| Porsche 911 Carrera | Sports | INR 12,000 |
| Chevrolet Corvette Stingray | Performance | INR 15,000 |
| Ford Mustang GT | Heritage | INR 9,000 |
| Mercedes-AMG GT | Grand Tourer | INR 22,000 |
| BMW M4 Competition | Performance | INR 16,000 |
| Range Rover Sport | Luxury SUV | INR 19,000 |
| Audi R8 V10 | Supercar | INR 28,000 |
| Lamborghini Huracan | Supercar | INR 45,000 |

The featured collection currently uses static demonstration data. Displayed rental rates are illustrative and may differ from registered fleet records.

---

## Technology Stack

### Frontend

| Technology | Purpose |
|------------|---------|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layouts |
| JavaScript | Application logic and interactions |
| Google Fonts | Premium typography |
| Lucide Icons | Dashboard interface icons |
| Unsplash | Featured vehicle imagery |
| HTML5 Video | Cinematic automotive video |

### Development Environment

- Visual Studio Code
- Windows PowerShell
- Web browser
- Live Server

---

## Project Structure

    VeloRent/
    |
    |-- index.html
    |-- customers.html
    |-- vehicles.html
    |-- rentals.html
    |-- returns.html
    |-- payments.html
    |-- maintenance.html
    |-- reports.html
    |
    |-- css/
    |   |-- style.css
    |   |-- dashboard-luxury.css
    |   |-- management-premium.css
    |   |-- style.backup.css
    |
    |-- js/
    |   |-- app.js
    |
    |-- assets/
    |   |-- images/
    |   |-- videos/
    |       |-- car-360.mp4
    |
    |-- backups/
    |
    |-- README.md

The structure above highlights the frontend files involved in the latest interface updates. Additional project files may also be present.

---

## Stylesheet Architecture

The application uses separate stylesheets to maintain consistency and prevent dashboard-specific changes from affecting other management modules.

### style.css

The original shared stylesheet responsible for:

- Application layout.
- Sidebar positioning.
- Management page structure.
- Forms and tables.
- Existing interface components.

### dashboard-luxury.css

Dedicated dashboard stylesheet responsible for:

- Luxury dashboard design.
- Cinematic video section.
- Eight-vehicle collection.
- Vehicle cards and hover effects.
- Business overview.
- Dashboard-specific responsive layouts.

### management-premium.css

Additional stylesheet for management modules responsible for:

- Consistent premium typography.
- Larger and more readable text.
- Forest-green and ivory colour palette.
- Refined tables.
- Premium form controls.
- Styled action buttons.
- Status badges.
- Modal and dialog appearance.
- Consistent management page styling.

---

## Database Management Concepts

The project is designed around the following DBMS concepts:

- Entity relationships.
- Primary keys.
- Foreign keys.
- Referential integrity.
- Database normalization.
- CRUD operations.
- Data validation.
- Relational database design.
- SQL queries.
- Joins and aggregate functions.
- Database views.
- Transaction management.

### Main Database Entities

| Entity | Responsibility |
|--------|----------------|
| Customers | Customer information |
| Vehicles | Vehicle and fleet information |
| Rentals | Rental transactions |
| Returns | Vehicle return information |
| Payments | Rental payment records |
| Maintenance | Vehicle servicing records |

### Conceptual Entity Relationships

    Customers
        |
        | One-to-Many
        |
      Rentals -------- Vehicles
        |                  |
        |                  |
      Returns          Maintenance
        |
      Payments

The diagram represents the conceptual project design. Actual table names, keys, cardinalities and database constraints should be verified against the implemented database schema.

---

## CRUD Operations

The management system is designed around the four fundamental database operations.

| Operation | Description |
|-----------|-------------|
| Create | Add new records |
| Read | Retrieve and display existing records |
| Update | Modify existing records |
| Delete | Remove records |

These operations support the management of customers, vehicles, rentals and other operational information.

---

## Installation and Execution

### Step 1: Open the project

Open the VeloRent project folder in Visual Studio Code.

### Step 2: Install Live Server

Install the Live Server extension in Visual Studio Code.

### Step 3: Launch the application

Right-click index.html and select:

    Open with Live Server

Alternatively, open index.html directly in a web browser for frontend preview.

### Step 4: Access the modules

Use the sidebar to navigate between:

- Dashboard
- Customers
- Vehicles
- Rentals
- Returns
- Payments
- Maintenance
- Reports

Backend and database startup instructions depend on the final database implementation.

---

## Latest Updates

### Version 2.0 - Premium Interface Redesign

- Introduced an old-money luxury automotive theme.
- Replaced the original dashboard design.
- Added a cinematic looping car rotation video.
- Expanded the featured vehicle collection to eight automobiles.
- Added vehicle categories and specifications.
- Added daily rental pricing.
- Added vehicle-specific rental navigation links.
- Redesigned the dashboard introduction.
- Introduced Playfair Display and DM Sans typography.
- Updated the sidebar and navigation appearance.
- Redesigned business statistics cards.
- Improved the recent rentals section.
- Refined the fleet availability visualization.
- Added responsive vehicle grid layouts.
- Introduced premium hover effects.
- Separated dashboard styling from shared management styling.
- Restored the original management layout stylesheet.
- Added a dedicated management premium stylesheet.
- Increased font sizes across management pages.
- Improved table readability.
- Redesigned form inputs and controls.
- Styled Edit and Delete action buttons.
- Introduced refined status badge colours.
- Improved modal and dialog styling.
- Preserved existing JavaScript dashboard element IDs.
- Created backups before stylesheet modifications.

---

## Current Limitations

- Featured dashboard vehicles currently use static demonstration data.
- Featured rental prices are illustrative.
- External vehicle images require internet connectivity.
- Google Fonts and Lucide Icons require internet connectivity unless hosted locally.
- Vehicle image accuracy should be verified against the displayed model.
- Automatic vehicle selection from dashboard rental links requires verification and integration with the rental form.
- Database-specific functionality must be verified against the actual backend and database implementation.
- Responsive behaviour requires testing across different screen sizes.

---

## Future Enhancements

- Dynamic vehicle collection retrieved from the database.
- Dedicated vehicle detail pages.
- Interactive 360-degree vehicle viewers.
- Automatic vehicle selection during rental booking.
- Real-time fleet availability.
- Advanced search and filtering.
- Date-based vehicle availability validation.
- Automated rental amount calculation.
- Late return charge calculation.
- User authentication and role-based access control.
- Downloadable rental invoices.
- Advanced revenue reports.
- Database-driven analytics.
- Local hosting of vehicle images and fonts.

---

## Academic Purpose

VeloRent is developed as an academic DBMS mini-project to demonstrate the practical application of database management concepts through a vehicle rental management system.

The project focuses on structured data management, rental operations, database relationships, CRUD functionality and modern frontend development.

---

## Conclusion

VeloRent combines vehicle rental management with a refined automotive-inspired interface, providing a centralized platform for managing rental operations and demonstrating practical database management concepts.

---

**VELORENT | EST. 2026**

*The art of driving. The science of management.*
