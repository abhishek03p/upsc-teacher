# UPSC Answer Evaluation App - Full Stack Starter

An AI-powered answer evaluation system for UPSC exam preparation. Users can submit answers or upload handwritten images, and receive structured feedback on relevance, coverage, structure, and examples.

## Tech Stack

- **Backend**: Node.js + Express
- **Frontend**: Next.js (App Router)
- **Database/Auth/Storage**: Supabase
- **OCR**: Tesseract.js
- **Language**: JavaScript (no TypeScript)

## Features

✅ Google OAuth authentication via Supabase  
✅ Answer evaluation with AI-powered feedback  
✅ Handwritten answer recognition via OCR  
✅ Evaluation history tracking  
✅ Structured scoring (relevance, coverage, structure, examples)  
✅ Clean, responsive UI with Tailwind CSS  

## Project Structure

```
upsc-teacher/
├── backend/
│   ├── routes/              # API route handlers
│   ├── controllers/         # Business logic
│   ├── services/            # External integrations (Supabase, OCR, AI)
│   ├── utils/               # Helper functions
│   ├── server.js            # Main server entry point
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── app/                 # Next.js app router pages
│   ├── components/          # React components
│   ├── lib/                 # Utilities & API helpers
│   ├── public/              # Static assets
│   ├── package.json
│   └── .env.example
│
├── database/
│   └── schema.sql           # Supabase SQL schema
│
└── README.md
```

## Prerequisites

- Node.js 16+ and npm
- Supabase account (free tier works fine)
- Google OAuth credentials (for authentication)

## Setup Instructions

### 1. Supabase Setup

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Go to **Settings → API** to get your credentials:
   - `SUPABASE_URL`: Copy your project URL
   - `SUPABASE_KEY`: Copy your anon public key
   - `SUPABASE_SERVICE_ROLE_KEY`: Copy your service role key (keep this secret!)

4. Enable Google OAuth:
   - Go to **Authentication → Providers → Google**
   - Add your Google OAuth credentials (get from [Google Cloud Console](https://console.cloud.google.com))

5. Run the SQL schema:
   - Go to **SQL Editor** in Supabase dashboard
   - Create a new query and paste the contents of `database/schema.sql`
   - Run it to create the `answers` table and enable RLS

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env and add your Supabase credentials
# SUPABASE_URL=https://your-project.supabase.co
# SUPABASE_KEY=your_anon_key
# SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
# FRONTEND_URL=http://localhost:3000

# Start the server
npm run dev
# Server runs on http://localhost:5000
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env.local file
cp .env.example .env.local

# Edit .env.local with your Supabase credentials
# NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
# NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
# NEXT_PUBLIC_API_URL=http://localhost:5000

# Start the development server
npm run dev
# App runs on http://localhost:3000
```

### 4. Google OAuth Redirect URL

In [Google Cloud Console](https://console.cloud.google.com):
1. Go to **Credentials → OAuth 2.0 Client IDs**
2. Edit your OAuth client
3. Add authorized redirect URI: `http://localhost:3000` (for development)

## API Endpoints

### POST `/api/evaluate`
Evaluate an answer for a given question.

**Headers**: `Authorization: Bearer {token}`

**Request**:
```json
{
  "question": "Explain the Indian Constitution's Preamble",
  "answer": "The Preamble outlines the objectives..."
}
```

**Response**:
```json
{
  "id": "uuid",
  "evaluation": {
    "relevance": 85,
    "coverage": 78,
    "structure": 82,
    "examples": 75,
    "overall_score": 80,
    "feedback": "Good attempt. Consider adding more specific examples..."
  }
}
```

### POST `/api/upload`
Upload an image and extract text via OCR.

**Headers**: `Authorization: Bearer {token}`

**Request**: Form data with `image` file

**Response**:
```json
{
  "fileName": "answer.jpg",
  "extractedText": "The Constitution of India is the supreme law..."
}
```

### GET `/api/history`
Fetch evaluation history for the authenticated user.

**Headers**: `Authorization: Bearer {token}`

**Query Parameters**: `?limit=10` (default: 10)

**Response**:
```json
{
  "count": 5,
  "evaluations": [
    {
      "id": "uuid",
      "question": "...",
      "answer": "...",
      "evaluation_result": {...},
      "created_at": "2024-01-15T10:30:00Z"
    }
  ]
}
```

## How to Use

1. **Start Both Servers**:
   - Backend: `npm run dev` in `/backend`
   - Frontend: `npm run dev` in `/frontend`

2. **Open Browser**: http://localhost:3000

3. **Sign In**: Click "Sign in with Google"

4. **Submit Answer**:
   - Enter a UPSC question
   - Type your answer or upload an image
   - Click "Evaluate Answer"

5. **View Results**:
   - See scores for relevance, coverage, structure, and examples
   - Read AI-generated feedback
   - Check your history of evaluations

## Customization Guide

### AI Evaluation Service
The mock evaluation is in `backend/services/evaluationService.js`. To integrate a real LLM:

```javascript
// Replace mock evaluation with API call to OpenAI, Claude, etc.
const { Configuration, OpenAIApi } = require('openai');

const evaluateAnswer = async (question, answer) => {
  const openai = new OpenAIApi(new Configuration({
    apiKey: process.env.LLM_API_KEY,
  }));

  const response = await openai.createChatCompletion({
    model: "gpt-3.5-turbo",
    messages: [{
      role: "user",
      content: `Evaluate this UPSC answer: ${answer}`
    }],
  });

  // Parse response and structure as required
  return parseEvaluationResponse(response);
};
```

### Styling
- Using **Tailwind CSS** for utility-first styling
- Customize in `frontend/tailwind.config.js`
- Global styles in `frontend/app/globals.css`

### Add More Features
- **Email notifications**: Integrate SendGrid or similar
- **Answer templates**: Add sample answers in database
- **Leaderboard**: Create rankings based on evaluation scores
- **Export**: Generate PDF reports of evaluations
- **Collaborative**: Add peer review features

## Environment Variables

### Backend (.env)
```
SUPABASE_URL=
SUPABASE_KEY=
SUPABASE_SERVICE_ROLE_KEY=
PORT=5000
NODE_ENV=development
LLM_API_KEY=
LLM_MODEL=gpt-3.5-turbo
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env.local)
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## Troubleshooting

### "Authorization header missing"
- Ensure you're signed in
- Check that the auth token is being sent in the `Authorization` header

### "Image upload fails"
- Ensure the file is an image (PNG, JPG, GIF)
- File size should be under 10MB
- Tesseract.js may need time for first download (~50MB)

### "OCR is slow"
- First OCR call downloads Tesseract model (~50MB) - this is one-time
- Subsequent calls are faster
- For production, consider using cloud OCR services (Google Vision, AWS Textract)

### CORS errors
- Ensure `FRONTEND_URL` is set correctly in backend `.env`
- Frontend URL should match your deployment URL in production

## Deployment

### Vercel (Frontend)
```bash
# Push to GitHub
git push origin main

# Connect to Vercel and deploy
# Set environment variables in Vercel dashboard
```

### Railway/Render (Backend)
1. Push code to GitHub
2. Connect to Railway/Render
3. Set environment variables
4. Deploy

### Production Checklist
- [ ] Use production Supabase credentials
- [ ] Set `NODE_ENV=production`
- [ ] Implement rate limiting
- [ ] Add error logging (Sentry, LogRocket)
- [ ] Use real LLM API (not mock)
- [ ] Enable HTTPS
- [ ] Setup CORS for production domains
- [ ] Add input validation and sanitization

## Contributing

1. Create a feature branch
2. Make changes
3. Test locally
4. Submit a pull request

## License

MIT License - feel free to use this for your projects!

## Support

For issues or questions:
- Check the troubleshooting section
- Review Supabase documentation: https://supabase.com/docs
- Check Next.js docs: https://nextjs.org/docs
- Express documentation: https://expressjs.com/
