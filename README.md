# Pocket Atlas

A React Native travel wishlist for IN3210 Assignment 2. Index ending **18** selects Travel & Countries and Smart search. Find a destination by country, capital or two-letter code, open its guide, and save it for later. The moon button switches to a remembered dark theme.

## Run locally

Use Node.js 22.13 or later in the 22.x series (tested with 22.21), npm and an internet connection. From the project root run

```sh
npm ci
npm start
```

Use Expo Go for SDK 58. Connect the phone and computer to the same Wi-Fi network. On iPhone, scan the terminal QR code with Camera and tap the Expo Go prompt. On Android, scan inside Expo Go. After upgrading from an older SDK, stop any previous server and run `npm start -- --clear` once to generate a fresh QR code.

Alternatively, start an Android emulator with the Android SDK configured and run `npm run android`. For an iOS simulator use `npm run ios` on macOS. Run `npm run web` for a browser preview.

Sign in with **emilys** and **emilyspass**. [DummyJSON](https://dummyjson.com) simulates account creation at `POST /users/add`. Use fictional data only. After registering, sign in with the demo account because DummyJSON does not retain new users. Login uses `POST /auth/login`. No API key or environment file is needed.

## Screenshots

Captured from the running Expo web build at 390 × 844. Native appearance may vary.

| Login | Home | Details |
| --- | --- | --- |
| ![Sign in](screenshots/login.png) | ![Country directory](screenshots/home.png) | ![Sri Lanka guide](screenshots/details.png) |

| Favourites | Smart search | Dark mode |
| --- | --- | --- |
| ![Saved destination after reloading](screenshots/favourites.png) | ![Asia and sri combined](screenshots/search.png) | ![Dark favourites view](screenshots/dark.png) |

## Architecture

- `App.tsx` restores the session and loads the current account’s saved countries before mounting the signed-in screens. React Navigation switches between Auth and a stack containing Home and Favourites tabs plus Details. Both tabs open the same guide with a typed string ID.
- `src/auth` contains validation, forms, DummyJSON requests and secure session handling. Expo SecureStore holds the one-hour native session. Startup checks expiry and logout deletes it. Browser sign-in lasts until reload.
- `src/store.ts` connects the Redux Toolkit store, API middleware and favourites listener. `src/countries/api.ts` defines the two RTK Query endpoints. `Screens.tsx` renders lists, loading indicators, retry actions, empty states and details.
- `src/favourites` contains the toggle reducer and AsyncStorage listener. `src/ui.tsx` holds shared spacing, type styles, colours and Feather controls.

## Key decisions

1. **API choice.** The suggested REST Countries v3.1 endpoints returned HTTP 200 with a deprecation error in the body. [Countries API](https://countries.dev/countries) returned 250 countries and territories and provides [individual lookups by code](https://countries.dev/alpha/LK). Using its direct host avoids a browser redirect problem. [FlagCDN](https://flagcdn.com) provides consistent flag URLs. The country code remains visible if a flag fails.
2. **Separate server and local state.** RTK Query caches the list and individual guides independently, exposes loading and retry state and avoids hand-written request reducers. Passing only a code to Details keeps the navigation state small and lets the guide load its own data.
3. **Search locally.** The directory fits in one request. Typing updates the input immediately. An effect cancels the previous timer and commits the query after 350 ms. A memoised filter combines that query with the selected region. Case and accents are ignored. The region chip applies immediately. Try Asia with `sri`, then Europe for the empty state. Clear filters resets both controls.
4. **Keep favourites independent of the network.** Save a small card snapshot per country under a user-specific key. The listener queues writes in order so rapid taps cannot let an older save overwrite a newer one. The full guide still needs the API on a fresh launch. AsyncStorage also remembers the theme. Tokens stay out of Redux and AsyncStorage.

## Verification

```sh
npm run typecheck
npm run lint
npm test
npx expo export --platform android --platform ios --platform web
```

Jest covers form rules, matching by capital, conflicting filters, accent handling and toggling by code. For a device check, sign in, save Sri Lanka, switch to dark mode and fully close the app. Reopen within an hour and check the greeting, theme and Favourites. Remove the country from the list, sign out and reopen to verify the login screen. Launch without internet after signing in to check the list error, then reconnect and tap Retry.

See [AI usage](AI_USAGE.md) and the [demo walkthrough](DEMO.md).
