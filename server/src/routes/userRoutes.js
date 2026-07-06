const express = require("express");
const { getUsers, postUser } = require("../controller/userController.js");

const router = express.Router();

router.get("/get", getUsers);
router.post("/post", postUser);

module.exports = router;