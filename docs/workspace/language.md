# Language

DegenView's interface is available in these languages:

- English
- Deutsch (German)
- Español (Spanish)
- हिन्दी (Hindi)
- Русский (Russian)
- 简体中文 (Simplified Chinese)
- 繁體中文 (Traditional Chinese)

By default the app follows your computer's language. If DegenView does not have it, the app shows English.

## How to switch language

1. Open **Settings** with ⌘, (Ctrl+, on Windows and Linux).
2. Choose **Appearance**.
3. Under **Language**, open the **Interface language** list and pick a language. Each one is listed by its own name. **Same as the system** goes back to following your computer.
4. DegenView asks **Restart to change the language?** Pick **Restart Now** to close and reopen the app, or **Later** to keep the choice for the next start.

The new language applies after the restart.

## Finding the setting in another language

If the app is in a language you cannot read, open Settings with the shortcut above and look for these names:

| App language | Settings page | Section | List |
|---|---|---|---|
| English | Appearance | Language | Interface language |
| Deutsch | Erscheinungsbild | Sprache | Oberflächensprache |
| Español | Apariencia | Idioma | Idioma de la interfaz |
| हिन्दी | दिखावट | भाषा | इंटरफ़ेस की भाषा |
| Русский | Вид | Язык | Язык интерфейса |
| 简体中文 | 外观 | 语言 | 界面语言 |
| 繁體中文 | 外觀 | 語言 | 介面語言 |

## Large numbers

Volumes, market caps and other large figures are shortened as the language counts them. In Simplified and Traditional Chinese that is in units of ten thousand and a hundred million, so 5,600,000 reads `560万` (`560萬`), 350,000,000 reads `3.5亿` (`3.5億`) and 1,736,000,000,000 reads `1.736万亿` (`1.736萬億`). Other languages use `K`, `M`, `B` and `T`: `5.6M`, `350M`, `1.736T`. An indicator's scale follows this too, but text a Pine script writes itself, such as with `str.tostring(x, format.volume)`, keeps `K`, `M` and `B`.

## What stays as it is

Symbols and tickers, market data from providers, Pine Script code and its errors, and names you gave to things such as layouts and watchlists are not translated.

## Good to know

- Regional variants use the closest language: a computer set to Mexican Spanish gets Spanish, and one set to Austrian German gets German.
- Chinese needs a Chinese font on your system. macOS and Windows have one. On Linux, if you see empty boxes instead of characters, install one such as Noto Sans CJK.
- Hindi comes with its own font, so it needs nothing installed.
- The language is saved on this computer only.
