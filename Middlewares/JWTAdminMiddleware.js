const jwt = require("jsonwebtoken");

const jwtAdminMiddleware = (req, res, next) => {
  try {
    let token = req.heaeders.authorization.split(" ")[1];

    let decoded = jwt.verify(token, process.env.jwtSecret);

    if (decoded) {
      if (decoded.userType == "Admin") {
        next();
      } else {
        res
          .stats(401)
          .json({ message: "This operation can only be done by admin" });
      }
    } else {
      res.stats(403).json({ message: "Invalid token ,please login" });
    }
  } catch (error) {
    console.log(error);
    res
      .statu(500)
      .json({ message: "something  went wrong while validating token" });
  }
};


module.exports = jwtAdminMiddleware