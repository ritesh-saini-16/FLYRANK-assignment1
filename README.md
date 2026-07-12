# BE-01: Smallest Possible Backend (Node.js)

This repository contains **Assignment 1 (BE-01)** for the **Backend AI Engineering** track. 

It implements the smallest possible backend server using Node.js's native `http` module. It has zero external dependencies, is around 30 lines of code, and serves two JSON endpoints.

## Endpoints

1. **`GET /`** - Returns introductory information about the assignment.
2. **`GET /status`** - Returns the server health status, uptime, and current timestamp.

---

## Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed.

### Running the Server
You can start the server in one of two ways:

1. **Using npm:**
   ```bash
   npm start
   ```

2. **Directly using node:**
   ```bash
   node server.js
   ```

The server will start on port `3000` (or the port defined by the `PORT` environment variable):
```
Server is running at http://localhost:3000
```

---

## How to Test/Call the Endpoints

### 1. In Your Browser
Open your browser and navigate to:
* **Home endpoint:** [http://localhost:3000/](http://localhost:3000/)
* **Status endpoint:** [http://localhost:3000/status](http://localhost:3000/status)

### 2. Using `curl` (Terminal)
Open a new terminal window and run:

* **Home Endpoint (`/`):**
  ```bash
  curl http://localhost:3000/
  ```
  **Response:**
  ```json
  {"message":"Hello from the smallest possible backend!","track":"Backend AI Engineering","assignment":"BE-01"}
  ```

* **Status Endpoint (`/status`):**
  ```bash
  curl http://localhost:3000/status
  ```
  **Response:**
  ```json
  {"status":"healthy","uptime":"12 seconds","timestamp":"2026-07-13T00:00:00.000Z"}
  ```
