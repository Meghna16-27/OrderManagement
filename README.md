# 🛒 Order Management System  
Full-Stack Application | Node.js + React.js + AWS  

![Node.js](https://img.shields.io/badge/Backend-Node.js-green?logo=node.js)
![React.js](https://img.shields.io/badge/Frontend-React.js-61DAFB?logo=react)
![AWS](https://img.shields.io/badge/AWS-Cloud-orange?logo=amazonaws)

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


GitHub installation

Open VS-Code
Open your project
Now minimize the vs-code and go to the link
https://git-scm.com/downloads
Select windows 64 bit
Download will automatically start
Install it
Now maximize vs-code, don't run the project
go to new terminal
git --version
See, what is your git version.
After seeing the version, go to https://github.com/new
Create new repository, give name.
Click create repository.
Named the repository.
Go to vs-code
Create a file named .gitignore
paste the following lines into the file
node_modules/
.env
.DS_Store
.vscode/
Now create README.md, and paste the following
# Event Management MERN App

This is a full-stack event management app built using React (frontend), Node.js + Express (backend), and MongoDB (database).

Now go to terminal and type
git init
enter
git add .
git commit -m "Added all project files"
git push -u origin main 
enter
git commit -m "Initial commit with .gitignore and README"
enter
git remote add origin https://github.com/yourusername/your-repo-name.git
enter
git branch -M main
git push -u origin main
enter
Git#@Amar225
