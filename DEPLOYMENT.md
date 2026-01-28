# 🚀 Deployment Guide - Food in Bellevue

## Deploy to Vercel (Recommended - Free)

Your blog is ready to deploy! Follow these steps:

### Step 1: Login to Vercel
```bash
cd /Users/zhongsea/testOpencode
vercel login
```

This will open your browser for authentication. Sign in with:
- GitHub
- GitLab
- Bitbucket
- Email

### Step 2: Deploy
```bash
vercel
```

You'll be asked a few questions:
1. **Set up and deploy?** → Yes
2. **Which scope?** → Select your account
3. **Link to existing project?** → No
4. **Project name?** → food-in-bellevue (or your choice)
5. **Directory?** → ./ (press Enter)
6. **Override settings?** → No

### Step 3: Production Deploy
After the preview deploy succeeds:
```bash
vercel --prod
```

This creates your production deployment!

---

## Your Blog Will Be Live At:
`https://food-in-bellevue.vercel.app`
(or your custom URL)

---

## Alternative: Deploy via GitHub

### 1. Push to GitHub
```bash
# Create a new repo on github.com first, then:
git remote add origin https://github.com/YOUR_USERNAME/food-in-bellevue.git
git push -u origin main
```

### 2. Import to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Click "Deploy"

Vercel will auto-detect Next.js and deploy automatically!

---

## Post-Deployment Checklist

After deployment, update:

### 1. Environment Variable
Create `.env.production` or set in Vercel dashboard:
```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

### 2. Test Your Live Site
- [ ] Homepage loads
- [ ] Blog posts load
- [ ] Search works
- [ ] Dark mode works
- [ ] Tags work
- [ ] RSS feed works (yoursite.com/rss.xml)
- [ ] Images load
- [ ] Mobile responsive

### 3. Optional: Custom Domain
In Vercel dashboard:
1. Go to your project
2. Settings → Domains
3. Add your custom domain
4. Follow DNS setup instructions

---

## Continuous Deployment

Once connected to Vercel:
- Every `git push` to `main` = automatic deployment
- Get preview URLs for branches
- Automatic HTTPS
- Global CDN
- Free SSL certificate

---

## Troubleshooting

### Build Fails
```bash
# Test build locally first:
npm run build
```

### Images Not Loading
- Unsplash images work automatically
- For local images, add to `public/images/`

### RSS Feed 404
- Should work at `/rss.xml`
- May take a few minutes to cache

---

## Performance Tips

Your blog is already optimized with:
✅ Static Site Generation (SSG)
✅ Image optimization
✅ Caching
✅ Minification
✅ Tree shaking

Vercel adds:
✅ Edge caching
✅ Global CDN
✅ Automatic compression
✅ HTTP/2

---

## Monitoring

Free tools to track your blog:
- **Vercel Analytics** - Built-in, free
- **Google Analytics** - Add tracking code
- **Search Console** - Submit sitemap

---

## Next Steps After Deployment

1. **Share your blog** on social media
2. **Submit to search engines**
   - Google Search Console
   - Bing Webmaster Tools
3. **Add more content** regularly
4. **Engage with readers** via comments
5. **Monitor analytics** to understand your audience

---

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- Your blog code: `/Users/zhongsea/testOpencode`

---

## Quick Deploy Command
```bash
cd /Users/zhongsea/testOpencode && vercel --prod
```

🎉 Your blog is production-ready! Deploy it now!
