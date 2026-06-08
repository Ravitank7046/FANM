# Project: FS (FastAPI + Next.js Full-Stack)

## Project ka maksad
Ye project owner (Ravi) **FastAPI seekhne** ke liye bana raha hai.

## ⚠️ Important working agreement (AI model ke liye)

| Part | Kaun banayega | Notes |
|------|---------------|-------|
| **Backend** (`/Backend`) | **User khud** banayega | Learning purpose — FastAPI seekhne ke liye. |
| **Frontend** (`/Frontend`) | **User khud** banayega | User khud build karega. |

### Iska matlab
- **Pura project user khud likhega** (Backend + Frontend dono) — ye FastAPI/full-stack learning ke liye hai.
- AI ka role: **guide, review, aur debug** karna. Code khud na likhe jab tak user explicitly na bole.

## Tech Stack
- **Backend:** FastAPI + MongoDB Atlas (motor/pymongo), Pydantic v2, venv (`Backend/venv`)
- **Frontend:** (`/Frontend` khaali hai — user khud setup karega)

## Run commands
- Backend: `cd Backend && source venv/bin/activate && fastapi dev app.py` → http://127.0.0.1:8000 (docs `/docs`)

## Pending / TODO
- [ ] GitHub repo setup + remote push (gh CLI installed nahi hai — manually remote add karna hoga, neeche steps dekho)
- [ ] Frontend: user khud setup karega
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
