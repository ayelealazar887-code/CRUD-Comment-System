const { verify } = require("jsonwebtoken");

const authHandler = (req, res, next) => { 
    const accessToken = req.header("accessToken");
    if(!accessToken) { 
        return res.json({error: "user not logged in"});
     }

    try {
       const validation = verify(accessToken, process.env.JWT_SECRET);
       if(validation) {
        return next()
       }
    } catch (error) {
        res.json({error: error})
    }
 }

 module.exports = { authHandler }