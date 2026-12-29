#!/usr/bin/env python3
"""쇼츠·릴스 소리 손보기 (2026-12-09, 마케팅팀).

12-09 점검: 유튜브로 나가는 시즌·타임슬립 영상 32편이 무음(-70 LUFS)이었고,
릴스판 일부는 -20 LUFS로 작았다. 무음 영상은 소리를 켠 사람이 바로 넘기고,
작은 소리는 다른 쇼츠 사이에서 묻힌다.

- 무음이면 music-bed.py 배경음(같은 파일은 늘 같은 소리)을 깐다.
- 소리 크기를 -14 LUFS, 최고 -1.5 dBTP 로 맞춘다(유튜브·인스타 기준값 근처).
- 화면은 다시 인코딩하지 않는다(-c:v copy). 파일은 제자리에서 바꾼다.

  python3 scripts/shorts/fix-sound.py public/videos/season/*.mp4 public/videos/timeslip/*.mp4
  python3 scripts/shorts/fix-sound.py --check public/videos/**/*.mp4   # 측정만
"""
import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
TARGET = -14.0
TOLERANCE = 1.5  # 이 안이면 건드리지 않음
SILENT = -60.0


def duration(path: str) -> float:
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
                         capture_output=True, text=True, check=True).stdout.strip()
    return float(out)


def has_audio(path: str) -> bool:
    out = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "a", "-show_entries", "stream=index",
                          "-of", "csv=p=0", path], capture_output=True, text=True, check=True).stdout.strip()
    return bool(out)


def loudness(path: str) -> float:
    if not has_audio(path):
        return float("-inf")
    err = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-map", "0:a:0", "-af", "ebur128", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    vals = re.findall(r"^\s+I:\s+(-?[\d.]+|-inf) LUFS", err, re.M)
    return float(vals[-1]) if vals else float("-inf")


def seed_for(path: str) -> int:
    return int(hashlib.sha1(os.path.basename(path).encode()).hexdigest()[:6], 16) % 97 + 1


def fix(path: str) -> dict:
    before = loudness(path)
    silent = before <= SILENT
    if not silent and abs(before - TARGET) <= TOLERANCE:
        return {"file": path, "before": before, "action": "ok"}
    dur = duration(path)
    with tempfile.TemporaryDirectory() as tmp:
        out = os.path.join(tmp, "out.mp4")
        norm = f"loudnorm=I={TARGET}:TP=-1.5:LRA=11"
        if silent:
            wav = os.path.join(tmp, "bed.wav")
            subprocess.run([sys.executable, os.path.join(HERE, "music-bed.py"), wav, "--seconds", f"{dur + 0.3:.2f}",
                            "--seed", str(seed_for(path))], check=True, capture_output=True)
            cmd = ["ffmpeg", "-y", "-v", "error", "-i", path, "-i", wav, "-map", "0:v:0", "-map", "1:a:0",
                   "-c:v", "copy", "-af", f"afade=t=out:st={max(dur - 0.8, 0):.2f}:d=0.8,{norm}",
                   "-c:a", "aac", "-b:a", "128k", "-ar", "44100", "-shortest", "-movflags", "+faststart", out]
        else:
            cmd = ["ffmpeg", "-y", "-v", "error", "-i", path, "-map", "0:v:0", "-map", "0:a:0", "-c:v", "copy",
                   "-af", norm, "-c:a", "aac", "-b:a", "128k", "-ar", "44100", "-movflags", "+faststart", out]
        subprocess.run(cmd, check=True)
        new_dur = duration(out)
        if abs(new_dur - dur) > 0.2:
            raise SystemExit(f"{path}: 길이가 {dur:.2f}s → {new_dur:.2f}s 로 바뀜, 멈춤")
        after = loudness(out)
        os.replace(out, path)
    return {"file": path, "before": before, "after": after, "action": "music+norm" if silent else "norm"}


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("files", nargs="+")
    ap.add_argument("--check", action="store_true", help="바꾸지 않고 측정만")
    args = ap.parse_args()
    rows = []
    for f in args.files:
        if args.check:
            rows.append({"file": f, "lufs": loudness(f)})
        else:
            rows.append(fix(f))
    for r in rows:
        print(json.dumps(r, ensure_ascii=False))


if __name__ == "__main__":
    main()
