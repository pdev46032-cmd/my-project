import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Check if API key is present
if (!process.env.GEMINI_API_KEY) {
    console.error("Error: GEMINI_API_KEY .env file mein nahi mili!");
    process.exit(1);
}

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

app.get("/", (req, res) => {
    res.send("Sarkari Yojana Saathi Gemini Backend is running!");
});

app.post("/api/chat", async (req, res) => {
    try {
        const { message, language } = req.body;

        if (!message || !message.trim()) {
            return res.status(400).json({
                error: "Message is required",
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `You are Sarkari Yojana Saathi, an Indian government schemes assistant.
Reply in this language: ${language || "Hindi"}.
Give simple and helpful information about Indian government schemes.
Never invent scheme details.

User question: ${message}`,
        });

        res.json({
            reply: response.text || "मुझे कोई जवाब नहीं मिला।",
        });
    } catch (error) {
        console.error("Gemini API Error:", error);

        res.status(500).json({
            error: "Gemini AI se response nahi mila. API key check karein.",
        });
    }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log("Gemini Backend running on port " + PORT);
});