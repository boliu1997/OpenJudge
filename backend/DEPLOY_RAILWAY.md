# Deploy Judge0 to Railway.app (Free Tier)

## Why Railway?
- **$5 free credit per month** (enough for Judge0 + PostgreSQL + Redis)
- Easy setup (5 minutes)
- Automatic HTTPS
- No credit card required for trial

## Step-by-Step Deployment

### Step 1: Create Railway Account
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub (easiest)

### Step 2: Create New Project
1. Click **"New Project"**
2. Select **"Empty Project"**

### Step 3: Add PostgreSQL
1. Click **"+ New"** → **"Database"** → **"Add PostgreSQL"**
2. Railway automatically provisions it
3. Note: It will show up as a service in your project

### Step 4: Add Redis
1. Click **"+ New"** → **"Database"** → **"Add Redis"**
2. Railway automatically provisions it

### Step 5: Add Judge0
1. Click **"+ New"** → **"Docker Image"**
2. Enter image name: `judge0/judge0:latest`
3. Click **"Deploy"**

### Step 6: Configure Judge0 Environment Variables
1. Click on the **Judge0 service**
2. Go to **"Variables"** tab
3. Add these variables (Railway auto-fills the database URLs):

```env
REDIS_HOST=${{Redis.RAILWAY_PRIVATE_DOMAIN}}
REDIS_PORT=6379
POSTGRES_HOST=${{Postgres.RAILWAY_PRIVATE_DOMAIN}}
POSTGRES_PORT=5432
POSTGRES_DB=railway
POSTGRES_USER=postgres
POSTGRES_PASSWORD=${{Postgres.PGPASSWORD}}
RAILS_ENV=production
```

### Step 7: Expose Judge0 to Public Internet
1. Still in Judge0 service, go to **"Settings"** tab
2. Click **"Generate Domain"** under **Networking**
3. Railway will give you a public URL like: `judge0-production-xxxx.up.railway.app`
4. Copy this URL!

### Step 8: Update Your Local Backend
In your `backend/.env` or `backend/src/services/executionService.js`:

```javascript
const JUDGE0_API_URL = process.env.JUDGE0_API_URL || 'https://judge0-production-xxxx.up.railway.app';
```

Or create/update `backend/.env`:
```env
JUDGE0_API_URL=https://your-railway-judge0-url.up.railway.app
```

### Step 9: Test It
1. Start your backend: `npm run dev`
2. Start your frontend: `npm run dev`
3. Try running code on a problem!

## Troubleshooting

### Check if Judge0 is Running
Visit your Railway URL in browser:
```
https://your-judge0-url.up.railway.app/languages
```

You should see a JSON list of supported languages.

### View Logs
1. Go to Railway dashboard
2. Click on Judge0 service
3. Click **"Deployments"** tab
4. Click on the latest deployment
5. View logs

### Common Issues

**Issue: "Cannot connect to Redis/Postgres"**
- Make sure Redis and Postgres services are running
- Check that environment variables reference the correct services
- Railway uses `${{ServiceName.VARIABLE}}` syntax

**Issue: "Out of memory"**
- Free tier has limited resources
- Judge0 might need more RAM for complex code
- Consider upgrading to paid plan ($5/month) for more resources

## Cost Breakdown (Free Tier)
- PostgreSQL: ~$1/month equivalent
- Redis: ~$1/month equivalent
- Judge0: ~$3/month equivalent
- **Total: ~$5/month (covered by free credit)**

## Alternative: Render.com (Also Free)

If Railway doesn't work:

1. Go to [render.com](https://render.com)
2. Create **PostgreSQL** database (free tier)
3. Create **Redis** instance (free tier)
4. Create **Web Service** from Docker:
   - Docker Image: `judge0/judge0:latest`
   - Add environment variables manually (Render provides database URLs)
5. Render gives you a URL like: `judge0.onrender.com`

**Note**: Render's free tier spins down after 15 minutes of inactivity, so first request might be slow.

## Production Recommendation

For production (when you have users):
- Upgrade Railway to **$5/month Starter** plan for better performance
- Or use DigitalOcean Droplet ($4/month) - see DEPLOY_JUDGE0.md
