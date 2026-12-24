# Voice lottery · V0.009

This optional feature is a random birthday-age lottery (18–79), not a model estimating age. The interface explicitly discloses this before and after capture. Speech text is displayed for fun and is not transcribed or verified. Audio amplitude above calibrated ambient noise for 2.5 cumulative seconds triggers the draw. Persistent environmental noise may also trigger it; the feature does not verify speech. Audio is processed locally without recording, persistence or upload.

Capture times out after 20 seconds. Cancellation, permission denial, navigation/background cancellation, and late permission resolution release microphone resources. The result can be edited, accepted for candle use, or redrawn. Existing candles and music remain optional and accessible without this feature. No synthesized speech or new music was added.

Automated regression tests cover voiced input, silence timeout, cancellation, late streams, permission denial, random-age bounds, candle conversion, existing music gating, and multi-digit flame extinction. Browser visual QA and physical mobile microphone testing were not performed for this release.
