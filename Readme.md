<div align="center">

# LAN Attendance System

**A lightweight attendance application for a local network.** Record attendance from a web form or a Windows C++ TCP client, store it in PostgreSQL, and view recent records in a browser dashboard.

![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)
![Database](https://img.shields.io/badge/Database-PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![Client](https://img.shields.io/badge/Client-C%2B%2B%20%7C%20Winsock2-00599C?logo=cplusplus&logoColor=white)

</div>

## Overview

The project combines a browser-based attendance form and records dashboard with an Express server and a PostgreSQL database. A separate Windows client can submit attendance over TCP using Winsock2. The dashboard refreshes its records periodically, so new entries appear without manually reloading the page.

## Features

- **Attendance form** for submitting a student ID and name.
- **Records dashboard** that refreshes every two seconds.
- **PostgreSQL storage** for attendance records and timestamps.
- **REST API** for listing, creating, updating, and deleting records.
- **Optional C++ client** that connects to the server over TCP.
- **LAN-oriented setup** using HTTP on port `3000` and TCP on port `4000`.

## Architecture

```mermaid
flowchart LR
        Browser[Web form and dashboard] -->|HTTP :3000| Express[Node.js / Express]
        Client[Windows C++ Winsock2 client] -->|TCP :4000| TCP[Node.js TCP listener]
        Express -->|SQL queries| DB[(PostgreSQL)]
        TCP -->|SQL queries| DB
```

## Technology

| Component | Technologies |
| --- | --- |
| Web UI | HTML, CSS, JavaScript |
| HTTP API and TCP listener | Node.js, Express, Node `net` module |
| Database | PostgreSQL, `pg` driver |
| Optional desktop client | C++, Winsock2 (Windows) |

## Requirements

- Node.js and npm
- PostgreSQL
- A C++ compiler and Windows SDK if building the optional Winsock2 client
- Devices on the same LAN if using the system from more than one computer

## Get started

### 1. Get the project and install dependencies

```bash
git clone https://github.com/manju374/Lan_Based_Attendance_System.git
cd Lan_Based_Attendance_System/server
npm install
```

### 2. Create the database

Create a PostgreSQL database named `attendance`, then create the table expected by the server:

```sql
CREATE TABLE attendance (
        id SERIAL PRIMARY KEY,
        student_id TEXT NOT NULL,
        student_name TEXT NOT NULL,
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

> **Schema note:** The current `database/init.sql` uses the column names `roll_no` and `name`, while the server queries `student_id` and `student_name`. Align the SQL file with the schema above before using it to initialize a fresh database.

### 3. Configure the server

Create `server/.env` with your local PostgreSQL connection settings. Replace the placeholder password with your own value; do not commit this file.

```dotenv
PG_USER=postgres
PG_HOST=localhost
PG_DATABASE=attendance
PG_PASSWORD=replace-with-your-local-password
PG_PORT=5432
NODE_ENV=development
```

### 4. Start the application

From the `server` directory, run:

```bash
npm start
```

Open these pages on the server computer:

- Dashboard: [http://localhost:3000/](http://localhost:3000/)
- Mark attendance: [http://localhost:3000/mark](http://localhost:3000/mark)

The HTTP service listens on port `3000`; the TCP listener listens on port `4000`.

## Using the C++ client

The Winsock2 client is in `client_cpp/main.cpp`. Before building, set its server IP address to the LAN address of the computer running the Node.js server. Build it from a Visual Studio Developer Command Prompt, for example:

```bat
cl /EHsc client_cpp\main.cpp
```

The source links against `Ws2_32.lib`. Run the resulting executable and enter the student ID and name when prompted. The client sends them to the server as a comma-separated TCP message.

## Using the web pages across a LAN

The browser scripts currently contain fixed server URLs, and the C++ client also has a fixed IP address. For use from other devices, update the server address in:

- `frontend/script.js` — dashboard API URL
- `frontend/mark.js` — attendance submission URL
- `client_cpp/main.cpp` — TCP server IP

Use the LAN IP address of the computer running the server, and allow inbound ports `3000` and `4000` through its firewall only for the trusted local network. The database host in `server/.env` should point to the PostgreSQL host.

## API reference

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/api/attendance` | Return attendance records, newest first |
| `POST` | `/api/mark` | Add an attendance record; JSON fields: `student_id`, `student_name` |
| `PUT` | `/api/attendance/:id` | Update a record by ID |
| `DELETE` | `/api/attendance/:id` | Delete a record by ID |

## Security considerations

- This project currently has **no authentication or authorization** for the attendance form or record-management API. Use it only in a trusted development or LAN environment until access controls are added.
- The HTTP API and TCP attendance protocol are not encrypted by this application. Do not expose ports `3000` or `4000` directly to the public internet.
- Keep database credentials and local TLS keys out of Git. If credentials or private keys were previously published, rotate them; deleting a file from the latest commit does not remove it from Git history.

## Project layout

```text
client_cpp/   Optional Windows Winsock2 client
database/     PostgreSQL initialization SQL
frontend/     Attendance form, dashboard, styles, and scripts
server/       Express API, TCP listener, and PostgreSQL connection
```

## Possible next steps

- Add teacher authentication and role-based API access.
- Validate and normalize all inputs on the server.
- Make the server address configurable rather than hard-coded.
- Align `database/init.sql` with the schema used by the server.
- Add attendance filtering, exports, and summary reports.


