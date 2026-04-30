# 🧠 Diary Chat App

Full-stack web application for managing personal notes with integrated chatbot functionality.

---

## 🚀 Tech Stack

### Backend

* Node.js
* Express
* PostgreSQL
* JWT Authentication (Access & Refresh Tokens)

### Frontend

* React (Vite)
* Styled Components
* Axios

---

## ✨ Features

* 🔐 Secure authentication (login/register/logout)
* ♻️ Refresh token mechanism
* 📝 Create, edit, delete notes
* 🗂️ Categories per user
* 🤖 Chatbot interface
* ⚡ REST API architecture
* 🧩 Modular backend (controllers, routes, middleware)

---

## 📂 Project Structure

### Backend

* controllers/
* routes/
* middleware/
* utils/

### Frontend

* components/
* hooks/
* context/
* api/

---

## ⚙️ Installation

### 1. Clone repo

```
git clone https://github.com/MarcinProgramista/your-repo.git
cd your-repo
```

### 2. Backend setup

```
cd backend
npm install
```

Create `.env` file:

```
PG_USER=your_user
PG_HOST=localhost
PG_DATABASE=your_db
PG_PASSWORD=your_password
PG_PORT=5432

ACCESS_TOKEN_SECRET=your_secret
REFRESH_TOKEN_SECRET=your_secret
```

Run backend:

```
npm start
```

---

### 3. Frontend setup

```
cd frontend
npm install
npm run dev
```

---

## 🔗 API Endpoints (examples)

### Auth

* POST /api/auth/login
* POST /api/auth/register
* GET /api/auth/refresh

### Notes

* GET /api/notes
* POST /api/notes
* PUT /api/notes
* DELETE /api/notes/:id

---

## 🛡️ Security

* Password hashing with bcrypt
* JWT stored securely (httpOnly cookies)
* Refresh token rotation
* CORS configuration

---

## 📸 Screenshots

*Add screenshots here (UI, chatbot, notes)*

---

## 📌 Future Improvements

* Deployment (Vercel + Railway)
* AI integration for chatbot
* Pagination & filtering
* Unit tests

---

## 👨‍💻 Author

Marcin Czapla

GitHub: [https://github.com/MarcinProgramista](https://github.com/MarcinProgramista)

---

## ⭐ If you like this project

Give it a star on GitHub!
