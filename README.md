# KiranaConnect

KiranaConnect is a two-sided hyperlocal kirana ordering marketplace for the Indian market.

## Apps

- `mobile/` - Expo React Native app for store owners and customers.
- `backend/` - Node.js + Express API for admin/server-side operations and notifications.

## First Run

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy environment files:

   ```bash
   copy mobile\.env.example mobile\.env
   copy backend\.env.example backend\.env
   ```

3. Fill Firebase, Google Maps, and FCM credentials.

4. Start the mobile app:

   ```bash
   npm run mobile
   ```

5. Start the backend:

   ```bash
   npm run backend
   ```

## Build Order

1. Firebase setup + Phone OTP auth
2. Role selection + onboarding screens
3. Store registration flow
4. Customer home + nearby store discovery
5. Custom order entry + real-time order flow
6. UPI payment handoff
7. Notifications
8. Premium analytics dashboard
9. Ad banner system
