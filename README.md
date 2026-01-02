## MedSync – Voice-First Telemedicine Platform

MedSync is a voice-first telemedicine web application designed to improve healthcare access for rural and elderly populations, especially users with low digital literacy.
The platform enables patients to interact using Tamil or English voice, receive AI-assisted doctor specialization recommendations, and connect directly with doctors through browser-based video consultation.

"If you can speak, you can access healthcare."

## Problem Statement

Rural communities face significant barriers in accessing quality healthcare due to:

- Shortage of doctors and specialists
- Geographic isolation
- Low digital and smartphone literacy
- Difficulty using text-based telemedicine applications

Existing telemedicine platforms assume that users can read, type, and navigate mobile apps — which excludes many elderly and rural users.

## Solution Overview

MedSync addresses this gap by introducing a voice-first, browser-based telemedicine system that:

- Allows users to speak instead of type
- Supports Tamil and English
- Uses AI only for safe specialist triaging
- Enables direct video consultation without app installation

The system is designed to be simple, inclusive, and ethically responsible.

## Key Features

- Voice-First Interaction
Users can enter patient details and symptoms using speech.

- Tamil & English Support
Native language interaction for better accessibility.

- AI-Assisted Doctor Recommendation
AI is used strictly to identify the appropriate medical specialist, not for diagnosis or treatment.

- Instant Video Consultation
Browser-based doctor consultation using WebRTC (no app required).

- Elderly-Friendly UI
Minimal steps, clear flow, and low cognitive load.

## How It Works

- Patient Details
User provides name, age, and gender (voice or text).

- Symptom Collection
User describes symptoms using voice in Tamil or English.

- AI Triage
AI analyzes symptoms to recommend the appropriate doctor specialization.

- Doctor Consultation
User initiates a live video call with the recommended doctor.

## Tech Stack

Frontend
- React.js
- HTML5, CSS3
- Web Speech API (Speech Recognition)

Backend
- Node.js
- Express.js
- Google Gemini API (for specialist triage)

Communication
- Jitsi Meet (WebRTC video consultation)
- REST APIs (Axios)

## Responsible AI Usage

MedSync follows ethical AI principles:

- No AI-generated medical advice
- No diagnosis or prescription by AI
- AI used only for specialist triaging
- All medical decisions handled by licensed doctors

## Future Scope

- Integration with ABDM / FHIR-compatible EHR systems
- SMS / WhatsApp follow-ups for prescriptions
- Support for more regional languages
- Deployment in government PHCs and telemedicine programs
- AI enhancement for regional dialect understanding

## Use Case Impact

- Empowers elderly users to access healthcare independently
- Reduces unnecessary travel to distant hospitals
- Optimizes doctor workload through better triaging
- Makes telemedicine truly inclusive for rural populations

## Team & Hackathon

This project was developed as part of a 24-hour online hackathon conducted by IIT Karagpur Alumini Group, in association with SSN University Chennai, focusing on open innovation and social impact.

Open: http://localhost:3000
