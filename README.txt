AURELIAN RACING SYNDICATE

Serve index.html with VS Code Live Server, or upload it with the entire assets folder to your static host. Keep the same relative folder structure. Use a web server for audio; opening a file:// URL directly may block audio decoding.

Updated behavior:
- Smooth wheel scrolling and synchronized touch momentum; native scrolling for reduced-motion preferences and older iOS.
- Permanent hero-video tint, with the full 16:9 video above the copy on phones and tablets.
- Startup and page transitions both last 1.6 seconds and exit to the right. Reduced-motion preferences skip the curtains.
- The supplied neon yellow cursor appears as a small glowing arrow with a 40-degree tilt and stays above the transition curtains.
- All tap/click sound effects and the separate neigh MP3 have been removed. The supplied hero.mp4 is the only soundtrack. Playback starts after the startup loader finishes, or as soon as the video is ready afterward. Its volume follows the visible video area; playback stops off screen, on other pages, and in background tabs.

Audible autoplay is attempted after loading. If the browser blocks it, the video plays muted and the sound button enables its soundtrack. General taps, clicks, and key presses do not enable audio. The video pause button also silences its soundtrack.

Lenis 1.3.27 is bundled inside index.html under its MIT license. Soundtrack information is in assets/audio-credits.txt.

Physical iOS and Android checks remain necessary to confirm device-specific autoplay behavior.

The existing contact form needs a real submission endpoint and business contact details before launch.
