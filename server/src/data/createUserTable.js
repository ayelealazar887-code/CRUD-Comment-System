const pool = require("../config/data.js");

const CreateUserTable = async () => {
  const queryText =` 
  CREATE TABLE IF NOT EXISTS posts (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    post_text VARCHAR(100) NOT NULL,
    username VARCHAR(100) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_posts_user
        FOREIGN KEY (username)
        REFERENCES users(username)
        ON DELETE CASCADE
); 
  CREATE TABLE IF NOT EXISTS comments (
    id SERIAL PRIMARY KEY,
    commentBody TEXT NOT NULL,
    postId INTEGER NOT NULL,
    username VARCHAR(255) NOT NULL,

    CONSTRAINT fk_post
        FOREIGN KEY (postId)
        REFERENCES "posts"(id)
        ON DELETE CASCADE
);
  CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL
);`

  try {
    await pool.query(queryText);
    console.log("Tables created if they don't exist!");
  } catch (error) {
    console.log("Error creating tables:", error);
  }
};

module.exports = CreateUserTable;
