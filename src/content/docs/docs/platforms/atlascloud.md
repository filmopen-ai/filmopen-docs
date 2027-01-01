---
title: Atlas Cloud
description: "Atlas Cloud's image and video models in FilmOpen: what they cost, FilmOpen credit, and how to make your own key."
slug: docs/platforms/atlascloud
sidebar:
  label: Atlas Cloud
  order: 8
lastUpdated: 2026-12-17
---

- [What it is and what FilmOpen uses it for](#what-it-is-and-what-filmopen-uses-it-for)
- [Pricing](#pricing)
- [FilmOpen credit](#filmopen-credit)
- [Create your own key](#create-your-own-key)
- [The plugin](#the-plugin)
- [If something goes wrong](#if-something-goes-wrong)

Implemented in plugin [`fo-atlascloud`](#the-plugin).

## What it is and what FilmOpen uses it for

Atlas Cloud sells many makers' image and video models behind one account and one key. FilmOpen uses it to make pictures and video clips.

| Model | What it does in FilmOpen |
|---|---|
| Z-Image-Turbo | Makes an image from a prompt, one image at a time |
| Seedance 2.5 | Makes a shot from a prompt, reference images or a first frame |
| Kling 3.0 | Makes a shot from a prompt or a first frame |
| Wan 2.6 | Makes a shot from a first frame |
| Midjourney v8.2 | Makes four images from a prompt in one job |
| FLUX 3 | Makes an image from a prompt, or edits one with up to ten reference images; makes a shot from a prompt, a first frame, or a first and a last frame |
| Nano Banana 2.1, Grok Imagine Image 2.0 Developer, Luma Uni-1, MAI Image 2.6, Vega Image 1.5 Pro, Wan 2.7 Image and Cosmos 3 Super | Make an image from a prompt; Wan 2.7 also edits one with up to nine reference images |
| Grok Imagine Video 1.5 (Lite, and both Developer tiers), PixVerse V6 and C1, Vidu Q3 and Q4, Gemini Omni 1.2 Flash, Kling Video O3, HappyHorse 1.1 and Cosmos 3 Super | Make a shot from a prompt, a first frame, or a first and a last frame, as each model allows |

## Pricing

Atlas Cloud is prepaid: you top up, and what you use comes off your balance. The smallest top-up is $25 ([top up](https://www.atlascloud.ai/docs/billing/topup)). Purchases are final, and a failed task is not charged ([refunds](https://www.atlascloud.ai/docs/billing/refunds)).

| Model | Price |
|---|---|
| Z-Image-Turbo | $0.015 an image |
| Seedance 2.5 | About $0.14 a second at 480p, $0.30 at 720p, $0.59 at 1080p (Atlas's estimate from the video's tokens) |
| Kling 3.0 | $0.1071 a second (Standard), $0.1428 (Pro), $0.357 (4K), with sound on, Atlas's default |
| Wan 2.6 | $0.07 a second at 720p, $0.105 at 1080p |
| Midjourney v8.2 | $0.086 a job of four images |
| FLUX 3 | From $0.02255 an image (768 px square) to $0.4411 (4K); video $0.187 a second at 720p, $0.319 at 1080p |
| Nano Banana 2.1 | $0.018 an image at 1k on its Developer tier, $0.04 on the standard one |
| Other images | Grok Imagine Image 2.0 Developer from $0.021, Wan 2.7 $0.03 (Pro $0.075), MAI Image 2.6 Flash $0.04, Cosmos 3 Super $0.044, Ideogram 4 Turbo $0.008 (Quality $0.025), Kling Image 4.0 $0.057, Luma Uni-1 $0.04444 (Max $0.11), Vega Image 1.5 Pro from $0.067, MAI Image 2.6 $0.0792 |
| Other video | A second at the lowest resolution: Grok Imagine Video 1.5 Lite Developer $0.007, Vidu Q3 Turbo $0.034, PixVerse V6 $0.035 and C1 $0.04 with sound, Cosmos 3 Super $0.055, Gemini Omni 1.2 Flash $0.0596, HappyHorse 1.1 $0.07, Kling Video O3 $0.0952 with sound |

These are the prices in FilmOpen's catalogue, read on Atlas's pricing page on 25 and 29 October 2026, and the newer models on 18 November 2026. FilmOpen records what Atlas reports for a finished video, and the agreed quote for an image. See [Atlas's pricing](https://www.atlascloud.ai/pricing/models) for today's.

## FilmOpen credit

On FilmOpen credit, FilmOpen uses Atlas Cloud's API at api.atlascloud.ai, and your FilmOpen balance pays for it. While a call runs, FilmOpen holds an estimate of its price from your balance. When it finishes, FilmOpen charges what it actually cost, as below, rounded up once to the next cent, and lets go of the rest of the hold; a call that cost more than the hold is still charged what it cost. FilmOpen's commission is added when you top up, not to a call; the top-up page shows it before you pay.

**How each kind of call is charged**

- Before an image, clip or sound starts, FilmOpen asks Atlas Cloud to quote that exact request and holds the quote. If the quote cannot be read, FilmOpen holds its default estimate of half a dollar instead. When the generation finishes, FilmOpen charges the price Atlas Cloud reports for it; if it reports none and there was no quote, the generation is charged nothing, and FilmOpen is alerted. Stopping a generation that had no quote is charged nothing too, and FilmOpen is alerted. A request that is not a generation is charged the price Atlas Cloud reports, where it reports one, and otherwise nothing, and FilmOpen is alerted. *Exact: Atlas Cloud's own figure.*
- FilmOpen charges the reserved amount for a generation still open in its records, neither finished nor stopped by FilmOpen's deadline, including one you send as you close the app.
- If a finished generation reports no price but was quoted, FilmOpen charges Atlas Cloud's quote for it instead; this has not been seen yet. Stopping a quoted generation also charges its quote: Atlas Cloud cannot cancel one, and bills it. *FilmOpen's estimate, resting on Atlas Cloud's quote, since the generation reports no price of its own.*

**Atlas Cloud's pages**

- **Prices:** [Atlas Cloud's pricing page](https://www.atlascloud.ai/pricing/models)
- **Limits:** No Atlas Cloud page stating its limits has been read for this page yet.
- **Dashboard, for an account of your own:** [Atlas Cloud's dashboard](https://www.atlascloud.ai/console/usage-history)

**Limits on FilmOpen's key**

- **Requests at once and a minute:** not yet verified. FilmOpen will measure this on its own key and update this page. FilmOpen does not queue or retry a request refused for its limits: Atlas Cloud's refusal reaches you as Atlas Cloud sent it. When Atlas Cloud refuses one of your calls on FilmOpen's key for too many requests, FilmOpen is alerted, once a day at most.

You can use FilmOpen credit instead of your own Atlas Cloud key: FilmOpen can make images and video through Atlas Cloud on your balance.

With no Atlas Cloud key of your own saved, the plugin's page says **Ready on FilmOpen credit.** once you are signed in and have a balance; **Sign in to filmopen.ai to use FilmOpen credit.** or **FilmOpen credit: top up on filmopen.ai.** say what is missing. A key of your own wins: once you save one, FilmOpen uses it and Atlas Cloud bills you directly.

FilmOpen can hold a second Atlas Cloud key. When it has one and Atlas Cloud refuses FilmOpen's first key as not valid, FilmOpen sends the same request once more with the second key: any request FilmOpen accepts on credit, such as a generation you submit, a price calculation you ask Atlas Cloud for, or a read of a generation. FilmOpen's own quote of a generation's price, read before the generation is accepted, is sent with the first key alone: if that key is refused, the quote is not read and FilmOpen holds its default estimate, as above. Ending a generation sends Atlas Cloud nothing. Any other refusal is not sent again: it reaches you as Atlas Cloud sent it. A call is charged once, whichever key served it.

## Create your own key

These steps open an Atlas Cloud account of your own and put its key into FilmOpen. They were written from Atlas's pages on 9 November 2026, without an account, so there are no screenshots.

### Before you start

You need a Google or GitHub account, or an e-mail address, where Atlas sends a 6-digit code ([sign-in](https://www.atlascloud.ai/docs/account/sign-in)), and a way to pay at least $25: a credit or debit card, Alipay, WeChat Pay or cryptocurrency.

### Create an account

Open [Atlas Cloud's sign-in page](https://www.atlascloud.ai/login) and sign up.

### Add money

In the console, open **Billing** and top up at least $25 ([top up](https://www.atlascloud.ai/docs/billing/topup)). Purchases are final and can't be refunded.

### Create a key

1. Open the [API keys page](https://www.atlascloud.ai/console/api-keys) and create a key.
2. Give the key permission to read your account's balance, which FilmOpen's check uses.
3. Copy the key, and keep it somewhere safe, such as a password manager, until you add it to FilmOpen. The key starts with `apikey-`; a value starting `ak_` is only a public identifier.

### Add the key to FilmOpen

FilmOpen keeps your key on this device, encrypted in your operating system's credential store, for your user only. It never puts the key in a project or in its log, never shows it again apart from its last four characters, and sends it only to Atlas Cloud. Plugins run in FilmOpen's desktop app, so add the key there.

1. In FilmOpen, open **Settings**, choose **Plugins**, and press **Configure** on the **Atlas Cloud** row. If it isn't turned on yet, [install and allow it](/docs/guides/plugin-packages/#install-and-allow) first.
2. On the **Atlas Cloud key** card, paste your key into the **API key** box and press **Save**. FilmOpen asks Atlas Cloud about the key before it saves anything, and the card says so while it waits. If what you pasted doesn't start with `apikey-`, or it looks like another platform's key, a line under the box says so and *Save* asks first.
3. A green **Key was accepted** appears under the box, the box empties, and the card says **Verified on** the date, with the key's last four characters. FilmOpen saves no key Atlas Cloud did not accept.

**If the card says something else:**
- **Key is invalid:** Atlas Cloud refused the key, so nothing was saved and the box keeps it. Check that you copied all of it, or create a new key.
- **Could not check:** Atlas Cloud didn't answer in time, couldn't be reached, or answered with an error. Nothing was saved, and the box keeps the key: press **Save** again when the connection is back.
- **Saving this key could not be confirmed:** the box keeps the key. Press **Save** to try again, and if it keeps happening, restart FilmOpen.

**Save** checks the key with Atlas Cloud before it stores anything, without running a model. **Remove** takes the key out of FilmOpen after asking, and the key keeps working on Atlas Cloud until you delete it there.

After pasting a key anywhere, clear your clipboard history if your system keeps one: on Windows, press Win+V and choose **Clear all**.


### Keep the key safe

- **Anyone with your key can spend your balance.** Never put the key in a chat, an e-mail, a shared document or code.
- **If it may have leaked,** delete it on the API keys page and create a new one.

## The plugin

**fo-atlascloud** renders Atlas's images and video from FilmOpen's catalogue. Turn the plugin on in **Settings → Plugins**; [Installing plugins](/docs/guides/plugin-packages/) explains installing and allowing one. Its page is opened with **Configure** on its row, and **Check** under **Can it work?** asks the platform about your key without making anything.

**Rendering.** Open something you can edit, choose **Render**, pick the **Model** and **Runs on**, check the price and press **Render** once. FilmOpen sends a job once and fetches it until it ends. Atlas has no cancel: a stopped render may still finish and be charged. Seedance and Kling don't apply a seed.

**Sound.** The video models run at Atlas's default, sound on; there is no control for it in the render dialog yet.

**Keeping results.** Atlas keeps generated media only for a limited time, so keep what you want in your project.

**Cost.** For a finished video, Usage records the price Atlas reports. An image completes without one, so its cost is the agreed quote, marked as an estimate. Without either, the cost is unknown, never zero.

## If something goes wrong

- **A key is refused by Check though you copied it right:** it needs permission to read the balance. Atlas answers a key without it with a 403.
- **A render fails with a balance message:** top up in the console.
- **A render is stopped but still charged:** Atlas has no cancel, so a stopped job may still finish.
- **FilmOpen says the key is invalid, or that it could not check it:** nothing was saved and the box keeps the key. See [Add the key to FilmOpen](#add-the-key-to-filmopen).
