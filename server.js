import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import mongoose from "mongoose";
import cors from "cors";
import noteRoutes from "./routes/noteRoutes.js";

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

const app = express();
app.use(express.json());
app.use(cors());
app.use("/api/notes", noteRoutes);
app.use("/api/auth", authRoutes);
app.listen(process.env.PORT, () =>
    console.log(`server running di http://localhost:${process.env.PORT}`)
);