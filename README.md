<div align="center">

# React Native CLI Demo

A hands-on tutorial app for learning React Native's core components, built with the React Native CLI for Android and iOS.

### 👨‍💻 Developed by [**SAGAR RAVAL**](https://github.com/cloudSAGAR)

![React Native](https://img.shields.io/badge/React%20Native-0.84.1-61DAFB?logo=react&logoColor=black)
![React](https://img.shields.io/badge/React-19.2.3-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![Platforms](https://img.shields.io/badge/Platforms-Android%20%7C%20iOS-success)

</div>

## Screenshots

| Basic | Search | Advance |
|:---:|:---:|:---:|
| <img src="docs/screenshots/basic.png" width="240" alt="Basic tab with View, Text and Image examples"> | <img src="docs/screenshots/search.png" width="240" alt="Search tab with a filterable list"> | <img src="docs/screenshots/advance-ui.png" width="240" alt="Advance tab with Modal, Alert and Switch examples"> |
| **Modal** | **Animation** | **SagarRN** |
| <img src="docs/screenshots/modal.png" width="240" alt="Modal dialog example"> | <img src="docs/screenshots/animation.png" width="240" alt="Animation examples"> | <img src="docs/screenshots/sagar-rn.png" width="240" alt="SagarRN tab"> |

Captured on the iPhone 17 Pro simulator, iOS 26.2.

## What's inside

| Tab | What it shows |
|---|---|
| **Basic** | `View`, `Text`, `Image`, `ScrollView`, `FlatList`, `TouchableOpacity` with a counter, `TextInput` |
| **Search** | A list filtered as you type, by name, category or color, with an empty state |
| **Advance → UI** | `Modal`, `Alert`, `Switch` |
| **Advance → Input** | `ActivityIndicator`, the `Dimensions` API, a slider placeholder |
| **Advance → Animation** | `Animated` fade-in, pull to refresh with `RefreshControl` |
| **SagarRN** | Coming soon |

The slider and the `PanResponder` gesture demo are placeholders for now.

## Tech stack

- React Native 0.84.1 (CLI, no Expo)
- React 19.2.3 with function components and hooks
- TypeScript
- Jest and ESLint

## Getting started

### Requirements

- Node.js 22.11 or newer
- **Android:** JDK 17, Android Studio with the Android SDK, and an emulator or device
- **iOS:** macOS with Xcode, Ruby and CocoaPods

New to React Native? Follow the official [environment setup guide](https://reactnative.dev/docs/set-up-your-environment) first.

### Install

```sh
git clone https://github.com/cloudSAGAR/SR-ReactNativeCLI-Demo.git
cd SR-ReactNativeCLI-Demo
npm install
```

### Start Metro

```sh
npm start
```

Keep it running, and use a second terminal for the next step.

### Run on Android

```sh
npm run android
```

### Run on iOS

Install the pods the first time, and again whenever native dependencies change:

```sh
cd ios
bundle install
bundle exec pod install
cd ..
```

Then run the app:

```sh
npm run ios
```

To choose a simulator:

```sh
npm run ios -- --simulator "iPhone 17 Pro"
```

## Project structure

```
├── App.tsx                  # Root component, switches between tabs
├── src/
│   ├── components/
│   │   ├── Header.tsx       # Header that changes with the active tab
│   │   └── TabBar.tsx       # Bottom tab bar
│   └── screens/
│       ├── BasicScreen.tsx
│       ├── SearchScreen.tsx
│       ├── AdvancedScreen.tsx
│       └── SagarScreen.tsx
├── android/                 # Android project
├── ios/                     # iOS project
└── docs/screenshots/        # Images used in this README
```

## Scripts

| Command | Description |
|---|---|
| `npm start` | Start Metro |
| `npm run android` | Build and run on Android |
| `npm run ios` | Build and run on iOS |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Jest tests |

## Developer

<div align="center">

## **SAGAR RAVAL**

[![GitHub](https://img.shields.io/badge/GitHub-cloudSAGAR-181717?logo=github)](https://github.com/cloudSAGAR)

If this project helped you, please give it a ⭐

</div>
