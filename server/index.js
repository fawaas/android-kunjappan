/* global process */

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import visitorRoutes from "./visitorRoutes.js";

const app = express();

const PORT = process.env.PORT || 3001;

const allowedOrigins = [
  "http://localhost:5173",
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  }),
);

app.use(express.json({ limit: "8mb" }));
app.use(cookieParser());

app.use("/api/visitor", visitorRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Android Kunjappan API is running!",
    status: "success",
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Android Kunjappan API running on port ${PORT}`);
});
