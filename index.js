const express = require('express');
const mysql = require('mysql2');

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('public'));

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'tugas_restapi_sederhana'
});

db.connect((err) => {
    if (err) throw err;
    console.log('Terkoneksi ke database MySQL...');
});

// 1. GET /api/products : Menampilkan semua produk
app.get('/api/products', (req, res) => {
    const sql = 'SELECT * FROM products';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Berhasil mengambil data produk', data: results });
    });
});

// 2. POST /api/products : Menambah produk baru
app.post('/api/products', (req, res) => {
    const { name, price, stock, category } = req.body;
    const sql = 'INSERT INTO products (name, price, stock, category) VALUES (?, ?, ?, ?)';
    
    db.query(sql, [name, price, stock, category], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: 'Produk berhasil ditambahkan', insertId: result.insertId });
    });
});

// 3. PUT /api/products/:id : Mengupdate data produk (Harga/Stok) berdasarkan ID
app.put('/api/products/:id', (req, res) => {
    const { id } = req.params;
    const { price, stock } = req.body; 
    const sql = 'UPDATE products SET price = ?, stock = ? WHERE id = ?';
    db.query(sql, [price, stock, id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ message: 'Produk tidak ditemukan' });
        res.json({ message: 'Harga dan stok produk berhasil diupdate' });
    });
});

// 4. DELETE /api/products/:id : Menghapus produk berdasarkan ID
app.delete('/api/products/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM products WHERE id = ?';
    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ message: 'Produk tidak ditemukan' });
        res.json({ message: 'Produk berhasil dihapus' });
    });
});
app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});