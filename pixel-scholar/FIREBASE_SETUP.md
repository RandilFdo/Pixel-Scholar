# Firebase Setup Guide for Pixel Scholar

## 🔥 Step-by-Step Firebase Configuration

### 1. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter project name: **"Pixel Scholar"**
4. Enable Google Analytics (optional but recommended)
5. Click "Create project"

### 2. Enable Authentication
1. In your Firebase project, click **"Authentication"** in the left sidebar
2. Click **"Get started"**
3. Go to **"Sign-in method"** tab
4. Enable **"Email/Password"** authentication
5. Click **"Save"**

### 3. Create Firestore Database
1. Click **"Firestore Database"** in the left sidebar
2. Click **"Create database"**
3. Choose **"Start in test mode"** (for development)
4. Select a location close to your users
5. Click **"Done"**

### 4. Get Firebase Configuration
1. Click the gear icon ⚙️ next to "Project Overview"
2. Select **"Project settings"**
3. Scroll down to **"Your apps"** section
4. Click the **Web** icon (</>) to add a web app
5. Enter app nickname: **"Pixel Scholar Web"**
6. **Copy the Firebase config object**

### 5. Update Firebase Config
1. Open `src/config/firebase.ts`
2. Replace the placeholder config with your actual Firebase config:

```typescript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-actual-app-id",
  measurementId: "your-measurement-id"
};
```

### 6. Set Up Firestore Security Rules
1. Go to **"Firestore Database"** → **"Rules"** tab
2. Replace the default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

3. Click **"Publish"**

### 7. Test the Authentication
1. Run your app: `npm run dev`
2. Click **"SIGNUP"** or **"LOGIN"** in the navigation
3. Try creating a new account
4. Check Firebase Console → Authentication to see the new user

## 🎯 Features Included

### ✅ Authentication
- **Email/Password Signup**: Create new accounts
- **Email/Password Login**: Sign in existing users
- **Form Validation**: Client-side validation for all fields
- **Error Handling**: User-friendly error messages
- **Success Notifications**: Confirmation messages

### ✅ User Data Storage
- **Firestore Integration**: Store user profiles and app data
- **Automatic Data Sync**: Save progress to cloud
- **Offline Support**: Works without internet connection
- **Data Migration**: Seamless data transfer between devices

### ✅ Security
- **Firebase Auth**: Secure authentication system
- **Firestore Rules**: User data protection
- **Input Validation**: Prevent malicious input
- **Error Handling**: Graceful error management

## 🚀 Usage

### For New Users:
1. Click **"SIGNUP"** in navigation
2. Enter username, email, and password
3. Account created automatically
4. Redirected to main app with fresh data

### For Returning Users:
1. Click **"LOGIN"** in navigation
2. Enter email and password
3. Data loaded from Firestore
4. Continue where you left off

### Landing Page Integration:
- Landing page buttons redirect to main app
- URL parameters trigger appropriate auth modal
- Seamless user experience

## 🔧 Troubleshooting

### Common Issues:
1. **"Firebase not initialized"**: Check your config in `firebase.ts`
2. **"Permission denied"**: Verify Firestore security rules
3. **"Invalid email"**: Check email format validation
4. **"Weak password"**: Ensure password is 6+ characters

### Debug Steps:
1. Check browser console for errors
2. Verify Firebase project settings
3. Test with different email addresses
4. Check Firestore data in Firebase Console

## 📱 Mobile Support
- Responsive design works on all devices
- Touch-friendly authentication forms
- Mobile-optimized error messages
- Cross-platform data sync

## 🔒 Privacy & Security
- User data encrypted in transit and at rest
- No passwords stored locally
- Firebase handles all security measures
- GDPR compliant data handling

---

**Ready to launch your authenticated Pixel Scholar app!** 🎓✨
