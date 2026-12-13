# AI usage in Pocket Atlas

## How I used AI

I used ChatGPT and OpenAI Codex to interpret the assignment requirements and develop Pocket Atlas. Codex set up the Expo and TypeScript project and generated substantial parts of the implementation, including the authentication forms, navigation, API integration, Redux state, smart search, favourites, dark mode and Jest tests. It also ran checks, captured browser screenshots and helped draft the README and demo script.

## A change I requested after testing on my iPhone

The first implementation used Expo SDK 54. When I scanned the project QR code on my iPhone, Expo Go asked for SDK 58. The browser preview had worked, but I needed to run the app on my phone for the demonstration.

I reported the version mismatch and asked Codex to upgrade the project. Codex updated Expo, React Native and the related dependencies, then adjusted the startup code and test configuration. I also encountered an Expo sign-in prompt and shared the error for troubleshooting. After resolving the sign-in issue, I opened Pocket Atlas on my iPhone.

The [SDK upgrade commit](https://github.com/MithilaRasanjith/pocket-atlas/commit/4f0a4d6) records the changes. This experience showed me why a successful browser test alone cannot confirm that a project will open in the installed version of Expo Go.

## API correction during testing

The first country integration used `www.apicountries.com`. A direct request succeeded, but the browser blocked the redirect. Codex traced the request to `countries.dev`, updated the [API configuration](src/countries/api.ts) and repeated the browser test. The directory and Sri Lanka guide then loaded successfully.

## Verification

- I confirmed that Pocket Atlas opened on my iPhone.
- Codex ran TypeScript, ESLint, Expo Doctor and seven Jest tests, and exported iOS, Android and web bundles.
- The automated browser walkthrough covered simulated registration, login, search, region filtering, details, saving and removing a favourite, reloading and signing in again, changing the theme and signing out.
- The browser walkthrough cannot verify native SecureStore behaviour or session restoration after fully closing the app on a phone.
