# TODO List for Expo + TypeScript App with Navigation and Firebase

## 1. Install Required Packages
- [x] Install @react-navigation/native, @react-navigation/native-stack, react-native-screens, react-native-safe-area-context using expo install.
- [x] Install expo-splash-screen.

## 2. Rename Firebase Config
- [x] Rename firebase/firebaseConfig.js to firebase/firebaseConfig.ts and update imports/exports for TypeScript.

## 3. Create Contexts Directory and ThemeContext
- [x] Create contexts/ directory.
- [x] Create contexts/ThemeContext.tsx with light/dark themes and toggle function.

## 4. Create Services Directory and Files
- [x] Create services/ directory.
- [x] Create services/authService.ts with User interface and functions: login, signup, logout, resetPassword.
- [x] Create services/firestoreService.ts with Item interface and CRUD functions: createItem, readItems (with onSnapshot), updateItem, deleteItem.

## 5. Create Screens Directory
- [x] Create screens/ directory.

## 6. Create Screen Files
- [x] Create screens/SplashScreen.tsx: Use Expo SplashScreen API, 2s delay, navigate to LoginScreen.
- [x] Create screens/LoginScreen.tsx: Email/password inputs, Firebase login, validation, navigate to HomeScreen on success. Add Sign Up and Forgot Password buttons.
- [x] Create screens/SignupScreen.tsx: Email/password inputs, Firebase signup, validation, navigate to LoginScreen on success.
- [x] Create screens/ForgotPasswordScreen.tsx: Email input, Firebase sendPasswordResetEmail, show message, navigate to LoginScreen.
- [x] Create screens/HomeScreen.tsx: Real-time Firestore items, group by category, highlight expiring items, buttons for Add Item, Edit, Reports, Profile.
- [x] Create screens/AddItemScreen.tsx: Form for name, category, quantity, expiryDate, notes, validation, use create/update, navigate back.
- [x] Create screens/ReportsScreen.tsx: Summaries for total items, expiring soon, groceries count, cleaning count.
- [x] Create screens/ProfileScreen.tsx: Logout button, dark/light mode toggle.

## 7. Update App.tsx
- [x] Replace content with NavigationContainer wrapped in ThemeProvider, Stack Navigator with all screens, initialRouteName 'SplashScreen'.

## 8. Test the App
- Run expo start and verify full flow: Splash -> Login -> Home (with features) -> other screens.
