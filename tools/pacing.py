#!/usr/bin/env python3
"""Compare cut pacing of videos with PySceneDetect.  usage: pacing.py ref.mp4 mine.mp4 [...]"""
import sys, statistics
from scenedetect import detect, AdaptiveDetector

for path in sys.argv[1:]:
    scenes = detect(path, AdaptiveDetector(), show_progress=False)
    lens = [(e - s).get_seconds() for s, e in scenes]
    total = scenes[-1][1].get_seconds() if scenes else 0
    print(f"{path}\n  {len(scenes)} shots in {total:.1f}s | avg {statistics.mean(lens):.2f}s | median {statistics.median(lens):.2f}s"
          f" | shortest {min(lens):.2f}s | longest {max(lens):.2f}s | cuts/10s {10 * len(scenes) / total:.1f}")
