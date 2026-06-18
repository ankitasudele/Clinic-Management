const db = require("../../db/db-connection");

async function findUser(username, password) {
  const [rows] = await db.query(
    "SELECT * FROM login WHERE username=? AND password=?",
    [username, password]
  );
  return rows[0];
}

module.exports = { findUser };
