---
title: "Visual Style Builder"
description: "Choose a ready-made visual style for your renders from 50 styles in five categories."
editUrl: https://github.com/filmopen-ai/filmopen-docs/edit/dev/src/content/docs/docs/guides/fo-visual-styles/index.md
sidebar:
  label: fo-visual-styles
  order: 1
---

Plugin types: [Prompt Builders](../plugin-types/prompt-builders/).

**fo-visual-styles v1** (Visual Style Builder) offers 50 filming and visual styles in five categories. It needs FilmOpen API 1, revision 1. It was called **fo-styles** before.

- **Modern Cinema**, 12 styles
- **Classic Cinema**, 10 styles
- **Cell Phone**, 10 styles
- **Animated**, 10 styles
- **Experimental Cinema**, 8 styles

Each style has a title, a description, the words it adds to a prompt and a picture of the same scene in that style. The [Visual Styles](../style-guides/visual-styles/) show every style with its picture and words.

## Choose a style

[Install and allow](../plugin-packages/#install-and-allow) **fo-visual-styles** in **Settings → Plugins**. It needs no key and no setup. Open the **Visual styles** pull-down on the project's **General** card, or at the foot of a folder's or a scene's **General** card; it reads **Select a visual style** while none is chosen. A folder or a scene without a style of its own shows the one it inherits, with **Default, from …** under it. **Use the default**, beside a style of its own, drops it, so it inherits again. A tile's **Show full size** icon opens its full view, where **Use this** chooses the style and **Copy** copies its prompt.

The words, the titles and the small pictures come with the package. The full-size pictures are online, so showing one needs a connection; the plug-in itself fetches nothing and renders nothing.
