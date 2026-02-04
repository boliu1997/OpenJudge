# Deploy Judge0 to DigitalOcean

## Quick Setup (5-10 minutes)

### Step 1: Create Droplet
1. Go to [DigitalOcean](https://digitalocean.com)
2. Create a new Droplet:
   - Image: **Ubuntu 22.04 LTS**
   - Plan: **Basic $4/month** (512MB RAM is enough)
   - Datacenter: Choose closest to you
   - Authentication: SSH key or password

### Step 2: Connect to Droplet
```bash
ssh root@YOUR_DROPLET_IP
```

### Step 3: Install Docker
```bash
# Update packages
apt update && apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com | sh

# Install Docker Compose
apt install docker-compose -y
```

### Step 4: Upload Judge0 Configuration
Create a directory and files:

```bash
mkdir -p /opt/judge0
cd /opt/judge0
```

Create `docker-compose.yml`:
```yaml
version: '3.8'

services:
  judge0:
    image: judge0/judge0:latest
    ports:
      - "80:2358"
    environment:
      - REDIS_HOST=redis
      - REDIS_PORT=6379
      - POSTGRES_HOST=db
      - POSTGRES_PORT=5432
      - POSTGRES_DB=judge0
      - POSTGRES_USER=judge0
      - POSTGRES_PASSWORD=YourSecretPassword123
    depends_on:
      - db
      - redis
    restart: always

  db:
    image: postgres:13
    environment:
      POSTGRES_USER: judge0
      POSTGRES_PASSWORD: YourSecretPassword123
      POSTGRES_DB: judge0
    volumes:
      - postgres-data:/var/lib/postgresql/data
    restart: always

  redis:
    image: redis:6-alpine
    command: redis-server --appendonly yes
    volumes:
      - redis-data:/data
    restart: always

volumes:
  postgres-data:
  redis-data:
```

### Step 5: Start Judge0
```bash
docker-compose up -d
```

### Step 6: Verify It's Working
```bash
# Check if containers are running
docker-compose ps

# Test the API
curl http://YOUR_DROPLET_IP/languages
```

### Step 7: Update Your Backend
In your local `backend/.env`:
```env
JUDGE0_API_URL=http://YOUR_DROPLET_IP
```

## Security (Optional but Recommended)

### Add Firewall
```bash
# Allow SSH and HTTP
ufw allow 22
ufw allow 80
ufw enable
```

### Use HTTPS with Let's Encrypt
1. Point a domain to your droplet IP
2. Install Nginx and Certbot:
```bash
apt install nginx certbot python3-certbot-nginx -y
```

3. Configure Nginx to proxy to Judge0:
```nginx
# /etc/nginx/sites-available/judge0
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:2358;
        proxy_set_header Host $host;
    }
}
```

4. Get SSL certificate:
```bash
certbot --nginx -d your-domain.com
```

5. Update backend to use HTTPS:
```env
JUDGE0_API_URL=https://your-domain.com
```

## Cost
- **$4-6/month** for the droplet
- No additional charges
- Can serve thousands of code executions

## Maintenance
```bash
# Check logs
docker-compose logs -f judge0

# Restart services
docker-compose restart

# Update Judge0
docker-compose pull
docker-compose up -d
```
