🖥️ LAN-Based Attendance System

A real-time attendance management system built using C++, Winsock2, Node.js, Express, and PostgreSQL, designed to work efficiently over a Local Area Network (LAN).
It allows multiple client devices to mark attendance through TCP connections, while the server manages and displays attendance data on a web dashboard.

🚀 Features

🔗 TCP Socket Communication using Winsock2 (C++) and Node.js net module

🌐 Client-Server Architecture over LAN

🧾 PostgreSQL Database Integration for storing attendance records

📋 Web Dashboard to view attendance (HTML, CSS, JS)

👨‍🏫 Teacher Portal to mark attendance via a web interface

⚡ Real-time synchronization between server and database

🧩 Tech Stack

Frontend: HTML, CSS, JavaScript
Backend: Node.js, Express.js
Database: PostgreSQL
Networking: TCP Sockets (Winsock2 for C++, net module for Node.js)
Protocol: HTTP (Port 3000) and TCP (Port 4000)

🧠 System Architecture
+----------------+        TCP (Port 4000)         +----------------+
|   C++ Client   | -----------------------------> |   Node.js TCP  |
| (Winsock2 API) |                               |     Server     |
+----------------+                               +----------------+
                                                        |
                                                        | PostgreSQL Queries
                                                        v
                                                +------------------+
                                                |   PostgreSQL DB  |
                                                +------------------+
                                                        |
                                                        | REST API (Port 3000)
                                                        v
                                                +------------------+
                                                |  Web Dashboard   |
                                                |  (HTML, CSS, JS) |
                                                +------------------+

⚙️ Setup Instructions

Clone the repository

git clone [https://github.com/manju374/LAN_Based_Attendance_System.git](https://github.com/manju374/Lan_Based_Attendance_System.git)
cd LAN_Attendance_System


Install server dependencies

cd server
npm install


Create a .env file in the server/ directory:

PG_USER=postgres
PG_HOST=localhost
PG_DATABASE=attendance
PG_PASSWORD=yourpassword
PG_PORT=5432


Run the backend server

nodemon index.js


Open the frontend

Visit: http://localhost:3000
 (Student view)

Visit: http://localhost:3000/mark
 (Teacher view)

🧩 Database Structure
Column Name	Type	Description
id	SERIAL PK	Unique Record ID
student_id	TEXT	Student Roll Number/ID
student_name	TEXT	Student Name
timestamp	TIMESTAMP	Attendance Marking Time
🔒 Security Note

Port 4000 is used for internal LAN-based TCP communication — not recommended to expose publicly.

HTTPS can be added using SSL certificates for secure communication.

🧠 Concepts Covered

TCP Socket Programming (Winsock2, Node.js net)

Client-Server Communication over LAN

RESTful APIs (GET, POST, PUT, DELETE)

Database Integration with PostgreSQL

Computer Networks (IP, Ports, LAN setup)

🏁 Future Enhancements

Secure login for teachers and students

HTTPS support for encrypted connections

Attendance analytics dashboard

Automatic client device registration


