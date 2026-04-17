# 🔊 Sounds Directory

This directory contains audio files for the Beat Energy Gap application.

## 📁 Audio Files

### Breaktime Popup (5 PM Notification)
- **breaktime-part1.mp3** - First audio that plays when 5 PM breaktime popup appears
- **breaktime-part2.mp3** - Second audio that plays after Part 1 ends
- **Behavior**: Part 1 → Part 2 → Part 1 (loops) until popup is dismissed

### How It Works
1. When 5 PM hits, the breaktime popup appears
2. Part 1 audio starts playing automatically
3. When Part 1 ends, Part 2 starts playing
4. When Part 2 ends, Part 1 starts again (continuous loop)
5. Audio stops when user clicks "DISMISS" or "TAKE A BREAK NOW"

## 🎵 Audio Requirements

- **Format**: MP3
- **Location**: `public/sounds/`
- **Naming**: Must match exact filenames above
- **No loop flag needed**: Sequential playback handled by event listeners

## 📝 Adding New Audio Files

To add new audio files:
1. Place MP3 files in this directory (`public/sounds/`)
2. Reference them in components using `/sounds/filename.mp3`
3. Audio files are publicly accessible via the `/sounds/` URL path

## ⚠️ Important Notes

- Audio files should be optimized for web (compressed, reasonable file size)
- Modern browsers may block autoplay without user interaction
- First popup may not play audio automatically (browser restriction)
- Subsequent popups should work after user has interacted with the page
