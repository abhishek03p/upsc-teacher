# 🎯 UPSC Answer Evaluator - Quick Reference Card

## 📋 Setup Cheat Sheet

### Prerequisites
```
✓ Node.js 16+
✓ npm 8+
✓ Supabase account (free)
✓ Google OAuth credentials
```

### 30-Second Setup
```bash
bash setup.sh                    # Auto setup
# Edit backend/.env
# Edit frontend/.env.local
cd backend && npm run dev        # Terminal 1
cd frontend && npm run dev       # Terminal 2
# Open http://localhost:3000
```

## 🔧 Common Commands

### Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run linter
```

### Useful Curl Commands
```bash
# Health check
curl http://localhost:5000/api/health

# Evaluate answer
curl -X POST http://localhost:5000/api/evaluate \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"question":"Q","answer":"A"}'

# Get history
curl http://localhost:5000/api/history \
  -H "Authorization: Bearer TOKEN"
```

## 🗂️ File Location Guide

### Backend
```
backend/
├── server.js              ← Main entry point
├── routes/                ← API endpoints
├── controllers/           ← Request handlers
├── services/              ← Business logic
├── utils/                 ← Utilities
└── .env                   ← Your secrets!
```

### Frontend
```
frontend/
├── app/
│   ├── page.js           ← Login page
│   └── dashboard/page.js ← Main dashboard
├── components/Dashboard  ← UI component
├── lib/                  ← Utilities
└── .env.local            ← Your secrets!
```

## 🔌 API Quick Reference

| Endpoint | Method | Auth | Purpose |
|----------|--------|------|---------|
| `/api/health` | GET | No | Check if server is up |
| `/api/evaluate` | POST | Yes | Evaluate answer |
| `/api/upload` | POST | Yes | Upload image & extract text |
| `/api/history` | GET | Yes | Get past evaluations |

### Request/Response Example

**POST /api/evaluate**
```json
Request:
{
  "question": "What is the Preamble?",
  "answer": "The Preamble outlines..."
}

Response:
{
  "id": "uuid...",
  "evaluation": {
    "relevance": 85,
    "coverage": 78,
    "structure": 82,
    "examples": 75,
    "overall_score": 80,
    "feedback": "..."
  }
}
```

## 📝 Environment Variables

### Backend (.env)
```
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_key
PORT=5000
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env.local)
```
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## 🎨 Customization Hotspots

### Change Evaluation Scores
```
backend/services/evaluationService.js
→ evaluateAnswer() function
```

### Change UI Theme
```
frontend/tailwind.config.js
→ theme.extend section
```

### Change Score Metrics
```
frontend/lib/config.js
→ EVALUATION_METRICS object
```

### Add New API Route
```
1. Create file: backend/routes/newRoute.js
2. Create file: backend/controllers/newController.js
3. Register in: backend/server.js
```

## 🚀 Deployment Quick Links

### Frontend (Vercel)
1. Push to GitHub
2. Connect to Vercel
3. Set env vars in Vercel dashboard
4. Deploy!

### Backend (Railway)
1. Push to GitHub
2. Connect to Railway
3. Set env vars in Railway dashboard
4. Deploy!

## ❌ Common Errors & Fixes

| Error | Fix |
|-------|-----|
| `Node not found` | Install Node.js from nodejs.org |
| `Port 5000 in use` | `lsof -i :5000` then `kill -9 PID` |
| `Auth failed` | Check SUPABASE_URL and SUPABASE_KEY |
| `OCR slow` | First run is slow (~50MB download), cache after |
| `CORS error` | Check FRONTEND_URL in backend/.env |

## 📊 Project Structure at a Glance

```
Backend (Express)
├── Request → Route
├── Route → Controller
├── Controller → Service
└── Service → Database/External

Frontend (Next.js)
├── Pages (app/)
├── Components
├── Utilities (lib/)
└── Styling (Tailwind)
```

## 🔐 Authentication Flow

```
1. User clicks "Sign in with Google"
   ↓
2. Redirected to Google OAuth
   ↓
3. Google returns token to Supabase
   ↓
4. Supabase creates session
   ↓
5. Frontend stores access token
   ↓
6. Send token in Authorization header
   ↓
7. Backend verifies with Supabase
   ↓
8. Allowed access to API
```

## 📱 Response Codes

```
200 ✓ Success
201 ✓ Created
400 ✗ Bad Request (invalid input)
401 ✗ Unauthorized (missing/invalid token)
404 ✗ Not Found (resource doesn't exist)
500 ✗ Server Error
```

## 🧪 Test Checklist

- [ ] Sign in works
- [ ] Can type and submit answer
- [ ] Evaluation shows scores
- [ ] Can upload image
- [ ] OCR extracts text
- [ ] History shows past evaluations
- [ ] Logout works
- [ ] No console errors
- [ ] Responsive on mobile

## 📚 Documentation Map

```
Start here → README.md
Need setup? → SETUP_GUIDE.md
Want API info? → API.md
Lost? → INDEX.md
Deploying? → CHECKLIST.md
Need examples? → EXAMPLES.md
```

## 🛠️ Debug Mode

### Backend
```bash
DEBUG=* npm run dev    # Verbose logging
```

### Frontend
```bash
npm run dev -- --debug # Debug output
# Also: Open DevTools (F12) → Console tab
```

## 🌍 Useful URLs

```
Local Dev
├── Frontend: http://localhost:3000
├── Backend: http://localhost:5000
└── Health: http://localhost:5000/api/health

Services
├── Supabase: https://supabase.com
├── Vercel: https://vercel.com
├── Railway: https://railway.app
└── Google Cloud: https://console.cloud.google.com
```

## ✅ Before Production

- [ ] Change environment variables
- [ ] Update Google OAuth redirect URLs
- [ ] Test all features
- [ ] Enable database backups
- [ ] Set up error tracking
- [ ] Configure email alerts
- [ ] Test on multiple browsers
- [ ] Update README with your domain

## 🎓 Quick Learning Path

1. **Hour 1**: Setup and run locally
2. **Hour 2**: Understand file structure
3. **Hour 3**: Modify evaluation logic
4. **Hour 4**: Add new feature
5. **Hour 5**: Deploy to production

## 💡 Pro Tips

- Use `console.log()` for debugging
- Check browser console (F12) for errors
- Use `curl` to test API endpoints
- Read error messages carefully
- Check environment variables first
- Restart servers after env changes
- Use `.env.local` (not in git) for secrets
- Keep `.env.example` updated

## 📞 Quick Help

**Something broken?**
1. Check the error message
2. Look in SETUP_GUIDE.md troubleshooting
3. Verify environment variables
4. Restart both servers
5. Clear browser cache (Ctrl+Shift+Del)

**Want to learn?**
1. Read the relevant documentation
2. Check code examples in EXAMPLES.md
3. Inspect browser DevTools (F12)
4. Look at GitHub issues/discussions

---

**Print this page for quick reference!**
Last updated: April 22, 2026
