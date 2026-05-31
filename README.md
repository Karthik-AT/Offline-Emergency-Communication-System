<div align="center">

# 🚨 Offline-First Emergency Communication System

### *Real-Time Emergency Alerts • Live GPS Tracking • Offline-First Architecture*

<br>

![Java](https://img.shields.io/badge/Java-17-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.4.0-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet.js-Maps-199900?style=for-the-badge&logo=leaflet&logoColor=white)

<br>

> **A production-grade emergency communication and monitoring system that works even when your internet doesn't.**
>
> Users can send emergency alerts with live GPS location and image uploads. Admins monitor incoming emergencies in real-time on an interactive map dashboard. All alerts are cached locally when offline and automatically synced when the connection is restored.

<br>

</div>

---

## 📑 Table of Contents

- [🌟 Features Overview](#-features-overview)
- [🏗️ System Architecture](#️-system-architecture)
- [🔧 Prerequisites (What You Need)](#-prerequisites-what-you-need)
- [⚙️ Installation & Setup](#️-installation--setup)
- [🚀 Running the Application](#-running-the-application)
- [📂 Complete Project Structure](#-complete-project-structure)
- [🧠 Deep Technical Walkthrough](#-deep-technical-walkthrough)
- [🔐 Authentication & Security](#-authentication--security)
- [🌐 Offline-First: How It Works](#-offline-first-how-it-works)
- [🗺️ Real-Time Map Integration](#️-real-time-map-integration)
- [🎨 Theming & UI System](#-theming--ui-system)
- [🔌 REST API Reference](#-rest-api-reference)
- [🚀 Future Enhancements](#-future-enhancements)
- [👨‍💻 Author](#-author)

---

## 🌟 Features Overview

| Feature | Description |
|---|---|
| 🚨 **Emergency Alerts** | Users send emergency messages instantly with one click |
| 📍 **Live GPS Tracking** | Automatically captures the user's real-time latitude & longitude using the browser Geolocation API |
| 📷 **Image Upload** | Attach emergency photos — images are converted to Base64 and stored in the database |
| 🌐 **Offline-First** | Alerts are saved locally when there is no internet and auto-synced when connection returns |
| 🗺️ **Interactive Map** | Admins see all emergencies plotted on a live Leaflet.js map with popup details |
| 📊 **Analytics Dashboard** | Real-time stats — Total Alerts, Pending, and Resolved counts |
| 🔐 **Role-Based Login** | Separate User and Admin dashboards with MySQL-backed authentication |
| 📝 **Registration System** | Users register freely; Admins need a secret registration code (`adminOnly`) |
| ⚙️ **Profile & Settings** | Edit username, toggle Dark Mode, manage notification preferences |
| 🌙 **Dark/Light Theme** | Full dark mode support across all pages with persistent preference |
| 📱 **Responsive Design** | Works on desktop, tablet, and mobile screens |
| ⛶ **Fullscreen Map** | Expand the admin map to fullscreen for better monitoring |
| 🔄 **Auto-Refresh** | Admin dashboard refreshes alert data every 5 seconds automatically |
| 🖼️ **Image Modal** | Click any emergency image to view it fullscreen with download option |

---

## 🏗️ System Architecture

The system follows a **3-tier architecture** — a browser-based frontend, a Spring Boot REST API backend, and a MySQL relational database.

```
┌─────────────────────────────────────────────────────────────────────┐
│                        CLIENT BROWSER                               │
│                                                                     │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐           │
│  │  Login   │  │ Register │  │Emergency │  │  Admin   │           │
│  │  Page    │  │  Page    │  │  Page    │  │Dashboard │           │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘           │
│       │              │              │              │                 │
│       └──────────────┴──────┬───────┴──────────────┘                │
│                             │                                       │
│                    ┌────────┴────────┐                              │
│                    │  localStorage   │  ← Offline Cache +           │
│                    │                 │    Session Storage +          │
│                    │                 │    Theme Preferences          │
│                    └────────┬────────┘                              │
└─────────────────────────────┼──────────────────────────────────────┘
                              │
                    fetch() REST API calls
                      (JSON over HTTP)
                              │
┌─────────────────────────────┼──────────────────────────────────────┐
│              SPRING BOOT SERVER (Port 8080)                        │
│                             │                                       │
│  ┌──────────────────────────┴──────────────────────────┐           │
│  │              REST Controllers                        │           │
│  │  ┌─────────────────┐  ┌──────────────────┐          │           │
│  │  │ AlertController  │  │  UserController  │          │           │
│  │  │  POST /alerts    │  │ POST /users/login│          │           │
│  │  │  GET  /alerts    │  │ POST /users/reg  │          │           │
│  │  │  PUT  /alerts/id │  │ PUT /users/prof  │          │           │
│  │  │  DEL  /alerts/id │  │                  │          │           │
│  │  └────────┬─────────┘  └────────┬─────────┘          │           │
│  └───────────┼─────────────────────┼────────────────────┘           │
│              │     Service Layer   │                                │
│              │  ┌──────────────┐   │                                │
│              └──┤ AlertService ├───┘                                │
│                 └──────┬───────┘                                    │
│                        │  JPA / Hibernate ORM                      │
│              ┌─────────┴──────────┐                                │
│              │   JPA Repositories  │                                │
│              │  AlertRepository    │                                │
│              │  UserRepository     │                                │
│              └─────────┬───────────┘                                │
└────────────────────────┼───────────────────────────────────────────┘
                         │
                   JDBC Connection
                         │
┌────────────────────────┼───────────────────────────────────────────┐
│               MySQL DATABASE (emergency_db)                        │
│                        │                                           │
│    ┌───────────────────┴───────────────────┐                      │
│    │                                       │                      │
│    │  ┌─────────────┐  ┌──────────────┐   │                      │
│    │  │ alert table  │  │ users table  │   │                      │
│    │  │─────────────│  │──────────────│   │                      │
│    │  │ id (PK)     │  │ id (PK)      │   │                      │
│    │  │ message     │  │ username (UQ)│   │                      │
│    │  │ latitude    │  │ password     │   │                      │
│    │  │ longitude   │  │ role         │   │                      │
│    │  │ status      │  │              │   │                      │
│    │  │ image (LONG)│  │              │   │                      │
│    │  └─────────────┘  └──────────────┘   │                      │
│    └───────────────────────────────────────┘                      │
└───────────────────────────────────────────────────────────────────┘
```

### How Data Flows Through the System:

1. **User opens `login.html`** → enters credentials → JavaScript sends `POST /users/login` → Spring Boot queries MySQL `users` table → returns role → frontend stores session in `localStorage` → redirects to the correct dashboard.

2. **User submits emergency** → browser captures GPS via `navigator.geolocation` → optional image converted to Base64 via `FileReader` → `POST /alerts` sends JSON to Spring Boot → Hibernate inserts row into `alert` table → success response shown.

3. **Admin views dashboard** → `admin.js` calls `GET /alerts` every 5 seconds → Spring Boot returns all alerts as JSON → JavaScript renders table rows + Leaflet map markers → analytics cards update counts.

---

## 🔧 Prerequisites (What You Need)

Before running this project, make sure you have the following installed on your system:

| Requirement | Version | Purpose | Download Link |
|---|---|---|---|
| **Java JDK** | 17 or higher | Compiles and runs the Spring Boot backend | [Download JDK](https://adoptium.net/) |
| **Apache Maven** | 3.8+ | Builds the Java project and manages dependencies | [Download Maven](https://maven.apache.org/download.cgi) |
| **MySQL Server** | 8.0+ | Stores alerts and user data persistently | [Download MySQL](https://dev.mysql.com/downloads/mysql/) |
| **Web Browser** | Any modern browser | Runs the frontend (Chrome, Edge, Firefox) | — |
| **Git** | Latest | Clones the repository | [Download Git](https://git-scm.com/) |

### Verify Installation

Open a terminal and run these commands to verify:

```bash
java -version          # Should show: openjdk version "17.x.x"
mvn -version           # Should show: Apache Maven 3.x.x
mysql --version        # Should show: mysql Ver 8.x.x
```

---

## ⚙️ Installation & Setup

### Step 1 — Clone the Repository

```bash
git clone https://github.com/Karthik-AT/Offline-Emergency-Communication-System.git
cd Offline-Emergency-Communication-System
```

### Step 2 — Create the MySQL Database

Open your MySQL terminal or MySQL Workbench and run:

```sql
CREATE DATABASE emergency_db;
```

### Step 3 — Configure Database Credentials

Open the file `backend/src/main/resources/application.properties` and update the MySQL username and password to match your local MySQL setup:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/emergency_db
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

> **Note**: `ddl-auto=update` means Hibernate will automatically create or update the database tables (`alert` and `users`) when the server starts. You do NOT need to manually create tables.

### Step 4 — Build & Run the Backend

```bash
cd backend
mvn clean spring-boot:run
```

Wait for the message:
```
Started BackendApplication in X.XX seconds
```
The backend is now running at **`http://localhost:8080`**.

### Step 5 — Open the Frontend

Open the file directly in your browser:

```
frontend/login.html
```

Or right-click → Open with → Microsoft Edge / Chrome.

---

## 🚀 Running the Application

Once the backend is running and the frontend is open:

1. **Register an account** — Click "Sign Up" on the login page
   - For a normal user: just fill username and password
   - For an admin: select "Admin" role and enter the secret code `adminOnly`
2. **Log in** — Enter your credentials
   - Users are redirected to the Emergency Alert page
   - Admins are redirected to the Admin Dashboard
3. **Send an emergency** — Type a message, optionally upload an image, click "Send Emergency"
4. **Monitor from admin** — Watch alerts appear on the map and table in real-time

---

## 📂 Complete Project Structure

```
Offline-Emergency-Communication-System/
│
├── 📁 backend/                          # Spring Boot Backend
│   ├── 📁 src/main/java/com/emergency/backend/
│   │   ├── 📄 BackendApplication.java          # Main entry point — starts the Spring Boot server
│   │   │
│   │   ├── 📁 controller/                      # REST API endpoint handlers
│   │   │   ├── 📄 AlertController.java         # CRUD operations for emergency alerts
│   │   │   └── 📄 UserController.java          # Login, Register, Profile update endpoints
│   │   │
│   │   ├── 📁 model/                           # JPA Entity classes (database table mappings)
│   │   │   ├── 📄 Alert.java                   # Emergency alert entity (id, message, lat, lng, status, image)
│   │   │   └── 📄 User.java                    # User account entity (id, username, password, role)
│   │   │
│   │   ├── 📁 repository/                      # Spring Data JPA interfaces (auto-generated SQL)
│   │   │   ├── 📄 AlertRepository.java         # Extends JpaRepository for Alert CRUD
│   │   │   └── 📄 UserRepository.java          # Extends JpaRepository + custom findByUsername()
│   │   │
│   │   └── 📁 service/                         # Business logic layer
│   │       └── 📄 AlertService.java            # Alert save, delete, update status, get all
│   │
│   ├── 📁 src/main/resources/
│   │   └── 📄 application.properties           # MySQL connection URL, credentials, Hibernate config
│   │
│   └── 📄 pom.xml                              # Maven dependencies (Spring Boot, JPA, MySQL, Lombok)
│
├── 📁 frontend/                         # Static HTML/CSS/JS Frontend
│   ├── 📄 login.html                    # Login page UI
│   ├── 📄 login.js                      # Login logic — calls POST /users/login
│   ├── 📄 register.html                 # Registration page UI with admin code field
│   ├── 📄 register.js                   # Registration logic — calls POST /users/register
│   ├── 📄 index.html                    # User emergency alert submission page
│   ├── 📄 app.js                        # Alert submission, offline caching, auto-sync
│   ├── 📄 admin.html                    # Admin dashboard with map, table, analytics
│   ├── 📄 admin.js                      # Map rendering, alert CRUD, auto-refresh
│   ├── 📄 profile.html                  # Profile & settings page with toggle switches
│   └── 📄 profile.js                    # Profile update, theme toggle, preferences
│
└── 📄 README.md                         # This file
```

---

## 🧠 Deep Technical Walkthrough

### How Each Layer Works

#### 🔵 Frontend Layer (Browser)

The frontend is built with **pure HTML, CSS, and Vanilla JavaScript** — no frameworks, no build tools. Each page is a standalone `.html` file with an associated `.js` file.

**How JavaScript communicates with the backend:**

Every interaction uses the browser's built-in `fetch()` API to make HTTP requests. For example, when a user logs in:

```javascript
// login.js — sends credentials to the backend
fetch("http://localhost:8080/users/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
        username: "karthik",
        password: "mypassword"
    })
})
.then(response => response.json())
.then(data => {
    // data = { message: "Login successful", role: "user", username: "karthik" }
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userRole", data.role);
    localStorage.setItem("username", data.username);
    window.location.href = "index.html";  // redirect to dashboard
});
```

**What is `localStorage`?**

`localStorage` is a browser storage mechanism that persists data even after the browser is closed. This project uses it to store:
- `isLoggedIn` — whether the user is authenticated (`"true"` / not set)
- `userRole` — the role of the logged-in user (`"user"` or `"admin"`)
- `username` — the current user's display name
- `darkMode` — theme preference (`"true"` / `"false"`)
- `pushNotifications` — notification toggle state
- `emailAlerts` — email alert toggle state
- `offlineAlerts` — a JSON array of cached emergency alerts sent while offline

---

#### 🟢 Backend Layer (Spring Boot)

The backend follows the standard **Spring Boot MVC architecture**:

**1. Controllers** — Handle incoming HTTP requests and return JSON responses.

```
Client Request → Controller → Service → Repository → MySQL Database
                                                          ↓
Client Response ← Controller ← Service ← Repository ← Query Result
```

**2. Services** — Contain the business logic. For example, `AlertService.java`:
- When saving a new alert, it checks if the `status` field is null and defaults it to `"Pending"`.
- When marking an alert resolved, it finds the alert by ID, sets status to `"Resolved"`, and saves it back.

**3. Repositories** — Spring Data JPA interfaces. You define the interface with method names like `findByUsername(String username)`, and Spring **automatically generates the SQL query** at runtime. No SQL writing needed.

**4. Entities (Models)** — Java classes annotated with `@Entity`. Each class maps to a MySQL table. Each field maps to a column. Hibernate ORM handles all the conversion between Java objects and database rows.

**How `@CrossOrigin` works:**

Since the frontend files are opened directly from the filesystem (`file://`) or a different origin, the browser blocks API calls by default (CORS policy). Adding `@CrossOrigin` on the controller tells Spring Boot to include the `Access-Control-Allow-Origin: *` header, allowing any origin to make requests.

---

#### 🟠 Database Layer (MySQL)

The database `emergency_db` contains two tables, both auto-created by Hibernate:

**`alert` table:**
| Column | Type | Description |
|---|---|---|
| `id` | BIGINT (PK, Auto Increment) | Unique alert identifier |
| `message` | VARCHAR(255) | The emergency message text |
| `latitude` | DOUBLE | GPS latitude coordinate |
| `longitude` | DOUBLE | GPS longitude coordinate |
| `status` | VARCHAR(255) | `"Pending"` or `"Resolved"` |
| `image` | LONGTEXT | Base64-encoded image string (can be very large) |

**`users` table:**
| Column | Type | Description |
|---|---|---|
| `id` | BIGINT (PK, Auto Increment) | Unique user identifier |
| `username` | VARCHAR(255, UNIQUE) | Login username — must be unique |
| `password` | VARCHAR(255) | Login password (plain text) |
| `role` | VARCHAR(255) | `"USER"` or `"ADMIN"` |

---

## 🔐 Authentication & Security

### Registration Flow

```
User fills form → Selects Role → [If Admin: enters code] → POST /users/register
                                                                    │
                                    ┌───────────────────────────────┘
                                    ▼
                        ┌─ Is username taken? ─── YES → Return "Username already exists"
                        │
                        NO
                        │
                        ├─ Is role ADMIN?
                        │       │
                        │      YES → Is adminCode == "adminOnly"?
                        │               │              │
                        │              YES            NO → Return "Invalid Admin code"
                        │               │
                        │               ▼
                        └──────► Save user to MySQL → Return "Registration successful"
```

### Login Flow

```
User enters credentials → POST /users/login
                                │
                    Find user by username in MySQL
                                │
                    ┌── User found? ──┐
                    │                 │
                   YES               NO → Return "Invalid username or password"
                    │
             Password matches?
                    │
               ┌────┴────┐
              YES        NO → Return "Invalid username or password"
               │
               ▼
        Return { role, username } → Frontend stores in localStorage → Redirect
```

### Route Guards (Page Protection)

Every protected page runs a script **before anything else loads**:

| Page | Guard Rule |
|---|---|
| `index.html` | Must be logged in AND must NOT be admin (admins are redirected to `admin.html`) |
| `admin.html` | Must be logged in AND role must be `"admin"` |
| `profile.html` | Must be logged in (any role) |
| `login.html` | If already logged in, auto-redirects to the correct dashboard |

---

## 🌐 Offline-First: How It Works

This is the core innovation of the project. Here's the complete flow:

### When the User IS Online:

```
1. User types emergency message
2. Browser captures GPS coordinates (navigator.geolocation)
3. If image attached → FileReader converts to Base64 string
4. JavaScript checks: navigator.onLine === true ✅
5. fetch("POST /alerts", { body: alertData }) → Sent to backend
6. Spring Boot saves to MySQL → Returns success
7. User sees "Emergency Sent Successfully ✅"
```

### When the User IS Offline:

```
1. User types emergency message
2. Browser captures GPS coordinates
3. If image attached → FileReader converts to Base64
4. JavaScript checks: navigator.onLine === false ❌
5. Alert data is pushed to localStorage array "offlineAlerts"
6. User sees "No Internet ❌ Alert saved offline"
```

### When Internet Connection Returns:

```
1. Browser fires the "online" event automatically
2. JavaScript listener triggers
3. Reads all alerts from localStorage "offlineAlerts"
4. Loops through each alert → fetch("POST /alerts") for each one
5. Clears "offlineAlerts" from localStorage
6. User sees "Offline alerts sent successfully ✅"
```

**The actual code that does this (in `app.js`):**

```javascript
// Listens for internet reconnection
window.addEventListener("online", () => {
    let offlineAlerts = JSON.parse(localStorage.getItem("offlineAlerts")) || [];
    if (offlineAlerts.length > 0) {
        offlineAlerts.forEach(alertData => {
            fetch("http://localhost:8080/alerts", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(alertData)
            });
        });
        localStorage.removeItem("offlineAlerts");
        alert("Offline alerts sent successfully ✅");
    }
});
```

---

## 🗺️ Real-Time Map Integration

The admin dashboard uses **Leaflet.js**, an open-source JavaScript library for interactive maps.

**How it works:**
1. On page load, a map is initialized centered on India (`[20.5937, 78.9629]`) with zoom level 5.
2. Map tiles (the actual map images) are loaded from **OpenStreetMap** servers.
3. Every 5 seconds, `admin.js` fetches all alerts from `GET /alerts`.
4. For each alert, a **marker** is placed at `[latitude, longitude]` on the map.
5. Clicking a marker shows a **popup** with the emergency message and status.
6. Old markers are removed before new ones are placed to prevent duplicates.

**Fullscreen Toggle:** Clicking the fullscreen button toggles a CSS class that expands the map to 80% viewport height, then calls `map.invalidateSize()` to force Leaflet to recalculate its dimensions.

---

## 🎨 Theming & UI System

### Dark Mode Architecture

The project supports a unified dark/light theme across all pages:

- **Admin Dashboard** (`admin.html`): Defaults to dark theme. Uses `.light-mode` CSS class to switch to light.
- **User Emergency Page** (`index.html`): Defaults to light theme. Uses `.dark-mode` CSS class to switch to dark.
- **Profile Page** (`profile.html`): Auto-detects the user's role and loads the appropriate theme. Admins see dark theme by default; users see light theme.
- **Theme Preference**: Stored in `localStorage.darkMode`. The setting persists across page navigations and browser restarts.

---

## 🔌 REST API Reference

### Alert Endpoints

| Method | Endpoint | Description | Request Body |
|---|---|---|---|
| `POST` | `/alerts` | Create a new emergency alert | `{ message, latitude, longitude, status, image }` |
| `GET` | `/alerts` | Get all alerts | — |
| `PUT` | `/alerts/{id}` | Mark alert as Resolved | — |
| `DELETE` | `/alerts/{id}` | Delete an alert | — |

### User Endpoints

| Method | Endpoint | Description | Request Body |
|---|---|---|---|
| `POST` | `/users/register` | Register a new user/admin | `{ username, password, role, adminCode }` |
| `POST` | `/users/login` | Authenticate credentials | `{ username, password }` |
| `PUT` | `/users/profile` | Update user profile | `{ currentUsername, newUsername, newPassword }` |

---

## 🚀 Future Enhancements

- 🔔 Push notifications via Web Push API
- 📧 Email alerts using JavaMail
- 📱 SMS integration via Twilio
- 🚑 Ambulance tracking with live location sharing
- 🔐 Spring Security with BCrypt password hashing
- ☁️ Cloud deployment (AWS / Heroku / Railway)
- 🧪 Unit and integration tests with JUnit & Mockito

---

## 👨‍💻 Author

**Karthik AT**

---

<div align="center">

### ⭐ If you found this project useful, give it a star on GitHub! ⭐

</div>