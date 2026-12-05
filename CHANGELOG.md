# Zeko Translator — changelog (web)

## 2.30.0 — Paste from clipboard
One tap fills the input from the clipboard instead of long-press/paste.

## 2.31.0 — Engine picker
Choose Auto (fastest, races Google + MyMemory), Google only, or MyMemory only.

## 2.32.0 — Digit style
Arabic-Indic (٠١٢) or Western (012) digits in the output, or leave as translated.

## 2.33.0 — Arabic diacritics control
Strip tashkeel from Arabic output when you want clean, readable text.

## 2.34.0 — Copy both
Copies source and translation together with a divider, ready to paste in a chat.

## 2.35.0 — Save translation as .txt
Downloads the pair (source + translation) as a text file.

## 2.36.0 — Share text
Uses the phone's native share sheet, falls back to copying.

## 2.37.0 — Untranslated-word check
If Latin words survive in Arabic output, it retries with the second engine and
tells you which words were left behind.

## 2.38.0 — Number guard
Checks that every number in the source appears in the translation; retries with
the other engine when one is missing.

## 2.39.0 — Mixed-direction fix
`unicode-bidi: plaintext` on the output so Arabic/Latin mixed lines render in the
right order.

## 2.40.0 — Keep foreign names untranslated (optional)
Setting to leave multi-word Latin names as-is inside Arabic output. Off by default.

## 2.41.0 — Glossary consistency check
After translating, it checks that every glossary term you enabled actually appears
in the output, and names the ones that are missing.

## 2.42.0 — Dialect badge
Detects Egyptian Arabic markers and shows "العربية · مصري" next to the detected
language so you know how the text was treated.

## 2.43.0 — Per-sentence engine fallback
If every engine fails for one sentence of a long text, that sentence is retried
on MyMemory instead of failing the whole document.

## 2.44.0 — Connection warmup
The first translation opens the connection early, so the first result is faster.

## 2.45.0 — Conversation survives reloads
Your conversation is saved on the device and restored when you come back.

## 2.46.0 — Per-turn copy
Each conversation bubble has a copy button next to the replay button.

## 2.47.0 — Fastest engine readout
The stats panel reports which engine is fastest on your connection.

## 2.48.0 — Echo guard
Microphone results are ignored while the phone is speaking, so the app never
re-translates its own voice in hands-free mode.

## 2.49.0 — Offline queue
A translation attempted with no network is kept and runs automatically when the
connection returns.
