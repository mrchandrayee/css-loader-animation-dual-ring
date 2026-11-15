# CSS Loader Animation — Runnable Project

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/css-loader-animation-dual-ring/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Recreated from the supplied 14.53-second screen recording.

## What appears in the video
- Heading: **CSS Loader Animation**
- A dark preview area with a thin orange border
- A 200px circular outer ring with a magenta top edge and lavender right edge
- An inner ring rotating in the opposite direction, with an olive bottom edge
- A small glowing white center dot

## CSS transcribed from readable screen text

```css
.loader {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  border: 10px solid rgba(255,255,255,0.1);
  border-top-color: #d608e9;
  border-right-color: #b966d8;
  animation: spin 1s linear infinite;
  position: relative;
}

.loader::before {
  content: "";
  position: absolute;
  inset: 10px;
  border-radius: 50%;
  border: 4px solid transparent;
  border-bottom-color: #4f570c;
  animation: spinReverse 0.7s linear infinite;
}

.loader::after {
  content: "";
  position: absolute;
  width: 8px;
  height: 8px;
  background: #fff;
  border-radius: 50%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  box-shadow: 0 0 15px rgba(255,255,255,0.8);
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes spinReverse {
  to { transform: rotate(-360deg); }
}
```

## Included
- Dual concentric rotating rings
- Opposite rotation directions
- Glowing center dot
- Responsive preview
- Pause/resume control
- Animation speed selector
- Copy CSS button

## Run
Extract the ZIP and open `index.html` in Chrome or another modern browser. No dependencies or build step are required.

## Files
- `index.html` — preview and controls
- `style.css` — loader design and animations
- `script.js` — pause/resume, speed and copy controls
- `README.md` — extracted source and instructions

## Source fidelity
The `.loader`, `.loader::before`, `.loader::after`, `spin`, and `spinReverse` declarations and values shown above were transcribed from readable frames. The recording does not expose the full HTML or all page styling, so the page wrapper and controls are reconstructed to make a complete runnable demo. This is not a byte-for-byte recovery of the original source.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
