# React E-Commerce Frontend

A modern e-commerce frontend built with React, Vite, React Router, and Axios. The application provides a complete online shopping experience including product browsing, cart management, checkout, order tracking, and order history.

## Features

* Product catalog with dynamic product loading
* Shopping cart functionality
* Checkout workflow
* Delivery option selection
* Payment summary calculation
* Order history page
* Order tracking page
* Responsive user interface
* REST API integration using Axios
* Client-side routing with React Router

## Tech Stack

### Frontend

* React 19
* Vite
* React Router
* Axios
* CSS

### Testing

* Vitest
* React Testing Library
* Jest DOM

## Project Structure

```
src/
│
├── components/
│   ├── Header
│   ├── Product Components
│   └── Shared UI Components
│
├── pages/
│   ├── home/
│   ├── Checkout/
│   ├── orders/
│   └── tracking/
│
├── App.jsx
├── main.jsx
└── styles
```

## Application Flow

### Home Page

* Fetches products from the backend API
* Displays products in a grid layout
* Allows users to add items to their cart

### Checkout Page

* Displays cart contents
* Shows available delivery options
* Calculates payment summary
* Reviews order before purchase

### Orders Page

* Displays previously placed orders

### Tracking Page

* Allows users to track order status

## API Endpoints Used

```
GET /api/products

GET /api/cart-items?expand=product

GET /api/delivery-options?expand=estimatedDeliveryTime

GET /api/payment-summary
```

## Installation

### Clone Repository

```
git clone https://github.com/HiteshTomar2004/React-ecommerce-frontend.git
```

### Navigate to Project

```
cd React-ecommerce-frontend/ecommerce-project
```

### Install Dependencies

```
npm install
```

### Start Development Server

```
npm run dev
```

Application will run at:

```
http://localhost:5173
```

## Build for Production

```
npm run build
```

## Preview Production Build

```
npm run preview
```

## Testing

Run tests using:

```
npm run test
```

## Key Concepts Demonstrated

* React Hooks (useState, useEffect)
* Component-Based Architecture
* State Management
* REST API Consumption
* Dynamic Data Fetching
* Client-Side Routing
* Responsive Design
* Modular Project Structure

## Future Enhancements

* User Authentication
* Wishlist Functionality
* Product Search & Filters
* Product Reviews & Ratings
* Stripe/Razorpay Integration
* Redux/Zustand State Management
* Admin Dashboard
* Inventory Management

## Author

**Hitesh Tomar**

GitHub: https://github.com/HiteshTomar2004

---

This project was developed to strengthen frontend development skills and gain hands-on experience with modern React application architecture, API integration, and e-commerce workflows.
