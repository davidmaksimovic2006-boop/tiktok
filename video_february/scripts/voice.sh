#!/usr/bin/env bash
# Runs the voiceover pipeline with the TTS venv if present.
set -euo pipefail
cd "$(dirname "$0")/.."
PY="${TTS_PYTHON:-}"
if [ -z "$PY" ]; then
  if [ -x "$HOME/.venv-tts/bin/python" ]; then PY="$HOME/.venv-tts/bin/python"; else PY=python3; fi
fi
exec "$PY" scripts/voice.py "$@"
