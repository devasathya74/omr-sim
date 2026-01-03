# OMR Master - Next Gen

A modern, full-featured OMR (Optical Mark Recognition) practice and analysis platform built with React Router v7, Firebase, and AI-powered insights.

## Features

### Authentication
- **Email/Password Authentication** - Secure user login and registration
- **Guest Mode** - Anonymous login for quick access
- **Persistent Sessions** - Automatic session restoration
- **Proper Logout** - Clean session termination with data cleanup

### Quiz System
- **Customizable Practice Tests**
  - Configurable number of questions (5-200)
  - Adjustable time limits
  - Custom negative marking
  - 4 or 5 option MCQs
- **Real-time Timer** - Countdown with auto-submit on timeout
- **Question Navigation**
  - Previous/Next buttons
  - Quick jump to any question via question map
  - Visual progress tracking
- **Time Tracking** - Per-question timing analytics
- **Auto-save** - Automatic submission on time expiry

### Performance Analysis
- **Detailed Reports**
  - Score breakdown (Correct, Wrong, Skipped)
  - Per-question analysis
  - Time spent per question
  - Visual status indicators
- **Answer Key Input**
  - Manual answer key entry
  - Score calculation with negative marking
  - Persistent storage
- **AI-Powered Insights** (For registered users)
  - Gemini AI integration
  - Performance analysis in Hindi
  - Strategic improvement suggestions
  - Speed and accuracy feedback

### AI Features (Registered Users Only)
- **Daily Motivational Quotes** - AI-generated quotes in Hindi (cached for 24h)
- **Exam Strategy Generator** - Personalized study plans based on target exam
- **Performance Insights** - Detailed analysis with actionable feedback

### User Experience
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Progressive Web App (PWA)** - Install as app on Android/iOS
- **Touch-Optimized** - All buttons meet 44x44px minimum touch targets
- **Offline Support** - Service worker caching for essential assets
- **Modern UI** - Clean, professional interface with smooth animations
- **Real-time Updates** - Firestore integration for instant data sync
- **Local Caching** - Smart caching for AI features to reduce API calls
- **Toast Notifications** - User-friendly feedback for all actions

## Technology Stack

- **Frontend**: React 19, TypeScript
- **Routing**: React Router v7
- **Styling**: CSS Modules, Custom Design System
- **Backend**: Firebase (Firestore, Authentication)
- **AI**: Google Gemini API
- **Fonts**: Google Fonts (Outfit, Inter)
- **Icons**: SVG-based custom icons

## Key Fixes Implemented

### 1. **Authentication Issues**
- ✅ Fixed logout functionality with proper Firebase signOut
- ✅ Added session cleanup on logout
- ✅ Implemented proper loading states
- ✅ Fixed anonymous user handling

### 2. **Firebase Integration**
- ✅ Proper Firebase initialization
- ✅ Real-time data synchronization
- ✅ Firestore queries with proper error handling
- ✅ Document updates and deletions
- ✅ User-specific data filtering

### 3. **AI Response Issues**
- ✅ Implemented retry logic with exponential backoff
- ✅ Added proper error handling and fallbacks
- ✅ Smart caching to prevent rate limiting
- ✅ Graceful degradation for AI failures
- ✅ User-friendly error messages
- ✅ Optional chaining to prevent crashes
- ✅ Safety settings configuration

### 4. **State Management**
- ✅ Proper React state management with hooks
- ✅ Context API for auth state
- ✅ Local storage for caching
- ✅ Real-time Firestore listeners

### 5. **UI/UX Improvements**
- ✅ Responsive design across all devices
- ✅ Smooth animations and transitions
- ✅ Loading states for async operations
- ✅ Confirmation dialogs for destructive actions
- ✅ Toast notifications for user feedback
- ✅ Accessibility considerations

### 6. **Performance Optimizations**
- ✅ Component code splitting
- ✅ Efficient re-rendering
- ✅ Debounced API calls
- ✅ Smart caching strategies
- ✅ Optimized Firestore queries

## Project Structure

```
app/
├── components/
│   ├── auth/              # Login/Signup forms
│   ├── dashboard/         # Dashboard, Motivation, Strategy
│   ├── quiz/              # Quiz interface and controls
│   ├── history/           # Attempt history and reports
│   └── ui/                # Reusable UI components
├── hooks/
│   ├── use-auth.tsx       # Authentication context
│   └── use-toast.ts       # Toast notifications
├── lib/
│   ├── firebase.ts        # Firebase configuration
│   └── gemini.ts          # Gemini AI integration
├── routes/
│   └── home.tsx           # Main application route
├── types/
│   └── omr.ts             # TypeScript type definitions
├── utils/
│   ├── time.ts            # Time formatting utilities
│   └── scoring.ts         # Score calculation logic
└── styles/                # Global styles and theme
```

## Configuration

### Firebase
Firebase credentials are pre-configured in `app/lib/firebase.ts`. The app uses:
- **Firestore** for data storage
- **Authentication** for user management
- Collection path: `/artifacts/omr-master-app/public/data/omr_attempts`

### Gemini AI
- API key configured in `app/lib/gemini.ts`
- Features token limits and retry logic
- Fallback mechanisms for failures
- 24-hour caching for quota management

## Usage

### For Students
1. **Sign up** or **Continue as Guest**
2. Configure your practice test (questions, time, scoring)
3. Start the simulation
4. Answer questions using the OMR-style interface
5. Submit or auto-submit on timeout
6. View detailed performance reports
7. Input answer keys to calculate scores
8. Get AI-powered insights (registered users only)

### For Registered Users
- Access AI motivational quotes daily
- Generate personalized exam strategies
- Receive detailed performance analysis in Hindi
- Track all attempts with full history

## Getting Started

### Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type check
npm run typecheck

# Build for production
npm run build
```

### Testing on Mobile (Android)

1. Start dev server: `npm run dev`
2. Find your local IP address
3. On Android device (same WiFi): Open `http://YOUR_IP:5173`
4. In Chrome: Menu → "Add to Home screen"

See [MOBILE_DEPLOYMENT.md](MOBILE_DEPLOYMENT.md) for complete instructions.

### Deploying to Production

**Vercel** (Recommended):
```bash
git push origin main  # Auto-deploys from GitHub
```

**Netlify**:
- Connect GitHub repository
- Build: `npm run build`
- Publish: `build/client`

**Firebase Hosting**:
```bash
npm install -g firebase-tools
firebase init hosting
npm run build
firebase deploy
```

## Features by User Type

### Guest Users
- ✅ Practice tests with full timer
- ✅ Basic score calculation
- ✅ Attempt history
- ✅ Manual answer key input
- ❌ AI motivational quotes
- ❌ AI strategy generator
- ❌ AI performance insights

### Registered Users
- ✅ All guest features
- ✅ AI motivational quotes (Hindi)
- ✅ AI exam strategy generator
- ✅ AI performance analysis
- ✅ Persistent data across devices

## Platform Support

### Desktop Browsers
- Chrome (recommended)
- Firefox
- Safari
- Edge

### Mobile Devices
- ✅ **Android** - Chrome, Firefox, Samsung Internet
- ✅ **iOS/iPadOS** - Safari, Chrome
- ✅ **Install as PWA** - Works like a native app
- ✅ **Offline capable** - Core features work without internet

See [MOBILE_DEPLOYMENT.md](MOBILE_DEPLOYMENT.md) for detailed mobile deployment instructions.

## Security Features

- Firebase Authentication
- User-specific data isolation
- Secure API key handling
- No sensitive data in localStorage
- HTTPS required in production

## Future Enhancements

- Export reports as PDF
- Graphical performance charts
- Subject-wise categorization
- Peer comparison
- Custom question banks
- Push notifications for reminders
- Native app features via Capacitor

## License

MIT License - Feel free to use for educational purposes.

## Credits

Built with modern web technologies:
- React Router v7
- Firebase
- Google Gemini AI
- Custom design system with Radix colors

---

**Note**: This is a practice and educational tool. For production deployment, ensure proper environment variable management and security configurations.
