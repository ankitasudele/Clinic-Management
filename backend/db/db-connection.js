const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Ankita@2911",
  database: "myapp",
});

module.exports = pool;
