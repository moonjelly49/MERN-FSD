const authService = require("../service/authServices");
const generateToken = require("../utils/generateToken");

const cookieOptions = () => ({
  httpOnly: true,
  sameSite: "strict",
  secure: process.env.NODE_ENV === "production",
});

exports.register = async (req, res, next) => {
  try {
    const user = await authService.register(req.body || {});
    res.status(201).json({ success: true, message: "User registered successfully", data: user });
  } catch (e) {
    next(e);
  }
};

exports.login = async (req, res, next) => {
  try {
    const user = await authService.login(req.body || {});
    res.cookie("token", generateToken(user.id), { ...cookieOptions(), maxAge: 24 * 60 * 60 * 1000 });
    res.json({ success: true, message: "Login successful", data: user });
  } catch (e) {
    next(e);
  }
};

exports.logout = (req, res) => {
  res.clearCookie("token", cookieOptions());
  res.json({ success: true, message: "Logged out successfully" });
};

exports.me = (req, res) => res.json({ success: true, data: req.user });
