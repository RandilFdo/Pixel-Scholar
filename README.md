# 🎓 Pixel Scholar - Gamified Study Platform

<div align="center">

![Pixel Scholar](https://img.shields.io/badge/Pixel%20Scholar-Study%20Platform-blue?style=for-the-badge&logo=react)

*A gamified study companion that transforms learning into an adventure with evolving monsters and productivity tracking!*

[![React](https://img.shields.io/badge/React-18.x-blue.svg?style=flat&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF.svg?style=flat&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.x-38B2AC.svg?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-Latest-orange.svg?style=flat&logo=firebase)](https://firebase.google.com/)

</div>

## 🌟 Project Overview

Pixel Scholar is a comprehensive gamified study platform consisting of two main components:

1. **🎮 Main Web App** (`pixel-scholar/`) - A full-featured study companion with monster evolution
2. **🌐 Landing Page** (`pixel-scholar-landing/`) - Marketing website to showcase the platform

<img width="2559" height="1466" alt="image" src="https://github.com/user-attachments/assets/9778c91d-a79b-4c16-8835-b5de9f3b5017" />

### 🎯 Core Concept

Transform studying into an engaging adventure where students:
- 🕐 Track study sessions with a built-in timer
- ⭐ Earn XP and level up their study monster
- 🔥 Build daily study streaks
- 👥 Connect with friends and compete
- 🐉 Watch their monster evolve through study milestones

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Firebase project** (for authentication and data)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/pixel-scholar.git
   cd pixel-scholar
   ```

2. **Install dependencies for main app**
   ```bash
   cd pixel-scholar
   npm install
   ```

3. **Install dependencies for landing page**
   ```bash
   cd ../pixel-scholar-landing
   npm install
   ```

4. **Set up Firebase**
   - Create a Firebase project
   - Enable Authentication and Firestore
   - Copy configuration to respective projects

---

## 📁 Project Structure

```
Pixel-Scholar/
├── 📱 pixel-scholar/              # Main Web Application
│   ├── src/
│   │   ├── components/            # React components
│   │   ├── pages/                 # Main app screens
│   │   ├── hooks/                 # Custom React hooks
│   │   ├── context/               # React context providers
│   │   ├── utils/                 # Utility functions
│   │   └── config/                # Firebase configuration
│   ├── public/                    # Static assets
│   └── dist/                      # Built application
│
├── 🌐 pixel-scholar-landing/      # Landing Page
│   ├── index.html                 # Main landing page
│   ├── styles.css                 # Landing page styles
│   ├── script.js                  # Landing page logic
│   └── public/                    # Landing page assets
│
└── 📄 README.md                   # This file
```

---

## 🎮 Main Web App Features

### 🕐 Study Timer & Tracking
- **Session Management**: Start, pause, and stop study sessions
- **XP System**: Earn experience points for each minute studied
- **Bonus Rewards**: Extra XP for longer study sessions
- **Session History**: Track all your study sessions

### 🐉 Monster Evolution System
- **3 Evolution Stages**: Watch your monster grow stronger
- **XP-Based Progression**: Evolution tied to study achievements
- **Visual Feedback**: Beautiful monster artwork for each stage
- **Achievement Unlocks**: New monsters and themes

### 🔥 Streak System
- **Daily Tracking**: Build consistent study habits
- **Streak Rewards**: Special bonuses for maintaining streaks
- **Streak Recovery**: Tools to help maintain momentum
- **Achievement Badges**: Unlock rewards for milestones

### 👥 Social Features
- **Friends System**: Connect with study partners
- **Progress Sharing**: See friends' study progress
- **Competition**: Friendly competition to stay motivated
- **Leaderboards**: Track top performers

### 🎨 Personalization
- **Multiple Themes**: Choose your preferred study environment
- **Custom Backgrounds**: Personalize your study space
- **Monster Customization**: Unlock different monster types
- **Dark/Light Mode**: Comfortable viewing in any setting

### 📊 Analytics & Insights
- **Study Statistics**: Detailed analysis of study patterns
- **Progress Tracking**: Visual progress indicators
- **Goal Setting**: Set and track study goals
- **Performance Insights**: Understand your study habits

---

## 🌐 Landing Page Features

### 🎯 Marketing & Conversion
- **Hero Section**: Compelling introduction to the platform
- **Feature Showcase**: Highlight key app features
- **Monster Gallery**: Showcase the evolution system
- **Testimonials**: Social proof and user feedback
- **Call-to-Action**: Clear signup and download buttons

### 📱 Responsive Design
- **Mobile-First**: Optimized for all device sizes
- **Fast Loading**: Optimized performance
- **SEO Optimized**: Search engine friendly
- **Accessibility**: WCAG compliant design

### 🔗 Integration
- **App Store Links**: Direct links to download
- **Social Media**: Connect on social platforms
- **Newsletter**: Email subscription for updates
- **Contact Forms**: Easy communication channels

---

## 🛠️ Technical Stack

### Main Web App (`pixel-scholar/`)
| Technology | Purpose | Version |
|------------|---------|---------|
| **React** | Frontend framework | 18.x |
| **TypeScript** | Type safety | 5.x |
| **Vite** | Build tool | 5.x |
| **Tailwind CSS** | Styling | 3.x |
| **Firebase** | Backend services | Latest |
| **React Router** | Navigation | 6.x |

### Landing Page (`pixel-scholar-landing/`)
| Technology | Purpose | Version |
|------------|---------|---------|
| **HTML5** | Structure | - |
| **CSS3** | Styling | - |
| **JavaScript** | Interactivity | ES6+ |
| **Firebase** | Analytics | Latest |

---

## 🚀 Development

### Running the Main App

```bash
cd pixel-scholar
npm run dev
```

Visit `http://localhost:5173` to view the app.

### Running the Landing Page

```bash
cd pixel-scholar-landing
# Serve with any static server or open index.html directly
python -m http.server 8000
# or
npx serve .
```

### Building for Production

```bash
# Main app
cd pixel-scholar
npm run build

# Landing page is already static HTML/CSS/JS
```

---

## 🔧 Configuration

### Firebase Setup

1. **Create Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable Authentication (Email/Password)
   - Enable Firestore Database

2. **Configure Authentication**
   ```javascript
   // In firebase.ts
   import { initializeApp } from 'firebase/app';
   import { getAuth } from 'firebase/auth';
   import { getFirestore } from 'firebase/firestore';

   const firebaseConfig = {
     // Your Firebase config
   };

   export const app = initializeApp(firebaseConfig);
   export const auth = getAuth(app);
   export const db = getFirestore(app);
   ```

3. **Environment Variables**
   ```bash
   # Create .env file
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   ```

---

## 🎨 Design System

### Color Palette
- **Primary**: Study-focused blues and greens
- **Secondary**: Warm oranges for achievements
- **Accent**: Purple for premium features
- **Neutral**: Grays for text and backgrounds

### Typography
- **Headings**: Bold, modern sans-serif
- **Body**: Clean, readable font stack
- **Monospace**: Code and data display

### Components
- **Cards**: Elevated content containers
- **Buttons**: Consistent interaction elements
- **Forms**: User-friendly input designs
- **Modals**: Overlay content presentation

---

## 📱 Browser Support

| Browser | Version | Support |
|---------|---------|---------|
| **Chrome** | 90+ | ✅ Full |
| **Firefox** | 88+ | ✅ Full |
| **Safari** | 14+ | ✅ Full |
| **Edge** | 90+ | ✅ Full |
| **Mobile Safari** | 14+ | ✅ Full |
| **Chrome Mobile** | 90+ | ✅ Full |

---

## 🧪 Testing

```bash
# Run tests for main app
cd pixel-scholar
npm run test

# Run linting
npm run lint

# Type checking
npm run type-check
```

---

## 📦 Deployment

### Main App (Vercel/Netlify)
```bash
# Build the app
npm run build

# Deploy to Vercel
npx vercel

# Or deploy to Netlify
npx netlify deploy --prod --dir=dist
```

### Landing Page (GitHub Pages/Netlify)
```bash
# Simply upload the pixel-scholar-landing folder
# to your hosting provider
```

---

## 🔮 Future Roadmap

### Phase 1: Enhanced Features
- [ ] Advanced study analytics
- [ ] Custom study goals
- [ ] Study group features
- [ ] Mobile app companion

### Phase 2: Social Features
- [ ] Study challenges
- [ ] Community forums
- [ ] Study buddy matching
- [ ] Achievement sharing

### Phase 3: Advanced Gamification
- [ ] Multiple monster types
- [ ] Monster battles
- [ ] Seasonal events
- [ ] Premium features

### Phase 4: Platform Expansion
- [ ] Mobile apps (iOS/Android)
- [ ] Desktop applications
- [ ] Browser extensions
- [ ] API for third-party integrations

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Development Guidelines
- Follow React and TypeScript best practices
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Ensure responsive design

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Inspiration**: Forest, Habitica, and other productivity apps
- **Design**: Material Design principles and modern UI patterns
- **Community**: React, TypeScript, and Firebase communities
- **Artwork**: Custom monster designs and pixel art

---

## 📞 Support & Community

- 🐛 **Bug Reports**: [GitHub Issues](https://github.com/yourusername/pixel-scholar/issues)
- 💡 **Feature Requests**: [GitHub Discussions](https://github.com/yourusername/pixel-scholar/discussions)
- 💬 **Discord**: [Join our community](https://discord.gg/pixel-scholar)
- 📧 **Email**: support@pixel-scholar.com

---

<div align="center">

**Made with ❤️ for students worldwide**

*Transform your study habits into an epic adventure!*

[![GitHub stars](https://img.shields.io/github/stars/yourusername/pixel-scholar?style=social)](https://github.com/yourusername/pixel-scholar)
[![GitHub forks](https://img.shields.io/github/forks/yourusername/pixel-scholar?style=social)](https://github.com/yourusername/pixel-scholar/fork)

</div>
