const pool = require("../config/data.js")

const getUserService = async () => { 
    const result = await pool.query("SELECT * FROM posts");
    return result.rows
 }
const postUserService = async (title, post_text, username) => { 
    const result = await pool.query("INSERT INTO posts (title, post_text, username) VALUES ($1, $2, $3) RETURNING *",[title, post_text, username]);
    return result.rows[0];
 }
 const ByIdService = async (id) => {
   const result = await pool.query(
    "SELECT * FROM posts WHERE id = $1",
    [id]
  );

  return result.rows[0];
 }
const commentService = async (postId) => {
  const result = await pool.query(
    "SELECT * FROM comments WHERE post_id = $1",
    [postId]
  );

  return result.rows;
};
const postCommentService = async (commentBody, postId, username) => {
  await pool.query(
    "INSERT INTO comments (comment_body, post_id, username) VALUES ($1, $2, $3)",
    [commentBody, postId, username]
  );
};
const userAuthService = async (username, password) => {
  const result = await pool.query(
    `INSERT INTO users (username, password)
     VALUES ($1, $2)
     RETURNING id, username`,
    [username, password]
  );

  return result.rows[0];
};
 const userLoginService = async (username) => {
  const result = await pool.query(
    "SELECT * FROM users WHERE username = $1",
    [username]
  );
  console.log(result.rows[0])
  return result.rows[0];
};
module.exports = {
  getUserService,
  postUserService,
  ByIdService,
  commentService,
  postCommentService,
  userAuthService,
  userLoginService
};