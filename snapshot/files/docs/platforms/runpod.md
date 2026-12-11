---
title: RunPod
description: "Rent a GPU pod on RunPod to render with ComfyUI, with the models kept on your own volume: what it costs, how it compares with Salad, and how to use your own account."
slug: docs/platforms/runpod
sidebar:
  label: RunPod
  order: 9.5
lastUpdated: 2026-11-27
---

- [What it is and what FilmOpen uses it for](#what-it-is-and-what-filmopen-uses-it-for)
- [Pricing](#pricing)
- [RunPod or Salad](#runpod-or-salad)
- [FilmOpen credit](#filmopen-credit)
- [Create your own key](#create-your-own-key)
- [The plugin](#the-plugin)
- [If something goes wrong](#if-something-goes-wrong)

Implemented in plugin [`fo-runpod`](#the-plugin).

## What it is and what FilmOpen uses it for

RunPod rents out GPU computers, called pods, by the second. FilmOpen can start one for you, install ComfyUI on it, connect to it, and let you choose it in the render dialog, so you can render without a GPU of your own.

Unlike [Salad](/docs/platforms/salad/), RunPod lets a pod use a **global volume**: storage of your own that stays when the pod is gone. FilmOpen downloads a stack's models to it **once**. The next pod finds them there, checks each one, and starts without downloading them again; the server window then says *kept files, no download*. That makes RunPod the quick road for **a few previews**: start a pod, render a handful of short, cheap 480p clips, and stop it.

You work with two plugins: **RunPod servers** (`fo-runpod`) starts and stops the pod, and [ComfyUI](/docs/platforms/comfyui/) (`fo-cui`) renders on it.

## Pricing

RunPod charges for a pod's running time, per second. On its Secure Cloud, which FilmOpen uses, RunPod's page listed an **RTX 4090 at $0.89 an hour** and an **RTX 5090 at $1.39 an hour**, its cards showing 24 GB with 41 GB of RAM and 32 GB with 35 GB of RAM on 27 November 2026 ([pricing](https://www.runpod.io/pricing)).

- **The volume is charged too**, while it holds files and whether or not a pod runs: by the storage it holds and by the requests made to it ([global volumes](https://docs.runpod.io/storage/globalvolume/overview.md)). RunPod publishes the request rates but, on 27 November 2026, no rate per GB for a global volume's storage: see your bill.
- **A start is charged.** A first start downloads the models to the volume; later starts only check them.
- **A running pod keeps charging** until FilmOpen stops it, or, with FilmOpen closed, until it ends itself about an hour after its last render. See *The plugin*.
- **Your balance.** If your RunPod balance reaches $0, RunPod deletes a global volume after 15 days.

MiniMax H3 asks for 48 GB of RAM, more than RunPod's usual RTX 4090 and RTX 5090 pods have; FilmOpen asks RunPod for a machine with that much, and shows only what RunPod says it can offer.

FilmOpen's compute-cost display is an estimate from the running time and the hourly price, not RunPod's bill.

## RunPod or Salad

**RunPod: quick previews, models kept on your volume, a higher price per hour.** **Salad: long and parallel runs overnight, at about half the price or less.**

What we measured in November 2026, on one RunPod RTX 4090 (Secure Cloud, $0.89 an hour) with MiniMax H3's five files, 42 GB, and on Salad with the 24 GB stack, MiniMax H3 among its nine files, 87 GB, on an RTX 3090 at $0.20 an hour. These are measurements of a few starts, not promises. Costs are the running time at the hourly price.

| | Salad | RunPod (RTX 4090, Secure Cloud) |
|---|---|---|
| Price per hour | RTX 4090 $0.16–0.44; the RTX 3090 measured, $0.20 | $0.89, plus the volume |
| First start, the models downloaded | about 15 minutes from Deploy to the first option ready on a 104 MB/s line, every file checked about 10 minutes later; about 23 minutes when Salad had to find a faster machine three times. About $0.08 to $0.13 a start. | the files fetched once to your volume at 236–286 MB/s; ready **13.7 minutes** after Deploy, about $0.20 |
| A later start | the same as the first: Salad's disks are temporary, so every start downloads | **8.3 minutes**, nothing downloaded, the files checked on your volume (about 3 of those minutes); about $0.12 |
| A 480p preview, the first on a pod | not measured | **about 16 minutes**, almost all of it ComfyUI loading the models from your volume for the first time; about $0.24 |
| A 480p preview, the models already loaded | not measured | 6 steps at **4.7 seconds** each (28 seconds of rendering; the whole preview is not measured) |
| A full render, the models already loaded | not measured | **7.9 minutes** from the press to the take, about $0.12 |
| Five hours overnight | about $0.80–2.20 on an RTX 4090; about $1.00 on the RTX 3090 measured | about $4.45, plus the volume |

**The slow part on RunPod is the first load from the volume.** A pod reads the models from your global volume at about 45 MB/s the first time ComfyUI loads them, so the first render on each pod spends about 15 minutes loading 40 GB before it starts; renders after it, on the same pod, start at once. For a few previews, start the pod, let the first one load, and render the rest while it runs.

**Previews.** `fo-cui` offers each stock MiniMax H3 way — from text, from a first frame, or from a first and last frame — with a **480p preview** beside it: the same inputs, the same 5.875-second clip with its sound, at 864x480 and six steps. A preview runs on any server with the files, RunPod and Salad alike. Preview cheaply, then render the final version.

## FilmOpen credit

Not yet: FilmOpen credit for RunPod needs FilmOpen's website to start pods on FilmOpen's own RunPod account. Until then, RunPod runs on your own key.

## Create your own key

These steps use a RunPod account of your own: a key, and a volume that keeps the models. They were written from RunPod's pages on 27 November 2026.

1. **An account and money.** Sign up at [RunPod's console](https://console.runpod.io/) and add credit under **Billing**.
2. **A global volume.** In the console, open **Storage**, press **+ New volume**, choose **Global volume**, give it a name and press **Create global volume**. A global volume grows as files are added and works in every data center. Copy its **id**.
3. **A key.** Open **Settings**, then **API Keys**, and create a key. Keep it somewhere safe, such as a password manager, until you add it to FilmOpen.
4. **In FilmOpen**, open **Settings**, choose **Plugins**, and press **Configure** on the **RunPod servers** row. Turn on **ComfyUI** too. Under **Settings on this computer**, paste the volume's id into **Global volume id**. On the **RunPod API key** card, paste your key and press **Save**. A check that passes means the key works and the volume was found.

FilmOpen keeps your key on this device, encrypted in your operating system's credential store. It never puts the key in a project or in its log, and never sends it to the pod.

**Anyone with your key can start pods on your balance.** Never put it in a chat, an e-mail, a shared document or code. If it may have leaked, delete it in the console and make a new one.

## The plugin

**fo-runpod** starts, watches and stops ComfyUI pods on RunPod. Turn the plugin on in **Settings → Plugins**; [Installing plugins](/docs/guides/plugin-packages/) explains installing and allowing one.

**Starting a pod.** On the **GPU** page press **Start server**, choose **RunPod** as the provider, then the stack and its options, a GPU at the hourly price shown, and the inactivity timeout (any whole number of minutes, 15 by default), and press **Deploy** once. The pod starts, links your volume, brings ComfyUI to FilmOpen's version, and checks or downloads the models. FilmOpen says the server is running once ComfyUI answers inside the pod.

**Stopping.** Press **Stop** in FilmOpen's server panel. FilmOpen deletes the pod; **your volume and its models stay**. While FilmOpen is open, it stops a pod after its inactivity timeout. RunPod keeps no stop schedule of its own, so **the pod ends itself when idle**: it checks every 30 minutes, and once no render has finished for an hour and FilmOpen has not been in touch for an hour — FilmOpen checks in every 30 minutes while it is open — it deletes itself. With FilmOpen closed, a pod you forgot therefore charges for an hour or so after its last render, up to about 90 minutes. A render longer than an hour with FilmOpen closed is ended too. Check the console when you finish.

**The pod's address is public.** Anyone who knows a pod's address can reach its ComfyUI while it runs, as with RunPod's own ComfyUI template. Stop the pod when you are done.

## If something goes wrong

| What you see | What to check |
|---|---|
| A rejected check | The key, then the volume's id: it is the global volume's id from **Storage**, not its name. |
| No GPUs listed | RunPod has none with enough RAM free now. Wait and refresh. |
| Server starting for a long time | A first start downloads the models to your volume: about 14 minutes for MiniMax H3; a later one about 8. RunPod's own start of a pod can take longer: we saw 4–5 minutes on most pods, 15–25 on one. FilmOpen's log shows each step of the pod's start. |
| Connection lost or no clip returned | Check the pod in RunPod's console. Don't start a second paid render by itself. |

**Check for a running pod when you finish.** RunPod bills while it runs; a pod ends itself about an hour after its last render once FilmOpen is closed, but check the console if FilmOpen was closed by a crash or the pod could not reach RunPod.
