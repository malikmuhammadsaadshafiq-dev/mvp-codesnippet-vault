<div align="center">

# CodeSnippet Vault

**Browser extension that tracks code reuse statistics and calculates development time saved.**

![TypeScript](https://img.shields.io/badge/TypeScript-333?style=flat-square) ![Chrome Extension API](https://img.shields.io/badge/Chrome%20Extension%20API-333?style=flat-square) ![IndexedDB](https://img.shields.io/badge/IndexedDB-333?style=flat-square) ![Monaco Editor](https://img.shields.io/badge/Monaco%20Editor-333?style=flat-square)
![Utility Tool](https://img.shields.io/badge/Utility-Tool-success?style=flat-square)
![Type](https://img.shields.io/badge/Type-Browser%20Extension-blue?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-11%2F14-brightgreen?style=flat-square)

</div>

---

## Problem

Developers waste time rewriting code or searching through old projects for solutions they know they've built before.

## Who Is This For?

Full-stack developers working across multiple repositories


## Inspiration

Built based on trending product categories and market analysis of high-demand utility tools.


## Features

- **Add snippets with syntax highlighting and context tags from any website**
- **Submit implementation logs when pasting into projects**
- **Track usage progress with weekly insertion counts**
- **Calculate time saved based on snippet length and complexity scores**

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| TypeScript | Core dependency |
| Chrome Extension API | Core dependency |
| IndexedDB | Core dependency |
| Monaco Editor | Core dependency |

## Getting Started

### Prerequisites

- Google Chrome or any Chromium-based browser
- Developer mode enabled in chrome://extensions

### Installation

1. Clone the repository
```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/mvp-codesnippet-vault.git
cd mvp-codesnippet-vault
```

2. Open Chrome and navigate to `chrome://extensions`
3. Enable **Developer mode** (toggle in top-right)
4. Click **Load unpacked** and select the project folder
5. The extension icon will appear in your toolbar

## Usage Guide

### Core Workflows

**1. Add snippets with syntax highlighting and context tags from any website**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**2. Submit implementation logs when pasting into projects**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**3. Track usage progress with weekly insertion counts**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time


## Quality Assurance

| Test | Status |
|------|--------|
| Has state management | ✅ Pass |
| Has form/input handling | ✅ Pass |
| Has click handlers (2+) | ✅ Pass |
| Has demo data | ✅ Pass |
| Has loading states | ⚠️ Needs attention |
| Has user feedback | ✅ Pass |
| No placeholder text | ⚠️ Needs attention |
| Has CRUD operations | ✅ Pass |
| Has empty states | ✅ Pass |
| Has responsive layout | ✅ Pass |
| Has search/filter | ⚠️ Needs attention |
| Has tab navigation | ✅ Pass |
| Has data persistence | ✅ Pass |
| No dead links | ✅ Pass |

**Overall Score: 11/14**

## Project Structure

```
├── manifest.json         # Extension manifest (V3)
├── popup.html            # Extension popup UI
├── popup.js              # Popup logic
├── popup.css             # Popup styles
├── background.js         # Service worker
└── icons/                # Extension icons
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License — use freely for personal and commercial projects.

---

<div align="center">

**Built autonomously by [NeuraFinity MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev/NeuraFinity)** — an AI-powered system that discovers real user needs and ships working software.

</div>
