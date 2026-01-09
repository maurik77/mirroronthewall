# Frontend (React + TypeScript) skeleton

This directory contains a minimal Vite + React + TypeScript skeleton with key components planned:
- `VoiceInput` (microphone, speech-to-text)
- `StatusIndicator` (processing status)
- `ImageDisplay` (show generated image)

To finish the frontend locally:

1. cd frontend
2. npm install
3. npm run dev

Notes:
- Speech-to-text should prefer OpenAI Whisper API, falling back to Web Speech API.
- Store API key in `REACT_APP_OPENAI_API_KEY` for Whisper usage.
