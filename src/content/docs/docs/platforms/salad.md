---
title: Salad
description: "Rent a GPU server on Salad to render with ComfyUI: what it costs, FilmOpen credit, and how to use your own account."
slug: docs/platforms/salad
sidebar:
  label: Salad
  order: 9
lastUpdated: 2026-12-17
---

- [What it is and what FilmOpen uses it for](#what-it-is-and-what-filmopen-uses-it-for)
- [Pricing](#pricing)
- [FilmOpen credit](#filmopen-credit)
- [Create your own key](#create-your-own-key)
- [The plugin](#the-plugin)
- [How FilmOpen secures its servers](#how-filmopen-secures-its-servers)
- [If something goes wrong](#if-something-goes-wrong)
- [Download speed: what we measured](#download-speed-what-we-measured)

Implemented in plugin [`fo-salad`](#the-plugin).

## What it is and what FilmOpen uses it for

Salad rents out GPU computers by the hour. FilmOpen can start one for you, install ComfyUI on it, connect to it, and let you choose it in the render dialog, so you can render without a GPU of your own.

You work with two plugins: **SaladCloud servers** (`fo-salad`) starts and stops the rented computer, and [ComfyUI](/docs/platforms/comfyui/) (`fo-cui`) renders on it.

## Pricing

Salad charges for the server's running time, per second, while it is running: from $0.015 an hour for the smallest GPUs. For the GPUs a film needs, Salad's page listed an RTX 3090 from $0.09 to $0.20 an hour, an RTX 4090 from $0.16 to $0.44, and an RTX 5090 from $0.25 to $0.60, on 9 November 2026 ([pricing](https://salad.com/pricing/)).

- **Startup is charged.** Starting a server and downloading its models takes minutes and is paid running time. Measured first starts took 16 to 40 minutes for an 8 GB Z-Image Turbo server, so a first server can cost more than the picture.
- **A running server keeps charging.** See *If something goes wrong*.
- **Your balance.** On your own account, Salad's recharge is between $5 and $10,000, and credits expire 12 months after purchase. At a balance of zero, Salad shuts your servers down ([billing](https://docs.salad.com/general/explanation/billing.md)).

FilmOpen's compute-cost display is an estimate from the running time and the hourly price, not Salad's bill.

## FilmOpen credit

On FilmOpen credit, FilmOpen uses Salad's API at api.salad.com: FilmOpen creates the server on its own Salad organization, and your FilmOpen balance pays for it. While the server runs, FilmOpen charges its running time from your balance, as below. FilmOpen's commission is added when you top up, not to a call; the top-up page shows it before you pay.

**How it is charged**

- When you create a server, FilmOpen reads the hourly price of its GPU class and priority from Salad's catalogue. FilmOpen keeps your hourly price until you change the GPU class or priority. When Salad accepts that change, the new rate applies. The charge is an estimate while Salad moves machines. A count-only change keeps the price. If FilmOpen cannot read the new rate, the previous rate applies and FilmOpen reviews the change. FilmOpen holds an hour of that price for each replica from your balance, then charges sampled running time at that price and adjusts the hold to the current hour as it goes. A change to zero replicas ends the rental and settles at the next check. FilmOpen checks for running machines before sending any change that names a replica count. On a regular check, FilmOpen charges for additional running machines from the start times Salad reports. For a cut in replicas or a rate change, FilmOpen estimates recently started machines at the old rate from FilmOpen's last check of the server, or from your last change if that was later. If the instances list is unavailable, does not match the running count or lacks a usable start time for a running machine, the interval is charged at the larger of the two running counts. After Salad accepts a Stop or Delete, FilmOpen charges no further running time unless a later check still sees the machine running, writes the final charge at the next check that confirms the stop, up to five minutes later, and charges a machine that ends by itself until the next check. FilmOpen also checks for running machines before it passes on your Stop or Delete. The total is rounded up once to the next cent. The charge is FilmOpen's estimate because FilmOpen does not read Salad's bill for the server. *FilmOpen's estimate, resting on the catalogue's hourly price and the running time FilmOpen samples, since FilmOpen does not read Salad's bill.*

**Salad's pages**

- **Prices:** [Salad's pricing page](https://salad.com/pricing/)
- **Limits:** [Salad's limits page](https://docs.salad.com/reference/api-usage)
- **Dashboard, for an account of your own:** [Salad's dashboard](https://portal.salad.com/)

**Limits on FilmOpen's key**

- **Replicas and API requests on FilmOpen's organization:** not yet verified. FilmOpen will measure this on its own key and update this page. FilmOpen does not queue or retry a request refused for its limits. Salad's refusal of a request FilmOpen passes on for you reaches you as Salad sent it. FilmOpen reads the GPU price before Create and a refusal ends that step with FilmOpen's own answer, such as *price unavailable*. FilmOpen also reads the GPU price for a change of GPU class or priority. If a change price cannot be read, the booked rate applies and FilmOpen is alerted on acceptance or uncertainty. FilmOpen logs a refused regular check of your server. When Salad refuses any of these requests on FilmOpen's key for too many requests, FilmOpen is alerted, once a day at most.

You can use FilmOpen credit instead of your own Salad account. On credit, FilmOpen creates the server on its Salad account and pays Salad out of your balance: this is **server compute**, sold by the running hour.

FilmOpen asks Salad to stop the server when your next hour can't be held, or after 81 minutes without a render or other work (a status read doesn't count). The server's stop is confirmed from Salad's own state. A server that has stopped stays stopped.

The plugin's Organization and Project settings aren't needed on credit.

FilmOpen can hold a second Salad key. When it has one and Salad refuses FilmOpen's first key as not valid, FilmOpen sends the same request once more with the second key — your requests to Salad through FilmOpen, and FilmOpen's regular checks that read, stop, list or delete your server.

## Create your own key

These steps use a Salad account of your own. They were written from Salad's pages on 9 November 2026, without an account.

### Before you start

You need a Salad account and an organization and project in it. Salad's [quickstart](https://docs.salad.com/products/sce/getting-started/quickstart) walks through both.

### Create an account

Open the [Salad portal](https://portal.salad.com/) and sign up, then create an organization and a project.

### Add money

In the Portal, open **Billing & Usage** and press **Add Credits**: between $5 and $10,000, by card or Solana crypto. Credits expire 12 months after purchase ([billing](https://docs.salad.com/general/explanation/billing.md)).

### Create a key

1. In the portal, open your account's drop-down and choose **API Access**. Copy the key shown there: each user has one key at a time ([API usage](https://docs.salad.com/reference/api-usage)).
2. Keep it somewhere safe, such as a password manager, until you add it to FilmOpen.

### Add the key to FilmOpen

FilmOpen needs the organization and project names too, so set those first.

1. In FilmOpen, open **Settings**, choose **Plugins**, and press **Configure** on the **SaladCloud servers** row. Turn on **ComfyUI** too.
2. Under **Settings on this computer**, fill in **Organization URL name** and **Project URL name**. They are the names in your browser's address bar when you open the project in the portal: for `https://portal.salad.com/organizations/studio-example/projects/project-example/containers`, the organization is `studio-example` and the project is `project-example`. Copy yours, not the example. A title such as "My Studio" can differ from the name in the address.

   ![Annotated Salad portal: the organization and project selectors, and the two parts of the address to copy, with example names and account details hidden.](./salad/salad-url-names.png)
3. On the **Salad API key** card, paste your key into the **API key** box and press **Save**. A check that passes means the key reaches that organization. It doesn't prove the project is right or that a server is free.

FilmOpen keeps your key on this device, encrypted in your operating system's credential store. It never puts the key in a project or in its log.

### Keep the key safe

- **Anyone with your key can start servers on your balance.** Never put it in a chat, an e-mail, a shared document or code.
- **If it may have leaked,** use **Change API Key** in the portal, then save the new key in FilmOpen.

## The plugin

**fo-salad** starts, watches and stops ComfyUI servers on Salad. Turn the plugin on in **Settings → Plugins**; [Installing plugins](/docs/guides/plugin-packages/) explains installing and allowing one. Its page is opened with **Configure** on its row, and **Check** under **Can it work?** asks the platform about your key without making anything.

**Starting a server.**
1. Open a character you can edit, use its reference-image add control and choose **Render**.
2. Under **Model**, choose **Z-Image Turbo** and press **Start server**. This reads what's available and doesn't rent a server yet.
3. Choose a GPU at the displayed hourly price, with enough VRAM for **8 GB Quality**.
4. Leave the inactivity timeout at **15 minutes**, or enter a whole number from **5 to 60**, and press **Deploy** once. FilmOpen asks Salad to start the computer, which can take several minutes and is paid running time.
5. Under **Runs on**, select the Salad server, and under **Way of running it**, choose **8 GB Quality**. Choose a resolution, enter a short prompt, and press **Render** once.

**Stopping.** Press **Stop** in FilmOpen's server panel, then open the project in the Salad portal and confirm the server is **stopped** with **zero active instances**. On your own account, closing the render window, closing FilmOpen, or turning a plugin off is not a stop. FilmOpen sets a shutdown deadline with Salad, renewed while you work, and that deadline is what stops the server when FilmOpen is gone; on credit, FilmOpen's watch does (see *FilmOpen credit*). On your own account, a server started and left *Starting* with FilmOpen closed keeps running until FilmOpen is opened again, or you stop it in the portal.

The supplied setup includes the Z-Image **8 GB Quality** and **24 GB Quality** models and others, but not **8 GB Fast**. Cloud rendering is still being checked: account and key setup can succeed while a render fails.

## How FilmOpen secures its servers

On FilmOpen credit, the website derives a separate HMAC-SHA256 token from each server's group name. It puts only the token's SHA-256 digest in the container; no Salad API key enters a credit container. When FilmOpen sends a request through the website's gateway, the gateway adds the token in `X-FilmOpen-Gateway-Token` after logging the call. The server's guard runs first, at middleware position 0, and refuses requests without a matching token, including WebSocket connections. The only exception is exactly `GET /filmopen/models/version`, which Salad uses to check whether the server is ready. The raw request path must match literally, without a query; encoded separators, dot segments, doubled or trailing slashes, HEAD, OPTIONS and other paths still need the token.

FilmOpen's launcher imports the guard before starting ComfyUI and checks that it is installed before every network bind, including a relaunch after installing a model pack. If the import or check fails, ComfyUI exits without binding. With your own Salad key, Salad's gateway authentication stays in place. These protections belong to FilmOpen's supplied image and launch command. A server using another image or command has none of them: its owner is responsible for securing it. You may use another image or command, but FilmOpen makes no general privacy promise for those servers.

## If something goes wrong

| What you see | What to check |
|---|---|
| The address is only `/organizations` | Open an organization, then a project. The two names aren't on the starting page. |
| A rejected key check | Spelling comes from the address, not the display title. Check the organization before replacing the key. |
| Key verified, but the project can't be used | Check the project part of the address, and your access to it. Key checks only reach the organization. |
| No available servers | Wait and refresh. Capacity changes; an empty list doesn't mean your key is wrong. |
| Server starting for a long time | Setup downloads the models. Leave it supervised and watch the portal. |
| Connection lost or no image returned | Inspect the server in Salad and confirm its stop state. Don't submit a second paid job by itself. |

**Check for a stopped server when you finish.** Salad bills while it runs.

## Download speed: what we measured

A server's first start downloads its models, and that time is paid. In November 2026 we measured how fast Salad servers download, to find what makes a start slow. These are measurements, not promises: a Salad server is someone's own computer on their own internet line.

**The measurements.** 12 Salad servers (RTX 3090, 4090 and 5090, in the US, Spain, France, Japan and Australia), plus a datacenter machine for reference. Each server downloaded large model files, 36 to 40 GB, from Hugging Face and from a copy FilmOpen hosts on Cloudflare R2. It used one connection and 8, 16 and 32 at once; all files at once; the tools `aria2c`, `hf_transfer` and `hf_xet`; and Cloudflare's edge cache. Every file was checked by its SHA-256.

**The limit is the server's own internet line.** On each server, every method and every source ended at the same speed: that server's line.

| The server's line | Share of the 12 servers | MiniMax H3's 40 GB | A 24 GB stack of about 84 GB |
|---|---|---|---|
| About 300 MB/s | 1 of 12 | about 2 min | about 5 min |
| About 110 MB/s (a full 1 Gbit/s line) | 5 of 12 | about 6 min | about 13 min |
| 85–95 MB/s | 3 of 12 | about 7–8 min | about 15–17 min |
| 11–15 MB/s | 3 of 12 | about 45–60 min | about 1.6–2.1 hours |

- **The GPU says nothing about the line.** RTX 3090 servers ranged from 14 to 113 MB/s, and RTX 5090s were no faster than good RTX 3090s.
- **Salad cannot filter servers by bandwidth.** Its documentation says so, and suggests checking the speed inside the server after it starts, then asking Salad for another machine if it is too slow.
- **The source and the tool make no difference on a Salad server.** Hugging Face and FilmOpen's R2 copy gave the same speed; so did `aria2c`, `hf_transfer` and `hf_xet`. R2 is far faster only in a datacenter (about 890 MB/s), which no Salad server reached.
- **Cloudflare's edge cache does not help.** It holds files of at most 512 MB on most plans, and on Salad it ran at the line's speed, never faster.
- **8 to 32 connections reach the line everywhere; more add nothing.** Splitting each file into a few fixed pieces has a long tail: one slow piece can hold a whole file for ten minutes. Small pieces from one shared queue avoid it.
- **The server's disk and checksums are not the limit.** Disks wrote at 1.0–2.7 GB/s, and checking 40 GB took under a minute and a half.
- **A container image cannot hold the models.** Salad's images are limited to 35 GB compressed, and Salad advises against baking models into them.
- **Starting the first model early helps most.** One picture model, Z-Image (18 GB), was ready in about 1.5 to 7 minutes on a good line. The rest can download behind it.

**What FilmOpen is changing.** The server will check its own download speed for about 15 seconds first, and ask Salad for another machine when the line is slow. It will download all files from one shared queue at 16 to 32 connections, put the first model's files first, and start as soon as they are checked. On a typical 1 Gbit/s server that brings a first start from about two hours to about 13 minutes for the full stack, with the first model ready in about 3 minutes.
