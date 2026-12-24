# P157 V0.013

On page initialization the app requests a microphone stream and starts blow detection after 0.6 seconds of background measurement. Calibration uses a lower-envelope baseline so immediate blowing cannot inflate the threshold. Existing browser/OS permission requirements remain in force.

AudioContext is created and resume is initiated before awaiting getUserMedia. A suspended/interrupted context exposes a visible one-tap enable button instead of awaiting a possibly indefinitely pending resume promise. Tapping resumes the existing context and stream if possible. Missing/denied devices remain actionable errors, with the settings panel accessible.

The voice-lottery reveal reuses the running stream and analyser, sets frequency buffers, clears blow energy and enters listening directly. No further button, stream request or calibration is needed. The speech phase itself never accumulates blow energy. The prior quiet baseline is bounded. Music still releases the microphone for playback.

Tests cover automatic entry request, early blowing during calibration, full lottery-to-real-analyser-blowing-to-extinguished number candles, a suspended AudioContext with never-settling resume and one-tap recovery, and prior rendering/language/audio regressions. No physical phone testing was performed. Automatic capture cannot override browser or OS authorization or user activation requirements.
