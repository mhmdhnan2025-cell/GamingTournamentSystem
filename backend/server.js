import express from 'express';
import pg from 'pg';
import bcrypt from 'bcrypt';
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cors());

// PostgreSQL connection
const pool = new pg.Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'Gaming tournament',
  password: 'Hannan66',
  port: 5432,
});

// Register endpoint
app.post('/api/register', async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const hashed = await bcrypt.hash(password, 10);
    await pool.query(
      'INSERT INTO users(username, email, password) VALUES($1,$2,$3)',
      [username, email, hashed]
    );
    res.json({ message: 'User registered successfully' });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// Login endpoint
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await pool.query('SELECT * FROM users WHERE email=$1', [email]);
    if (result.rows.length === 0) return res.status(401).json({ error: 'No user found' });

    const match = await bcrypt.compare(password, result.rows[0].password);
    if (!match) return res.status(401).json({ error: 'Wrong password' });

    res.json({ message: 'Login successful', user: result.rows[0] });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
