# 🛒 Order Management System  
Full-Stack Application | Node.js + React.js + AWS  

![Node.js](https://img.shields.io/badge/Backend-Node.js-green?logo=node.js)
![React.js](https://img.shields.io/badge/Frontend-React.js-61DAFB?logo=react)
![AWS](https://img.shields.io/badge/AWS-Cloud-orange?logo=amazonaws)
![License](https://img.shields.io/badge/License-MIT-blue)

A full-stack application to manage customer orders with AWS integration.  
The backend uses **Node.js + Express** with **DynamoDB**, **S3**, and **SNS**.  
The frontend uses **React.js** for a clean, responsive interface.  

---

## 📚 Table of Contents
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Backend](#-backend)
  - [Entities](#entities)
  - [API Endpoints](#api-endpoints)
  - [AWS Services](#aws-services)
  - [Backend Setup](#backend-setup)
- [Frontend](#-frontend)
  - [Pages](#pages)
  - [UI Features](#ui-features)
  - [Frontend Setup](#frontend-setup)
- [Run the Project](#-run-the-project)
- [Environment Variables](#-environment-variables)
- [License](#-license)

---

## ✨ Features
- Create, view, and list customer orders  
- Upload and store PDF invoices in AWS S3  
- Store order data in AWS DynamoDB  
- Send SNS notifications upon order creation  
- Responsive UI with toast notifications  
- Optional Swagger UI and JWT authentication  

---

## 🛠 Tech Stack
**Backend**: Node.js, Express, AWS SDK, DynamoDB, S3, SNS, UUID  
**Frontend**: React.js, Axios, React Router, Bootstrap/Tailwind/Material UI  
**AWS**: DynamoDB, S3, SNS  

---

## 📦 Backend

### Entities
**Order**
- `orderId` (UUID)  
- `customerName` (String)  
- `orderAmount` (Double)  
- `orderDate` (ISO Timestamp)  
- `invoiceFileUrl` (String, S3 URL)  

---

### API Endpoints

| Method | Endpoint         | Description                               |
|--------|------------------|-------------------------------------------|
| POST   | `/orders`        | Create new order (DynamoDB + S3 + SNS)    |
| GET    | `/orders/:id`    | Fetch order by ID                         |
| GET    | `/orders`        | List all orders                           |

---

### AWS Services
- **DynamoDB** → Save order data  
- **S3** → Store PDF invoices  
- **SNS** → Publish order creation notifications  

---

### Backend Setup
```bash
cd backend
npm install
npm start
