const express = require("express");
const { getUsers, postUser, getById } = require("../controller/userController.js");

const router = express.Router();

router.get("/get", getUsers);
router.post("/post", postUser);
router.get('/post/:id', getById);

module.exports = router;