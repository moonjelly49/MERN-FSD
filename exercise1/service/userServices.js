const mongoose = require("mongoose");
const User = require("../model/userSchema");

const FIELDS = ["name", "email", "password", "age", "role"];

const httpError = (statusCode, message) => Object.assign(new Error(message), { statusCode });


const pick = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

const findOrFail = async (id) => {
  if (!mongoose.isValidObjectId(id)) throw httpError(400, "Invalid user id");
  const user = await User.findById(id);
  if (!user) throw httpError(404, "User not found");
  return user;
};

const registerUser = (body) => User.create(pick(body));

const getAllUsers = () => User.find();

const getAUser = (id) => findOrFail(id);

const updateUser = async (id, body) => {
  const user = await findOrFail(id);
  const updates = pick(body);
  if (Object.keys(updates).length === 0) throw httpError(400, "Request body is empty");
  user.set(updates);
  return user.save(); 
};

const deleteUser = async (id) => {
  const user = await findOrFail(id);
  await user.deleteOne();
};

module.exports = { registerUser, getAllUsers, getAUser, updateUser, deleteUser };
