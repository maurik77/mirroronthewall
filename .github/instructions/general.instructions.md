---
applyTo: '**'
---
# instructions.md - GitHub Copilot Instructions for PosteImageGenerator Project

This file contains detailed instructions for GitHub Copilot in Visual Studio Code to generate code for the described application. Use these guidelines to ensure all generated code follows best practices for React TypeScript (frontend) and Go (backend).

## Project Overview
- **Project Name**: PosteImageGenerator (or similar, customizable).
- **Architecture**:
  - **Frontend**: React with TypeScript – handles UI, voice input, speech-to-text, processing status display, and image rendering.
  - **Backend**: Go – handles prompt enrichment with guardrails, image generation (via Stable Diffusion), and optional upload.
- **Main Flow**:
  1. User clicks a microphone icon in the frontend.
  2. User speaks; speech is converted to text **directly in the frontend** (to minimize network traffic). Prioritize OpenAI Whisper API for speech-to-text; fall back to Web Speech API if needed.
  3. The transcribed text is sent to the backend.
  4. Backend enriches the prompt with guardrails (content filtering, compliance with Poste Italiane standards). The system prompt and LLM secrets are loaded from configuration.
  5. Enriched prompt is passed to a fine-tuned Stable Diffusion model styled after Poste Italiane advertising campaigns. **Placeholder: Manual implementation required for Stable Diffusion invocation.**
  6. Generated image is returned to the frontend for display.
  7. Optional upload to office E-Paper or digital signage. **Placeholder: Manual implementation required.**
- **Non-Functional Requirements**:
  - Only **one generation operation at a time** is allowed. New requests must wait for the previous one to complete.
  - Frontend must clearly display the current processing status (e.g., "Listening...", "Transcribing...", "Processing prompt...", "Generating image...", "Complete", or error messages).
  - Secrets (OpenAI API key, LLM keys, etc.) and configuration (system prompt) must be loaded securely from environment variables or config files.
  - Backend must implement **observability with OpenTelemetry** (tracing, metrics, logs).

## Project Structure
- Root
  - `/frontend` – React TypeScript application
  - `/backend`   – Go application
  - `/shared`    – Optional shared types (JSON schemas, etc.)
  - `README.md`  – Project description, setup, and run instructions
  - `.gitignore` – Standard ignores for React and Go
  - `config.yaml` (example) – Backend configuration file (system prompt, etc.)

### Frontend (React + TypeScript)
- **Technologies**:
  - React 18+, TypeScript
  - Vite or Create React App
  - Key libraries: `react-icons` (microphone icon), `axios` (API calls), `react-toastify` (notifications), OpenAI SDK for Whisper (speech-to-text)
  - State management: React Hooks only (no Redux unless strictly needed)
- **Best Practices**:
  - Functional components with hooks
  - Strict TypeScript interfaces for props, state, and API contracts
  - ESLint (Airbnb or React recommended rules) + Prettier
  - Accessible UI (ARIA labels, keyboard navigation)
- **Key Components**:
  - `App.tsx` – Root component, manages global processing state
  - `VoiceInput.tsx` – Microphone button, speech-to-text logic (OpenAI Whisper priority, Web Speech API fallback), disables input while processing
  - `StatusIndicator.tsx` – Displays current status text and optional spinner
  - `ImageDisplay.tsx` – Shows generated image and final status
- **Speech-to-Text**:
  - Performed entirely client-side or via direct call to OpenAI Whisper API (send audio blob from browser).
  - API key loaded from `process.env.REACT_APP_OPENAI_API_KEY`.
- **Processing Flow**:
  - Use a state machine (enum: IDLE, LISTENING, TRANSCRIBING, PROCESSING, GENERATING, COMPLETE, ERROR).
  - Disable microphone and show status while `isProcessing === true`.
  - Optional: use polling or Server-Sent Events/WebSocket for backend progress updates.
- **Placeholder**:
  - Do not implement E-Paper upload logic. Leave a comment: `// TODO: Manually implement upload to E-Paper/digital signage`.

### Backend (Go)
- **Technologies**:
  - Go 1.21+
  - Web framework: Gin (lightweight and fast)
  - Configuration: Viper (supports YAML + environment variable overrides)
  - Logging: Zerolog
  - **Observability**: OpenTelemetry (tracing and metrics). Export traces to a compatible endpoint (e.g., Jaeger, OTLP collector) and expose Prometheus metrics.
- **Best Practices**:
  - Clean architecture (handlers → services → repositories if needed)
  - golangci-lint with standard rules
  - Structured error handling and logging
  - Naming: CamelCase for exported identifiers
- **Observability Requirements**:
  - Initialize OpenTelemetry tracer provider and meter provider in `main.go`.
  - Instrument HTTP handlers with OTel middleware (traces for each request).
  - Create spans for key operations: prompt enrichment, image generation call, upload (when implemented).
  - Expose basic metrics (request count, latency, errors) via `/metrics` endpoint (Prometheus format).
  - Propagate trace context correctly.
- **Configuration**:
  - Load system prompt and secrets via Viper (from `config.yaml` and/or environment variables).
  - Example keys: `system_prompt`, `openai_api_key` (if needed server-side), `llm_api_key`, `otel_exporter_otlp_endpoint`.
  - Support environment variable overrides (e.g., `SYSTEM_PROMPT`).
- **API Endpoints**:
  - `POST /api/generate` – Receives `{ "text": string }`, applies guardrails using configured system prompt, calls image generation (stub), returns `{ "imageUrl": string }`.
  - Use a global `sync.Mutex` or channel-based queue to enforce **one operation at a time**.
- **Guardrails**:
  - Function `enrichPrompt(text string) string` that prepends/appends the configured system prompt (e.g., "Generate a positive image compliant with Poste Italiane brand standards: ... Avoid violence, discrimination, etc.").
- **Placeholders**:
  - Stable Diffusion call: stub function returning placeholder image URL or error.
    ```go
    // TODO: Manually integrate Stable Diffusion LLM invocation
    func GenerateImage(prompt string) (string, error) { return "", nil }
    ```

    ```go
    // TODO: Manually implement upload to E-Paper or digital signage
    func UploadToDisplay(imagePath string) error { return nil }    
    ```

# General Copilot Rules

- Generate clean, modular, well-commented code.
- Follow language conventions (camelCase for TS/JS, CamelCase for Go).
- Add basic unit tests (Jest for frontend, Go testing package for backend).
- Minimize dependencies.
- Prioritize security: sanitize inputs, never hard-code secrets.
- Always leave clear TODO comments for manual implementation sections.
- Priority order: Correctness → Completeness → Performance.