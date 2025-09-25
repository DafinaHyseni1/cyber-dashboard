import express from "express";
import cors from "cors";
import { resources } from "./data.js";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/api/resources", (req, res) => {
  res.json(resources);
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
