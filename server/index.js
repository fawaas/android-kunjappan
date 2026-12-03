import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import visitorRoutes from "./visitorRoutes.js";

const app = express();
const PORT = 3001;

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json({ limit: "8mb" }));
app.use(cookieParser());

app.use("/api/visitor", visitorRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "FullPP API is running!",
    status: "success",
  });
});

app.listen(PORT, "127.0.0.1", () => {
  console.log(`FullPP backend running at http://localhost:${PORT}`);
});
