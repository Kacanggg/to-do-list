const mysql = require("mysql2");
const koneksi = mysql.createConnection({
  host: "localhost",
  user: "IceCreamPink",
  password: "admin123",
  database: "toDoList",
});
koneksi.connect((e) => {
  if (e) {
    console.error("Gagal", e.stack);
    return;
  }
  console.log("Berhasil");
});

module.exports = koneksi;
