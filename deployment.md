# Deployment Guide for Omega Electromechanical Website

## 🚀 Quick Start

### Development
```bash
npm install
npm run dev
```

### Production
```bash
npm install
npm run build
npm start
```

## 🌐 Deployment Options

### 1. Traditional Hosting (VPS/Dedicated Server)

#### Requirements
- Node.js 18+ 
- NPM or Yarn
- PM2 (for process management)

#### Steps
1. **Upload files to server**
   ```bash
   scp -r . user@yourserver.com:/var/www/omega-electromech/
   ```

2. **Install dependencies**
   ```bash
   cd /var/www/omega-electromech/
   npm install --production
   ```

3. **Build the application**
   ```bash
   npm run build
   ```

4. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with production settings
   ```

5. **Start with PM2**
   ```bash
   npm install -g pm2
   pm2 start server/index.js --name "omega-website"
   pm2 save
   pm2 startup
   ```

### 2. Vercel (Recommended for Ease)

#### Setup
1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

3. **Environment Variables**
   Configure in Vercel dashboard:
   - `SMTP_HOST`
   - `SMTP_USER`
   - `SMTP_PASS`
   - `FROM_EMAIL`
   - `TO_EMAIL`

### 3. Netlify

#### Setup
1. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`

2. **Functions**
   Move `server/index.js` to `netlify/functions/` and adapt for serverless

### 4. Railway/Render

#### railway.json
```json
{
  "deploy": {
    "startCommand": "npm start",
    "healthcheckPath": "/api/health"
  }
}
```

## 🔧 Production Configuration

### Environment Variables

#### Required
```env
NODE_ENV=production
PORT=5000
```

#### Email Configuration
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@domain.com
SMTP_PASS=your-app-password
FROM_EMAIL=noreply@omegaelectromech.com
TO_EMAIL=info@omegaelectromech.com
```

### Nginx Configuration (if using reverse proxy)

```nginx
server {
    listen 80;
    server_name omegaelectromech.com www.omegaelectromech.com;
    
    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 📧 Email Setup

### Gmail Configuration
1. **Enable 2-factor authentication**
2. **Generate App Password**
3. **Use App Password in SMTP_PASS**

### Professional Email Setup
1. **Configure custom domain email**
2. **Use business email provider (Google Workspace, Outlook)**
3. **Set up DKIM, SPF records**

## 🔒 Security Considerations

### Production Checklist
- [ ] Use HTTPS (SSL certificate)
- [ ] Configure CORS properly
- [ ] Set up rate limiting
- [ ] Use environment variables for secrets
- [ ] Configure CSP headers
- [ ] Regular security updates
- [ ] Monitor logs
- [ ] Backup regularly

### SSL Certificate (Let's Encrypt)
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d omegaelectromech.com -d www.omegaelectromech.com
```

## 📊 Monitoring

### Health Check
- Endpoint: `/api/health`
- Expected response: `{"status": "OK", "timestamp": "..."}`

### Logs
```bash
# PM2 logs
pm2 logs omega-website

# System logs
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

## 🔄 Updates

### Deployment Script
```bash
#!/bin/bash
# deploy.sh

echo "🚀 Deploying Omega Electromechanical Website..."

# Pull latest changes
git pull origin main

# Install dependencies
npm install --production

# Build application
npm run build

# Restart application
pm2 restart omega-website

echo "✅ Deployment complete!"
```

### Automated Deployment (GitHub Actions)
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    - name: Install dependencies
      run: npm install
    - name: Build
      run: npm run build
    - name: Deploy to server
      # Add your deployment steps here
```

## 📱 Performance Optimization

### Production Optimizations Applied
- **Code Splitting**: Automatic with Vite
- **Minification**: CSS and JS minified
- **Compression**: Gzip enabled
- **Caching**: Static assets cached
- **Image Optimization**: WebP format support
- **Lazy Loading**: Components loaded on demand

### CDN Setup (Optional)
- Configure CloudFlare or AWS CloudFront
- Set up asset caching rules
- Enable image optimization

## 🆘 Troubleshooting

### Common Issues

#### Port Already in Use
```bash
lsof -i :5000
kill -9 <PID>
```

#### Permission Errors
```bash
sudo chown -R $USER:$USER /var/www/omega-electromech/
chmod -R 755 /var/www/omega-electromech/
```

#### Email Not Working
1. Check SMTP credentials
2. Verify firewall settings
3. Test with email testing tools
4. Check spam folders

### Support Contacts
- Technical Support: tech@omegaelectromech.com
- Hosting Issues: hosting@omegaelectromech.com

---

**Last Updated**: December 2024  
**Version**: 1.0.0