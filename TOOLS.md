# Toolset evaluation (Dec 6, 2026)

| Tool | What it would improve | Verdict |
|---|---|---|
| **HyperFrames** (HeyGen, Apache 2.0) | HTML/CSS/JS → MP4 via headless Chrome + FFmpeg, built for AI agents. Same approach as Remotion. | **Don't switch.** It doesn't add anything to our look; we'd only rewrite ~3,000 lines. Worth a look only if Remotion's license becomes a problem (Remotion is free for individuals and teams of up to 3; bigger companies need a paid license). |
| **Three.js** | 3D scenes and cameras | **No.** The reference style is flat 2D. 3D would make it look *less* like the reference. |
| **@remotion/lottie** | Plays After Effects / Lottie animations (confetti bursts, animated icons) | **Not now.** LottieFiles is blocked in this environment, and stock Lottie characters don't match our art. Add it later only if you want specific ready-made effects. |
| **@remotion/captions** | Standard caption type + `createTikTokStyleCaptions()` | **No.** Our karaoke captions already do this, with our own timing data. |
| **Freesound** | Huge library | **No.** The API is free only for non-commercial use, every sound has its own license (CC0 / BY / BY-NC), and the site is blocked here. |
| **Pixabay SFX** | Good free sounds, commercial use without attribution | **Use manually** if you want a specific sound (download in a browser, drop it in CapCut). Pixabay is blocked from this environment. |
| **SFX Kit by Wyzowl** (CC0, 320 sounds, via npm `@fastmotion/sfx`) | Real recorded pops, whooshes, chimes, ticks and impacts, each with its loudness (LUFS) and sync point | **Added.** It replaces our synthesized effects. 18 sounds are in `assets/sfx/wyzowl/`; `scripts/sfx.py` sets every effect's level from its LUFS and lines up its sync point with the event. |
| **auto-editor** | Removes silent gaps (threshold + margin) | **Installed as a backup.** On the January voice it left 84.6 s with 24 gaps longer than 0.15 s, while our `import_vo.py` left 79.6 s with no gaps, so ours stays the default. |
| **ffmpeg silenceremove** | Same job inside ffmpeg | **No.** It needs fiddly `stop_silence` tuning; `import_vo.py` already caps each gap at exactly 0.10 s. |
| **Whisper / whisper.cpp / WhisperX** | Word timings for captions and cuts | **No change now.** Whisper and Hugging Face model hosts are blocked here. Our sherpa-onnx aligner already matches 94–98% of words. WhisperX uses forced alignment (more exact) but needs PyTorch + Hugging Face models. The best upgrade is **ElevenLabs forced alignment** (send the mp3 + script, get exact times per character). It needs an `ELEVENLABS_API_KEY`; `voice.py` already supports ElevenLabs timestamps when the key is set. |

## Final toolset
- **Render:** Remotion 4.0.547 + React SVG art (kept)
- **Voice gaps:** `scripts/import_vo.py` (our cutter, 0.10 s max gap); `auto-editor` as a backup
- **Word timing:** sherpa-onnx zipformer ASR + script alignment; ElevenLabs alignment when a key is added
- **Sound effects:** SFX Kit by Wyzowl (CC0), levels from LUFS metadata
- **Captions:** in the render (karaoke for January, reference style for December), or CapCut per `CAPTION_SPEC.md`
