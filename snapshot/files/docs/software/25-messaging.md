# Messaging

## 25. Messaging contracts and local history

### Translation language targets

`translationLanguages` holds Google's NMT codes and English language names, with their published spelling and aliases.
The device's default target is independent of the application's English-only locale. Chinese with script `Hant`, or
without a script and region `TW`, `HK` or `MO`, uses `zh-TW`; all other Chinese uses `zh-CN`. Otherwise an exact
`language-REGION` in the table wins, then the bare language code (`he` and `fil` included). An unknown language has
no default. This mapping is pure and makes no request.

Settings → General shows *Show messages in my language — Translate with Google*, the NMT language picker and
Google's mandatory disclaimer verbatim. The local switch defaults on with a supported device target, otherwise
off; enabling without a target opens the picker and cancellation leaves it off. A saved switch and exact target
override the device. Changes take effect for the session and persist both preferences; a failed write stays
inline as unsaved. Load/default, picker selection or cancellation, old and new choices, persistence outcome,
failure cause and elapsed time are logged. The application interface remains English and these settings make
no translation call or thread opening.

`MessagingRoutes` in `filmopen_state` is the inert-at-start seam for a film's threads. A thread is
`(projectId, type, tag)`, shared across versions and epochs; commentary has none. Installing a client
does not call the account or transport. `NoMessagingRoutes` refuses every call with
`messaging-routes-unavailable`, recording its start and refusal.

`AccountMessagingClient` implements the seven doors (the push's two in §25's *Android push*) with the session's bearer alone: send appends an
id/text/label; range returns untouched bytes and the three `messages-start`, `messages-end` and
`messages-size` headers; summary retains each film's project id, username, tag, name, ownership
and threads, including byte sizes, read marks and update times. It accepts summaries with or without
the legacy `groupId` field and does not retain that field; markRead returns the mark kept by the
website; socket prepares the native `wss` URI and upgrade headers without opening it. Send's 201 is fresh
and 200 a replay. Its `MessageLine` retains the complete open JSON object and the server's start/end
byte offsets. Every range header must be a non-negative integer; 416 remains `range-beyond`.

No token means no request. Token lookup and transport have no bound of the app's own: the website's Workers set no wall-clock limit while the client is connected, and a start line says `timeoutMs: none`. Refusals keep
the website's code/status; transport failures are `unreachable`, and wrong answer shapes are `malformed`.
Every website refusal logs the complete answer body decoded with `allowMalformed`, including an
HTML or malformed UTF-8 error outside the refusal envelope, beside its status, code and any `says`.
Nothing refreshes or retries. Each call logs its start and request values before credentials are attached, then
exactly one answered, refused, unreachable or malformed terminal event, with elapsed time and decision
reason. Bodies, text, labels and answers are logged whole; range text is decoded with `allowMalformed`
for diagnostics alone, with `partialTail` naming an incomplete final UTF-8 character. The returned bytes
are never decoded or changed. Bearers and headers never enter the log. No socket, fetch loop or UI is
started by this layer.

### Direct conversations and translation: the client

A direct conversation is one between two people outside any film, named by its lower-case UUID. Its doors on
`MessagingRoutes` are `openDirect(to, as)`, `answerDirect(directId, answer)`, `sendDirect(directId, id:, text:)`
(the conversation, then the line's replay id; no label),
`rangeDirect`, `markDirectRead`, `directSocket`, `blockDirect`, `unblockDirect` and `blocks()`; translation is
`translate(projectId, type, tag, line, to)` for a film's thread and `translateDirect(directId, line, to)`, each naming one
stored `MessageLine` by its id and byte bounds and `to`, a Google NMT code sent as written. Each is non-abstract and
refuses as `registerPush` does until a client is installed, its request and refusal logged with the values it was
given (for a translation, the line's id and byte bounds and the target, which is what the request sends), so a
stand-in that extends `NoMessagingRoutes` needs no change.

`AccountMessagingClient` sends them to `/v1/messaging/direct/…` and the film thread's `…/translations` through the
same request path as a film's doors: the bearer alone, the request logged whole before credentials, one terminal
event, the website's code and status passed through, no retry and no bound of the app's own. `directSocket`, like
`socket`, prepares the `wss` address and upgrade headers and makes no request. The answers are typed:
`MessagingOpened` (the conversation found or made, the caller's `state` — `waiting`, `request`, `accepted`, or
`rejected` for a request the caller rejected and may still accept — and `fresh` on 201), the kept answer's state,
`MessageSend` and `MessageRange` as a film's, `MessagingBlock` (the conversation, the person, the time) and
`MessageTranslation`, which keeps the website's whole answer as the sidecar line. `MessagingDirect` parses the
contract's direct summary row, and `MessagingPerson` the other person wherever an
answer names one; a key the contract requires, `null` or not, must be present.
`messagingRefusalText` gives every direct and translation code a sentence: `awaiting-answer` and `answer-first`
both read *waiting for a reply*, since a sender is never told a rejection from a wait; `no-such-direct` says only
that the conversation is not available; a refused target says translation is unavailable for that language.

### Local byte history

`filmopen_messaging` is a Flutter package with state, store and format dependencies. `MessageLog`
addresses one local thread file. `length()` is its current byte length (zero if absent); `append(bytes,
at: X)` checks X inside the file's queue and either appends those bytes untouched or throws
`MessageLogMismatch` with requested and actual positions. No line is dropped or rewritten.
`lines()` parses only complete LF-terminated lines, preserves every JSON key and calculates each
`MessageLine.start/end` from raw byte positions, with end just after LF. A partial tail stays on disk
and unparsed, including a split UTF-8 character. Bad complete lines are skipped and logged whole.

Every read and write uses the same process-wide queue keyed by file path and re-reads inside its
turn. Callers build each path one way only, from the format's messages name functions under the
film's `data/` folder, or for a direct conversation under the account folder's (below); the queue uses
the path as spelled. The log and outbox have separate paths.
No other process or background fetch writes these
files. A failed door logs its path, operation, stage, error and elapsed time, rethrows and releases the
queue. Start/step/read/append/mismatch diagnostics retain offsets and counts of parsed lines,
bad lines and ignored partial-tail bytes as applicable. Each bad line is logged whole once in its
`badLine` event. Read summaries do not repeat the payload already logged by the client's `answered`
line when a range arrives. No retry or repair occurs. On web, the stub logs and
refuses as unavailable without importing `dart:io`.

### Direct conversations on disk

A conversation between two people outside any film keeps its files in the account folder
`<app support>/messages/<account id>/data/`, per account since a device may hold several, and the
sandbox's `messages/<account id>/` where one is set. `directMessagesDirectory(accountId)` makes the
folder and its `data/` and answers the folder; an account id that is not a UUID's shape is refused,
since it names a folder. It logs `messages.folder`: its start, the two paths and whether each was found
or made, a refusal with its code, or a failure with its stage and error, each with the elapsed time;
on the web it logs and refuses. The files are `dm_<id>.messages.jsonl` and `dm_<id>.messages.outbox.jsonl`
(`directMessagesFileNameOf`, `directMessagesOutboxFileNameOf`), the id a UUID's shape; `dm` is no
entity type. Beside a thread file of either family its translations are
`<stem>.messages.translations.jsonl` (`messagesTranslationsFileNameOf`). All end in `.jsonl`, so the
loader and the project sync already leave them out. Nothing here deletes a local file.

### Local translation sidecar

`MessageTranslations` addresses a caller-supplied sidecar path beside a thread. Its `append(row)` logs the complete
website answer before calling `MessageLog.appendLine`, which selects the current length and writes the JSON line
inside one file turn, so concurrent appends through different instances both remain. The server-offset append is
unchanged. `read()` uses `MessageLog.lines()` and indexes answers by the exact `(id, to)` strings; the last physical
line wins. Rows without string `to` and `from` are logged whole and skipped, as are the reader's bad complete lines.
The read logs its path, every valid row and selection, the earlier offset a duplicate replaces and why, completion
or failure and elapsed time. File failures propagate with their stage and cause. Sidecars have no expiry, eviction
or cap; nothing calls a service or uploads them. Platforms without local files log and refuse both doors.

### Local account outbox

`MessageOutbox` keeps each waiting line's id, type, tag, label, text, account and UTC timestamp.
`add` keeps the caller's optional id, allocating a `newUsageId` only when absent, and appends one JSON line; `waiting(account)` gives only that account's
lines without a refusal code, in file order; `all()` includes other accounts and refused lines.
`refused(id, code)` retains the line with its code. `clear(id)` removes only the code, leaving the same
id waiting again; `remove(id)` removes the selected line. Account is local only and never a wire field.
A direct conversation's box is made with `direct: true`: `addDirect` writes `{id, text, account, at}`
and its reads require those four strings, as a project box's require its seven. Writing a row of the
other family is refused inside the file turn and logged as the door's failure, since a project box's
reads would skip a direct row.

Every door takes the same file queue as the log. Each change re-reads inside its turn; changes other
than add write a temp file ending `.tmp`, close it and rename it over the outbox. Malformed rows are
skipped for reading, logged whole with their raw bytes, and retained byte-for-byte when rewriting.
If the last row has no LF, add logs that framing decision and appends a separator before the new row,
without changing any existing byte; a successful add therefore remains an independently readable row.
Operation logs carry the whole changed/removed line, path, count left and elapsed time; reads carry
the requested account, counts by account, refusal codes, parsed/bad row counts and selected count;
a direct box's read also carries its rows whole, the selected ids and each excluded id with its reason
(another account, or refused with its code). Every outbox line carries its `family`.
The read-completion step also records counts, leaving each bad row whole only in its `badLine` event.
Start/step/failure
logs give the decision, file stage and error. A missing id is logged as unchanged. No line is moved to
another account, capped or expired. Failures propagate and release the queue; no retry or repair occurs.
The conditional web stub logs and refuses every door without importing `dart:io`.

### Raw history drain

The engine addresses local threads with the sealed `MessageThread`: `FilmThread(projectId, folder, type, tag)`
or `DirectThread(id, folder)`. Both compare by their whole address, so equal addresses join the same drain
and flush. Film paths and routes keep the entity group; direct paths use `dm_<id>` under the account folder's
`data/` and use the direct routes. `sendDirect(thread, text, id:)` queues a direct row without a label or a
summary entry. Each engine operation identifies its family and address in the log. The film host forwards
film changes as before; direct changes notify the host with their conversation and account folder.

The host addresses pages with the sealed `MessagingPlace`: `FilmPlace(folder, identity, type, tag)` or
`DirectPlace(folder, id)`, each equal by its whole address. Local notifications use the corresponding
`FilmChange(folder, type, tag)` and `DirectChange(folder, id)` cases of `MessagingChange`.
History and outbox paths switch on that family; direct sends and resends use the engine's direct thread.
The film's Messages tab and unread preview accept only a film address, and a direct change cannot reread
a film tab. Address diagnostics carry `family` and the fields belonging to it.

`MessageSync.fetch` starts at the local history's byte length, checks the served start, and appends
the untouched bytes. While the served end is below the object size it immediately requests the next
range; no polling occurs. One fetch runs per local thread: another call joins it and asks for one
follow-up pass. An empty range or `MessageLogMismatch` ends the pass. All refusals log their code;
404 `no-such-messaging` removes the film from the in-memory summary and notifies the caller without
deleting the local file. A later summary may restore it. Neither mismatch nor 416 causes a repair.
For a direct thread, the visibility refusal is 404 `no-such-direct`: it drops that conversation from
memory and ends its drain. Catch-up skips its remaining flush work in that pass. On a direct flush the
same refusal records the row's code, drops the conversation and ends the pass. All history and outbox
files remain. A family's other 404 codes leave a row waiting and do not change membership. Direct 409s,
like film 409s, retain a refused row until an explicit resend clears its code; there is no automatic resend.
Both families log stale visibility answers with their revisions and retain fresh lifecycle membership.
Unexpected file failures log their stage and propagate. Fetch diagnostics carry offsets, range and
byte counts and elapsed time; the client's answered event already holds the payload.

### Sending and flushing

`MessageSync.send` refuses without writing when nobody is signed in; otherwise it adds the local
account's line then flushes. Its optional id passes unchanged through the host and outbox to the wire.
The broadcast `accepted` stream emits the accepted id before outbox removal and history fetching; it retains no events.
The host exposes that stream. Each local thread has one sequential flush; overlapping calls join it.
Every line re-reads the signed-in account immediately before the client obtains its bearer. The
narrow change between that read and bearer lookup is accepted. After an HTTP answer the account
is read again; if different, the line stays refused as `account-changed`, with both ids, status and
whether the answer accepted the line logged. An answer without status leaves it waiting instead.
Success removes the outbox row and fetches history. 400, 402, 409, 413 and 415 keep the row refused;
404 `no-such-messaging` does too and marks the film left. Other failures, including 401, 403, 5xx,
unreachable, missing token and malformed answers, retain a waiting row and stop the pass. A later
flush never sends a refused row. `resend(thread, id)` clears only its code before flushing. Other
accounts' lines remain local. Diagnostics record the per-line account and answer decision, waiting
and other-account counts, ids, offsets, refusal outcome and elapsed time. No retry is scheduled.
Joined flushes log the thread, current account and join decision. Engine failures use the flush
event's failed stage, keeping their diagnostics distinct from the local outbox's file failures.

### Summary catch-up

`summary()` returns both `films` and `direct` from one read. A website release that omits `direct` is read
as an empty direct list, with the reason logged; a present value must be a list of valid rows. The engine
replaces both lists in memory and notifies each family's callback. `clearSummary` empties both and notifies
both callbacks; `leftDirect(id)` drops only that conversation from memory and keeps every local file.

The optional synchronous `directFolder` door supplies the current account's local folder. An absent door
or null answer skips the direct pass and logs which reason applies. Otherwise catch-up drains each known
conversation from its current raw length, then flushes summarized and locally discovered direct outboxes,
including a first offline line whose conversation is absent from the summary. Each drain/flush logs the
family, conversation, folder, offsets or decision and elapsed time. A fresh summary may omit a conversation;
its history and outbox remain on disk. A direct drain grows only a known row's bytes and update time;
the newest author and text stay the summary's until another read. A missing row is skipped and logged.

`catchUp(reason)` joins a running catch-up and requests one further pass. Every pass reads the website
summary and replaces the films, threads, byte sizes and read marks in memory, notifying the caller.
Films are processed sequentially. The caller resolves `(projectId, owner/tag)` to an existing local
film folder; a film without one is skipped and logged, without creating a folder. Threads with more
server bytes than the local raw history are fetched; level threads make no range request. Unknown
types and tags are logged as supplied and skipped while the rest continue.

Each catch-up trigger receives its serving pass's summary outcome: null when the summary answered,
or its `MessagingRefused` with code and status. A trigger arriving during a pass requests one further
pass and receives that pass's outcome; several triggers waiting for it share the pass. An older answered
pass cannot hide a later refusal. Clearing the account refuses pending waiters as `account-changed`.
Summary refusals remain logged and leave the current lists unchanged; unexpected failures propagate.

After each film's drains, every summarized or locally discovered outbox thread is flushed. Discovery
lists `data/` behind the native/stub boundary and admits only filenames reproduced by the format's
messages-outbox grammar. Thus a first offline message is sent even if the summary has no thread for
it yet. `listDirectOutboxes` walks an account folder the same way and answers the ids of its
`dm_<uuid>` outboxes for the direct pass. Each listing logs its start with the folder
and family, each admitted thread, the entries skipped and why (not a file, not an outbox, a name the
grammar refuses), an absent `data/` as such, and its completion or failure with the stage and elapsed
time. A 404 removes the film from the current set and stops that film's remaining work; a later
summary may add it again. `clearSummary` empties the account-scoped memory and invalidates pending
or queued catch-ups on sign-out. Nothing is persisted beyond the existing history and outbox files.
Fetch/send membership refusals from before that clear are logged with both summary revisions and
leave the current film set unchanged; a send still retains its required outbox refusal.
Catch-up logs reasons, stages, counts, offsets, local/server decisions, skipped films and elapsed
time; the website client's answered event carries the summary payload. Triggers belong to the caller.
Further requested passes use reason `joined`; the join event retains the caller's original reason.
Completion counts completed drains as `fetched` and refused/mismatched drains as `refused`, retaining
the actual byte delta even when a later range fails. Engine failures log at error with their caught
stack; website refusals log at warning, so both survive the warning threshold.

### Desktop notice sockets

`MessagingSockets.start` reads the caller's existing summary and listens to connectivity only until
stop. Each summary film and direct conversation gets one native WebSocket, keyed by `(direct, id)` so the
families remain separate even at the same id. `start` seeds both sets left by the caller's catch-up.
`MessagingRoutes.socket` prepares film sockets and `directSocket` prepares direct ones.
Each `connectAll` opening batch asks for one global catch-up. A remote close asks for one new attempt
for that address and one global catch-up through the same single-flight door. Failure schedules nothing.
The film and direct summary callbacks close removed addresses and attempt only newly added ones; callbacks while stopped
do nothing. A current direct upgrade 404 calls `leftDirect` and ends that socket; a film 404 calls `left`.
App closes, including 404 and stop, make no attempt. Stop also clears both sets and
summary; an opening that completes after stop is closed by the app.
An asynchronous summary-removal batch rechecks the lifecycle and current family set before each close,
so a newer summary restoring an address keeps its still-open socket. Skipped stale closes are logged.

`connectivity_plus` supplies the default stream. Its first value is a baseline; a transition from no
connectivity to any closes and replaces open sockets once. Other changes do nothing. Stream errors
are logged without ending the listener. A source that fails after its listener was installed — the Linux
implementation without a system bus, whose asynchronous start throws past the subscription's error handler — is
caught by a zone around that subscription alone: `messaging.connectivity.unavailable` (warning: stage, type,
message and stack, platform, elapsed time since start, the decision *continue without connectivity events*) is
logged, the subscription is cancelled, and the sockets carry on without connectivity events; socket and
catch-up failures are not caught there. `messaging.socket.start` says `connectivity: watched`. Resume attempts only addresses without open sockets; an attempt
already in flight suppresses another. The caller does not start the sockets on a phone.
The web implementation refuses unavailable. No heartbeat, polling or retry timer exists.

Film messages notices carry project id, type, tag, size and id. Direct messages notices carry
`event: messages`, `directId`, `size` and `id`; `directId` must equal that socket's id, `id` must be a
string and `size` a non-negative integer. Known local threads fetch immediately. A direct notice builds
`DirectThread(id, folder)` using `sync.directFolder`; an absent folder door or unavailable folder is
logged with that reason and the notice is ignored. A direct state notice, `event: direct` and the same
`directId`, requests one global catch-up. My own reject or block closes the socket ordinarily; its one
reconnect's 404 ends it without inferring anything about the other person. Unknown types/tags, malformed
notices, cross-family and other frames are logged whole and ignored; extra notice keys are ignored.
Native upgrade refusals retain their status; their website code is unavailable. Socket lifecycle logs
carry family, project or direct id, reason, steps, close origin/code, status, frames, errors and elapsed time; prepared bearer
headers are never logged. The connector and connectivity stream are injectable for local stand-ins.

### The host and its triggers

The host's direct doors are `openDirect(to, as)`, `answer(id, answer)`, `block(id)`, `unblock(id)` and `blocks()`.
Opening uses the typed username directly and the chosen own name, normally the primary, with no public-name lookup.
`shownDirect` keeps the open answer, including `rejected`; a matching summary row replaces it, while an absent row
leaves it available. My own reject or block removes its row and closes that selected conversation before refreshing.
Each successful action asks one existing catch-up; the blocked-list read asks none. A refused or failed refresh is
reported even though an already answered action stays applied. A response for a different account is refused without
selecting its conversation. Sign-out and account changes forget the selection and answered marks.

`readDirectOf(id)` takes the greater of the direct row's `readBytes` and the account's answered `direct/<id>` mark.
`markRead` chooses the website door by address family and raises no local mark until its answer; stale account
answers are ignored. Direct rows and read positions are unavailable until the current account's summary answers,
including during account-change notifications. `unreadDirect` returns the direct rows past those marks; `unreadTotal` remains the film-thread
count. Direct actions log their start, whole inputs and answers, status or refusal, state changes, refresh decision,
failure stage and elapsed time through `messaging.host.direct`, `.shownDirect`, `.directChanged` and `.unreadDirect`.
Read diagnostics carry the family and conversation id through the existing `messaging.read` events.

`MessagingHost`, a `ChangeNotifier`, owns the application's one `MessageSync` and, on Windows, Linux and
macOS, its `MessagingSockets`; on a phone the sockets are never made. The application makes it off the
web, gives it to the pages as `messagingHostProvider` — null on the web and wherever a page is pumped
without it, where the Messages tab says to share the film — and attaches it after `AccountMessagingClient` is installed
on the account's session. The account it follows is the snapshot's account id while it is authenticated.

Every request follows an event; there is no timer. The first authenticated account after the start is
`launch`, a later one `signIn`; each runs one catch-up and then, on a desktop, starts the sockets from the
summary it left. A return to the foreground (`resume`) runs one catch-up and attempts the missing sockets;
on a desktop that is every return of the focus. A FilmOpen Cloud film opened (`filmOpened`) runs one
catch-up, so a shared film opened from the film list has its history at once; a re-read of the same film
does not. Nothing is joined at the open: a member is a member from the moment the account accepted the film's
invitation in *Open project* (§9.2), and until then the website sends the account no alert for the film and
leaves it out of the summary, so a pending film shows no unread mark under *Shared with me*. An *Invite* or a *Remove* that the website answered (`shared`, `unshared`, from
the Share dialog) runs one catch-up in the background, since sharing asks for no summary
of its own. Signed out, a trigger asks nothing. At sign-out a desktop stops its sockets, which empties the
summary, and a phone empties it; the summary is emptied as the stop begins, so a catch-up in flight stops at once, and
stops follow one another in order. Another account is a sign-out and then a sign-in, so the first account's summary is
gone before the second's is read, and the sockets start only for an account still signed in after its catch-up.

At sign-in the host asks its asynchronous account-folder door once, before catch-up. Concurrent triggers
share that answer. Sign-out or an account switch forgets it; a late answer from the previous account
cannot replace the current folder or ask its summary. A failed folder is logged with its stage and error;
the direct door remains null for that sign-in, so its pass is skipped while film catch-up continues.
The application supplies `directMessagesDirectory`; direct-set callbacks also reach the desktop sockets.
`NavIndex.messages` is 5, named `messages`; the film unread total remains unchanged.

Before each catch-up the host rebuilds its map from a film's FilmOpen Cloud identity, `<owner>/<tag>`, to
its folder: the manifests of the remembered projects whose `sync.target` is `filmopen`, and the open film's
own folder. Each unreadable manifest is passed over and logged with its error; a film whose folder is not
among them is skipped by the catch-up until it is opened again. No folder is made.

A message written while its film is not in the summary — offline since the start, not yet shared, or
left — is added to the thread's outbox under the signed-in account and nothing is sent;
the host then asks one catch-up (`sendOffSummary`), which reads the summary again and,
where the film is in it now, finds the outbox by listing and sends it; otherwise the
line waits for the next trigger. Signed out it is refused and nothing is written. The engine's
`onThreadChanged` — after a pass that appended bytes, whatever ended it, and at every outbox change — is
passed on to the pages with the thread it names; a new film set or account is passed on without one.
A drain that appended bytes — whatever ended it, a later range's refusal or failure included — first brings the
summary's size of its thread up to the position its ranges appended to — a thread the summary lacks is added, unread from its start — so that a line arriving over the socket
counts in the tab's and the film list's unread threads at once, with no summary asked; it is logged
`messaging.summary.grown {thread, before, length, decision: grown | added | kept | skipped, reason}`.
The host logs `messaging.host.made`, `.account`, `.trigger`, `.folders`, `.queued`, `.refused` (a signed-out send, at warning),
`.resend` (off the summary), `.stopped`, `.threadChanged` and `.failed`, with the account, the reason, each decision, the folder map whole and the
elapsed time.

### Unread threads, archiving and opening

`MessagingHost.unread` returns every known summary thread whose byte size exceeds its account's
monotonically known read position. Each `MessagingUnread` carries the film, identity, nullable local
folder, type, tag, bytes, read position and `updatedAt`; entries are newest first. Unknown thread
types or tags are skipped; `messaging.unread.unknown` logs the account and full unknown-thread values once when those inputs change, not on repeated getter reads. Signed out the list is empty. `unreadTotal` counts these threads
across all films, so several unread lines in one thread count once.

`archive(identity, type, tag)` marks that summary thread at its current byte size through the same
website-backed door as `markRead`. It needs no local folder. No local mark rises before the website
answers; an answer for another account is ignored. A position already reached needs no request.
`MessagingArchiveResult` is `archived`, `refused` with the existing code and optional HTTP status,
or `failed` with the exception's type and complete message. Signed out or without a summary film,
archive refuses without a request. `messagingRefusalText` gives sentences for unreachable service, missing sign-in, absent film, unreadable answer, permission and read-position refusals, and a generic sentence for an unknown code; full codes and answers stay in the operation log. An account change is said as a request change, for sends and marks alike. Refusals and failures keep the entry and count; another gesture
may ask again. There is no local-only archive or undo, and the conversation stays in its file.
`messaging.read.start` and `messaging.read` carry the thread, project id, account, end, known position,
`cause: shown | archive`, decision, answer or refusal/failure details, reason and elapsed time.

`openMessageThread` is the common opening path for an alert and the unread list. It catches up,
finds the film's existing folder, opens it where necessary, then navigates the entity or matching
record to its Messages tab. An absent folder shows the film list. A failed or superseded folder
open never navigates in another film; an absent record is reported in the log. An alert may name
the line to mark. `messaging.thread.open` records `from: push | list`, project, type, tag, optional
line id, catch-up, folder and navigation stages, decisions, errors, reasons and elapsed time.
The unread-list caller activates Project before opening, including when invoked from Settings.

### Android push

A phone holds no socket: each message sends the other members' Android devices a Firebase Cloud Messaging alert,
shown by Android itself (the film's name, *New message on* the object, data `event`, `projectId`, `type`, `tag`, `size`,
`id`); nothing runs while the app is closed. Its small icon is the brand mark in white on transparent
(`res/drawable-*/ic_notification.png`, the manifest's `com.google.firebase.messaging.default_notification_icon`),
since Android draws a notification icon from its alpha alone and the launcher icon's is a plain shape.
`MessagingPush`, on Android alone, makes Firebase after the first frame from the string resources the build sets from
`app/google-services.json` in the keys folder (without it, `messaging.push.unavailable` and nothing registered). It
**registers** the token (`PUT /v1/messaging/push/{deviceId}`, `{token, platform: android}`) each time the device's own
registration answers while signed in, and at each rotation, keeping no record of it; asks **leave to alert** once, at
the first opening of a film in the summary after either has registered it, never at sign-in; and on every way out
of a session — *Sign out*, a session expired or refused, one a launch found gone — **removes** it as a `SignOutTasks`
task run before the registration forgets the device: `DELETE` with the bearer while there is one, then the local token deleted whatever it
answered. An alert's **tap** — at start or from the background, once signed in and once per alert (Android hands a cold tap twice), or *Open* on the app's own message for
one arriving in front after a catch-up (`push`) — ignores data that is not a messages event, a UUID, a known type and a
valid tag. `MessagingPush.open` then calls `openMessageThread` with `from: push`, which catches up
(`pushTap`) and opens the thread with the named line marked. No log line holds
the token, only `tokenPresent` and `tokenBytes`; the lines are `messaging.push.*`, each step with its decision and time: the ask before
the system's dialog, an alert's title and body on every arrival, and a start that fails at the step it stopped at.

### The Messages tab

Every entity page has a last tab, *Messages*, and a record's page has *Details* and *Messages*. Whether a
film is shared is one answer, `filmShareStateOf(host, project)` (`messages_tab.dart`), which the tab and the
Share icon's ring (§9.4) both read: `not_cloud` with no host, no folder or a manifest that does not name
FilmOpen Cloud — the tab then says *Share this project to be able to chat about it.* alone and builds no
thread —; `unread` before the summary has been read; `shared` where the summary holds the film's identity;
`not_shared` where it has been read without it — the tab then keeps the history and the outbox rows it has,
with *Share this project to be able to chat about it.* in place of the composer, or that sentence alone where
it has none. On a film opened from a folder whose manifest names FilmOpen Cloud, with the host, its thread is the entity's type and tag, so every version and epoch of
an entity shares one; the film's own page is the project's thread. The tab shows the local history oldest
first and opens at the newest line. A line is a bubble no wider than three quarters of the list: the account's
own on the right in the theme's primary container color, without a sender; another person's on the left in
the highest surface container color, with the username above. The text can be selected and the time in the
device's zone is small inside the bubble. Text, time, clocks and controls use the foreground for their container color. A line named by an alert keeps its highlight. Keys this build does not know are ignored and never dropped. Below the lines are the thread's
outbox rows: the account's own waiting rows show a clock, labelled *Waiting to send* (`messages.waiting.<id>`); its refused ones say *Not sent:* and the
refusal's sentence, with *Send again*, which clears the code under the same id, and *Discard*, which asks
in place (*Discard this message? It will not be sent.*) and then removes the row from the outbox
(`MessagingHost.discard`: only the signed-in account's own refused row; another's, or a waiting one, is
refused and kept, logged `messaging.discard {thread, id, account, row, decision, reason}`); another
account's rows say they are sent when that account is signed in. All outbox rows are right-aligned bubbles.

The account's read names decide which history lines are its own, including its aliases. Before the names
are read, whether signed out, reading or failed, the viewer's own username decides. A names or viewer
change realigns the same in-memory lines without rereading files. Shown and reread diagnostics include
the own-line count and the compared names with their status. `messaging.tab.owners` logs a realignment's
viewer, names and status, the line counts on both sides before and after, its reason and elapsed time.

The composer is one box and *Send*. Enter sends and Shift+Enter is a new line; blank text sends nothing;
over the website's 4,000 UTF-8 bytes *Send* is disabled and a line under the box says so. Signed out the
box is disabled and says so on its own node; a disabled *Send* says why on its own: signed out, nothing written, too
long. The object's name, cut at a character boundary to 200 UTF-8 bytes, is sent as
the message's alert label. The box is emptied as the person sends and another message can be sent immediately.
The composer uses the shared prose editor with the open film's mention candidates and viewer. Typing `@` offers its objects; a chosen object is a chip, while the saved and sent text is canonical reference source. Sending commits the typed run before checking the source's UTF-8 byte length; returning unkept text also restores source. Enter in the composer sends, including while a typed mention chooser is open; Tab or ArrowDown moves into the shared chooser, and a candidate can be chosen there or by a tap. Shift+Enter remains a new line. Signed out, the box cannot be edited or focused and keeps its sign-in tooltip.

History and outbox text containing `@` use the same editor read-only, with chips opening their objects through the shared mention opener, logged from `messages`. Text without `@` remains selectable plain text. Plain and tagged message bodies use the same typography. The candidate source belongs only to the matching open film and updates for its project or viewer without changing saved source. A token without a matching candidate is plain text in its original source spelling (§9.8); another open film never supplies its names or pictures. Search reads the words as drawn: escaped literal at signs become `@`, resolved mentions use their current chip names, and unresolved mentions keep their source spelling. Preview text follows the same rule with candidates from the matching open film alone. The wire and alert bodies keep canonical source. `messaging.tab.mentions` logs each binding or editability change at its start and completion with the thread, matching film, open film, viewer, source, editability, reason and elapsed time; a failure is logged and rethrown. Chooser actions use `prose.mention.*` with `box: messages.text`; opening uses `mention.open.start`, `mention.open` and navigation's own events.

At the press the tab allocates the id and holds the row, even before its first file read completes. Reading an own waiting outbox row also holds it, including one queued before this visit, unless history already contains its id. Refused rows and another account’s rows are not newly held by a read.
The held row shows its clock until the acceptance stream names its id, then stays without a clock until history contains that id.
History and outbox observations show it once, in press order. A refused outbox row supplies its current contents; when that row is removed without acceptance, the held copy is dropped too, so Discard cannot revive it.
Leaving the tab or changing its place drops held rows; queue failure drops the unkept row and returns its text.
`messaging.tab.held`, `.heldAccepted` and `.heldReleased` log the id, thread, decision and elapsed time since the press or first waiting-row read;
shown/reread diagnostics include held and released ids and the pending display order. Waiting, refused and accepted rows retain their relative order until history replaces them. No timer expires a held row. A valid Send moves the list to its newest edge after the pressed row is laid out, logging `messaging.tab.scroll` with the id, offsets, outcome and elapsed time. Incoming notices retain the current scroll.
A send that fails names its phase (`MessageSendFailed`), which the engine knows
by whether the website accepted the line. **`queue`**: the outbox could not keep it; the text goes back, before anything
typed since, with *The message could not be kept on this device.* **`post`**: kept, but not accepted — a throw before
the website answered; the box stays empty and nothing more is said, since the line's clock shows that it waits.
A website refusal or an unreachable answer is no failure of the send at all: the row keeps it, *Not sent:* with the
website's refusal sentence or a waiting clock. **`save`**: accepted (200 or 201), but the outbox removal, the fetch or the history
write after it failed; the box stays empty, with *Sent, but this device couldn't save the conversation. It will catch
up when the app syncs.* The same holds for *Send again*, whose line is always kept: `post` or `save`. A
flush sends the oldest waiting line first, so a `save` may be an older line's, accepted before the one just written,
which then still waits; the sentence is true of the older line, and `messaging.send` logs both ids (`id`, `failedId`). A refusal before
the add (nobody signed in) is said as a `queue`; a failure the engine names no phase for keeps the box empty and claims
nothing. After a kept line's failure the tab reads the thread again; what that read answers — a newer read's overtaking
it, or its own failure, included — never changes the phase's sentence. A send's failure stands in for a read's under the
box until the next gesture. `messaging.send`, `messaging.outbox.flush` (`saveFailed`, `resendFailed`),
`messaging.tab.send` and `messaging.tab.resend` log the phase, the line's id and the error whole, and after a kept
line's failure what the read answered (`shown`, `failed`, `superseded`) and what the outbox held (`accepted`,
`refused`, `waiting`, `unknown`).

The tab reads the history and the outbox when it is shown and when the host notifies for its thread, and
never on a timer; of two overlapping reads the one started last wins. With nothing to show it says there
are no messages yet, inviting the first, when the film is in the summary; that messages are for a film shared with a
team when a summary has been read without it; and otherwise that there are none on this device yet. While the film is
not in the summary and is not that unshared case, one line above the box says it is not connected and that what is
written is sent later. A failed read says so in place, with no empty state beside it, until the next good read. The tab logs
`messaging.tab.shown`, `.reread`, `.send` (with each refused gesture's reason) and `.resend`.

A record's page — a render batch's, a comp's, an assistant session's or a render queue's
(`BatchDetail`) — on such a film has two tabs, *Details*, the page itself, and *Messages*, whose
thread is the record's type and id (`rd`, `cp`, `as`). The pending page with no record, and a batch
not found, have none. Two authors' records with one id share a thread. The tabs' ids are `details`
and `messages`.

### The read mark and the tab's count

A thread's read position is the greater of the summary's `readBytes` and the mark this device last had
answered for it (`MessagingHost.readOf`), so it only rises: a later summary never lowers it. The marks are
held with the account that asked for them and cleared at every account change; an answer that arrives
after another account is signed in is ignored and logged `messaging.read.stale`. A received line is
marked read when its own row is in view: the newest received line's row, laid out and intersecting the
list's visible area — never the scroll offset alone, since the outbox's rows below it can fill the
screen with the list at its end. The tab checks after the frame that follows each read, each new film
set, account or mark the host announces, and each scroll; when the row is in view it marks the thread
read at that line's end (`markRead`), so a mark refused because the summary had not come yet is sent
when it comes. While the row is out of view — scrolled past, or below the fold behind outbox rows —
nothing is sent until it is scrolled into view. The tab is built when shown, which includes the moment
a drag towards it shows it. A mark at or below the known position, or for a film not in the summary,
sends nothing. A refused or failed mark is logged and asked again only at the next read or the next
time the row comes into view. `messaging.read` logs
the thread, the end, the known position, the decision (`sent`, `notNewer`, `notInView`, `noFilm`,
`refused`, `failed`), the answer and the time.

Entering the film list (*Open project…*) signed in asks one catch-up (`filmList`), and each FilmOpen
Cloud record's row — the account's own and those accepted under *Shared with me* alike — ends with how many of
its film's threads have bytes past their read position, from the summary, as it changes while the dialog is open
(`project.openDialog.unread`, logged whichever section shows the rows).

The tab's chat-bubbles icon carries a count after it, *(2)*: how many of the film's threads have bytes past
their read position, from the summary — the film list's count (`MessagingHost.unreadThreads`), so a thread
holding five new lines counts one, and another entity's thread counts too. It is shown only when there is
one or more and the film is in the summary, and counted again whenever the host notifies. The label stays the
tab's semantics first line, so the tab is still named `messages`. When the count arrives on the
selected tab, the tab is brought fully into the bar's view again (`browser.tab.reveal`). `messaging.unread` logs the count's
start and its done, once per change: the thread, the film, whether it is in the summary and each of its threads'
bytes and read position on both, the done adding the unread threads, the decision and its reason (`show`/`count`,
`hide`/`zero`, `hide`/`absentFilm`) and the elapsed time.
