const pool = require("./pool");

async function getAllUsernames() {
  const { rows } = await pool.query("SELECT * from usernames");
  return rows;
}

async function getAllMatchedUsers(username) {
  const { rows } = await pool.query(
    "SELECT * from usernames WHERE username = ($1)",
    [username],
  );
  return rows;
}

async function insertUsername(username) {
  await pool.query("INSERT INTO USERNAMES (username) VALUES ($1)", [username]);
}

async function deleteAll() {
  console.log("2. deleteAll called");
  const result = await pool.query("DELETE FROM usernames");
  console.log("Rows deleted:", result.rowCount);
}

module.exports = {
  getAllUsernames,
  getAllMatchedUsers,
  insertUsername,
  deleteAll,
};
