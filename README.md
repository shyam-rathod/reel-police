<div align="center">

# 🚨 REEL POLICE

### *Your personal Instagram scrolling monitor — that judges you.*

![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-blue?style=for-the-badge&logo=googlechrome&logoColor=white)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-00f2fe?style=for-the-badge)
![Version](https://img.shields.io/badge/Version-1.0.0-34c759?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

</div>

---

## 🎬 What is Reel Police?

**Reel Police** is a Chrome Extension that silently watches you scroll Instagram Reels — and **calls you out for it** in real time.

It displays a sleek, glassmorphic overlay on Instagram that shows:
- 📊 **Reels Watched** — the count you're ashamed of
- ⏱️ **Time Wasted** — live session timer
- 💬 **Roast Messages** — brutally honest, randomly generated


> *"Career is still waiting."*
> *"Bhai bas kar."*
> *"Your future just unfollowed you."*

No login. No tracking. No servers. Just pure, local judgment.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎯 **Smart Reel Detection** | Detects via URL changes, video play events, scroll & arrow keys |
| ⏱️ **Live Timer** | Tracks time spent on Instagram reels in HH:MM:SS |
| 🔢 **Reel Counter** | Persists count across sessions using Chrome local storage |
| 💬 **Roast Engine** | 14 unique savage messages displayed randomly per reel |
| 🌑 **Dark Glassmorphic UI** | Beautiful overlay with blur, neon glow, and dark aesthetics |
| ⚡ **Zero Config** | Works instantly. No setup, no login, no server |
| 🔒 **Privacy First** | 100% local — no data ever leaves your device |

---

## 📸 Preview

> The overlay appears on Instagram automatically — tracking every reel you scroll past.

```
┌──────────────────────────────┐
│  REEL POLICE    ● SCROLLING  │
│  ┌──────────┐ ┌────────────┐ │
│  │ Reels    │ │ Time       │ │
│  │   07     │ │  00:04:32  │ │
│  └──────────┘ └────────────┘ │
│   Bhai bas kar, algorithm    │
│          jeet gaya.          │
└──────────────────────────────┘
```

---

## 🚀 Installation (Developer Mode)

Since this extension isn't on the Chrome Web Store yet, install it manually:

1. **Clone the repo**
   ```bash
   git clone https://github.com/shyam-rathod/reel-police.git
   cd reel-police
   ```

2. **Open Chrome Extensions**
   - Go to `chrome://extensions/`
   - Enable **Developer Mode** (toggle in the top-right)

3. **Load the Extension**
   - Click **"Load unpacked"**
   - Select the `reel-police` folder

4. **Start Scrolling Instagram**
   - Go to [instagram.com/reels](https://www.instagram.com/reels/)
   - The overlay appears automatically 🚨

---

## 🗂️ Project Structure

```
reel-police/
├── manifest.json       # Chrome Extension config (Manifest V3)
├── content.js          # Main logic: overlay, detection, timer, counter
├── background.js       # Service worker: state management
├── popup.html          # Extension popup UI
├── popup.css           # Popup styles (dark glassmorphic)
├── popup.js            # Popup logic
├── icon16.png          # Extension icons
├── icon32.png
├── icon48.png
└── icon128.png
```

---

## 🧠 How It Works

Reel Police uses **three detection strategies** to catch every reel you scroll:

```
1. 🔗 URL Watcher      → Polls location.href every 250ms for /reels/ changes
2. 📹 Video Events     → Listens for native `play` events on <video> elements
3. 🖱️  Scroll/Keys     → Detects wheel scroll (deltaY > 20) & Arrow/Space keys
```

All data is stored locally via `chrome.storage.local` — never transmitted anywhere.

---

## 💬 The Roast Messages

The extension randomly displays one of these every time you scroll a reel:

- *"Bhai bas kar."*
- *"Ye last reel nahi thi."*
- *"Career is still waiting."*
- *"Your thumb deserves a salary."*
- *"Instagram ne tumhe adopt kar liya hai."*
- *"Your future just unfollowed you."*
- *"Your attention span has left the chat."*

...and 7 more 😂

---

## 🛠️ Tech Stack

- **Vanilla JavaScript** — no frameworks, no bloat
- **Chrome Extension Manifest V3**
- **Chrome Storage API** — local persistence
- **CSS Glassmorphism** — `backdrop-filter`, neon glows, dark UI
- **MutationObserver + Event Listeners** — for reliable reel detection

---

## 🤝 Contributing

Pull requests are welcome! Here are some ideas for contributions:

- [ ] Add a daily stats dashboard
- [ ] Weekly streak / shame report
- [ ] Sound alerts (optional)
- [ ] Chrome Web Store submission
- [ ] Support for other platforms (YouTube Shorts, TikTok)

---

## 📄 License

MIT License — do whatever you want with it, just don't blame me for your screen time.

---

<div align="center">

**Built with 😤 and too much free time by**

### Shyam Rathod

[![Instagram](https://img.shields.io/badge/@codewithsyam__-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/codewithsyam_/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Shyam_Rathod-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://in.linkedin.com/in/shyam-rathod-software-developer)

*If this extension roasted you, it's working correctly.* 🚨

</div>
