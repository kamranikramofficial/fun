# 🎉 Celebration Cards - Professional 3D Edition

A stunning, professional-grade celebration card generator with **Three.js 3D animations** and distinctive design aesthetics.

## ✨ Features

### 🎂 Birthday Card
- **3D Layer-by-Layer Cake Building Animation**
- Progressive cake assembly with chocolate, vanilla, and strawberry layers
- Animated candles with flickering flames
- Floating 3D balloons with physics
- Particle sparkles and confetti system
- Interactive 3D scene with auto-rotation

### 💖 Valentine's Day Card
- **3D Beating Heart** with dynamic color morphing
- Interactive "runaway No button" mechanic
- Flying hearts particle system
- Confetti explosion on "Yes" response
- Dramatic lighting and glow effects
- Full 3D environment with sunset backdrop

### 💍 Proposal Card
- **3D Diamond Ring** with realistic light refraction
- Rotating golden band
- Sparkling diamond with light beams
- Floating particle effects
- Luxury aesthetic with metallic materials

### 💒 Marriage Card
- **3D Church Model** with cross and bell tower
- Architectural details with pink and gold materials
- Floating bell with gentle animation
- Golden sparkles
- Romantic sunset lighting

### 🌹 Anniversary Card
- **3D Blooming Rose** with layered petals
- Organic petal movements
- Green stem with realistic materials
- Floating particle effects
- Warm gradient lighting

### 🎓 Graduation Card
- **3D Graduation Cap** with animated tassel
- Rotating cap with blue academic colors
- Golden tassel with physics
- Flying stars around the cap
- Achievement atmosphere

## 🎨 Design Philosophy

This implementation follows **professional frontend design principles**:

- **Distinctive Typography**: Pacifico for display, Fredoka for body, Caveat for signatures
- **Bold Color Palettes**: Gradient meshes, dramatic lighting, metallic materials
- **Motion Design**: Spring animations, particle systems, 3D physics
- **Spatial Depth**: Three.js 3D scenes, layered effects, environment mapping
- **Professional Polish**: Glass morphism, backdrop blur, dynamic shadows

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- MongoDB Atlas account OR local MongoDB
- Gmail account for email notifications

### Installation

1. **Clone and Install**
```bash
cd "c:\Users\Morning Shift\Desktop\Card"
npm install
```

2. **Configure Environment**

Create `.env.local` file with:
```env
# MongoDB (REQUIRED)
MONGODB_URI=your_mongodb_connection_string

# Email (REQUIRED for notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_gmail_app_password
EMAIL_FROM=Celebration Cards <your_email@gmail.com>

# Base URL
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

3. **Setup MongoDB Atlas**
- Go to https://cloud.mongodb.com
- Create cluster → Database Access → Add User
- Network Access → Add IP (0.0.0.0/0 for testing)
- Get connection string and update MONGODB_URI

4. **Setup Gmail App Password**
- Go to https://myaccount.google.com/apppasswords
- Enable 2-Step Verification
- Create new app password
- Copy password to EMAIL_PASSWORD

5. **Start Development Server**
```bash
npm run dev
```

Visit http://localhost:3000

## 📦 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **3D Graphics**: Three.js, React Three Fiber, Drei
- **Animations**: Framer Motion
- **Database**: MongoDB with Mongoose
- **Email**: Nodemailer
- **Styling**: CSS Modules with custom animations
- **TypeScript**: Full type safety

## 🎭 Card Animation Details

### Birthday Card
- **Stage 1** (1s): Cake plate appears
- **Stage 2** (2s): Bottom layer builds up
- **Stage 3** (3s): Middle layer stacks
- **Stage 4** (4s): Top layer + candles + message
- **Continuous**: Floating balloons, confetti rain

### Valentine Card
- **Initial**: Beating heart, flying hearts
- **Interaction**: Button runs away 8 times (shrinks each time)
- **Success**: Confetti explosion, color-morphing heart, rainbow effects

### Other Cards
- **Proposal**: Rotating diamond ring with light beams
- **Marriage**: Church with floating bell
- **Anniversary**: Blooming rose with animated petals
- **Graduation**: Spinning cap with flying stars

## 🎯 Key Features

✅ **3D Real-time Rendering** with WebGL  
✅ **Interactive Animations** with physics  
✅ **Shareable Links** with unique IDs  
✅ **Response Tracking** (Yes/No answers)  
✅ **Email Notifications** on card creation/view/response  
✅ **View Counter** for each card  
✅ **Custom Messages** support  
✅ **Mobile Responsive** 3D scenes  
✅ **Professional Design** aesthetic

## 🔧 Troubleshooting

### MongoDB Connection Issues
```bash
Error: authentication failed
```
**Solution**: Reset password in MongoDB Atlas → Database Access

### Email Not Sending
```bash
Error: Invalid login
```
**Solution**: Create Gmail App Password (not regular password)

### 3D Scene Not Rendering
**Solution**: Ensure Three.js packages installed:
```bash
npm install three @react-three/fiber @react-three/drei --legacy-peer-deps
```

### Build Errors
```bash
npm run build
```
Check for TypeScript errors and missing dependencies

## 📂 Project Structure

```
Card/
├── app/
│   ├── page.tsx                    # Home page
│   ├── create/[type]/page.tsx      # Card creation form
│   ├── card/[cardId]/page.tsx      # 3D card display
│   └── api/                        # API routes
├── components/
│   └── cards/
│       ├── BirthdayCard3D.tsx      # 3D birthday animation
│       ├── ValentineCard3D.tsx     # 3D valentine animation
│       └── SimpleCard3D.tsx        # 3D cards (proposal, marriage, etc.)
├── lib/
│   ├── mongodb.ts                  # Database connection
│   ├── email.ts                    # Email service
│   └── types.d.ts                  # TypeScript types
└── models/
    └── Card.ts                     # Mongoose schema
```

## 🎨 Customization

### Add New Card Type
1. Create 3D component in `components/cards/`
2. Add card type to `models/Card.ts`
3. Update `app/page.tsx` grid
4. Add route in `app/card/[cardId]/page.tsx`

### Modify Animations
Edit Three.js components:
- Adjust `useFrame()` for animation loops
- Modify geometry args for shapes
- Change materials for colors/effects
- Add/remove particle systems

## 🌐 Deployment

### Vercel (Recommended)
```bash
# Push to GitHub
git init
git add .
git commit -m "Initial commit"
git push

# Deploy on Vercel
# Connect GitHub repo
# Add environment variables
# Deploy!
```

### Environment Variables on Vercel
Add in Vercel Dashboard → Settings → Environment Variables:
- `MONGODB_URI`
- `EMAIL_HOST`
- `EMAIL_PORT`
- `EMAIL_USER`
- `EMAIL_PASSWORD`
- `EMAIL_FROM`
- `NEXT_PUBLIC_BASE_URL` (your Vercel URL)

## 📜 License

MIT License - Feel free to use for personal or commercial projects

## 🙏 Credits

- **Three.js** for 3D graphics
- **React Three Fiber** for React integration
- **Framer Motion** for 2D animations
- **Drei** for Three.js helpers

---

**Made with 💖 by the power of distinctive design and professional craftsmanship**

For support, create a shareable card and spread joy! ✨
