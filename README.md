# 🛍️ The Souled Store Clone (React + Bootstrap + CSS)

A modern **E-commerce website** built using **React.js, Bootstrap, and CSS**.  
This project is a front-end implementation of an online shopping platform inspired by **The Souled Store**, featuring product categories, search, cart, wishlist, checkout, authentication, and static pages like About Us, Contact, and FAQ.

---

## 🚀 Features

- **Authentication**
  - User Registration & Login
  - Local Storage-based session management
  - Logout functionality

- **Navbar & Routing**
  - Responsive **Navbar** with social media icons
  - Active menu highlighting for the current page
  - Search functionality with query-based results

- **Products**
  - Category-wise product listing
  - Product details page with dynamic routing
  - Wishlist and Add to Cart functionality
  - Buy Now & Cart Remove buttons

- **Cart & Checkout**
  - Add/Remove items from cart
  - Discount calculation
  - Total price display
  - Address management with `AddAddress`
  - Checkout page with order summary

- **Static Pages**
  - About Us
  - Contact Us (form with input fields)
  - FAQ Page
  - Home Page (with top swiper / banners)

- **UI & UX**
  - Fully responsive using **Bootstrap 5**
  - Custom CSS for styling
  - Mobile-friendly navigation
  - Swiper integration for home page sliders

---

## 🛠️ Technologies Used

- **React.js** (Frontend framework)
- **React Router DOM** (Navigation & Routing)
- **Bootstrap 5** (UI components & responsiveness)
- **CSS3** (Custom styling)
- **FontAwesome Icons**

---

## 📂 Folder Structure

the-souled-store-clone/
│
├── public/
│ ├── db/ # JSON data for products
│ └── index.html
│
├── src/
│ ├── auth/ # Authentication components
│ │ ├── Login.jsx
│ │ ├── Register.jsx
│ │ ├── AddAddress.jsx
│ │ ├── AddToCartButton.jsx
│ │ ├── BuyNowButton.jsx
│ │ └── CartRemove.jsx
│ │
│ ├── components/ # Shared UI components
│ │ ├── Checkout.jsx
│ │ ├── Footer.jsx
│ │ ├── HomeTopSwiper.jsx
│ │ ├── Navbar.jsx
│ │ └── WishlistButton.jsx
│ │
│ ├── pages/ # Application Pages
│ │ ├── AboutUs.jsx
│ │ ├── CartPage.jsx
│ │ ├── ContactUs.jsx
│ │ ├── Faq.jsx
│ │ ├── Home.jsx
│ │ ├── ProductList.jsx
│ │ ├── ProductDetails.jsx
│ │ └── WishlistPage.jsx
│ │
│ ├── styles/ # Custom CSS files
│ ├── App.js # Main app with routes
│ └── index.js
│
└── package.json