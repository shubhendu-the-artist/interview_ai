const jwt = require("jsonwebtoken");
const tokenBlacklistModel = require("../models/blacklist.model");

async function authUser(req, res, next) {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ message: "token not provided" });

  const isBlaklisted = await tokenBlacklistModel.findOne({ token });

  if (isBlaklisted)
    return res.status(401).json({ message: "token is invalid" });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: "token is invalid" });
  }
}

module.exports = { authUser };
