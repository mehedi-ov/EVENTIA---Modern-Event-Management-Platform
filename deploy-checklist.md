# 🚀 EVENTIA Deployment Checklist

## FRONTEND (Vercel)
- [ ] Push code to GitHub
- [ ] Go to vercel.com → Import project → Connect GitHub repo
- [ ] Set root directory to `client`
- [ ] Add environment variables in Vercel dashboard
- [ ] Deploy

## BACKEND (Render)
- [ ] Go to render.com → New Web Service
- [ ] Connect GitHub repo
- [ ] Set root directory to `server`
- [ ] Build Command: `npm install`
- [ ] Start Command: `npm start`
- [ ] Add environment variables
- [ ] Deploy

## DATABASE (MongoDB Atlas)
- [ ] Create account at mongodb.com/atlas
- [ ] Create cluster → Get connection string
- [ ] Add IP whitelist: 0.0.0.0/0 (allow all)
- [ ] Create database user

## STRIPE
- [ ] Go to stripe.com → Get live keys
- [ ] Set webhook: https://your-backend.onrender.com/webhooks/stripe

## TESTING
- [ ] Frontend loads: https://your-frontend.vercel.app
- [ ] Backend responds: https://your-backend.onrender.com/api/health
- [ ] Authentication works
- [ ] Events load
- [ ] Payments work