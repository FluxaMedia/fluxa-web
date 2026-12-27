---
title: "Build and contribute"
description: "Run Fluxa from source, and help with the code, translations or this wiki."
section: advanced
icon: "code-xml"
order: 4
---

You don't need this page to use Fluxa.

## Build the desktop app

You need Git, Bash and a current [Rust](https://rustup.rs) toolchain.

```bash
git clone https://github.com/FluxaMedia/fluxa.git
```

```bash
cd fluxa
```

```bash
./native/fluxa-mpv/fetch-libmpv.sh
```

```bash
cargo run --release --manifest-path native/Cargo.toml -p fluxa-desktop
```

The first build takes a while. Other platforms need their own SDKs; see [CONTRIBUTING.md](https://github.com/FluxaMedia/fluxa/blob/master/CONTRIBUTING.md).

## How the code is organised

| Folder | What it holds |
| --- | --- |
| `core/` | Shared logic and rules, in Rust |
| `native/` | The interface, player and desktop, web and TV apps, in Rust |
| `apps/android` | Android and Android TV |
| `apps/apple` | iOS and tvOS |
| `shared/skins/default` | The default look and all translations |

## Help translate the app

Translations are JSON files in `shared/skins/default/languages`. Edit the file for your language and open a pull request.

## Improve this wiki

Every page has an **Edit this page** link at the bottom. The format is explained in the [wiki's contributing guide](https://github.com/FluxaMedia/fluxa-web/blob/master/CONTRIBUTING.md).

## Report a bug

Open an [issue on GitHub](https://github.com/FluxaMedia/fluxa/issues) with your device, your Fluxa version and the steps that cause it.
