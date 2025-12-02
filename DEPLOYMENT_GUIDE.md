# Adidas Samba Styling Guide - Deployment Guide

This guide provides step-by-step instructions for deploying your Adidas Samba Styling Guide website to a permanent, publicly accessible location.

## Overview

The website is a modern, static single-page application built with React, Vite, and Tailwind CSS. It requires no backend server or database, making it ideal for fast, cost-effective deployment on static hosting platforms.

**Technology Stack:**
- **Frontend Framework:** React 19 with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS 4
- **Routing:** Wouter (client-side)
- **Deployment Type:** Static site hosting

## Quick Start: Deploy in 5 Minutes

### Option 1: Deploy to Vercel (Recommended - Easiest)

Vercel is a modern hosting platform optimized for Vite projects. Deployment is automatic with every git push.

**Prerequisites:**
- A GitHub account (free)
- A Vercel account (free)

**Steps:**

1. **Initialize Git Repository**
   ```bash
   cd /home/ubuntu/adidas_styling_showcase
   git init
   git add .
   git commit -m "Initial commit: Adidas Samba Styling Guide"
   ```

2. **Push to GitHub**
   - Create a new repository on [GitHub](https://github.com/new)
   - Name it `adidas-samba-styling-guide`
   - Follow GitHub's instructions to push your local code:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/adidas-samba-styling-guide.git
   git branch -M main
   git push -u origin main
   ```

3. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com) and sign in with GitHub
   - Click "New Project" and select your GitHub repository
   - Vercel will auto-detect the Vite configuration
   - Click "Deploy"
   - Your site will be live at `https://adidas-samba-styling-guide.vercel.app` (custom domain available)

**Automatic Deployments:** Every time you push to the `main` branch, Vercel automatically rebuilds and deploys your site.

---

### Option 2: Deploy to Netlify

Netlify is another excellent platform with similar ease of use and free tier benefits.

**Steps:**

1. **Push to GitHub** (same as Option 1, steps 1-2)

2. **Deploy to Netlify**
   - Visit [netlify.com](https://netlify.com) and sign in with GitHub
   - Click "Add new site" → "Import an existing project"
   - Select your GitHub repository
   - Set build command to `pnpm build`
   - Set publish directory to `dist`
   - Click "Deploy site"
   - Your site will be live at `https://your-site-name.netlify.app`

**Automatic Deployments:** Like Vercel, Netlify automatically deploys on every push to your main branch.

---

### Option 3: Deploy to GitHub Pages (Free, No External Account Needed)

GitHub Pages hosts your site directly from your GitHub repository.

**Steps:**

1. **Update `vite.config.ts`** to set the correct base path:
   ```typescript
   export default defineConfig({
     base: '/adidas-samba-styling-guide/',
     plugins: [react()],
   });
   ```

2. **Build the Project**
   ```bash
   cd /home/ubuntu/adidas_styling_showcase
   pnpm build
   ```

3. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Build: prepare for GitHub Pages deployment"
   git push
   ```

4. **Enable GitHub Pages**
   - Go to your repository settings on GitHub
   - Scroll to "Pages" section
   - Under "Source," select "Deploy from a branch"
   - Select `main` branch and `/root` folder (or `/docs` if you prefer)
   - Click "Save"
   - Your site will be live at `https://YOUR_USERNAME.github.io/adidas-samba-styling-guide`

---

### Option 4: Deploy to AWS S3 + CloudFront (Advanced)

For production-grade hosting with CDN and custom domains.

**Prerequisites:**
- AWS account (free tier available)
- AWS CLI installed locally

**Steps:**

1. **Build the Project**
   ```bash
   cd /home/ubuntu/adidas_styling_showcase
   pnpm build
   ```

2. **Create S3 Bucket**
   ```bash
   aws s3 mb s3://adidas-samba-styling-guide --region us-east-1
   ```

3. **Upload Built Files**
   ```bash
   aws s3 sync dist/ s3://adidas-samba-styling-guide --delete
   ```

4. **Enable Static Website Hosting**
   - Go to AWS S3 console
   - Select your bucket
   - Go to "Properties" → "Static website hosting"
   - Enable it and set index document to `index.html`

5. **Set Bucket Policy** (make it public):
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Sid": "PublicReadGetObject",
         "Effect": "Allow",
         "Principal": "*",
         "Action": "s3:GetObject",
         "Resource": "arn:aws:s3:::adidas-samba-styling-guide/*"
       }
     ]
   }
   ```

6. **(Optional) Set Up CloudFront CDN** for faster global delivery and custom domain support

Your site will be accessible at the S3 website endpoint provided in the Static website hosting settings.

---

## Custom Domain Setup

All platforms above support custom domains. Here's how to connect your own domain:

**For Vercel/Netlify:**
1. Go to your project settings
2. Find "Domains" or "Custom domain" section
3. Enter your domain (e.g., `sambastyle.com`)
4. Follow the platform's DNS instructions to point your domain to their servers
5. DNS changes typically propagate within 24 hours

**For GitHub Pages:**
1. In your repository, go to Settings → Pages
2. Under "Custom domain," enter your domain
3. Update your domain registrar's DNS records to point to GitHub Pages servers
4. GitHub will automatically provision an SSL certificate

**For AWS S3:**
1. Use Route 53 (AWS's DNS service) or your external registrar
2. Create an A record pointing to your CloudFront distribution
3. Enable SSL through AWS Certificate Manager

---

## Build and Deployment Commands

### Local Development
```bash
cd /home/ubuntu/adidas_styling_showcase
pnpm install    # Install dependencies (only needed once)
pnpm dev        # Start dev server at http://localhost:3000
```

### Production Build
```bash
pnpm build      # Creates optimized build in ./dist folder
pnpm preview    # Preview production build locally
```

### Check for Errors
```bash
pnpm check      # TypeScript type checking
pnpm format     # Format code with Prettier
```

---

## Project Structure

The website code is organized as follows:

```
adidas_styling_showcase/
├── client/
│   ├── public/
│   │   ├── images/
│   │   │   ├── commute-look.jpg
│   │   │   ├── workout-look.jpg
│   │   │   └── chill-look.jpg
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   └── StylingCard.tsx
│       ├── pages/
│       │   └── Home.tsx
│       ├── App.tsx
│       ├── main.tsx
│       └── index.css
├── package.json
└── vite.config.ts
```

---

## Maintenance and Updates

### Updating Content

To modify the styling looks, edit the `stylingLooks` array in `client/src/pages/Home.tsx`. Each look includes title, subtitle, description, and key pieces.

### Replacing Images

Place new images in `client/public/images/` and update the image paths in `client/src/pages/Home.tsx`.

### Styling Changes

Global styles are in `client/src/index.css`. Component-specific styles use Tailwind utility classes directly in JSX files.

### Deploying Updates

After making changes:
```bash
git add .
git commit -m "Update: [describe your changes]"
git push
```

Your hosting platform will automatically rebuild and deploy the updated site.

---

## Performance Optimization

The website is already optimized for speed:

- **Code Splitting:** Vite automatically splits code for faster loading
- **Image Optimization:** Images are served as static assets with browser caching
- **CSS Minification:** Tailwind CSS is purged to include only used styles
- **Lazy Loading:** Images load on-demand as users scroll

For additional optimization, consider:
- Using a CDN (Vercel, Netlify, and CloudFront all include CDN by default)
- Compressing images further with tools like TinyPNG
- Enabling Gzip compression on your hosting platform

---

## Troubleshooting

**Issue: "Module not found" errors after deployment**
- Ensure all image paths are relative to `client/public/`
- Check that file extensions match exactly (case-sensitive on Linux servers)

**Issue: Styles not loading correctly**
- Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
- Rebuild with `pnpm build`

**Issue: Site shows 404 on refresh**
- Ensure your hosting platform is configured for single-page applications
- Most platforms (Vercel, Netlify) handle this automatically
- For GitHub Pages, you may need to add a `_redirects` or `404.html` file

**Issue: Images not displaying**
- Verify image files exist in `client/public/images/`
- Check image paths in the code match exactly
- Ensure images are in `.jpg` or `.png` format

---

## Monitoring and Analytics

### Add Google Analytics (Optional)

The template includes analytics support. To enable:

1. Create a Google Analytics account and get your Measurement ID
2. Update environment variables in your hosting platform:
   - `VITE_ANALYTICS_ENDPOINT`: Your analytics endpoint
   - `VITE_ANALYTICS_WEBSITE_ID`: Your Measurement ID

### Monitor Performance

Use these free tools to monitor your site:
- [Google PageSpeed Insights](https://pagespeed.web.dev/) - Performance analysis
- [Lighthouse](https://developers.google.com/web/tools/lighthouse) - Built into Chrome DevTools
- [Uptime Robot](https://uptimerobot.com/) - Monitor site availability

---

## Next Steps

1. **Choose a deployment platform** from the options above (Vercel recommended for easiest setup)
2. **Push your code to GitHub** following the provided steps
3. **Deploy** using your chosen platform
4. **Set up a custom domain** (optional but recommended)
5. **Test your live site** thoroughly before sharing with others

Your Adidas Samba Styling Guide is now ready for the world to see!

---

## Support and Resources

- **Vite Documentation:** https://vitejs.dev/
- **React Documentation:** https://react.dev/
- **Tailwind CSS Documentation:** https://tailwindcss.com/docs
- **Vercel Deployment Guide:** https://vercel.com/docs
- **Netlify Deployment Guide:** https://docs.netlify.com/

For additional help, consult the official documentation for your chosen hosting platform.
