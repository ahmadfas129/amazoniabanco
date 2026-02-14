# Amazônia Banco - Deployment Guide

## 📋 Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Database migrations completed
- [ ] Stripe webhook configured
- [ ] Admin user seeded
- [ ] All tests passing
- [ ] Production build successful
- [ ] Security audit completed

---

## 🚀 Deployment Options

## Option 1: Vercel (Recommended)

### Prerequisites
- GitHub account
- Vercel account

### Steps

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial deployment"
git branch -M main
git remote add origin https://github.com/yourusername/amazoniabanco.git
git push -u origin main
```

2. **Import on Vercel**
- Go to [vercel.com/new](https://vercel.com/new)
- Connect GitHub account
- Import `amazoniabanco` repository
- Configure project settings

3. **Add Environment Variables**

Go to Project Settings → Environment Variables and add:

```env
# Database (Use Neon, PlanetScale, or Supabase)
DATABASE_URL="postgresql://user:pass@host:5432/db?sslmode=require"

# NextAuth
NEXTAUTH_URL="https://your-domain.vercel.app"
NEXTAUTH_SECRET="openssl rand -base64 32 output here"

# Stripe
STRIPE_SECRET_KEY="sk_live_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_live_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
```

4. **Deploy**
- Click "Deploy"
- Wait for build to complete
- Visit your deployed site!

5. **Setup Stripe Webhook**
- Go to Stripe Dashboard → Webhooks
- Add endpoint: `https://your-domain.vercel.app/api/webhook`
- Select events:
  - `checkout.session.completed`
  - `customer.subscription.updated`
  - `customer.subscription.deleted`
- Copy webhook secret to environment variables
- Redeploy on Vercel

6. **Run Database Migration**
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Run migration
vercel env pull .env.production
npx prisma migrate deploy
npx prisma generate
```

---

## Option 2: AWS (EC2 + RDS)

### Prerequisites
- AWS account
- Domain name
- SSL certificate

### Steps

1. **Setup RDS PostgreSQL**
- Create PostgreSQL instance
- Configure security groups
- Note connection string

2. **Setup EC2 Instance**
```bash
# SSH into instance
ssh -i your-key.pem ubuntu@your-ec2-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
sudo npm install -g pm2

# Clone repository
git clone https://github.com/yourusername/amazoniabanco.git
cd amazoniabanco

# Install dependencies
npm install

# Setup environment
nano .env
# Paste production environment variables

# Build
npm run build

# Run migrations
npx prisma migrate deploy

# Seed admin
npm run prisma:seed

# Start with PM2
pm2 start npm --name "amazoniabanco" -- start
pm2 save
pm2 startup
```

3. **Configure Nginx**
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

4. **Setup SSL with Let's Encrypt**
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

---

## Option 3: Docker Deployment

### Dockerfile

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npx prisma generate
RUN npm run build

FROM node:18-alpine AS runner

WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### docker-compose.yml

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=${DATABASE_URL}
      - NEXTAUTH_URL=${NEXTAUTH_URL}
      - NEXTAUTH_SECRET=${NEXTAUTH_SECRET}
      - STRIPE_SECRET_KEY=${STRIPE_SECRET_KEY}
      - NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=${NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY}
    depends_on:
      - postgres

  postgres:
    image: postgres:15-alpine
    environment:
      - POSTGRES_USER=amazonia
      - POSTGRES_PASSWORD=securepassword
      - POSTGRES_DB=amazoniabanco
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

volumes:
  postgres_data:
```

### Deploy

```bash
# Build
docker-compose build

# Start
docker-compose up -d

# Run migrations
docker-compose exec app npx prisma migrate deploy

# Seed database
docker-compose exec app npm run prisma:seed

# View logs
docker-compose logs -f
```

---

## 🗄️ Database Migration

### From SQLite to PostgreSQL

1. **Export SQLite data**
```bash
npx prisma db pull
```

2. **Update schema.prisma**
```prisma
datasource db {
  provider = "postgresql"  // Change from sqlite
  url      = env("DATABASE_URL")
}
```

3. **Update DATABASE_URL**
```env
DATABASE_URL="postgresql://user:password@host:5432/db"
```

4. **Create migrations**
```bash
npx prisma migrate dev --name switch_to_postgres
```

5. **Deploy**
```bash
npx prisma migrate deploy
```

---

## 🔐 Security Best Practices

### Environment Variables
- ✅ Never commit `.env` to repository
- ✅ Use strong NEXTAUTH_SECRET (32+ characters)
- ✅ Rotate secrets regularly
- ✅ Use different keys for dev/staging/prod

### HTTPS
- ✅ Always use SSL in production
- ✅ Redirect HTTP to HTTPS
- ✅ Use HSTS headers

### Database
- ✅ Use connection pooling
- ✅ Enable SSL for database connections
- ✅ Regular backups
- ✅ Limit database access by IP

### Rate Limiting
Consider adding rate limiting:
```bash
npm install express-rate-limit
```

---

## 📊 Monitoring & Analytics

### Recommended Tools

1. **Error Tracking:** [Sentry](https://sentry.io)
```bash
npm install @sentry/nextjs
```

2. **Analytics:** [Vercel Analytics](https://vercel.com/analytics)
```bash
npm install @vercel/analytics
```

3. **Performance:** [New Relic](https://newrelic.com)

4. **Uptime:** [UptimeRobot](https://uptimerobot.com)

---

## 🔄 CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm test
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

---

## 🧪 Testing in Production

### Health Check Endpoints

Create `app/api/health/route.ts`:
```typescript
export async function GET() {
  return Response.json({ status: 'ok', timestamp: new Date().toISOString() });
}
```

### Smoke Tests
```bash
curl https://your-domain.com/api/health
```

---

## 📈 Scaling Considerations

### Database
- Use connection pooling (PgBouncer)
- Read replicas for heavy queries
- Consider caching (Redis)

### Application
- Enable Next.js caching
- Use CDN for static assets
- Implement load balancing

### Monitoring
- Set up alerts for high error rates
- Monitor response times
- Track user metrics

---

## 🆘 Rollback Plan

### Vercel
- Go to Deployments
- Select previous working deployment
- Click "Promote to Production"

### Docker
```bash
docker-compose down
git checkout previous-commit
docker-compose up -d --build
```

---

## 📞 Post-Deployment Support

### Common Issues

**Issue: 500 Internal Server Error**
- Check server logs
- Verify environment variables
- Check database connection

**Issue: Stripe webhook not working**
- Verify webhook URL
- Check webhook secret
- Review Stripe logs

**Issue: Database connection timeout**
- Check connection string
- Verify firewall rules
- Increase connection pool size

---

## ✅ Production Checklist

- [ ] SSL certificate installed
- [ ] Domain configured
- [ ] Database backups enabled
- [ ] Monitoring setup
- [ ] Error tracking configured
- [ ] Stripe live mode enabled
- [ ] Webhook endpoints verified
- [ ] Admin user created
- [ ] Email service configured
- [ ] Analytics installed
- [ ] Performance testing completed
- [ ] Security audit passed
- [ ] Documentation updated
- [ ] Team trained
- [ ] Rollback plan tested

---

**🎉 Congratulations on deploying Amazônia Banco!**

For support: support@amazoniabanco.com
