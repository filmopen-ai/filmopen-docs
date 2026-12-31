---
title: Google AI Studio
description: "Google's Gemini models in FilmOpen through a Google AI Studio key: the free tier, the prices and how to make your key."
slug: docs/platforms/google
sidebar:
  label: Google AI Studio
  order: 6
lastUpdated: 2026-12-17
---

- [What it is and what FilmOpen uses it for](#what-it-is-and-what-filmopen-uses-it-for)
- [Pricing](#pricing)
- [FilmOpen credit](#filmopen-credit)
- [Create your own key](#create-your-own-key)
- [The plugin](#the-plugin)
- [If something goes wrong](#if-something-goes-wrong)

Implemented in plugin [`fo-google`](#the-plugin).

## What it is and what FilmOpen uses it for

Google makes the Gemini models. With a key from **Google AI Studio**, FilmOpen writes and reads text with Gemini, and makes and edits pictures with Nano Banana.

| Model | What it does in FilmOpen |
|---|---|
| Gemini 3.1 Pro | Writes prose, scenes and scripts, and can use tools |
| Gemini 3.8 Flash | Reads text and returns structured data |
| Gemini 4 Carbon, Gemini 4 Argon | Write prose, scenes and scripts, and can use tools: Carbon the strongest, Argon the faster and lighter |
| Nano Banana Pro and Nano Banana 2 | Make an image from a prompt, or edit one with reference images |

## Pricing

A Google AI Studio key can run on Google's **free tier** or on a **paid** one, once you turn on billing.

- **Free tier:** Gemini 3.8 Flash is free of charge within Google's limits. Your prompts and answers may be used to improve Google's products. Gemini 3.1 Pro, Gemini 4 Carbon, Gemini 4 Argon and the Nano Banana image models are not on the free tier.
- **Paid tier:** press **Set up billing** in AI Studio. New accounts prepay, with $5 the smallest purchase; credits expire after 12 months and can't be refunded. At a balance of zero, requests fail ([billing](https://ai.google.dev/gemini-api/docs/billing)).
- **A Google AI plan's credit:** the Developer Program gives Google AI Pro subscribers $10 a month of GenAI and Cloud credit, and Google AI Ultra subscribers $40 (20TB) or $100 (30TB), once you claim it ([plans](https://developers.google.com/program/plans-and-pricing)). On the usual *Prepay* billing, Google requires at least $5 of prepaid credit before that credit works on the Gemini API, and says the plan's credit is then used first. Monthly credits expire a year after they are granted ([benefits FAQ](https://developers.google.com/profile/help/benefits)). See [Use a Google AI plan's credit](#use-a-google-ai-plans-credit). What that credit covers is on Google's bill: FilmOpen records each call at Google's price and doesn't know whether the credit paid for it.

Paid prices ([pricing](https://ai.google.dev/gemini-api/docs/pricing)):

| Model | Price |
|---|---|
| Gemini 3.8 Flash | $0.75 per million tokens in, $3.75 out, until 31 December 2026; then $1.50 and $7.50 |
| Gemini 3.1 Pro | $2 per million tokens in, $12 out; above 200,000 input tokens, $4 and $18 |
| Gemini 4 Carbon, Gemini 4 Argon | Each $2 per million tokens in, $10 out, until 30 November 2026; then $4 and $20 |
| Nano Banana Pro | $0.134 an image at 1K or 2K, $0.24 at 4K |
| Nano Banana 2 | $0.045 an image at 0.5K, $0.067 at 1K, $0.101 at 2K, $0.151 at 4K |

Output prices include thinking tokens. Prices were checked on 9 November 2026. See Google's page for today's.

## FilmOpen credit

On FilmOpen credit, FilmOpen uses Google's Gemini API at generativelanguage.googleapis.com: generateContent, Interactions and its OpenAI-compatible chat, and your FilmOpen balance pays for it. While a call runs, FilmOpen holds an estimate of its price from your balance. When it finishes, FilmOpen charges what it actually cost, as below, rounded up once to the next cent, and lets go of the rest of the hold; a call that cost more than the hold is still charged what it cost. FilmOpen's commission is added when you top up, not to a call; the top-up page shows it before you pay.

FilmOpen's website accepts Google on credit, as this section describes, and the FilmOpen app uses it whenever you have no Google key of your own saved: writing with Gemini through the OpenAI-compatible chat, and Nano Banana pictures through generateContent.

**How each kind of call is charged**

- Gemini Omni 1.2 Flash through Interactions costs $1.50 per million input tokens, $9.00 per million text output tokens including thinking, and Google's published video output price per million video output tokens. *Exact: Google's published price.*
- Each call is charged the input, cached and output tokens Google reports, thinking tokens counted as output, at Google's published standard price for the model. A million input and output tokens cost $4.00 and $20.00 on Gemini 4 Argon, $4.00 and $20.00 on Gemini 4 Carbon, $2.00 and $12.00 on Gemini 3.1 Pro Preview, and $0.75 ($1.50 from 1 January 2027) and $3.75 ($7.50 from 1 January 2027) on Gemini 3.8 Flash. Flex is charged half these prices and Priority 1.8 times. A tier FilmOpen does not know is charged the ordinary prices, and FilmOpen is alerted. A model FilmOpen has no price for is charged nothing, and FilmOpen is alerted to add its price. If you stop a streamed answer before it finishes, or it is cut off before Google reports its usage, the charge is the whole hold. For a background Interaction, FilmOpen uses the finished answer on the operation that submitted it. Input, cached input, text including thinking, and output modalities take their published token prices. A failed job without usage is free. For an Interaction with a known model price, another finished result without usage or one still unread at close pays the reserved amount. *Exact: Google's published price.*
- For text models on both generateContent and OpenAI-compatible chat, cached tokens are split from input and charged at the model's published cached-input price. On Gemini 3.1 Pro Preview, a million uncached input, cached input and output tokens cost $2.00, $0.20 and $12.00. Above 200,000 input tokens, including tool-use prompt tokens on generateContent, they cost $4.00, $0.40 and $18.00. *Exact: Google's published price.*
- A picture made through generateContent is charged its input, text-output and image-output tokens at Google's published price: a million image-output tokens cost $120.00 on Gemini 3 Pro Image and $60.00 on Gemini 3.1 Flash Image. On the OpenAI-compatible chat, where Google does not report image tokens apart, a picture model is charged nothing, and FilmOpen is alerted. *Exact: Google's published price.*
- On Gemini 3 Pro Image, cached input tokens are split from input and charged $0.20 a million, a tenth of its input price of $2.00. Google's pricing page lists no cached price for this model; that is what FilmOpen was charged for cached input on 14 December 2026, on OpenRouter's bill for a call Google served. *Exact: Google's published price, except the cached rate, which is OpenRouter's bill for a call Google served.*
- On Gemini 3.1 Flash Image, cached input tokens are charged as ordinary input, at $0.50 a million. Google publishes no cached price for this model, and FilmOpen has not yet seen Google charge one, so that is FilmOpen's estimate. *FilmOpen's estimate, resting on the model's ordinary input price, since Google publishes no cached price for it.*
- A call that asks for Priority is held at the Priority price, and if Google answers that it served the call at Standard, it is charged the Standard price. *Exact: Google's published price.*

**Google's pages**

- **Prices:** [Google's pricing page](https://ai.google.dev/gemini-api/docs/pricing)
- **Limits:** [Google's limits page](https://ai.google.dev/gemini-api/docs/rate-limits)
- **Dashboard, for an account of your own:** [Google's dashboard](https://aistudio.google.com/billing)

**Limits on FilmOpen's key**

- **Requests and tokens a minute, and requests a day:** not yet verified. FilmOpen will measure this on its own key and update this page. FilmOpen does not queue or retry a request refused for its limits: Google's refusal reaches you as Google sent it. When Google refuses one of your calls on FilmOpen's key for too many requests, FilmOpen is alerted, once a day at most.

If you use your own Google key, Google bills you directly and FilmOpen charges nothing. Google Search and Google Maps grounding are not offered on credit.

FilmOpen can hold a second Google key. When it has one and Google refuses FilmOpen's first key as not valid, FilmOpen sends the same request once more with the second key: a call through the OpenAI-compatible chat or generateContent, or a read of the list of models. An answer that has started to stream is not sent again. Any other refusal is not sent again: it reaches you as Google sent it. A call is charged once, whichever key served it.

## Create your own key

These steps make a Google AI Studio key and put it into FilmOpen. The screenshots were taken on 9 November 2026 on an account with a Google AI Ultra plan, with personal details blacked out. That account already had billing, so the *Set up billing* screens aren't shown, nor the screen straight after paying.

### Before you start

You need a Google account, in a [country where the Gemini API is offered](https://ai.google.dev/gemini-api/docs/available-regions). For the free tier that is all; for Gemini 3.1 Pro and Nano Banana you also need a billing account.

### Create an account

There is no separate account: you sign in to Google AI Studio with your Google account. New users are given a default Google Cloud project and a key once they accept the terms ([API keys](https://ai.google.dev/gemini-api/docs/api-key)).

### Add money

Skip this for the free tier. For Gemini 3.1 Pro, Gemini 4, Nano Banana, or a plan's credit:

1. Press **Set up billing** on your key's row in AI Studio, and choose or add a billing account.
2. **Set a limit first.** In AI Studio, open **Spend**, press **Set spend cap**, enter the most this project may spend in a month, and press **Save**. Google marks the cap *Experimental*: usage pauses when it is reached, up to about ten minutes of further use can get through, and it resets on the first of each month. Google's page doesn't say whether usage paid by a plan's credit counts toward it.

   ![Google AI Studio's Gemini API Spend page: a Monthly spend cap marked Experimental with its amount blacked out, the Set spend cap button, and a banner saying prepay credits are depleted](./google/money-1.png)

   ![The Set Gemini API spend cap dialog: an empty amount box, with Cancel and Save](./google/money-2.png)

3. Open **Billing** and press **Buy credits**. Nothing is charged yet. The page says **Prepay** and **Auto-reload: Off**.

   ![Google AI Studio's Gemini API Billing page: a yellow warning that a credit balance above $0 is required, Prepay, Auto-reload Off, and the Buy credits link, with the account's details blacked out](./google/money-3.png)

4. **Google preselects $20. Choose $5** unless you want more: $5 is the smallest purchase, and the most you can hold is $5,000.

   ![The Buy credits window as it opens: payment method blacked out, the amounts $5, $20 selected, $100 and Other amount, and Auto-reload off but labelled Recommended](./google/money-4.png)

5. **Leave Auto-reload off.** It carries a green *Recommended* label, but it is the one setting that charges your card by itself. Check the payment method, then press **Pay now**. Credit can't be refunded and expires after 12 months.

   ![The Buy credits window with $5 selected, Auto-reload off, and the Cancel and Pay now buttons](./google/money-5.png)

6. Reload the **Billing** page. If it says *Failed to load data*, reload again. You should see the balance, **Auto-reload: Off**, one entry under **Transactions**, and the yellow warning gone.

   ![The Billing page after buying credit: Credit balance, Auto-reload Off, eligible GCP credits, and one transaction, with every amount blacked out](./google/money-6.png)

**What can charge your card,** as Google's [billing page](https://ai.google.dev/gemini-api/docs/billing) describes it: buying credits, each time you do it; auto-reload, if you turn it on; and other Google Cloud products on the same billing account, billed monthly. On Prepay, running out of balance stops the API with an error rather than charging your card. A small overrun can take your balance below zero, and comes off your next purchase. Check that your Billing page says **Prepay**: on Postpay you are billed monthly for what you use.

### Create a key

1. Open [Google AI Studio's key page](https://aistudio.google.com/apikey) and sign in with your Google account. The first time, accept the terms. With several Google accounts in one browser, check the account shown is the one you mean: each has its own keys.

   ![Google AI Studio's API Keys page: a Default Gemini API Key with its key blacked out, in the Default Gemini Project, on the free tier with a Set up billing link, and the Create API key button at the top right](./google/key-1.png)

2. If a key is listed already, you can use it. To make another, press **Create API key**, give it a name you will recognise, such as *FilmOpen*, choose the project, and press **Create key**.

   ![The Create a new key window: a Name your key box, Choose an imported project set to Default Gemini Project, and the Cancel and Create key buttons](./google/key-2.png)

3. Press the copy button on the key's row, and keep the key somewhere safe, such as a password manager, until you add it to FilmOpen. The row shows the key's project and its billing tier.

   ![The API Keys list: two keys blacked out, in the Default Gemini Project, each on My Billing Account at Tier 1, with a copy button at the start of the row's icons](./google/key-3.png)

### Add the key to FilmOpen

FilmOpen keeps your key on this device, encrypted in your operating system's credential store, for your user only. It never puts the key in a project or in its log, never shows it again apart from its last four characters, and sends it only to Google. Plugins run in FilmOpen's desktop app, so add the key there.

1. In FilmOpen, open **Settings**, choose **Plugins**, and press **Configure** on the **Google** row. If it isn't turned on yet, [install and allow it](/docs/guides/plugin-packages/#install-and-allow) first.
2. On the **Google AI Studio key** card, paste your key into the **API key** box and press **Save**. FilmOpen asks Google about the key before it saves anything, and the card says so while it waits. If what you pasted looks like another platform's key, a line under the box says so and *Save* asks first.
3. A green **Key was accepted** appears under the box, the box empties, and the card says **Verified on** the date, with the key's last four characters. FilmOpen saves no key Google did not accept.

   ![The Google AI Studio key card after Save: Verified on the date with the key's last four characters blacked out, the box empty, and a green Key was accepted line under it](./google/add-key-1.png)

**If the card says something else:**
- **Key is invalid:** Google refused the key, so nothing was saved and the box keeps it. Check that you copied all of it, or create a new key.
- **Could not check:** Google didn't answer in time, couldn't be reached, or answered with an error. Nothing was saved, and the box keeps the key: press **Save** again when the connection is back.
- **Saving this key could not be confirmed:** the box keeps the key. Press **Save** to try again, and if it keeps happening, restart FilmOpen.

**Save** checks the key with Google before it stores anything, without running a model. **Remove** takes the key out of FilmOpen after asking, and the key keeps working on Google until you delete it there.

After pasting a key anywhere, clear your clipboard history if your system keeps one: on Windows, press Win+V and choose **Clear all**.


### Keep the key safe

- **Anyone with your key can use your account's allowance or spend your credits.** Never put the key in a chat, an e-mail, a shared document or code.
- **If it may have leaked,** delete it on the key page and create a new one.

### Use a Google AI plan's credit

If you pay for Google AI Pro or Ultra, the plan includes a monthly credit for developers, which Google says pays for Gemini API calls, those made through your key included. Google doesn't switch it on for you: you claim it once, and on Prepay you also need at least $5 of prepaid credit (see [Add money](#add-money)).

![Google's Compare plans and benefits table: GenAI and Cloud developer credits, $10 per user per month with Google AI Pro, $40 for Google AI Ultra 20TB, $100 for Google AI Ultra 30TB](./google/credit-1.png)

1. Open [your Benefits page](https://me.developers.google.com/benefits), signed in with the Google account that pays for the plan. If it says **Join the program**, press it: standard membership is free. Then **reload the page**, since the credit may not appear until you do. If it says **Unlock Google AI Pro or Ultra**, reload, and check you are on the right account.

   ![Google Builders Hub: Build the future, with the Join the program button](./google/credit-2.png)

2. On the card named for your credit, choose your billing account under **Billing account**. If you have none, create one first in AI Studio's **Billing** page.

   ![The Benefits page with its monthly Gen AI and Cloud credits card, the amount blacked out, not yet claimed, with a Billing account box, Always use this billing account, and an unavailable Apply button](./google/credit-3.png)

   ![The credit's card with the Billing account list open, showing My Billing Account](./google/credit-4.png)

3. Tick **Always use this billing account**, so each month's credit applies by itself; otherwise you come back and claim it every month. Press **Apply**. Claiming costs nothing.

   ![The credit's card with My Billing Account chosen, Always use this billing account ticked, and the Apply button ready](./google/credit-5.png)

4. The card now shows **Remaining balance** and a **Google Cloud Billing** button.

   ![The credit's card after Apply: Remaining balance, its amount blacked out, and the Google Cloud Billing button](./google/credit-6.png)

5. Open AI Studio's **Billing** page and reload it. It should say **$100 eligible GCP credits**, or $10 or $40 for your plan. The warning about a balance above $0 stays until you have bought your $5.

   ![The Billing page after claiming: eligible GCP credits beside the billing account, the yellow warning still shown, and the amounts blacked out](./google/credit-7.png)

Google's own words for the $5 rule, and for the plan's credit being used first:

![Google's billing documentation: the minimum purchase is $5 and the most is $5,000, and a note that Prepay users must buy Prepaid credits before they can use Cloud credits, which are then consumed first, and stop being consumed when the Prepay balance reaches $0](./google/money-7.png)

Google says that if your prepaid balance reaches $0, the plan's credit stops working on the API too. Your $5 expires after 12 months, so expect to buy another $5 about once a year. The credit is much smaller than the plan's price, and separate from what the plan gives you in the Gemini app. Your Google AI plan itself is changed or cancelled in your Google One settings.

## The plugin

**fo-google** gives FilmOpen Gemini for text and Nano Banana for pictures, on your AI Studio key. Turn the plugin on in **Settings → Plugins**; [Installing plugins](/docs/guides/plugin-packages/) explains installing and allowing one. Its page is opened with **Configure** on its row, and **Check** under **Can it work?** asks the platform about your key without making anything.

**Text.** The plugin streams Gemini's answer, shows its thoughts as notes, and can use tools. A request runs once, with no retry; the free tier's "too many requests" answer is shown as it comes.

**Pictures.** A render makes one picture. If Google refuses the picture for safety reasons you are told why, and the tokens you used are still counted. The seed is not applied, so a saved seed doesn't promise the same result again.

**Cost.** Usage records each call at Google's published price. Google's free-tier and subscriber credit are not recorded; what they cover is on Google's bill.

## If something goes wrong

- **"You do not have permission to create a key in this project":** ask whoever owns the Google Cloud project, or choose another.
- **Requests are refused for "too many requests":** you have reached the free tier's limit. Wait, or turn on billing.
- **Requests fail with payment needed, or you see "Prepay credits depleted":** your prepaid balance has reached zero, even if you have never bought any. Buy credits in AI Studio. Google says a plan's credit doesn't count until you have.
- **Gemini 3.1 Pro, Gemini 4 or Nano Banana is refused:** they need a billing account, since they aren't on the free tier.
- **FilmOpen says the key is invalid, or that it could not check it:** nothing was saved and the box keeps the key. See [Add the key to FilmOpen](#add-the-key-to-filmopen).
