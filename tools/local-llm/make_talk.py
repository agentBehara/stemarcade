r"""Teacher's talk texts with a LOCAL model (Ollama) — no usage limits.

  python make_talk.py                 all topics in facts\ that have no text yet
  python make_talk.py newton ohm      only these topics
  python make_talk.py --langs en,es   only these languages (default en,es,hi,te,ta)
  python make_talk.py --no-audio      texts only (by default each finished text is also made into an mp3)

Writes <topic>-<lang>.txt into the folder above (teacher-talk-audio), next to the texts made earlier,
so make_audio.bat turns them into mp3s. Existing files are never overwritten.
Needs: Ollama running (https://ollama.com), and the model below pulled (the script pulls it if missing).
Each facts\<topic>.txt was made from the board's own code: every number in it is the board's own result."""
import json, os, re, sys, time, urllib.request, subprocess, zipfile

MODEL = os.environ.get("TALK_MODEL", "gemma3:12b")       # try also: qwen3:14b
OLLAMA = os.environ.get("TALK_OLLAMA", "http://127.0.0.1:11434")   # not OLLAMA_HOST: that one often holds a WSL address
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.dirname(HERE)
FACTS = os.path.join(HERE, "facts"); FZIP = os.path.join(HERE, "facts.zip"); LOG = os.path.join(HERE, "make_talk.log")
LANGS = ["en", "es", "hi", "te", "ta"]
NAMES = {"es": "Spanish (Latin American, for school students)", "hi": "Hindi", "te": "Telugu", "ta": "Tamil"}
SITE = {"en": "stemarcade dot org slash teach", "es": "stemarcade punto org barra teach",
        "hi": "स्टेमआर्केड डॉट ऑर्ग स्लैश टीच", "te": "స్టెమ్‌ఆర్కేడ్ డాట్ ఆర్గ్ స్లాష్ టీచ్", "ta": "ஸ்டெம்ஆர்கேட் டாட் ஆர்க் ஸ்லாஷ் டீச்"}
BAD = re.compile(r"[=×÷²³√→±≈∑∫<>{}\[\]#*_`|^%°]")

RULES = """You write a spoken lesson that a school teacher reads aloud to the class while the STEM Arcade Teacher Board is on the screen. It will be turned into audio by text-to-speech.
Write plain text only: no headings, no bullets, no markdown, no emojis, no stage directions. 12 to 16 short paragraphs separated by ONE blank line. 600 to 750 words.
Order: 1) greeting and "Today we are going to explore <topic> on the STEM Arcade Teacher Board", then "open it at stemarcade dot org slash teach and choose <topic> in the <subject> tab". 2) a hook question, then the core idea in plain words with ONE worked example using the FIRST example and its readout numbers. 3) "Now let us play with the sliders and watch how the board changes": one short paragraph per slider, using the slider's name and what the fact sheet says happens at its min and max. If a slider changes nothing in the first example, say which example it belongs to. 4) name the other examples. 5) real-life and industry uses, 6) one project idea, 7) careers and the way of thinking it teaches — use ONLY the INDUSTRY & CAREERS facts. 8) close with "keep exploring on stemarcade dot org slash teach", the ending the fact sheet gives under HAS GAME, and "Well done, everyone."
Numbers: use ONLY numbers that appear in the fact sheet. Never invent statistics, companies or claims.
Speech: write symbols as words ("F equals m times a", "3 squared", "square root of", "divided by", "metres per second", "degrees", "percent"). Never use the characters = × ÷ ² √ → % ° or brackets. Short sentences, warm teacher tone, fictional names only, no currency symbols.
Safety: keep any safety advice from the fact sheet (teacher demo only, see a doctor, never look at the Sun, licensed electrician, and so on)."""

def ask(prompt, temp=0.6):
    body = json.dumps({"model": MODEL, "prompt": prompt, "stream": False,
                       "options": {"temperature": temp, "num_ctx": 16384, "num_predict": 3000}}).encode()
    req = urllib.request.Request(OLLAMA + "/api/generate", body, {"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=1800) as r:
        txt = json.loads(r.read())["response"]
    txt = re.sub(r"<think>.*?</think>", "", txt, flags=re.S)            # qwen3 thinking, if any
    txt = txt.replace("\r", "").strip().strip("`").strip()
    return re.sub(r"\n\s*\n+", "\n\n", txt)


WORDS = {  # symbols the model still writes -> spoken words (applied before checking)
 "en": {"=":" equals ","×":" times ","÷":" divided by ","²":" squared","³":" cubed","√":" the square root of ","→":" to ","≈":" about ","±":" plus or minus ","%":" percent","°":" degrees","<":" less than ",">":" more than "},
 "es": {"=":" es igual a ","×":" por ","÷":" dividido entre ","²":" al cuadrado","³":" al cubo","√":" la raíz cuadrada de ","→":" a ","≈":" aproximadamente ","±":" más o menos ","%":" por ciento","°":" grados","<":" menor que ",">":" mayor que "},
 "hi": {"=":" बराबर ","×":" गुणा ","÷":" भाग ","²":" का वर्ग","³":" का घन","√":" का वर्गमूल ","→":" से ","≈":" लगभग ","±":" धन या ऋण ","%":" प्रतिशत","°":" डिग्री","<":" से कम ",">":" से अधिक "},
 "te": {"=":" సమానం ","×":" గుణకారం ","÷":" భాగహారం ","²":" వర్గం","³":" ఘనం","√":" వర్గమూలం ","→":" కి ","≈":" సుమారు ","±":" ధన లేదా ఋణ ","%":" శాతం","°":" డిగ్రీలు","<":" కంటే తక్కువ ",">":" కంటే ఎక్కువ "},
 "ta": {"=":" சமம் ","×":" பெருக்கல் ","÷":" வகுத்தல் ","²":" வர்க்கம்","³":" கனம்","√":" வர்க்கமூலம் ","→":" க்கு ","≈":" சுமார் ","±":" கூட்டல் அல்லது கழித்தல் ","%":" சதவீதம்","°":" டிகிரி","<":" விடக் குறைவு ",">":" விட அதிகம் "}}

def clean(text, lang):
    text = re.sub(r"^\s*(#+|[-*•]|\d+[.)])\s+", "", text, flags=re.M)          # headings / bullets / numbered lists
    text = re.sub(r"[*_`#{}\[\]|^]", "", text)                                 # markdown leftovers
    for k, v in WORDS.get(lang, WORDS["en"]).items(): text = text.replace(k, v)
    text = re.sub(r"[ \t]+", " ", text); text = re.sub(r" +([,.;:!?।])", r"\1", text)
    return re.sub(r"\n\s*\n+", "\n\n", "\n".join(l.strip() for l in text.split("\n"))).strip()

def nums(s): return set(re.findall(r"\d[\d,]*(?:\.\d+)?", s))

def check(text, lang, facts, en=None):
    p = [x for x in text.split("\n\n") if x.strip()]
    errs = []
    if BAD.search(text): errs.append("symbol " + BAD.search(text).group(0))
    if lang in ("hi", "te", "ta"):                       # English words are not allowed; short acronyms/units (AC, DNA, km) are read fine by the voice
        w = [x for x in re.findall(r"[A-Za-z]+", text) if len(x) > 4 or (len(x) > 2 and not x.isupper() and x not in ("mol", "kPa", "MHz", "kHz", "GHz", "kWh", "mAh"))]
        if w: errs.append("English words: " + ", ".join(sorted(set(w))[:5]))
    if lang == "en":
        w = len(text.split())
        if w < 450 or w > 950: errs.append(f"{w} words")
        if len(p) < 10: errs.append(f"only {len(p)} paragraphs")
        fx = {n.replace(",", "") for n in nums(facts)}
        extra = [n for n in nums(text) if n.replace(",", "") not in fx and float(n.replace(",", "")) > 12]
        if extra: errs.append("numbers not in the fact sheet: " + ", ".join(sorted(extra)[:6]))
    elif en is not None:
        pe = [x for x in en.split("\n\n") if x.strip()]
        if abs(len(p) - len(pe)) > 1: errs.append(f"{len(p)} paragraphs, English has {len(pe)}")
    if lang in SITE and "stemarcade" in SITE[lang] and "stemarcade" not in text.lower() and lang in ("en", "es"): errs.append("site name missing")
    return errs

def write_en(tid, facts):
    ex = open(os.path.join(HERE, "example-en.txt"), encoding="utf-8").read()
    base = f"{RULES}\n\nHere is a finished lesson for another topic, to copy its tone, length and structure (not its content):\n<<<\n{ex}\n>>>\n\nFACT SHEET for today's topic:\n<<<\n{facts}\n>>>\n\nWrite the lesson for today's topic now. Output only the lesson text."
    fb = ""
    for k in range(3):
        t = clean(ask(base + fb, 0.6 if k == 0 else 0.4), "en")
        e = check(t, "en", facts)
        if not e: return t
        fb = "\n\nYour previous draft had these problems, fix them: " + "; ".join(e)
        log(f"  en try {k+1}: {e}")
    return t if len(t.split()) > 300 else None

def translate(tid, en, facts, lang):
    ex_en = open(os.path.join(HERE, "example-en.txt"), encoding="utf-8").read()
    ex_l = open(os.path.join(HERE, f"example-{lang}.txt"), encoding="utf-8").read()
    terms = ""
    m = re.search(r"BOARD TERMS PER LANGUAGE.*?: (\{.*\})", facts)
    if m:
        try: terms = json.dumps(json.loads(m.group(1)).get(lang, {}), ensure_ascii=False)
        except Exception: pass
    rule = (f"Translate this spoken school lesson into natural, warm, spoken {NAMES[lang]} that a teacher reads aloud. Keep every paragraph (same number, separated by one blank line) and every number. "
            f"Use these exact board words for the topic, sliders and examples: {terms}. Say the website as \"{SITE[lang]}\". "
            "Write symbols as spoken words, never = × ÷ ² √ → % ° or brackets. Output only the translation.")
    if lang in ("hi", "te", "ta"):
        rule += " Write every Latin letter, unit and symbol as a spoken word in the script of the language (for example a letter F becomes its spoken name in the script). Do not glue case endings onto numbers; reword the sentence instead."
    base = f"{rule}\n\nExample of an English lesson and its {NAMES[lang]} version, for style:\n<<<\n{ex_en[:2500]}\n>>>\n<<<\n{ex_l[:2500]}\n>>>\n\nNow translate this lesson:\n<<<\n{en}\n>>>"
    fb = ""
    for k in range(3):
        t = clean(ask(base + fb, 0.3), lang)
        e = check(t, lang, facts, en)
        if not e: return t
        fb = "\n\nYour previous translation had these problems, fix them: " + "; ".join(e)
        log(f"  {lang} try {k+1}: {e}")
    return t


# ---------- audio: each finished text -> <topic>-<lang>.mp3 with Microsoft Edge neural voices (edge-tts) ----------
VOICES = {"en": "en-IN-NeerjaNeural", "es": "es-MX-DaliaNeural", "hi": "hi-IN-SwaraNeural",
          "te": "te-IN-ShrutiNeural", "ta": "ta-IN-PallaviNeural", "kn": "kn-IN-SapnaNeural"}
RATE = "-8%"
def speak(tid, langs):
    try:
        import edge_tts, asyncio
    except ImportError:
        cmd = [sys.executable, "-m", "pip", "install", "--user", "edge-tts"]
        if subprocess.call(cmd) != 0: subprocess.call(cmd + ["--break-system-packages"])
        import site, importlib; importlib.reload(site)
        try: import edge_tts, asyncio
        except ImportError: log("  audio skipped: could not install edge-tts (pip install edge-tts)"); return
    async def go():
        for l in langs:
            txt, mp3 = os.path.join(OUT, f"{tid}-{l}.txt"), os.path.join(OUT, f"{tid}-{l}.mp3")
            if not os.path.exists(txt) or os.path.exists(mp3) or l not in VOICES: continue
            for k in range(3):
                try:
                    await edge_tts.Communicate(open(txt, encoding="utf-8").read(), VOICES[l], rate=RATE).save(mp3); break
                except Exception as e:
                    log(f"  audio {l} try {k+1}: {e}"); time.sleep(5)
                    if os.path.exists(mp3) and os.path.getsize(mp3) == 0: os.remove(mp3)
    asyncio.run(go())

def log(s):
    print(s, flush=True)
    with open(LOG, "a", encoding="utf-8") as f: f.write(time.strftime("%H:%M ") + s + "\n")

def ensure_model():
    try:
        with urllib.request.urlopen(OLLAMA + "/api/tags", timeout=10) as r:
            have = [m["name"] for m in json.loads(r.read())["models"]]
    except Exception:
        sys.exit("Ollama is not running. Start the Ollama app (or run 'ollama serve') and try again.")
    if not any(h == MODEL or h.startswith(MODEL + ":") for h in have):
        log(f"pulling {MODEL} (one time, several GB) ...")
        subprocess.call(["ollama", "pull", MODEL])
        with urllib.request.urlopen(OLLAMA + "/api/tags", timeout=10) as r:
            have = [m["name"] for m in json.loads(r.read())["models"]]
        if not any(h == MODEL or h.startswith(MODEL + ":") for h in have):
            sys.exit(f"\nModel {MODEL} is not available. Update Ollama (https://ollama.com/download) and run again,\n"
                     f"or use a model you already have, e.g.  TALK_MODEL={have[0] if have else 'llama3.1:8b'}\n"
                     f"Models installed now: {', '.join(have) or 'none'}")

def main():
    global AUDIO
    AUDIO = "--no-audio" not in sys.argv
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    langs = LANGS
    for a in sys.argv[1:]:
        if a.startswith("--langs"): langs = a.split("=", 1)[1].split(",") if "=" in a else sys.argv[sys.argv.index(a) + 1].split(",")
    ensure_model()
    if not os.path.isdir(FACTS) and os.path.exists(FZIP):
        zipfile.ZipFile(FZIP).extractall(HERE)                 # facts.zip -> facts\\
    ids = args or sorted(f[:-4] for f in os.listdir(FACTS) if f.endswith(".txt"))
    ids = [i for i in ids if i not in langs]
    for n, tid in enumerate(ids, 1):
        facts = open(os.path.join(FACTS, tid + ".txt"), encoding="utf-8").read()
        only_en = "ENGLISH ONLY: yes" in facts
        todo = [l for l in langs if not os.path.exists(os.path.join(OUT, f"{tid}-{l}.txt")) and (l == "en" or not only_en)]
        if not todo:
            if AUDIO: speak(tid, langs)
            continue
        t0 = time.time(); log(f"[{n}/{len(ids)}] {tid}: {','.join(todo)}")
        enp = os.path.join(OUT, f"{tid}-en.txt")
        en = open(enp, encoding="utf-8").read() if os.path.exists(enp) else write_en(tid, facts)
        if not en: log("  skipped: no good English draft"); continue
        if not os.path.exists(enp): open(enp, "w", encoding="utf-8").write(en + "\n")
        for l in todo:
            if l == "en": continue
            t = translate(tid, en, facts, l)
            open(os.path.join(OUT, f"{tid}-{l}.txt"), "w", encoding="utf-8").write(t + "\n")
        if AUDIO: speak(tid, langs)
        log(f"  done in {int(time.time()-t0)} s")

def speak_all():
    """mp3 for every text in the folder that has none yet (also the texts made earlier by Claude)."""
    seen = sorted({f.rsplit("-", 1)[0] for f in os.listdir(OUT) if re.match(r"^[a-z0-9]+-(en|es|hi|te|ta|kn)\.txt$", f)})
    for tid in seen: speak(tid, LANGS)

if __name__ == "__main__":
    main()
    if AUDIO and not [a for a in sys.argv[1:] if not a.startswith("--")]:
        log("making mp3 for all other texts in the folder ...")
        speak_all()
    log("all done")
