---
title: vLLM
description: "Use an open-weight text model through a vLLM server on your computer or a server you reach through a tunnel."
slug: docs/platforms/vllm
sidebar:
  label: vLLM
  order: 23
lastUpdated: 2026-12-16
---

- [What it is and what FilmOpen uses it for](#what-it-is-and-what-filmopen-uses-it-for)
- [Pricing](#pricing)
- [FilmOpen credit](#filmopen-credit)
- [Create your own key](#create-your-own-key)
- [The plugin](#the-plugin)
- [If something goes wrong](#if-something-goes-wrong)

Implemented in plugin [`fo-vllm`](#the-plugin).

## What it is and what FilmOpen uses it for

vLLM serves a language model through an OpenAI-compatible API. FilmOpen uses that server for writing, structured
text and the assistant's tool calls. Text streams into the answer; the model's reasoning and tool names provide
progress while it works.

The plugin offers Qwen3.8 27B and Qwen3.8 Flash-Next. The server must load the model you choose and serve it under
the matching name, `Qwen/Qwen3.8-27B` or `Qwen/Qwen3.8-Flash-Next`. Flash-Next uses NVIDIA's NVFP4 checkpoint,
declared under the NVIDIA Open Model License; the 27B checkpoint is Apache-2.0.

The catalogue describes the supplied extended-context recipes at 524,288 tokens, with YaRN extending the native
262,144. Starting a server without that extension does not give it the extended context. The supplied Flash-Next
recipe uses disk offload on one 96 GB Blackwell card, with the checkpoint on fast local disk. For server setup, see
vLLM's [OpenAI-compatible server documentation](https://docs.vllm.ai/en/latest/serving/openai_compatible_server.html).

## Pricing

FilmOpen records token usage without a price per call on this connection. You provide the computer or pay for a
server separately. Stopping a FilmOpen call does not shut down a server you started yourself.

## FilmOpen credit

This connection does not use FilmOpen credit. Configure a server you run or reach yourself.

## Create your own key

No API key is needed for this plugin's local connection. It uses the server address you configure. A server that
requires bearer authentication needs a different connection; this plugin's route sends no key.

## The plugin

1. Start vLLM with the model you want to use. FilmOpen connects to an existing server; this plugin does not start it.
2. Open **Settings → Plugins → vLLM**, configure and allow the plugin.
3. Set **vLLM address** to the server's API address, ending in `/v1`. The default is `http://127.0.0.1:8000/v1`.
   For a server elsewhere, tunnel its port to this computer and use the local address.
4. Press **Check** under **Can it work?**. Ready means the server identifies at least one loaded model; it does not
   promise that the particular model you choose is loaded.
5. Choose the matching text model under **Settings → Models**.

Each completion sends one request. The plugin does not repeat a failed request automatically. A call without an
output-token setting leaves that setting to the server. A failed answer retains usage already received; Stop keeps
its cancellation identity and a host refusal keeps its own reason.

## If something goes wrong

- **The server is not answering:** start it or your tunnel, and check the address ends in `/v1`.
- **There is no loaded model:** start the server with a model, then check again.
- **The server reports a model is missing:** choose the model it actually serves, or restart it with the matching
  model name. The readiness check alone does not change the model running there.
- **An answer is cut off or its tools cannot be decoded:** FilmOpen reports the failure and retains any token usage
  the server already sent. Read the reported server or decoding reason before asking again.
- **You pressed Stop:** the call is cancelled. The separately started server keeps running until you stop it yourself.
