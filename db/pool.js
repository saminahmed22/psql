const { Pool } = require("pg");

module.exports = new Pool({
  host: "localhost",
  user: "samin-ahmed",
  database: "top_users",
  password: "12345",
  port: 5432,
});
