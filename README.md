<div align="center">

<img src="preview/preview.svg" alt="LoginPage — animated glassmorphism login page" width="100%" />

# 🔮 LoginPage

**An animated glassmorphism login page with floating bubbles and 3 built-in themes.**

Pure HTML, CSS and JavaScript — **zero dependencies**, nothing to install.

[![Live Demo](https://img.shields.io/badge/🎮_Live_Demo-GitHub_Pages-9333ea?style=for-the-badge)](https://parsaeynali.github.io/LoginPage/)
[![License](https://img.shields.io/badge/License-MIT-4f46e5?style=for-the-badge)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/ParsaEynali/LoginPage?style=for-the-badge&color=9333ea)](https://github.com/ParsaEynali/LoginPage/stargazers)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-22c55e?style=for-the-badge)](#-contributing)

</div>

---

## ✨ Features

- 🫧 **Floating bubbles** — soft animated background, pure CSS keyframes
- 🧊 **Glassmorphism card** — frosted-glass panel with glow effects
- 🎨 **3 built-in themes** — Purple, Ocean and Sunset, switchable live from the corner of the page
- 👁 **Show / hide password** toggle
- ✅ **Inline validation** with friendly hints and a loading → success button animation
- 📱 **Responsive** — looks right on phones, tablets and desktops
- ♿ **Accessible** — labeled inputs, ARIA states, and `prefers-reduced-motion` support
- 🎛 **Customize in one line** — every color is a CSS variable

## 🚀 Quick Start

No build step, no dependencies. Two ways to get it:

```bash
git clone https://github.com/ParsaEynali/LoginPage.git
```

…or hit **Code → Download ZIP**. Then just open `index.html` in your browser. That's it.

Want it in your own project? Copy `index.html`, `style.css` and `script.js` — and point your form's `action` to your real login endpoint.

## 🎨 Customization

All colors live at the top of `style.css` as CSS variables — change one line, re-skin the whole page:

```css
:root {
  --bg-1: #4f46e5;   /* gradient start */
  --bg-2: #9333ea;   /* gradient end   */
}
```

**Or add your own theme** in seconds:

```css
body[data-theme="forest"] {
  --bg-1: #16a34a;
  --bg-2: #065f46;
}
```

Then add a matching dot in `index.html`'s theme switcher. Done.

💡 **Tip:** if the bubbles feel heavy on a low-end device, they already switch off automatically for users with `prefers-reduced-motion` enabled — or lower the `12` in `spawnBubbles()` inside `script.js`.

## 📄 License

MIT — see [LICENSE](LICENSE). Everyone can use this code.

👤 Creator and designer: **[@ParsaEynali](https://github.com/ParsaEynali)**

## 🤝 Contributing

Issues and pull requests are welcome! Found a bug or have an idea for a new theme or animation? Open an issue and let's make it shine together. ⭐

<div align="center">

**If this page made you smile, a star would make my day** ⭐

</div>
