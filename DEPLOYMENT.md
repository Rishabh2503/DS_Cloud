# Deployment Guide

## Deploy to Vercel (Frontend)

### Step 1: Prepare Frontend
```bash
cd frontend
npm run build
```

### Step 2: Connect to Vercel
1. Go to [Vercel](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Set environment variables:
   ```
   VITE_API_URL=https://your-backend-api.com/api
   VITE_STRIPE_PUBLISHABLE_KEY=pk_live_xxx
   ```
5. Click Deploy

### Step 3: Configure Custom Domain
1. Go to project settings
2. Add your custom domain
3. Update DNS records (CNAME)

## Deploy to Azure (Backend)

### Step 1: Create Azure Account
- Go to [Azure Portal](https://portal.azure.com)
- Create free account (includes $200 credit)

### Step 2: Create App Service
1. Create new "App Service"
2. Choose Node.js runtime
3. Select "Free" tier
4. Review and create

### Step 3: Configure Database
1. Create "Azure Cosmos DB" (MongoDB compatible)
2. Get connection string
3. Add to App Service environment variables

### Step 4: Deploy Code
```bash
# Install Azure CLI
npm install -g @azure/cli

# Login
az login

# Deploy
az webapp up --name your-app-name --resource-group your-rg
```

### Step 5: Set Environment Variables
In Azure Portal → App Service → Configuration:
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CORS_ORIGIN=https://your-vercel-domain.com
NODE_ENV=production
```

## Deploy to Heroku (Alternative Backend)

### Step 1: Install Heroku CLI
```bash
npm install -g heroku
```

### Step 2: Login and Create App
```bash
heroku login
heroku create your-app-name
```

### Step 3: Add Environment Variables
```bash
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_jwt_secret
heroku config:set CORS_ORIGIN=https://your-vercel-domain.com
```

### Step 4: Deploy
```bash
git push heroku main
```

## Database Setup - MongoDB Atlas

### Step 1: Create Cluster
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free tier cluster (M0)
3. Create database user

### Step 2: Get Connection String
1. Click "Connect"
2. Choose "Connect your application"
3. Copy connection string
4. Add to `.env` files

### Step 3: Network Access
1. Go to "Network Access"
2. Add IP `0.0.0.0/0` (or specific IPs)
3. Confirm

## Domain Setup

### Step 1: Buy Domain
- Option 1: Buy on Namecheap, GoDaddy, etc.
- Option 2: Use Vercel's domain service

### Step 2: Configure DNS
Update your DNS records:
```
A Record: Points to Vercel IP
CNAME: for www subdomain
```

### Step 3: SSL/HTTPS
- Vercel: Automatic (Let's Encrypt)
- Azure: Automatic with custom domain
- Heroku: Automatic with Heroku domain

## Post-Deployment Checklist

- [ ] Frontend deployed and accessible
- [ ] Backend API working and accessible
- [ ] Database connection verified
- [ ] Environment variables set correctly
- [ ] CORS configured for both domains
- [ ] SSL/HTTPS enabled
- [ ] Custom domain working
- [ ] Email notifications configured
- [ ] Payment gateway live keys added
- [ ] Analytics/monitoring set up
- [ ] Backup strategy configured
- [ ] CI/CD pipeline set up

## Performance Optimization

### Frontend
- Enable caching: Add Cache-Control headers
- Image optimization: Use next-gen formats
- Code splitting: Already done with Vite

### Backend
- Database indexing: Ensure indexes on frequently queried fields
- Caching: Add Redis for session/data caching
- CDN: Serve static files from CDN

## Monitoring & Logging

### Frontend
- Set up Sentry for error tracking
- Google Analytics for user behavior
- Vercel analytics included

### Backend
- Use PM2 for process management
- Set up centralized logging (e.g., LogRocket)
- Monitor database performance
- Track API response times

## Security Checklist

- [ ] HTTPS everywhere
- [ ] JWT tokens validated
- [ ] CORS properly configured
- [ ] Environment secrets secure
- [ ] Database backups scheduled
- [ ] Rate limiting implemented
- [ ] Input validation on server
- [ ] SQL injection protection
- [ ] XSS protection enabled
- [ ] CSRF tokens implemented

## Scaling Tips

1. **Horizontal Scaling**: Add more instances behind load balancer
2. **Database Optimization**: Index frequently queried fields
3. **Caching**: Redis for session/data caching
4. **CDN**: Serve static assets from CDN
5. **Microservices**: Split into independent services
6. **Load Testing**: Use tools like Apache JMeter

## Troubleshooting Deployment

### Frontend Issues
```bash
# Clear Vercel cache and redeploy
vercel --prod --force

# Check build logs
vercel logs --tail
```

### Backend Issues
```bash
# Check Azure logs
az webapp log stream --name your-app-name --resource-group your-rg

# Heroku logs
heroku logs --tail
```

### Database Connection
```bash
# Test MongoDB connection
npm run dev
# Check console for connection messages
```

---

**For detailed Azure documentation**: https://docs.microsoft.com/en-us/azure/
**For Vercel docs**: https://vercel.com/docs
**For MongoDB Atlas**: https://docs.atlas.mongodb.com/
