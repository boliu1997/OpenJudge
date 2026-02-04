# Deploy to Render from GitHub

This guide will help you deploy the entire LeetCode platform (Judge0 + Backend + Frontend) to Render using Docker.

## Prerequisites

1. GitHub account
2. Render account (free tier works)
3. Your code pushed to a GitHub repository

## Step 1: Push Code to GitHub

```bash
cd c:\Users\lyqin\Desktop\🐇学习\Algorithm

# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - LeetCode platform with Judge0"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy on Render

### Option A: Using render.yaml (Automated - Recommended)

1. Go to https://dashboard.render.com
2. Click **"New +"** → **"Blueprint"**
3. Connect your GitHub repository
4. Select the repository you just pushed
5. Render will detect `render.yaml` and create all services automatically
6. Click **"Apply"**

Render will create:
- PostgreSQL database
- Redis instance
- Judge0 service
- Backend API
- Frontend static site

### Option B: Manual Setup (If render.yaml doesn't work)

#### 1. Create PostgreSQL Database
1. Click **"New +"** → **"PostgreSQL"**
2. Name: `leetcode-db`
3. Database: `judge0`
4. User: `judge0`
5. Plan: **Free**
6. Click **"Create Database"**
7. **Copy the Internal Database URL** (we'll need this)

#### 2. Create Redis
1. Click **"New +"** → **"Redis"**
   *(Note: On free tier, you may need to use "Key Value" instead)*
2. Name: `leetcode-redis`
3. Plan: **Free**
4. Click **"Create"**
5. **Copy the Internal Redis URL**

#### 3. Create Judge0 Service
1. Click **"New +"** → **"Web Service"**
2. Connect your GitHub repository
3. Configure:
   - **Name**: `leetcode-judge0`
   - **Environment**: `Docker`
   - **Dockerfile Path**: `./Dockerfile.judge0`
   - **Plan**: Free
4. Add environment variables:
   ```
   REDIS_HOST=<your-redis-internal-host>
   REDIS_PORT=6379
   POSTGRES_HOST=<your-postgres-internal-host>
   POSTGRES_PORT=5432
   POSTGRES_DB=judge0
   POSTGRES_USER=judge0
   POSTGRES_PASSWORD=<your-postgres-password>
   CGROUP_ENABLE=false
   ```
5. Click **"Create Web Service"**
6. **Copy the Judge0 URL** (e.g., `https://leetcode-judge0.onrender.com`)

#### 4. Create Backend Service
1. Click **"New +"** → **"Web Service"**
2. Connect your GitHub repository
3. Configure:
   - **Name**: `leetcode-backend`
   - **Environment**: `Node`
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free
4. Add environment variables:
   ```
   NODE_ENV=production
   PORT=10000
   JUDGE0_API_URL=<your-judge0-url>
   FRONTEND_URL=<will-add-after-frontend-deployed>
   ```
5. Click **"Create Web Service"**
6. **Copy the Backend URL**

#### 5. Create Frontend Service
1. Click **"New +"** → **"Static Site"**
2. Connect your GitHub repository
3. Configure:
   - **Name**: `leetcode-frontend`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
   - **Plan**: Free
4. Add environment variables:
   ```
   VITE_API_URL=<your-backend-url>
   ```
5. Click **"Create Static Site"**

#### 6. Update Backend FRONTEND_URL
Go back to your backend service and update the `FRONTEND_URL` environment variable with your frontend URL.

## Step 3: Verify Deployment

1. Wait for all services to deploy (5-10 minutes for free tier)
2. Check Judge0 health:
   ```
   https://your-judge0-url.onrender.com/about
   ```
3. Check Backend health:
   ```
   https://your-backend-url.onrender.com/api/health
   ```
4. Open your frontend:
   ```
   https://your-frontend-url.onrender.com
   ```

## Important Notes for Render Free Tier

### Judge0 Limitations on Free Tier

⚠️ **Judge0 with `CGROUP_ENABLE=false` has limited sandboxing**:
- Code execution works but with reduced security
- No CPU/memory limits enforcement
- Use rate limiting on backend to prevent abuse
- **For production, consider:**
  - Using RapidAPI Judge0 (see JUDGE0_SETUP.md)
  - Upgrading to Render paid plan
  - Using a Linux VPS

### Free Tier Limits
- Services spin down after 15 minutes of inactivity
- First request after spin-down takes 30-60 seconds
- 750 hours/month total across all services
- No custom domains (use Render subdomains)

## Alternative: Use RapidAPI Judge0 Instead

If Judge0 Docker deployment doesn't work on Render's free tier (due to cgroup limitations), use the **RapidAPI approach** instead:

1. Don't deploy Judge0 service
2. Follow **JUDGE0_SETUP.md** to get RapidAPI key
3. Update backend environment variable:
   ```
   JUDGE0_API_URL=https://judge0-ce.p.rapidapi.com
   JUDGE0_API_KEY=<your-rapidapi-key>
   ```

This approach is simpler and more reliable on free tier.

## Troubleshooting

### Judge0 "Read-only file system" error
- This may happen on free tier
- Solution: Use RapidAPI Judge0 instead (see above)

### Services not connecting
- Make sure to use **Internal URLs** for service-to-service communication
- Use **Public URLs** only for external access

### Build failures
- Check build logs in Render dashboard
- Ensure all Dockerfiles are in the root directory
- Verify package.json files are present

### Frontend can't reach backend
- Check CORS settings in backend
- Verify `FRONTEND_URL` in backend matches frontend URL
- Verify `VITE_API_URL` in frontend matches backend URL

## Cost Estimate

**Free Tier (Recommended for Learning)**:
- All services: $0/month
- Limitations: Services spin down, slower performance

**Paid Tier (For Production)**:
- PostgreSQL: $7/month
- Redis: $10/month
- Judge0: $7/month
- Backend: $7/month
- Frontend: Free (static)
- **Total**: ~$31/month

## Next Steps

Once deployed:
1. Test code execution with a simple problem
2. Monitor service logs in Render dashboard
3. Set up custom domain (optional, requires paid plan)
4. Add more problems to your platform
5. Share your platform with friends!

## Resources

- [Render Docker Deployment Docs](https://render.com/docs/docker)
- [Render Blueprint Spec](https://render.com/docs/blueprint-spec)
- [Judge0 Documentation](https://github.com/judge0/judge0)
