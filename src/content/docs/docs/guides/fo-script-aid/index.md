---
title: "fo-script-aid: a screenwriting team"
description: "A screenwriting team of a showrunner, a story architect, a character developer, one actor per principal character, one screenwriter and independent reviewers."
editUrl: https://github.com/filmopen-ai/filmopen-docs/edit/dev/src/content/docs/docs/guides/fo-script-aid/index.md
sidebar:
  label: fo-script-aid
  order: 1
---

Plugin types: [Script Writers](../plugin-types/script-writers/).

**Script Aid** is the fuller of FilmOpen's two screenwriting plugins: a team that develops a story with you and writes the screenplay into the project. A run of a pilot costs about USD 40 at the measure taken when it was built, depending on your models. Its lighter sibling is [Script Aid Lite](../fo-script-aid-lite/).

## The team

A **showrunner**, a **story architect** and a **character developer** plan the story. **One actor per principal character** rehearses the key scenes, knowing only what that character knows at that point in the story. **One screenwriter** writes every scene. **Independent reviewers** read each scene: character, dialogue, dramaturgy, continuity and facts, the audience, and a blind judge.

All of the story's memory lives in your project, so you can leave and come back.

## Use it

1. [Install and allow](../plugin-packages/#install-and-allow) **Script Aid** in **Settings → Plugins**.
2. Open your project's **Workflow** tab. Each row runs one step on the project, folder or scene the tab is open on, with what you type into it.
3. Each step ends in a proposal. Review it and press **Apply**, or leave it.

Each step asks for a text model on a platform you have set up: see [the platforms](/docs/platforms/).

## Outline the Project, with the assistant

Script Aid also works through the AI assistant. **Outline the Project** develops your story with you in conversation, then writes its outline into the project. While it is new, the assistant lists it as **v2 Outline the Project**.

Tell it about your film in your own words, as long or as rough as you like. It reads your material the way a development editor would and gives you notes in rounds. It writes nothing until you say the story is ready. Then it writes the outline:

- the project's time periods, running time, storylines and the rules of its world;
- its characters, locations and props;
- its folders, at every level your kind of film has (episodes, arcs, sequences), down to the lowest, each told as beats;
- the story analysis that shows you the film as a timeline.

It stops before the scenes.

The rest of this page explains how it works, why, and what we found produces better outlines, so that the approach can be judged and improved.

## Why it works in stages

A model can be given everything at once, in one long set of instructions at the start of the chat: how to talk with the author, what to look for, and how to write every part of the outline. We built it that way first, and it worked less well than doing it in stages.

**By the time a long conversation reaches the writing, the writing instructions are far behind it.** A model remembers the conversation well, but it follows instructions it read forty turns earlier only loosely. Three things suffered:

- The lowest folders came out thin: a few sentences for twenty minutes of film.
- Details the author had described were summarised away.
- Checks the instructions asked for were skipped.

So the work is split into three stages, and the writing itself into steps:

1. **First read.** A short critique: what works, and the few problems that would hurt the film most. Then a question: go deeper before outlining, or outline it as it stands?
2. **Development.** Rounds of notes and answers, for as long as the author wants. The chat begins with only the instructions for this conversation.
3. **Writing.** When the story is ready, the model asks for the instructions of one writing step at a time: plan, project, characters, places, folders, labels, review. Each step's instructions are the last thing the model reads before it writes that part.

Two more things travel with every writing step.

**The ledger.** The model carries four lists from the conversation into every step, and each step repeats them back to it as rules:

- what the author keeps open on purpose;
- what an answer replaced;
- which notes the author left unanswered;
- what the author described in their own words: each scene, action, device, comparison, image and line.

So what was decided in the conversation is in front of the model at the moment it writes each part, not forty turns back.

**Counting by code.** Each step's answer carries checks that code counts from the project as it stands:

- the periods declared, and the ones actually used;
- each principal's age in each period;
- beats and words for each folder's running time;
- beats that name no place, or end on a comment instead of an event;
- labels used only once.

A model is good at judging and poor at counting, so code counts and the model judges.

We gave the same author material to the all-at-once instructions and to the staged ones. A stand-in for the author answered only what the model asked. The conversation was about as good either way, but the staged outlines were better:

- **Denser:** 16 to 18 words of beats per minute of film, against 11 to 13.
- **No thin folders, or almost none:** the all-at-once outlines left two thirds or more of their folders thin.
- **Labels:** the staged outlines had shared labels to filter by; the all-at-once ones had none.

The staged chat also usually asked the author what an open ending was for, which the all-at-once chat never did.

## The pieces of the instructions

The instructions are put together from parts. Each one asks for one thing.

| Part | When the model reads it | What it asks for |
|---|---|---|
| **The task** | At the start | Help the author develop the film, then write its outline from their material, keeping what the project already holds. |
| **Working with the person** | At the start | How to be a development editor: candid, never cruel, there to help the author make *their* film. It sets out the three stages, the first read, how to lead the conversation and read the author's engagement, the short lists to restate after each round, and how to treat what the author keeps open. |
| **What to look for** and **how to give a note** | At the start | What to check, largest first: premise, cause and effect, plot holes, characters, theme, the audience's experience, exposition, what the genre demands, and continuity. Then how to give a note: start with what works, name the problem before a solution, ask where the answer may already be in the writer's head, offer one or two ways with what each costs, and say how sure you are. |
| **Plan** | When the story is ready | What the outline needs before the writing starts: the title, the kind, the episodes and running time, the periods, each principal's age in each period, the state of each company and office in each period, and the ending. Ask for anything missing in one message, then make the four lists. |
| **Project** and **structure** | First writing step | The time periods first, since everything is written for one of them; then the rules of the world, the storylines and the running time. The structure part fits the kind of film: a short, a feature, a mini-series or a series, fiction or documentary. |
| **Characters** | Next | A character bible at outline level: who each one is, what they want and need, how they change, and their age and look in each period they appear in. |
| **Places** | Next | Locations and props: each place a scene happens in or the story returns to, and each object the story turns on, as it looks in its own time. |
| **Folders** | Next | The author's own material first. Then the folders, one part at a time, each lowest folder with the beats its running time calls for, and the story analysis of each part. |
| **Labels** | Next | The author's filter words: a shared word, such as a place, a group or a motif, on every object it marks, so that typing `#word` finds them all together. |
| **Review** | Last | Go through the counted checks and fix each one with real content. Read back the ending and everything the kept-open items touch. Go through the author's described material, item by item. Then tell the author what was written, the working choices made for them, and what is still open. |

## Finding holes without closing what is open on purpose

The model is asked to find what is wrong with a story: plot holes, missing motives, a timeline that does not add up. A model told only to find holes treats everything unresolved as one. It then resolves an ambiguity the author meant, explains it away, or blends the options into one. But stories keep things open on purpose: what a character or a power truly wants, who is right, whether a choice was good, which way an ending goes.

So the instructions separate two kinds of open:

- **Open for the audience, on purpose.** This is a decision, and the model protects it.
- **Not decided yet by the author**, such as how one event leads to the next. This is a question: it is settled in development, or written down as a development question.

The model is told how to tell them apart and what to do with each.

**Notice the signs:** several possibilities laid out without a choice; traits that pull against each other; an ending that turns on a choice where every option costs something; an intention the material never states; the author's own "maybe", "or" and "we never find out".

**Ask; do not decide.** The model names what seems open and asks whether the film should settle it or keep it open to the end. Then it asks what the openness is for: what the audience should take away. That answer is the test for every later note on it.

**When the answer does not settle it,** because the author repeats the options or hands the question back, the model does not ask again in the same words. It says what it reads: what stays open, what that does for the audience, and what must stay true for it to work. It offers that as a working choice, for the author to correct.

**Once something is open on purpose, the model protects it.** It checks that every reading stays possible and every option stays a real choice to the end. It looks for where the story tips one way by accident, such as a scene that explains too much, a line that answers the question, or an option nobody sensible would take, and says how to restore the balance. It gives each side its strongest case.

**People stay complex.** A note that would make a character simpler, to make them clearer, has to say what that costs.

What is kept open travels into every writing step on the ledger. It is written into the rules of the project, or of the character it belongs to, as open on purpose, with what must stay true for each reading.

The model asks; it does not assume. In our tests it asked the author, in its own words, what viewers should be left arguing about after the last scene. The opposite test was a warm family drama with a happy ending, and there the model invented no ambiguity. As it said, it "wouldn't manufacture ambiguity in a story that promises a happy ending".

## Overcoming shallow folders

Each lowest folder must hold enough of the story that its scenes can be written from it alone. Several techniques work together.

**The running time is a decision, asked early.** In the first round of development, the model asks for the running time, the number of episodes and the periods, so that the story is developed at its real size. Each lowest folder then gets its minutes, and its beats and words are counted from them: about one beat for every two or three minutes, each beat a short paragraph.

**Events meet the count, not longer beats.** A beat is one new event with its own change. It opens with who does what, and where, naming the place. Its last sentence is something a character does, says or sees, never what the beat means or what it sets up; that goes into the folder's rules or its story analysis. A description, a montage's commentary or a note to the writer is never a beat of its own.

**The author's material goes in first.** Before any folder is written, each scene, action, device and line the author described goes into the beat where it happens, in their terms, with their lines quoted. A detailed set piece retold from memory forty turns later loses its steps; placed first, it keeps them.

**One part at a time.** Each part of the film is written whole, with every folder inside it, before the next.

**The review adds events to thin folders.** A thin folder gets the events it lacks, as new beats. Where a folder truly holds less, it gives its minutes to the folders beside it. A paragraph is never cut in two to make two beats, and a beat is never padded with mood.

## Keeping the author's decisions

After each round of answers, the model starts its reply with short lists:

- what the answers settled;
- what they replaced, so that only the new version is ever written;
- what is kept open;
- which notes went unanswered, each named and either kept as a question or dropped with a reason;
- the checks: each new fact, such as an age, an office or a date, worked out in every period it touches.

When writing:

- A note the author approved in part is written as they left it.
- A note they declined leaves no trace.
- A note they did not answer goes into the development questions of the object where it will be decided, never into the outline as though it were settled.
- A fact the author stated is written as they stated it, and any doubt about it becomes a question.
- A suggestion the author never approved is saved nowhere.

## What is still hard

- **The author's most specific inventions.** A particular device, a comparison or the exact steps of a trick can still end up summarised in general words. The described list and the review's read-back reduce this, but they do not remove it.
- **A check met in form rather than in substance.** A model can satisfy a counted check without meeting its intent. For example, it may add a one-beat folder so that a period counts as used, where the period should have been removed. We write each check to be hard to meet in form alone.
- **Runs vary.** The same instructions on the same material give somewhat different outlines each time, so compare models over several runs, not one.
