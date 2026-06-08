# CyberLex AI Architecture

## System Overview
CyberLex AI is architected as a modular full-stack platform that separates the frontend experience from backend AI services and data storage.

## Components
- **Frontend**: React + Vite + TailwindCSS, delivering a modern SaaS dashboard with animations, chat interface, evidence upload, and analytics.
- **Backend**: FastAPI application exposing REST endpoints for authentication, chat, OCR, scam detection, and FIR generation.
- **AI Modules**: LangChain RAG pipeline, FAISS semantic retrieval, OCR extraction with EasyOCR, and OpenAI/Gemini integration.
- **Data Storage**: SQLite for users and chat history, plus local legal corpus storage and vector index.

## Feature Services
- `auth`: JWT login/register
- `ai/chat`: context-aware legal chatbot
- `scam/analyze`: phishing and fraud probability scoring
- `ocr/upload`: evidence extraction and summarization
- `fir/generate`: professional complaint report generation

## Deployment Targets
- Frontend: Vercel or Netlify
- Backend: Render, Railway, or Fly.io
- CDN for assets and HTTPS for secure AI API usage
