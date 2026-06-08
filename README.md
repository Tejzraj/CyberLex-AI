# CyberLex AI

**CyberLex AI** is an industry-ready platform for cybercrime prevention, legal assistance, scam detection, OCR evidence analysis, and intelligent FIR generation.

## 🚀 Overview
CyberLex AI combines a modern React dashboard, a FastAPI backend, LangChain-based RAG retrieval, OCR evidence extraction, and legal compliance workflows to help users detect scams, extract evidence, and prepare professional complaints.

## 🧠 Architecture
- Frontend: React + Vite + TailwindCSS + Framer Motion
- Backend: FastAPI with JWT authentication and REST API routes
- AI: LangChain + FAISS semantic retrieval + OpenAI integration
- OCR: EasyOCR image/text extraction
- Storage: SQLite local database for user and chat history

## 📁 Folder Structure
```
CyberLex AI/
├── backend/
│   ├── app/
│   ├── routes/
│   ├── services/
│   ├── ai_modules/
│   ├── utils/
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── datasets/
├── docs/
├── screenshots/
├── demo/
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
└── .gitignore
```

## ✨ Key Features
- AI legal assistant for cybercrime and IT Act guidance
- Retrieval-Augmented Generation (RAG) over legal corpus
- Scam/phishing classification and fraud scoring
- OCR evidence analyzer for screenshots and scanned documents
- FIR / complaint report generation with DOCX/PDF export
- Modern SaaS dashboard with dark glassmorphism UI
- Multilingual support-ready architecture
- Voice input-ready frontend design

## 🛠 Installation
### Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
```
Update `.env` with your `OPENAI_API_KEY`, JWT secret, and frontend URL.

### Frontend
```bash
cd ../frontend
npm install
npm run dev
```

## 🔌 API Endpoints
- `POST /auth/register` — create a new user
- `POST /auth/token` — authenticate and receive JWT
- `POST /ai/chat` — send legal/cybercrime chat queries
- `GET /ai/legal-refresh` — refresh legal retrieval index
- `POST /scam/analyze` — analyze suspicious text and URLs
- `POST /ocr/upload` — upload evidence for OCR and scam analysis
- `POST /fir/generate` — generate FIR / complaint bundle

## 📦 Deployment
- Frontend: Vercel or Netlify
- Backend: Render, Fly.io, or Railway
- Use environment variables for API keys, database URL, and CORS origins

### Docker Deployment
Run these commands from the repository root:
```bash
docker compose build
docker compose up
```

The backend will be available at `http://localhost:8000` and the frontend at `http://localhost:4173`.

### Admin access
A default admin user is seeded on startup with:
- `ADMIN_EMAIL=admin@cyberlex.ai`
- `ADMIN_PASSWORD=CyberLexAdmin!23`

You can override these values via environment variables.

## 👨‍💻 Contribution
See `CONTRIBUTING.md` for development guidelines, branch strategy, and issue workflow.

## 📌 Future Scope
- Add JWT login and user roles (admin panel)
- Expand multilingual voice recording and translation
- Add heatmap analytics for cybercrime trends
- Implement MongoDB for scalable knowledge storage
- Connect legal database with official statutes and FIR templates
