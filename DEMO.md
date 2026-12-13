# Pocket Atlas | Three-minute demo script

Aim to finish at 2:50. Read the quoted lines. The italic directions are for you. Adjust the wording to sound natural in your own voice.

## Before recording

- Keep Expo running on the laptop. On the iPhone, remove Sri Lanka from Favourites if it’s saved, switch to light mode, and sign out of Pocket Atlas. Stay signed in to Expo Go.
- Pre-fill the Pocket Atlas demo credentials, `emilys` and `emilyspass`. Start with the password hidden. Enable Do Not Disturb and hide private notifications.
- Rehearse closing Expo Go from the app switcher, reopening it, and selecting Pocket Atlas from recent projects. Trim loading time if needed. Confirm the favourite survives before recording.
- Open the files below in VS Code, increase the editor font size, and run `npm.cmd test`. Keep the results ready. Record the phone and editor separately if easier, then join the clips.

## 0:00–1:00 | iPhone demonstration

### 0:00–0:15 | Sign in

*Tap Sign in. Show the greeting and scroll through a few cards.*

> Hi, this is Pocket Atlas, my travel discovery app. My index ends in eighteen, so my extra feature is smart search. After signing in, I can browse countries by flag, name and capital.

### 0:15–0:30 | Save a destination

*Type “Sri” in the search bar, open Sri Lanka and tap Add to favourites.*

> Let’s say I’m planning a trip to Sri Lanka. I can check the languages, currency and time zone before I go. I’ll save it to my favourites and see what happens when I restart the app.

### 0:30–0:45 | Restart and check persistence

*Fully close Expo Go, reopen Pocket Atlas, then tap Favourites. Show Sri Lanka and tap the moon.*

> I’m still signed in, and Sri Lanka is still on my list. I can also switch to dark mode here. The app remembers that preference between sessions.

### 0:45–1:00 | Smart search

*Return to Home. Select Asia and type “sri” quickly. Pause, tap Europe, then Clear filters.*

> Watch what happens when I type all three letters quickly. The list updates after I pause. Asia includes Sri Lanka, but Europe gives me no matches. One tap clears both filters.

## 1:00–2:50 | Narrated code walkthrough

### 1:00–1:20 | Navigation and authentication

*Show `Routes` in App.tsx, then `authenticate` and `logout` in src/auth/session.ts.*

> I built Pocket Atlas with React Native, Expo and TypeScript. React Navigation separates sign-in from the Home and Favourites tabs. The form validates the input before sending it to DummyJSON. On the phone, Expo SecureStore protects the session token. Signing out deletes it.

### 1:20–1:40 | Country data

*Show the two endpoints in src/countries/api.ts. Point to the ID in the details query.*

> I use Redux Toolkit with RTK Query to fetch and cache country data. The first endpoint loads the directory. When I open Sri Lanka, the screen receives just its country code, L K. The second endpoint uses that code to fetch the full guide.

### 1:40–2:00 | Favourites

*Show `toggle` in src/favourites/slice.ts, then the listener and `readFavourites` in src/favourites/persistence.ts.*

> The toggle reducer checks the country code. If it’s already saved, tapping again removes it. A Redux listener writes the updated list to AsyncStorage. The storage key includes the user ID, so different accounts on the same phone have separate lists.

### 2:00–2:35 | How smart search works

*Show lines 102–116 in src/countries/Screens.tsx. Point to `setTimeout`, `clearTimeout` and `useMemo`. Then show `search` in src/countries/model.ts.*

> The search box has two values. Input is what you see as you type. Query is what the filter uses. Each keystroke starts a 350-millisecond timer. If I type again before it finishes, the cleanup function cancels the previous timer. That’s called debouncing.
>
> Once I pause, the filter checks the country name, capital and code, then applies the selected region. The list is already on the phone, so searching needs no extra network requests.

### 2:35–2:50 | Testing and close

*Show the conflicting-region test in src/countries/model.test.ts and the passing Jest results.*

> All seven Jest tests pass. This one searches for Peru with Europe selected. The expected result is an empty list, which checks the same behaviour we saw on the phone. Thanks for watching.

*Leave the results visible briefly and finish before 3:00.*