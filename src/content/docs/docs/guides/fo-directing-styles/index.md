---
title: "Directing Style Builder"
description: "Choose the pace your film is timed and staged in from five directing styles."
editUrl: https://github.com/filmopen-ai/filmopen-docs/edit/dev/src/content/docs/docs/guides/fo-directing-styles/index.md
sidebar:
  label: fo-directing-styles
  order: 1
---

Plugin types: [Prompt Builders](../plugin-types/prompt-builders/).

**fo-directing-styles v1** (Directing Style Builder) offers five directing styles for the pace of a film: how fast its people talk, how long the pauses between lines run, how a scene opens and ends, how often the view changes and how much a director adds where the script leaves the screen still. It needs FilmOpen API 1, revision 1.

- **Epic World Adventure**: a grand adventure that gives its world room to breathe, cut briskly all the same.
- **Glossy Romantic Comedy**: quick banter that lands on the cut, lavish parties and feasts given their own time.
- **High-Octane Action**: relentless energy, fast and overlapping talk, cutting in bursts, a camera that never rests.
- **Quiet Cultural Indie**: long takes and long pauses; the film trusts silence, places and everyday life.
- **As Written**: timed as the screenplay writes it, with nothing invented.

Each style has a title, a description, its words and a picture of the kind of film it is for. The [Directing Styles](../style-guides/directing-styles/) show every style with its picture and words.

## Choose a style

[Install and allow](../plugin-packages/#install-and-allow) **fo-directing-styles** in **Settings → Plugins**. It needs no key and no setup. Open the **Directing styles** pull-down on the project's **General** card; it reads **Select a directing style** while none is chosen. The project file stores the style you choose.

A folder's and a scene's **General** card end on the same pull-down. Until you choose one there, it shows the style it inherits — the nearest folder's above it, else the project's — with **Default, from …** under it. A style chosen on a folder, such as Act 1, is the default of every folder and scene inside it, and a scene can have its own: a flashback timed apart from the rest. **Use the default**, beside a style of its own, gives it back to what is above it.

## What it changes

The chosen style's words go to the assistant and to the [prompt writers](../plugin-types/prompt-writers/). **v2 Add Voice Directions and Timing** times and stages every scene in the style that applies to it, with whatever you type in its box after the style's words; where the two differ, yours win. A prompt writer is handed the same words beside what you ask of it. A render does not add them.

The words come with the package; the plug-in itself fetches nothing and renders nothing.
