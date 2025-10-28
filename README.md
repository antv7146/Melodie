# Melodie - Music Streaming Application

A modern, fully functional music streaming web application built with React, TypeScript, and Vite.

## ✨ Features

- 🎵 **Music Player** - Full-featured audio player with play/pause, skip, volume control, and progress bar
- 📋 **Music Library** - Browse and play from a collection of 8 sample songs
- 🎨 **Modern UI** - Dark theme with smooth animations and responsive design
- 🔐 **Authentication** - Login system (demo mode - accepts any credentials)
- 📤 **Upload Modal** - Music upload interface (demo mode - simulates upload)
- 🔊 **Persistent Playback** - Music continues playing while navigating
- 🎯 **State Management** - Zustand for global state management

## 🚀 Quick Start

**Prerequisites:** Node.js (v16 or higher)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173`

## 📦 Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 🎮 How to Use

1. **Browse Music**: Scroll through the music library on the home page
2. **Play Songs**: Click on any song to start playing
3. **Control Playback**: Use the player controls at the bottom (play/pause, skip, volume, seek)
4. **Login** (Demo): Click "Login" and enter any email/password
5. **Upload** (Demo): After login, click "Upload" to simulate uploading music

## 🛠️ Technologies

- React 19 + TypeScript
- Vite (build tool)
- Zustand (state management)
- Tailwind CSS (styling)
- Lucide React (icons)

## 📝 Notes

This is a **fully functional MVP** with complete music player functionality. The Gemini API integration is optional and not required for the app to work.

**Demo Mode:** Login accepts any credentials, upload simulates file upload
