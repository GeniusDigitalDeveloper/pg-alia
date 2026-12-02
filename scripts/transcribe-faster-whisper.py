import sys, json
from faster_whisper import WhisperModel
m = WhisperModel("small", device="cpu", compute_type="int8")
import numpy as np, subprocess
raw=subprocess.run(["ffmpeg","-v","error","-i",sys.argv[1],"-f","f32le","-ac","1","-ar","16000","-"],capture_output=True).stdout
audio=np.frombuffer(raw,dtype=np.float32)
segs, info = m.transcribe(audio, language="ms", word_timestamps=True, vad_filter=False)
out=[]
for s in segs:
    out.append({"start":round(s.start,2),"end":round(s.end,2),"text":s.text.strip(),
      "words":[{"w":w.word,"s":round(w.start,2),"e":round(w.end,2)} for w in s.words]})
json.dump(out, open(sys.argv[2],"w"), ensure_ascii=False, indent=1)
for s in out: print(f'[{s["start"]:6.2f} - {s["end"]:6.2f}] {s["text"]}')
