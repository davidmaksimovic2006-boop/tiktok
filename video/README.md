# "Why it sucks to be born in December" — Remotion build

1080×1920, 30 fps, H.264. Script: `script.txt` (word for word from `handoff/HANDOFF.md` §11). Shot list: `shots.json`.

## Rebuild
```bash
npm install
npm run voice     # TTS -> public/vo.mp3, src/data/{words,captions,timeline}.json, public/music.mp3
npm run render    # -> out/december.mp4
```
`npm run build:video` does both.

## Voice engines
- **Default (draft):** Kokoro (`af_heart`, speed 1.4) + sherpa-onnx zipformer ASR for word timings.
  Needs a Python venv at `~/.venv-tts` with `kokoro-onnx soundfile sherpa-onnx numpy`, and in `~/.models`:
  `kokoro-v1.0.onnx`, `voices-v1.0.bin` (GitHub releases of thewh1teagle/kokoro-onnx) and
  `sherpa-onnx-zipformer-en-2023-06-26/` (GitHub releases of k2-fsa/sherpa-onnx).
- **ElevenLabs:** set `ELEVENLABS_API_KEY` (optional `ELEVENLABS_VOICE_ID`, `ELEVENLABS_MODEL`) and run
  `npm run build:video`. Word timings come straight from ElevenLabs' character timestamps.

Pauses are tightened automatically if the track runs over 82 s (`MAX_SECONDS`); the voice is never sped up.
Every shot is re-timed to the real word timings (cuts may sit up to 0.45 s off a line so no shot is under 0.8 s).

## Music
Original music-box loop generated in `scripts/voice.py` (`make_music`), mixed 20 dB under the voice. No licence needed.

## QA
`node scripts/qa-stills.mjs out/qa --times 0,0.5,2,10,25,40,50,60,70,last` and `--shots` (one still per shot + grid).

## Visuals + SFX only (current deliverable)
The render has **no voice, no captions, no music** (you add those in CapCut).
```bash
npm run render:visuals   # scripts/sfx.py -> out/december_sfx.wav + cue list, then out/december_visuals_v2.mp4
```
Shot timings still come from `src/data/timeline.json` (the draft-voice timings), so the cuts line up with a read at the same pace.
See `../reference/COMPARE_SECOND_BY_SECOND.md` and `../CAPTION_SPEC.md`.

## Final with your own voiceover (v3)
`out/december_v3_voice.mp4` = visuals + ElevenLabs voice (gaps cut to 0.10 s) + SFX + reference-style captions. No music.
```bash
VO=voice/your_file.mp3 npm run render:final
```
`scripts/import_vo.py` cuts every pause longer than 0.10 s (`--gap`), finds every word's time, re-times all 54 shots,
the captions and the SFX to it. Composition `DecemberVisuals` renders the same timing without voice/captions.
