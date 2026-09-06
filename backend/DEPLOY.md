# Deployment Guide: Node.js Backend on Ubuntu VPS

> **Note:** For modern/automated deployment using **Coolify**, please see the root [`README.md`](../../README.md). The guide below is for a manual, traditional VPS setup.

This guide will walk you through deploying this Node.js (Express, TypeScript, Postgres, Redis) backend to an Ubuntu VPS.

## Prerequisites
- An Ubuntu VPS (20.04 or 22.04 recommended)
- SSH access to the server
- A domain name pointing to your VPS IP (optional but recommended for SSL)

## 1. Initial Server Setup & Dependencies

First, update your system packages:
```bash
sudo apt update && sudo apt upgrade -y
```

Install essential tools:
```bash
sudo apt install -y curl wget git build-essential nginx
```

### Install Node.js (via NodeSource)
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
```

### Install PostgreSQL & Redis
Since the project uses Postgres (via Drizzle) and Redis (via BullMQ):
```bash
sudo apt install -y postgresql postgresql-contrib redis-server
```

Start and enable Redis:
```bash
sudo systemctl enable redis-server
sudo systemctl start redis-server
```

Create a Postgres database and user:
```bash
sudo -u postgres psql
# Inside psql terminal:
CREATE DATABASE lms_db;
CREATE USER lms_user WITH ENCRYPTED PASSWORD 'Dhaka1230';
GRANT ALL PRIVILEGES ON DATABASE lms_db TO lms_user;
\q
```

## 2. Application Setup

Clone your repository or copy your files to the server, e.g., in `/var/www/lms-backend`:

```bash
mkdir -p /var/www/lms-backend
# Copy files into this directory...
cd /var/www/lms-backend
```

Install dependencies:
```bash
npm install
```

Create and configure your `.env` file:
```bash
cp .env.example .env
# Edit the .env file with your database URL, Redis URL, and other secrets:
nano .env
```
Ensure your `DATABASE_URL` is set to: `postgresql://lms_user:your_secure_password@localhost:5432/lms_db`

Run database migrations (Drizzle):
```bash
npm run db:push
```

Build the TypeScript code:
```bash
npm run build
```

## 3. Process Management with PM2

Install PM2 globally to keep the app running in the background:
```bash
sudo npm install -g pm2
```

Start the application (assuming the entry point is `dist/server.js`):
```bash
pm2 start dist/server.js --name lms-backend
```

Set PM2 to start on boot:
```bash
pm2 startup
pm2 save
```

## 4. Reverse Proxy Setup (Nginx)

Configure Nginx to route traffic to your Node app (running on port 3000 by default, adjust if different).

Create an Nginx configuration file:
```bash
sudo nano /etc/nginx/sites-available/lms-backend
```

Paste the following config (replace `your_domain.com` and the port if necessary):
```nginx
server {
    listen 80;
    server_name api.ogobd.com; 

    location / {
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable the site and restart Nginx:
```bash
sudo ln -s /etc/nginx/sites-available/lms-backend /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## 5. SSL Certificate (Optional but Highly Recommended)

Install Certbot for Nginx:
```bash
sudo apt install -y certbot python3-certbot-nginx
```

Obtain and configure the SSL certificate:
```bash
sudo certbot --nginx -d api.ogobd.com
```

Your backend should now be successfully deployed and accessible!
