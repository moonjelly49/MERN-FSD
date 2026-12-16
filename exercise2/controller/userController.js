const service = require("../service/userServices");

const handle = (message, action) => async (req, res, next) => {
  try {
    const data = await action(req);
    res.json({ success: true, message, count: Array.isArray(data) ? data.length : undefined, data });
  } catch (e) {
    next(e);
  }
};

exports.getAll = handle("Users fetched successfully", () => service.getAll());
exports.getOne = handle("User fetched successfully", (req) => service.getOne(req.params.id));
exports.update = handle("User updated successfully", (req) =>
  service.update(req.params.id, req.body || {}, req.user)
);
exports.remove = handle("User deleted successfully", async (req) => {
  await service.remove(req.params.id);
});
