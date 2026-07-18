import express from "express";
import cors from "cors";
import dotenv from "dotenv";


dotenv.config();


const app = express();


const PORT = process.env.PORT || 5000;


app.use(
  cors({
    origin: process.env.FRONTEND_URL,
  })
);


app.use(express.json());



app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "PathikForge backend is running",
    timestamp: new Date(),
  });
});



app.listen(PORT, () => {
  console.log(
    `🚀 PathikForge backend running on port ${PORT}`
  );
});