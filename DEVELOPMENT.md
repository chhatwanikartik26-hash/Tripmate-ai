# TripMate AI - Development Guide

## Setup & Configuration

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account (free tier available)
- Google Gemini API key

### Environment Variables (.env.local)

```
VITE_GEMINI_API_KEY=your_gemini_api_key_here
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_key_here
GEMINI_API_KEY=your_gemini_api_key_here
```

**Get your keys:**
- **Gemini API**: https://makersuite.google.com/app/apikey
- **Supabase**: https://app.supabase.com → Your Project → API Settings

### Installation

```bash
npm install
```

This installs:
- React 19, React Router, React Hot Toast
- Supabase client
- Axios
- Vite + Tailwind CSS
- Express & CORS (dev server)

## Development

### Running the Full Development Stack

The app requires:
1. **Vite dev server** (React app at localhost:5173)
2. **Express API server** (Node API at localhost:3001)

**Option 1: Single command (runs both)**
```bash
npm run dev
```

**Option 2: Run separately in different terminals**

Terminal 1 - Start API server:
```bash
npm run dev:api
```

Terminal 2 - Start Vite dev server:
```bash
npm run dev:vite
```

### Architecture

```
TripMate AI
├── Frontend (React 19 + Vite)
│   ├── Pages (LandingPage, Dashboard, CreateTrip, etc.)
│   ├── Components (Button, Modal, TripCard, etc.)
│   ├── Services (Supabase direct + axios for API)
│   └── Hooks (useAuth, useTrips)
│
├── Dev API Server (Express on :3001)
│   ├── POST /generate-trip (Gemini integration)
│   └── Proxied through Vite to /api/*
│
└── Supabase Backend
    ├── Authentication
    ├── Trip data (RLS policies)
    └── User profiles
```

### How Requests Flow

1. **React Component** → calls `generateTrip()`
2. **aiService.js** → makes POST to `/api/generate-trip`
3. **Vite Proxy** → forwards to `http://localhost:3001/generate-trip`
4. **Express Server** → calls Gemini API
5. **Response** → returns itinerary JSON
6. **UI** → displays result with Loader + clay-card animation

## API Endpoints

### Generate Trip (Dev)
- **URL**: `POST /api/generate-trip`
- **Payload**:
  ```json
  {
    "destination": "Tokyo",
    "days": 5,
    "budget": 1500,
    "interests": "Food, Culture, Museums"
  }
  ```
- **Response**:
  ```json
  {
    "itinerary": "Trip Summary:\n- Perfect 5-day Japan experience...\n\nDay 1:\nMorning:\n..."
  }
  ```

## Supabase Database Schema

### tables
- `profiles` - User profiles
- `trips` - Trip data with user_id foreign key

### Auth
- Email/password authentication
- Row-level security policies
- Session management via Supabase client

## Project Structure

```
src/
├── pages/
│   ├── LandingPage.jsx (professional marketing site)
│   ├── LoginPage.jsx
│   ├── SignupPage.jsx
│   ├── DashboardPage.jsx (trip list + filtering)
│   ├── CreateTripPage.jsx (generate + save workflow)
│   ├── TripDetailsPage.jsx (full itinerary view)
│   ├── ProfilePage.jsx (user info + settings)
│   ├── SettingsPage.jsx (preferences)
│   └── NotFoundPage.jsx
│
├── components/
│   ├── Button.jsx (primary/secondary/danger/ghost variants)
│   ├── Input.jsx & FormInput.jsx
│   ├── Modal.jsx (confirmable dialog)
│   ├── TripCard.jsx (trip preview card)
│   ├── EmptyState.jsx
│   ├── ErrorMessage.jsx
│   ├── Loader.jsx
│   ├── Navbar.jsx (sticky header)
│   ├── ProtectedRoute.jsx
│   ├── AppSidebar.jsx
│   └── AuthWorkspaceLayout.jsx
│
├── services/
│   ├── supabaseClient.js (Supabase init)
│   ├── authService.js (login, signup, logout)
│   ├── authRepository.js
│   ├── tripService.js (CRUD operations)
│   ├── tripRepository.js
│   └── aiService.js (Gemini integration)
│
├── hooks/
│   ├── useAuth.js (auth state + login/signup/logout)
│   └── useTrips.js (trip data + mutations)
│
├── utils/
│   ├── constants.js (routes, app name)
│   ├── formatters.js (date, currency)
│   └── validators.js (form validation)
│
├── App.jsx (routing + theme)
├── main.jsx
└── index.css (design system: clay, glass, badges, animations)

api/
└── generate-trip.js (Vercel serverless - for production)

dev-server.js (Express dev server for local API)
vite.config.js (with /api proxy)
tailwind.config.js (design tokens)
```

## Design System

### Colors
- **Primary**: Indigo (#4F46E5)
- **Secondary**: Sky Blue (#0EA5E9)
- **Accent**: Teal (#14B8A6)
- **Neutral**: Stone (#F1F5F9 to #0F172A)

### Component Styles
- **Claymorphism**: `.clay-card`, `.clay-input`, `.clay-button`
- **Glassmorphism**: `.glass-panel`, `.glass-card`
- **Animations**: `float`, `float-slow`, `slide-up`, `shimmer`
- **Badges**: `.badge-primary`, `.badge-secondary`, `.badge-accent`

### Typography
- **Font**: Inter
- **Hierarchy**: text-title-lg (6xl) → text-body-sm (sm)
- **Spacing**: 8px grid system

## Building for Production

```bash
npm run build
```

Output: `dist/` folder (387 KB - 112 KB gzipped)

### Deployment Options

**Vercel (Recommended)**
- Uses `api/generate-trip.js` as serverless function
- Automatic build & deployment from git
- API routes work natively

**Firebase Hosting**
- Deploy `dist/` folder
- Configure backend service for API

**Docker**
```dockerfile
FROM node:18
WORKDIR /app
COPY . .
RUN npm ci && npm run build
CMD ["node", "dev-server.js"]
```

## Troubleshooting

### 404 Errors

**Problem**: `Request failed with status code 404`

**Solutions**:
1. **Is dev server running?** → `npm run dev:api`
2. **Wrong port?** → Check vite.config.js proxy targets port :3001
3. **GEMINI_API_KEY missing?** → Add to .env.local
4. **Network issue?** → Gemini API unreachable (check network/firewall)

### Supabase Connection Issues

**Problem**: Auth not working
1. Check `.env.local` has valid VITE_SUPABASE_URL
2. Verify Supabase project is active
3. Check RLS policies in Database → Policies
4. Look at browser DevTools → Network tab for supabase requests

### Build Errors

**Problem**: `npm run build` fails
1. Run `npm run lint` to find syntax errors
2. Check for unused imports
3. Verify all components import correctly
4. Clear `dist/` folder and rebuild

## Performance Optimization

- **Code Splitting**: Pages use React.lazy() + Suspense
- **CSS**: Tailwind purges unused styles (37 KB minified)
- **Bundle**: 388 KB total, 113 KB gzipped
- **Images**: Optimize PNGs/JPGs before adding
- **API**: Trip generation caches at browser level

## Security

- **Authentication**: Supabase handles session management
- **Row-Level Security**: Trips scoped to user_id
- **API Security**: Express validates all inputs
- **Environment Variables**: Sensitive keys in .env.local (not committed)
- **HTTPS**: Required for production

## Version History

- v0.1.0 - Initial launch
- v1.0.0 - Premium SaaS redesign with claymorphism + glassmorphism
- Landing page conversion to professional marketing site
- Full component library refresh

## Support

For issues:
1. Check this guide
2. Look at GitHub issues
3. Check Supabase docs
4. Review Gemini API documentation

---

**Last updated**: March 28, 2026
**Current build**: Production-ready
