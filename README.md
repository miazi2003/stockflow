# StockFlow – Smart Inventory & Order Management System

StockFlow is a lightweight inventory and order management system designed for a fictional e-commerce business. It helps administrators manage products, monitor stock levels, process customer orders, track inventory movements, and monitor basic business analytics through a responsive dashboard.

The application is built using HTML5, CSS3, and Vanilla JavaScript (ES6+), with LocalStorage for client-side data persistence.

## Live Demo

- **Live Application:** [Add your deployment URL]
- **GitHub Repository:** [Add your GitHub repository URL]

## Features

### 1. Dashboard
- View total products and total orders.
- Monitor total revenue from completed orders.
- Identify low-stock products.
- View recent orders.
- Monitor top-selling products.
- Dynamically calculated dashboard statistics.

### 2. Product Management
- Add, edit, and delete products.
- Search products by name or SKU.
- Filter products by category.
- Sort products by price and stock quantity.
- Validate product information.
- Prevent duplicate SKUs.
- Manage product prices, stock quantities, and low-stock thresholds.

### 3. Inventory Management
- View current stock levels.
- Increase or decrease product stock.
- Configure low-stock thresholds.
- Identify low-stock and out-of-stock products.
- Maintain stock adjustment history.
- Prevent negative stock quantities.

### 4. Order Management
- Create customer orders with multiple products.
- View order details.
- Search and filter orders.
- Update order statuses.
- Automatically deduct stock when an order is created.
- Prevent orders when sufficient stock is unavailable.
- Restore stock when an order is cancelled.
- Prevent duplicate stock restoration.
- Preserve product information and prices in order records.

### 5. Activity Log
- Track product creation and updates.
- Track inventory adjustments.
- Track order creation and status changes.
- Track order cancellations.
- View activity descriptions and timestamps.
- Search, filter, and paginate activity records.

### 6. Additional Features
- Smart low-stock and out-of-stock alerts.
- CSV product import.
- CSV report export:
  - Sales Report
  - Inventory Report
  - Orders Report
  - Stock Movement Report
  - Activity Report
- Dark mode with theme persistence.
- Pagination for large data lists.
- Responsive layout for desktop, tablet, and mobile devices.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layouts |
| Vanilla JavaScript (ES6+) | Application logic and functionality |
| LocalStorage | Client-side data persistence |
| Git | Version control |
| GitHub | Source code hosting |

No frontend framework or external database is required. The application's core functionality is implemented using Vanilla JavaScript.

## Project Structure

```text
Stockflow/
│
├── index.html
├── README.md
├── AI_USAGE.md
├── .gitignore
│
└── assets/
    ├── css/
    │   └── styles.css
    │
    └── js/
        ├── app.js
        ├── storage.js
        ├── products.js
        ├── inventory.js
        ├── orders.js
        ├── dashboard.js
        ├── activity.js
        ├── movement-history.js
        ├── pagination.js
        ├── search-filter.js
        ├── alerts.js
        ├── csv-export.js
        ├── csv-import.js
        └── theme.js
```

## Getting Started

### Prerequisites

- A modern web browser.
- Git (optional, for cloning the repository).
- Visual Studio Code (recommended).

### Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd Stockflow
```

### Running the Application

**Option 1: Open directly**

Open `index.html` in your preferred web browser.

**Option 2: Using Visual Studio Code**

1. Open the project folder in Visual Studio Code.
2. Install the Live Server extension if it is not already installed.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

The application will open in your default browser.

## Data Persistence

StockFlow uses the browser's LocalStorage API to store application data.

The main application data is stored under the following key:

```text
stockflow_db
```

The stored data includes:

- Products
- Orders
- Stock movements
- Activity records

The selected theme is persisted separately.

Data remains available after refreshing the browser in the same browser profile and origin. Clearing browser site data or LocalStorage will remove the locally stored application data.

**Note:** This project uses client-side storage and is intended as a demonstration application. It does not use a backend server or shared database.

## Screenshots

Add screenshots of the application here.

### Dashboard
![StockFlow Dashboard]([screenshots/dashboard.png](https://drive.google.com/file/d/1bo_j6SSJdkIwAlr3SFkOcs4PpzAJukX0/view?usp=drive_link))

### Product Management
![Product Management](screenshots/products.png)

### Inventory Management
![Inventory Management](screenshots/inventory.png)

### Order Management
![Order Management](screenshots/orders.png)

### Activity Log
![Activity Log](screenshots/activity-log.png)

### Responsive Interface
![StockFlow Mobile View](screenshots/mobile-view.png)

## AI Usage

AI assistants were used during development to support implementation, debugging, code review, and documentation.

Details about AI-generated code, prompts, modifications, testing, and incorrect suggestions are documented in [AI_USAGE.md](AI_USAGE.md).

## Limitations

- Data is stored locally in the browser.
- Application data is not synchronized between different devices or browsers.
- Clearing browser storage removes locally saved data.
- The project does not include a backend API or external database.

## Future Improvements

- Backend API integration.
- Database-backed data persistence.
- Authentication and role-based access control.
- Multi-user inventory management.
- Cloud-based data synchronization.

## License

This project was developed as a technical assessment project for demonstration and educational purposes.
