import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-3-pro-preview " });

app.get("/", (req, res) => {
  res.send("✅ MedSync backend running with Google Gemini AI");
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message, language } = req.body;

    // 🔹 GEMINI AI RESPONSE
    const model = genAI.getGenerativeModel({ model: "gemini-3-pro-preview" });

const triagePrompt = `
Based on the following symptoms,
choose the MOST APPROPRIATE medical specialist.

Respond with ONLY ONE of these exact words:
General Physician, Cardiologist, Neurologist,
Pulmonologist, Orthopedic, Dermatologist, Gastroenterologist.

Symptoms: ${message}
`;
const doctorMapTa = {
  "General Physician": "பொது மருத்துவர்",
  "Cardiologist": "இதய நிபுணர்",
  "Neurologist": "நரம்பியல் நிபுணர்",
  "Pulmonologist": "நுரையீரல் நிபுணர்",
  "Orthopedic": "எலும்பியல் நிபுணர்",
  "Dermatologist": "தோல் நிபுணர்",
  "Gastroenterologist": "வயிற்று நிபுணர்"
};

const result = await model.generateContent(triagePrompt);
const doctorAI = result.response.text().trim();
const doctorTa = doctorMapTa[doctorAI] || "பொது மருத்துவர்";

res.json({
  doctor: doctorAI,
  doctorTa: doctorTa
});


  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI service unavailable" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend running at http://localhost:${PORT}`);
});
