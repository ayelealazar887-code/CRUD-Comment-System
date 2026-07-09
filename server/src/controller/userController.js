const handleResponse = (res, status, message, data = null) => {
  res.status(status).json({ status, message, data });
};

const {
  getUserService,
  postUserService,
  ByIdService,
  commentService,
  postCommentService,
  userAuthService,
  userLoginService,
} = require("../model/userModels.js");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
require("dotenv").config();


const postUser = async (req, res, next) => {
  try {
    const { title, post_text, username } = req.body;
    const newComment = await postUserService(title, post_text, username);
    handleResponse(res, 201, "Succefully Posted", newComment);
  } catch (error) {
    next(error);
  }
};
const getUsers = async (req, res, next) => {
  try {
    const users = await getUserService();

    handleResponse(res, 200, "Users retrieved successfully", users);
  } catch (error) {
    next(error);
  }
};
const getById = async (req, res, next) => {
  try {
    const id = req.params.id;
    const fetchedData = await ByIdService(id);
    handleResponse(res, 200, "Data Fetched Succefully", fetchedData);
  } catch (error) {
    next(error);
  }
};
const getComment = async (req, res, next) => {
  try {
    const postId = req.params.postId;
    const commet = await commentService(postId);
    handleResponse(res, 200, "successfull", commet);
  } catch (error) {
    next(error);
  }
};
const postComment = async (req, res, next) => {
  try {
    const { commentBody, postId } = req.body;
    console.log(req.user);
    const username = req.user.username;
    const newPost = await postCommentService(commentBody, postId, username);
    handleResponse(res, 201, "Sent", newPost);
  } catch (error) {
    next(error);
  }
};
const registerUser = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await userAuthService(username, hashedPassword);
    console.log(user);
    handleResponse(res, 200, "registered", user);
  } catch (error) {
    next(error);
  }
};
const loginUser = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const user = await userLoginService(username);

    if (!user) {
      return handleResponse(res, 401, "Invalid username or password");
    }

    // Compare the entered passd with the stored hash
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return handleResponse(res, 401, "Invalid username or password");
      // or:
      // return res.status(401).json({ message: "Invalid username or password" });
    }

    const accessToken = jwt.sign(
      {
        username: user.username,
        id: user.id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      },
    );
     
    
    console.log(accessToken);

    return handleResponse(res, 200, "Logged In", accessToken);
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  postUser,
  getUsers,
  getById,
  getComment,
  postComment,
  registerUser,
  loginUser,
};
