---
title: "Prompt Builders"
description: "Offer ready-made words for a render's prompt or for the assistant's directions, such as a visual style or a directing style."
editUrl: https://github.com/filmopen-ai/filmopen-docs/edit/dev/src/content/docs/docs/guides/plugin-types/prompt-builders.md
sidebar:
  order: 1
---

A prompt builder declares a catalogue of entries that FilmOpen shows, each with its own words. A visual style's words are added after your own prompt; a directing style's are handed to the assistant when it times and stages your scenes, and to the prompt writers. A prompt builder renders nothing and needs no key. The Style Guides show every entry with its picture: the [visual styles](../../style-guides/visual-styles/) and the [directing styles](../../style-guides/directing-styles/).

## Subtypes

- Visual style catalogue to render prompt — implemented
- Directing style catalogue to the assistant's timing and the prompt writers — implemented

## Plugins

- [fo-directing-styles](../../fo-directing-styles/)
- [fo-visual-styles](../../fo-visual-styles/)

[All types of plugins](../)
