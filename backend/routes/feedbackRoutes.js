import express from "express";
import Feedback from "../models/feedback.js";

const router = express.Router();


router.post("/feedback", async (req, res) => {

    try {

        const { name, rating, comments } = req.body;

        const feedback = new Feedback({
            name,
            rating,
            comments
        });

        await feedback.save();

        res.status(201).json({
            message: "Feedback saved successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: "Error saving feedback"
        });

    }

});



router.get("/feedback", async (req, res) => {

    try {

        const feedback = await Feedback.find();

        res.json(feedback);

    } catch (error) {

        res.status(500).json({
            message: "Error getting feedback"
        });

    }

});


export default router;