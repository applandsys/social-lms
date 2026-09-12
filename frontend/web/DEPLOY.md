# Linux Deployment Guide

> **Note:** For modern/automated deployment using **Coolify**, please see the root [`README.md`](../../../README.md). The guide below is for a manual, traditional VPS setup.

This guide provides step-by-step instructions to deploy the Next.js frontend application on a Linux server (e.g., Ubuntu/Debian) using **PM2** for process management and **Nginx** as a reverse proxy.

## 1. Initial Server Setup

First, ensure your server is up to date and install Node.js and Nginx.

```bash
# Update package list
sudo apt update && sudo apt upgrade -y

# Install Node.js (v20 via NodeSource is recommended)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Install Nginx
sudo apt install -y nginx
```

## 2. Install PM2

PM2 is a production process manager for Node.js apps that ensures your application stays online and restarts on server reboots.

```bash
sudo npm install -g pm2
```

## 3. Clone and Setup the Project

Navigate to your web directory, clone the project (or copy your files), and install dependencies.

```bash
# Example directory
cd /var/www/

# Clone your repo (replace with your actual repo URL)
git clone https://github.com/your-username/lms.git
cd lms/frontend/web

# Install dependencies
npm install
```

## 4. Environment Variables

Create your environment variables file.

```bash
nano .env
```

Add your specific configuration:
```env
NEXT_PUBLIC_PATH="https://api.yourdomain.com"
NEXT_PUBLIC_API_BASE_URL="https://api.yourdomain.com/v1"
```

## 5. Build and Start the Application

Build the production version of the Next.js app, then start it using PM2.

```bash
# Build the Next.js application
npm run build

# Start the application with PM2 on port 3020
pm2 start npm --name "lms-frontend" -- start -- -p 3020

# Save the PM2 process list so it restarts on boot
pm2 save

# Generate and run the startup script for PM2
pm2 startup
# (Run the command that pm2 startup outputs in your terminal)
```

## 6. Configure Nginx Reverse Proxy

Nginx will route port 80 (HTTP) and 443 (HTTPS) traffic to your Next.js app running on port 3000.

Create an Nginx configuration file:

```bash
sudo nano /etc/nginx/sites-available/lms-frontend
```

Add the following configuration (replace `yourdomain.com` with your actual domain):

```nginx
server {
    listen 80;
    server_name ogobd.com www.ogobd.com;

    location / {
        proxy_pass http://localhost:3020;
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
# Create a symlink to enable the site
sudo ln -s /etc/nginx/sites-available/lms-frontend /etc/nginx/sites-enabled/

# Test the Nginx configuration for syntax errors
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

## 7. Secure with SSL (Optional but Recommended)

Use Certbot to easily get a free SSL certificate from Let's Encrypt.

```bash
# Install Certbot and the Nginx plugin
sudo apt install -y certbot python3-certbot-nginx

# Obtain and install the certificate
sudo certbot --nginx -d ogobd.com -d www.ogobd.com

sudo certbot -d ogobd.com -d www.ogobd.com
```

Your Next.js frontend is now deployed, running in the background, and accessible via your domain!

I have changed something
