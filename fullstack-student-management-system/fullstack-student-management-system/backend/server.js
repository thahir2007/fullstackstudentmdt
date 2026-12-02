const express = require('express');
const cors = require('cors');
const { pool, initDatabase } = require('./db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', database: 'mysql' });
});

// CREATE student
app.post('/api/students', async (req, res) => {
  try {
    const { name, reg_no, email, department, year, phone } = req.body;
    if (!name || !reg_no || !email || !department || !year || !phone) {
      return res.status(400).json({ error: 'All fields are required.' });
    }

    const [result] = await pool.execute(
      `INSERT INTO students (name, reg_no, email, department, year, phone)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        name.trim(),
        reg_no.trim().toUpperCase(),
        email.trim().toLowerCase(),
        department.trim(),
        year.trim(),
        phone.trim(),
      ]
    );

    const [rows] = await pool.execute('SELECT * FROM students WHERE id = ?', [result.insertId]);
    return res.status(201).json({ student: rows[0] });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Register number or email already exists in database.' });
    }
    console.error(err);
    return res.status(500).json({ error: 'Database error while creating student.' });
  }
});

// READ all students with optional search & department filters
app.get('/api/students', async (req, res) => {
  try {
    const { department, search } = req.query;
    let query = 'SELECT * FROM students WHERE 1=1';
    const params = [];

    if (department && department !== 'ALL') {
      query += ' AND department = ?';
      params.push(department);
    }

    if (search && search.trim()) {
      query += ' AND (name LIKE ? OR reg_no LIKE ? OR email LIKE ?)';
      const term = `%${search.trim()}%`;
      params.push(term, term, term);
    }

    query += ' ORDER BY id DESC';
    const [rows] = await pool.execute(query, params);
    return res.status(200).json({ students: rows });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Database error while fetching students.' });
  }
});

// UPDATE student by ID
app.put('/api/students/:id', async (req, res) => {
  try {
    const { name, reg_no, email, department, year, phone } = req.body;
    const [existing] = await pool.execute('SELECT * FROM students WHERE id = ?', [req.params.id]);
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Student not found.' });
    }

    const cur = existing[0];
    await pool.execute(
      `UPDATE students
       SET name = ?, reg_no = ?, email = ?, department = ?, year = ?, phone = ?
       WHERE id = ?`,
      [
        name ? name.trim() : cur.name,
        reg_no ? reg_no.trim().toUpperCase() : cur.reg_no,
        email ? email.trim().toLowerCase() : cur.email,
        department ? department.trim() : cur.department,
        year ? year.trim() : cur.year,
        phone ? phone.trim() : cur.phone,
        req.params.id,
      ]
    );

    const [rows] = await pool.execute('SELECT * FROM students WHERE id = ?', [req.params.id]);
    return res.status(200).json({ student: rows[0] });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Another student already uses this register number or email.' });
    }
    console.error(err);
    return res.status(500).json({ error: 'Database error while updating student.' });
  }
});

// DELETE student by ID
app.delete('/api/students/:id', async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM students WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Student not found.' });
    }
    return res.status(200).json({ message: 'Student deleted.' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Database error while deleting student.' });
  }
});

initDatabase()
  .then(() => {
    console.log('MySQL connected and students table verified.');
    app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('MySQL connection failed:', err.message);
    process.exit(1);
  });
