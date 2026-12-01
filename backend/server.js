import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import feedbackRoutes from "./routes/feedbackRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());



mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((error) => {
        console.log("MongoDB connection error:", error);
    });



app.use("/api", feedbackRoutes);



app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});