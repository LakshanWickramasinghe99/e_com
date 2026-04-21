# E-Commerce Platform - Backend

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and fill in values
3. Create `uploads/` folder: `mkdir uploads`
4. `npm run dev`

## API Endpoints

### Auth
POST /api/auth/register | POST /api/auth/login | GET /api/auth/me

### Products
GET /api/products | GET /api/products/:id | POST /api/products (admin) | PUT /api/products/:id (admin) | DELETE /api/products/:id (admin) | POST /api/products/:id/reviews

### Categories
GET /api/categories | POST /api/categories (admin) | PUT /api/categories/:id (admin) | DELETE /api/categories/:id (admin)

### Cart
GET /api/cart | POST /api/cart | PUT /api/cart/:productId | DELETE /api/cart/:productId | DELETE /api/cart/clear

### Orders
POST /api/orders | GET /api/orders/my | GET /api/orders/:id | GET /api/orders (admin) | PUT /api/orders/:id/status (admin)

### Users
GET /api/users/profile | PUT /api/users/profile | GET /api/users (admin)
