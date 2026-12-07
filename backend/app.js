import express from "express";
import cors from "cors";
import { verifyToken } from "./middleware/auth.js";

const app = express();

app.use(express.json());
app.use(cors());

app.get("/secure-data", verifyToken, (req, res) => {
  res.json({
    message: "This is protected data",
    user: req.user,
  });
});

export default app;
