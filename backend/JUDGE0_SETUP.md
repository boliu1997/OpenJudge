# Judge0 Setup Guide

## Why RapidAPI?

After testing multiple deployment options, we found that:
- ❌ Self-hosted Judge0 on Render: Doesn't work (read-only filesystem)
- ❌ Local Docker on Windows: cgroup v2 incompatibility
- ✅ **Judge0 hosted API on RapidAPI: Works perfectly on Render!**

## Setup Instructions

### 1. Sign up for RapidAPI (Free)

1. Go to https://rapidapi.com/judge0-official/api/judge0-ce
2. Click **"Sign Up"** (top right)
3. Create a free account using Google or email

### 2. Subscribe to Judge0 CE (Free Tier)

1. On the Judge0 CE page, click **"Subscribe to Test"**
2. Select the **"BASIC (Free)"** plan:
   - ✅ 50 requests/day
   - ✅ No credit card required
   - ✅ Perfect for development
3. Click **"Subscribe"**

### 3. Get Your API Key

1. After subscribing, you'll see your API key in the **"Code Snippets"** section
2. Look for `X-RapidAPI-Key: your-key-here`
3. Copy the key (it looks like: `abc123def456...`)

### 4. Update Your .env File

Open `backend/.env` and replace:
```env
JUDGE0_API_KEY=your-rapidapi-key-here
```

With your actual key:
```env
JUDGE0_API_KEY=abc123def456ghi789jkl...
```

### 5. Restart Your Backend

```bash
cd backend
npm run dev
```

### 6. Test It!

1. Open http://localhost:5173
2. Click on any problem (e.g., "Two Sum")
3. Write some code
4. Click **"Run"** - it should execute!

## Deployment to Render

When deploying to Render:

1. Add environment variable in Render dashboard:
   - Key: `JUDGE0_API_KEY`
   - Value: Your RapidAPI key

2. Add environment variable:
   - Key: `JUDGE0_API_URL`
   - Value: `https://judge0-ce.p.rapidapi.com`

That's it! Your code execution will work on Render's free tier.

## Free Tier Limits

- **50 requests/day** on the Basic plan
- Each "Run" = 1 request per test case
- Each "Submit" = multiple requests (all test cases)

For a hobby project, this is plenty!

## Upgrading (Optional)

If you need more requests:
- **Pro Plan**: $10/month for 1000 requests/day
- **Ultra Plan**: $40/month for 10,000 requests/day

## Alternative: Local Development with Docker

For unlimited local testing (doesn't work on Render, but works on Linux):

1. Uncomment in `.env`:
   ```env
   JUDGE0_API_URL=http://localhost:2358
   JUDGE0_API_KEY=
   ```

2. Run Judge0 locally:
   ```bash
   cd backend/docker
   docker-compose up -d
   ```

Note: Only works on Linux or WSL with cgroup v1.

## Troubleshooting

### "Invalid API key" error
- Make sure you subscribed to the Basic plan
- Check that you copied the full API key
- No spaces before/after the key in .env

### "Rate limit exceeded"
- You've used your 50 daily requests
- Wait 24 hours or upgrade plan
- Use local Docker for development

### "CORS error"
- Make sure backend .env has correct FRONTEND_URL
- Restart the backend after .env changes

## Resources

- [Judge0 CE API Docs](https://ce.judge0.com/)
- [RapidAPI Judge0 Page](https://rapidapi.com/judge0-official/api/judge0-ce)
- [Supported Languages](https://ce.judge0.com/#statuses-and-languages-language)
