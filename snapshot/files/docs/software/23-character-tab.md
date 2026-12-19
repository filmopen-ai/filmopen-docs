# The Character tab in 3D

## 23. A character's figure in clay — `filmopen_stage_ui`

A character's page has the tab *3D* (id `stage`) after *View/Edit*, as a location's and a prop's do (§22). On a
character it is `FigureTab` (`figure_tab.dart`): the figure seen from the front as clay draws it, its body, shape, colour,
stripe and face disc chosen, its height drawn as a bar at its left (§23.2). It reads the format through
`filmopen_stage`'s `readFigure` (§5.16) and writes nothing but through `patchEntity` (§7.5).

**A session, written at its checkpoint.** The tab stands in its page's `SessionDraftScope` (§6.14, §9.3): where the version is the viewer's, its gestures and typed card values are `patchEntity(buffered: true)` — taken into the version's draft as a keystroke, logged `stage.edit.buffered` with the values they put there, written at the draft's one-minute checkpoint and at once when the tab, the entity or the app is left — and the tab reads its draft again each time it changes (`StageDraftFollower`). Each figure value chosen is buffered.

### 23.1 What the tab reads

**The effective read.** The tab reads the character as the Location tab reads a location (§22.1): the version on screen
as its own chain at its own epoch — the base on the base epoch, the overlay on an epoch — with its open draft, where a
form holds one, standing in for its stored content. So an epoch whose overlay changes only a description still shows
the base's body, height and colour, and a version that is not the one in use shows its own.

**The figures record.** `assets/figures/figures.json`, bundled as metadata — each body's measurements keyed by its token
(`infant`, `child`, `light`, `medium`, `heavy`), never a figure — is loaded once as the tab opens and logged
(`stage.figure.record.start`, then `.ok` with its size and bodies or `.refused` with the stage that failed — the load,
the decoding or the shape —, the original message and, past the load, the record's text).

**The values** are `readFigure`'s (Project Specification §10.5): the body is `figure.body`, else *medium*; the height is
`appearance.height_cm` where it is a number above zero, else the record's `rest_height_m` for the body, else — for a
body the record does not hold — the medium body's, said so; the style
is the project file of record's `figure_style`, *Capsules* where absent or of another value; the shape is the
character's `figure.shape`, else that style; the colour is `figure.color` and the stripe `figure.stripe_color`, each
else the character's **default pair** (§5.16) — its index the character's place among the project's character tags,
sorted — which the pull-downs show as chosen, writing nothing; the face disc is `figure.face`, else on for a capsule
and off for a mannequin. The tab opens with
`stage.figure.open` and reads again whenever the version, the project or the viewer changes, each with the inputs whole, every decision — each value with its source, `file`, `project` or `default` —, the
character tags and the default pair's index, the project file's stem and the stems the read came from;
`stage.figure.read` is logged only when the values read change.

### 23.2 What the tab draws

**One drawing.** What the pane is handed is `drawFigure` (`figure_draw.dart`): a `FigureRead`, a height, a position, a
turn and a pose (the standing pose where none) in, the clay values out — the primitives, the posed figures and their
bounds — so that a scene can draw each character as the tab does. It logs `stage.figure.draw.start` with the shape,
the colours, the face and the placement, the mannequin's trail below, and `stage.figure.draw` with the outcome, the
bands or slot colours, the decision taken over the stripe, the face disc's position, size and turn, and the time; a mannequin asked for without its loaded figure is `stage.figure.draw.refused` (`no_mannequin`) and an `ArgumentError`. The
tab draws each new set of values once.

**Capsules.** One pill at the figure's height, banded in its colour and its stripe colour — one colour where the
stripe is *None* —, with a white disc on the side it faces where *Face disc* is on (`clayCapsule`, §21), standing at
the origin unrotated, so it faces +Z. The pane is `ClayView` through `fittedView`'s
*Front*, fitted to the figure with a tenth to spare, looking along −Z at the face. Its backend opens when the tab first
draws it; where Flutter GPU does not start, the tab shows the reason given, as §22.1 says.

**Mannequins.** Where the character's shape is a mannequin, the build carries the mannequins of all five bodies
(`bundledFigureBodies`; each GLB bundled by name, its SHA-256 pinned by a test to the one recorded for it).
For one of those the tab loads `assets/figures/<body>.glb` once for the tab — the pane showing progress meanwhile —
and draws it in the body record's skeleton's standing pose (`evaluatePose`, base *standing*), at the origin unrotated,
so it faces +Z, slot 0 in the figure's colour and slot 1 in its stripe colour (the colour again where *None*), scaled uniformly to the height read over the body's `rest_height_m`; seen from
*Front* fitted to its posed joints, with a margin for the body, and to its height. Where *Face disc* is on, the
capsule's white unlit flattened sphere stands on its face: the head's length is the rest height above the rest
`head` joint, and the disc — 0.8 of that across, a quarter as deep — is centred 0.35 of it above the posed head joint and 0.8 of it ahead,
in the rest frame turned by the head's posed rotation relative to its rest, so it stays on the face as the head turns;
scaled and placed with the figure, and handed to `ClayView` as a primitive beside it. A skeleton without a `head` joint gets no disc, and `stage.figure.draw` says so. The figure is kept for the tab: a
new colour or height poses it again, a new body loads its own. The trail is logged: `stage.figure.mannequin.start
{stem, body, asset}`, then `.loaded {stem, body, asset, sha256, bytes, joints, ms}`, `.skeleton` (the body record's
skeleton read whole — the input record, the rest height, each joint's rest frame and any problem, with the time),
`.pose` (the standing evaluation whole) and `.drawn {stem, body, heightM, rest_height_m, scale, color, slot_colors,
bounds_half_m, ms}`. A refusal is `.refused` with its stage, code, error and time — `missing` (the asset could not be read), `load` (the backend did not open, Flutter
GPU not starting among the reasons, or the import failed; with the asset), or `pose` (the skeleton cannot be evaluated;
with its problems, the height and the rest height) —; the pane then draws nothing and says *The <body> mannequin could
not be drawn* with the reason given under it, and the refusal stands for the tab, not tried again. For a body the
build does not carry — none today — the pane would draw nothing and say *This build has no <body> mannequin yet*
(`stage.figure.mannequin.missing`), asking for no GLB; never a capsule in its place.

**No height.** Where neither the character nor the record gives a height, the pane draws nothing and says so.

**The height bar.** No line stands under the controls. Over the pane, at the figure's left, a vertical line runs from
its feet to its head with a short cap across each end, and the height in its middle, *166 cm*, in black on a white
patch, the same in both themes since the pane's sky is not the theme's (`stage.figure.height`): an overlay of the
view, not a 3D object, its ends the feet and the head through the fitted *Front* camera at the figure's middle depth, the line 24 px left of the figure's nearest left
edge and never nearer the pane's left than 32 px, so that its words stay on the pane. It takes no pointer. It is
logged `stage.figure.height {stem, cm, height_m, source, shape, body, label, pane, camera, bounds, feet, head, edge_x,
bar_x, reason, trigger, ms}` once per change of what it draws — one line, the computation being synchronous: `ms` its
time, `trigger` what changed since the last line (`open` for the tab's first, then `shape`, `body`, `resize` for the
pane's size, `height`, or `other`); a point behind the camera, not expected, draws no bar and logs
`stage.figure.height.refused` with the three projections whole, its trigger and its time. The height's source — Appearance, the body's record,
or the medium body's — is in the read's log (`stage.figure.open`, `.read`), not on the tab.

### 23.3 Body, shape, colour, stripe and face

Four pull-downs and a switch, in this order: *Body* (`stage.figure.body`) — *Infant*, *Child*, *Thin adult*,
*Medium adult*, *Heavy adult*, the tokens `infant`, `child`, `light`, `medium`, `heavy`; *Shape*
(`stage.figure.shape`) — *Capsule*, *Mannequin*; *Colour* (`stage.figure.color`) — the seven named colours of the
default pairs, each with its dot, stored as its `#rrggbb`; *Stripe* (`stage.figure.stripe`) — *None*, stored as the
word `none`, and the same seven; and *Face disc* (`stage.figure.face`), a switch. A colour or stripe of the file's own
outside the seven — written by hand or by the assistant — is shown as *Custom (#rrggbb)* and kept; choosing it again
writes nothing, whatever the case the file wrote it in (a colour is compared without its case, so `#C0392B` is kept as
written). A pull-down is as wide as its widest item where there is room, narrower with its words cut where
there is not. An agent sets any of them through `FieldRegistry` (`figure.body`, `figure.shape`, `figure.color`,
`figure.stripe_color`, `figure.face` — the words `true` and `false`) as the person's control does. Each choice is one
`patchEntity` of the **displayed file's own** `figure.<key>` and nothing else: its other keys — `poses` among them —
and what it inherits are kept, and a `figure` of another shape is refused, never written over; on an epoch's overlay
the key is written there, so its *None* stands over a base's stripe. It is **one write** (`writeFigure`,
`figure_write.dart`), the tab's and the Scene tab's card's alike (§24.3). Each write is logged from
`stage.figure.write.start` to `.ok`, `.unchanged` (the file already held it) or `.refused`, with the caller
(`caller`: `figureTab` or `scene`, the latter with the scene, the block, the thing, the overlay and the paths it
overrides, and why the drawing does or does not follow), the key, how it came
(`chosen` or `typed`), the text, the value read before and as it would be stored, the value the file held, the value written (on `.ok`
alone), the code, the
reason and the time — `readOnly`, `notListed` (a value that is none of the key's: a body of the five, a shape of the
two, a colour `#rrggbb`, a stripe `#rrggbb` or `none`, a face true or false; refused after its start and written
nowhere), `shape` (a `figure` of another shape) or the writer's own code. The last refusal stays inline in words above
the pane. On a version the viewer may not write all five are disabled with the reason as their tooltip, and no agent
door is registered.

For a capsule, *Body* sets the default height only: the pill's proportions are fixed, its radius 0.14 × its height
(§21).

The height is edited where it lives, the form's *Appearance*; the style on the project's page, *Default 3D* (§21).

**Not here:** poses, *Capture* and a choice of view.
