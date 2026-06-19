# The Roster (Expo Go)

A two-screen Expo / React Native app, built to run in Expo Go.

- **Home** — photo, intro text, and a button that navigates to the Users screen.
- **Users** — fetches user records from `https://jsonplaceholder.typicode.com/users` and lists each person's name, username, email, and city.

A shared Header (with Home/Users nav links) and Footer appear on both screens. The header links also navigate between screens.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with the **Expo Go** app on your phone (Android: Expo Go app → Scan QR code; iOS: Camera app → Scan QR code), or press `a` / `i` in the terminal to open an Android/iOS simulator if you have one set up.

## Project structure

```
App.js                  -- navigation + font loading
src/
  components/
    Header.js            -- top nav, shown on every screen
    Footer.js             -- bottom credit line, shown on every screen
    Layout.js              -- wraps each screen with Header + Footer
  screens/
    HomeScreen.js
    UsersScreen.js
  theme/
    tokens.js             -- shared colors, fonts, spacing
```
