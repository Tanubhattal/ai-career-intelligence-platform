# MindSeren AI – Mental Wellness Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-teal.svg)](https://opensource.org/licenses/MIT)
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI-green.svg)](https://fastapi.tiangolo.com/)
[![Next.js](https://img.shields.io/badge/Frontend-Next.js%2014-black.svg)](https://nextjs.org/)
[![Docker](https://img.shields.io/badge/Container-Docker-blue.svg)](https://www.docker.com/)

**MindSeren AI** is an enterprise-grade AI-powered mental wellness platform designed to enhance emotional well-being through multi-modal sentiment evaluation, dynamic activity recommendations, guided audio soundscapes, interactive CBT journaling, an empathetic AI Therapist chatbot ("Sereni AI"), gamified achievements, and comprehensive visual analytics.

---

## 🌟 Key Features

1. **Secure JWT Authentication & Onboarding**: Email/password registration, Google OAuth integration, and a 12-step wellness profile setup.
2. **AI Mood & Sentiment Detection**: Real-time NLP sentiment analysis, stress score calculation, non-medical burnout risk, and anxiety level tracking.
3. **Personalized Wellness Engine**: Dynamic generator producing 4-7-8 and Box Breathing exercises, customized meditation schedules, daily routines, focus intervals, sleep plans, digital detox windows, and yoga routines.
4. **AI Therapist Chatbot ("Sereni AI")**: Conversational assistant with emotional memory, therapeutic action triggers, non-medical disclaimer guardrails, and immediate 24/7 crisis helpline referral protocols.
5. **Guided Meditation & Ambient Audio Synth**: 5, 10, and 15-minute tracks with browser Web Audio API soundscapes (Forest Rain, Ocean Waves, Binaural Theta Beats).
6. **AI Journaling & Pattern Detection**: Rich text editor with automatic keyword extraction, executive summaries, positive habit identification, and negative cognitive pattern alerts.
7. **Gamification System**: Level progression (Novice to Zen Master), XP rewards, daily challenges, achievement badges, and a community leaderboard.
8. **Wellness Analytics & Export**: Interactive Recharts mood/stress timelines, monthly calendar heatmaps, and downloadable PDF/JSON reports.
9. **Admin Dashboard**: Comprehensive platform metrics, user registry management, and a meditation content publishing portal.

---

## 🛠 Tech Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS, Framer Motion, Recharts, Lucide React, Web Audio API.
- **Backend**: Python 3.10, FastAPI, SQLAlchemy ORM, Pydantic v2, PyJWT, Passlib (Bcrypt).
- **AI & NLP**: Scikit-Learn, NLTK/VADER, Sentence Transformers, Lexicon-assisted Heuristic Sentiment Scorer.
- **Database**: PostgreSQL (Production) / SQLite (Development Fallback).
- **Containerization**: Docker & Docker Compose.

---

## 🚀 Quick Start Guide

### 1. Running with Docker Compose (Recommended)

```bash
docker-compose up --build
```
- Frontend UI: `http://localhost:3000`
- Backend REST API Docs: `http://localhost:8000/docs`

### 2. Manual Local Development Setup

#### Backend Setup
```bash
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On Linux/macOS:
# source venv/bin/activate

pip install -r requirements.txt
python -m app.main
```

#### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

---

## 📚 Technical Documentation & Diagrams

Detailed system design docs are available in the [`docs/`](./docs) directory:
- 🏗 [System Architecture](./docs/SYSTEM_ARCHITECTURE.md)
- 🗄 [ER Diagram & Data Schemas](./docs/ER_DIAGRAM.md)
- 🔄 [User Flowchart](./docs/FLOWCHART.md)
- ⏱ [Sequence Diagram](./docs/SEQUENCE_DIAGRAM.md)
- 📐 [Class Diagram](./docs/CLASS_DIAGRAM.md)

---

## 📄 License
This project is licensed under the MIT License.
