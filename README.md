# Simple Node.js API with Nginx Reverse Proxy

## 📌 Overview

This project is a simple REST API built with Node.js and Express. It provides three endpoints for basic service verification and identity information.

The API is deployed on a VPS and served publicly using an Nginx reverse proxy. The application runs on a private port and is managed with a process manager to ensure uptime.

---

## 🚀 Live URL

```
http://YOUR_SERVER_IP_OR_DOMAIN
```

---

## ⚙️ How to Run Locally

### 1. Clone the repository

```
git clone https://github.com/babaolu/YOUR-REPO-NAME.git
cd YOUR-REPO-NAME
```

### 2. Install dependencies

```
npm install
```

### 3. Start the server

```
node index.js
```

The server will start on:

```
http://localhost:3001
```

---

## 📡 API Endpoints

### GET /

Returns a message confirming the API is running.

Response:

```
{
  "message": "API is running"
}
```

---

### GET /health

Returns the health status of the API.

Response:

```
{
  "message": "healthy"
}
```

---

### GET /me

Returns personal information.

Response:

```
{
  "name": "Babatunde Adeoti",
  "email": "babaolu98@gmail.com",
  "github": "https://github.com/babaolu"
}
```

---

## 🏗️ Deployment Architecture

* **Backend**: Node.js + Express
* **Process Manager**: PM2 (keeps the app running)
* **Reverse Proxy**: Nginx
* **Server**: VPS (Ubuntu)

### How it works:

* The Express app runs on a private port (`3001`)
* Nginx listens on port `80` (public)
* Incoming traffic is forwarded to the Node.js app via reverse proxy

---

## 🔁 Nginx Configuration (Example)

```
server {
    listen 80;
    server_name YOUR_SERVER_IP_OR_DOMAIN;

    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## 🔒 Key Requirements Met

* ✅ All endpoints return `Content-Type: application/json`
* ✅ All endpoints return HTTP status `200`
* ✅ Responses are under 500ms
* ✅ App runs on a private port
* ✅ Nginx reverse proxy handles public traffic
* ✅ Service is persistent using PM2

---

## 🛠️ Tools Used

* Node.js
* Express.js
* PM2
* Nginx
* Ubuntu VPS

---

## 📧 Contact

**Name:** Babatunde Adeoti
**Email:** [babaolu98@gmail.com](mailto:babaolu98@gmail.com)
**GitHub:** https://github.com/babaolu

---

## 📄 License

This project is for educational and evaluation purposes.

