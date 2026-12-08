# BØX – Personal Finance Management App

BØX is a full-stack mobile application independently developed as part of my Computer Science bachelor's thesis.

The application enables users to organize financial accounts, record transactions, and categorize their income and expenses.

## Application Demo

### Dashboard

<p align="center">
  <img src="docs/screenshots/dashboard.JPG" width="230" alt="Financial dashboard" />
</p>

Financial overview with category visualizations and time-period selection.

### Account Management

<p align="center">
  <img src="docs/screenshots/accounts_empty.JPG" width="200" alt="Empty accounts" />
  <img src="docs/screenshots/create_account.JPG" width="200" alt="Create account" />
  <img src="docs/screenshots/account_overview.JPG" width="200" alt="Account overview" />
</p>

Create financial accounts and view account balances in NOK.

### Transaction Management

<p align="center">
  <img src="docs/screenshots/transactions.JPG" width="230" alt="Transaction management" />
  <img src="docs/screenshots/subcategories.JPG" width="230" alt="Subcategory selection" />
</p>

Register, categorize, update, and delete financial transactions.

## Key Features

- User registration and login
- JWT-based authentication
- Financial account management
- Transaction management (CRUD)
- Categories and subcategories
- Financial dashboard and visualizations
- Budget and asset overview prototypes
- REST API integration
- Persistent database storage

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React Native, TypeScript |
| Backend | Node.js, Express, TypeScript |
| Database | MySQL, TypeORM |
| Authentication | JWT, bcrypt |
| API Communication | REST APIs, Axios |
| Navigation | React Navigation |
| Testing | Jest |
| Development Tools | Android Studio, Git, GitHub |

## System Architecture

```text
React Native Mobile Application
              |
           REST API
              |
     Node.js / Express Backend
              |
           TypeORM
              |
        MySQL Database
```

The backend follows a modular architecture with routes, controllers, services, entities, and middleware.

## Repository Structure

```text
BoxApp/
├── src/
│   ├── screens/
│   ├── components/
│   ├── navigation/
│   └── context/
├── backend/
│   └── src/
│       ├── routes/
│       ├── controllers/
│       ├── services/
│       ├── entities/
│       └── middelwares/
├── android/
├── ios/
├── docs/
│   └── screenshots/
└── README.md
```

## Project Background

BØX was independently designed and developed as part of my Computer Science bachelor's thesis.

The project demonstrates my ability to develop a full-stack mobile application, covering user interface development, backend architecture, REST API design, authentication, and relational database integration.

## Project Status

Academic application prototype. Some dashboard, budget, and asset visualizations use demonstration data. Additional environment configuration is required to run the application locally.
