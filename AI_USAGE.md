# AI usage

OpenAI Codex assisted with interpreting the brief, scaffolding the Expo project, implementing the screens, API calls, navigation, validation, persistence and tests, and drafting the documentation. It also ran checks and captured the browser screenshots.

## Corrections during implementation

The first generated country integration used www.apicountries.com. A direct request succeeded, but the browser test showed that its redirect blocked access from the app. Codex inspected the final response URL and changed the base URL in `src/countries/api.ts` to countries.dev. Repeating the test loaded the list and the Sri Lanka guide. A failed flag image also led to generating FlagCDN URLs from the country code.

These were AI-assisted corrections. The student should record their own change and reasoning after reviewing and testing the implementation.

## Verification limits

The browser flow exercised registration, login, filtering, country details, saving, reloading, signing in again, removing a favourite, switching themes and signing out. Android and iOS bundles were exported. Native secure storage and relaunch behaviour still require a device check.