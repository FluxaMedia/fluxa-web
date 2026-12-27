---
title: "Profiles, sync and trackers"
description: "Share progress between devices and connect Trakt, Simkl, AniList or MDBList."
section: use
icon: "refresh-cw"
order: 4
---

Everything on this page is optional.

## Which one do I need?

| I want to… | Use |
| --- | --- |
| Keep my family's lists apart | [Profiles](#profiles) |
| Have the same profiles and progress on all my devices | [Nuvio](#nuvio-sync-between-devices) |
| Keep a history of what I watched on a tracking site | [A tracker](#trackers) |

You can combine them.

## Profiles

Each profile has its own library, progress and settings. Choose **Manage Profiles** on the **Who's watching?** screen to edit or delete one. To get to that screen, open **Settings → Account → Switch profiles**.

- **PIN:** four digits that lock a profile.
- **Sharing add-ons:** a profile can use the add-ons and plugins of the primary profile, so you set them up only once.

With a Nuvio account you can have up to 6 profiles.

:::warning
Deleting a profile also deletes its history, progress and settings. You can't undo this.
:::

## Nuvio: sync between devices

Sign in with the **same Nuvio account** on every device. Your profiles, add-ons, library and progress follow you.

Skipped this at first launch? Open **Settings → Account → Sign in with Nuvio**.

## Trackers

A tracker is a website that keeps a record of what you watch. Fluxa works with:

| Service | Good for |
| --- | --- |
| **Trakt** | Movies and shows |
| **Simkl** | Movies, shows and anime |
| **AniList** | Anime |
| **MDBList** | Lists and ratings |

### Connecting a tracker

::preview[Settings → Account → Services.]{screen="settings" still="settings-services"}

1. Open **Settings → Account → Services**.
2. Press **Connect** next to the service.
3. A browser page opens, or Fluxa shows a code and an address. In that case, open the address on your phone and type the code.
4. Approve Fluxa, then return to the app.

### Choose what Fluxa shows

Two settings decide where your lists come from:

- **Library source**: which service fills the Library screen.
- **Continue Watching source**: which service fills Continue Watching.

Until you connect a service, both use what is saved on your device. Fluxa shows the chosen service as it is and doesn't mix several together, so if something is missing, check that the right source is selected.

:::note
MyAnimeList can't be connected as an account. Its ratings and charts can still appear in the app.
:::

## Move your history to another service

The [watch data mover](https://fluxamedia.pages.dev/tools/transfer) on this site copies your history between Trakt, Simkl, Nuvio and MDBList.
