# Voice Pattern Study Pro — Integrated Testing Build 1.1

This is a fresh standalone PWA project. It does not overwrite your previous version.

## All-at-once testing
1. Start a session.
2. Tap **Enable microphone** and allow permission.
3. Tap **Start speech recognition**. Speak clearly; recognized words appear in the transcript and are added to the observation notes.
4. Tap **Enable camera** and allow permission.
5. Keep all three running together. The Live system check shows each subsystem's state.
6. Add questions/observations, mark a baseline, save the session, export notes to CSV, or print/save a report as PDF.

## Included
- Microphone waveform, relative voice level, signal energy and rough pitch estimate.
- Speech-to-text transcript using browser SpeechRecognition when available.
- Camera preview and front/back camera switching.
- Face-presence detection only if the browser supports `FaceDetector`. Many mainstream browsers do not expose this API; in that case the camera preview still works and the status says unsupported.
- Manual question log, baseline tags, local history, CSV and printable report.
- PWA manifest and service worker for basic offline app-shell caching.

## Important browser limitations
- Use Chrome on Android over HTTPS (GitHub Pages) or localhost. Camera/microphone permissions generally do not work from a plain `file://` page.
- Web Speech Recognition support varies. On some Chrome/Android configurations it uses an online recognition service and needs internet. If unsupported, use the manual notes.
- Camera and microphone permissions must be granted by the user. The app does not access them secretly.
- Browser support for FaceDetector is limited. No facial identity recognition or emotion inference is included.
- This app measures observable acoustic characteristics and transcribes speech. It cannot determine truthfulness, deception, identity, intent or guilt. A change in pitch/volume/pause can have many explanations.
- Speech recognition may send audio to a browser/provider service. Do not use sensitive conversations without informed consent.

## Publish on GitHub Pages
1. Create a new GitHub repository named `voice-pattern-study-pro`.
2. Extract this ZIP.
3. Upload the files inside the folder to the repository root (not the containing folder and not the ZIP).
4. Open **Settings → Pages**.
5. Under Build and deployment, select **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
6. Open the published HTTPS address in Chrome on your Samsung phone.
7. Use Chrome menu ⋮ → **Install app** / **Add to Home screen**.

## Test locally with Termux
```sh
pkg update
pkg install python
cd voice-pattern-study-pro
python -m http.server 7700
```
Open `http://localhost:7700` on the same phone. For PWA install, use HTTPS hosting such as GitHub Pages.


## Version 1.3 additions
- Face landmark overlay and relative eye-aperture, mouth-opening, and head-movement measurements powered by MediaPipe Tasks Vision. The model loads from the internet when camera tracking starts.
- Consent checkbox before recording; optional microphone audio when the microphone is enabled; video recording is saved as a WebM download when the user taps Save video file.
- Facial measurement learning guide. Measurements are observational only and do not identify people, infer emotions, diagnose tics, or detect deception.
- Video is not automatically uploaded or stored in session history. Keep the app open while recording and download the file after stopping.


## Voice analysis additions in v1.3
- Selectable browser speech recognition language (English US/UK, Spanish, French, Mandarin, Portuguese, German).
- Browser-reported transcript confidence estimate, recognized word count, and estimated words per minute.
- Live acoustic estimates: pitch variability, spectral centroid/brightness, and low-energy pause events.
- Recent pitch trend chart and expanded explanations.

These values are approximate and sensitive to microphone, room, language, background noise and speaking style. Speech recognition is browser-provided and may send audio to an online service. It does not identify a speaker or determine truthfulness.


## Version 1.4 — integration and reliability fixes
- Retains the supplied face landmark model, camera recording and voice transcription/acoustic dashboard.
- Fixes overlay alignment with the mirrored, letterboxed camera preview; recording contains the camera feed, not overlay graphics.
- Adds face sample and estimated blink counts to saved session data; resets measurements for new sessions.
- Prevents camera switching during recording and warns before replacing a recording.
- Uses network-first app updates and a new service worker cache to reduce stale versions.
- Face model requires internet; microphone transcription may use a browser service. No identity matching, emotion inference, or lie scoring.
- Start a new session only after saving any previous notes. Stop recording and save the video before leaving.

## v1.6 measurement gauges
The live Measurement gauges panel adds 11 scaled bars with expandable explanations: RMS and peak dBFS, pitch, pitch variation, spectral centroid, speaking rate, eye opening, mouth opening, face position change, brow-to-eye distance and eye closure transitions. Scale endpoints are display choices, not normal ranges or diagnostic thresholds. Audio gauges require the microphone; pitch, variation and speaking rate require an active session and the latter requires speech recognition. Face gauges require a detected face and the online model. These gauges are live display only; existing session exports remain unchanged. A dash indicates unavailable data. No identity or deception inference is performed. Stop and save recordings separately; get permission before recording.


Version 1.6 updates: larger widescreen camera preview, adjustable preview zoom, and 11 active instrument-style dial gauges with moving needles and live status. Camera zoom changes the preview only; it does not change the recorded camera file or optical sensor zoom.

## Version 1.7 — Large camera view
The camera panel now spans the page, with a taller preview and an Enlarge camera view button. Close the large view using the on-screen button or Escape. The preview and landmark overlay use the same contain fit, so the full camera frame is visible at 1.0x. The preview zoom crops the edges and does not change recording or detection input. For a face that is cut off in the camera's actual frame, move the camera back or use a wider camera lens if available. Screen enlargement alone does not increase sensor field of view or measurement accuracy.
