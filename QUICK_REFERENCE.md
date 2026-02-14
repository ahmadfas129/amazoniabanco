# 🏦 Amazônia Banco - Quick Reference

## 🚀 30-Second Setup

```bash
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
npm run dev
```

**Admin Login:** admin@amazoniabanco.com / @Abc123456

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `app/[locale]/page.tsx` | Home page |
| `app/[locale]/pricing/page.tsx` | Pricing & Stripe checkout |
| `app/[locale]/dashboard/page.tsx` | User dashboard |
| `app/[locale]/admin/page.tsx` | Admin dashboard |
| `lib/auth.ts` | NextAuth configuration |
| `lib/stripe.ts` | Stripe setup & plans |
| `prisma/schema.prisma` | Database schema |
| `middleware.ts` | Route protection & i18n |
| `components/Navbar.tsx` | Main navigation |

---

## 🎨 Theme Colors

```css
Primary: #820AD1
Primary Light: #9D3FE8
Primary Dark: #6A08B0
Secondary: #F5F5F5
```

---

## 🔑 Key Commands

```bash
# Development
npm run dev              # Start dev server
npm run build           # Build for production
npm run start           # Start production server

# Database
npx prisma studio       # Open database GUI
npx prisma migrate dev  # Create migration
npx prisma generate     # Generate client
npm run prisma:seed     # Seed admin user

# Deployment
vercel                  # Deploy to Vercel
git push                # Auto-deploy (if configured)
```

---

## 🌐 Routes

### Public Routes
- `/` - Home page
- `/about` - About us
- `/personal` - Personal banking
- `/business` - Business banking
- `/pricing` - Subscription plans
- `/login` - User login
- `/signup` - User registration

### Protected Routes
- `/dashboard` - User dashboard (USER role)
- `/admin` - Admin panel (ADMIN role only)

### API Routes
- `/api/auth/[...nextauth]` - NextAuth
- `/api/auth/signup` - Registration
- `/api/checkout` - Stripe checkout
- `/api/webhook` - Stripe webhook
- `/api/user/subscriptions` - User data
- `/api/admin/stats` - Admin stats
- `/api/admin/users` - User list

---

## 💳 Pricing Plans

| Plan | Price | Key Features |
|------|-------|-------------|
| **Basic** | $9/month | Free card, unlimited transfers, 24/7 support |
| **Premium** | $29/month | All Basic + Premium card, 2% cashback, no fees |
| **Business** | $79/month | All Premium + Multi-user, API access, manager |

---

## 🔐 Test Credentials

**Admin User:**
- Email: `admin@amazoniabanco.com`
- Password: `@Abc123456`

**Stripe Test Card:**
- Card: `4242 4242 4242 4242`
- Expiry: Any future date
- CVC: Any 3 digits
- ZIP: Any 5 digits

---

## 🌍 Supported Languages (20)

English, Portuguese (default), Spanish, French, German, Italian, Dutch, Arabic, Chinese, Japanese, Korean, Hindi, Turkish, Russian, Swedish, Polish, Indonesian, Thai, Vietnamese, Urdu

---

## 📊 Database Models

### User
```typescript
{
  id: string
  name: string
  email: string (unique)
  password: string (hashed)
  role: "USER" | "ADMIN"
  createdAt: DateTime
  subscriptions: Subscription[]
}
```

### Subscription
```typescript
{
  id: string
  userId: string
  plan: string
  stripeSessionId: string?
  status: "ACTIVE" | "INACTIVE" | "PENDING" | "CANCELLED"
  createdAt: DateTime
}
```

---

## 🔧 Environment Variables

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret"
STRIPE_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
```

---

## 🎯 Testing Checklist

- [ ] Create user account → `/signup`
- [ ] Login with admin → `/login`
- [ ] Access admin dashboard → `/admin`
- [ ] Subscribe to plan → `/pricing`
- [ ] Check subscription → `/dashboard`
- [ ] Switch language → Navbar dropdown
- [ ] Test mobile responsive
- [ ] Verify Stripe webhook

---

## 🚨 Common Issues

**Port 3000 in use?**
```bash
npm run dev -- -p 3001
```

**Database error?**
```bash
npx prisma migrate reset
npm run prisma:seed
```

**Stripe not working?**
- Check `.env` has correct keys
- Verify webhook secret
- Check Stripe dashboard logs

---

## 📈 Project Stats

- **Files:** 60+
- **Code:** 4,500+ lines
- **Pages:** 11
- **Components:** 6
- **API Routes:** 8
- **Languages:** 20
- **Models:** 2

---

## 🎓 Learning Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Stripe Docs](https://stripe.com/docs)
- [NextAuth Docs](https://next-auth.js.org)
- [Tailwind Docs](https://tailwindcss.com/docs)

---

## 💡 Quick Tips

1. **Use Prisma Studio** for database inspection: `npx prisma studio`
2. **TypeScript errors?** Run `npm run build` to catch them early
3. **Slow builds?** Clear `.next` folder: `rm -rf .next`
4. **Need logs?** Check browser console and terminal
5. **Debugging?** Add `console.log()` liberally!

---

## 📞 Get Help

- **Docs:** [README.md](./README.md)
- **Install:** [INSTALLATION.md](./INSTALLATION.md)
- **Deploy:** [DEPLOYMENT.md](./DEPLOYMENT.md)
- **Changes:** [CHANGELOG.md](./CHANGELOG.md)

---

## ✅ Pre-Deployment Checks

- [ ] Update `.env` with production values
- [ ] Switch to PostgreSQL database
- [ ] Set Stripe to live mode
- [ ] Configure real webhook endpoint
- [ ] Test all payment flows
- [ ] Run `npm run build`
- [ ] Test production build locally
- [ ] Setup error monitoring (Sentry)
- [ ] Configure analytics
- [ ] Setup email service

---

## 🎉 Success Metrics

After deployment, track:
- User registrations
- Subscription conversions
- Payment success rate
- Page load times
- Error rates
- User engagement

---

**Built with ❤️ by Amazônia Banco Team**

**Last Updated:** February 15, 2026
