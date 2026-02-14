# Specification

## Summary
**Goal:** Build a single-page, story-based Valentine’s Day interactive web experience with chapter-like sections, soft romantic styling, subtle background animations, and a playful final YES/NO interaction leading to a celebration and closing.

**Planned changes:**
- Create sequential, distinct story sections: Intro, Friendship Appreciation, Distance Note, Fun Build-Up, Warning, Main Question, YES Celebration, Final Closing, with clear per-section progression controls and smooth transitions.
- Implement the specified English copy structure (headings, short lines/paragraphs, micro-text, emoji) and consistent button labels/styles across sections.
- Apply a soft pink/white pastel gradient theme with cozy centered card layouts (20px+ rounded corners, soft shadows) and gentle spacing/typography hierarchy.
- Add interaction polish: fade (and/or slide+fade) transitions, button hover/tap scaling, soft glow accents, and a subtle continuous floating-hearts background effect.
- Implement the Main Question: at least 5 clickable YES buttons (each triggers the YES flow) and 4 NO buttons that are present but never clickable, with the specified subtext and “shy” helper line.
- Add runaway behavior for all NO buttons on hover (desktop) and tap/press (mobile), moving smoothly to random in-viewport positions with padding.
- Build a distinct YES celebration section with intensified hearts, background glow, pop animation, a bundled meme/GIF visual area, and the specified celebration lines.
- Add three post-YES surprise layers (compliment popup, joke card, memory line) revealed progressively without blocking navigation to the closing.
- Add a Final Closing section with the requested three lines and a clear end state (optionally including a gentle Restart that resets to the intro).
- (Optional if feasible) Add opt-in background instrumental music (off by default), a light typewriter effect for 1–3 key lines, and a subtle shooting-stars accent.
- Ensure responsive, smooth behavior on iPad Chrome with both touch and hover support, without adding new external UI/animation frameworks.
- Add required static images as local assets under `frontend/public/assets/generated` and reference them directly from the UI.

**User-visible outcome:** Users can progress through a sweet, multi-section Valentine’s story with soft animations and a floating-hearts backdrop, answer a playful “Will You Be My Valentine?” prompt where NO buttons run away, and (on YES) see a celebration with a meme/GIF visual, extra surprise messages, and a warm closing (with an optional restart).
