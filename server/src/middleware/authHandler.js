const { verify } = require("jsonwebtoken");

const authHandler = (req, res, next) => {
  const accessToken = req.header("accessToken");

  if (!accessToken) {
    return res.json({ error: "User not logged in" });
  }

  try {
    const validation = verify(accessToken, process.env.JWT_SECRET);

    req.user = validation;   // <-- This is what's missing

    next();
  } catch (error) {
    return res.json({ error: error.message });
  }
};

module.exports = { authHandler };