const handleResponse = (res, status, message, data = null) => {
  res.status(status).json({ status, message, data });
};

const {
  getUserService,
  postUserService
} = require("../model/userModels.js");

const postUser = async (req, res, next) => { 
    try {
        const { title, post_text, username } = req.body;
        const newComment = await postUserService(title, post_text, username);
        handleResponse(res, 201, "Succefully Posted", newComment)
    } catch (error) {
        next(error)
    }
}
const getUsers = async (req, res, next) => {
  try {
    const users = await getUserService();

    handleResponse(res, 200, "Users retrieved successfully", users);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  postUser,
  getUsers
};