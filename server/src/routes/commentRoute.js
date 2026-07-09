const express = require("express");
const { getComment, postComment } = require("../controller/userController");
const { authHandler } = require("../middleware/authHandler");

const commentRouter = express.Router();

commentRouter.get('/:postId', getComment);
commentRouter.post('/',authHandler, postComment);

module.exports = commentRouter;

