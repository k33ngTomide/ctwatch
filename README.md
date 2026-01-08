# 🎬 CTWatch (CityWatch) - Movie Discovery & Watchlist App

A high-performance mobile application built for the **Technical Assessment**, focusing on API integration, data persistence, and a premium User Experience.

---

##  1. How to Run the Project

### Prerequisites
* **Node.js** (v18 or newer)
* **Expo Go** app on your mobile device or an Android/iOS Emulator.

### Installation & Launch
1. **Clone the repository:**
   ```bash
   git clone [https://github.com/k33ngTomide/ctwatch.git](https://github.com/k33ngTomide/ctwatch.git)
   cd ctwatch

2. **Install dependencies:**
   ```bash
   npm install
   Configure the Environment: Create a .env file in the root directory and add your OMDb API key:

   **Variable name**: EXPO_PUBLIC_OMDB_API_KEY=your_key_here

3. **Start the app:**
   ```bash
   npx expo start -c

   Scan the QR code with Expo Go or press a for Android / i for iOS.

## 2. Architectural Decisions
Modular Folder Structure:

/app: File-based routing using Expo Router (Tabs).

/components: Atomic UI elements (e.g., MovieCard) to maximize reusability.

/services: Decoupled logic for Axios (API) and AsyncStorage (Persistence).

State Management: Managed via React Hooks (useState, useCallback).

UI/UX: Styled with Tailwind (twrnc) for a modern, responsive interface. Implemented Infinite Scroll and Optimistic UI updates to ensure a high-performance feel.

Theme: Dynamic support for System Dark/Light modes.


## 3. Persistent Storage Logic 
To satisfy the "Critical Test" requirement, I implemented a robust persistence layer:

Engine: Used @react-native-async-storage/async-storage for local disk persistence.

Logic: * Saving: A "read-modify-write" utility in services/storage.ts checks for duplicate imdbIDs before saving to prevent data pollution.

Hydration: Used the useFocusEffect hook on the Watchlist screen. This ensures the UI re-fetches the latest data from the device storage every time the tab is focused, solving the "stale data" issue across app restarts.

**Durability**: Data is serialized to JSON and stored in the device's persistent filesystem, ensuring it survives process kills and reboots.

### Features & Bonus Points Addressed
Beyond the core requirements, I implemented the following to demonstrate competence:

[Bonus] Infinite Scroll: Automatically fetches the next page of results as the user scrolls (Pagination).

[Bonus] Search Functionality: Dynamic search bar allowing users to find any movie beyond the initial "Marvel" list.

[Bonus] Optimistic UI: Heart icons toggle instantly for a snappy, zero-latency feel.

[Bonus] Empty States: Designed custom illustrations/messages for empty watchlists and search failures.

[Bonus] Performance Optimization: Utilized React.memo and useCallback to prevent unnecessary re-renders in the FlatList.

[Bonus] Adaptive Theming: Support for Dark and Light modes based on system preferences.

[Bonus] Toast Notifications: Centralized notification service via react-native-root-toast for non-blocking feedback.

## Author
Sodiq Akintomide Muiliyu ---- Developer