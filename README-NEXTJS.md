# 🎉 CelebrationCards - Next.js Full Stack Application

A stunning, production-ready celebration card generator built with Next.js, MongoDB, and email notifications. Create beautiful animated cards with shareable links!

## ✨ Features

### 🎂 Birthday Cards
- **Layer-by-layer cake animation** - Watch the cake build progressively (3 layers!)
- Floating balloons and confetti
- Animated candles with flickering flames
- Custom messages support
- Shareable links

### 💕 Valentine's Day Cards
- **Interactive "No" button** that runs away when you try to click it!
- Button shrinks and eventually disappears after 8 attempts
- Beautiful confession animation
- Confetti burst on "Yes" response
- Email notification when recipient responds

### 💍 Other Card Types
- **Proposal** - Sparkling ring with romantic animations
- **Marriage** - Flying doves and celebration themes
- **Anniversary** - Falling rose petals
- **Graduation** - Tossing graduation caps

### 🔥 Backend Features
- **MongoDB Database** - Stores cards, messages, and responses
- **Email Notifications** - Notifies sender when card is viewed/responded
- **Unique Shareable Links** - Each card gets a unique ID
- **Response Tracking** - Track views and answers
- **Custom Messages** - Users can add personal messages

## 🚀 Tech Stack

- **Next.js 14** (App Router)
- **React 18** with TypeScript
- **Framer Motion** - Advanced animations
- **MongoDB** with Mongoose
- **Nodemailer** - Email notifications
- **CSS Modules** - Scoped styling

## 📦 Installation

### Prerequisites
- Node.js 18+ installed
- MongoDB installed locally OR MongoDB Atlas account
- Gmail account for email notifications (or other SMTP service)

### Step 1: Install Dependencies

```bash
cd "c:\Users\Morning Shift\Desktop\Card"
npm install
```

### Step 2: Setup Environment Variables

Create a `.env.local` file in the root directory:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/celebration-cards
# OR use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/celebration-cards

# Email Configuration (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=CelebrationCards <noreply@celebrationcards.com>

# Base URL
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Step 3: Setup Gmail App Password (for email notifications)

1. Go to Google Account settings
2. Enable 2-Factor Authentication
3. Go to Security > App passwords
4. Generate an app password for "Mail"
5. Use this password in `EMAIL_PASSWORD`

### Step 4: Start MongoDB

**Local MongoDB:**
```bash
mongod
```

**Or use MongoDB Atlas** (cloud) - just update `MONGODB_URI` in `.env.local`

### Step 5: Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
Card/
├── app/
│   ├── api/
│   │   └── cards/
│   │       ├── route.ts                    # POST: Create card, GET: List cards
│   │       └── [cardId]/
│   │           ├── route.ts                # GET: Get card details
│   │           ├── view/route.ts           # POST: Track card view
│   │           └── respond/route.ts        # POST: Record yes/no response
│   ├── card/[cardId]/
│   │   └── page.tsx                        # Dynamic card display page
│   ├── create/[type]/
│   │   └── page.tsx                        # Card creation form
│   ├── layout.tsx                          # Root layout
│   ├── page.tsx                            # Home page
│   └── globals.css                         # Global styles
├── components/
│   └── cards/
│       ├── BirthdayCard.tsx                # Birthday card with cake animation
│       ├── BirthdayCard.css
│       ├── ValentineCard.tsx               # Valentine with runaway button
│       ├── ValentineCard.css
│       ├── SimpleCards.tsx                 # Other card types
│       └── SimpleCard.css
├── lib/
│   ├── mongodb.ts                          # MongoDB connection
│   ├── email.ts                            # Email service
│   └── types.d.ts                          # TypeScript definitions
├── models/
│   └── Card.ts                             # Mongoose schema
├── package.json
├── next.config.js
├── tsconfig.json
└── .env.local                              # Environment variables (create this)
```

## 🎯 How It Works

### 1. Create a Card
1. User selects card type (Birthday, Valentine, etc.)
2. Fills form with:
   - Recipient name (required)
   - Custom message (optional)
   - Sender email (optional, for notifications)
   - Sender name (optional)
3. Clicks "Create Card"
4. Backend generates unique ID (10 characters)
5. Saves to MongoDB
6. Sends email with shareable link
7. Returns link to user

### 2. Share the Link
- Copy link: `http://localhost:3000/card/abc123xyz`
- Share via WhatsApp, Email, SMS, Social Media
- Anyone with link can view the card

### 3. Recipient Views Card
- Opens link in browser
- Beautiful animated card loads
- Backend tracks view
- Sender receives email notification (if provided)

### 4. Recipient Responds (Valentine/Proposal)
- Valentine card has Yes/No buttons
- "No" button runs away (fun interaction!)
- On "Yes", saves response to database
- Sends email to sender with response

## 🎨 API Endpoints

### Create Card
```http
POST /api/cards
Content-Type: application/json

{
  "cardType": "birthday",
  "recipientName": "John Doe",
  "customMessage": "Happy Birthday my friend!",
  "senderEmail": "sender@example.com",
  "senderName": "Jane"
}

Response:
{
  "success": true,
  "cardId": "abc123xyz",
  "cardLink": "http://localhost:3000/card/abc123xyz"
}
```

### Get Card
```http
GET /api/cards/abc123xyz

Response:
{
  "success": true,
  "card": {
    "cardId": "abc123xyz",
    "cardType": "birthday",
    "recipientName": "John Doe",
    "customMessage": "Happy Birthday!",
    "viewCount": 5,
    "responses": [...]
  }
}
```

### Track View
```http
POST /api/cards/abc123xyz/view
```

### Record Response
```http
POST /api/cards/abc123xyz/respond
Content-Type: application/json

{
  "answer": "yes"
}
```

## 🎭 Special Animations

### Birthday Card - Layer-by-Layer Cake
The birthday card features a stunning 3-tier cake that builds progressively:
1. Plate appears first
2. Bottom layer (largest) builds from bottom up
3. Middle layer appears on top
4. Top layer with candles
5. Flames flicker realistically
6. Each layer has unique colors and frosting

### Valentine Card - Runaway "No" Button
The "No" button has special behavior:
- Moves away when you hover/touch
- Gets smaller with each attempt
- Moves faster and further each time
- After 8 attempts, disappears
- Auto-selects "Yes" - love always wins!

## 📧 Email Notifications

Three types of emails:
1. **Card Created** - Link and preview
2. **Card Viewed** - Notification with view count
3. **Response Received** - Yes/No answer

## 🌐 Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Import to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

```bash
npm run build
npm start
```

### Deploy to Your Own Server

```bash
npm run build
pm2 start npm --name "celebration-cards" -- start
```

## 🔒 Security Features

- Email validation
- Rate limiting ready
- Input sanitization
- MongoDB injection protection
- CORS configuration
- Environment variable protection

## 🎨 Customization

### Add New Card Type

1. Add to `cardConfig` in `app/create/[type]/page.tsx`
2. Create component in `components/cards/`
3. Add to `cardComponents` in `app/card/[cardId]/page.tsx`
4. Update Card model enum in `models/Card.ts`

### Customize Colors

Edit CSS files in:
- `app/globals.css` (global colors)
- `components/cards/*.css` (individual cards)

### Customize Animations

Framer Motion animations in component files:
- `components/cards/BirthdayCard.tsx`
- `components/cards/ValentineCard.tsx`

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: MongooseError: The `uri` parameter to `openUri()` must be a string
```
**Solution:** Check `.env.local` file exists and has `MONGODB_URI`

### Email Not Sending
**Solution:** 
- Verify Gmail App Password
- Check EMAIL_USER and EMAIL_PASSWORD
- Enable "Less secure app access" if using regular password

### Build Errors
```bash
rm -rf .next node_modules
npm install
npm run dev
```

## 📱 Mobile Responsive

All cards are fully responsive:
- Adaptive layouts for mobile/tablet/desktop
- Touch-friendly interactions
- Optimized animations for mobile performance

## 🚀 Performance

- Server-side rendering (SSR)
- Lazy loading components
- Optimized images
- Cached database connections
- Minimal bundle size

## 📊 Analytics (Optional)

Add Google Analytics or tracking:
```typescript
// app/layout.tsx
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>{children}</body>
      <GoogleAnalytics gaId="G-XXXXXXXXXX" />
    </html>
  )
}
```

## 🤝 Contributing

1. Fork the project
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open Pull Request

## 📄 License

MIT License - Feel free to use for personal or commercial projects!

## ❤️ Made with Love

Created to spread joy and make celebrating special moments even more magical!

---

**Need help?** Check the code comments or create an issue!

**Enjoy creating beautiful cards! 🎉💕✨**
