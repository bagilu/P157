# P157 V0.010 layout

Desktop (>760 CSS px): left sidebar width clamp(300px,30vw,380px); fixed sidebar header contains branding, language and fullscreen; the remaining controls scroll independently. The right stage centers candles independently of sidebar content height and scroll position. All text and controls belong to the sidebar.

Mobile (<=760px): left drawer starts collapsed; a persistent Settings & help button opens/closes it. Closed content uses inert and aria-hidden to avoid offscreen keyboard focus; Escape closes and closing from focused content returns focus to the toggle. The voice lottery opens the panel to show its reading prompt; reaching blow-listening closes it. Permission errors reopen it. No preference, age or voice data persistence is added.

Validation: automated geometry bounds for 320,390,760,761,1024,1440px widths with 1–3 digits; focus isolation logic; existing audio, lottery, permission, flame, smoke, confetti and language regression tests pass. Browser screenshot and physical mobile visual verification were unavailable in this session; actual CSS layout remains to be checked on users' devices. This is not a WCAG conformance assertion.
