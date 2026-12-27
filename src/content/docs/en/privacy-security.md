---
title: "Privacy and your data"
description: "What stays on your device, what is sent where, and how to turn it off."
section: help
icon: "shield-check"
order: 4
---

## What stays on your device

Your profiles, settings, add-on links, library, progress and downloads are saved on the device you use. Without a Nuvio account, they stay there.

## What is sent, and to whom

| Who | What they receive | When |
| --- | --- | --- |
| Your add-ons | The title you open, so they can answer | When you browse or play |
| Nuvio | Profiles, add-ons, library and progress | Only if you sign in |
| Trakt, Simkl, AniList, MDBList | What you watch | Only if you connect them |
| Discord | What you are watching, on your Discord profile | On computers, if Discord is running |
| The Fluxa developers | Crash and error reports | When something goes wrong |
| GitHub | A request for the newest version | When Fluxa checks for updates |

## Turn things off

- **Crash reports:** **Settings → About → Crash reports**
- **Discord status:** **Settings → General → Enable Discord Rich Presence**
- **Update checks:** **Settings → About → Update checks**
- **Trackers:** disconnect them under **Settings → Account → Services**

:::note
**About peer-to-peer (P2P) sources:** some add-ons offer sources that arrive from other people instead of a server. While you play or download one, those people can see your IP address. If you don't want that, turn off **Settings → Playback → Sources → P2P streaming**. Fluxa then won't play or download those sources.
:::

## Stay safe

- Install add-ons, plugins and skins only from people you trust.
- Some add-on links contain a personal key. **Treat them like a password** and don't post them in public or in screenshots.
- If a key leaks, make a new one on that service's website.
- Set a PIN on profiles you want to keep private.

## Where your data is stored

| System | Folder |
| --- | --- |
| Windows | `%APPDATA%\com.fluxa.desktop\fluxa` |
| macOS | `~/Library/Application Support/com.fluxa.desktop/fluxa` |
| Linux | `~/.local/share/com.fluxa.desktop/fluxa` |

To make a backup, close Fluxa and copy the folder. Deleting it resets the app. On phones and TVs, clear the app's data or uninstall it.
