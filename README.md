# Zaitunay Bay Website

## Project Description

Zaitunay Bay Website is a full-stack web application developed as Phase 2 of a university Web Development project.

The website provides information about Zaitunay Bay in Beirut, Lebanon, allowing users to explore restaurants, hotels, and tourist attractions through a responsive and user-friendly interface.

The project includes a backend server, MySQL database, user authentication, role-based access control, and an Admin Dashboard for managing website content.

---

## Features

### Frontend
- Responsive design for desktop and mobile devices.
- Navigation using React Router DOM.
- Reusable React components.
- Home, About, Restaurants, Hotels, Tourist Attractions, and Contact pages.
- Dynamic content retrieved from the backend API.
- Login and Sign Up pages.

### Backend
- RESTful API developed using Node.js and Express.js.
- MySQL database integration.
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Role-Based Access Control (RBAC).
- Input validation and error handling.

### Admin Dashboard
- Admin-only dashboard access.
- View all places.
- Add new places.
- Edit existing places.
- Delete places.
- Filter places by category.
- View contact messages submitted by users.

### Contact System
- Users can submit contact messages.
- Messages are stored in the MySQL database.
- Administrators can view submitted messages.

---

## Technologies Used

### Frontend
- ReactJS
- JavaScript
- HTML5
- Tailwind CSS
- React Router DOM

### Backend
- Node.js
- Express.js
- MySQL
- MySQL2
- JSON Web Tokens (JWT)
- Bcrypt.js
- CORS
- dotenv

### Tools
- Visual Studio Code
- Git and GitHub
- XAMPP
- phpMyAdmin

---

## Database Structure

The project uses a MySQL database named `zaituna_bay`.

It contains three main tables:

| Table | Description |
|---|---|
| users | Stores user accounts, hashed passwords, and roles. |
| places | Stores restaurants, hotels, and tourist attractions. |
| contact_messages | Stores messages submitted through the contact form. |

The `places` table is related to the `users` table through the `created_by` foreign key.

---

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/Mariyakhlefawi/ZaitonaBay.git
```

### 2. Open the Project Folder

```bash
cd ZaitonaBay
```

### 3. Install Frontend Dependencies

```bash
npm install
```

### 4. Configure the Database

1. Install and open XAMPP.
2. Start Apache and MySQL.
3. Open phpMyAdmin at `http://localhost/phpmyadmin`.
4. Create a database named `zaituna_bay`.
5. Create the required tables: `users`, `places`, and `contact_messages`.

### 5. Configure the Backend

Open the backend folder:

```bash
cd backend
```

Install backend dependencies:

```bash
npm install
```

Create a `.env` file inside the `backend` folder:

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=zaituna_bay

JWT_SECRET=your_secret_key
```

Update the database credentials if your local MySQL configuration is different.

### 6. Run the Backend

Inside the `backend` folder, run:

```bash
node server.js
```

The backend will run on:

```text
http://localhost:5000
```

### 7. Run the Frontend

Open a second terminal in the main project folder and run:

```bash
npm start
```

The frontend will run on:

```text
http://localhost:3000
```

---

## Screenshots of the UI

### Home Page
![Home Page](screenshots/Home.png)

### About Page
![About Page](screenshots/about1.png)

### Restaurants Page
![Restaurants Page](screenshots/Restaurants1.png)

### Hotels Page
![Hotels Page](screenshots/Hotel1.png)

### Tourist Attractions Page
![Tourist Attractions Page](screenshots/Tourist1.png)

### Contact Page
![Contact Page](screenshots/Contact1.png)

---

## Author

**Mariya Khlefawi**

Lebanese International University (LIU)

Web Development Project – Phase 2
