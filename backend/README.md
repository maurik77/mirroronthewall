# Backend (Go)

This backend is a minimal Gin server that exposes `POST /api/generate`.

Features included in scaffold:
- Configuration via `viper` (reads `../config.yaml` or `backend/config.yaml`).
- Basic structured logging via `zerolog`.
- Single-operation enforcement using a `sync.Mutex`.
- `enrichPrompt()` to apply guardrails from `system_prompt`.
- `GenerateImage()` stub returning a placeholder — TODO: integrate Stable Diffusion.

Run (from repo root):

```
cd backend
go run .
```
