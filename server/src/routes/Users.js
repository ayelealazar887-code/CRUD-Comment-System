const express = require("express");
const bcrypt = require("bcrypt");
const  { registerUser, loginUser } = require("../controller/userController.js");
require("dotenv").config()
const authRouter = express.Router();


authRouter.post("/register", registerUser);
authRouter.post("/login", loginUser);


module.exports = authRouter;