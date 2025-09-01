import express from "express";
import authRouter from "./routes/authRoutes";
const PORT = 5000;
const app = express();

app.get("/api/auth", authRouter);

app.get("/", (req, res) => {
  res.send("Hello from the server");
});

app.listen(PORT, () => {
  console.log("Server running on port: ", PORT);
});
