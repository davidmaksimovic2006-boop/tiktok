# "Why it sucks to be born in January" (Remotion)

Same engine as `../video` (December), with its own script, shot list, sets and captions.

- `script.txt` = the voiceover text, `shots.json` = 39 shots (structure follows @medreveal41's January video, scenes are our own)
- `voice/vo_january_jessica_raw.mp3` = ElevenLabs voice; `scripts/import_vo.py` cuts gaps > 0.10 s and times every word/shot to it
- Captions: word-by-word "karaoke" style (white caps, black outline, active word green, numbers/months yellow)
- `out/january_v1_voice.mp4` = final (voice + SFX + captions, no music); `out/january_sfx.wav` = SFX alone

```bash
MODELS_DIR=~/.models ~/.venv-tts/bin/python scripts/import_vo.py voice/vo_january_jessica_raw.mp3
~/.venv-tts/bin/python scripts/sfx.py
npx remotion render src/index.ts January out/january_v1_voice.mp4 --codec h264 --crf 21
```
`node_modules` is a symlink to `../video/node_modules` (run `npm install` in `../video` first).
