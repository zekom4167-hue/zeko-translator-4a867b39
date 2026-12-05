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
