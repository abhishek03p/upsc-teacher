# Technology Stack

## Overview

This project uses a modern, minimalist tech stack focused on rapid development and ease of deployment.

## Backend

### Core Framework
- **Node.js** (v16+) - JavaScript runtime
- **Express.js** (v4.18) - Lightweight web framework
- **npm** - Package manager

### Database & Authentication
- **Supabase** - PostgreSQL database + Authentication + Storage
  - Real-time databases
  - Row Level Security (RLS)
  - Built-in OAuth providers
  - RESTful API

### File Processing
- **Multer** (v1.4.5) - File upload middleware
- **Tesseract.js** (v5.0) - OCR for text extraction from images

### Utilities
- **CORS** (v2.8) - Cross-Origin Resource Sharing
- **dotenv** (v16) - Environment variable management

## Frontend

### Core Framework
- **Next.js** (v14) - React meta-framework
  - App Router (new routing system)
  - Server components
  - Built-in optimization
- **React** (v18.2) - UI library
- **npm** - Package manager

### Authentication & API
- **@supabase/supabase-js** (v2.38) - Supabase client library
- **axios** (v1.5) - HTTP client for API requests

### Styling
- **Tailwind CSS** (v3.3) - Utility-first CSS framework
- **PostCSS** (v8.4) - CSS processing
- **Autoprefixer** (v10.4) - Browser vendor prefixes

### Development Tools
- **ESLint** (v8.51) - Code linting
- **TypeScript definitions** (via tsconfig.json) - Type safety

## Development Setup

### Recommended Development Environment
- **OS**: macOS, Linux, or Windows (with WSL2 recommended)
- **IDE**: Visual Studio Code
- **Node.js**: 16.x or 18.x LTS
- **npm**: 8.x or 9.x

### Optional Tools
- **Postman** or **Insomnia** - API testing
- **Supabase CLI** - Local development
- **Git** - Version control

## Key Dependencies Explained

### Backend Dependencies

```json
{
  "express": "Web framework for routing and middleware",
  "cors": "Enable cross-origin requests",
  "dotenv": "Load environment variables",
  "@supabase/supabase-js": "Interact with Supabase",
  "multer": "Handle file uploads",
  "tesseract.js": "Optical Character Recognition"
}
```

### Frontend Dependencies

```json
{
  "next": "React framework with routing and optimization",
  "react": "UI library",
  "react-dom": "React DOM utilities",
  "@supabase/supabase-js": "Supabase client",
  "axios": "HTTP requests"
}
```

## Deployment Platforms

### Frontend
- **Vercel** (Recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **GitHub Pages** (with limitations)

### Backend
- **Railway** (Simple, free tier available)
- **Render** (formerly Render.com)
- **Heroku** (paid only now)
- **AWS EC2** / **Lightsail**
- **Google Cloud Run**
- **Azure App Service**

### Database & Auth
- **Supabase Cloud** (Hosted)
- **Vercel Storage** (PostgreSQL for Vercel deployments)

## Architecture Decision Rationale

### Why Node.js/Express?
- ✅ JavaScript everywhere (frontend & backend)
- ✅ Large ecosystem
- ✅ Quick to set up
- ✅ Good for real-time applications
- ✅ Easy deployment

### Why Next.js?
- ✅ Full-stack React framework
- ✅ App Router for modern routing
- ✅ Automatic code splitting
- ✅ Great for SEO
- ✅ Easy deployment on Vercel
- ✅ Built-in optimization

### Why Supabase?
- ✅ Open-source Firebase alternative
- ✅ PostgreSQL (ACID-compliant)
- ✅ Built-in Auth with OAuth
- ✅ Row-level security
- ✅ Generous free tier
- ✅ No vendor lock-in
- ✅ REST & Real-time APIs

### Why Tailwind CSS?
- ✅ Utility-first approach
- ✅ Responsive design built-in
- ✅ Smaller production bundles
- ✅ Rapid prototyping
- ✅ Customizable theme

### Why Tesseract.js?
- ✅ Pure JavaScript implementation
- ✅ No server dependency
- ✅ Works in browser and Node.js
- ✅ Good accuracy for printed text

## Performance Considerations

### Frontend Optimization
- Next.js Image optimization
- Code splitting per route
- CSS purging with Tailwind
- Lazy loading components
- Compression with gzip/brotli

### Backend Optimization
- Connection pooling via Supabase
- Caching with response headers
- Indexing on frequently queried fields
- Rate limiting (can be added)
- GZIP compression

### Database Optimization
- Indexes on `user_id` and `created_at`
- Row-level security for data isolation
- Pagination for history queries
- JSONB for flexible evaluation storage

## Security Features

- OAuth 2.0 (Google Sign-In)
- JWT tokens for API authentication
- Row-level security in database
- HTTPS for all communications
- Secure environment variables
- CORS protection
- File upload validation
- Input sanitization (in production)

## Scalability

- Supabase auto-scales PostgreSQL
- Stateless backend servers
- CDN via Vercel/Netlify
- Horizontal scaling possible
- Can add Redis caching if needed
- Can add API rate limiting

## Monitoring & Logging

### Recommended Tools (Not Included)
- **Sentry** - Error tracking
- **LogRocket** - Session replay
- **Datadog** - Performance monitoring
- **CloudWatch** - AWS monitoring
- **Supabase Dashboard** - Database monitoring

## What's NOT Included

❌ TypeScript (use for larger projects)  
❌ Docker (keep it simple)  
❌ GraphQL (REST is simpler)  
❌ State management (Context API is enough)  
❌ Complex caching (Redis, etc.)  
❌ Message queues (Bull, RabbitMQ)  
❌ Real-time subscriptions (not needed for MVP)  
❌ Search functionality (Algolia, Meilisearch)  

These can be added as the project grows!

## Maintenance & Updates

### Regular Updates
- Keep Next.js, React, and dependencies updated
- Security patches: Apply immediately
- Feature updates: Check every quarter
- Node.js LTS updates: Plan upgrades

### Dependency Management
- Use `npm audit` regularly
- Use `npm outdated` to check versions
- Consider using `npm ci` for production

## Related Resources

- [Express.js Documentation](https://expressjs.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Tesseract.js Documentation](https://github.com/naptha/tesseract.js)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

## License

MIT - Feel free to use for your projects
