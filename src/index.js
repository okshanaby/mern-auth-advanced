import "dotenv/config";
import express from "express";
import connectDB from "./lib/mongodb.js";
import globalErrorHandler from "./middlewares/globalErrorHandler.js";
import authRouter from "./routes/authRoutes.js";
const PORT = process.env.PORT || 5000;
const app = express();

connectDB();

app.use(express.json()); // middleware to let the client send a json

app.use("/api/auth", authRouter);

app.get("/", (req, res) => {
  res.send("Hello from the server");
});

// Error handler LAST (catches anything thrown above)
app.use(globalErrorHandler); // middleware for handling errors

app.listen(PORT, () => {
  console.log("Server running on port: ", PORT);
});
