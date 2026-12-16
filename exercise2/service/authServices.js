const bcrypt = require("bcryptjs");
const User = require("../model/userSchema");
const { fail } = require("../middleware/errorMiddleware");
exports.register = ({ name, email, password, age }) => User.create({ name, email, password, age });

exports.login = async ({ email, password }) => {
  if (!email || !password) throw fail(400, "Email and password are required");
  const user = await User.findOne({ email: String(email).trim().toLowerCase() }).select("+password");
  if (!user) throw fail(404, "User not found with this email");
  if (!(await bcrypt.compare(String(password), user.password))) throw fail(401, "Incorrect password");
  return user;
};
