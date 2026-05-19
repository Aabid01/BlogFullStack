# 🚀 BlogFullStack — Full Stack Blog Application

A production-ready full-stack Blog Application built using **React + Spring Boot + MySQL + Docker**, deployed on **Netlify + Render + Aiven**.

---

## 🌐 Live Demo

### Frontend

https://blogfst.netlify.app/

### Backend API

https://blogbackend-deployment-latest.onrender.com/api/posts

---

## 📌 Features

✔ Create Blog Posts
✔ Edit Blog Posts
✔ Delete Blog Posts
✔ View Posts
✔ REST API Integration
✔ Cloud Database Deployment
✔ Dockerized Backend
✔ Fully Deployed Full Stack Project

---

## 🛠 Tech Stack

### Frontend

* React.js
* Vite
* Axios
* CSS

### Backend

* Java
* Spring Boot
* Spring Data JPA
* Maven

### Database

* MySQL (Aiven Cloud)

### Deployment

* Netlify (Frontend)
* Render (Backend)
* Docker
* GitHub

---

## 🏗 Architecture

```txt
React Frontend (Netlify)
        ↓
Spring Boot Backend (Render)
        ↓
MySQL Database (Aiven)
```

---

## 📂 Project Structure

```txt
BlogFullStack/
│
├── Blog-Frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── BlogBackend/
│   ├── src/
│   ├── Dockerfile
│   └── pom.xml
│
└── README.md
```

---

## ⚙ Environment Variables

Frontend:

```env
VITE_API_URL=https://blogbackend-deployment-latest.onrender.com
```

Backend:

```env
DB_URL=
DB_USERNAME=
DB_PASSWORD=
```

---

## 🚀 Run Locally

Frontend:

```bash
npm install
npm run dev
```

Backend:

```bash
mvn spring-boot:run
```

Docker:

```bash
docker build -t blogbackend .
docker run -p 8080:8080 blogbackend
```

---

## 👨‍💻 Developer

Aabid

GitHub:
https://github.com/Aabid01

LinkedIn:
https://linkedin.com/in/aabid02

---

⭐ Give a star if you like this project.
