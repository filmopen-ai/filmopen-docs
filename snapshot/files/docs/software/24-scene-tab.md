# The Scene tab in 3D

## 24. A scene's blocks staged in clay — `filmopen_stage_ui`

A scene's page has the tab *3D* (id `stage`) after *View/Edit*, as a location's, a prop's and a character's do (§22,
§23). On a scene it is `SceneTab` (`scene_tab.dart`): the selected block, drawn on the block’s effective location layout with its cast and its props, where each character and prop is placed, turned, posed and taken on or
off stage for that block. It reads the format through `filmopen_stage` (§5.16) and writes through `patchEntity` (§7.5)
alone. Shot choices use `setAnchorShot`; character and prop changes use `setAnchorStaged` and `placeAnchorStaged`, each at the point the person chose, First or Last (§5.16, §24.2, §24.4). Geometry and camera edits use private records in the block's effective location. *Capture* inserts its picture and tags it in one patch (§24.5). A folder and the other types have no such tab. The tab hosts `StageCanvas` (§22.6), drawing the block's set and the scene's additions. Layout and camera choices are available without adding or deleting named records from their menus; objects can be edited through private copies.

**The write binding.** A gesture captures its film, viewer, scene, block id, point, subject and resolved location target before waiting. Its existing host write chain runs the complete read and writes before the next gesture reads. Addition and shot-choice patches remain buffered in the scene's draft (§6.14). A private geometry or camera edit writes the Location's actual overlay where read, otherwise its base, then the scene reference, both durably under the same captured write binding. It preserves pending scene text. A location failure leaves the reference unchanged; a reference failure leaves the private record hidden and says precisely what was saved. Another author's location is refused inline, naming the version and author and advising a fork. The fork advice, either private-write failure and an Undo changed-since refusal appear in the Scene's header above the canvas, in the error colour, until the next successful write or a viewer change; the floating deck does not carry them. *Save pose*, *Capture* and first-frame writes retain their own rules.

The selected layout and camera are part of that binding. An ordinary selection
change before the gesture runs refuses it rather than editing the new record.
A preceding first private copy is the same edit target and the next queued
gesture follows its explicit copy notification to the real saved id. A delayed
completion or refusal is shown only while its bound block remains displayed.

### 24.1 What the tab reads

`readScene(project, entity, viewer, {current, figures})` (`scene_read.dart`) has `readStage`'s contract (§22.1): the
version on screen is pinned, its open draft — or a patch's document as the patch runs — standing in for its content.

- **The epoch.** The scene's effective epoch is `sceneEpochOf` (§10.1) over that content: its own `epoch`, else the
  nearest folder's, walking up the script.
- **The set.** Each block reads its effective location and selected layout. It opens the viewer’s working location version at the scene’s `location_epoch` for its primary location or the scene’s effective epoch for an alternate location. As in the Location tab, a displayed base uses its draft, and a displayed epoch uses its overlay draft over the picked base. Layout geometry and named cameras use the same readers as the Location tab.

- **The cast and the props.** Each entry of `cast` (`castOf`) and each prop — a tag, or `{prop, epoch}` — is read
  through `effectiveRead` at its own `epoch` where named, else the scene's; a character's figure through `readFigure`
  (§23.1) on the figures record, which the tab loads once as it opens.
- **What is said, never drawn**, each in one line above the pane: a location, character or prop that does not resolve
  (never a default figure in its place); a scene with no location; a location with nothing in its set; a character
  without a height; a mannequin not bundled or not loaded; a cast or props list that cannot be read, an entry naming
  nothing, and a thing listed twice (the first entry is read); a tag the staging names that the scene does not list.
- **A scene with no blocks** is `SceneRead.noBlocks`: the tab is an empty state saying that a block of the script makes
  one — *Add block* on the Edit tab —, with no control.
- **The block.** `SceneRead.block(i, at: <point>)` resolves raw ordered anchors at First or Last (§5.16), the tab asking at the point chosen (§24.2), including each addition key's raw block and anchor source and the selected location camera. Explicit ids read every non-off record; implicit defaults remain public.

The read is pure; the tab logs it whole: `stage.scene.open` as the tab opens and `stage.scene.read` on every new
version, project or viewer, each with the scene's stem, whether a draft stood in, the epoch and its walk, the
location's epoch and where it came from with its whole effective read, the set's trail, the cameras, each character
and prop with its epoch, its source, its whole effective read and its figure's read, every problem, the viewer and
the time. The figures record logs as on the Character tab (`stage.figure.record.*`), and each mannequin's load
`stage.figure.mannequin.start`, `.loaded` or `.refused`.

### 24.2 The block and the view

**The selected block.** Edit and 3D use the same active block for this film and scene. Opening a script block selects it. Seeking or picking a block in the timeline updates the selection. Resizing the dock adjusts its height. The 3D header shows the one-based block number and its first words.

**The point.** Beside the block line stands a two-way choice, *First* / *Last* (`stage.point`, its segments
`stage.point.first` and `stage.point.last`): the anchor point at which the block is shown and every edit of the tab
is written. *First* shows the block's effective staging at its start; *Last* shows it at its end — the state carried
after the block's own anchors, which is First's where the block has no Last anchor yet. An edit at *Last* writes the
block's `last` anchor, appended where it is absent (§5.16); one at *First* writes `first`. The playhead never chooses
the point: the person does, and the choice is kept per scene while the tab is open — *First* until chosen —, through
every move between blocks. A block with a Last anchor of its own shows a small mark beside *Last*
(`stage.point.last.set`, *This block has its own Last.*). A choice is logged `stage.anchor.point.start` with the
scene, the block shown, the point before and the one chosen, and whether the block has a Last anchor; then, after the
state has changed, `stage.anchor.point` with the same, its code — `changed`, or `unchanged` for a tap on the point
already chosen —, the point after, why, and the elapsed `ms`; `stage.block` names the point shown. The point is part
of a gesture's binding (§22.6): a box pending as the point changes is written at the point
where it was typed, and a point change, like another block, ends the display an Undo step belongs to. The other
points the format defines — dialogue, a beat, a keyframe — are not offered.

**The shot selectors.** *Location* and *Thing* stand in the canvas's inspector card, *Layout* in its bar, and
*Camera* is the canvas's view pull-down: *Blueprint · Top*, *Blueprint · Front* and saved location cameras. Public records come first, followed by this scene version's private records and any foreign private record in use, private records named by id. The menus do not add, rename or delete those records. Opening the 3D tab, switching blocks and inspecting Top or Front leave the scene file untouched. Choosing
a location, layout or named camera on an editable block saves that choice for the block and following blocks — a
*Layout* or *Camera* choice for the block the menu opened on, the playhead moved or not —;
choosing the camera already shown pins it. A read-only scene can preview a choice locally. A named camera frames the
set through the same position, lens and image gate as the Location tab. *Thing* selects a character or prop to stage
within the shot. **The view follows the block**: as the playhead, or a choice, gives the canvas another shot — the
block, its location, its layout, or whose camera it looks through —, it looks through the block's camera again — its
saved one, else *Blueprint · Top* —, its Blueprints fitted anew, an inspection of Top or Front given up
(`stage.view.followed`); a gesture held at that moment keeps its view and the camera it showed, its lens included, until it lets go
(`stage.view.follow.held`).

**What is drawn**, through the Location's one pane (§22.6) — the whole pane, the outdoor sky through a camera, the
Blueprints' objects at half opacity —: the set's primitives; each prop on stage with a staged `position_m`, its `shape` wrapped as the
children of one group at its staged place and turn; each character on stage with a staged `position_m`, through
`drawFigure` (§23.2) at that place, its staged turn and pose. A capsule cannot bend: a pose whose base lowers the
pelvis draws it shortened by that fraction of its height, read from the bases' one table (`pelvisDropOf`, §5.16) —
*Sitting* by 0.24, *Walking* by 0.049, *Standing* not at all.

### 24.3 Placing and posing

An assistant's `update-entity` write of an anchor's cast position sets its feet onto the nearest supporting surface below it, using the same contact geometry and character proxy as the manual Move drag. Only y changes; x and z remain as submitted. With no supporting surface, y remains as submitted and the log says why. Each placement logs `stage.staging.floor` with the block, cast member, anchor, old and new y, supporting surface and reason.

**Thing** (`stage.thing`) lists the scene's cast followed by its props. Each name opens its editing card. A checkbox
beside each name (`stage.thing.on:<group>.<tag>`) shows whether that thing is placed at the active block, including
placements inherited from an earlier block. Toggling it closes the menu and selects the thing for editing. Read-only
scenes show the same checks and allow inspection of the cards. On Top or Front, a tap within 24 px of a thing's dot
selects it, and nearer a ring the ring's character stays (`stage.thing.select`, `stage.marker.pick`); through a camera
a tap picks the nearest surface in the Location's click cycle, things and the set's objects together — a repeated
click the next behind it —, a thing's selecting it (`stage.layer.pick`; a character is one box of its height standing
on its staged feet); a tap outside the selection clears it first, as on the Location (§22.2). An object of the set can be picked, outlined, framed, used as an autofocus target and edited with the Location canvas's controls (§22.6). An edit makes a private copy unless the current anchor exclusively names its own private layout; a thing and an object are never selected together. Each placed thing has a dot, drawn by the markers the Location tab's cameras use
(`markers.dart`): a thing's dot is plain, a camera's says where it looks.

**The rings.** In each of the three views, on a version that is the viewer's, the selected character drawn as a
mannequin has a ring on each hand and foot (`hand_l`, `hand_r`, `foot_l`, `foot_r`) where the posed figure has them:
the drawing's own evaluation of the pose, placed by `bodyToStage` at the figure's place, turn and scale, rounded to the
centimetre; a ring is the same size on screen however far the figure stands. No other character has rings; a capsule
has none, and its card says *A capsule has no limbs to pose* under *Pose*. On Top and Front a tap nearer a ring than
any dot keeps the ring's character selected; a tap on a dot selects its thing, and a tap away from every dot and ring
selects none. A press takes the nearest of the rings and the dots within 24 px (a foot's ring can stand within that of
its own dot), both distances logged. Through a camera the rings are drawn over the picture — no dot, no name, no camera's
marker —, a ring the camera does not see is neither drawn nor taken, and a press within 24 px of a ring is the
ring's, over the gizmo's handles and the camera; any other press takes no ring (`stage.marker.press`). A ring dragged in *Camera* stays under
the pointer at the depth from the camera it had at the press (`pointAtDepth`, §5.16): it moves in the plane through its
starting place that faces the camera — left, right, up and down in the picture, never nearer or farther —; nearer and
farther are changed on Top or Front. **Every drag of the pane — a ring's, a dot's, the camera's dot's, in each view —
keeps the camera and the frame its press found**: the playhead moving on to a block with another camera, or the camera
card changing the pane, changes neither its moves nor its release, which writes the block it began at, and the view itself waits for it
(§24.2). A drag whose pointer is cancelled — the system taking it — is discarded and writes nothing, in each view.

**The gizmo.** Through a camera the selected thing on stage has the Location's gizmo (§22.2) — *Move* and *Rotate*, no
*Scale* and no colour, a thing having neither of its own —, *Snap* catching on the set's surfaces: the thing is one
group beside the set's objects (a prop its shape, a character one box of its height), its preview drawn while a handle
is held, and its release one write of `position_m` or `rotation_deg` at the block bound at the press (gesture
`handle_<id>`; `stage.handle.thing`, and `stage.handle.thing.edit` with the edit made against the block as the patch
reads it).

**The thing card**: X, Y, Z (m) and Turn (°) as boxes (`thing.position_m.0` … `thing.rotation_deg.1`), *Pose*
(`thing.pose`, characters only, the card's whole width under its label: *Standing*, *Sitting*, *Walking*, then the
character's saved poses (`figure.poses`, read through `savedPosesOf` from its effective figure) by name, a nameless one
by its id, a malformed one left out; it shows the base where the block's pose has no joints, the first saved pose in
the file's order whose copy the block's pose equals, else *`<Base>`, posed by hand*; a base the file holds outside the
three is shown as *`<base>` (as the file has it)*, kept, and its capsule drawn at full height), the line under *Pose*
(`thing.pose.line`: a capsule's, a ring's outcome, a save's refusal; it goes with the next write of the thing, another
thing selected, another block and another viewer, and a ring's outcome that lands after another thing or block is
shown is logged, not put on that card), and *Save pose…* (`thing.pose.save`, characters only). Under them, for a
character, its **Body**, **Colour** and **Stripe** (`stage.thing.figure.body`, `.color`, `.stripe`), the character's 3D
tab's pull-downs and values (§23): a choice is a change to the character, not to the block — `writeFigure` of the
character's base version in use as the scene reads it, the file whose `figure` its own tab writes, the scene's file
untouched — and the scene draws the figure again in it. Where that version is not the viewer's, the three are disabled,
their tooltip *This character's version isn't yours. Fork it on the character's page to change its figure.*, and
nothing is forked from the scene. An epoch overlay that sets the key keeps its value drawn; the write's log says so.
A refused write is said on the card's line. Above them, **Shape** (`stage.thing.shape`, *Capsule* / *Mannequin*) and
**Face disc** (`stage.thing.face`) are this block's: a choice is the stage's anchor edit of the displayed block's cast
record (`shape`, `face`; Project Specification §10.5) through `patchEntity`, logged as a pose's (`stage.edit.*` with
the key), carried forward to later blocks until another anchor sets it; the character's own file is untouched. The
card shows them as the block draws the character (`SceneThing.at`), and every consumer of the drawn figure reads the
same — the preview, the rings, a pose's edit, *Capture*, the first frames and the stills, the mannequins loaded and
waited for, a capsule staged as a mannequin and the reverse; locked, with the reason, on a version not the viewer's.
On a version that is not the viewer's the card is locked, with the reason, and a pressed dot selects without dragging.
**The fourth card** holds whatever is selected (`stage.properties`): the deck is the layout card, the camera card,
the inspector (*Location*, *Thing* and the Object menu) and, only while something is selected, a fourth card under
them, sharing their width and side (§22.6) — the selected character's or prop's thing card, or the selected layout
object's card (named, the Object menu staying in the inspector). Selection is one at a time, so one card shows; with
nothing selected there is no fourth card and no sentence in its place. The Location and the Prop keep their object card
inside the inspector (`StageCanvasSlots.propertiesCard`, the Scene's alone). `stage.cards.properties` is logged once per
change of what the fourth card shows: `shown` (`none`, `object` or `thing`), the object's `path` or the `thing`, and why.

**An addition's gesture is one patch at the bound point of its bound block** (§24.2). The block id is captured before waiting and re-found in the current scene. A missing id, removed block or ambiguous identity is refused. The native anchor writer compares resolved values before writing and never writes scene-level staging. A box left pending as the playhead moves stays bound to the block where it was typed. A coordinate typed or dragged is the only one the gesture sets: the triple's
others are read at the bound block in the document as the patch runs, so writes queued one behind another each keep
what the earlier ones wrote. A box commits once for Enter and the loss of focus it causes, and keeps the text it
committed until the write of its latest submission lands — an earlier write of the same text does not release it —,
so leaving the card meanwhile writes nothing more; a value typed back while an earlier one is still being written is a
commit of its own, which the patch writes or finds unchanged, and logs.

| Gesture | Writes at the block's layer |
|---|---|
| a dot dragged on Top (X, Z) or Front (X, Y), through `pointOnPlane`, rounded to the centimetre | `position_m` whole, the held coordinate as the block shows it as the patch runs |
| a box committed | `position_m` or `rotation_deg` whole, the other coordinates as the block shows them as the patch runs |
| *Pose*: a base chosen | `pose: {"base": …}` whole, which is how a pose made by hand is cleared |
| *Pose*: a saved pose chosen | `pose` whole, the saved record's copy without its `name` (`poseOfSaved`) |
| a ring dragged on Top (on the plane through it at its height), Front (at its depth along Z) or *Camera* (at its depth from the camera, all three coordinates), rounded to the centimetre, released | `pose` whole: the bound block re-found as the patch runs, the figure's place and turn read there, the ring's place taken to the body by `stageToBody`, and `reachPose` on the pose the block shows then — the limb solved from its base, every other joint and the base kept. Out of reach the limb is written straight toward the ring and the line says *Out of reach: the arm is straight* (*the leg* for a foot); inside the shoulder or hip, a pose that cannot be evaluated, or the character off stage meanwhile, nothing is written and the line says why. The limb moves at the release, not during the drag |
| Thing checkbox checked | Place the figure or prop in front of the block’s camera, sized to fit the frame. Rest its base on the floor when the whole subject remains visible. Without a shot camera, use the centre of the set floor. Rechecking a hidden thing gives it a fresh position and clears its inherited `off` flag in one patch. A repeated check on an already visible thing preserves its position. |
| Thing checkbox cleared | Set `off: true` on the bound block. |

**Save pose…** binds, as it is pressed and before anything is awaited, the film, the scene, the block, the character
and its epoch, the file its figure was read from (the epoch's overlay where the read has one, else the base) and the
write; then a dialog titled with the character and that block (*Save Sam's pose at #1*), with one box, *Name*
(`pose.save.name`; an empty name is refused inside it, `pose.save.error`), *Save* (`pose.save.confirm`, a 44 px target)
and *Cancel* (`pose.save.cancel`). The dialog never follows the playhead, and closes at *Save*. Then the writes before
it are awaited, the bound block re-found in the scene as the app then holds it, the pose it shows read, and one patch of
that file writes `figure.poses.<id>` alone — `savePose`'s record, its id the first `pose-<n>` free among the file's own
poses and the effective ones, names free to repeat —; a message says *Saved "<name>" on <character>*. It is offered on
any selected character, a capsule included, and on a scene version that is not the viewer's, since it writes the
character; but where that file is not the viewer's it is refused as it is pressed, before the dialog, in development
mode too, and nothing is forked. A refusal is said on the line under *Pose*. While a save is written the button shows its progress
and is not offered again.

A refusal is said inline above the card (a pose's on the line under *Pose*): in words for a removed block and for the writer's refusals (a read-only
project, a changed file, drafts not settled), else with its code. Each gesture logs `stage.edit.start`, then `.ok`, `.unchanged` or
`.refused` with the scene, the block, the layer, the group, the tag, the key, the gesture (`drag_top`, `drag_front`,
`field`, `field_leaving`, `pose`, `pose_saved`, `pose_handle_top`, `pose_handle_front`, `pose_handle_camera`,
`pose_handle_agent`, `on`, `off`), the text typed, the value before with its layer, the value written,
the shadow removed, the code, the reason, the time and the edit's own trail whole; a drag logs
`stage.edit.drag.start`, `.end` (each with the press's camera and frame, its decision `write` or `unmoved`) and
`.cancelled` (with its cause), and `.camera_ignored` once where the pane changed under it, each naming the layer, the
marker and the bound block. The rings log `stage.pose.handles` once per new values (the character, the block, each
ring's place, or why there are none: `not selected`, `read only`, `off stage`, `not drawn`, `capsule`, `not loaded`,
`not posed`); where each marker fell on the pane drawn — `in_frame`, `outside_frame` or `behind` — is the canvas's
`stage.layer.markers`; a press that takes no marker logs `stage.marker.press` with the pixel, the nearest dot and ring
and their distances, the camera, the frame and the decision; a ring's drag `stage.pose.drag.start`, `.end` (the end, the view,
the rule — `plane` on Top and Front, `camera_depth` in *Camera* with the depth —, the press's camera and frame, the
ring before and after, the release pixel and the target's own pixel and depth back through that camera, whether the
pane's camera changed, the pixels missed, both distances, the time), `.cancelled` (its pointer cancelled, or its pan,
with the cause, the press's camera and frame, the ring's place and where the pointer had it: the drag is discarded and
nothing is written), and `.camera_ignored` once in a
drag at the first move where the pane shows another camera or frame (both of each, the block then shown, the
decision); its solve
`stage.pose.solve` (the body, the skeleton's identity, the figure's place, turn and scale as the patch ran,
`stageToBody`'s and `reachPose`'s trails whole, the time); the line `stage.pose.said` (what it says and why); the
pull-down `stage.pose.saved.read` once per new values (`savedPosesOf`'s trail whole, what it shows and why) and
`stage.pose.saved.pick`; a save `stage.pose.save.dialog`, `.start` (everything bound, the name, what was pending),
`.wait`, then `.ok` or `.refused` (the pose read and where it was found, `savePose`'s trail whole, the id, the record,
the writer's code and reason, the code `notYours` with the author, the viewer and the mode, the write's time and the
whole time) or `.cancelled` (the name the box held, the time); a refusal at the press logs its `.start` first, and the
dialog's empty-name refusal its time. An agent drives the same doors through `set_field` on a version it may write:
`stage.thing` (`cast.sam`), `<group>.<tag>.position_m.<i>`, `.rotation_deg.1`, `.pose` (a base or `saved:<id>`),
`.on`, `.reach.<end>` (`x y z` in stage metres, landing where a release there would) and `.pose.save` (the name); on a
version it may not, *Save pose…* is reached through its button and dialog.

### 24.4 A camera per block

**The block's camera, where no anchor names one**, is the location's first readable public camera in file order (Project
Specification §10.5); a camera with no stored position is the front view fitted to the block's layout at the film's frame,
and its first geometry or lens edit, on its private copy too, stores that pose whole. Camera notes are read-only here,
with `AppColors.locked`, and edited on the Location tab only. A private geometry copy keeps the camera's notes.
The block's trail carries the decision
(`first_camera`: the public ids read, the one chosen, whether it applied, why, the fitted camera and the frame).
An edit of the set in the scene composes a private layout, a set of its own: its colours are made distinct before
the location is written (Project Specification §10.5), so that the saved record is what the scene wrote.

**Through a camera the viewport moves the block's camera** as on the Location tab (§22.2), with its mouse mapping —
with nothing selected the left button turns, the right moves along the floor, a held wheel rolls or raises —, the
wheel, one or two fingers and the trackpad; with a thing or an object selected the left button is the selection's. One
owner per contact sequence — a contact starting within 24 px of a ring on a version the viewer may change is the
ring's, every other the camera's; one finger looks only once it has left the tap's slop, from where it crossed, so a tap on the
picture never nudges the camera. A ring's drag is moved by its first contact alone: while another is down, or once the first has lifted,
it holds where it is (`stage.pose.drag.joined`), a second contact landing away from the ring never reaches its drag,
and a contact joining a camera gesture never starts a ring's drag (`stage.marker.press`, the sequence the camera's). The gesture is bound to the block shown at its start: its preview shows
on that block alone and its one write, gesture `camera_gesture`, goes there through the Location's private-record write, the
playhead moved or not; a wheel event writes at the block shown, gesture `camera_wheel`.

The camera source line identifies the shot's saved camera. Its floating card (§22.2) uses `field:cameras.<id>.<field>`. A pending box stays bound to the block where it was typed. Camera poses and lenses are saved in location records, with `camera_id` at the block's anchor at the bound point — a Last camera is a camera move's end, First's left as it was. A public, foreign, inherited or shared record is copied completely, without a name, and tagged private to this scene version and block. An explicitly named own private record with no other reference across any scene version changes in place. Later blocks inherit the selected id until another anchor changes it or the location.

A named camera or a layout the shot chose explicitly that the location no longer has — deleted, or hidden at its epoch — is never taken for another. The pane shows the location's default for inspection, a line above it says *The camera <id> chosen for this shot is no longer in the location. Choose a camera before capturing.* (or the layout's sentence), and *Capture* and the two first-frame gestures are disabled with that reason until the person chooses again. The line stands in the header above the canvas. `stage.shot.check` logs the block, the kind and id gone, what is shown and the decision as the shot becomes unavailable, changes, or stands again; `resolveCamera`'s trail names the missing camera (`missing_camera_id`, reason `unavailable`).

| Gesture | Writes |
|---|---|
| a box, lens slider, camera marker, pad, viewport gesture, wheel or autofocus | The moved values in a complete effective private camera record, retaining the other pose and lens values; then the bound anchor's reference where a copy was made. |
| a focus or aperture value cleared | The private camera record without that lens key, retaining the rest of its effective values. |
| a named camera selected | `camera_id` at the bound block's anchor at the bound point, pinning even an inherited selection. |

Camera edits preserve the other lens and pose values. An explicit named-camera selection pins the reference even when the block was already inheriting that camera.

A box keeps §24.3's rule (only its latest submission's write releases it); text that is no number, or a lens value
not above zero, is refused under its box before any patch. A cleared value adds `removed: true` and `effective_from:
absent` to each line. Each gesture logs `stage.edit.start`, `.ok`, `.unchanged` or `.refused` with
`key: camera`, the gesture (`camera_field`, `camera_field_leaving`, `camera_drag`, `camera_nudge`, `camera_gesture`,
`camera_wheel`, `camera_autofocus`), the text typed — a
press's arrow as `<mode>.<direction>` —, the
camera before with its layer, the record written, the code, the reason, the time
and the complete private-write plan; `stage.edit.drag.*` say `target: camera`, the end and cancellation with the drag's
time. An agent edits `cameras.<id>.<field>` using the card's actual saved Location camera id,
including after a private copy, and chooses a camera by id through `stage.camera`.
The retired synthetic block-camera fields answer as unknown keys. A registered
field with nothing to act on logs its start and refusal before any patch.

**The depth-of-field square** (`stage.dof`), under DOF and Focus on the camera's floating card as on the Location (§22.2), draws depth of field: on, the *Camera* view and a capture
through it (§24.5, §24.6) soften what is away from the lens's focus distance (`clayCameraOf(…, depthOfField: true)`,
§21); off, nothing is softened and every frame is the frame it was. It is a view setting of the tab: off each time the
tab opens, kept as the playhead moves, never written to the film or the preferences, so it turns on a version that is
not the viewer's too (an agent taps it: the registry is closed there). Its tooltip says *Show depth of field in the
Camera view*, on *Hide depth of field*; *Top* and *Front* are never soft. Depth of field needs
both values. While depth of field is on, a held lens slider previews in the current block's Camera view (§22.2).
Where the lens lacks a value, the frame is sharp and a line under the sliders (`stage.dof.line`) says
which — *This camera has no aperture: nothing is softened*, *… no focus distance …*, or *… no aperture and no focus
distance …*. Nothing is guessed. The stills (§24.7) are always sharp. Logged:

- `stage.lens.switch` at each tap, the canvas's: the scene, the view, `from`, `to` and the decision (the camera's view
  redraws and is timed).
- `stage.lens`, once per new values in the pane — the canvas's: the shot, the view, `aperture`, `focus_m` and
  `focal_mm` as drawn, the frame, `on`, `applied` or the reason not (`off`, `not through a camera`, `no aperture`,
  `no focus_m`, both), and the line said — and at every capture's press (`where: capture`), the tab's: the block, the
  camera's record whole and where it comes from, the lens as read and the same decision.
- `stage.lens.frames`, after each switch in the *Camera* view: Flutter's first frame-timings report after the tap —
  `on`, the frames counted, each frame's build and raster milliseconds, `since_switch_ms` and the line's `meaning`. The
  callback is added at the tap and removed at that report, or when the tab goes (`stage.lens.frames.none`, with how
  many were pending and why). `on` names the switch: the report is Flutter's first batch after the tap, which can hold
  frames drawn before it (a `since_switch_ms` near 0 says it does), and it is one batch, not a steady cost.

### 24.5 Capture

*The scene's Capture is not offered* (its capability `capture: false`, the code kept): what follows describes the gesture
while its removal awaits the owner's confirmation.

***Capture*** (`stage.capture`, in the canvas's bar; disabled with the reason on another's version and while the
shot's chosen camera or layout is gone; a narrow bar shows its icon, its label the tooltip) is §22.3's capture of the
block on screen into the **scene's** *Designs*, tagged `clay-<n>`, through the view selected — Top, Front, the
block's camera, saved or its own, or the temporary object view (§22.2) —, at the film's frame, cropped from the pane's
view drawn at its shape (§22.3; *Top* and *Front* through the pane's held Blueprint and its parallel camera, as the
pane draws them), with its line (`stage.capture.line`) and message. At the press, before any
await, the block (`BlockRef`), the view and the mannequins on stage are bound (`stage.capture.press`); the capture waits
for the scene's last write and those mannequins' loads already under way (`stage.capture.wait`: each loaded or refused),
settles the drafts, reads the scene again (`readScene`), finds the bound block by its id and freezes its set, props,
posed figures (`drawFigure`) and camera together. A block gone is refused (`blockGone`), never replaced by the one in
its place; a playhead moved or the tab left meanwhile changes nothing drawn. A mannequin on stage not loaded then
refuses the capture (`noMannequin`), the tab's line naming the character from that read; no figure stands in.
`.start` and `.settled` carry the block, where and how it was found, both trails (`BlockStaging`, `BlockCamera`), the
props, the bounds fitted and each figure's read and drawing, whole. `.settled` also carries the lens as read
(`aperture`, `focus_m`) and `depth_of_field`, whether the frame is drawn with it (`StageDraw.depthOfField`, handed to
`clayCameraOf`); the renderer's `clay.capture.start` and `clay.lens` say what it was handed and why. The square's state is
bound with the view at the press (`stage.capture.press`'s `depth_of_field`, and `stage.lens` with `where: capture`): a
capture through *Camera* pressed with it on draws depth of field, whatever the square does during the wait; *Top* and
*Front* never do.

**Undo** (`stage.object.undo`) belongs to the host and holds one gesture. An additions edit restores only its changed anchor keys. A first private copy restores the previous anchor references and leaves its Location record hidden. An in-place object, camera pose or lens edit restores only its changed values. Each checks the current document inside the patch; a value changed since refuses with the reason and preserves the slot. Unrelated current keys survive. A successful gesture replaces the slot, a no-op or refusal preserves it, and a half-failure leaves no step. Undo checks that the press's captured viewer may change the saved step's file. It waits for the existing gesture chain, clears the slot on success, and drops it on a displayed-block or point change or when the tab leaves; it restores the anchor at the step's own point. The drop log names the old and new block. Its complete pure answer is logged.

Not on this tab: a block pull-down (the dock chooses).

### 24.6 First frames

*Use as first frame* and *First frame from this layout* are not offered (the bar's slot is empty, the code kept): what
follows describes them while their removal awaits the owner's confirmation.

After *Capture* in the canvas's bar, two more buttons — icons, each label its tooltip, a disabled one its reason —
draw the block on screen through the view selected — Top, Front or the block's
camera, with depth of field as the square was at the press (§24.5) —, the same press path, its line (`stage.capture.line`) shared by the three. Both are disabled with the reason
on another's version, on a block the file gives no id yet (*Type in this block once before giving it a first
frame.*), a block's place being found by its id, and while *Last* is chosen (*A first frame is made at First. Choose
First to make one.*). *Capture* draws the point shown. A gesture (`FirstFrameGesture`) is run by the film's controller, so it
ends where the person has gone.

- ***Use as first frame*** (`stage.first_frame.use`) captures into the block's **first frames**
  (`BlockPlace(<id>, 'first_frames')`) at the film's **delivery size** (`TimelineFormat.of` on the project file of
  record, as the press finds it; `size_from: format` with its diagnostics), cropped from the pane's view as *Capture*
  is; the format and the film's frame read one rule, so the lines are right for it too. The entry goes first, with no `@md_` name, and no star moves: where the block
  already had a starred first frame, not archived, that one stays in use and the message says so (*Your starred first frame stays
  in use.*). The message: *The frame is in the first frames of block #4.*
- ***First frame from this layout*** (`stage.first_frame.from_layout`) is *Capture* exactly — the scene's Designs,
  the film's frame, `size_from: film_frame`, `clay-<n>` — and then one `patchEntity`, under the press's binding, that adds a sentence as the **last
  line** of the block's first-frame Notes (`prompts.first_frame.notes`, through `withPromptNotesChanged`, so the
  prompt's words and its writer's pair are kept). Nothing in the Notes is replaced or removed; Notes whose last line
  is already this sentence are not written. The sentence (`firstFrameSentence`, §5.16) is made from the capture's own
  settled read — the block the press bound and each character as drawn —, never from what the tab shows later. The
  patch finds the block by its id; a block removed meanwhile refuses it unwritten. The message: *Design @md_clay-3 is
  named in the first-frame Notes of block #4. Open the block's first frames on the Edit tab to render it.* The render
  dialog does not open: the person renders from the block on the Edit tab. Pressed twice, there are two Designs and
  two sentences.

A step that stops says which on the line; a refusal of the Notes after the capture keeps the Design (*Design
@md_clay-3 was captured, but the first-frame Notes of block #4 were not changed: …*). Nothing is undone.

**What it logs.** `stage.capture.press` the gesture and the size with where it came from (the format's diagnostics
whole); `stage.capture.*` the `place` (`designs` or `block:<id>.first_frames`), `width`, `height` and `tagged`;
`stage.first_frame.start` the gesture, scene, block, place, view, viewer and the binding's identity;
`.snapshot` each figure as drawn; `.sentence` each figure named or left out and why, and the sentence whole; `.notes`
the path, the Notes before and after, the decision (`appended`, `unchanged`, `block_gone`), the patch's code, whether
its proof held and the time; `.said` the message whole; `.ok`, `.refused` or `.failed` (with the stack) the step,
code, reason, the Design kept and the time.

### 24.7 The clay stills

While a scene's *3D* tab is the tab shown, the timeline dock plays the scene in clay (§19.15): one picture per block,
drawn as the tab draws that block at First — the set, the props on stage and the figures as staged, through the block's camera —
at the film's **delivery size** (`TimelineFormat.of` on the project file of record). The sound, the subtitles and every
length are the footage timeline's own. The tab draws the pictures and publishes them through `clayStillsProvider`
(§7, `clay_stills.dart`); the shown timeline applies them only on this tab (§19.15). Nothing is saved in the film.

- **The camera.** A block with no camera record, its own or inherited, is drawn from *Top*, fitted to the delivery
  size (`camera_from: fitted_top`); a record that is written and cannot be read leaves that block without a picture,
  so it is black (`unreadable`); otherwise the block's camera (`own`, `inherited`). A figure the tab leaves out — its
  mannequin refused, off stage, not placed, or said rather than drawn — is left out of the picture too. A still is
  drawn sharp: no depth of field, whatever the lens holds, so its key names no lens setting of the screen.
- **The key** (`stillInputs`, `stillKeyOf`, `scene_stills.dart`): the SHA-256 of the canonical JSON of the set's and
  the props' clay objects whole, each drawn figure's own key (its values, place, turn, pose and mannequin hash), the
  camera's record or `fitted_top`, the width, the height, the capture's ground (`captureBackground`) and the renderer's
  pin (`clayRendererPin`, §21). A block's id and place are not in it, so blocks staged alike share one picture.
- **The files** (`StillFiles`, `still_files.dart` with `_io` and `_stub`): `<system temp>/filmopen-clay/<key>.png`, a
  path that follows from the key and nothing else, written through a temporary name and a rename, so a file found under
  its key is whole. A picture found under its key is used as it is, across sessions; old files are left to the system.
  The web keeps none.
- **The set** (`SceneStills`). At the end of every read of the scene (`_readNow`: the open, and each change of project,
  version or viewer, the film's format among them), once every mannequin the scene needs has ended, the tab freezes
  every block — its place, id, key, `camera_from` and what draws it — and starts a set. The set renders one picture per
  distinct key, one after another, skipping a key whose file is there; a block whose picture is on disk is never
  posed. It then publishes once: one `ClayStills` of every place that has a picture, under the film's key and the
  scene's stem, each place with its block's id. Its first await comes before any change to a provider.
- **The latest set alone.** Each start raises one counter. Before every completion side effect — the publication, a
  failure's clear, the line — a set checks that its tab is still there and that the counter is its own; a set that is
  not the latest publishes nothing, clears nothing and says nothing (`stage.stills.dropped`, or its failure logged
  *dropped as obsolete*). Leaving the tab raises the counter and clears its publication in a microtask, through the
  door read as the tab opened.
- **A set that fails** — at the mannequins' wait, the freeze, the files (none on this platform, or a look-up that
  throws), the render, the PNG, the write or the publication — clears the tab's publication, so the dock plays the
  footage, and the tab says why on one line above the canvas (`stage.stills.line`), in the error colour, naming the
  stage (`mannequins`, `freeze`, `files`, `render`, `png`, `write`, `publish`): *The timeline shows the footage: the
  clay pictures were not drawn (render): …*. Nothing is tried again; the line goes when a later set publishes.
- **Between a change and its set.** After a change to the script, a block whose id at its place differs from the
  publication's is black until the new pictures are published (§19.15), never the footage under a clay claim; after a
  change to the staging alone the ids and places hold, so the earlier picture shows until the new set replaces it.

Logged, each line but `stage.stills.line` (the tab's, by the scene's stem) with the scene, the film's key and the set's
number:

- `stage.stills.start`, before anything is awaited: the viewer, why (`open`, `read`), the size, where it came from
  (`size_from`) and the format's diagnostics, the read's stems, the mannequins waited for, and whether files are kept
  (`files`: `available`, `none`).
- `stage.stills.frozen`: the number of blocks, how each mannequin ended, the time.
- `stage.still.block`: each block's id, place, key, both trails, `camera_from`, each figure left out and why, and
  every hashed value.
- `stage.still.reused`: `file_present` with the file's bytes, or `same_key_as_block_<n>`.
- Each step of a picture drawn as it happens, with its block's place, id and key: `stage.still.frame` the frame's size
  and SHA-256, the camera used and the render ms; `stage.still.png` the PNG's bytes and SHA-256, the encode ms and the
  path it is written to; `stage.still.rendered` all of these with the write ms. A failure at the encode or the write
  keeps what the steps before it logged.
- `stage.stills.published`: each place's id, key and path, the black places and why, the distinct, rendered and
  reused counts, the door's answer (`published`, `unchanged`), the time.
- `stage.stills.dropped`: why (`newer_read`, `tab_left`, `state_gone`), how far it had got, the time.
- `stage.stills.refused` or `.failed` (with the stack): the stage, code, message and block, the latest set's number,
  and the decision — `cleared: footage` for the latest set, *dropped as obsolete* for any other.
- `stage.stills.cleared`: the reason (`set_failed`, `tab_left`), the publication held before, the door's decision
  (`cleared`, `not_owner`, `already_empty`, or `state_gone`), and `shown: footage` after a failure.
- `stage.stills.line`: the line whole, shown or taken away, and why.

### 24.8 The frame a model asks for, and the scene's canvas actions

`registerStageCommands` also registers `builtin/scene-frame`, read-only and exposed to the assistant and Remote
control: one block of a scene drawn as this tab shows it, so that a model staging a scene can look through a camera
and check where its characters and props landed. It writes no file, draft or Designs entry. Its required `id` is a
scene id (`sc_<tag>`), read at its working version as export reads it (`workingRead`); another type is `bad-args`, a
closed film `no-project`, no viewer `no-viewer`, a missing scene `not-found` and an undecided working version
`no-version`. `block` is a block id or its place from 0 (0 where absent), `at` is `first` or `last` (`first` where
absent), the block's first or last anchor point, read through the same composition the pane draws (§24.2–§24.4);
`camera` is a camera id of the block's location to look through instead of the block's own, nothing written;
`background` is `rendered` (where absent) or `clay`. A scene with no block is `no-blocks`, a block it does not hold
`no-block`, a camera it cannot read `no-camera`, and a mannequin that cannot be loaded `no-mannequin`; each bundled
mannequin is loaded once, on the first frame that needs one.

The frame is drawn at 768 × 432 through `clayRender` and `pngOf`, sharp. With `rendered`, the location's picture of
that layout through that camera — the Camera view's take in use, as the picture switch reads it (§22.2) — is drawn
behind the characters and props in place of the set, placed by `backdropRect`, the clay composited over it; where the
camera has none, the set is drawn in clay and `background_why` says so. The answer names the scene, its stem, the
block, its place and the point; the location, the layout, the camera, its name and where it came from (`camera_from`),
its lens, position and rotation; the background used and the picture's reference; `cameras`, each camera of the
location by id, name and optional purpose `notes`, and whether its Camera view in this layout holds a usable picture whose file the film can
reach, as the backdrop reader requires, with `outdated` and `outdated_why` derived from existing media status beside `rendered`
(§22.2), including *outdated* and the changed dependency; `things`, every character
and prop of the scene with its staged values, its height for a character, whether it is drawn and why not, and where
it stands in the picture — a character's feet and posed head, a prop's place — in pixels from the top left, with whether
each falls in the frame and its depth. A capsule's head is the top of its drawn, pose-shortened height; a mannequin's is its evaluated head joint, transformed by the figure's placement and scale; and `frame` (`width`, `height`, `mime`, `bytes`, `sha256`), or `frame: none`
with `frame_why` where the renderer or encoder failed. The content is the answer as JSON text followed, when drawn,
by one PNG image item. The `stage.scene_frame.*` events — `.start`, `.read` (the working chain and the composition's
trail), `.render` (the drawn background and picture), `.render.failed` (a warning with the arguments, failed step,
type, reason and stack),
`.ok` (the answer whole and the result's bytes), `.refused` (the code, problems and trail) and `.failed` (the step,
type and stack) — log everything the frame read and decided; PNG media is logged by type, length and SHA-256.

**The scene's canvas actions.** Where the scene has a block to stage, the tab tells the assistant after its frame
that the page draws its 3D canvas (`AssistantWhere.canvasDrawn`, §9.3), so that the actions a catalogue places on the
scene section's `canvas` are offered there; a scene with no block, and the tab going, tell it the canvas is gone.
`stage.canvas.told` logs each change: the stem, whether it draws and why.
