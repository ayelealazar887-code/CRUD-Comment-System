const pool = require("../config/data.js");

const CreateUserTable = async () => {
  const queryText = `
   CREATE TABLE IF NOT EXISTS posts (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    post_text VARCHAR(100) NOT NULL,
    username VARCHAR(100) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);`;

  try {
    pool.query(queryText);
    console.log("user table created if not exists !");
  } catch (error) {
    console.log("Error Creating users table: ", error);
  }
};

module.exports = CreateUserTable;
