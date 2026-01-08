🎬 CTWatch (CityWatch)
A Premium Movie Discovery & Watchlist Experience
CTWatch is a high-performance mobile application built with React Native (Expo) and TypeScript. It features dynamic movie discovery, persistent storage, and a fluid, theme-aware user interface designed for a modern cinematic experience.

✨ Features
🔍 Infinite Discovery: Real-time search against the OMDb API with Endless Scroll pagination.

❤️ Smart Watchlist: Persistent storage using AsyncStorage—your movies stay saved even after device restarts.

🌗 Adaptive Theming: Full support for Dark & Light modes, respecting system-wide preferences.

⚡ Feedback & Toasts: Instant visual confirmation for user actions (Add/Remove) using a custom notification service.

🎨 Grid Layout: A modern, 2-column cinematic grid optimized for all screen sizes.

🛠️ Technical Stack & Architecture
The Engine
Framework: Expo (React Native) with File-based Routing (expo-router).

Language: TypeScript for strict type safety and reduced runtime errors.

Networking: Axios with a centralized instance for robust error handling and request timeouts.

Styling: twrnc (Tailwind CSS for React Native) for rapid, maintainable UI development.

Architectural Highlights
Decoupled Services: API logic and Storage logic are isolated in /services, making the UI components "lean" and easier to test.

Performance Optimization: * React.memo on list items to prevent unnecessary re-renders during scrolling.

useCallback & useFocusEffect to optimize data hydration and memory usage.

Modular Notifications: A centralized notification.ts service to manage global UI feedback without prop-drilling.

🚀 Getting Started
Prerequisites
Node.js (v18+)

Expo Go app or an Emulator

Installation
Clone & Install

Bash

git clone https://github.com/k33ngTomide/ctwatch.git
cd ctwatch
npm install
Environment Setup Create a .env file in the root directory:

Code snippet

EXPO_PUBLIC_OMDB_API_KEY=your_key_here
Launch

Bash

npx expo start -c
💾 The Persistence Strategy
To meet the "Critical Test" requirement, I implemented a robust storage layer:

Duplicate Prevention: The logic checks for existing imdbID before writing to prevent data pollution.

Hydration: Used useFocusEffect to ensure the Watchlist is always in sync with the physical disk whenever the user navigates, solving the common "stale data" bug in tab-based apps.

👤 Author
Sodiq Akintomide Muiliyu React Native Developer