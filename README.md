# Pocket Atlas

**IN3210 Mobile Applications Development | Assignment 2**

Pocket Atlas is a React Native app for exploring countries and building a travel wishlist. Search by country, capital or two-letter code, open a country guide and save destinations for later.

My index ends in **18**, so the domain is **Travel & Countries** and the extra feature is **Smart search**. The bonus feature is a dark mode toggle that remembers the last setting.

## Run locally

Use Node.js 22.13 or later in the 22.x series, npm, an internet connection and Expo Go for SDK 58. No API key or environment file is required.

```sh
git clone https://github.com/MithilaRasanjith/pocket-atlas.git
cd pocket-atlas
npm ci
npm start
```

Connect the computer and phone to the same Wi-Fi network. Keep the terminal open.

- **iPhone** — Sign in to the same Expo account in Expo Go and the CLI. If necessary, stop the server, run `npx expo login`, then restart with `npm start`. Scan the terminal QR code with Camera.
- **Android** — Scan the terminal QR code inside Expo Go.
- **Browser** — Run `npm run web`. Reloading the page ends the browser session. Sign in again to see saved favourites.

### Demo account

Use these public DummyJSON credentials on the Pocket Atlas login screen.

| Username | Password |
| --- | --- |
| `emilys` | `emilyspass` |

[DummyJSON](https://dummyjson.com) simulates registration through `POST /users/add`. Use fictional details. New accounts are temporary, so use the demo credentials above after registering.

### Try smart search

1. Select **Asia** on Home and type `sri`. After a short pause, the list shows Sri Lanka.
2. Keep the same text and select **Europe**. The app displays **No matches** because both conditions must match.
3. Tap **Clear filters** to reset the text and region. Search for `LK` to find Sri Lanka by code.

## Screenshots

Captured from the running Expo web build at 390 × 844. Native appearance may vary.

| Login | Home | Details |
| --- | --- | --- |
| ![Sign in](screenshots/login.png) | ![Country directory](screenshots/home.png) | ![Sri Lanka guide](screenshots/details.png) |

| Favourites | Smart search | Dark mode |
| --- | --- | --- |
| ![Saved destination after reloading](screenshots/favourites.png) | ![Asia and sri combined](screenshots/search.png) | ![Dark favourites view](screenshots/dark.png) |

## Architecture

| Area | Implementation |
| --- | --- |
| Navigation | [App.tsx](App.tsx) restores the session and saved list. React Navigation separates the authentication flow from the Home and Favourites tabs. Both tabs open Details with a typed country code. |
| Authentication | [Validation](src/auth/validation.ts) checks form inputs. [Session handling](src/auth/session.ts) calls DummyJSON, stores the native session in Expo SecureStore, checks its one-hour expiry on startup and deletes it on logout. |
| Country data | The [Redux Toolkit store](src/store.ts) connects [RTK Query endpoints](src/countries/api.ts) to the [screens](src/countries/Screens.tsx), which handle loading, retry and empty states. |
| Favourites | The [reducer](src/favourites/slice.ts) toggles a country by code. A [listener](src/favourites/persistence.ts) saves the updated list to AsyncStorage. |
| Appearance | [Shared controls and theme tokens](src/ui.tsx) define colours, spacing, typography and Feather icons. AsyncStorage remembers the theme. |

## Key decisions

### Why use Countries API?

The suggested REST Countries v3.1 endpoints returned a deprecation message even though the HTTP status was 200. [Countries API](https://countries.dev/countries) returned 250 countries and territories during testing and supports [individual country lookups](https://countries.dev/alpha/LK). Using the direct host also avoided a browser redirect issue. Flags come from [FlagCDN](https://flagcdn.com), with the country code as a fallback.

### Why use RTK Query?

The directory and a country guide need different amounts of data. RTK Query caches them separately and supplies loading and error states. Passing just `LK` to Details lets that screen request Sri Lanka’s full guide regardless of which tab opened it.

### Why filter on the phone?

The directory fits in one request. Each keystroke updates the search box immediately and cancels the previous timer. After 350 ms without another keystroke, the app updates the query. The [search function](src/countries/model.ts) ignores case and accents and combines the query with the selected region. Changing a chip applies immediately without another API call.

### Why save a copy of each favourite?

Saving the name, code, region, capital and flag URL lets Favourites display saved cards before another directory request completes. Each account has its own storage key. Writes run in order so a slower save cannot overwrite a later change. Images and full guides may still need the network. The native authentication token stays in SecureStore.

## Verification

```sh
npm run typecheck
npm run lint
npm test
npx expo export --platform all
```

Seven Jest tests cover [form validation](src/auth/validation.test.ts), [search and favourite toggling](src/countries/model.test.ts).

To check persistence on a phone, save Sri Lanka, switch to dark mode and fully close the app. Reopen it within an hour and check the greeting, theme and Favourites tab. Remove Sri Lanka, sign out and reopen the app to check that the login screen appears.

[AI usage and corrections](AI_USAGE.md) · [Demo recording script](DEMO.md)
