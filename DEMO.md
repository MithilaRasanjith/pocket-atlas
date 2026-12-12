# Demo recording plan

Aim for 2 minutes 50 seconds. Use your own voice and explain the code in your own words. Prepare the editor tabs and run the tests before recording.

## First minute

- **0:00–0:15** Sign in with the demo account. Point out the greeting, country cards and capital cities.
- **0:15–0:30** Open a country, show its facts and add it to Favourites.
- **0:30–0:45** Close and reopen the native app. Show the saved item in Favourites. Toggle dark mode.
- **0:45–1:00** Go to Home. Select Asia, type “sri” and pause. Switch to Europe to show the empty state, then clear the filters.

## Code walkthrough

- **1:00–1:25** Show the typed routes in `App.tsx` and the login request in `src/auth/session.ts`. Explain the separate signed-in flow, simulated registration and SecureStore.
- **1:25–1:50** Show `src/store.ts` and `src/countries/api.ts`. Explain RTK Query caching, how a country code reaches Details and how the guide loads from a separate endpoint.
- **1:50–2:10** Walk through `toggle` in `src/favourites/slice.ts` and the listener in `persistence.ts`. Explain user-specific storage and restoring the list at startup.
- **2:10–2:40** Point to the input, timer cleanup and memoised results in `Browse`. Follow the query into `src/countries/model.ts` and explain why rapidly typing three letters only runs the final search after the pause.
- **2:40–2:50** Show the Jest results and explain the test where a region excludes a matching country.