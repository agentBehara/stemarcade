LOCAL TEACHER'S TALK GENERATOR (no Claude usage limits)
=======================================================

What it does
  For every Teacher Board topic that has no talk text yet, it writes <topic>-en.txt with your local
  Ollama model, then translates it into es, hi, te and ta, and saves the files in teacher-talk-audio\
  (the folder above), next to the texts already made. Then make_audio.bat turns them into mp3s.

  facts.zip holds one fact sheet per topic (353 topics), made from the board's own code: sliders,
  examples, the board's computed numbers, what each slider changes, industry/career facts, whether it
  has a game, and the board's own words in each language. The model only writes the sentences.

One-time setup
  1. Install Ollama from https://ollama.com and start it.
  2. Install Python 3 (python.org, tick "Add python.exe to PATH") if you don't have it.
  The first run pulls the model gemma3:12b (about 8 GB; fits the RTX 5070).

Run  (one file does everything: texts + mp3s)
  make_talk_test.bat   2 topics (simplecircuit, ohm) in all 5 languages - compare with earlier texts first.
  make_talk.bat        all remaining topics, then an mp3 for every text in teacher-talk-audio (old and new). Close the window to stop; run again to continue.
                       Existing files are never overwritten - delete one to redo it.
  Other model:         set TALK_MODEL=qwen3:14b   then run make_talk.bat
  Some topics only:    make_talk.bat newton ohm
  Only some languages: make_talk.bat --langs=en,es

Checks done automatically (a draft that fails is rewritten, up to 3 tries)
  - no symbols (= x / squared root arrow % degree brackets), so text-to-speech reads it well
  - Hindi/Telugu/Tamil: no Latin letters
  - English: 450-950 words, 10+ paragraphs, every number > 12 must appear in the fact sheet
  - translations keep the same number of paragraphs
  Progress and failed checks are written to make_talk.log.

Please spot-check a few topics per grade, especially Hindi/Telugu/Tamil, before deploying audio.
