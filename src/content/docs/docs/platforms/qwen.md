---
title: Qwen Cloud
description: "Qwen Cloud's text, pictures, video, speech, voices designed from a description and voices cloned from a character's sample in FilmOpen: what they cost, on your own key or FilmOpen credit, and how to make your own key."
slug: docs/platforms/qwen
sidebar:
  label: Qwen Cloud
  order: 12
lastUpdated: 2027-01-01
---

- [What it is and what FilmOpen uses it for](#what-it-is-and-what-filmopen-uses-it-for)
- [Pricing](#pricing)
- [FilmOpen credit](#filmopen-credit)
- [Create your own key](#create-your-own-key)
- [The plugin](#the-plugin)
- [If something goes wrong](#if-something-goes-wrong)

Implemented in plugin [`fo-qwen`](#the-plugin).

## What it is and what FilmOpen uses it for

Qwen Cloud is Alibaba's own service for its Qwen and Wan models. FilmOpen uses it, on your own key or on FilmOpen credit, to write text and make pictures, video clips and spoken lines.

| Model | What it does in FilmOpen |
|---|---|
| Qwen4 Max, Qwen3.8 Flash | Write and read text for the assistant and the writers |
| Z-Image Turbo | Makes a picture from a prompt |
| Qwen-Image 3.0 | Makes a picture from a prompt |
| Qwen-Image 2.1 Turbo | Changes one to ten pictures as the prompt says |
| Wan 3.0 | Makes a shot from a prompt, a first frame, or a first and a last frame |
| HappyHorse 1.1 | Makes a shot from a prompt or a first frame |
| Qwen-Audio 3.1 TTS Flash | Speaks a line in one of its 70 voices, or in a character's own voice cloned on Qwen |
| Qwen-Audio 3.1 TTS Flash voice from a recording | Clones a character's voice sample into a voice of your Qwen account, or of FilmOpen's on credit |
| Qwen-Audio 3.1 TTS Next voice design | Designs a character's voice from a description and an audition line; the audition FilmOpen keeps is the voice |
| Qwen-Audio 3.1 TTS Next | Speaks a line, or a scene's lines together, from each character's kept audition |
| Fun-ASR | Hears a scene's take spoken by TTS Next, so that FilmOpen can cut it into each line's clip |

## Pricing

Qwen Cloud bills what you use to your account. These are the Singapore prices on Qwen's [model prices](https://docs.qwencloud.com/developer-guides/getting-started/model-prices) page, read on 17 November 2026 unless a row says otherwise:

| Model | Price |
|---|---|
| Qwen4 Max | $1.50 a million tokens in and $4.50 a million out, read on 1 January 2027 |
| Qwen3.8 Flash | $0.15 a million tokens in and $0.47 a million out, read on 1 January 2027 |
| Z-Image Turbo | $0.015 a picture |
| Qwen-Image 3.0 | $0.03 a picture |
| Qwen-Image 2.1 Turbo | $0.016 a picture made; the pictures you send aren't charged |
| Wan 3.0 | $0.035 a second at 480P, $0.07 at 720P, $0.14 at 1080P: a limited-time 30% off $0.05, $0.10 and $0.20 |
| HappyHorse 1.1 | $0.07 a second at 480P, $0.14 at 720P, $0.18 at 1080P |
| Qwen-Audio 3.1 TTS Flash | $0.23 a million tokens in and $1.87 a million out: about $0.0002 for a seven-second line, in its voices or a cloned one |
| Voice cloning | Free; a voice takes one of the account's 1,000 voice slots |
| Qwen-Audio 3.1 TTS Next | $0.93 a million tokens in and $1.87 a million out, read on 15 December 2026: about $0.003 for a voice's audition, $0.001 to $0.004 for a line, about $0.0034 for eight lines spoken together |
| Fun-ASR | $0.000035 a second of audio heard, read on 15 December 2026; Qwen's free monthly hours aren't counted in FilmOpen's estimate |

Qwen's answers say what each call used, such as pictures, seconds or tokens, but not what it cost, so FilmOpen's Usage records that use at these prices. A new account's free quota, and a price Qwen changes, aren't seen there: Qwen's console shows what you were actually billed.

## FilmOpen credit

On FilmOpen credit, FilmOpen uses Qwen Cloud's API in Singapore, at ap-southeast-1.maas.qwencloudapi.com, and your FilmOpen balance pays for it. While a call runs, FilmOpen holds an estimate of its price from your balance. When it finishes, FilmOpen charges what it actually cost, as below, rounded up once to the next cent, and lets go of the rest of the hold; a call that cost more than the hold is still charged what it cost. FilmOpen's commission is added when you top up, not to a call; the top-up page shows it before you pay.

**How each kind of call is charged**

- Text chats are charged for the tokens Qwen reports, at Qwen Cloud's published Singapore price for its International scope, less the discount the price page states. Thinking output, cache reads and cache writes are charged at their own published prices. When both price tables list a cache hit price, the model page's price takes precedence. If a dated model has no page of its own, FilmOpen looks for the exact snapshot heading on the parent model's page, then uses the pricing guide when the version section is missing. FilmOpen reuses a stored price for 24 hours. If the price page cannot be read, the last price stands and FilmOpen's team is told. If the cache price request fails, FilmOpen charges at the last stored price when available. Otherwise FilmOpen uses the prices it could read for that call alone. FilmOpen's team is told in either case. If the pages have no price for a model or for part of a call, FilmOpen charges nothing for it and alerts its team. The charge can differ from Qwen's own bill in three ways: Qwen gives a new account free tokens, a price can change within the day, and Qwen's bill decides which promotions apply. A known-price chat that finishes without usage, or a stream cut off before usage, pays the amount reserved. *Exact: Qwen Cloud's published price.*
- In a text chat with a published model price, each web search Qwen Cloud reports is charged $0.01 in addition to tokens, at [Qwen Cloud's Singapore International price](https://docs.qwencloud.com/developer-guides/getting-started/pricing#built-in-tools). *Exact: Qwen Cloud's published price.*
- The reported count can include searches that did not complete. Qwen Cloud bills only completed retrievals. FilmOpen has yet to compare the reported count with Qwen Cloud's bill. When a chat with a published model price requests web search and Qwen reports token usage without a search count, FilmOpen charges the tokens and alerts its team. Request the search count with `include_tool_usage: true`.
- A picture is charged by the picture at Qwen Cloud's Singapore price: $0.015 on Z-Image Turbo, $0.016 on Qwen-Image 2.1 Turbo and $0.03 on Qwen-Image 3.0. A model FilmOpen has no price for is charged nothing, and FilmOpen is alerted to add its price. A finished picture task is charged the reported image count at the price of the model named when submitted. A task still missing usage at close pays the reserved amount. *Exact: Qwen Cloud's published price.*
- A clip is charged the seconds Qwen Cloud reports at its Singapore price for the resolution, with the limited-time 30% off Wan that Qwen Cloud offers: a second of Wan 3.0 costs $0.035 at 480p, $0.07 at 720p and $0.14 at 1080p; of HappyHorse 1.1, text, picture or references to video, $0.07, $0.14 and $0.18. While a clip renders, FilmOpen holds its price from your balance; a clip you stop once Qwen Cloud has started it is charged that hold, and so is one FilmOpen cannot check when you end it, or whose cancel Qwen Cloud refuses. *Exact: Qwen Cloud's published price.*
- FilmOpen charges the reserved amount for a clip still open in its records, neither finished nor stopped by FilmOpen's deadline, including one you send as you close the app.
- A spoken line is charged the tokens Qwen Cloud reports: $0.23 a million input tokens and $1.87 a million output tokens on Qwen Audio 3.1 TTS Flash. Cloning a character's voice from a sample is free at Qwen Cloud, and FilmOpen charges nothing for it. *Exact: Qwen Cloud's published price.*
- Qwen-Audio 3.1 TTS Next and Fun-ASR are not yet in FilmOpen's credit price list, so this page has no FilmOpen credit price to give for them. Use your own Qwen key for them: Qwen bills you directly at its own prices in the table above, which is also what FilmOpen's estimate shows.
- Dictation through Qwen Cloud is charged the tokens it reports when each stretch of speech ends: $0.93 a million input tokens and $0.70 a million output tokens. *Exact: Qwen Cloud's published price.*

**Qwen Cloud's pages**

- **Prices:** [Qwen Cloud's pricing page](https://docs.qwencloud.com/developer-guides/getting-started/model-prices)
- **Limits:** [Qwen Cloud's limits page](https://docs.qwencloud.com/models/qwen-plus)
- **Dashboard, for an account of your own:** [Qwen Cloud's dashboard](https://www.qwencloud.com/)

**Limits on FilmOpen's key**

- **Requests and tokens a minute, and requests at once:** not yet verified: each model's page states its own limits, and FilmOpen's key has not been checked against them. FilmOpen will measure this on its own key and update this page. FilmOpen does not queue or retry a request refused for its limits: Qwen Cloud's refusal reaches you as Qwen Cloud sent it. When Qwen Cloud refuses one of your calls on FilmOpen's key for too many requests, FilmOpen is alerted, once a day at most. For a live dictation session, the alert is raised when Qwen Cloud refuses its start. It is not raised for a limit Qwen Cloud reports inside an open session, or for FilmOpen's own check or cancel of a task when you end it.

You can use FilmOpen credit instead of your own Qwen key: FilmOpen can run text chats and make pictures, video clips and spoken lines through Qwen Cloud on your balance, and keep a character's voice cloned from a sample, which is free: FilmOpen keeps that voice on its own Qwen account for you.

Qwen Cloud reports no price in its answers or usage export, so FilmOpen uses Qwen Cloud's published prices. For text chats the website reads them from Qwen Cloud's pages itself; for the other families FilmOpen updates them when Qwen Cloud's page changes.

With no Qwen key of your own saved, the plugin's page says **Ready on FilmOpen credit.** once you are signed in and have a balance; **Sign in to filmopen.ai to use FilmOpen credit.** or **FilmOpen credit: top up on filmopen.ai.** say what is missing. A key of your own wins: once you save one, FilmOpen uses it and Qwen bills you directly.

FilmOpen can hold a second Qwen Cloud key. When it has one and Qwen Cloud refuses FilmOpen's first key as not valid, FilmOpen sends the same call, the read or cancel of a task you end, or the start of a live dictation session once more with the second key; nothing sent inside an open session is sent again. Any other refusal is not sent again: a call's reaches you as Qwen Cloud sent it, and a refusal of FilmOpen's own read or cancel when you end a task ends that step as this section describes. A call is charged once, whichever key served it.

## Create your own key

These steps open a Qwen Cloud account of your own and put its key into FilmOpen. They were written from Qwen's pages on 17 November 2026, without the screens, so there are no screenshots.

### Create an account and a key

1. Open [Qwen Cloud](https://www.qwencloud.com/), sign up, and add a way to pay.
2. Make an API key as Qwen's [API key page](https://docs.qwencloud.com/api-reference/preparation/api-key) says, **in the Singapore region**, where the console opens. A key works only in the region it was made in, and FilmOpen sends to Singapore.
3. Copy the key, and keep it somewhere safe, such as a password manager, until you add it to FilmOpen. It starts with `sk-ws-`, or `sk-` for an older key. A Token Plan key (`sk-sp-`) works only on Qwen's Token Plan service, not here.

### Add the key to FilmOpen

FilmOpen keeps your key on this device, encrypted in your operating system's credential store, for your user only. It never puts the key in a project or in its log, never shows it again apart from its last four characters, and sends it only to Qwen Cloud. Plugins run in FilmOpen's desktop app, so add the key there.

1. In FilmOpen, open **Settings**, choose **Plugins**, and press **Configure** on the **Qwen Cloud** row. If it isn't turned on yet, [install and allow it](/docs/guides/plugin-packages/#install-and-allow) first.
2. On the **Qwen Cloud API key (Singapore)** card, paste your key into the **API key** box and press **Save**. Qwen has no way to check a key without making something, so the card says **FilmOpen cannot check Qwen Cloud keys, so Save keeps this one unchecked.** A wrong key shows at the first render.

**Remove** takes the key out of FilmOpen after asking, and the key keeps working on Qwen Cloud until you delete it there.

After pasting a key anywhere, clear your clipboard history if your system keeps one: on Windows, press Win+V and choose **Clear all**.

### Keep the key safe

- **Anyone with your key can spend on your account.** Never put the key in a chat, an e-mail, a shared document or code.
- **If it may have leaked,** delete it in Qwen's console and make a new one.

## The plugin

**fo-qwen** runs Qwen Cloud's text, pictures, video and speech from FilmOpen's catalogue. Turn the plugin on in **Settings → Plugins**; [Installing plugins](/docs/guides/plugin-packages/) explains installing and allowing one.

**Rendering.** Open something you can edit, choose **Render**, pick the **Model** and **Runs on**, check the price and press **Render** once. Pictures and speech come back in the same call. A clip is sent once and asked about every ten seconds until it ends; a clip stopped while it still waits in Qwen's queue is cancelled, and one already being made may still finish and be charged.

**What it sends for you.** Prompt rewriting is off and one picture is asked for, so the price is the one shown; clips have no watermark. Z-Image and HappyHorse take no seed.

**Voices.** Speech offers Qwen's 70 voices for the model in Singapore: 15 English, 4 multilingual and 51 in other languages.

**A character's own voice on Qwen.** Qwen offers two ways, on two models.

- **TTS Next: a voice designed from a description.** On **Qwen-Audio 3.1 TTS Next**, in Singapore, a voice is designed from a description of the speaker and an audition line, both of which the *Qwen TTS Next voice* writer can write from the character, its notes included. Qwen answers the audition as a short recording, and the recording you keep is the voice: keeping it sends nothing to Qwen and uses none of your account's voice slots. Every line in that voice is then spoken from the kept recording, sent with each call. The audition is written in the language the character's lines are written in, since TTS Next speaks a line in the language of its recording; an accent is described as that language spoken with an accent. TTS Next speaks English and Chinese.
- **TTS Next: a scene's lines together.** Rendering a scene's dialogue on TTS Next speaks its lines in one call, up to three speakers at once, so that each line follows the one before it. Qwen answers one recording for the whole exchange; FilmOpen has Qwen's **Fun-ASR**, on the same key, hear its words with their times, checks that every line was spoken as written and in order, and cuts the recording just before each line's first word into that line's clip. A take that left out or changed lines, or that came back in Qwen's stretched mode (slow, padded speech), is not used: the render fails with a message saying which, the take is paid, and you render the lines again as after any failed render. FilmOpen does not ask Qwen again within the same render. A line rendered on its own is one call, as before.
- **Flash: a voice cloned from a recording.** On **Qwen-Audio 3.1 TTS Flash** a character's voice is cloned from a sample, designed elsewhere, such as on ElevenLabs, or uploaded as a recording. Under the character's **Voice samples**, a sample kept on another platform offers **Keep with Qwen Cloud** while the character has no Qwen voice yet, with your Qwen key or without one; an uploaded recording offers **Use this recording**, where Qwen is one of the models. Either sends the sample once, whole, to be cloned: a WAV, MP3 or M4A recording of 5 to 60 seconds of clear speech, at most 10 MB, at 16 kHz or more. A sample FilmOpen knows to be outside the format, size or length bounds is refused before anything is sent, saying which bound; the sample rate, and a length FilmOpen hasn't measured, are Qwen's to check, and Qwen's refusal is shown in its own words. Qwen takes about 15 seconds to make the voice ready, and FilmOpen waits for it. Cloning is free. On your own key the voice is kept in your Qwen account until you delete it in Qwen's console; without one, FilmOpen keeps it on its own Qwen account and the question before the keep says so. Either way the character keeps its id beside its other platforms' voices, so its ElevenLabs voice stays as it was. A line of that character's dialogue then offers Qwen Cloud beside ElevenLabs, spoken in the clone at the usual speech price; Flash speaks one line at a time. FilmOpen keeps the id without the model's name that Qwen puts before it (`qwen-audio-3.1-tts-flash-`).

**Qwen and ElevenLabs side by side,** at list prices read on 17 November 2026 (TTS Next's on 15 December 2026), so you can render a line with each and compare:

| | Qwen Cloud (Singapore) | ElevenLabs |
|---|---|---|
| Voice design | On TTS Next, from a description: one audition, kept as the voice | From a description: up to three previews, one kept |
| Voice from a recording | Free; WAV, MP3 or M4A, 5 to 60 seconds, at most 10 MB | Not offered in FilmOpen |
| Speech | Flash: about $0.002 per 1,000 English characters, or $0.0014 a minute ($0.23 and $1.87 a million tokens in and out); TTS Next: $0.93 and $1.87 a million tokens, about $0.001 to $0.004 a line | $0.08 per 1,000 characters (v3 and v4; ElevenLabs' page, read 12 December 2026) |
| Kept voices | 1,000 an account, no expiry | 2 to 25 by plan |
| Dialogue in one call | On TTS Next, up to three voices, cut into lines by Fun-ASR; Flash speaks one line at a time | Yes, up to 2,000 characters and ten voices |
| Languages spoken | 67 on Flash; English and Chinese on TTS Next | 74 on v3 |
| FilmOpen credit | Offered for Flash speech and for a voice from a recording, kept on FilmOpen's account; TTS Next and Fun-ASR not yet in FilmOpen's credit price list | Offered |

Which sounds better is for your ear.

**Keeping results.** Qwen keeps what it makes for a limited time, a day for clips and speech, so keep what you want in your project.

## If something goes wrong

- **The first render says the key was refused:** the key may be from another region, a Token Plan key, or mistyped. Make a Singapore key and save it again.
- **A render fails with Qwen's own words:** they are shown as Qwen gave them, such as a prompt its content check refused.
- **A clip was stopped but still charged:** Qwen cancels only a clip still waiting in its queue.
- **A scene on TTS Next fails, saying Qwen answered in its stretched mode or a take that is not every line as written:** the take was paid but not used. Render the lines again, or render a line on its own.
- **Keeping a voice on Qwen (*Keep with Qwen Cloud*, or *Use this recording* with Qwen chosen) says Qwen did not deploy the voice:** Qwen refused the recording after taking it, for example for music, noise or another speaker in it. Try a cleaner sample of one voice.
