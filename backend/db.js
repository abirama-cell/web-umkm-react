const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "", // default XAMPP kosong
  database: "umkm_toko",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test connection
pool.getConnection((err, connection) => {
  if (err) {
    console.error("Koneksi MySQL gagal:", err.message);
  } else {
    console.log("MySQL Connected via Pool!");
    connection.release();
  }
});

module.exports = pool;