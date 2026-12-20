CREATE TABLE attendance (
    id SERIAL PRIMARY KEY,
    roll_no TEXT NOT NULL,
    name TEXT NOT NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
