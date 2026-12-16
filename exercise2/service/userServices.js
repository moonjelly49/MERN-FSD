const mongoose = require("mongoose");
const User = require("../model/userSchema");
const { fail } = require("../middleware/errorMiddleware");

const getOne = async (id) => {
  if (!mongoose.isValidObjectId(id)) throw fail(400, "Invalid user id");
  const user = await User.findById(id);
  if (!user) throw fail(404, "User not found");
  return user;
};

exports.getOne = getOne;
exports.getAll = () => User.find();
exports.remove = async (id) => (await getOne(id)).deleteOne();

exports.update = async (id, body, currentUser) => {
  if ("role" in body && currentUser.role !== "ADMIN") throw fail(403, "Only ADMIN can change a role");
  const user = await getOne(id);
  const fields = ["name", "email", "password", "age", "role"].filter((f) => f in body);
  if (!fields.length) throw fail(400, "No fields provided to update");
  fields.forEach((f) => user.set(f, body[f]));
  return user.save(); // runs validation and password hashing
};
