# OceanFresh – Fish E-Commerce Platform

## Project Overview
OceanFresh is a fish e-commerce platform developed using the MERN stack. It allows customers to browse seafood products and provides an admin interface to manage product information.

## Technologies Used
- MongoDB – Database
- Express.js – Backend framework
- React.js – Frontend framework
- Node.js – Runtime environment
- CSS – Styling

## Features

### Customer Interface
- Responsive homepage
- Navigation menu
- Seafood categories
- Featured products
- Category-based product filtering
- Products loaded dynamically from MongoDB

### Admin Interface
- View all products
- Add new products
- Edit existing products
- Delete products with confirmation
- Product validation
- Stock and price management

### Backend
- REST API using Express.js
- MongoDB database integration
- Mongoose schema validation
- CRUD operations
- Invalid product ID handling
- Error handling

## Project Structure

```text
fish-ecommerce/
├── backend/
│   ├── models/
│   │   └── Product.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## How to Run the Project

### 1. Clone the repository
```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Start the Backend
```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
node server.js
```

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/products | Add product |
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get product by ID |
| PUT | /api/products/:id | Update product |
| DELETE | /api/products/:id | Delete product |

## Database Product Fields
- Name
- Description
- Category
- Price
- Image URL
- Stock quantity

## Author
OceanFresh Fish E-Commerce Project