---
title: ElevenLabs
description: "ElevenLabs' voices in FilmOpen: design a voice, have it speak, what it costs, FilmOpen credit, and how to make your own key."
slug: docs/platforms/elevenlabs
sidebar:
  label: ElevenLabs
  order: 7
lastUpdated: 2026-12-17
---

- [What it is and what FilmOpen uses it for](#what-it-is-and-what-filmopen-uses-it-for)
- [Pricing](#pricing)
- [FilmOpen credit](#filmopen-credit)
- [Create your own key](#create-your-own-key)
- [The plugin](#the-plugin)
- [If something goes wrong](#if-something-goes-wrong)

Implemented in plugin [`fo-elevenlabs`](#the-plugin).

## What it is and what FilmOpen uses it for

ElevenLabs makes speech models. FilmOpen uses it to design an original voice from a written description, keep that voice, and speak your lines with it.

| Model | What it does in FilmOpen |
|---|---|
| Voice Design v3 | Makes up to three voice previews from a description |
| Eleven v3 and v4 | Speak your words in a kept voice, as a WAV file |

## Pricing

ElevenLabs sells a monthly plan with an allowance of credits, and charges per use once that allowance is used ([plans](https://elevenlabs.io/pricing), [API pricing](https://elevenlabs.io/pricing/api)).

| Plan | Per month | Credits |
|---|---|---|
| Free | $0 | 10,000 |
| Starter | $6 | 30,000 |
| Creator | $22 | 121,000 |

Larger plans are on ElevenLabs' page. Starter is the first plan that lists a commercial licence.

- **Speech:** ElevenLabs' pricing page listed Eleven v3 at $0.08 per 1,000 characters on 9 November 2026. FilmOpen's own estimate before speaking still uses the catalogue's $0.10 from September for Eleven v3 and v4, so it may read high.
- **Voice Design:** ElevenLabs lists it with the plans; a preview uses credits.
- **Saving a voice** uses one of your plan's voice slots.
- **Pay as you go:** a prepaid dollar balance on top of a plan. Downgrading or cancelling a plan makes unused paid credits expire.

Prices were checked on 9 November 2026. See ElevenLabs' pages for today's.

## FilmOpen credit

On FilmOpen credit, FilmOpen uses ElevenLabs' API at api.elevenlabs.io, on FilmOpen's ElevenLabs account, and your FilmOpen balance pays for it. While a call runs, FilmOpen holds an estimate of its price from your balance. When it finishes, FilmOpen charges what it actually cost, as below, rounded up once to the next cent, and lets go of the rest of the hold; a call that cost more than the hold is still charged what it cost. FilmOpen's commission is added when you top up, not to a call; the top-up page shows it before you pay.

**How each kind of call is charged**

- Speech and dialogue are charged the characters of your text at ElevenLabs' published price for the model: $0.08 a thousand characters on Eleven v3, Eleven v4 and Multilingual v2, and $0.04 on Flash, Turbo, v4 Turbo and v3 Conversational. A model FilmOpen has no price for is charged nothing, and FilmOpen is alerted to add its price. *Exact: ElevenLabs' published price.*
- Designing a voice is charged $0.08 a thousand characters of the audition text you send with the request, FilmOpen's estimate: ElevenLabs publishes no price for it. A design whose text ElevenLabs generates itself, or that sends none, is charged nothing, and FilmOpen is alerted. Saving a designed voice is free, and so are adding, editing and deleting a voice when ElevenLabs reports no cost for it. *FilmOpen's estimate, resting on the length of the audition text, since ElevenLabs publishes no price for a design.*
- Sound effects and music are charged the length you ask for, at ElevenLabs' published price: $0.12 a minute of sound effects and $0.15 a minute of music. The audio ElevenLabs returns can be a little longer or shorter: three seconds of music asked for on 13 December 2026 came back about 2% longer, and three seconds were charged. Music asked for as a stream or with its composition details, and a sound effect or piece of music asked for without a length, are charged by ElevenLabs' credits, as below. *Exact: ElevenLabs' published price, for the length you ask for.*
- Speech to text is charged the length of the recording that ElevenLabs reports in its answer, at ElevenLabs' base price of $0.20 an hour. Non-empty key terms add $0.05 an hour and non-empty transcript editing adds $0.066 an hour, using ElevenLabs' pricing page. Detecting speaker roles adds no charge, and multichannel transcription uses the reported total duration once. If the answer reports no length, as when you ask ElevenLabs to send the transcript to a webhook, the call is charged nothing, and FilmOpen is alerted. *Exact: ElevenLabs' published price.*
- Calls priced by ElevenLabs' credit header, including voice changing, voice isolation and the sound effects and music just named, are charged $0.0001818 for each credit ElevenLabs reports. This estimate uses the rate on FilmOpen's Creator plan. Voice changing and voice isolation use about 660 credits (USD 0.12) per minute of recording sent. The provider reports whole credits, so the charge for those two operations can differ from that per-minute estimate by a cent. A call that reports no credits used is charged nothing. If ElevenLabs' answer reports no credits at all, FilmOpen is alerted too. *FilmOpen's estimate, resting on the credits ElevenLabs reports, since it publishes no price per credit for these calls.*

**ElevenLabs' pages**

- **Prices:** [ElevenLabs' pricing page](https://elevenlabs.io/pricing/api)
- **Limits:** [ElevenLabs' limits page](https://elevenlabs.io/docs/models#concurrency-and-priority)
- **Dashboard, for an account of your own:** [ElevenLabs' dashboard](https://elevenlabs.io/app/developers/analytics/usage)

**Limits on FilmOpen's key**

- **Requests at once, by kind of call**, on FilmOpen's key as observed on 13 December 2026: 5 for speech to speech, 2 for voice isolation and 20 for speech to text. FilmOpen does not queue or retry a request refused for its limits: ElevenLabs' refusal reaches you as ElevenLabs sent it. When ElevenLabs refuses one of your calls on FilmOpen's key, or FilmOpen's own keeping or remaking of a voice it holds for you, for too many requests at once or a minute, or over its daily limit, FilmOpen is alerted, once a day at most; a refusal because ElevenLabs itself is busy is not.
- **Requests at once for speech, sound effects and music:** not yet verified. FilmOpen will measure this on its own key and update this page. FilmOpen does not queue or retry a request refused for its limits: ElevenLabs' refusal reaches you as ElevenLabs sent it. When ElevenLabs refuses one of your calls on FilmOpen's key, or FilmOpen's own keeping or remaking of a voice it holds for you, for too many requests at once or a minute, or over its daily limit, FilmOpen is alerted, once a day at most; a refusal because ElevenLabs itself is busy is not.

You can use FilmOpen credit instead of your own ElevenLabs key: FilmOpen can design a voice, keep it and speak with it through ElevenLabs on your balance.

With no ElevenLabs key of your own saved, the plugin's page says **Ready on FilmOpen credit.** once you are signed in and have a balance; **Sign in to filmopen.ai to use FilmOpen credit.** or **FilmOpen credit: top up on filmopen.ai.** say what is missing. A key of your own wins: once you save one, FilmOpen uses it and ElevenLabs bills you directly. **A voice saved on credit is on FilmOpen's ElevenLabs account, not yours.**

FilmOpen can hold a second ElevenLabs key. When it has one and ElevenLabs refuses FilmOpen's first key as not valid, FilmOpen sends the same request once more with the second key: a call, FilmOpen's own requests that keep or remake a voice it holds for you, or that delete your voices when your account is deleted. Any other refusal is not sent again. A call is charged once, whichever key served it.

## Create your own key

These steps open an ElevenLabs account of your own and put its key into FilmOpen. They were written from ElevenLabs' pages on 9 November 2026, without an account, so there are no screenshots.

### Before you start

You need an e-mail address, or a Google or Apple account, and a card if you choose a paid plan.

### Create an account

Open [ElevenLabs' sign-up page](https://elevenlabs.io/app/sign-up) and create your account. Your plan's monthly credits begin there.

### Add money

Choose a plan on the [pricing page](https://elevenlabs.io/pricing), or add a pay-as-you-go balance. Starter is the first plan with a commercial licence.

### Create a key

1. Open [ElevenLabs' API keys page](https://elevenlabs.io/app/settings/api-keys).
2. Create a new key and give it a name you will recognise. You can limit what it may call, give it a credit quota, and set when it expires. Allow the speech and voice endpoints FilmOpen uses.
3. Copy the key, and keep it somewhere safe, such as a password manager, until you add it to FilmOpen.

### Add the key to FilmOpen

FilmOpen keeps your key on this device, encrypted in your operating system's credential store, for your user only. It never puts the key in a project or in its log, never shows it again apart from its last four characters, and sends it only to ElevenLabs. Plugins run in FilmOpen's desktop app, so add the key there.

1. In FilmOpen, open **Settings**, choose **Plugins**, and press **Configure** on the **ElevenLabs voices** row. If it isn't turned on yet, [install and allow it](/docs/guides/plugin-packages/#install-and-allow) first.
2. On the **ElevenLabs API key** card, paste your key into the **API key** box and press **Save**. FilmOpen asks ElevenLabs about the key before it saves anything, and the card says so while it waits. If what you pasted looks like another platform's key, a line under the box says so and *Save* asks first.
3. A green **Key was accepted** appears under the box, the box empties, and the card says **Verified on** the date, with the key's last four characters. FilmOpen saves no key ElevenLabs did not accept.

**If the card says something else:**
- **Key is invalid:** ElevenLabs refused the key, so nothing was saved and the box keeps it. Check that you copied all of it, or create a new key.
- **Could not check:** ElevenLabs didn't answer in time, couldn't be reached, or answered with an error. Nothing was saved, and the box keeps the key: press **Save** again when the connection is back.
- **Saving this key could not be confirmed:** the box keeps the key. Press **Save** to try again, and if it keeps happening, restart FilmOpen.

**Save** checks the key with ElevenLabs before it stores anything, without running a model. **Remove** takes the key out of FilmOpen after asking, and the key keeps working on ElevenLabs until you delete it there.

After pasting a key anywhere, clear your clipboard history if your system keeps one: on Windows, press Win+V and choose **Clear all**.


### Keep the key safe

- **Anyone with your key can spend your credits.** Never put the key in a chat, an e-mail, a shared document or code.
- **Give it a credit quota,** so a leaked key can spend only so much.
- **If it may have leaked,** delete it on the API keys page and create a new one.

## The plugin

**fo-elevenlabs** designs voices and speaks with them on one key. Turn the plugin on in **Settings → Plugins**; [Installing plugins](/docs/guides/plugin-packages/) explains installing and allowing one. Its page is opened with **Configure** on its row, and **Check** under **Can it work?** asks the platform about your key without making anything.

**Designing a voice.**
1. Open a character you can edit. Under **Voice samples**, use the add control and choose **Voice**. This opens **Generate voice**.
2. Enter a **Voice prompt** describing tone, apparent age, accent and pace, between 20 and 1,000 characters. **Audition text**, 100 to 1,000 characters, is optional.
3. Press **Generate voice** once, and listen to the previews (up to three). Under **Previews to audition**, choose **Use this voice**. In **Keep this voice?**, enter a name and press **Keep**. This saves a voice to your ElevenLabs account and uses a voice slot.

**Speaking.** After keeping a voice, use the add control under **Voice samples** and choose **Render**. Select the Eleven v3 or v4 speech model, enter **Words to say** (1 to 5,000 characters) and press **Render** once. You get a 24 kHz WAV.

Uploading a WAV or MP3 keeps a local reference sample. It does not clone that voice or send it to ElevenLabs. Cloning and streaming are not offered. Speech can't be repeated from a seed. Voice Design takes FilmOpen's seed, folding one above ElevenLabs' maximum into its range the same way each time, so a saved seed gives the same design.

**Identity and cost.** A preview's identity is temporary; a kept voice has a permanent one in your account. Copying a project doesn't give another account access to your voice. ElevenLabs' credits are not an exact dollar invoice, so a dollar cost that isn't known stays unknown in Usage, never zero. No paid request is repeated by itself, and a lost answer may have spent credits or created a voice: check your account before repeating it. If the provider kept the voice but FilmOpen couldn't save it, **Retry write** saves it without creating another.

## If something goes wrong

- **Previews or speech fail with a credits message:** your plan's allowance is used up. Add a balance, or wait for the next month.
- **"Keep" says your voice slots are full:** delete a voice on ElevenLabs, or move to a larger plan.
- **A kept voice doesn't speak on another account:** a voice belongs to the account that made it.
- **FilmOpen says the key is invalid, or that it could not check it:** nothing was saved and the box keeps the key. See [Add the key to FilmOpen](#add-the-key-to-filmopen).
