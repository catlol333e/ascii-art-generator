[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)

# ASCII Art Generator

A fast, lightweight ASCII art generator that works entirely in your browser. Supports all keyboard symbols and any language. No signup, no tracking, no internet required for offline versions.

## Features

- ⚡ **Instant generation** — enter any text, get ASCII art immediately
- 🌍 **All languages supported** — Latin, Cyrillic, Greek, Arabic, Chinese, Japanese, etc. (via system fonts)
- ⌨️ **All keyboard symbols** — punctuation, brackets, operators, special characters
- 📋 **Copy to clipboard** — click a button to copy the result
- 🎨 **Retro terminal UI** — green on black, scanlines, monospace font
- 🌐 **Multi-language interface** — Russian, English, Spanish
- 🔒 **100% offline** — offline versions run entirely locally, no server, no uploads
- 🆓 **Free forever** — no accounts, no limits, no ads

## Web Version

You can use the online version right now in your browser:  
**[https://catlol333e.github.io/ascii-art-generator/](https://catlol333e.github.io/ascii-art-generator/)**

## Download

Download the latest release from the **[Releases page](https://github.com/catlol333e/ascii-art-generator/releases)**.

### 🐧 Linux — Online Versions (require internet)

These versions open the website in a native window.

**1. AppImage (online)**
- Download `ascii-online-x86_64.AppImage`.
- Make it executable: `chmod +x ascii-online-x86_64.AppImage`
- Run it: `./ascii-online-x86_64.AppImage`

**2. tar.gz (online)**
- Download `ascii-online-linux.tar.gz`.
- Extract: `tar -xzvf ascii-online-linux.tar.gz`
- Run: `cd AsciiApp.AppDir && ./AppRun`

### 🐧 Linux — Offline Versions (work without internet)

These versions run the site locally, no network required.

**1. AppImage (offline)**
- Download `ascii-offline-x86_64.AppImage`.
- Make it executable: `chmod +x ascii-offline-x86_64.AppImage`
- Run it: `./ascii-offline-x86_64.AppImage`

**2. tar.gz (offline)**
- Download `ascii-offline-linux.tar.gz`.
- Extract: `tar -xzvf ascii-offline-linux.tar.gz`
- Run: `cd AsciiAppOffline.AppDir && ./AppRun`

### 🪟 Windows — Online Version (requires internet)

- Download `ASCII Art Generator Online.exe`.
- Run it. No installation needed.
- **Requires internet connection** (it loads the website).
- *Windows may show a SmartScreen warning — click "More info" → "Run anyway".*

### 📋 Requirements (Linux)

All Linux versions use your system's native WebKit engine to keep the file size small. You need these libraries installed:

- `webkit2gtk-4.1`
- `python-gobject`

**On Arch-based distros (CachyOS, Manjaro, EndeavourOS):**
```bash
sudo pacman -S webkit2gtk-4.1 python-gobject
```
**On Debian/Ubuntu**:
```bash
sudo apt install libwebkit2gtk-4.1-0 python3-gi
```
**Troubleshooting: If an AppImage fails to start with a Disk quota exceeded error, your /tmp directory may be too small. Run it with a custom temp directory:**
TMPDIR=~/tmp ./ascii-offline-x86_64.AppImage
