# Hero video

Drop your cinematic talking-head video here as:

```
public/videos/hero.mp4
```

The component reads it from `/videos/hero.mp4` (configurable via the
`videoSrc` prop on `<VideoIntro />` in `app/page.js`).

Tips for the best cinematic result:

- **Format:** H.264 MP4 (broadest autoplay support). Add a `.webm` alongside
  if you want extra compression for modern browsers.
- **Resolution:** 1080p or 1440p, ~6–12 Mbps. Keep it under ~15 MB so it
  loads fast; trim to a tight 8–20s loop.
- **Loop-friendly:** match the first and last frame, or add a soft fade so the
  `loop` is seamless.
- **Audio:** the video starts muted (browser autoplay rule). Users tap the
  glass speaker button / "Tap for sound" badge to unmute.
- **Poster (optional):** add `public/videos/hero-poster.jpg` and pass
  `poster="/videos/hero-poster.jpg"` to `<VideoIntro />` for an instant first
  paint while the video buffers.
