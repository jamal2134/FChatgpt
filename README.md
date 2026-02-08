# Internal Company System (Vite + React + Firebase)

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a local environment file:
   ```bash
   cp .env.example .env
   ```
3. Fill in Firebase Web App config values in `.env`.
4. Start app:
   ```bash
   npm run dev
   ```

## Firebase configuration
- `src/firebase/firebase.ts` initializes Firebase App, Auth, and Firestore using Vite env vars.
- Auth methods are in `src/app/providers/AuthProvider.tsx`.
- Firestore typed services are in `src/app/services`.

## Firebase Hosting
1. Install Firebase CLI globally:
   ```bash
   npm install -g firebase-tools
   ```
2. Login and initialize hosting:
   ```bash
   firebase login
   firebase init hosting
   ```
3. Update `.firebaserc` with your real Firebase project ID.
4. Build and deploy:
   ```bash
   npm run build
   npm run deploy
   ```

## Available scripts
- `npm run dev`: start Vite dev server
- `npm run build`: build production bundle
- `npm run preview`: preview production build
- `npm run deploy`: deploy to Firebase Hosting
