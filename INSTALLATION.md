# 🚀 Quick Start Guide - Amazônia Banco

## Installation Steps (5 minutes)

### 1️⃣ Install Dependencies

```bash
npm install
```

### 2️⃣ Setup Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

**Important:** Update Stripe keys in `.env` with your test keys from [Stripe Dashboard](https://dashboard.stripe.com/test/apikeys)

### 3️⃣ Initialize Database

```bash
# Generate Prisma client
npx prisma generate

# Create database and tables
npx prisma migrate dev --name init

# Seed admin user
npm run prisma:seed
```

**✅ Admin Created:**
- Email: `admin@amazoniabanco.com`
- Password: `@Abc123456`

### 4️⃣ Start Development Server

```bash
npm run dev
```

**🎉 Website running at:** [http://localhost:3000](http://localhost:3000)

---

## 📱 Testing the Website

### Test User Registration
1. Go to [http://localhost:3000/signup](http://localhost:3000/signup)
2. Create a new account
3. Login with your credentials

### Test Admin Dashboard
1. Go to [http://localhost:3000/login](http://localhost:3000/login)
2. Login with admin credentials
3. Access admin panel at [http://localhost:3000/admin](http://localhost:3000/admin)

### Test Stripe Checkout
1. Login to any account
2. Go to [http://localhost:3000/pricing](http://localhost:3000/pricing)
3. Select any plan
4. Use test card: `4242 4242 4242 4242`
5. Expiry: Any future date
6. CVC: Any 3 digits
7. Complete checkout
8. Check subscription in dashboard

### Test Language Switching
1. Click language dropdown in navbar
2. Select any of the 20 languages
3. Website content updates automatically

---

## 🔧 Common Issues & Solutions

### Issue: "Module not found"
**Solution:** Run `npm install` again

### Issue: "Database not found"
**Solution:** Run `npx prisma migrate dev --name init`

### Issue: "Stripe errors"
**Solution:** Make sure you added your Stripe test keys to `.env`

### Issue: "Port 3000 already in use"
**Solution:** 
```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use different port
npm run dev -- -p 3001
```

---

## 📂 Database Management

### View Database
```bash
npx prisma studio
```
Opens Prisma Studio at [http://localhost:5555](http://localhost:5555)

### Reset Database
```bash
npx prisma migrate reset
npm run prisma:seed
```

### Create New Migration
```bash
npx prisma migrate dev --name your_migration_name
```

---

## 🎨 Customization

### Change Primary Color
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    DEFAULT: "#820AD1", // Change this
    light: "#9D3FE8",
    dark: "#6A08B0",
  },
}
```

### Change Pricing Plans
Edit `lib/stripe.ts`:
```typescript
export const plans = {
  basic: {
    name: 'Basic Account',
    price: 9, // Change price
    features: [/* Add/remove features */],
  },
}
```

### Add New Page
1. Create file: `app/[locale]/your-page/page.tsx`
2. Add translations: `messages/pt.json`, `messages/en.json`
3. Add to navbar: `components/Navbar.tsx`

---

## 🌐 Production Deployment

### Deploy to Vercel

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin your-repo-url
git push -u origin main
```

2. **Deploy on Vercel:**
- Go to [vercel.com](https://vercel.com)
- Import your GitHub repository
- Add environment variables
- Deploy!

### Environment Variables for Production

```env
DATABASE_URL="postgresql://user:password@host:5432/database"
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="super-secret-random-string-here"
STRIPE_SECRET_KEY="sk_live_your_live_key"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_live_your_live_key"
STRIPE_WEBHOOK_SECRET="whsec_your_production_webhook"
```

**⚠️ Important:** 
- Use PostgreSQL for production (not SQLite)
- Generate strong NEXTAUTH_SECRET
- Switch to Stripe live keys
- Setup Stripe webhook endpoint

---

## 📊 Project Statistics

- **Pages:** 11 (Home, About, Personal, Business, Pricing, Login, Signup, Dashboard, Admin, etc.)
- **Components:** 5+ reusable components
- **API Routes:** 8 endpoints
- **Languages:** 20 with full translations
- **Database Models:** 2 (User, Subscription)
- **Lines of Code:** ~3,000+

---

## 🎯 Next Steps

1. ✅ Setup Stripe live mode
2. ✅ Add email notifications (SendGrid, Resend)
3. ✅ Implement password reset
4. ✅ Add user profile editing
5. ✅ Create invoice generation
6. ✅ Add export functionality
7. ✅ Implement 2FA
8. ✅ Add analytics dashboard
9. ✅ Create mobile app (React Native)
10. ✅ Add chatbot support

---

## 💡 Tips

- **Use Prisma Studio** to view and edit database records
- **Check Stripe logs** for payment debugging
- **Use browser DevTools** to debug frontend issues
- **Read the README.md** for detailed documentation
- **Join Next.js Discord** for community support

---

## 🆘 Need Help?

- **Documentation:** See [README.md](./README.md)
- **Next.js Docs:** [nextjs.org/docs](https://nextjs.org/docs)
- **Stripe Docs:** [stripe.com/docs](https://stripe.com/docs)
- **Prisma Docs:** [prisma.io/docs](https://prisma.io/docs)

---

**Happy Coding! 🎉**
