const pool = require("../config/data.js")

const getUserService = async () => { 
    const result = await pool.query("SELECT * FROM posts");
    return result.rows
 }
const postUserService = async (title, post_text, username) => { 
    const result = await pool.query("INSERT INTO posts (title, post_text, username) VALUES ($1, $2, $3) RETURNING *",[title, post_text, username]);
    return result.rows[0];
 }

module.exports = {
  getUserService,
  postUserService
};