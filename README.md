# DogStack

English | [繁體中文](README.zh-TW.md)

Shared design, UI components and language pack tooling for a family of self-hosted engineering tools: Whippet, Airedale, Husky, Corgi, Bloodhound, Charlotte and Pointer.

## Why

The seven products are built with React, Vue and plain JavaScript, live in separate repositories and are released independently. Without a common base, the same board, settings page or sign-in screen drifts apart in each of them, and every new language means solving the same problems seven times.

## How it works

DogStack keeps one source for what must be the same and leaves the rest to each product.

- **Components without a framework.** One CSS file and a [fixed markup structure](docs/en/DESIGN.md#components-and-markup). Each product sets its own brand color.
- **Light and dark themes, and language choice.** One small script applies both before the first paint.
- **Language packs.** Plain JSON files, a runtime of about 100 lines and a checker for CI. [Adding a language](docs/en/ARCHITECTURE.md#adding-a-language) needs no code changes.
- **Copies, not a package.** A script copies the shared files into each repository, so products build without network access to this one.

## Quick start

Requires Node.js 22 or later. There is nothing to install.

```sh
open ui/index.html                    # browse the components, themes and brand colors
node ui/sync.mjs                      # copy shared files to sibling project folders
node ui/sync.mjs --check husky        # verify that a project's copies are current
node --test i18n/dogstack-i18n.test.mjs
```

`--root` sets the folder that holds the projects, and `--branch` names a worktree folder inside each one.

## Documentation

| Document | Contents |
|---|---|
| [Design](docs/en/DESIGN.md) | Layout, components, themes, sign-in page and wording |
| [Architecture](docs/en/ARCHITECTURE.md) | Language packs, server codes and documentation languages |
| [projects.json](projects.json) | Projects, brand colors and where their copies live |
| [AGENTS.md](AGENTS.md) | How to change shared files (Traditional Chinese) |

## Contributing

Change shared files here, never in a product's copy. Read [AGENTS.md](AGENTS.md) first, then open an issue or pull request with 1440px and 390px screenshots for visual changes.

## License and credits

Copyright 2026 yu-zhi.chen. Licensed under the [Apache License 2.0](LICENSE). Keep the [NOTICE](NOTICE) when you redistribute it.

The interface and writing principles draw on [Unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky, CC BY 4.0.
