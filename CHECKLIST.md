# UPSC Answer Evaluator - Project Checklist

## Pre-Launch Checklist

### Supabase Setup
- [ ] Create Supabase account at https://supabase.com
- [ ] Create a new project
- [ ] Get `SUPABASE_URL` from Settings → API
- [ ] Get `SUPABASE_KEY` (anon public key)
- [ ] Get `SUPABASE_SERVICE_ROLE_KEY` (keep secret!)
- [ ] Run SQL schema from `database/schema.sql`
- [ ] Enable Google OAuth in Authentication → Providers
- [ ] Get Google OAuth credentials from Google Cloud Console
- [ ] Add redirect URI: `http://localhost:3000` (dev) and production URL

### Google OAuth Setup
- [ ] Go to https://console.cloud.google.com
- [ ] Create OAuth 2.0 credentials (Desktop/Web application)
- [ ] Copy Client ID and Client Secret
- [ ] Add redirect URIs:
  - [ ] `http://localhost:3000/` (development)
  - [ ] `https://your-domain.com/` (production)
- [ ] Add to Supabase OAuth configuration

### Backend Setup
- [ ] Copy `backend/.env.example` to `backend/.env`
- [ ] Fill in all environment variables:
  - [ ] `SUPABASE_URL`
  - [ ] `SUPABASE_KEY`
  - [ ] `SUPABASE_SERVICE_ROLE_KEY`
  - [ ] `FRONTEND_URL` (for CORS)
  - [ ] `PORT`
- [ ] Run `cd backend && npm install`
- [ ] Test with `npm run dev` (should run on port 5000)
- [ ] Test health check: `curl http://localhost:5000/api/health`

### Frontend Setup
- [ ] Copy `frontend/.env.example` to `frontend/.env.local`
- [ ] Fill in all environment variables:
  - [ ] `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [ ] `NEXT_PUBLIC_API_URL`
- [ ] Run `cd frontend && npm install`
- [ ] Test with `npm run dev` (should run on port 3000)

### Local Testing
- [ ] Start backend server
- [ ] Start frontend server
- [ ] Open http://localhost:3000
- [ ] Sign in with Google
- [ ] Submit a test answer (text)
- [ ] Verify evaluation results are displayed
- [ ] Upload an image and test OCR
- [ ] Check evaluation history
- [ ] Test logout

### Code Quality
- [ ] Review backend code for security issues
- [ ] Review frontend code for XSS vulnerabilities
- [ ] Check for console errors/warnings
- [ ] Verify all required fields are validated
- [ ] Check error handling

### Documentation
- [ ] Update README.md with any custom changes
- [ ] Update .env.example files if needed
- [ ] Document any custom configurations
- [ ] Add comments to complex functions

### Before Deployment

#### Backend Deployment (Railway/Render)
- [ ] Create account on deployment platform
- [ ] Connect GitHub repository
- [ ] Set environment variables on platform
- [ ] Deploy backend
- [ ] Test API endpoints from production URL
- [ ] Enable auto-deployments from GitHub

#### Frontend Deployment (Vercel)
- [ ] Create account on Vercel
- [ ] Connect GitHub repository
- [ ] Set environment variables:
  - [ ] `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [ ] `NEXT_PUBLIC_API_URL` (production backend URL)
- [ ] Deploy frontend
- [ ] Test all features on production URL
- [ ] Enable auto-deployments from GitHub
- [ ] Set up custom domain (optional)

#### Google OAuth (Production)
- [ ] Get production domain from deployment
- [ ] Add to Google OAuth authorized redirect URIs
- [ ] Add to Supabase OAuth configuration
- [ ] Test login on production

#### Database (Supabase)
- [ ] Verify Supabase is pointing to correct project
- [ ] Backup data (optional)
- [ ] Monitor usage and errors in dashboard

### Production Checklist
- [ ] Set `NODE_ENV=production` in backend
- [ ] Enable HTTPS for all domains
- [ ] Test authentication flow end-to-end
- [ ] Test evaluation functionality
- [ ] Test OCR with various image types
- [ ] Test on multiple browsers (Chrome, Firefox, Safari, Edge)
- [ ] Test on mobile devices
- [ ] Check console for any errors
- [ ] Monitor error logs

### Monitoring & Maintenance
- [ ] Set up error tracking (optional: Sentry)
- [ ] Set up monitoring (optional: Datadog, CloudWatch)
- [ ] Plan backup strategy
- [ ] Plan scaling strategy
- [ ] Document runbook for common issues
- [ ] Set up uptime monitoring

### Future Enhancements
- [ ] Integrate real LLM API (OpenAI, Claude, etc.)
- [ ] Add email notifications
- [ ] Add user profile/settings
- [ ] Add admin dashboard
- [ ] Add analytics
- [ ] Add PDF export
- [ ] Add collaborative features
- [ ] Add payment integration (if monetizing)
- [ ] Add mobile app (React Native)
- [ ] Add webhook support
- [ ] Add API rate limiting
- [ ] Add caching layer (Redis)

## Helpful Links

- [Supabase Docs](https://supabase.com/docs)
- [Next.js Docs](https://nextjs.org/docs)
- [Express.js Docs](https://expressjs.com/)
- [Vercel Deployment](https://vercel.com/docs)
- [Railway Deployment](https://railway.app/docs)
- [Google Cloud Console](https://console.cloud.google.com)

## Quick Commands Reference

```bash
# Setup
bash setup.sh              # Automatic setup (Linux/Mac)
setup.bat                  # Automatic setup (Windows)

# Development
cd backend && npm run dev
cd frontend && npm run dev

# Production
cd backend && npm start
cd frontend && npm run build && npm start

# Clean
rm -rf node_modules       # Remove all node_modules
npm cache clean --force   # Clear npm cache
```
