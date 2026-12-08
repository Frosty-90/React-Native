# CampusStore

A mobile campus-essentials browsing app (Expo + Expo Router + TypeScript). Browse only — no checkout.

## Run

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `a` for an Android emulator.

## Changelog

### Assignment 1 — Static home shell
- Expo Router app with a single Home screen (`app/index.tsx`).
- Header: app name, tagline "Ready for your next class", and campus location row (`flexDirection: 'row'`).
- Uncontrolled search `TextInput` with descriptive placeholder.
- `ScrollView` with "Shop by Category" title, intro text, exam-week notice and info row.
- All styles in `StyleSheet.create`; `SafeAreaView` from `react-native-safe-area-context`; all text inside `Text`.
