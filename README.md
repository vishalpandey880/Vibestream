# VibeStream Music Player

VibeStream is a beginner-friendly React and Vite music player demo. It loads preview songs from the iTunes Search API, uses the HTML audio element for playback, and stores liked songs in localStorage.

## Setup

```bash
npm create vite@latest vibestream-music-player
cd vibestream-music-player
npm install
npm run dev
```

## Music API

The app fetches preview tracks from the iTunes Search API. No API key is required.

```text
https://itunes.apple.com/search?term=lofi&media=music&limit=25
```

The app uses only each track's `previewUrl` for audio playback. Songs without `previewUrl` are skipped.

## Fallback Media

If the API does not provide a cover image, the app shows:

```text
public/covers/default-cover.svg
```

If a preview cannot be played, the app shows a friendly message and keeps running.
