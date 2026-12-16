const service = require("../service/userServices");
const registerUser = async (req, res, next) => {
  try {
    const userData = await service.registerUser(req.body);
    res.status(201).json({ message: "User registered successfully", user: userData });
  } catch (error) {
    console.error("Error registering user:", error.message);
  }
};

const getAllUsers = async (req, res, next) => {
  try {
    const data = await service.getAllUsers();
    res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    console.error("Error fetching users:", error.message);
  }
};

const getAUser = async (req, res, next) => {
  try {
    const data = await service.getAUser(req.params.id);
    res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("Error fetching user:", error.message);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const data = await service.updateUser(req.params.id, req.body);
    res.status(200).json({ success: true, message: "User updated successfully", data });
  } catch (error) {
    console.error("Error updating user:", error.message);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    await service.deleteUser(req.params.id);
    res.status(200).json({ success: true, message: "User deleted successfully" });
  } catch (error) {
    console.error("Error deleting user:", error.message);
  }
};

module.exports = { registerUser, getAllUsers, getAUser, updateUser, deleteUser };
