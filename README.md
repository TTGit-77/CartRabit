# WhatsApp Web Clone

A simplified full-stack clone of WhatsApp Web focusing on core chat functionality, built with the React-Express-SocketIO-MongoDB stack.

## Tech Stack
- **Frontend**: React.js, Vite, Tailwind CSS, Lucide React
- **Backend**: Node.js, Express, Mongoose (MongoDB), Socket.io

## Prerequisites
- Node.js (v18+)
- Local MongoDB installed and running on `localhost:27017` (or you can change the connection string in `backend/server.js`)

## Setup & Running Locally

### 1. Backend
Open a terminal and navigate to the backend folder:
```bash
cd backend
npm install
npm run dev
```
The server will start on `http://localhost:5000`.

### 2. Frontend
Open another terminal and navigate to the frontend folder:
```bash
cd frontend
npm install
npm run dev
```
The React app will be available at `http://localhost:5173`.

### 3. Usage & Testing
1. Open `http://localhost:5173` in two different browser windows or tabs.
2. In the first window, enter a username (e.g. "Alice") and click "Join Chat".
3. In the second window, enter a different username (e.g. "Bob") and click "Join Chat".
4. From Bob's window, click on Alice in the left sidebar to open the chat window.
5. Send a message! You will see it instantly appear in both windows, powered by Socket.io.

---

## Project Information
- **Name**: RAVI PRASANTH R
- **Roll No**: 23CSL261
- **Role**: MERN
