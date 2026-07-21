# 📸 ImageGalleryApp

A React Native learning project built incrementally across multiple phases — from scaffolding to native modules. Designed as a hands-on reference for experienced mobile developers (especially Android/Kotlin) exploring React Native concepts.

## Features

- **User Registration** — Form with real-time validation (name, email, password) and keyboard-aware layout
- **Image Gallery** — Scrollable grid of images fetched via a local GraphQL data layer
- **Photo Details** — Full-screen image view with metadata (author, description, like count)
- **Like System** — Global like/unlike state managed by Redux, shared across Gallery and Details screens via a reusable `LikeButton` component
- **Animations** — Heart pulse animation on like tap and entrance fade/scale on the Details screen using Reanimated's worklet-based animation system
- **Device Info Screen** — Displays real device hardware info (model, OS version, battery level) fetched from native code via a custom TurboModule
- **Native Screen Launch** — Opens a fully native Activity (Android) / ViewController (iOS) from JavaScript via the TurboModule bridge
- **Stack Navigation** — Multi-screen flow with header actions, back navigation, and typed route parameters

---

## Tech Stack

| Library | What it does | Docs |
|---------|-------------|------|
| [**React Native**](https://reactnative.dev/) `0.86` | Cross-platform mobile framework. Renders native UI components from a single JavaScript/TypeScript codebase. | [Getting Started](https://reactnative.dev/docs/getting-started) |
| [**React**](https://react.dev/) `19.2` | Declarative UI library. Components, hooks (`useState`, `useEffect`, `useMemo`), and the reconciler that drives React Native's rendering. | [Reference](https://react.dev/reference/react) |
| [**Apollo Client**](https://www.apollographql.com/docs/react/) `4.x` | GraphQL client with in-memory cache. Used here with a **local-only schema** (no remote server) — `makeExecutableSchema` + `SchemaLink` simulate a backend entirely in-process. | [Local State](https://www.apollographql.com/docs/react/local-state/local-state-management) |
| [**GraphQL**](https://graphql.org/) `16.x` | Query language for APIs. Defines typed queries (`GET_IMAGES`) against a local schema with resolvers that return data from a bundled JSON file. | [Learn GraphQL](https://graphql.org/learn/) |
| [**Redux Toolkit**](https://redux-toolkit.js.org/) `2.x` | Global state management. A single `likesSlice` tracks liked image IDs across screens. `createSlice` replaces verbose Redux boilerplate with reducers + actions in one declaration. | [Quick Start](https://redux-toolkit.js.org/tutorials/quick-start) |
| [**React Redux**](https://react-redux.js.org/) `9.x` | React bindings for Redux. `useSelector` reads state, `useDispatch` sends actions. The `<Provider>` at app root makes the store available to all components. | [Hooks API](https://react-redux.js.org/api/hooks) |
| [**React Navigation**](https://reactnavigation.org/) `7.x` | Screen routing and navigation. Uses a native stack navigator (`@react-navigation/native-stack`) which maps to `UINavigationController` on iOS and `Fragment` transactions on Android. | [Stack Navigator](https://reactnavigation.org/docs/native-stack-navigator) |
| [**React Native Reanimated**](https://docs.swmansion.com/react-native-reanimated/) `4.x` | High-performance animations running on the UI thread via worklets. Used for the like-button pulse (`useAnimatedStyle`, `withSpring`) and Details screen entrance (`withTiming`). | [Fundamentals](https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started) |
| [**TurboModules**](https://reactnative.dev/docs/turbo-native-modules-introduction) | React Native's new native module system using JSI (JavaScript Interface) for synchronous, type-safe JS↔Native communication. The `DeviceDetails` module is implemented as a TurboModule on both Android (Kotlin) and iOS (Swift + ObjC++ wrapper). | [TurboModules Guide](https://reactnative.dev/docs/turbo-native-modules-introduction) |

---

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ImageCard.tsx    #   Image card for gallery grid
│   └── LikeButton.tsx   #   Animated heart button (shared across screens)
├── data/
│   └── images.json      # Mock image dataset
├── graphql/             # Local GraphQL data layer
│   ├── client.ts        #   Apollo client setup with SchemaLink
│   ├── queries.ts       #   GraphQL query definitions
│   ├── resolvers.ts     #   Local resolvers (reads from images.json)
│   ├── schema.ts        #   Executable schema assembly
│   └── typeDefs.ts      #   GraphQL type definitions
├── navigation/
│   ├── AppNavigator.tsx  # Stack navigator with all routes
│   └── types.ts          # Typed route param definitions
├── redux/
│   ├── hooks.ts          # Typed useAppSelector / useAppDispatch
│   ├── slices/
│   │   └── likesSlice.ts # Like/unlike actions + reducer
│   └── store.ts          # Redux store configuration
├── screens/
│   ├── RegisterScreen/   # User registration form
│   ├── GalleryScreen/    # Image grid with like buttons
│   ├── DetailsScreen/    # Full image view + animated entrance
│   └── DeviceInfoScreen/ # Native device info display
├── specs/
│   └── NativeDeviceDetails.ts  # TurboModule JS spec (CodeGen input)
└── utils/
    └── validation.ts     # Form validation helpers

android/app/src/main/java/com/imagegalleryapp/
├── DeviceDetailsModule.kt    # TurboModule implementation (Kotlin)
├── DeviceDetailsPackage.kt   # Module registration
├── HelloNativeActivity.kt    # Native Android screen
├── MainActivity.kt           # RN host activity
└── MainApplication.kt        # Application class

ios/ImageGalleryApp/
├── DeviceDetailsModuleImpl.swift       # TurboModule logic (Swift)
├── DeviceDetailsModule.mm              # ObjC++ TurboModule wrapper
├── DeviceDetailsModuleImplBridge.h     # Minimal ObjC interface for Swift class
├── ImageGalleryApp-Bridging-Header.h   # ObjC → Swift bridging header
└── AppDelegate.swift                   # App lifecycle

ios/
└── HelloNativeViewController.swift     # Native iOS screen
```

---

## Prerequisites

- **Node.js** ≥ 18
- **npm** or **Yarn**
- **Xcode** ≥ 16 (for iOS, macOS only)
- **Android Studio** with SDK 34+ and an emulator or device
- **CocoaPods** (`gem install cocoapods` or use `bundle install`)
- **Ruby** (bundled with macOS; used for CocoaPods via Bundler)

Complete environment setup guide: [reactnative.dev/docs/set-up-your-environment](https://reactnative.dev/docs/set-up-your-environment)

---

## Setup & Run

### 1. Clone and install dependencies

```bash
git clone https://github.com/praveenposwal/ImageGalleryApp.git
cd ImageGalleryApp
npm install
```

### 2. Install iOS pods (macOS only)

```bash
bundle install              # one-time: install CocoaPods via Bundler
bundle exec pod install     # install native iOS dependencies
```

### 3. Start Metro bundler

```bash
npm start
# or, to clear cache:
npm start -- --reset-cache
```

### 4. Run the app

Open a **separate terminal** (keep Metro running):

**Android**
```bash
npm run android
```

**iOS**
```bash
npm run ios
# or target a specific simulator:
npx react-native run-ios --simulator "iPhone 17 Pro"
```

### Building from IDE

You can also open and build directly from:
- **Android Studio** → open the `android/` folder
- **Xcode** → open `ios/ImageGalleryApp.xcworkspace` (not `.xcodeproj`)

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Metro won't start | Kill any existing Metro processes: `lsof -ti:8081 \| xargs kill -9` |
| iOS build fails after native changes | Clean DerivedData: `rm -rf ~/Library/Developer/Xcode/DerivedData/ImageGalleryApp-*` then rebuild |
| Android build fails | `cd android && ./gradlew clean && cd ..` then rebuild |
| Pod install errors | `cd ios && rm -rf Pods Podfile.lock && bundle exec pod install` |
| TurboModule not found error | Ensure a full native rebuild (not just a JS reload). TurboModules require the native binary to be recompiled. |

For more: [React Native Troubleshooting](https://reactnative.dev/docs/troubleshooting)
