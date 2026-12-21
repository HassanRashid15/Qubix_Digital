# Orbix - Web Development & Design Agency

A modern Next.js web application built with TypeScript, React, and Supabase. This project serves as a professional agency website with advanced features including authentication, search, analytics, and more.

## 🚀 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 6.0
- **Styling**: TailwindCSS
- **Database**: Supabase
- **Authentication**: Supabase Auth
- **Testing**: Jest + React Testing Library
- **Error Tracking**: Sentry
- **Analytics**: Vercel Analytics
- **CI/CD**: GitHub Actions
- **Code Quality**: ESLint + Prettier

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account
- Vercel account (for deployment)

## 🛠️ Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/orbix.git
cd orbix
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Configure your environment variables in `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_SENTRY_DSN=your_sentry_dsn
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
Orbix/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/               # API routes
│   │   ├── admin/             # Admin panel pages
│   │   ├── auth/              # Authentication pages
│   │   └── layout.tsx         # Root layout
│   ├── components/            # React components
│   │   ├── admin/             # Admin components
│   │   ├── careers/           # Career-related components
│   │   ├── chat/              # Chat components
│   │   └── home/              # Home page components
│   ├── lib/                   # Utility libraries
│   │   ├── auth/              # Authentication utilities
│   │   ├── ab-testing/        # A/B testing framework
│   │   ├── analytics/         # Analytics utilities
│   │   ├── feature-flags/     # Feature flags system
│   │   ├── performance/       # Performance monitoring
│   │   ├── rateLimit.ts       # Rate limiting middleware
│   │   ├── search/            # Search functionality
│   │   └── supabase/          # Supabase client
│   ├── hooks/                 # Custom React hooks
│   ├── data/                  # Static data
│   └── constants/             # Application constants
├── public/                    # Static assets
├── .github/                   # GitHub workflows
└── configuration files
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run typecheck` - Run TypeScript type checking
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage

## 🧪 Testing

The project uses Jest and React Testing Library for testing.

### Running Tests
```bash
npm test                    # Run all tests
npm run test:watch         # Run tests in watch mode
npm run test:coverage      # Run tests with coverage report
```

### Test Structure
Tests are located in `src/components/__tests__/` and follow the naming convention `*.test.tsx`.

## 🔒 Authentication

The project uses Supabase Auth for authentication. Key features:

- Email/password authentication
- OAuth providers (Google, GitHub)
- Protected routes with middleware
- Session management
- Server and client-side auth utilities

### Authentication Utilities

**Client-side** (`src/lib/auth/client.ts`):
```typescript
import { signIn, signUp, signOut, getSession } from '@/lib/auth/client'

// Sign in
await signIn('user@example.com', 'password')

// Sign up
await signUp('user@example.com', 'password', { name: 'John' })

// Sign out
await signOut()

// Get session
const session = await getSession()
```

**Server-side** (`src/lib/auth/server.ts`):
```typescript
import { getServerSession, getServerUser, requireAuth } from '@/lib/auth/server'

// Get session in server components
const session = await getServerSession()

// Require authentication
const session = await requireAuth()
```

## 🔍 Search Functionality

The project includes a comprehensive search system with:

- Multi-type search (projects, services, blog, team)
- Relevance scoring
- Keyboard navigation
- Debounced search
- Type-specific results

### Usage
```typescript
import { SearchBar } from '@/components/SearchBar'

<SearchBar placeholder="Search..." />
```

## 📊 Analytics

Integrated with Vercel Analytics for performance and user analytics.

### Custom Events
```typescript
import { analyticsEvents } from '@/lib/analytics'

analyticsEvents.buttonClick('cta-button', 'homepage')
analyticsEvents.formSubmit('contact-form', true)
analyticsEvents.search('web development', 15)
```

## 🎯 A/B Testing

Built-in A/B testing framework for experimenting with features.

### Usage
```typescript
import { useABTest } from '@/lib/ab-testing'

function MyComponent() {
  const { variant, trackConversion } = useABTest('homepage_hero_cta')
  
  return (
    <button onClick={trackConversion}>
      {variant === 'control' ? 'Default CTA' : 'Test CTA'}
    </button>
  )
}
```

## 🚩 Feature Flags

Feature flag system for gradual feature rollouts.

### Usage
```typescript
import { FeatureFlag, useFeatureFlag } from '@/lib/feature-flags'

// Using hook
const { isEnabled } = useFeatureFlag('new_dashboard')

// Using component
<FeatureFlag flagId="advanced_search">
  <AdvancedSearch />
</FeatureFlag>
```

## ⚡ Performance Monitoring

Web Vitals and custom performance metrics tracking.

### Usage
```typescript
import { usePerformance } from '@/lib/performance'

function MyComponent() {
  const { measure } = usePerformance()
  
  const handleClick = () => {
    measure('button_click', () => {
      // Your operation
    })
  }
}
```

## 🖼️ Image Optimization

Optimized image component with Next.js Image optimization.

### Usage
```typescript
import { OptimizedImage } from '@/components/OptimizedImage'

<OptimizedImage
  src="/image.jpg"
  alt="Description"
  width={800}
  height={600}
  priority={true}
/>
```

## 🛡️ Rate Limiting

API rate limiting middleware to prevent abuse.

### Configuration
Rate limiters are configured in `src/lib/rateLimit.ts`:
- Contact form: 5 requests per hour
- Newsletter: 3 requests per hour
- General API: 100 requests per minute

## 🔐 Security Features

- Input validation with Zod
- Rate limiting on all API routes
- CSRF protection
- Secure headers
- Environment variable validation
- SQL injection prevention (Supabase)

## 🚢 Deployment

### Vercel Deployment

1. Push your code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

### CI/CD Pipeline

The project includes GitHub Actions workflows for:
- Linting
- Type checking
- Testing
- Building
- Automatic deployment to Vercel

## 📝 Environment Variables

Required environment variables:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Sentry
NEXT_PUBLIC_SENTRY_DSN=your_sentry_dsn

# Vercel (automatically set)
VERCEL_URL=
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Supabase for the backend services
- Vercel for hosting and analytics
- The open-source community

## 📞 Support

For support, email support@orbix.dev or open an issue in the GitHub repository.
