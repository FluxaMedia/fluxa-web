---
title: "Make a skin"
description: "From changing one colour to rebuilding a piece of the interface."
section: advanced
icon: "brush"
order: 3
---

Use the first option that does what you need.

| You want to change | Use | You write |
| --- | --- | --- |
| Colours, corners, sizes | The [theme maker](https://fluxamedia.pages.dev/tools/theme) or the theme editor in the app | Nothing |
| How one kind of thing looks | Named parts | A few lines of CSS |
| How one thing is built | Piece layouts | CSS with a little markup |

## Your first skin

1. Open **Settings → Appearance → Theme** and find **Custom CSS**.
2. Paste this:

```css
:root {
  --accent: #4FD1C5;
  --card-radius: 20px;
}

shelf-title { font-weight: 700; }
```

3. Look at the app. It updates as you type.
4. Don't like it? Press **Reset CSS**.

`:root` holds values the whole app uses. `shelf-title` is a **named part**: the title above each row.

## Find the name of a part

Press **Start inspecting** under **Inspector** on the same page and point at anything in the app. It shows the part's name, the values you can change and the rule behind each style. On a TV, move the focus instead. Press `Escape` or Back to finish.

## Turn it into a skin file

Add one line at the top and save it as a `.css` file:

```css
@skin { id: soft; name: "Soft"; }

:root { --accent: #4FD1C5; }
```

Install it from **Skins** by giving its path. To share it, put it in a GitHub repository and send people the link.

## Work on a skin folder

On a computer, start Fluxa with your folder and it reloads each time you save:

```bash
FLUXA_SKIN=/path/to/my-skin fluxa
```

## Full reference

The [skin guide](https://github.com/FluxaMedia/fluxa/blob/master/shared/skins/README.md) covers every variable, part, layout, screen and script. The [examples](https://github.com/FluxaMedia/fluxa/tree/master/shared/skins/examples) are ready to copy.
