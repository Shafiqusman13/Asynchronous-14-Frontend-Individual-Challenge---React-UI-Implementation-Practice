const express = require('express');
const cors = require('cors');
const pool = require('./db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// ROUTE 1: GET (Semua data)
app.get('/api/waste-types', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM waste_types ORDER BY id ASC');
    res.json({ status: 'success', data: result.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ROUTE 2: GET (Berdasarkan ID)
app.get('/api/waste-types/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM waste_types WHERE id = $1', [id]);
    if (result.rows.length === 0) return res.status(404).json({ message: 'Data tidak ditemukan' });
    res.json({ status: 'success', data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ROUTE 3: POST (Buat data baru)
app.post('/api/waste-types', async (req, res) => {
  try {
    const { category_id, name, unit, price_per_unit } = req.body;
    const result = await pool.query(
      'INSERT INTO waste_types (category_id, name, unit, price_per_unit) VALUES ($1, $2, $3, $4) RETURNING *',
      [category_id, name, unit, price_per_unit]
    );
    res.status(201).json({ status: 'success', message: 'Data berhasil ditambahkan', data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ROUTE 4: PUT (Update data)
app.put('/api/waste-types/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { category_id, name, unit, price_per_unit } = req.body;
    const result = await pool.query(
      'UPDATE waste_types SET category_id = $1, name = $2, unit = $3, price_per_unit = $4 WHERE id = $5 RETURNING *',
      [category_id, name, unit, price_per_unit, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: 'Data tidak ditemukan' });
    res.json({ status: 'success', message: 'Data berhasil diperbarui', data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ROUTE 5: DELETE (Hapus data)
app.delete('/api/waste-types/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM waste_types WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) return res.status(404).json({ message: 'Data tidak ditemukan' });
    res.json({ status: 'success', message: 'Data berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});