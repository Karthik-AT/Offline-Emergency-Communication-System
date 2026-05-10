# 🚨 Offline-First Emergency Communication System

An advanced emergency communication and monitoring system built using Spring Boot, MySQL, HTML, CSS, JavaScript, and Leaflet Maps.

This project allows users to send emergency alerts with:
- 📍 Live location tracking
- 📷 Image upload support
- 🌐 Offline-first functionality
- 🗺️ Real-time map monitoring
- 📊 Admin analytics dashboard

---

# ✨ Features

## 🚨 Emergency Alert System
- Send emergency messages instantly
- Automatically captures GPS location
- Upload emergency images
- Real-time alert updates

---

## 🌐 Offline-First Support
- Alerts are stored locally when internet is unavailable
- Automatically syncs alerts when internet reconnects
- Uses browser localStorage

---

## 🗺️ Interactive Map Integration
- Live emergency markers using Leaflet Maps
- Fullscreen map support
- Real-time location tracking

---

## 📷 Image Management
- Upload emergency images
- Preview images in dashboard
- Download uploaded images
- Fullscreen image modal

---

## 📊 Admin Dashboard
- Total alerts analytics
- Pending alerts count
- Resolved alerts count
- Mark alerts as resolved
- Delete alerts
- Auto-refresh dashboard

---

## 🌙 Modern UI
- Dark mode support
- Responsive design
- Compact professional dashboard
- Mobile-friendly layout

---

# 🛠️ Technologies Used

## Frontend
- HTML
- CSS
- JavaScript
- Leaflet.js

## Backend
- Java
- Spring Boot
- REST API

## Database
- MySQL

---

# 📂 Project Structure

```bash
project-folder/
│
├── backend/
│   ├── controller/
│   ├── model/
│   ├── repository/
│   ├── service/
│   └── application.properties
│
├── frontend/
│   ├── index.html
│   ├── admin.html
│   ├── app.js
│   ├── admin.js
│   └── style.css
│
└── README.md
```

---

# ⚙️ Setup Instructions

## 1️⃣ Clone Repository

```bash
git clone <your-github-link>
```

---

## 2️⃣ Setup MySQL Database

Create database:

```sql
CREATE DATABASE emergency_system;
```

Update `application.properties` with your MySQL username and password.

---

## 3️⃣ Run Backend

Open backend folder and run:

```bash
mvn spring-boot:run
```

Backend runs on:

```bash
http://localhost:8080
```

---

## 4️⃣ Run Frontend

Open:

```bash
index.html
```

for user emergency page.

Open:

```bash
admin.html
```

for admin dashboard.

---

# 📸 Screenshots

## User Emergency Page
- Send emergency alerts
- Upload images
- Offline alert support

## Admin Dashboard
- Live map tracking
- Analytics dashboard
- Image preview modal
- Alert management system

---

# 🔥 Key Highlights

✅ Offline-first architecture  
✅ Real-time GPS tracking  
✅ Image upload and preview  
✅ Interactive maps  
✅ Fullscreen map support  
✅ Admin monitoring system  
✅ Auto-sync functionality  
✅ Modern responsive UI  

---

# 🚀 Future Enhancements

- 🔔 Push notifications
- 📧 Email alerts
- 📱 SMS integration
- 🚑 Ambulance tracking
- 🔐 Authentication system
- ☁️ Cloud deployment

---

# 👨‍💻 Author

Karthik AT

---

# ⭐ If you like this project

Give this repository a star ⭐ on GitHub.