const express = require("express");
const { getComment, postComment } = require("../controller/userController");

const commentRouter = express.Router();

commentRouter.get('/:postId', getComment);
commentRouter.post('/', postComment);

module.exports = commentRouter;

