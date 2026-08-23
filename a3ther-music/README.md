# 🎵 A.3.T.H.E.R MUSIC

A stunning dark purple cyberpunk music player app built with React Native (Expo). Features an immersive UI inspired by the A.3.T.H.E.R MUSIC concept with AI-powered modes, equalizer, and queue management.

## ✨ Features

- **🏠 Home Screen**: Personalized greeting, Focus Mode, Recently Played, Made For You playlists
- **🔍 Search**: Browse music categories with colorful cards
- **📚 Library**: Playlists, Albums, Artists, Songs tabs with full management
- **🤖 AI Radio**: AI-powered music modes (Focus, Workout, Sleep, Party, etc.)
- **🎵 Now Playing**: Full player with album art glow effects, progress bar, controls
- **🎚️ Equalizer**: 10-band EQ with presets (Flat, A.3.T.H.E.R, Bass Boost, Vocal Boost)
- **📋 Queue Management**: View and reorder upcoming tracks
- **📑 Lyrics Tab**: Synced lyrics display
- **🎨 Purple Cyberpunk Theme**: Beautiful dark purple UI with neon glow effects

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run
```bash
# Install dependencies
npm install

# Start development server
npx expo start

# Run on Android
npx expo start --android

# Run on iOS
npx expo start --ios

# Run on Web
npx expo start --web
```

## 📦 Build APK

### Option 1: EAS Build (Recommended)
```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Build APK
eas build --platform android --profile preview
```

### Option 2: Local Build
```bash
# Generate Android project
npx expo prebuild --platform android

# Build APK (requires Android SDK)
cd android
./gradlew assembleRelease
```

## 🎨 Design System

### Colors
- **Background**: `#0d0b1a` (Deep Space Black)
- **Primary**: `#8b5cf6` (Neon Purple)
- **Accent**: `#c084fc` (Light Purple)
- **Text**: `#ffffff` (White)
- **Secondary**: `#a1a1aa` (Muted Gray)

### Typography
- Headers: Bold, 22-28px
- Body: Regular, 14-16px
- Captions: Light, 10-12px

## 📁 Project Structure

```
a3ther-music/
├── App.tsx                 # Main app with all screens
├── src/
│   ├── theme/
│   │   └── colors.ts      # Color palette
│   ├── data/
│   │   └── mockData.ts    # Sample songs, playlists, albums
│   └── components/
│       └── SplashScreen.tsx # Animated splash screen
├── assets/                 # Images and icons
├── app.json               # Expo configuration
└── eas.json               # EAS Build configuration
```

## 🛠️ Built With

- [React Native](https://reactnative.dev/) - Mobile framework
- [Expo](https://expo.dev/) - Development platform
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [@expo/vector-icons](https://docs.expo.io/guides/icons/) - Ionicons

## 📱 Screens

1. **Home** - Personalized dashboard with quick access
2. **Search** - Discover music by category
3. **Library** - Your complete music collection
4. **AI Radio** - Smart music modes powered by AI
5. **Now Playing** - Full-screen player with visualizations
6. **Equalizer** - Professional audio customization

## 🎯 Todo

- [ ] Add real audio playback with expo-av
- [ ] Implement local music file scanning
- [ ] Add user authentication
- [ ] Create cloud sync for playlists
- [ ] Add more EQ presets
- [ ] Implement gesture controls
- [ ] Add dark/light theme toggle
- [ ] Create playlist sharing feature

## 📄 License

MIT License - feel free to use and modify!

---

Built with 💜 by A.3.T.H.E.R MUSIC Team
