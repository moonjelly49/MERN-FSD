const jwt = require("jsonwebtoken");
const User = require("../model/userSchema");
const { fail } = require("./errorMiddleware");

exports.protect = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) throw fail(401, "Not authorized, please login");
    const { id } = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(id);
    if (!req.user) throw fail(401, "User no longer exists");
    next();
  } catch (e) {
    next(e);
  }
};

exports.authorizeRoles = (...roles) => (req, res, next) =>
  roles.includes(req.user.role)
    ? next()
    : next(fail(403, `Access denied: ${roles.join(", ")} role required`));

exports.ownProfileOrAdmin = (req, res, next) =>
  req.user.role === "ADMIN" || req.user.id === req.params.id
    ? next()
    : next(fail(403, "Access denied: you can only access your own profile"));
