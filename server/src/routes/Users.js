const express = require("express");
const bcrypt = require("bcrypt");

const authRouter = express.Router();
const  { registerUser, loginUser } = require("../controller/userController.js");

authRouter.post("/register", registerUser);
authRouter.post("/login", loginUser);


module.exports = authRouter;