# Clothing Store Web Application (NoSQL Endterm)

Advanced Databases (NoSQL) — Endterm Project  
Student: Nurbek Shagarbek (SE-2423)  
University: Astana IT University

## Project Overview
This is a full-stack web application developed for the Advanced Databases (NoSQL) course.  
The system simulates an online clothing store where users can browse products, place orders, and view analytical statistics. :contentReference[oaicite:1]{index=1}

### Technologies
- Backend: Node.js + Express :contentReference[oaicite:2]{index=2}  
- Database: MongoDB Atlas (Mongoose) :contentReference[oaicite:3]{index=3}  
- Frontend: HTML, CSS, JavaScript (fetch API) :contentReference[oaicite:4]{index=4}  
- Authentication: JWT :contentReference[oaicite:5]{index=5}
### ProjectStructure  
``clothing-store-nosql/
│
├── public/ # Frontend pages
│ ├── login.html
│ ├── products.html
│ ├── orders.html
│ ├── analytics.html
│ ├── style.css
│ └── app.js
│
├── src/
│ ├── models/
│ │ ├── User.js
│ │ ├── Product.js
│ │ ├── Category.js
│ │ └── Order.js
│ │
│ ├── routes/
│ │ ├── auth.routes.js
│ │ ├── products.routes.js
│ │ ├── orders.routes.js
│ │ ├── categories.routes.js
│ │ └── analytics.routes.js
│ │
│ └── middlewares/
│ └── auth.js
│
├── server.js
├── package.json
├── .gitignore
└── README.md`` 

## System Architecture
3-tier architecture:  
Frontend → Express REST API → MongoDB Atlas :contentReference[oaicite:6]{index=6}

- Frontend sends HTTP requests using fetch()
- Backend processes business logic
- MongoDB stores and retrieves data :contentReference[oaicite:7]{index=7}

## Database Design
The database contains 4 main collections: :contentReference[oaicite:8]{index=8}

### Users
Stores authentication and roles  
Fields: `name`, `email`, `passwordHash`, `role` :contentReference[oaicite:9]{index=9}

### Categories
Product categories :contentReference[oaicite:10]{index=10}

### Products
Clothing items  
Fields: `name`, `brand`, `price`, `stock`, `categoryId` (reference) :contentReference[oaicite:11]{index=11}

### Orders
Customer purchases  
Fields: `userId` (reference), `items` (embedded array), `total`, `status` :contentReference[oaicite:12]{index=12}

Data modeling:
- Referenced documents (users, products, categories)
- Embedded order items
- Indexes for optimization :contentReference[oaicite:13]{index=13}

## REST API Documentation
Total endpoints: **11** (requirement ≥ 8). All endpoints return JSON. :contentReference[oaicite:14]{index=14}

### Authentication
| Method | Endpoint | Description |
|------:|----------|-------------|
| POST | `/auth/register` | Register user |
| POST | `/auth/login` | Login user (returns JWT) |

### Products
| Method | Endpoint | Description |
|------:|----------|-------------|
| GET | `/products` | List products |
| POST | `/products` | Create product |
| PATCH | `/products/:id` | Update product |
| DELETE | `/products/:id` | Delete product |

### Orders
| Method | Endpoint | Description |
|------:|----------|-------------|
| POST | `/orders` | Create order |
| GET | `/orders/my` | Get my orders |
| GET | `/orders` | Get all orders (admin) |

### Analytics
| Method | Endpoint | Description |
|------:|----------|-------------|
| GET | `/analytics/top-products` | Top products statistics |
| GET | `/analytics/revenue-by-category` | Revenue by category |

## MongoDB Features Used
This project demonstrates advanced MongoDB capabilities: :contentReference[oaicite:15]{index=15}

### CRUD
- insert, find, update, delete :contentReference[oaicite:16]{index=16}

### Advanced update/delete operators
- `$set`, `$inc`, `$push`, `$pull` :contentReference[oaicite:17]{index=17}

### Aggregation Framework
- `$match`, `$unwind`, `$group`, `$lookup`, `$sum`, `$sort` :contentReference[oaicite:18]{index=18}  
Used for:
- top products statistics
- revenue by category :contentReference[oaicite:19]{index=19}

### Indexing and Optimization
Compound indexes are used for faster queries and filtering. :contentReference[oaicite:20]{index=20}

## Authentication & Authorization
JWT tokens are used for security. :contentReference[oaicite:21]{index=21}  
- Users must login to access protected routes
- Token stored in browser
- Only admins can manage products and analytics
- Unauthorized requests return 401/403 :contentReference[oaicite:22]{index=22}

## Frontend Pages
The frontend provides basic interaction with backend APIs. Minimum pages requirement satisfied. :contentReference[oaicite:23]{index=23}  
Pages:
- `login.html`
- `products.html`
- `orders.html`
- `analytics.html` :contentReference[oaicite:24]{index=24}

## Business Logic
Implemented logic: :contentReference[oaicite:25]{index=25}
1. Automatic stock decrease after order
2. Order total price calculation
3. Role-based permissions
4. Aggregation statistics :contentReference[oaicite:26]{index=26}

## How to Run Locally

### 1) Install dependencies
``npm install``

###2) Create .env in project root

Example:

``PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key``

3) Start dev server
``npm run dev``


Open in browser:

``http://localhost:3000/ (login page)``

Testing Checklist (for defense)

Register / Login (JWT)

Products: Create, List, Update, Delete

Orders: Create order, View my orders, Admin view all orders

Analytics: Top products, Revenue by category

Show MongoDB collections and aggregation results in MongoDB Compass

Conclusion

This project demonstrates advanced NoSQL database design, REST API implementation, authentication, aggregation pipelines, and frontend integration.
All course requirements were satisfied
