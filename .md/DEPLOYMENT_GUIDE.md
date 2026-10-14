# 🚀 SHOPY4KART - DEPLOYMENT GUIDE

## 🎯 **Deployment Overview**

This guide covers deploying your Shopy4Kart platform to production environments using popular cloud services.

---

## 🌐 **FRONTEND DEPLOYMENT (Vercel)**

### **Step 1: Prepare for Deployment**

#### **Update next.config.js**
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['your-backend-domain.com'],
    unoptimized: false  // Enable optimization in production
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: process.env.NEXT_PUBLIC_API_URL + '/:path*',
      },
    ]
  }
}

module.exports = nextConfig
```

#### **Environment Variables**
Create `.env.production`:
```env
NEXT_PUBLIC_API_URL=https://your-backend-api.herokuapp.com/api
```

### **Step 2: Deploy to Vercel**

#### **Option A: Vercel CLI**
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy from frontend directory
cd frontend
vercel

# Follow prompts:
# - Link to existing project? No
# - Project name: shopy4kart-frontend
# - Directory: ./
# - Deploy? Yes

# Set environment variables
vercel env add NEXT_PUBLIC_API_URL
# Enter: https://your-backend-api.herokuapp.com/api

# Deploy to production
vercel --prod
```

#### **Option B: GitHub Integration**
1. Push code to GitHub repository
2. Visit [vercel.com](https://vercel.com)
3. Connect GitHub account
4. Import repository
5. Configure project settings:
   - Framework: Next.js
   - Build command: `npm run build`
   - Output directory: `.next`
6. Add environment variables in dashboard
7. Deploy

### **Step 3: Configure Custom Domain (Optional)**
```bash
# Add custom domain
vercel domains add yourdomain.com

# Configure DNS
# Add CNAME record: www -> cname.vercel-dns.com
# Add A record: @ -> 76.76.19.61
```

---

## ⚙️ **BACKEND DEPLOYMENT (Heroku)**

### **Step 1: Prepare Flask App**

#### **Create Procfile**
```bash
# In backend directory
echo "web: gunicorn app:app" > Procfile
```

#### **Install Gunicorn**
```bash
pip install gunicorn
pip freeze > requirements.txt
```

#### **Update app.py for Production**
```python
import os
from flask import Flask

# Get port from environment
port = int(os.environ.get('PORT', 5000))

if __name__ == '__main__':
    # Production settings
    app.run(host='0.0.0.0', port=port, debug=False)
```

### **Step 2: Deploy to Heroku**

#### **Install Heroku CLI**
```bash
# Download from https://devcenter.heroku.com/articles/heroku-cli
# Or use package manager:
npm install -g heroku  # Node.js
# brew install heroku/brew/heroku  # macOS
```

#### **Deploy Steps**
```bash
# Login to Heroku
heroku login

# Initialize git (if not already)
cd backend
git init
git add .
git commit -m "Initial commit"

# Create Heroku app
heroku create your-app-name-backend

# Set environment variables
heroku config:set FLASK_ENV=production
heroku config:set JWT_SECRET_KEY=your-super-secret-production-key
heroku config:set MONGODB_URI=your-mongodb-atlas-uri

# Deploy to Heroku
git push heroku main

# View logs
heroku logs --tail
```

### **Step 3: MongoDB Atlas Setup**

#### **Create Atlas Cluster**
1. Visit [MongoDB Atlas](https://cloud.mongodb.com)
2. Create free account
3. Create new cluster (free tier)
4. Wait for cluster creation (2-3 minutes)

#### **Configure Database Access**
```bash
# In Atlas Dashboard:
# 1. Database Access → Add New Database User
#    - Username: your_username
#    - Password: secure_password
#    - Role: Read and write to any database

# 2. Network Access → Add IP Address
#    - Add: 0.0.0.0/0 (allow all - for development)
#    - Or specific Heroku IP ranges for security
```

#### **Get Connection String**
```bash
# In Atlas Dashboard:
# 1. Clusters → Connect → Connect your application
# 2. Copy connection string:
mongodb+srv://username:password@cluster.mongodb.net/shopy4kart?retryWrites=true&w=majority

# 3. Set in Heroku:
heroku config:set MONGODB_URI="mongodb+srv://username:password@cluster.mongodb.net/shopy4kart"
```

---

## 🐳 **DOCKER DEPLOYMENT**

### **Frontend Dockerfile**
```dockerfile
# frontend/Dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED 1
RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### **Backend Dockerfile**
```dockerfile
# backend/Dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 5000

CMD ["gunicorn", "--bind", "0.0.0.0:5000", "app:app"]
```

### **Docker Compose**
```yaml
# docker-compose.yml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - FLASK_ENV=production
      - JWT_SECRET_KEY=your-secret-key
      - MONGODB_URI=mongodb://mongo:27017/shopy4kart
    depends_on:
      - mongo

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_API_URL=http://localhost:5000/api
    depends_on:
      - backend

  mongo:
    image: mongo:5.0
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:
```

---

## ☁️ **ALTERNATIVE DEPLOYMENTS**

### **Netlify (Frontend)**
```bash
# Build settings in netlify.toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NEXT_PUBLIC_API_URL = "https://your-backend-api.herokuapp.com/api"

# Deploy
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir=.next
```

### **Railway (Backend)**
```bash
# Install Railway CLI
npm install -g @railway/cli

# Deploy
railway login
railway link
railway deploy

# Set environment variables
railway variables set FLASK_ENV=production
railway variables set JWT_SECRET_KEY=your-secret-key
```

### **Digital Ocean App Platform**
```yaml
# .do/app.yaml
name: shopy4kart
services:
- name: backend
  source_dir: backend
  build_command: pip install -r requirements.txt
  run_command: gunicorn --worker-tmp-dir /dev/shm app:app
  environment_slug: python
  instance_count: 1
  instance_size_slug: basic-xxs
  
- name: frontend
  source_dir: frontend
  build_command: npm run build
  run_command: npm start
  environment_slug: node-js
  instance_count: 1
  instance_size_slug: basic-xxs
```

---

**This deployment guide covers the most popular hosting platforms for your Shopy4Kart application! 🌐✨**