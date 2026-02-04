# Use Piston Instead of Judge0

Piston is simpler than Judge0 - single container, no databases needed.

## Deploy Piston to Render

1. **Create Web Service on Render**
   - Click "New +" → "Web Service"
   - Deploy from Docker image: `ghcr.io/engineer-man/piston`
   - Name: `piston`
   - Plan: Free
   - Port: 2000

2. **Get URL**
   - Render gives you: `https://piston-xxxx.onrender.com`

3. **Update Backend Code**
   - Need to modify `executionService.js` to use Piston API instead of Judge0
   - Piston has different API format but similar functionality

## Advantages of Piston
- ✅ No Redis needed
- ✅ No PostgreSQL needed
- ✅ Single container
- ✅ Easier to deploy
- ✅ Same language support as Judge0
- ✅ Works on Render free tier

## Disadvantage
- Different API format (we need to update backend code)

Would you like me to help you switch to Piston?
