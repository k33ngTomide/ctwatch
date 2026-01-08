# 🎬 CTWatch (CityWatch) - Movie Discovery & Watchlist App

A high-performance mobile application built for the **Technical Assessment**, focusing on API integration, data persistence, and a premium User Experience.

---

## 🚀 1. How to Run the Project

### Prerequisites
* **Node.js** (v18 or newer)
* **Expo Go** app on your mobile device or an Android/iOS Emulator.

### Installation & Launch
1. **Clone the repository:**
   ```bash
   git clone [https://github.com/k33ngTomide/ctwatch.git](https://github.com/k33ngTomide/ctwatch.git)
   cd ctwatch

**Install dependencies:**

   npm install
   Configure the Environment: Create a .env file in the root directory and add your OMDb API key:

Code snippet

   EXPO_PUBLIC_OMDB_API_KEY=your_key_here

**Start the app:**

npx expo start -c
Scan the QR code with Expo Go or press a for Android / i for iOS.

🏗️ **2. Architectural Decisions**
I adopted a modular service-oriented architecture to ensure the codebase remains clean, testable, and scalable.

**Folder Structure:**

/app: Leverages Expo Router for file-based Tab navigation.

/components: Reusable UI components (e.g., MovieCard) to keep screens lean.

/services: Decoupled logic. api.ts handles networking (Axios), and storage.ts handles data persistence.

/types: Centralized TypeScript interfaces for API responses and Movie objects.

State Management: Managed via React Hooks (useState, useCallback). To ensure the UI feels instantaneous, I implemented Optimistic Updates—the UI reflects changes before the asynchronous storage operation completes.

Styling: Used twrnc (Tailwind for React Native). This allowed for rapid UI development with a consistent "streaming app" aesthetic while ensuring cross-platform responsiveness.

💾 **3. Persistent Storage Logic **
The persistence layer was designed to ensure that user data survives app restarts and process kills.

Implementation: I used @react-native-async-storage/async-storage as the primary engine.

**The Logic:**

Saving: When a user toggles the "Heart" icon, the app performs a "read-modify-write" operation. It retrieves the current list, checks for duplicates using the imdbID, and then serializes the updated array back to disk.

**Hydration**: In the Watchlist screen, I used the useFocusEffect hook from expo-router. This ensures that every time the user navigates to the Watchlist tab, the app re-syncs with the local storage, providing fresh data without manual refreshing.

**Reliability**: Because AsyncStorage writes to the device's native persistent filesystem, the data remains intact even after a full system reboot.

✨ **Features & Bonus Points Addressed**
Beyond the core requirements, I implemented the following to demonstrate competence:

[Bonus] Infinite Scroll: Automatically fetches the next page of results as the user scrolls (Pagination).

[Bonus] Search Functionality: Dynamic search bar allowing users to find any movie beyond the initial "Marvel" list.

[Bonus] Optimistic UI: Heart icons toggle instantly for a snappy, zero-latency feel.

[Bonus] Empty States: Designed custom illustrations/messages for empty watchlists and search failures.

[Bonus] Performance Optimization: Utilized React.memo and useCallback to prevent unnecessary re-renders in the FlatList.

[Bonus] Adaptive Theming: Support for Dark and Light modes based on system preferences.

[Bonus] Toast Notifications: Centralized notification service via react-native-root-toast for non-blocking feedback.

👤 **Author**
Sodiq Akintomide Muiliyu ---- Developer