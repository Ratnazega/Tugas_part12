// connection.js
import { Sequelize, DataTypes } from "sequelize";

// Membuat koneksi database
const conn = new Sequelize("crud_toko", "root", "", {
    host: "localhost",
    dialect: "mysql"
});

// Mengecek koneksi database
async function connectDB() {
    try {
        await conn.authenticate();
        console.log("Berhasil connect ke database");
    } catch (err) {
        console.error("Gagal terhubung ke database:", err);
    }
}

connectDB();

// Export supaya bisa digunakan di model lain
export { conn, DataTypes };
