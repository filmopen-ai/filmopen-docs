---
title: MiniMax H3 on this computer
description: "FilmOpen's own local MiniMax H3 engines, video and image, run on your computer's Vulkan graphics card. No key and no charge per use."
slug: docs/platforms/h3ncnn
sidebar:
  label: MiniMax H3 (local)
  order: 11.5
lastUpdated: 2026-12-06
---

- [What it is and what FilmOpen uses it for](#what-it-is-and-what-filmopen-uses-it-for)
- [Pricing](#pricing)
- [FilmOpen credit](#filmopen-credit)
- [The plugin](#the-plugin)
- [If something goes wrong](#if-something-goes-wrong)

Implemented in plugin [`fo-h3ncnn`](#the-plugin).

## What it is and what FilmOpen uses it for

MiniMax H3 on this computer is FilmOpen's own local render engine: the MiniMax H3 video and image models, run directly by the plug-in on your own graphics card, with no server, account or key. FilmOpen starts two programs from the plug-in's installed package, the video engine `h3-ncnn-vulkan` and the image engine `h3image-ncnn-vulkan`, both published by nihui for Vulkan GPUs on Windows and Linux.

| Model | What it does in FilmOpen |
|---|---|
| MiniMax H3 Image (ncnn Vulkan), text to image | Renders a picture from words: a character, a location, a cover |
| MiniMax H3 Image (ncnn Vulkan), image to image | Renders a picture from words and one or more reference pictures, in order: a sheet, a block's first frame |
| pi-H3 clips | Renders a block's clip from words, a first frame, a first and last frame, or a first frame with its voice line |
| MiniMax H3 Omni | Renders a clip from reference pictures, in the larger Omni package |

The two image models share the video model's text encoder, vision encoder and processor files: they are downloaded once and linked. On a drive without links, such as exFAT, they are downloaded and stored twice, about 51.5 GB more.

## Pricing

The engines are free to use and FilmOpen makes no charge per use: you pay only for the machine and the disk. A picture or clip costs USD 0. A render is slow on a small graphics card: on one laptop a 1024×1024 picture took about 37 minutes at six steps, and a smaller one about 15 minutes at four.

## FilmOpen credit

The engines run on your own computer, so FilmOpen credit doesn't come into it. Only a writing model you choose for prompts uses a cloud service.

## The plugin

**fo-h3ncnn** runs both engines. It has no key.

**Setting up.**
1. Install **MiniMax H3 (ncnn Vulkan)** from **Settings → Plugins**, with its package for your system: the base package, or the larger one with Omni. Every file has a pinned source, size and SHA-256, and FilmOpen checks each one before using it.
2. Allow the plug-in and turn it on.
3. In **Settings → Models**, choose MiniMax H3 Image for the picture kinds and the pi-H3 clips for the shot types you want made on this computer.

**Rendering a picture.** Four steps by default, six offered; 1024×1024 by default, and any size the engine takes. The memory budgets for RAM and graphics memory are optional. An edit sends every reference picture you give it, in order, named `<Picture 1>`, `<Picture 2>`, … in the prompt; the engine refuses more than it can take in its own words.

**Your graphics driver.** The package does not ship your computer's Vulkan loader or graphics driver; install them from your card's maker.

## If something goes wrong

- **A model says it is not ready:** the package is missing, damaged or not yet checked. Press **Retry** on the plug-in's card, or install the package again.
- **The engine says it has no Vulkan device:** install or update your graphics driver.
- **The engine stops for lack of memory:** lower the picture's size, or set the RAM or graphics memory budget lower.
- **An edit is refused for too many pictures:** give it fewer reference pictures.
- **The disk is full:** the base package needs about 171 GB, the Omni package more; free space on the drive that holds the plug-in's packages.
