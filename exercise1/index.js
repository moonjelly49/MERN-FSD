require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const Routes = require("./routes/userRoute");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", message: "Server is running" });
});

app.use("/api/users", Routes);


app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

app.use(errorMiddleware);

connectDB()
  .then(() => app.listen(process.env.PORT, () => console.log(`Server on port ${process.env.PORT}`)))
  .catch((error) => {
    console.error("DB connection failed:", error.message);
    process.exit(1);
  });
