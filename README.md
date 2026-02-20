# Emi-webpage – MERN Full Stack Application

## 1. Setup and Run Instructions

### Clone the Repository

git clone <your-repository-url>  
cd emi-webpage  

### Backend Setup

cd server  
npm install  

Create a `.env` file inside the `server` folder with:

PORT=5000  
MONGO_URI=your_mongodb_connection_string  

Start the backend server:

npm run start  

Backend runs on:  
http://localhost:5000  

### Frontend Setup

cd ../client  
npm install  
npm run dev  

Frontend runs on:  
http://localhost:5173  

### Render Deployment

Build Command:

cd client && npm install && npm run build && cd ../server && npm install  

Start Command:

npm run start  

## 2. API Endpoints and Example Responses

### GET /api/products

Returns all available products.

Example Response:

[
  {
    "_id": "65abc123",
    "name": "iPhone 17 Pro",
    "slug": "iphone-17-pro",
    "mrp": 134900,
    "variants": [...],
    "emiPlans": [...]
  }
]

### GET /api/products/:slug

Returns a single product based on its slug.

Example:

GET /api/products/iphone-17-pro  

Example Response:

{
  "_id": "65abc123",
  "name": "iPhone 17 Pro",
  "slug": "iphone-17-pro",
  "mrp": 134900,
  "variants": [
    {
      "color": "#000000",
      "storage": "256GB",
      "price": 127400,
      "image": "/images/iphone-black.jpg"
    }
  ],
  "emiPlans": [
    {
      "tenure": 6,
      "monthlyAmount": 22483,
      "interestRate": 0,
      "cashback": 7500
    }
  ]
}

## 3. Tech Stack Used

Frontend:
- React (Vite)
- Tailwind CSS

Backend:
- Node.js
- Express.js

Database:
- MongoDB

## 4. Schema Used

Product Schema (Mongoose):

const mongoose = require("mongoose");

const emiSchema = new mongoose.Schema({
  tenure: Number,
  monthlyAmount: Number,
  interestRate: Number,
  cashback: Number,
});

const variantSchema = new mongoose.Schema({
  color: String, 
  storage: String,
  price: Number,
  image: String,
});

const productSchema = new mongoose.Schema({
  name: String,
  slug: String, 
  mrp: Number,
  variants: [variantSchema],
  emiPlans: [emiSchema]
});
