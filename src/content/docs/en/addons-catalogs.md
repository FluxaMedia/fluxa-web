---
title: "Add your sources"
description: "Connect add-ons or your own media server so Home has something to show."
section: start
icon: "blocks"
order: 4
---

Fluxa shows and plays what your sources give it. You can use add-ons, your own media server, or both.

## What add-ons do

An add-on is an online service with a link that ends in `/manifest.json`. One add-on can do one or more of these jobs:

| Job | What you notice in Fluxa |
| --- | --- |
| **Catalog** | Rows on Home and results in Search |
| **Details** | Descriptions, artwork and episode lists |
| **Streams** | Something to play when you press Play |
| **Subtitles** | Extra subtitles in the player |

To browse **and** play, you need the catalog and stream jobs covered, by one add-on or by several. Fluxa uses the same add-on format as Stremio, so add-ons made for that format work here.

:::info
Fluxa doesn't include, suggest or review add-ons. Get links only from people or services you trust, and only for content you are allowed to watch.
:::

## Installing an add-on

::preview[Settings → Content → Add-ons. Paste the link and press Install add-on.]{screen="settings" still="settings-addons"}

1. Copy the add-on's link. It looks like this:

```text
https://example.com/manifest.json
```

2. In Fluxa, open **Settings → Content → Add-ons**.
3. Paste the link into **Add-on manifest URL**.
4. Press **Install add-on**.
5. Go back to **Home**. If the add-on has catalogs, new rows appear.

:::tip
**Setting up a TV?** Typing a long link with a remote is slow. If you use a Nuvio account, add the link on your phone or computer and sign in with the same account on the TV.
:::

## Managing add-ons

Each installed add-on has its own controls in the same place:

- **Switch it off** to stop using it without removing it.
- **Move it up or down** to change its order, once you have more than one.
- **Configure** opens the add-on's own settings page, if it has one.
- **Refresh** loads its latest details.
- **Rename** changes the name you see.
- **Delete** removes it.

**Share my watch activity with this addon** tells the add-on what you watch. Leave it off unless the add-on needs it and you trust it.

## Connecting your own media server

If you run Jellyfin, Emby or Plex, open **Settings → Content → Servers**.

**Jellyfin or Emby**

1. Enter the server address, for example `192.168.1.10:8096`.
2. Enter your username and password for that server.
3. Press **Connect**.

**Plex**

1. Press **Sign in**.
2. Enter the code Fluxa shows you on the Plex page.

## Plugins

Plugins are different from add-ons: they are third-party code that runs **inside** Fluxa. You add a repository link under **Settings → Content → Plugins**.

:::warning
Only add plugins from people you trust. Fluxa limits what a plugin can do, but it can't remove all of the risk. Most people don't need plugins.
:::

## Next step

[Find and play something](/docs/watching).
