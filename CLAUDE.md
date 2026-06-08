# Project: FS (FastAPI + Next.js Full-Stack)

## Project ka maksad
Ye project owner (Ravi) **FastAPI seekhne** ke liye bana raha hai.

## ⚠️ Important working agreement (AI model ke liye)

| Part | Kaun banayega | Notes |
|------|---------------|-------|
| **Backend** (`/Backend`) | **User khud** banayega | Ye learning purpose hai — FastAPI seekhne ke liye. AI sirf review/debug/guide kare, code khud na likhe jab tak user explicitly na bole. |
| **Frontend** (`/Frontend`) | **AI model poora banayega** | User isme kuch nahi likhega. AI ko complete frontend khud build karna hai (pages, components, API integration, styling — sab kuch). |

### Iska matlab
- **Frontend** ke liye: AI proactively poora kaam kare — user se chhoti-chhoti permission na maange, complete cheez bana ke de.
- **Backend** ke liye: AI guide/review kare, par code user khud likhega (learning). Sirf jab user bole tab hi backend code edit karo.

## Tech Stack
- **Backend:** FastAPI + MongoDB Atlas (motor/pymongo), Pydantic v2, venv (`Backend/venv`)
- **Frontend:** Next.js 16 (App Router, `src/` dir), React 19, Tailwind CSS v4, TypeScript

## Run commands
- Backend: `cd Backend && source venv/bin/activate && fastapi dev app.py` → http://127.0.0.1:8000 (docs `/docs`)
- Frontend: `cd Frontend && npm run dev` → http://localhost:3000

## Pending / TODO
- [ ] GitHub repo setup + remote push (gh CLI installed nahi hai — manually remote add karna hoga, neeche steps dekho)
- [ ] Frontend: register/login pages + backend API (`http://127.0.0.1:8000`) se connect karna
- [ ] Backend: password hashing + actual DB save (async motor ke saath `async/await`)

## GitHub setup (ghar pe karna hai)
Git locally init ho chuka hai with `.gitignore` aur initial commit. GitHub pe push karne ke liye:

```bash
cd /home/codeexp/Desktop/FS
# 1. GitHub.com pe ek naya empty repo banao (README ke bina), e.g. "FS"
# 2. Phir:
git remote add origin https://github.com/<USERNAME>/<REPO>.git
git branch -M main
git push -u origin main
```

(Ya `gh` CLI install karke: `sudo apt install gh && gh auth login && gh repo create`)
