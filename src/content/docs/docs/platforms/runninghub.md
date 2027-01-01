---
title: RunningHub
description: "FilmOpen's own ComfyUI workflows on RunningHub, on your own key or FilmOpen credit: what runs there, what it costs, and how to add your key."
slug: docs/platforms/runninghub
sidebar:
  label: RunningHub
  order: 13
lastUpdated: 2026-11-30
---

- [What it is and what FilmOpen uses it for](#what-it-is-and-what-filmopen-uses-it-for)
- [Pricing](#pricing)
- [FilmOpen credit](#filmopen-credit)
- [Create your own key](#create-your-own-key)
- [The plugin](#the-plugin)
- [If something goes wrong](#if-something-goes-wrong)

Implemented in plugin [`fo-runninghub`](#the-plugin).

## What it is and what FilmOpen uses it for

RunningHub runs ComfyUI workflows on its own GPUs. FilmOpen sends it its own ComfyUI workflows, the same ones the [ComfyUI](/docs/platforms/comfyui/) plugin runs on your machine, so you need no ComfyUI server of your own.

| Model | What it does in FilmOpen |
|---|---|
| Z-Image Turbo | Makes a picture from a prompt |
| FLUX.2 klein 4B | Changes one picture as the prompt says |
| Wan 2.2 TI2V 5B | Animates one first frame into a clip, 81 frames at 24 fps |
| Wan 2.2 14B | Animates one first frame into a clip, 81 frames at 16 fps; unquantised (fp16) on the larger cards, where it also makes 1280x720 |

Some run on more than RunningHub's default machine. The render dialog's **Variant** list offers each machine as a way of its own, its card named at the end: *· 48 GB card* or *· 84 GB card*.

| Model | Default card | 48 GB card | 84 GB card |
|---|---|---|---|
| Z-Image Turbo | yes | yes | yes |
| Wan 2.2 14B (fp8) | yes | yes | yes |
| Wan 2.2 14B unquantised (fp16) | — | yes | yes |

Every workflow is marked *executed*: each ran on RunningHub at its default size and steps, on each card it is offered on; what it made was not inspected, and RunningHub's bytes for these files are not proved.

## Pricing

RunningHub says what a task cost only when it ends, so the render dialog shows an estimate. On the default machine, Z-Image Turbo, FLUX.2 klein 4B and Wan 2.2 TI2V 5B cost about a cent or two: USD 0.0104 a picture, 0.00884 an edit and 0.01638 a clip, each the time one task took when FilmOpen tested it (40, 34 and 63 seconds) at USD 0.00026 a second.

Wan 2.2 14B and the larger cards are estimated at what RunningHub charged for the one task FilmOpen ran on each, at the size it ran at:

| Way | Size | Estimate (USD) |
|---|---|---:|
| Z-Image Turbo, 48 GB card | 1024x1024 | 0.008 |
| Z-Image Turbo, 84 GB card | 1024x1024 | 0.022 |
| Wan 2.2 14B, default card | 832x480 | 0.074 |
| Wan 2.2 14B, 48 GB card | 832x480 | 0.099 |
| Wan 2.2 14B, 84 GB card | 832x480 | 0.268 |
| Wan 2.2 14B fp16, 48 GB card | 832x480 | 0.155 |
| Wan 2.2 14B fp16, 48 GB card | 1280x720 | 0.435 |
| Wan 2.2 14B fp16, 84 GB card | 832x480 | 0.374 |

At any other size these have no estimate yet: the dialog says *Cost unknown until it runs.* A larger card is not always faster: in FilmOpen's tests the 84 GB card took longer than the 48 GB one. The charge is what RunningHub reports when the task ends, in US dollars, and FilmOpen's Usage records it. On an account that pays in RunningHub's points, the cost stays unknown. RunningHub's own account page shows what you were billed.

## FilmOpen credit

On FilmOpen credit, FilmOpen uses RunningHub's API at www.runninghub.ai, on FilmOpen's shared RunningHub account, and your FilmOpen balance pays for it. While a call runs, FilmOpen holds an estimate of its price from your balance. When it finishes, FilmOpen charges what it actually cost, as below, rounded up once to the next cent, and lets go of the rest of the hold; a call that cost more than the hold is still charged what it cost. FilmOpen's commission is added when you top up, not to a call; the top-up page shows it before you pay.

**How each kind of call is charged**

- Each task is charged the cost RunningHub reports when it is done. While it runs, FilmOpen holds ten minutes of RunningHub's machine from your balance: $0.0156 a minute on the standard machine, $0.0198 on the larger one and $0.0396 on the 84 GB card, FilmOpen's measure of RunningHub's own charges, not a price. When the task ends, FilmOpen lets go of the rest. A task that finishes without a cost, fails without one, or that you stop before it finishes, is charged nothing. A cost RunningHub reports apart for third-party nodes is not charged. *Exact: RunningHub's own figure.*
- FilmOpen charges the reserved amount for a task still open in its records, neither finished nor stopped by FilmOpen's deadline, including one you send as you close the app.

**RunningHub's pages**

- **Prices:** No readable public pricing page was found on 13 December 2026; FilmOpen charges the cost RunningHub reports for each task.
- **Limits:** [RunningHub's limits page](https://www.runninghub.ai/runninghub-api-doc-en/doc-8287467)
- **Dashboard, for an account of your own:** [RunningHub's dashboard](https://www.runninghub.ai/call-api/bill-task)

**Limits on FilmOpen's key**

- **Tasks at once:** not yet verified: RunningHub publishes no number, and refuses a task over its limit with its code 421, concurrency limit reached. FilmOpen will measure this on its own key and update this page. FilmOpen does not queue or retry a request refused for its limits: RunningHub's refusal of a task FilmOpen passes on for you reaches you as RunningHub sent it. If RunningHub refuses FilmOpen's own check or cancel of a task when you end it, the refusal is logged, and ending answers with FilmOpen's own result for the task. When RunningHub refuses one of your tasks on FilmOpen's key for too many tasks at once or too many requests, FilmOpen is alerted, once a day at most. A refusal because RunningHub itself is busy does not raise this alert, nor does a refusal of FilmOpen's own check or cancel of a task when you end it.

You can use FilmOpen credit instead of your own RunningHub key: FilmOpen can run these models on your balance.

With no RunningHub key of your own saved, the plugin's page says **Ready on FilmOpen credit.** once you are signed in and have a balance; **Sign in to filmopen.ai to use FilmOpen credit.** or **FilmOpen credit: top up on filmopen.ai.** say what is missing. A key of your own wins: once you save one, FilmOpen uses it and RunningHub bills you directly.

## Create your own key

These steps were written from RunningHub's [API documentation](https://www.runninghub.ai/runninghub-api-doc-en/) on 17 November 2026, without the screens, so there are no screenshots.

### Create an account and a key

1. Open [RunningHub](https://www.runninghub.ai/), sign up, and add money to your wallet.
2. Make an API key on your account, as RunningHub's API documentation says.
3. Copy the key, and keep it somewhere safe, such as a password manager, until you add it to FilmOpen.

### Add the key to FilmOpen

FilmOpen keeps your key on this device, encrypted in your operating system's credential store, for your user only. It never shows the key again apart from its last four characters, and sends it only to RunningHub. Plugins run in FilmOpen's desktop app, so add the key there.

1. In FilmOpen, open **Settings** and choose **Plugins**. Turn on **ComfyUI** and **RunningHub**: RunningHub takes its workflows from the ComfyUI plugin. If they aren't installed or allowed yet, [install and allow them](/docs/guides/plugin-packages/#install-and-allow) first.
2. Press **Configure** on the **RunningHub** row. On the **RunningHub API key** card, paste your key into the **API key** box and press **Save**. RunningHub has no way to check a key without running something, so the card says **FilmOpen cannot check RunningHub keys, so Save keeps this one unchecked.** A wrong key shows at the first render.

**Remove** takes the key out of FilmOpen after asking, and the key keeps working on RunningHub until you delete it there.

After pasting a key anywhere, clear your clipboard history if your system keeps one: on Windows, press Win+V and choose **Clear all**.

### Keep the key safe

- **Anyone with your key can spend on your account.** Never put the key in a chat, an e-mail, a shared document or code.
- **If it may have leaked,** delete it on RunningHub and make a new one.

## The plugin

**fo-runninghub** runs FilmOpen's ComfyUI workflows on RunningHub. [Installing plugins](/docs/guides/plugin-packages/) explains installing and allowing one.

**Rendering.** Open something you can edit, choose **Render**, pick the **Model** and **RunningHub** under **Runs on**, and press **Render** once. A picture you edit is uploaded to RunningHub first, then one task is made and followed until it ends. **Stop** cancels a task that hasn't finished; one that has finished is kept, with what it cost. If RunningHub doesn't confirm the cancel, the render says so: the task may still finish and be charged.

**The workflow ID.** RunningHub asks for the ID of a saved workflow with each task, and FilmOpen sends one of RunningHub's own, so the plugin's **Workflow ID** setting stays empty. Only if your account refuses it does the render say: *RunningHub did not accept FilmOpen's workflow ID on your account. Save any workflow on RunningHub and paste its ID in Settings → Plugins → RunningHub.*

## If something goes wrong

- **The first render fails with RunningHub's words about the key:** the key may be mistyped or deleted. Save it again.
- **RunningHub did not accept FilmOpen's workflow ID:** set the **Workflow ID**, as above.
- **A render fails with RunningHub's own words:** they are shown as RunningHub gave them, such as a node or a file its check refused.
- **RunningHub isn't under Runs on:** turn on both the **ComfyUI** and the **RunningHub** plugins.
