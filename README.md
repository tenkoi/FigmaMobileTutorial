# ✦ FigmaFlow — Mobile UI/UX Figma Tutorial Website

A dark, modern tutorial curation website that collects the best free YouTube tutorials for learning **mobile UI/UX design with Figma** — all from 2025 and 2026.

---

## 📁 Project Structure

```
figma-tutorials/
├── index.html   → Main HTML structure & layout
├── style.css    → All styling, theme variables, animations
├── app.js       → Tutorial data, card rendering, filtering, modal logic
└── README.md    → You are here
```

---

## 🚀 Getting Started

No build tools, no dependencies, no npm install needed.

1. Download all 4 files into the **same folder**
2. Open `index.html` in any modern browser
3. That's it — the site runs entirely in the browser

> **Note:** YouTube thumbnails and embedded videos require an internet connection.

---

## 🌐 Features

| Feature | Description |
|---|---|
| 🎨 Dark modern theme | Figma-inspired dark palette with purple accent |
| 📱 Animated hero | Phone mockup with floating tool badges and glowing orbs |
| ℹ️ About section | Site purpose and feature highlights |
| 🎚️ Skill-level filter | Filter tutorials by All / Beginner / Intermediate / Advanced |
| 🃏 Tutorial cards | YouTube thumbnail, channel name, duration, year badge, description |
| ▶️ Embedded video | Click any thumbnail → YouTube video embeds directly in the card |
| 🔗 YouTube link | Each card has a direct "Watch on YouTube" link |
| 📜 Scroll reveal | Cards and sections animate in as you scroll |
| 📲 Responsive | Works on desktop, tablet, and mobile |

---

## 📚 Tutorial Library

### 🟢 Beginner (3 tutorials)

| Title | Channel | Year |
|---|---|---|
| Mobile App Design in Figma — Step-by-Step Beginner Guide | TD Sunshine | 2025 |
| Free Figma Crash Course for Beginners 2026 | DesignCourse | 2026 |
| Free Figma Make Course for Beginners 2026 — Food Delivery App | Arash / DesignAI | 2026 |

### 🟡 Intermediate (4 tutorials)

| Title | Channel | Year |
|---|---|---|
| Figma Mobile App Design Tutorial 2025 — Modern UI from Scratch | DesignWithArash | 2025 |
| Figma Prototyping in 20 Minutes — Beginner's Guide 2025 | TD Sunshine | 2025 |
| How to Work with Design Systems in 2025 | Agata (UX/UI) | 2025 |
| Figma 2025 Interface Basics — Shapes, Text, Pen Tool & AI | iOS App Tutorial | 2025 |

### 🔴 Advanced (3 tutorials)

| Title | Channel | Year |
|---|---|---|
| Light & Dark Modes with Color Variables — Full 2025 Guide | Figma Mastery | 2025 |
| Design System & Figma Variable Setup — Full Tutorial | DesignSystem Pro | 2025 |
| Master Figma Variables in 10 Minutes — 2026 | FigmaShorts | 2026 |

---

## 🎨 Design System

### Colors

```css
--bg:           #0d0d14   /* Main background */
--surface:      #1e1e30   /* Card background */
--accent:       #a259ff   /* Primary purple (Figma-inspired) */
--accent2:      #6c9eff   /* Secondary blue */
--accent3:      #ff6b8a   /* Tertiary pink */
--beginner:     #30d896   /* Green — beginner level */
--intermediate: #f5a623   /* Amber — intermediate level */
--advanced:     #ff6b8a   /* Pink/red — advanced level */
```

### Typography

- **Headings:** [Syne](https://fonts.google.com/specimen/Syne) — Bold, geometric, distinctive
- **Body:** [DM Sans](https://fonts.google.com/specimen/DM+Sans) — Clean, readable, modern
- Both loaded from Google Fonts (internet required)

---

## 🛠️ Customisation

### Adding a new tutorial

Open `app.js` and add an object to the `TUTORIALS` array:

```js
{
  id: 'YOUTUBE_VIDEO_ID',      // The part after ?v= in the YouTube URL
  level: 'beginner',           // 'beginner' | 'intermediate' | 'advanced'
  year: '2025',                // Display year badge
  title: 'Your Tutorial Title',
  channel: 'Channel Name',
  duration: '~30 min',
  desc: 'Short description of what viewers will learn.',
}
```

### Changing the accent color

In `style.css`, update the `--accent` variable under `:root`:

```css
:root {
  --accent: #a259ff; /* Change this to any color */
}
```

### Changing fonts

Replace the Google Fonts `<link>` in `index.html` and update the font variables in `style.css`:

```css
:root {
  --font-head: 'YourHeadingFont', sans-serif;
  --font-body: 'YourBodyFont', sans-serif;
}
```

---

## 🔧 Browser Support

Works in all modern browsers:

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Uses standard CSS (custom properties, grid, flexbox, backdrop-filter) and vanilla JavaScript (ES6+, IntersectionObserver). No polyfills required for modern browsers.

---

## 📝 Notes

- All tutorials link directly to their original creators on YouTube
- FigmaFlow is an independent curation site — not affiliated with Figma Inc.
- YouTube thumbnail images are fetched directly from YouTube's CDN (`img.youtube.com`)
- If a `maxresdefault.jpg` thumbnail fails to load, the card automatically falls back to `hqdefault.jpg`

---

## 📄 License

This project is open for personal and educational use. Tutorial content belongs to the respective YouTube creators. Figma® is a trademark of Figma, Inc.
