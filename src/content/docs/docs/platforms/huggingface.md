---
title: Hugging Face
description: "Prepare access to gated model weights: accept the provider's terms and add your own Hugging Face read token to ComfyUI."
slug: docs/platforms/huggingface
sidebar:
  label: Hugging Face
  order: 12
lastUpdated: 2026-12-17
---

- [What it is and what FilmOpen uses it for](#what-it-is-and-what-filmopen-uses-it-for)
- [Pricing](#pricing)
- [FilmOpen credit](#filmopen-credit)
- [Create your own key](#create-your-own-key)
- [The plugin](#the-plugin)
- [If something goes wrong](#if-something-goes-wrong)

Implemented in plugin [`fo-cui`](#the-plugin).

## What it is and what FilmOpen uses it for

Hugging Face hosts model weights: the files ComfyUI needs to run a model. A provider may gate those files, asking you to accept its licence or request access before downloading. Open weights can still have these conditions.

LTX-2.5 needs you to accept Lightricks' terms on its [Hugging Face model page](https://huggingface.co/Lightricks/LTX-2.5). Under the [LTX-2.x Community License](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2_x), entities with annual revenue of at least USD 10 million need a paid licence for uses outside its defined non-commercial exception.

## Pricing

FilmOpen uses Hugging Face only to download model weights, which costs nothing: FilmOpen charges nothing for it, and a free Hugging Face account can download a gated model once its provider grants you access. A model's licence can carry terms of its own, such as LTX-2.5's above.

## FilmOpen credit

Hugging Face doesn't take FilmOpen credit: the token is yours, and nothing is bought from Hugging Face. A rented server that downloads the files can be paid for with FilmOpen credit: see [Salad](/docs/platforms/salad/) and [RunPod](/docs/platforms/runpod/).

## Create your own key

1. [Create a Hugging Face account](https://huggingface.co/join), or sign in to your existing account.
2. Open the [LTX-2.5 model page](https://huggingface.co/Lightricks/LTX-2.5), read the terms and accept them yourself.
3. Open [Access Tokens](https://huggingface.co/settings/tokens) in that same account and create a **read** token. The token must have access to the gated repository you accepted.

## The plugin

**fo-cui**, the ComfyUI plugin, holds the token and uses it. Open **Settings → Plugins → ComfyUI** and enter the token in **Hugging Face token**. It is an ordinary setting on this computer. FilmOpen sends it to your ComfyUI node for gated access checks and downloads; the node uses it as Bearer only for the initial Hugging Face request. When you deploy a server with gated models selected, its bootstrap receives the token on those file rows in your own container-group configuration and downloads them at boot. The setting, requests and bootstrap configuration are logged whole, including your token. They remain in your logs and any report you choose to send.

Before renting a server, FilmOpen checks only that the token is present, without a network request. Initial server setup checks access while its bootstrap downloads gated files; local setup and later server additions check through the running ComfyUI node before a gated download. A token whose terms were not accepted can therefore be refused a few minutes after a rented server starts. Access permission does not confirm that model files are downloaded or a render is ready.

## If something goes wrong

- **LTX-2.5 needs a Hugging Face token:** add your token in **Settings → Plugins → ComfyUI**.
- **Your Hugging Face token cannot download LTX-2.5 yet:** open the [model page](https://huggingface.co/Lightricks/LTX-2.5) in the account that owns the token and accept Lightricks' terms; check that the token has read access to that repository. This is the access refusal reported as HTTP 401 or 403.
- **Another access check failure:** read the reported status or connection error; check the token, your ComfyUI node and its connection to Hugging Face before trying setup again.
