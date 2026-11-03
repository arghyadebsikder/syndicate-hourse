AURELIAN RACING SYNDICATE

Serve index.html with VS Code Live Server, or upload it with the entire assets folder to your static host. Keep the same relative folder structure. Use a web server for audio; opening a file:// URL directly may block audio decoding.

Updated behavior:
- Smooth wheel scrolling and synchronized touch momentum; native scrolling for reduced-motion preferences and older iOS.
- Permanent hero-video tint, with the full 16:9 video above the copy on phones and tablets.
- Startup and page transitions both last 1.6 seconds and exit to the right. Reduced-motion preferences skip the curtains.
- The tilted, glowing gold cursor is 40% smaller and stays above the transition curtains.
- Clicks use a recorded horse neigh. The supplied hero.mp4 is the only background soundtrack. Its volume follows the visible video area; playback stops off screen, on other pages, and in background tabs.

Browsers require a first tap, click, or key press before audible playback. The sound toggle controls both the hero soundtrack and click effects. The video pause button also silences its soundtrack.

Lenis 1.3.27 is bundled inside index.html under its MIT license. Horse-neigh recording credits are in assets/audio-credits.txt.

Validation: JavaScript syntax, local asset references, and 18 simulated interaction/source checks passed. Real browser visual checks were blocked because the browser session could not verify the page URL. Physical iOS and Android checks remain necessary.

The existing contact form needs a real submission endpoint and business contact details before launch.
