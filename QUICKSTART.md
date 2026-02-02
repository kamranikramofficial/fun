# 🚀 Quick Start Guide

Get your CelebrationCards app running in 5 minutes!

## Step 1: Install Dependencies (1 min)

```bash
cd "c:\Users\Morning Shift\Desktop\Card"
npm install
```

## Step 2: Create Environment File (2 min)

Create `.env.local` file in the project root:

```env
# MongoDB (choose one)
MONGODB_URI=mongodb://localhost:27017/celebration-cards

# Email (Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-gmail-app-password
EMAIL_FROM=CelebrationCards <noreply@celebrationcards.com>

# Base URL
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Gmail App Password Setup:
1. Go to https://myaccount.google.com/security
2. Enable 2-Step Verification
3. Go to App passwords
4. Select "Mail" and generate
5. Copy the password to `.env.local`

## Step 3: Start MongoDB (30 sec)

**Option A: Local MongoDB**
```bash
mongod
```

**Option B: MongoDB Atlas (Cloud)**
- Create free account at https://www.mongodb.com/cloud/atlas
- Create cluster
- Get connection string
- Update `MONGODB_URI` in `.env.local`

## Step 4: Run the App! (30 sec)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🎉 You're Done!

### Test It Out:

1. Click "Birthday Wishes"
2. Fill in the form:
   - Recipient Name: "Test User"
   - Your Email: your-email@gmail.com
   - Custom Message: "Happy Birthday!"
3. Click "Create Card & Get Link"
4. Copy the link and open in new tab
5. Watch the amazing cake animation build layer by layer! 🎂
6. Check your email for notification! 📧

### Try Valentine's Card:

1. Create a Valentine card
2. Click the "No" button
3. Watch it run away from your cursor! 😄
4. Try to click it 8 times - it disappears!

## 📱 Share Links:

Your card links look like:
```
http://localhost:3000/card/XyZ9aBc1De
```

Share via:
- WhatsApp
- Email
- Facebook
- Twitter
- SMS
- Any messaging app!

## 🛠️ Common Issues:

### "Cannot connect to MongoDB"
- Start MongoDB: `mongod`
- Or use MongoDB Atlas (cloud)

### "Email not sending"
- Check Gmail App Password
- Verify EMAIL_USER and EMAIL_PASSWORD in `.env.local`

### "Page not loading"
- Clear browser cache
- Run: `npm run dev` again
- Check console for errors

## 🎨 Customize:

### Change Colors:
Edit `app/globals.css`:
```css
:root {
  --primary: #FF6B9D;  /* Change this! */
  --secondary: #FFC371;
  --accent: #C779D0;
}
```

### Add Your Logo:
Edit `app/page.tsx` line 42:
```typescript
<h1 className="logo">YourBrandName</h1>
```

## 🚀 Deploy to Production:

### Vercel (Recommended - Free):
```bash
npm install -g vercel
vercel
```

Follow prompts, add environment variables, done!

### Manual Server:
```bash
npm run build
npm start
```

## 📧 Need Help?

- Check README-NEXTJS.md for full documentation
- Look at code comments
- Test with simple examples first

## ✨ Features to Try:

✅ Create birthday card with cake animation
✅ Valentine card with runaway button
✅ Custom messages
✅ Email notifications
✅ Share links with friends
✅ Track views and responses

**Have fun creating magical cards! 🎉💕**
