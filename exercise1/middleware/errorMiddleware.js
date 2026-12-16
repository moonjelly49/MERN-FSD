
const errorMiddleware = (err, req, res, next) => {
  let statusCode = res.statusCode ? res.statusCode : 500;
  let message = err.message? err.message : "Internal Server Error";

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = "Validation failed";
  } else if (err.code === 11000) {
    statusCode = 409;
    message = "Email already exists";
  } else if (statusCode === 500) {
    message = "Server Error";
  }

  res.status(statusCode).json({ message });
};

module.exports = errorMiddleware;
