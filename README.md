# CTWatch (CityWatch) - Technical Assessment

A high-performance Movie Discovery & Watchlist application built with React Native (Expo) and TypeScript.

## 🚀 Getting Started

### Prerequisites
* Node.js (v18 or newer)
* Expo Go app on your mobile device or an Emulator (Android/iOS)

### Installation
1. Clone the repository:
   ```bash
   git clone [https://github.com/k33ngTomide/ctwatch.git](https://github.com/k33ngTomide/ctwatch.git)
   cd ctwatch
Install dependencies:

Bash

npm install
Configure API Key: Open services/api.ts (or your .env) and add your OMDb API Key: const API_KEY = 'YOUR_KEY_HERE';

Start the development server:

Bash

npx expo start -c
🏗️ Architectural Decisions
1. Folder Structure
I followed a modular approach to ensure the code is scaleable and maintainable:

/app: Handles file-based routing via Expo Router.

/components: Contains reusable UI elements (MovieCard).

/services: Houses decoupled logic for API calls and AsyncStorage management.

/types: Centralized TypeScript interfaces for API responses and Movie objects.

2. Styling (Tailwind)
I implemented Tailwind (Tailwind CSS for React Native) to achieve a modern, dark or light themed "streaming app" aesthetic efficiently. This allows for rapid styling while maintaining cross-platform consistency.

3. State Management & Persistence
Local State: Managed using React Hooks (useState, useEffect, useCallback).

Persistence: Handled via @react-native-async-storage/async-storage.

Efficiency: Used useFocusEffect from expo-router to ensure the Watchlist data is re-synced from storage every time the user navigates to the tab.

💾 Persistent Storage Logic
The "Critical Test" requirement was addressed by creating a reliable storage service:

Writing: When "Add to Watchlist" is triggered, the app retrieves the existing array from disk, checks for duplicates to prevent data pollution, and saves the updated JSON string.

Persistence: By using AsyncStorage, the data is stored in the device's persistent filesystem. Even if the app process is killed or the device is restarted, the user's movies remain saved.

Reading: The Watchlist screen performs an asynchronous read on mount to hydrate the UI with saved data.

✨ Features Implemented
✅ Movie Search: Dynamic search against the OMDb API.

✅ Persistent Watchlist: Data survives app restarts and process kills.

✅ Optimistic Feedback: UI updates immediately upon user interaction.

✅ Empty States: Clean visuals for "No Results" and "Empty Watchlist".

✅ Performance: Used React.memo on list items to optimize FlatList rendering performance.

📩 Submission Details
Project Name: CTWatch

Stack: React Native, Expo Router, TypeScript, NativeWind, AsyncStorage.

Author: Sodiq Akintomide Muiliyu

