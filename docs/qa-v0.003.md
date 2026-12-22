# P157 V0.003 verification · 2026-12-22

PASS: all translation keys exist in zh-Hant, en and ja; dynamic controls/status translate without resetting audio flow; unsupported language falls back to zh-Hant.
PASS: Chrome preview checks of three language interfaces, English reload, Japanese persistence when returning without query parameters, visible Japanese layout, return to Traditional Chinese.
PASS: existing audio-flow regression tests: three shapes render; music never samples microphone; natural song end waits before requesting access; replay releases microphone; cancelled permission requests release late streams.
PASS: version V0.003 and external dictionary cache key 0.003; actual P101 lab link added.
REVIEW: actual physical microphone blow response and small-screen device layouts require device testing. Browser preview was checked at the available desktop viewport.
Scope: no separate homepage, no JPG hero, no dynamic content publishing. Database/auth business objects N/A for this static client-only experience.
SDS: this release implements the approved language scope; full SDS compliance is not asserted. P101 analytics registration and end-to-end analytics acceptance, full accessibility assessment, public-value review, and any future public deployment requirements remain separate unfinished work. Do not show compliance badges.
