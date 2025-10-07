# Firebase Setup for Pixel Scholar Landing Page

## 🔥 Quick Setup Guide

### 1. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter project name: **"Pixel Scholar"**
4. Enable Google Analytics (optional)
5. Click "Create project"

### 2. Enable Authentication
1. In Firebase Console, click **"Authentication"** in the left sidebar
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
5. Enter app nickname: **"Pixel Scholar Landing"**
6. **Copy the Firebase config object**

### 5. Update Firebase Config
1. Open `firebase-config.js` in the landing page folder
2. Replace the placeholder config with your actual Firebase config:

```javascript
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
1. Open `http://localhost:8080` in your browser
2. Click **"GET STARTED"** or **"LOG IN"**
3. Try creating a new account
4. Check Firebase Console → Authentication to see the new user

## 🎯 Features Included

### ✅ Real Firebase Authentication
- **Email/Password Signup**: Creates real user accounts
- **Email/Password Login**: Authenticates existing users
- **User Data Storage**: Saves profiles to Firestore
- **Error Handling**: Firebase-specific error messages
- **Security**: Firebase handles all security measures

### ✅ User Profile Creation
- **Username**: Custom username for each user
- **XP & Coins**: Starting values for new users
- **Monster Collection**: Empty collection to start
- **Progress Tracking**: Level, streak, and login tracking

### ✅ Seamless Integration
- **Landing Page**: Beautiful modal with Firebase auth
- **Main App Redirect**: Users go to main app after auth
- **Data Persistence**: All data saved to cloud
- **Cross-Device Sync**: Works on any device

## 🚀 How It Works

1. **User clicks "GET STARTED"** on landing page
2. **Modal opens** with signup form
3. **User enters details** (username, email, password)
4. **Firebase creates account** and user profile
5. **User redirected** to main Pixel Scholar app
6. **Data synced** across all devices

## 🔧 Troubleshooting

### Common Issues:
1. **"Firebase not loaded"**: Check if `firebase-config.js` is loaded
2. **"Permission denied"**: Verify Firestore security rules
3. **"Invalid email"**: Check email format validation
4. **"Weak password"**: Ensure password is 6+ characters

### Debug Steps:
1. Check browser console for errors
2. Verify Firebase project settings
3. Test with different email addresses
4. Check Firestore data in Firebase Console

## 📱 Ready to Use!

Once configured, your landing page will have:
- ✅ Real user authentication
- ✅ Cloud data storage
- ✅ Beautiful pixel art UI
- ✅ Seamless app integration
- ✅ Professional error handling

**Your Pixel Scholar landing page is now ready for real users!** 🎓✨
