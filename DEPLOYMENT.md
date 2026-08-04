# MindSeren AI – Production Deployment Guide

This guide provides step-by-step instructions to deploy **MindSeren AI** to production using **Vercel** (Frontend) and **Render** / **Railway** (Backend).

---

## 🚀 Strategy 1: Vercel (Frontend) + Render (Backend) [Recommended]

### Part 1: Deploy Backend to Render.com
1. Sign in to [Render.com](https://render.com/) with your GitHub account.
2. Click **New +** ➔ **Web Service**.
3. Select your repository: `Tanubhattal/mindseren-ai`.
4. Fill in the build & deploy configuration:
   - **Root Directory**: `backend`
   - **Runtime**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5. Environment Variables:
   - `SECRET_KEY`: `your_random_production_secret_key`
   - `DATABASE_URL`: `sqlite:///./mindseren.db` (or your PostgreSQL URI)
6. Click **Create Web Service**. Note your backend production URL (e.g. `https://mindseren-api.onrender.com`).

---

### Part 2: Deploy Frontend to Vercel
1. Sign in to [Vercel.com](https://vercel.com/) with your GitHub account.
2. Click **Add New...** ➔ **Project**.
3. Import `Tanubhattal/mindseren-ai`.
4. Configure build settings:
   - **Root Directory**: Select `frontend`
   - **Framework Preset**: `Next.js`
   - **Environment Variables**:
     - `NEXT_PUBLIC_API_URL`: `https://mindseren-api.onrender.com/api/v1` (replace with your Render backend URL)
5. Click **Deploy**. Your frontend will be live on Vercel (e.g., `https://mindseren-ai.vercel.app`).

---

## 🐳 Strategy 2: Single-Server Docker Deployment (AWS EC2 / DigitalOcean / Railway)

If deploying to a VPS (Ubuntu / Linux) with Docker installed:

```bash
# 1. Clone repository
git clone https://github.com/Tanubhattal/mindseren-ai.git
cd mindseren-ai

# 2. Launch containerized services
docker-compose up --build -d

# 3. Verify running containers
docker-compose ps
```
- Frontend UI will run on `http://YOUR_SERVER_IP:3000`
- Backend API will run on `http://YOUR_SERVER_IP:8000/docs`
