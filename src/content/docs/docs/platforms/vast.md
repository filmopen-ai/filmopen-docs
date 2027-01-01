---
title: Vast.ai
description: "Rent a GPU server on Vast.ai to render with ComfyUI: what it costs beside the hour, how a server starts and ends, and how to use your own account."
slug: docs/platforms/vast
sidebar:
  label: Vast.ai
  order: 9.7
lastUpdated: 2026-12-31
---

- [What it is and what FilmOpen uses it for](#what-it-is-and-what-filmopen-uses-it-for)
- [Pricing](#pricing)
- [FilmOpen credit](#filmopen-credit)
- [Create your own key](#create-your-own-key)
- [The plugin](#the-plugin)
- [If something goes wrong](#if-something-goes-wrong)

Implemented in plugin [`fo-vast`](#the-plugin).

## What it is and what FilmOpen uses it for

Vast.ai is a marketplace where many owners rent out their GPU computers by the hour. FilmOpen can rent one for you, install ComfyUI on it, connect to it, and let you choose it in the render dialog, so you can render without a GPU of your own.

The FilmOpen app does not offer Vast.ai on FilmOpen credit yet: rent with [a key of your own](#create-your-own-key). [FilmOpen credit](#filmopen-credit) says how a server is charged once it does.

You work with two plugins: **Vast.ai servers** (`fo-vast`) starts and stops the server, and [ComfyUI](/docs/platforms/comfyui/) (`fo-cui`) renders on it.

## Pricing

Each owner sets their own prices, so the same graphics card costs different amounts on different machines ([pricing](https://vast.ai/pricing)).

- **The hourly price** FilmOpen shows includes the card and the disk.
- **Downloads and uploads are charged beside it,** the models each new server downloads included. FilmOpen shows both prices per TB with each machine.
- **A start is charged,** from the moment the machine is rented.
- **A running server keeps charging** until FilmOpen stops it or it ends itself. See [The plugin](#the-plugin).

## FilmOpen credit

On FilmOpen credit, FilmOpen uses Vast.ai's API at console.vast.ai for servers rented on FilmOpen's account, and your FilmOpen balance pays for it. While the server runs, FilmOpen charges its running time from your balance, as below. FilmOpen's commission is added when you top up, not to a call; the top-up page shows it before you pay.

**How it is charged**

- You pay what Vast.ai charges for the server, GPU card, disk and network traffic. One hour's price stays reserved while the server runs, and unused credit is released when FilmOpen processes the end. FilmOpen reads Vast.ai's bill every five minutes through the first complete reading at least two hours after the server ends, and rounds the total up once to the next cent. A falling bill does not lower what you were charged. FilmOpen covers anything Vast.ai posts after that reading. *Exact: Vast.ai's own figure.*

**Vast.ai's pages**

- **Prices:** [Vast.ai's pricing page](https://vast.ai/pricing)
- **Limits:** [Vast.ai's limits page](https://docs.vast.ai/api-reference)
- **Dashboard, for an account of your own:** [Vast.ai's dashboard](https://cloud.vast.ai/)

**Limits on FilmOpen's key**

- **Server list and charges reads**, on FilmOpen's key as observed on 31 December 2026: 10 for the server list and 1 for charges per provider rate window. FilmOpen reads each list and charges page in order. If Vast.ai refuses a page for its limit, this pass charges nobody and the regular five-minute pass resumes the reads. FilmOpen is alerted, once a day at most.
- **Concurrent requests and limits for other routes:** not yet verified. FilmOpen will measure this on its own key and update this page. FilmOpen sends no second request after a refusal.

## Create your own key

These steps use a Vast.ai account and key of your own.

1. **An account and money.** Sign up at [Vast.ai](https://cloud.vast.ai/) and add credit. Vast.ai rents nothing to an account without credit.
2. **A key.** Open the [API Keys page](https://cloud.vast.ai/manage-keys/) and create a key. Keep it somewhere safe until you add it to FilmOpen.
3. **In FilmOpen**, open **Settings**, choose **Plugins**, and open **Vast.ai servers**. Turn on **ComfyUI** too. Paste your key, save it and allow it.

FilmOpen keeps your key on this device, encrypted in your operating system's credential store.

**Anyone with your key can rent servers on your balance.** Never put it in a chat, an e-mail, a shared document or code. If it may have leaked, delete it at Vast.ai and make a new one.

## The plugin

**fo-vast** starts, watches and stops ComfyUI servers on Vast.ai. Turn the plugin on in **Settings → Plugins**; [Installing plugins](/docs/guides/plugin-packages/) explains installing and allowing one.

**Choosing a machine.** Choose room for models of 50, 100 or 250 GB. For each graphics card, FilmOpen shows one machine: the one with the lowest estimated cost for an hour and a 35 GB download. It looks for verified machines with one GPU, at least 98% reliability and a download speed of at least 500 Mbit/s. It leaves out machines in China, where files the start needs may not be reached, and graphics cards too old for the server's software. Vast.ai shows a changing part of its machines, so refreshing may find another machine or price. If a machine is gone when you deploy, refresh and choose again.

**Starting.** A start usually takes about ten minutes, most of it loading the models. A setup with a model that asks for a Hugging Face token may be refused before anything is rented, because Vast.ai would keep the token in its settings. Choose another setup, or [RunPod](/docs/platforms/runpod/) or [Salad](/docs/platforms/salad/).

**Several renders.** Each server is one machine. To render on more machines, deploy more servers.

**Stopping.** Press **Stop** in FilmOpen's server panel. FilmOpen asks Vast.ai to destroy the server and checks that it is gone; **its disk and model files go with it**. While FilmOpen is open, it stops a server after the inactivity timeout you choose. The server also checks every 30 minutes, and ends itself once both its last render and FilmOpen's last contact are more than an hour old. Check Vast.ai's site when you finish.

**The server's address is public, and a password protects it.** FilmOpen makes a password for each server and sends it with every call; **Open in browser** carries it in the link, so don't share that link. ComfyUI's version number can be read without the password.

## If something goes wrong

| What you see | What to check |
|---|---|
| A rejected key | The key at Vast.ai, and that you allowed it on the plugin's page. |
| The machine was just rented by someone else | Refresh the choices and pick another. |
| Creation unconfirmed | Look at your servers at Vast.ai before you deploy again, so that you don't pay for two. |
| The server failed to start | FilmOpen shows the step that failed. The server ends itself a few minutes later. |
| FilmOpen could not confirm the end | The disk may still be charged. Destroy the server at Vast.ai. |
