# DogStack shared architecture

English | [繁體中文](../../ARCHITECTURE.md)

These rules apply to every product. For screens and wording see [DESIGN.md](DESIGN.md). Each product documents its own service architecture. The Chinese version is authoritative.

## Internationalization

Interface text lives in language packs. A new language adds data and changes no code.

```
locales/
  manifest.json        supported, default and source languages
  zh-TW/shell.json     one file per feature
  zh-TW/case.json
  en/shell.json        same files and keys as the source language
  en/case.json
  en/server.json       translations of server codes, not needed for the source language
```

```json
{ "source": "zh-TW", "default": "zh-TW",
  "locales": [{ "tag": "zh-TW", "name": "繁體中文" }, { "tag": "en", "name": "English" }] }
```

### Pack format

- Packs hold JSON data only, never code. The file name is the namespace, and screens read `file.key`, such as `shell.signIn`.
- Language tags follow BCP 47.
- `{name}` inserts a value as is. `{name, number}` adds digit grouping for the language. Use the first form for years and identifiers.
- When a count changes the sentence, the value is an object keyed by the language's plural categories and selected by `count`: `{ "one": "{count} case", "other": "{count, number} cases" }`. Chinese needs one form, so it stays a string.
- For two counts in a sentence, translate one part as a phrase and pass it in as a parameter.
- For links or bold text inside a sentence, the product puts them back through named parameters. Packs contain no HTML.

### Runtime

The shared runtime is [dogstack-i18n.js](../../i18n/dogstack-i18n.js) and has no framework dependency. A product adds only a thin adapter, such as a React subscription or a Vue `ref`.

- `theme.js` stores the choice and sets `<html lang>`. Supported languages are listed in `<script src="theme.js" data-locales="zh-TW en">`, with the default first. Products keep no second copy.
- Only the current language is downloaded. Show the page after `await i18n.start()`, so no other language or raw key flashes by. The default language may be bundled.
- Switch with `i18n.set(tag)`. Text changes once the pack has loaded. On failure the current language stays, and the interface says so and allows a retry.
- Read text when it is shown. Do not keep it in constants or state, or it will not follow a switch.
- Logic and values sent to the server use codes, never translated text.

### Server codes

The server does not translate. It adds a code and parameters next to its original text.

- Keep existing fields, status codes and codes, and only add fields. Errors gain `code` and `params`. A generated sentence `xxx` gains `xxxCode` and `xxxParams`. When an existing code is too broad, keep it and add `reason`. Naming style follows the API at hand.
- Codes are snake_case, one per cause, and are never renamed after release. A code and its original text are defined in one place.
- Parameters hold only what the original text already reveals. Codes must not make account status easier to guess from sign-in or permission errors.
- Stored sentences are stored with their code and parameters. Older records without a code show the original text.
- Screens call `i18n.server(code, params, original)`. The source language shows the server's text. Other languages look up `server.json` and fall back to the original.
- The language of outgoing messages and exported files is set by the product's specification, not by the operator's interface.

### Checks

[dogstack-i18n-check.mjs](../../i18n/dogstack-i18n-check.mjs) compares files, keys, parameters, plural categories, `data-locales` and the list of server codes. Every product runs it in its build or CI, and any gap fails. If a container image copies only some folders, make sure the packs are included, and keep checks that need other folders outside the image. Build the image once after such a change.

```sh
node dogstack-i18n-check.mjs <locales folder> --html <page that loads theme.js> --codes <server codes JSON>
```

### Adding a language

1. Copy `locales/en` to a folder named after the new tag and translate it. Keep keys and parameters.
2. Add the language to `manifest.json` and to the pages that load `theme.js`.
3. Run the checks, then look at every page at 1440px and 390px for clipped text.
4. If the fonts do not cover the script, add one in the product's styles. Right-to-left languages need separate layout work and are not supported yet.

Product websites use packs in the same format and pass their current language to the embedded demo with `?lang=`. Links to documents are in the packs too, so each language opens its own version.

## Documentation languages

- Every `README.md` is in English with a `README.zh-TW.md` beside it. They link to each other at the top and say the same things.
- Important documents for users, deployers, integrators and contributors have an English version in `docs/en/`, with paths and names that match the Chinese ones. Other languages use `docs/<tag>/`.
- Put language links at the top. A change to one version updates the other in the same commit.
- CI checks relative links, anchors, that both versions exist and that their headings match. People still have to check the translation itself.
- `AGENTS.md`, ADRs, tracking, handoffs and history are not translated.

A README lets a newcomer decide quickly whether the project fits. Details belong in the linked documents. In order, it contains:

1. Hero image, name, one-sentence description, language links and only badges that really exist
2. Why: the problem and who has it
3. How it works: the approach and main features, with at most one simple diagram
4. Quick start: the shortest steps that run, and what to expect
5. Documentation index
6. Project status, contributing and license

The root folder holds a `LICENSE` that the README agrees with. New projects use the Apache License 2.0 with a `NOTICE`. Existing projects keep the license in their own `LICENSE`. Leave out unfinished features, claims nobody can check and badges that do not exist.
