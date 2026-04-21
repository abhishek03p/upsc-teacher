# 📚 UPSC Answer Evaluator - Documentation Index

Welcome to the UPSC Answer Evaluator project! This guide will help you navigate through all the documentation files.

## 🚀 Getting Started

### New to the project?
1. Start with **[README.md](README.md)** - Quick overview and setup
2. Follow **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Detailed step-by-step setup instructions
3. Use **[CHECKLIST.md](CHECKLIST.md)** - Pre-launch verification checklist

### Quick start?
1. Review **[README.md](README.md)** - 5-minute summary
2. Run `bash setup.sh` (Linux/Mac) or `setup.bat` (Windows)
3. Follow the on-screen instructions

## 📖 Documentation Files

### Core Documentation

| File | Purpose | Best For |
|------|---------|----------|
| [README.md](README.md) | Quick overview and project summary | First-time visitors |
| [SETUP_GUIDE.md](SETUP_GUIDE.md) | Complete setup instructions with explanations | Setting up development environment |
| [API.md](API.md) | Detailed API endpoint documentation | API integration and testing |
| [TECH_STACK.md](TECH_STACK.md) | Technology choices and architecture | Understanding the tech stack |
| [EXAMPLES.md](EXAMPLES.md) | Code examples and usage patterns | Learning the codebase |
| [SCRIPTS.md](SCRIPTS.md) | Available npm scripts and development commands | Running the application |
| [CHECKLIST.md](CHECKLIST.md) | Pre-launch and deployment checklist | Before going to production |

## 📁 Project Structure Overview

```
upsc-teacher/
├── backend/                    # Express.js backend
│   ├── routes/                 # API route definitions
│   ├── controllers/            # Request handlers
│   ├── services/               # Business logic (AI, OCR, DB)
│   ├── utils/                  # Helper functions and auth
│   ├── server.js               # Main server entry point
│   ├── package.json            # Backend dependencies
│   └── .env.example            # Environment template
│
├── frontend/                   # Next.js frontend
│   ├── app/                    # Next.js pages (App Router)
│   │   ├── page.js            # Login page (/)
│   │   ├── dashboard/page.js  # Main dashboard (/dashboard)
│   │   ├── layout.js          # Root layout
│   │   └── globals.css        # Global styles
│   ├── components/             # Reusable React components
│   │   └── Dashboard.js        # Main dashboard component
│   ├── lib/                    # Utility functions and API calls
│   │   ├── api.js             # API helper functions
│   │   ├── supabase.js        # Supabase client setup
│   │   └── config.js          # Frontend configuration
│   ├── package.json            # Frontend dependencies
│   └── .env.example            # Environment template
│
├── database/
│   └── schema.sql              # PostgreSQL schema for Supabase
│
└── Documentation Files:
    ├── README.md               # Project overview
    ├── SETUP_GUIDE.md         # Detailed setup instructions
    ├── API.md                 # API documentation
    ├── TECH_STACK.md          # Technology choices
    ├── EXAMPLES.md            # Code examples
    ├── SCRIPTS.md             # Available scripts
    ├── CHECKLIST.md           # Deployment checklist
    └── INDEX.md               # This file
```

## 🔍 Quick Navigation by Task

### I want to...

**...get started immediately**
→ [README.md](README.md) + run `setup.sh` or `setup.bat`

**...understand the technology choices**
→ [TECH_STACK.md](TECH_STACK.md)

**...set up development environment step-by-step**
→ [SETUP_GUIDE.md](SETUP_GUIDE.md)

**...understand the API endpoints**
→ [API.md](API.md)

**...see code examples**
→ [EXAMPLES.md](EXAMPLES.md)

**...deploy to production**
→ [CHECKLIST.md](CHECKLIST.md) → [SETUP_GUIDE.md](SETUP_GUIDE.md#deployment)

**...run the application**
→ [SCRIPTS.md](SCRIPTS.md)

**...troubleshoot issues**
→ [SETUP_GUIDE.md](SETUP_GUIDE.md#troubleshooting)

**...customize the evaluation logic**
→ `backend/services/evaluationService.js` + [EXAMPLES.md](EXAMPLES.md)

**...understand the project structure**
→ This file + file listing above

## 🛠️ Setup Scripts

### Automatic Setup (Recommended)
```bash
# Linux/Mac
bash setup.sh

# Windows
setup.bat

# or use Make
make setup
```

### Manual Setup
```bash
# Backend
cd backend
npm install
cp .env.example .env
npm run dev

# Frontend (in another terminal)
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

## 📋 Prerequisites Checklist

Before starting, you need:

- [ ] Node.js 16+ installed
- [ ] npm or yarn package manager
- [ ] Supabase account (free at supabase.com)
- [ ] Google OAuth credentials (from console.cloud.google.com)

## 🎯 Core Features

- ✅ **Authentication**: Google OAuth via Supabase
- ✅ **Answer Evaluation**: AI-powered scoring and feedback
- ✅ **Image Recognition**: OCR text extraction from handwritten answers
- ✅ **History Tracking**: Save and view past evaluations
- ✅ **Responsive UI**: Works on desktop and mobile

## 🚀 Deployment Options

### Frontend
- **Vercel** (Recommended for Next.js)
- Netlify
- GitHub Pages

### Backend
- **Railway** (Recommended for simplicity)
- Render
- AWS EC2 / Lightsail
- Google Cloud Run

See [SETUP_GUIDE.md](SETUP_GUIDE.md#deployment) for detailed instructions.

## 🆘 Common Issues

| Problem | Solution |
|---------|----------|
| "Node.js not found" | Install from nodejs.org |
| "Module not found" | Run `npm install` in the directory |
| "Port 5000/3000 already in use" | Change PORT in .env or kill the process |
| "Auth header missing" | Make sure you're signed in |
| "OCR is slow" | First run downloads model (~50MB), subsequent runs are faster |

See [SETUP_GUIDE.md](SETUP_GUIDE.md#troubleshooting) for more solutions.

## 📚 Learning Resources

- [Express.js Guide](https://expressjs.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Tailwind CSS Guide](https://tailwindcss.com/docs)
- [JavaScript.info](https://javascript.info/)

## 🤝 Contributing

Want to improve this project?

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Make your changes
4. Add/update documentation
5. Commit and push
6. Create a Pull Request

## 📝 License

MIT License - Feel free to use for your projects!

## 🎓 For UPSC Aspirants

This tool can help with:
- ✅ Self-evaluation of practice answers
- ✅ Understanding answer structure expectations
- ✅ Identifying weak areas (relevance, coverage, structure, examples)
- ✅ Tracking improvement over time
- ✅ Getting instant feedback (not replacing coaching)

Remember: This is a supplement to your preparation, not a replacement for proper coaching and practice!

## ❓ FAQ

**Q: Do I need to pay for Supabase?**
A: No, the free tier is generous and sufficient for this project.

**Q: Can I self-host Supabase?**
A: Yes, Supabase is open-source. See their self-hosting guide.

**Q: How do I integrate a real LLM API?**
A: Edit `backend/services/evaluationService.js` and see examples in [EXAMPLES.md](EXAMPLES.md).

**Q: Is TypeScript supported?**
A: Not in the starter template, but you can add it.

**Q: How do I handle more users?**
A: Supabase and Next.js/Express scale automatically. Add caching and CDN for performance.

---

**Last Updated**: April 22, 2026
**Version**: 1.0.0

For detailed information, please refer to the specific documentation files listed above.
