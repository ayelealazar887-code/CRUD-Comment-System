const pkg = require("pg");
const dotenv = require("dotenv");

dotenv.config();

const { Pool } = pkg;

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DBPORT,
});

pool.on("connect", () => { 
    console.log("Connected to the DATABASE!");
 })

module.exports = pool;