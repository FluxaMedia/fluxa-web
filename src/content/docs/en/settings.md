---
title: "Settings, page by page"
description: "Where each setting is and what the useful ones do."
section: advanced
icon: "sliders-horizontal"
order: 1
---

::preview[Settings. The box at the top searches every setting.]{screen="settings"}

Changes apply at once and there is no save button. Settings that don't fit your device are hidden, so you may not see everything listed here. The defaults suit most people.

## General

Language, [notifications](#notifications), Discord status, recent searches, and **Remember last profile**.

### Notifications

Off by default. Turn on **Notifications** to get a normal system notification from your device:

| Device | You are told about |
| --- | --- |
| Windows, macOS, Linux | Downloads that finish or fail |
| Android phone or tablet | The same, plus new episodes of shows in your calendar |

iPhones and TVs don't have this setting. Versions up to 0.4.2 show it but don't send these notifications.

## Account

| Page | What's there |
| --- | --- |
| Services | Connect trackers, choose the library and Continue Watching sources |
| TMDB | Fill title pages from The Movie Database: artwork, cast, episodes, trailers. Needs your own API key. You can switch each part off and pick a language |
| MDBList | Your key and which list to show |
| Watch Party | Join or start a room |

## Appearance

| Page | What's there |
| --- | --- |
| Theme | Themes, menu layout, app icon, [skins](/docs/skins) and Custom CSS |
| Home | The large banner at the top, which catalogs feed it, trailers and whether YouTube ones play in the app |
| Continue Watching | Layout of the row, upcoming episodes, This Week |
| Ambient Mode | Artwork shown after a few minutes without use |
| Details | Title page layout, hiding spoilers |
| Posters | Size, shape, titles, ratings and badges on posters |

## Playback

| Page | What's there |
| --- | --- |
| Playback basics | Player, speed, next episode, seek interval, when a title counts as watched |
| Sources | How a source is chosen and reused, retrying after an error, P2P on or off |
| Video and audio | Dolby Vision, anime upscaling, audio processing, buffer sizes |
| Audio & Subtitles | Languages and subtitle style |
| Skip segments | Skipping intros and recaps |
| Player | Which buttons and gestures the player has |
| Seek previews | Pictures shown while you move along the timeline |

### Playback defaults

| Setting | Default |
| --- | --- |
| Stream selection | Manual |
| Auto-play next episode | On, after 7 seconds |
| Mark watched at | 80% |
| Seek interval | 10 seconds |
| Auto-retry next source | Off |
| Reuse last stream | On, for 24 hours |
| Auto-skip | Off |
| Buffer cache | 100 MB |
| Forward buffer | 60 seconds |

## Content

| Page | What's there |
| --- | --- |
| Add-ons | [Install and manage add-ons](/docs/addons-catalogs#installing-an-add-on) |
| Plugins | Plugin repositories |
| Servers | Jellyfin, Emby and Plex |
| Usenet | News servers from your own subscription |
| Collections | [Your own rows](/docs/library-collections#collections) |
| Stream badges | Labels shown on sources, such as quality |

## Downloads

Defaults for downloads and peer-to-peer storage.

## Streamkit

Off by default. Streamkit gathers the results of the stream add-ons you give it, then filters, sorts and formats them as one list. Useful if you use several add-ons and see many near-identical sources: you can remove duplicates, set a minimum resolution and limit the list.

## Metadatakit

Off by default. Metadatakit builds title details and extra catalogs inside Fluxa. You choose the provider for movies, series and anime, the language of the details, and an age limit.

## Shortcuts

Only on computers. See [Keyboard shortcuts](/docs/keyboard-shortcuts).

## About

Version, updates, crash reports, **Report a problem**, and licences.
