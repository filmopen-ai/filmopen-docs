---
title: Hugging Face
description: "Prepare access to gated model weights: accept the provider's terms and add your own Hugging Face read token to ComfyUI."
slug: docs/platforms/huggingface
sidebar:
  label: Hugging Face
  order: 12
lastUpdated: 2026-11-26
---

- [Why some weights need permission](#why-some-weights-need-permission)
- [Prepare your account](#prepare-your-account)
- [Add the token to FilmOpen](#add-the-token-to-filmopen)
- [If something goes wrong](#if-something-goes-wrong)

## Why some weights need permission

Hugging Face hosts model weights: the files ComfyUI needs to run a model. A provider may gate those files, asking you to accept its licence or request access before downloading. Open weights can still have these conditions.

LTX-2.5 needs you to accept Lightricks' terms on its [Hugging Face model page](https://huggingface.co/Lightricks/LTX-2.5). Under the [LTX-2.x Community License](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2_x), entities with annual revenue of at least USD 10 million need a paid licence for uses outside its defined non-commercial exception.

## Prepare your account

1. [Create a Hugging Face account](https://huggingface.co/join), or sign in to your existing account.
2. Open the [LTX-2.5 model page](https://huggingface.co/Lightricks/LTX-2.5), read the terms and accept them yourself.
3. Open [Access Tokens](https://huggingface.co/settings/tokens) in that same account and create a **read** token. The token must have access to the gated repository you accepted.

## Add the token to FilmOpen

Open **Settings → Plugins → ComfyUI** and enter the token in **Hugging Face token**. It is an ordinary setting on this computer. FilmOpen sends it to your ComfyUI node for gated access checks and downloads; the node uses it as Bearer only for the initial Hugging Face request. When you deploy a server with gated models selected, its bootstrap receives the token on those file rows in your own container-group configuration and downloads them at boot. The setting, requests and bootstrap configuration are logged whole, including your token. They remain in your logs and any report you choose to send.

Before renting a server, FilmOpen checks only that the token is present, without a network request. Initial server setup checks access while its bootstrap downloads gated files; local setup and later server additions check through the running ComfyUI node before a gated download. A token whose terms were not accepted can therefore be refused a few minutes after a rented server starts. Access permission does not confirm that model files are downloaded or a render is ready.

## If something goes wrong

- **LTX-2.5 needs a Hugging Face token:** add your token in **Settings → Plugins → ComfyUI**.
- **Your Hugging Face token cannot download LTX-2.5 yet:** open the [model page](https://huggingface.co/Lightricks/LTX-2.5) in the account that owns the token and accept Lightricks' terms; check that the token has read access to that repository. This is the access refusal reported as HTTP 401 or 403.
- **Another access check failure:** read the reported status or connection error; check the token, your ComfyUI node and its connection to Hugging Face before trying setup again.
