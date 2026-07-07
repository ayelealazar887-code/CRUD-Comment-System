const handleResponse = (res, status, message, data = null) => {
  res.status(status).json({ status, message, data });
};

const {
  getUserService,
  postUserService,
  ByIdService,
  commentService,
  postCommentService
} = require("../model/userModels.js");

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
    const {  commentBody,  postId, username } = req.body;
    const newPost = await postCommentService(commentBody, postId, username);
    handleResponse(res, 201, "Sent", newPost);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  postUser,
  getUsers,
  getById,
  getComment,
  postComment
};
