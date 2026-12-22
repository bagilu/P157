# P157 生日快樂 · 一燭心願
Web Version V0.003

Official website: https://bagilu.github.io/P157/

GitHub Pages serves index.html and i18n.js from the repository root.

## Approved scope
- Traditional Chinese (`zh-Hant`, default), English (`en`), Japanese (`ja`).
- Keep the direct candle experience; no separate introduction page or JPG hero.
- Central translations: `dist/i18n.js?v=0.003`.
- Language priority: valid URL `lang`, project-local `P157.language`, then Traditional Chinese. Storage failures never block use.
- Language changes update live status, controls, accessible labels, page title, description and HTML `lang`; they do not restart audio or microphone sessions.
- Three candle shapes and four colors. The birthday melody is instrumental in all languages.
- Microphone is off during music; after playback it waits 800 ms, requests permission, calibrates for 1.5 seconds, then listens. Audio is processed locally and never recorded or uploaded.

## Verification
`node tests/audio-flow.cjs`

See `docs/qa-v0.003.md` for results and limitations. No claim of full SDS v4.0 or WCAG conformance is made. No database or Supabase business-data access is used. GitHub Pages is public; no ChatGPT sign-in is required.
