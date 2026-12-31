# WEZTURN — Firebase Setup & Deployment Guide

## 1. Environment Variables
`.env.local` is already configured with your `wezturn-portfolio` Firebase project credentials. For production hosting (e.g., Vercel), add all `NEXT_PUBLIC_FIREBASE_*` variables from `.env.example` to your hosting environment.

## 2. Enable Firebase Services
In the [Firebase Console](https://console.firebase.google.com/project/wezturn-portfolio):
1. **Authentication**: Enable **Email/Password** sign-in provider. Keep public sign-up disabled in your app (already enforced).
2. **Cloud Firestore**: Create the database in Production mode.
3. **Firebase Storage**: Enable Storage for media uploads.

## 3. Create Your First Administrator User
1. Go to **Authentication -> Users -> Add user** and create your admin email + password.
2. Copy the new user's **User UID**.
3. Go to **Firestore Database -> Start collection**:
   - Collection ID: `adminUsers`
   - Document ID: `<paste the User UID>`
   - Fields:
     - `role` (string): `admin`
     - `email` (string): `<your admin email>`
   *(Alternatively, set `{ "admin": true }` as a Firebase Auth Custom Claim using the Firebase Admin SDK.)*

## 4. Deploy Security Rules
Install the Firebase CLI and deploy the included `firestore.rules` and `storage.rules`:
```bash
npm install -g firebase-tools
firebase login
firebase use wezturn-portfolio
firebase deploy --only firestore:rules,storage
```

## 5. Seed Initial CMS Content
1. Visit `/admin/login` and sign in with your admin account.
2. On `/admin/dashboard`, click **"Initialize / Sync Default Data"** to populate Firestore with the initial WEZTURN configuration, services, projects, technologies, and FAQs.
3. Customize anything in `/admin/website/*` and click **"Publish Changes"** to push drafts live.
