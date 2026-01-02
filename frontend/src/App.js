import "./app.css";
import ReactMarkdown from "react-markdown";
import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [step, setStep] = useState(1);

  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");

  const [userInput, setUserInput] = useState("");
  const [response, setResponse] = useState("");
  const [doctor, setDoctor] = useState("");

  const [language, setLanguage] = useState("ta-IN");
  const [isListening, setIsListening] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeField, setActiveField] = useState("");
  const recognitionRef = React.useRef(null);
  const activeFieldRef = React.useRef("");



  // 🎤 Speech Recognition Setup
  useEffect(() => {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Use Chrome browser");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    console.log("🎤", transcript);

    switch (activeFieldRef.current) {
      case "name":
        setPatientName(transcript);
        break;
      case "age":
        setAge(transcript);
        break;
      case "gender":
        setGender(transcript);
        break;
      case "symptoms":
        setUserInput(transcript);
        break;
      default:
        console.log("No active field");
    }

    setIsListening(false);
  };

  recognition.onerror = () => setIsListening(false);
  recognition.onend = () => setIsListening(false);

  recognitionRef.current = recognition;
}, []);

useEffect(() => {
  if (recognitionRef.current) {
    recognitionRef.current.lang = language;
  }
}, [language]);


  // 🎤 Start Listening
  const startListening = () => {
  const recognition = recognitionRef.current;
  if (!recognition || isListening) return;

  if (!activeFieldRef.current) {
    alert(
      language === "ta-IN"
        ? "முதலில் புலத்தை தேர்வு செய்யுங்கள்"
        : "Select a field first"
    );
    return;
  }

  try {
    setIsListening(true);
    recognition.start();
  } catch {
    setIsListening(false);
  }
};


  // 🤖 Ask AI
  const askAI = async () => {
    if (!userInput.trim()) return;

    setLoading(true);
    setResponse("");
    setDoctor("");

    try {
      const res = await axios.post("http://localhost:5000/api/chat", {
        name: patientName,
        age: age,
        gender: gender,
        message: userInput,
        language: language,
      });

      setResponse(res.data.doctor);
      setDoctor(
  language === "ta-IN"
    ? res.data.doctorTa
    : res.data.doctor
);

    } catch (err) {
      setResponse(
        language === "ta-IN"
          ? "AI சேவை கிடைக்கவில்லை"
          : "AI service unavailable"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h2>🩺 MedSync – Health Assistant</h2>

      {/* 🌐 Language */}
      <div className="language-select">
        <label>🌐 Language:</label>
        <select value={language} onChange={(e) => setLanguage(e.target.value)}>
          <option value="ta-IN">தமிழ்</option>
          <option value="en-US">English</option>
        </select>
      </div>

      {/* ================= STEP 1 ================= */}
      {step === 1 && (
        <>
          <p className="description">
            {language === "ta-IN"
              ? "உங்கள் விவரங்களை தட்டச்சு செய்யவோ அல்லது பேசவோ செய்யுங்கள்"
              : "Enter or speak patient details"}
          </p>

          <div className="patient-form">
            <input
  type="text"
  placeholder="பெயர்"
  value={patientName}
  onFocus={() => (activeFieldRef.current = "name")}
  onChange={(e) => setPatientName(e.target.value)}
/>

<input
  type="text"
  placeholder="வயது"
  value={age}
  onFocus={() => (activeFieldRef.current = "age")}
  onChange={(e) => setAge(e.target.value)}
/>

<input
  type="text"
  placeholder="பாலினம்"
  value={gender}
  onFocus={() => (activeFieldRef.current = "gender")}
  onChange={(e) => setGender(e.target.value)}
/>

          </div>

          <div className="button-row">
            <button
  className="speak-btn"
  onClick={startListening}
  disabled={isListening}
>
  {isListening
    ? language === "ta-IN"
      ? "🎙️ கேட்கிறது..."
      : "🎙️ Listening..."
    : language === "ta-IN"
    ? "🎤 பேசுங்கள்"
    : "🎤 Speak"}
</button>


            <button
              className="ask-btn"
              disabled={!patientName || !age || !gender}
              onClick={() => setStep(2)}
            >
              {language === "ta-IN" ? "அடுத்தது" : "Next"}
            </button>
          </div>
        </>
      )}

      {/* ================= STEP 2 ================= */}
      {step === 2 && (
        <>
          <p className="description">
            {language === "ta-IN"
              ? "உங்கள் உடல் குறைபாடுகளை பேசவோ அல்லது தட்டச்சு செய்யவோ செய்யுங்கள்"
              : "Speak or type your symptoms"}
          </p>

          <textarea
  rows="4"
  value={userInput}
  onFocus={() => (activeFieldRef.current = "symptoms")}
  onChange={(e) => setUserInput(e.target.value)}
/>


          <div className="button-row">
            <button
  className="speak-btn"
  onClick={startListening}
  disabled={isListening}
>
  {isListening
    ? language === "ta-IN"
      ? "🎙️ கேட்கிறது..."
      : "🎙️ Listening..."
    : language === "ta-IN"
    ? "🎤 பேசுங்கள்"
    : "🎤 Speak"}
</button>


            <button
              className="ask-btn"
              disabled={loading || !userInput}
              onClick={askAI}
            >
              {loading
                ? language === "ta-IN"
                  ? "சிந்திக்கிறது..."
                  : "Thinking..."
                : language === "ta-IN"
                ? "AI-யிடம் கேளுங்கள்"
                : "Ask AI"}
            </button>
          </div>
        </>
      )}

      {/* ================= RESPONSE ================= */}
      {response && (
        <div className="response-card">

          {doctor && (
            <p className="doctor">
              🩺{" "}
              {language === "ta-IN"
                ? `பரிந்துரைக்கப்படும் மருத்துவர்: ${doctor}`
                : `Recommended Doctor: ${doctor}`}
            </p>
          )}

          {doctor && (
            <button
              className="video-btn"
              onClick={() =>
                window.open(
                  "https://meet.jit.si/MedSyncDoctorConsult",
                  "_blank"
                )
              }
            >
              📹{" "}
              {language === "ta-IN"
                ? "மருத்துவரை அணுகவும்"
                : "Consult Doctor"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
