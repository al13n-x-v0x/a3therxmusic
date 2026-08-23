# 🎵 A.3.T.H.E.R MUSIC

> **A**daptive • **I**ntelligent • **I**mmersive Music Player

A stunning dark purple cyberpunk music player app for **Mobile (APK)** and **Desktop (EXE)**.

---

## 📱 Mobile App (`a3ther-music/`)

Built with **React Native (Expo)** — generates an Android APK.

### Screens
- 🏠 **Home** — Personalized greeting, Focus Mode, Recently Played, Made For You
- 🔍 **Search** — Browse categories with colorful cards
- 📚 **Library** — Playlists, Albums, Artists, Songs tabs
- 🤖 **AI Radio** — AI-powered modes (Focus, Workout, Sleep, Party)
- 🎵 **Now Playing** — Full player with glow effects, controls, queue
- 🎚️ **Equalizer** — 10-band EQ with presets

### Run Mobile
```bash
cd a3ther-music
npm install
npx expo start
```

### Build APK
```bash
npx eas-cli build --platform android --profile preview
```

---

## 🖥️ Desktop App (`a3ther-music-desktop/`)

Built with **Electron** — generates a Windows `.exe`.

### Features
- Left sidebar with full navigation
- Featured carousel banner
- Recently Played & Made For You grids
- Playing Queue with reorder
- A.3.T.H.E.R Visualizer with live animated bars
- Bottom player bar with progress, controls, volume

### Run Desktop
```bash
cd a3ther-music-desktop
npm install
npm start
```

### Build EXE
```bash
npm run build
```

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| Background | `#0d0b1a` | Deep space black |
| Primary | `#8b5cf6` | Neon purple |
| Accent | `#c084fc` | Light purple |
| Glow | `rgba(139,92,246,0.5)` | Neon glow effects |
| Text | `#ffffff` | Primary text |
| Secondary | `#a1a1aa` | Muted text |

---

## 📁 Project Structure

```
a3therxmusic/
├── a3ther-music/          # Mobile (React Native/Expo)
│   ├── App.tsx            # All mobile screens
│   ├── src/
│   │   ├── theme/         # Colors & design tokens
│   │   ├── data/          # Mock data
│   │   └── components/    # Splash screen
│   └── eas.json           # EAS Build config
├── a3ther-music-desktop/  # Desktop (Electron)
│   ├── main.js            # Electron main process
│   ├── index.html         # Full desktop UI
│   ├── styles.css         # Dark purple theme
│   ├── renderer.js        # App logic & visualizer
│   └── package.json       # Build config
└── README.md
```

---

## 🛠️ Built With

- **React Native** + **Expo** — Mobile framework
- **Electron** — Desktop framework
- **TypeScript** — Type safety
- **Pure CSS** — Custom dark theme (no frameworks)
- **Canvas API** — Audio visualizer

---

## 📄 License

MIT

---

*Built with 💜 by al13n-x-v0x*
