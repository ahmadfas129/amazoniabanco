# Amazônia Banco - Production-Ready Banking Fintech SaaS

![Amazônia Banco](./public/logo.svg)

A complete production-ready banking fintech website built with modern web technologies. Features include multi-language support (20 languages), Stripe payment integration, role-based authentication, and a comprehensive admin dashboard.

## 🚀 Tech Stack

- **Frontend:** Next.js 14 (App Router), TypeScript, TailwindCSS
- **Backend:** Next.js API Routes, Prisma ORM, SQLite Database
- **Authentication:** NextAuth.js (Credentials Provider)
- **Payments:** Stripe Checkout API
- **Internationalization:** next-intl (20 languages)
- **UI/UX:** Framer Motion, Lucide Icons
- **Security:** bcrypt password hashing, role-based access control

## 📋 Features

### Public Pages
- ✅ Modern Hero Section with Purple Gradient Theme
- ✅ Banking Features Showcase
- ✅ Credit Card Section
- ✅ Mobile App Showcase
- ✅ Customer Testimonials
- ✅ About Page
- ✅ Personal Banking Page
- ✅ Business Banking Page
- ✅ Pricing Page with 3 Plans

### Authentication
- ✅ Login & Signup Pages
- ✅ Secure Password Hashing (bcrypt)
- ✅ Role-Based Access Control (USER | ADMIN)
- ✅ Protected Routes via Middleware

### Payment Integration
- ✅ Stripe Checkout Sessions
- ✅ 3 Subscription Plans:
  - Basic Account: $9/month
  - Premium Account: $29/month
  - Business Pro: $79/month
- ✅ Payment Success/Cancel Handling
- ✅ Subscription Management

### User Dashboard
- ✅ Profile Information
- ✅ Current Subscription Status
- ✅ Payment History
- ✅ Quick Actions

### Admin Dashboard
- ✅ User Management
- ✅ Subscription Analytics
- ✅ Revenue Overview
- ✅ Growth Metrics
- ✅ Recent Users Table
- ✅ Plan Distribution

### Multi-Language Support
- ✅ 20 Languages with Scrollable Dropdown:
  1. English
  2. Portuguese (Default)
  3. Spanish
  4. French
  5. German
  6. Italian
  7. Dutch
  8. Arabic
  9. Chinese
  10. Japanese
  11. Korean
  12. Hindi
  13. Turkish
  14. Russian
  15. Swedish
  16. Polish
  17. Indonesian
  18. Thai
  19. Vietnamese
  20. Urdu

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Stripe Account (for payment integration)

### Step 1: Clone & Install Dependencies

```bash
# Install dependencies
npm install
```

### Step 2: Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="file:./dev.db"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here-change-in-production"

# Stripe Keys (Get from https://stripe.com/docs/keys)
STRIPE_SECRET_KEY="sk_test_your_stripe_secret_key"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_your_stripe_publishable_key"
STRIPE_WEBHOOK_SECRET="whsec_your_webhook_secret"
```

### Step 3: Database Setup

```bash
# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

# Seed admin user
npm run prisma:seed
```

**Admin Credentials:**
- Email: `admin@amazoniabanco.com`
- Password: `@Abc123456`

### Step 4: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
amazoniabanco/
├── app/
│   ├── [locale]/              # Internationalized routes
│   │   ├── page.tsx           # Home page
│   │   ├── about/             # About page
│   │   ├── personal/          # Personal banking
│   │   ├── business/          # Business banking
│   │   ├── pricing/           # Pricing & plans
│   │   ├── login/             # Login page
│   │   ├── signup/            # Signup page
│   │   ├── dashboard/         # User dashboard
│   │   └── admin/             # Admin dashboard
│   ├── api/
│   │   ├── auth/              # Authentication routes
│   │   │   ├── [...nextauth]/ # NextAuth handler
│   │   │   └── signup/        # Signup API
│   │   ├── checkout/          # Stripe checkout
│   │   ├── webhook/           # Stripe webhook
│   │   ├── user/              # User API routes
│   │   └── admin/             # Admin API routes
│   ├── layout.tsx             # Root layout
│   └── globals.css            # Global styles
├── components/
│   ├── Navbar.tsx             # Navigation bar
│   ├── Footer.tsx             # Footer
│   └── SessionProvider.tsx    # Auth provider
├── lib/
│   ├── auth.ts                # NextAuth config
│   ├── prisma.ts              # Prisma client
│   ├── stripe.ts              # Stripe config
│   └── i18n.ts                # i18n config
├── messages/                  # Translation files (20 languages)
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Seed script
├── public/
│   └── logo.svg               # Bank logo
├── middleware.ts              # Route protection
├── i18n.ts                    # i18n setup
└── package.json
```

## 🎨 Design System

### Colors
- **Primary:** `#820AD1` (Purple)
- **Primary Light:** `#9D3FE8`
- **Primary Dark:** `#6A08B0`
- **Secondary:** `#F5F5F5` (Light Gray)
- **Accent:** Purple gradients

### Typography
- **Font:** System fonts (San Francisco, Segoe UI, Roboto)
- **Headings:** Bold, 2xl-5xl
- **Body:** Regular, sm-base

### Components
- **Cards:** Rounded-2xl with shadow-lg
- **Buttons:** Gradient backgrounds with hover effects
- **Animations:** Framer Motion for smooth transitions

## 💳 Stripe Integration

### Setup Stripe Products

1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Create Products:
   - **Basic Account:** $9/month recurring
   - **Premium Account:** $29/month recurring
   - **Business Pro:** $79/month recurring
3. Copy Price IDs and update `lib/stripe.ts`

### Webhook Setup

1. Install Stripe CLI: `stripe login`
2. Forward webhooks: `stripe listen --forward-to localhost:3000/api/webhook`
3. Copy webhook secret to `.env`

### Test Cards
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`

## 🔐 Security Features

- ✅ Password hashing with bcrypt (10 rounds)
- ✅ JWT-based session management
- ✅ CSRF protection via NextAuth
- ✅ Role-based middleware protection
- ✅ Secure Stripe webhook verification
- ✅ SQL injection prevention (Prisma ORM)

## 🌍 Adding New Languages

1. Create translation file in `messages/` (e.g., `messages/fr.json`)
2. Add locale to `middleware.ts`:
```typescript
locales: ['en', 'pt', 'es', 'fr', ...],
```
3. Add to `lib/i18n.ts`:
```typescript
{ code: 'fr', name: 'Français' },
```

## 📊 Database Schema

### User Model
```prisma
model User {
  id            String         @id @default(cuid())
  name          String
  email         String         @unique
  password      String
  role          Role           @default(USER)
  createdAt     DateTime       @default(now())
  subscriptions Subscription[]
}
```

### Subscription Model
```prisma
model Subscription {
  id              String             @id @default(cuid())
  userId          String
  plan            String
  stripeSessionId String?            @unique
  status          SubscriptionStatus @default(PENDING)
  createdAt       DateTime           @default(now())
}
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

### Environment Variables for Production
```env
DATABASE_URL="your-production-database-url"
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="generate-strong-secret"
STRIPE_SECRET_KEY="sk_live_your_live_key"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_live_your_live_key"
STRIPE_WEBHOOK_SECRET="whsec_production_secret"
```

### Database Migration
```bash
# For production (PostgreSQL recommended)
npx prisma migrate deploy
npx prisma generate
```

## 📝 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run prisma:generate  # Generate Prisma client
npm run prisma:migrate   # Run database migrations
npm run prisma:seed      # Seed database with admin
```

## 🧪 Testing

### Test Admin Login
1. Navigate to `/login`
2. Email: `admin@amazoniabanco.com`
3. Password: `@Abc123456`
4. Access admin dashboard at `/admin`

### Test Subscription Flow
1. Create user account
2. Go to `/pricing`
3. Select a plan
4. Complete Stripe checkout (use test card)
5. Verify in dashboard

## 📞 Support

For issues or questions:
- Create an issue on GitHub
- Email: support@amazoniabanco.com

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 🎉 Credits

Built with ❤️ using:
- Next.js
- Tailwind CSS
- Stripe
- Prisma
- NextAuth.js
- Framer Motion

---

**Note:** This is a demo/template project. For production use:
1. Use PostgreSQL instead of SQLite
2. Set up proper error monitoring (Sentry)
3. Add rate limiting
4. Implement proper logging
5. Set up CI/CD pipeline
6. Add comprehensive testing
7. Enable Stripe live mode
8. Add proper email service
9. Implement 2FA
10. Add analytics (Google Analytics, Mixpanel)
