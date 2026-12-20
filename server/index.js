require('dotenv').config();
const express = require('express');
const net = require('net');
const pool = require('./db');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;
const TCP_PORT = 4000;

app.use(cors());
app.use(express.json());
app.use(express.text()); 

app.get('/api/attendance', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM attendance ORDER BY timestamp DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching attendance:', error);
    res.status(500).json({ error: 'Database error' });
  }
});

app.post('/api/mark', async (req, res) => {
  const { student_id, student_name } = req.body;

  if (!student_id || !student_name) {
    return res.status(400).json({ error: 'student_id and student_name are required.' });
  }

  try {
    await pool.query(
      'INSERT INTO attendance (student_id, student_name, timestamp) VALUES ($1, $2, NOW())',
      [student_id.trim(), student_name.trim()]
    );
    res.status(200).json({ message: 'Attendance marked successfully.' });
  } catch (err) {
    console.error('Database error:', err);
    res.status(500).json({ error: 'Database insert failed.' });
  }
});

app.put('/api/attendance/:id', async (req, res) => {
  const id = req.params.id;
  const { student_id, student_name } = req.body;
  try {
    const result = await pool.query(
      'UPDATE attendance SET student_id = $1, student_name = $2 WHERE id = $3 RETURNING *',
      [student_id, student_name, id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Update error:', error);
    res.status(500).json({ error: 'Database error' });
  }
});

app.delete('/api/attendance/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const result = await pool.query('DELETE FROM attendance WHERE id = $1 RETURNING *', [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Record not found' });
    }

    res.json({ message: 'Attendance deleted successfully' });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ error: 'Database error' });
  }
});


const tcpServer = net.createServer((socket) => {
  console.log('New TCP client connected');

  socket.on('data', async (data) => {
    const message = data.toString().trim();
    const [student_id, student_name] = message.split(',');

    try {
      await pool.query(
        'INSERT INTO attendance (student_id, student_name, timestamp) VALUES ($1, $2, NOW())',
        [student_id.trim(), student_name.trim()]
      );
      console.log('TCP Attendance recorded:', student_id, student_name);
    } catch (err) {
      console.error('Database error:', err);
    }
  });

  socket.on('end', () => {
    console.log('TCP client disconnected');
  });

  socket.on('error', (err) => {
    console.error('Socket error:', err);
  });
});

tcpServer.listen(TCP_PORT, () => {
  console.log(`✅ TCP server listening on port ${TCP_PORT}`);
});

app.use(express.static(path.join(__dirname, '../frontend')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend', 'index.html'));
});

app.get('/mark', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend', 'mark.html'));
});

app.listen(PORT, () => {
  console.log(`✅ HTTP server running at http://localhost:${PORT}`);
});
