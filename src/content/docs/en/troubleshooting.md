---
title: "Fix a problem"
description: "Find what you see, then try the steps in order."
section: help
icon: "wrench"
order: 2
---

Try these two things first. They fix a lot:

1. Close Fluxa completely and open it again.
2. [Check for an update](/docs/updates-releases#check-right-now).

## Home is empty

You need at least one source with a catalog.

1. Open **Settings → Content → Add-ons** and check that an add-on is installed and switched on.
2. Look at how many catalogs it has. An add-on without catalogs can't fill Home.
3. Press **Refresh** on the add-on.

Nothing installed yet? See [Add your sources](/docs/addons-catalogs).

## An add-on won't install

- The link must end in `/manifest.json`.
- Open the link in a browser. If you don't see a page of text, the add-on is offline or the link is wrong.
- If the add-on has a setup page, finish it there first and copy the new link.

## No sources when I press Play

- **"No stream addons found"** means none of your add-ons provide anything to play. Catalogs alone aren't enough.
- **An empty list** means your add-ons have nothing for this title. Try another title to compare.
- **Press Retry** if an add-on failed to load.

## The video won't start

1. Choose another source.
2. Try a 1080p source instead of 4K.
3. Try another title. If only one fails, the source is the problem.
4. Try an [external player](/docs/playback#use-a-different-player).

If Fluxa says P2P streaming is turned off, that source needs it. Pick another one, or turn on **Settings → Playback → Sources → P2P streaming** after reading [what it shares](/docs/privacy-security#turn-things-off).

## The video keeps stopping to load

1. Choose a smaller file or a lower resolution.
2. Move closer to your router or use a cable.
3. Pause for a minute so the video can load ahead.
4. Raise **Forward buffer** and **Buffer cache** in **Settings → Playback → Video and audio**. This uses more memory.

## There is no sound

1. Open the audio menu in the player and choose another track.
2. Check the volume in Fluxa and on the device.
3. On a TV or sound system, set **Settings → Playback → Video and audio → Audio processing** to another option.

## Subtitles are missing or out of time

- **Missing:** open the subtitles menu and pick one. If the list is empty, the video has none and you need a subtitle add-on.
- **Out of time:** see [Subtitles too early or too late](/docs/playback#subtitles-too-early-or-too-late).

## My progress doesn't appear on another device

1. Check that both devices use the **same Nuvio account** and the same profile.
2. Check **Continue Watching source** in **Settings → Account → Services**. It should be the same on both.
3. Close and reopen Fluxa on the second device.

## A tracker doesn't update

Open **Settings → Account → Services**, disconnect the service and connect it again. A title is sent as watched only after you pass the **Mark watched at** point, normally 80%.

## I forgot a profile PIN

If you use a Nuvio account, the device must be online once to unlock the profile. After several wrong tries, wait until the timer ends.

## The app looks wrong after I changed the theme

Switch the skin off in **Settings → Appearance → Theme**, and press **Reset CSS** if you used Custom CSS.

## Still stuck?

1. Open **Settings → About → Report a problem**, describe what happened and send it. The app log goes with it.
2. Or ask on [Discord](https://discord.gg/wan9FeDEfe) or [GitHub](https://github.com/FluxaMedia/fluxa/issues).

Say which device you use, your Fluxa version, and what you did just before the problem. Remove private links and passwords from screenshots.
