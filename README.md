# UPSC Answer Evaluator - Setup and Quick Start

## Overview

This is a full-stack application for AI-powered evaluation of UPSC exam answers. Users authenticate with Google, submit answers (text or handwritten images), and receive structured feedback.

## Quick Start (5 minutes)

### Prerequisites
- Node.js 16+
- Supabase account (free)
- Google OAuth credentials

### Step 1: Setup Supabase

1. Sign up at https://supabase.com
2. Create a new project
3. Go to **Settings → API** and copy:
   - Project URL
   - Anon key
   - Service role key

4. Enable Google OAuth in **Authentication → Providers**

5. Go to **SQL Editor** and run this:
```sql
CREATE TABLE answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  evaluation_result JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE answers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own evaluations"
  ON answers FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own evaluations"
  ON answers FOR INSERT WITH CHECK (auth.uid() = user_id);
```

### Step 2: Setup Backend

```bash
cd backend
npm install

# Create .env
echo "SUPABASE_URL=YOUR_URL
SUPABASE_KEY=YOUR_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_KEY
PORT=5000
FRONTEND_URL=http://localhost:3000" > .env

npm run dev
```

### Step 3: Setup Frontend

```bash
cd ../frontend
npm install

# Create .env.local
echo "NEXT_PUBLIC_SUPABASE_URL=YOUR_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_KEY
NEXT_PUBLIC_API_URL=http://localhost:5000" > .env.local

npm run dev
```

### Step 4: Open App

Visit http://localhost:3000 and sign in with Google!

## File Structure Quick Reference

```
backend/
  ├── server.js                 → Main server
  ├── routes/                   → API endpoints
  ├── controllers/              → Request handlers
  ├── services/                 → Business logic (Supabase, OCR, AI)
  └── utils/auth.js             → Auth middleware

frontend/
  ├── app/
  │   ├── page.js              → Login page
  │   ├── dashboard/page.js    → Main dashboard
  │   └── layout.js            → Root layout
  ├── components/Dashboard.js   → Dashboard UI
  ├── lib/api.js               → API helpers
  └── globals.css              → Styling
```

## API Quick Reference

```bash
# Evaluate answer
curl -X POST http://localhost:5000/api/evaluate \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"question":"Q","answer":"A"}'

# Upload image
curl -X POST http://localhost:5000/api/upload \
  -H "Authorization: Bearer TOKEN" \
  -F "image=@image.jpg"

# Get history
curl -X GET http://localhost:5000/api/history \
  -H "Authorization: Bearer TOKEN"
```

## Key Features

✅ Google OAuth login  
✅ Answer evaluation with scores  
✅ Handwritten answer OCR  
✅ Evaluation history  
✅ Responsive UI  

## Next Steps

1. **Customize Scoring**: Edit `backend/services/evaluationService.js`
2. **Connect Real LLM**: Replace mock evaluation with OpenAI/Claude API
3. **Deploy**: Push to Vercel (frontend) and Railway/Render (backend)
4. **Add Features**: Email notifications, leaderboards, PDFs, etc.

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Auth header missing" | Make sure you're logged in |
| "OCR is slow" | First run downloads model (~50MB), caches after |
| CORS errors | Check `FRONTEND_URL` in backend `.env` |
| Image upload fails | Check file size (<10MB) and format |

## See Also

- Full setup guide: [SETUP_GUIDE.md](SETUP_GUIDE.md)
- Supabase docs: https://supabase.com/docs
- Next.js docs: https://nextjs.org/docs
- Express docs: https://expressjs.com/
