import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

console.log("API KEY:", process.env.GEMINI_API_KEY);
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const GEMINI_MODEL = "gemini-2.0-flash";

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

app.post("/api/chat", async (req, res) => {
    try {

        const { conversation } = req.body;

        const userMessage = conversation[0].text;

        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: userMessage
        });

        const text = response.text || "No response";

        res.json({ result: text });

    } catch (error) {
        console.error("GEMINI ERROR:", error);
        res.status(500).json({ error: error.message });
    }
});