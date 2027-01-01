# The Location tab in 3D

## 22. A location's set and a prop's shape in clay — `filmopen_stage_ui`

A location's page has a tab *3D* (id `stage`) after *View/Edit*, as a prop's, a character's and a scene's do — on a
character it is the Character tab (§23), on a scene the Scene tab (§24). It draws the
location’s selected layout (Project Specification §10.5) in clay through `filmopen_clay`, moves and saves its `cameras`, and
adds Camera views with *Capture* (§22.3). It reads the format through `filmopen_stage` (§5.16) and writes
nothing but through `patchEntity` (§7.5) and the insertion (§6.13).

**A session, written at its checkpoint.** The tab stands in its page's `SessionDraftScope` (§6.14, §9.3): where the version is the viewer's, its gestures and typed card values are `patchEntity(buffered: true)` — taken into the version's draft as a keystroke, logged `stage.edit.buffered` with the values they put there, written at the draft's one-minute checkpoint and at once when the tab, the entity or the app is left — and the tab reads its draft again each time it changes (`StageDraftFollower`). A camera's move, an object's edit, *Undo* and *Delete the 3D view* are buffered; *Capture*'s Camera view is written at once.

### 22.1 What the tab draws

**The effective read.** The tab draws what the form reads: `FilmProject.effectiveRead` with the version on screen as
its own chain — the base on the base epoch, the overlay on an epoch — and that version's open draft, where a form holds
one, standing in for its stored content (`readStage`). So an epoch whose overlay changes only one chair still shows the
whole room, and what is typed shows before it is written. An optional `base` handed to `readStage` pins an overlay's stored base chain; without it the ordinary resolution policy still chooses that chain. Objects come from the prop’s `shape` or the selected location layout’s `set`. Only native `layouts.<id>.set` contributes Location geometry. A root `set` is an unsupported room format from before layouts: never drawn, and opening, forking, edits, layout copies, deletion and Undo neither convert, copy nor remove it. Each object's editing path is relative to that arrangement. `setObjects` turns the read's root into primitives, `readCamera` each of its
`cameras`. The read also holds the root as an edit takes it (`StageRoots`): the displayed file's own root, what it
inherits on its epoch (none on the base) and the merge. A patch builds the same read from the document it holds as it
runs, which stands in for the file and its draft. Where the set is authored but draws nothing — an empty group, every
object `off` — a version the viewer may change is drawn over default bounds of 6 × 3 × 6 m, the floor at y = 0 and centred on the origin (`defaultStageBounds`), so the
first object has a place, and *Capture* is disabled with its reason (§22.3); on a version the viewer
may not change an empty state says what fills the tab. An absent or empty set on a version the viewer may change
shows the room panel in the pane's place instead (below).

**Named layouts.** A location’s floating toolbar starts with *Layout*. A new location shows *default*. The first action in its menu, *+ Add Layout*, asks for a name and selects an independent copy of the current arrangement on *OK*. *Cancel* keeps the original selected. The copy includes the visible objects at the current epoch and their groups. Each saved layout has a trash button. Removing the selected layout opens the default or the first remaining layout. Removing the last one leaves an empty default. Object edits and captures use the selected layout. The same cameras are available in each layout. A chat of *Create 3D Set* moves nowhere by itself (its action declares `chat_navigation: none`, §6.11a): the tab stays on the version and layout it was pressed from, and the version the chat writes is opened from its record.

**The views.** Location layout and camera choices, camera markers, fitted bounds and implicit defaults use public records only. On a location the *Camera* pull-down (`stage.view`) begins with *Add Camera*, then offers the two
Blueprints, *Blueprint · Top* (`top`) and *Blueprint · Front* (`front`), then, under the heading *Saved cameras*, which
chooses nothing and stands only where the location has a readable camera, each readable camera by its name, each with
its own delete button. The closed pull-down in the floating card reads the view on screen. The toolbar holds
*Capture*, *Undo* and *Delete the 3D view* in that order. A Blueprint is a true plan or elevation: drawn through `blueprintCamera`'s parallel camera, nothing
gets smaller with distance and nothing leans, so two equal objects are equally wide wherever they stand. Each is
`blueprintFit`'s (§5.16), fitted at the view's first draw to the frame and to the set's bounds grown by every camera's
position, so each camera is in frame, then held — its centre and the metres it shows top to bottom, one pair for each
Blueprint — while the tab is open: a write or a re-read that changes the bounds never refits it, so a dragged camera or
object is drawn again under the release point; a pane that changes size keeps the metres seen top to bottom, the width
following; a set with no extent in the view's plane draws *3D cannot be drawn here* and is logged
(`stage.view.refused`). The markers, a tap's pick, a camera's and an object's drag go through the same camera, so each
lands where the pointer is. The live viewport fills the workspace beneath the tabs between the side panels.
A perspective preview uses the size of that viewport, laid out in whole logical pixels (a strip under one pixel at the
right and bottom stays the canvas's background), and the pane keeps that shape whatever the film's. **The film's
frame.** Over the 3D view, in every view, grey dashed lines (1 px, dashes 6 on 4) mark the central rectangle of the
film's aspect — the format's `projectFrame` of the project file of record, read at each build, so an edit of the
aspect on the project page moves them at once —, one side edge to edge, and the outside is dimmed with black at
50 %, the same in both themes; where the pane and the film have the same shape nothing is drawn. The overlay takes no
pointer, and the picture capture saves exactly what it encloses (§22.3). `stage.view.frame` logs the pane, the film's frame
read whole, the lines' rectangle, the dimmed strips and why, once per change of view, pane size or frame. **Zoom.** In
a Blueprint the floating view card shows the view chooser and *+*
(`stage.zoom.in`), *−* (`stage.zoom.out`), *Zoom All* (`stage.zoom.all`) and the magnifying glass
(`stage.zoom.box`), compact, each with its tooltip. Saved-camera controls are available when that camera is the
active view. In a Blueprint a saved camera moves by dragging its marker in the canvas. *+* and *−* divide and multiply the metres the held view shows by
`blueprintZoomStep` about its centre (§5.16), with no smallest and no largest zoom; *Zoom All* fits the set and every
camera again, whole, at the frame drawn now. The glass arms one drag, its button then filled where the others are tonal and selected for an agent: the drag — wherever it
begins, on a camera's marker or the selected object included, neither of which moves — draws a rectangle over the
view, and its release zooms the view to it (`blueprintBox`); a rectangle without a width or a height zooms nothing and
says *Nothing zoomed: drag a rectangle with both a width and a height.* above the card, on a line of its own that the
next zoom clears and that never hides a write's refusal. After its drag, or when the
pointer is cancelled, the glass pressed again, the view changed or the tab left mid-drag — each of which zooms
nothing —, the glass gives itself up. A zoom changes the held view of that Blueprint alone, writes nothing, and stands until the tab closes
or the next zoom. A camera gone from the file, or no longer readable, gives its place back to
*Blueprint · Top*. **The first view** is chosen once, when the tab opens on the version: the first readable public saved camera
in file order (Project Specification §10.5), else *Blueprint · Top* — on a location with no readable public camera, and on a
prop. Nothing chooses again while the tab stays open, so a view the
person chose stands while the file changes under it; leaving the tab — for another tab or another version — and
opening it again chooses afresh.

**The room panel.** An editable location layout whose effective `set` is empty — absent, an empty map, or drawing no
object, every object `off` (deleted) included, with no object it could not read (`stageSetEmpty`) — shows a panel titled
*Pass the following images as a guide to create the 3D room?* (`room_panel.dart`). When the location has no saved
layout or objects, the Layout, Camera and Object controls are disabled and the panel occupies the viewport.
A saved layout can still be edited when it is empty. A camera chosen there shows its view over the empty layout,
and the panel returns in a Blueprint. Under the panel title stands every picture of the
location's effective content: the usable entries (neither deleted nor archived) of `location_sheets`, then of
`reference_images`, then of `elements`, each in the file's order and listed once at the first place the document names it, so an
epoch's overlay that names none offers the base's and one whose array is its own offers its own. Each is a 120 × 96 px
thumbnail — the media's thumbnail, else the picture, else an icon with its name, which also stands in for a picture that
cannot be drawn, its failure logged — with a checkbox on its corner
(`stage.panel.picture.<n>`) and the word *Location sheet*, *Reference* or *Element* — an element's followed by its tag, *Element @lectern* —, all checked at first and kept while the
panel stands; checkboxes are kept in the panel. **Notes for the AI assistant** (`stage.panel.notes`) is a multiline
field below the pictures, filled from the effective location's `stage_notes`. Leaving the field or the tab saves
edited text to the displayed version. Clearing the field writes an empty string, including where an epoch
inherited a base's notes. *Create 3D Set* (`stage.panel.create`) saves pending notes first and stays on the panel
if the save is refused. It presses the chosen assistant's own `manual` action of the page's section (`lo`), found by
that declaration whatever its id — the first in catalogue order where there are several, every candidate logged —
from `stage` with each checked picture as
`{media, group, tag}` (`tag` where the entry has one), and with the location's **elements** — every usable entry of its
effective `elements`, checked or not, each as `{tag, media, note}` (`roomElements`; a missing tag or note left out) —
as the press's `elements`, for the action to build as objects named after their tags where the pictures or the
description show them — the action's prompt decides, and reports an element it could not find rather than inventing
it; a location without any presses none. The press and its start are logged at debug with the pictures, the unchecked ones, the notes, the layout and
the elements whole (`stage.panel.create`, `stage.panel.create.start`, with `.step` and `.refused`). **The host hands
a press's args to the model whole**: each arg becomes a block of the opening's context under its own name — `layout`
and `elements` among them, from any page —, written before the host's own blocks, so that `film`, `focus`, `fields`
and the rest stand on a clash; `stage_notes` is not a block but the opening user message's **User Notes** section,
present when the field contains text, and the action directs the assistant to use those notes with the description
and pictures. Whenever pictures are sent, the context's **`pictures`** block lists the pressed entries of the objects
actually sent, in their order — each `{media, group, tag}` as pressed —, since a program route's object carries a
handle and no name; a picture the review's preview cannot read is left out of both. One line,
`assistant.open.args {tag, action, from, entity, args, sent, notes, pictures, why}`, logs at debug what the opening
was given and what it sent. The dock checks that the film and location version still match the room panel's press
(`stage_source`), including when credit requires confirming in the dock; once that check passes it removes
`stage_source` from the args (`assistant.dock` `stage.source.checked` at debug, with the source whole), so the film key — the person's folder
path — never reaches the model's provider, on the direct opening and the review alike. The stock action declares `chat_navigation: none` (§6.11a), so the page never moves by itself while its chat runs:
the 3D tab of the version pressed from stays in view, and the chat's draft is opened from its record.
**An unsupported room format.** Where the version holds a root `set` (`StageRead.hasRootSet`, the host's
`unsupportedRoom`), the tab says so inline in the error colour — *Unsupported room format: this version keeps its
room in a top-level “set”, which is no longer read. A room is read only from “layouts.<id>.set”.* — first among the
inspector's lines on an editable or a built room, and under the empty state of a read-only version with nothing to
draw. Nothing is offered to convert it and nothing is written. Logged at each read: `stage.room.unsupported`
(warning) with the stem, the `field`, the value `found` whole, the current `format`, the version's layouts, whether
it is editable and the decision.
Where no assistant is chosen, or the chosen one offers no `manual` action of the section
on the page, the button is disabled with a tooltip saying so. A set with a malformed object, a version the viewer
may not change and a prop keep what they show; the bar stays, and the first object written ends the panel.

The empty 3D panel's *Create 3D Set* button invokes that manual action with its checked guides, notes and
layout; the action's chip in the dock reads the plug-in's own label. **The 3D canvas is a place of the assistant**
(§6.11a): the tab tells the assistant, after the frame, whether
its version's canvas draws — the complement of an empty set, so that in an editable location's Blueprint view *Create*
and the canvas's actions are never both shut (with a saved camera chosen, the panel waits for a Blueprint, above) — and
takes it back as it goes (`stage.canvas.told {stem, drawn, layout, objects, problems, hidden, reason}`,
then `assistant.where` with `canvas`). A catalogue places an action there under its section's `canvas`; the stock
assistant's *Change my 3D set* is one, so it is offered only on the 3D tab of a location whose selected layout draws an
object, never on *Edit* or on an empty layout. It asks what to change and waits for the person's reply before making
a model call, and, as any action pressed on a location's 3D tab, is told the selected layout (`layout`). The stock build action defaults to Claude Sonnet 5.5
(`llm-claude-sonnet-55`). A person's chosen text model takes priority. Where no reachable route serves
Sonnet 5.5, the action uses its previous default, Sonnet 5 (`llm-claude-sonnet-5`), through the existing
ordered model decision. The decision log names the model chosen, the models tried and why each was
accepted or refused. The assistant's general default and other actions keep their own model rules. The room prompt
prioritizes the floor plan, openings and blocking furniture. The primary reference view is checked for the main
objects’ size, placement and facing. Secondary equipment and the background use simple silhouettes.

**The pane** is `ClayView`. Its backend opens when the tab first draws it, never at start; where Flutter GPU does not
start, the tab shows the reason the backend gave (Android 9 and older is one known case; no version list is kept).
Perspective views of sets show a blue sky gradient through openings, drawn inside the lens blur (§21). Blueprints
and the standalone character preview use the white pane (`stagePaneGround`) in every appearance. The Blueprint viewport
blends each rendered primitive at half opacity, so the room's objects can be read through walls or the ceiling.
Its ordinary picks still start with the nearest surface. The dots and names use the fixed FilmOpen colours for the white ground.
A capture uses light grey and the opaque clay materials.


### 22.2 Objects and cameras, selected, moved and saved

A saved camera's card shows its purpose in multiline *Camera notes* (`camera.notes`), read from the raw camera record.
Notes are editable on the Location tab only, committed on leaving the field or card through the buffered patch of
`cameras.<id>.notes` alone. Empty text is stored as an empty string. A notes-only edit keeps a positionless camera
positionless. Scene shows the same field read-only with `AppColors.locked`; geometry copies preserve its notes.
`stage.camera.notes` logs the camera, old and new text, decision, outcome and elapsed milliseconds beside the patch logs.

**The viewport tools** float over the rendered canvas. The upper bar joins the Layout chooser with Capture, the Undo icon and the trash. The camera and object cards follow below at the same width and spacing. The object card holds the
Object chooser reading *Select object* when nothing is selected and adds the selected object's fields when there is a selection. The stack
uses the upper right. It moves to the upper left only when the right would overlap the selected object and the left
would clear it. The stack scrolls on a short screen. Pressing the camera icon hides both cards, leaving the bar.
Pressing it again restores the cards. A message in the pane's place scrolls where it is taller than the pane.
The Scene tab has its own layout (§24.2).

**A prop's tab** uses the prop's `shape` and offers the same Object menu, editing tools and *Undo*. It has two
Blueprint views and can open a temporary perspective view from an object row. Saved cameras and *Capture* belong
to locations. On a prop Blueprint with nothing selected, the side asks the person to choose or add an object.

**Selecting an object.** The viewport and object card show one selected object at a time. Inside the open Object menu, Ctrl-click toggles rows in a selection for grouping. A tap on *Top* or *Front* (not a drag) takes the
nearest camera marker within 24 px, which wins over the objects. With nothing selected, a fresh tap picks the nearest
live surface (`pickObject`) and selects its closest owning group, where it has one. Further taps at the same spot
select the part under that tap and then each distinct surface object farther back, returning to the first when the list
ends. A tap on a different surface outside the selection or on an empty part of the pane clears the selection. The next
tap can pick another object. The menu also offers *None chosen* while an object is selected. A tap inside the selection
at a new spot starts a new cycle from the selected object. Changing the view or choosing from the menu resets the
cycle. A stationary tap on a handle can continue a cycle at that same spot. The pull-down *Object* (`stage.object`) lists every
live object of the root in the file's order, indented under its group, and selects any, a group included. It also lists
each occurrence of an id that two live objects hold, by its path and greyed; a tap never picks such an occurrence. An
agent selects through `set_field stage.object <path>` (an empty text selects none), where the version is the viewer's
to change. The menu indents children beneath their group and truncates long names to fit the available width. The object
card shows the selected object's name in its chooser. The selected object is outlined on *Top* and
*Front*: a thin rectangle around its primitives' projected corners, a group's every primitive. In perspective, a gold
wireframe box encloses the selected object or group and the rest of the set draws at half its authored RGB values.
Clearing the selection restores the authored colours. The selection styling appears only in the editor. The viewport keeps its size as the selection changes. Choosing a camera in the
view pull-down selects that camera's card and keeps the selected object, whose card stays; pressing a camera's marker
selects that camera and no object.

**The Blueprint's box.** In Top and Front an editable, selected object wears the handle overlay's box, below: its
edge squares resize from their side, the opposite one staying; its corner squares scale every size by one factor
about the opposite corner (`scaleBy`), which stays where it is on screen; a drag from just outside a corner, where
the pointer becomes a turning arrow, turns the object about the view's axis at its base origin (`turnBy`). A dot shows
the pivot during the turn. A small
object's squares stand at least 26 px from its middle, so each is out of the others' reach and a press on the middle
still drags the object; every square and turn zone stands inside the pane, the whole box moved inward where it fits,
else each held at the pane's edge, and a turn zone held onto its corner's square stands beside it along that edge by a
reach, away from the box where the pane has room, else inward — the drag's numbers keep the real box. While a drag lasts the box follows its
preview. **A group** wears a box around its projected members. Dragging a corner scales the group and its members
uniformly, holding the opposite corner on screen. Its turn zones rotate it about the group's base origin.
A single primitive tilted out of the view's plane wears a turn outline and says why its resize squares are unavailable.
**A drag from inside** the selected object, where no handle and no camera's marker is in reach, moves it in the plane
of the nearest part of the selection under the pointer — its height kept on Top, its depth on Front. A transparent
foreground object can cover that selection and the drag still moves the selected object or group through `moveBy`.
Each step is drawn as the
handles' previews are and the last accepted one written at the release as one gesture (`drag_top`, `drag_front`).
A release writes one patch and one Undo slot. The system's cancel of the pointer, heard before the drag's end, and
Escape while it is held clear the preview and write nothing, as does a change of the selection, the view or the
layout under it; a camera's marker dragged is dropped by the system's cancel, not by Escape. A step whose edit
is refused keeps the last accepted one drawn; a release there writes nothing and says the refusal above the card
(*Not changed: A number above zero*). Read-only versions and collided occurrences keep the selection's outline alone.

**The handle overlay** (`HandleOverlay`) is the editor's drawing over a pane, never part of the scene, so a capture
holds no handle. It is given the pane's camera, the roots last read, the selected path, the tool and whether the
version is the viewer's; on another's it draws nothing. Through a perspective camera the object wears its tool's three
handles about its own origin (a group, its frame's origin). Its Move arrows have the hover tooltips **Sideways**,
**Up / Down** and **Near / Far** along their shafts.
Near / Far follows the horizontal bearing between the object and the camera. Its blue grip is shorter than the
other Move arrows and angles slightly down and to the right on screen, including when the camera rolls. Drag along
it to bring the object closer across the floor, or in the opposite direction to move it farther away. The grip
shifts inward near an edge to stay reachable. Sideways runs perpendicular to the
bearing on the floor, and Up / Down is the room's Y axis. The directions are fixed at the press and ignore camera pitch
and roll. For a camera directly overhead, its yaw supplies the bearing. *Rotate* rings turn about the room's axes.
*Scale* sticks end in a square and follow the object's own axes. The handles are 80 px at the origin's depth. Red,
green and blue identify the three directions. A held handle highlights
yellow. The perspective handles, selection box and object follow the same preview during the drag. The drag's numbers
stay relative to the geometry at the press. An arrow or a stick whose
tip would fall past the pane's edge — an object near it — is drawn shorter, to where it leaves the pane, so its node
can be pressed. A *Move* arrow that cut there would be no longer than the reach is drawn the other way along its
axis, where that lies inside — a move along an axis is the same drag either way; a stick, whose direction is its
side, is drawn as it is. A Move arrow that projects end-on or overlaps another arrow uses a visible screen grip clear of
the other handles. Its drag follows the same world direction. A shortened Scale stick or a ring seen edge-on is drawn pale,
takes no press — a press there reaches the pane — and says why in its tooltip, which a hover shows; a handle reaching
behind the camera is not drawn. Through a parallel camera a primitive wears its own rectangle in the view's plane
instead: an edge square at each side's middle, a corner square at each corner and a turn zone 18 px outside each
corner, in the markers' colour, with the resize cursors along an edge or a diagonal, and over a turn zone a turning
arrow in the pointer's place. A group has four corner scale handles and four turn zones on its projected box.
A tilted primitive wears its outline and four turn zones. Each handle is a
`Semantics` node at its drawn place: `stage.handle.<move|rotate|scale>.<x|y|z>`, `stage.handle.edge.<n|e|s|w>`,
`stage.handle.corner.<ne|nw|se|sw>`, `stage.handle.turn.<ne|nw|se|sw>`, named from the box's own sides — the side
nearer the screen's horizontal east or west, the other north or south, up being north — so the four of a kind stay
distinct however it is turned; its label and tooltip name it (*Sideways*, *Resize from this edge*).

**Snap** is a checkbox beside Move on the selected object's tool rail and is on when the tab opens. It applies
in either direction along each of the three perspective Move handles and during free drags on the Blueprints.
A moving primitive or visible group member catches where it meets another surface. A tangential slide along a
surface and an intersection already present at the start do not catch. Spheres use faceted contact geometry.
The drag says *Snapped to {surface}* while contact holds. Releasing there writes the exact contact as one move.
Dragging a short distance farther releases the snap so the move can continue through the surface. The catch
distance scales with the view, using a nominal 18 logical pixels of pointer travel. Snap answers its decision
as a trail — what was asked, the band searched, every pair of a moving primitive and a target with its decision
(`not_near`, `no_contact`, `other_direction`, `before_contact`, `beyond_band` or `eligible`) and its reason, and the
contact chosen and why, or why the move passed through — which the perspective gizmo logs as `stage.handle.snap` at
each step and a Blueprint drag as `stage.object.drag.snap` each time it reads the roots.


**A handle's drag.** A press within 24 px of a handle that can be grabbed is the overlay's alone — of two, the nearer;
the pane beneath never hears it — and any other press falls through to the pane. A drag is the handle's number now
less its number at the press: the metres along the arrow or stick, the degrees about the ring or about the view's axis
(taken the shorter way round at each step), or a corner's share of its diagonal. An arrow moves the object along it
(`moveBy`); a ring turns it about its own origin (`turnBy`); a stick grows it on that side (`resizeBy`); in a
Blueprint an edge resizes from that side, the opposite one staying, a corner scales about the opposite corner
(`scaleBy`) and a turn zone turns about the view's axis. Each step hands the caller the edit, a function of the roots,
to draw; the same function is the one written at the release as one gesture, `handle_<id>`, so the preview and the
write cannot disagree, and a size is written as the drag produces it. A handle taken where it gives no number — a ring
pressed at its own centre — starts nothing and hands the caller the reason (`at_pivot`, `along_ray`, `edge_on`) to
say; during a drag such a pixel changes nothing. An invalid size holds the last valid preview, highlights the handle red
and shows *Drag back to resize* while held. A release there, or a release whose edit is refused against the roots as they then stand,
clears the preview, writes nothing and hands the caller the refusal's code to say. The system's cancel of the pointer
(heard before the drag's end), the recogniser's cancel and Escape while a handle is held clear the preview and write
nothing. An unexpected failure clears the preview, writes nothing and is handed to the caller to say.

**The handles through a camera.** In a camera's view the camera's listener encloses the pane, a tap layer and the
handle overlay, so it hears every raw press, release and wheel signal whatever lies under the pointer. A tap — the
mouse's click or a finger's tap inside the slop — picks through the pane's camera with the ray Top and Front use and
selects the nearest live object, or none; a contact sequence that moved the camera (one finger past the slop, any
two-finger motion) selects nothing. The selected object wears the overlay's handles for the tool chosen. The overlay
reports a primary press on a live handle at the raw press, with the handle and its distance, before the camera
binds; the camera then leaves that sequence to the handle, so a held handle's drag never moves the camera, while
the mouse's right and middle buttons and the wheel over a handle still move it. While a handle is held, by a
mouse or a finger, a wheel event moves nothing: it is refused before any patch. Each step of a drag is drawn by
applying its edit to the roots last read, and the release writes the same edit as one object patch, one Undo slot,
gesture `handle_<id>`; a cancel writes nothing and keeps no slot; a refusal is said on the tab's line, a handle
pressed at a ring's centre or seen end-on in a sentence of its own. A drag still held as its object, its tool,
its layout or its camera changes, or as the view goes, is cancelled at that moment — nothing written, no slot, even
where the release comes before the next frame — and the preview cleared with it; the pointer's later release or
cancel then ends nothing.
The pick and the camera's gestures map through the frame as drawn, inside its edge. A capture receives the objects without the editor's handles and cards. **The tools** sit in a compact rail
to the left of the gizmo where space permits. The rail stays inside the pane and remains available when a selected
object is off-screen. Through a camera, *Move* (`stage.tool.move`), *Rotate* (`.rotate`) and *Scale* (`.scale`)
are exclusive choices. The selected tool is highlighted and persists when the selection or view changes. On a
group, a Scale handle grows or shrinks the entire group proportionally about its origin. On a Blueprint the
rail offers Snap and Colour, and the selection retains its Blueprint box controls. The floating camera card stays
available independently of the selection.

**The Object menu and card.** *Add* at the top opens the list of object kinds. Each object row highlights under the
pointer and shows camera, duplicate, eye and trash icons. Their tooltips read *Move Camera to this object*, *Duplicate*,
*Hide in this layout* (*Show in this layout* while hidden) and *Remove*. **The eye** (`stage.object.hide:<path>`), between
*Duplicate* and *Remove*, writes `hidden: true` — or `false` — on that object in the layout on screen through the
stage's `setHidden` and `patchEntity` (Project Specification §10.5): the object stays in its set and in the menu, its
id held, its row greyed and its eye struck through, and is drawn in no view, capture or render; a hidden group hides
what it holds, whose rows are greyed too. An epoch's overlay writes the key there alone. A set whose objects are all
hidden is still authored: no room panel replaces it, and a scene drawn on it does not say the location has no set yet. It is logged `stage.object.hide.start` and `stage.object.hide`
(the layout, the layout written — a scene's private copy where one was made —, the path, from, to, the outcome, its code, the reason and ms), with the write's own `stage.object.*`
trail. The camera action selects that row and opens a temporary perspective view. It places a 50 mm lens at
the world bounds' midpoint in X and Y, looking along −Z. The distance fits the projected corners of the object or
its group's visible parts inside the available preview frame with 20% extra extent. The lens focuses at the bounds' centre. The view is
available while editing or viewing a version. On a location, *Add Camera* saves the angle under the chosen name;
*Capture* is disabled on the temporary view, a Camera view needing a saved camera (§22.3). Choosing another view or layout closes the temporary view. On an
editable version, Ctrl-click keeps the menu open so the person can select multiple objects. Right-clicking a selected row offers *Group*. On a touch device, check the desired rows and tap *Group*. The naming dialog accepts a nonblank name on *OK*. The group is created under the members’ closest common parent. Groups can themselves be grouped. Dragging a row onto a group moves it there. Dropping a row on *The set* or *The prop* moves it back to the top level. While an object is selected its card (`ObjectCard`)
shows its chooser above a row for X, Y and Z and another for Turn, Roll and Tilt. A primitive adds Width, Height
and Depth on a third row. A group scales from its viewport handles. A pencil immediately before
the chooser replaces it with a focused name box. Enter or focus loss saves a nonblank name and Escape cancels.
The text and number boxes are keyed `stage.object.<field>` and commit on Enter or focus loss. A refused value stays
visible until corrected, and a redraw preserves typing in the focused box. Positive sizes can be entered in decimal
metres, such as `0.01`. *Colour* (`stage.object.color`) is the palette button in the selection's tool rail. The
picker shows *Current* and *New* swatches side by side. A group with different member colours shows *Current
(mixed)*. A click or drag on the colour wheel changes hue and saturation. The brightness slider and a hex
field provide precise adjustments. *Apply* writes the chosen `#rrggbb` to the selected primitive or to the
group's editable visible primitives as one undoable edit. *Cancel* leaves them as they were. An agent's
`set_field` reaches an editable value by the object's path and the field
(`set.lamp.position_m.0`). A dragged object on *Top* moves in X and Z, on *Front* in X and Y, in the plane of the
primitive pressed: the press must be on the selected object, a group's on any of its primitives, and a camera's
marker in reach wins. The drag's world offset is taken into the object's parent frame and the coordinates it moved are
rounded to the centimetre. An occurrence of an id that two live objects hold is locked, saying why, with *Remove* alone
offered.

**One gesture, one patch, against the file as the patch runs.** A box committed, a colour applied, a move, resize or rotation ended, *Add*, *Duplicate*,
*Remove*, grouping and a drop into a group or the root are each one `patchEntity` of the version on screen. The edit (`filmopen_stage`'s `setValue`, `moveBy`, `turnBy`, `resizeBy`, `scaleBy`,
`addObject`, `duplicateObject`, `removeObject`, `moveInto`, `groupObjects`) is computed inside the patch from the roots of the document
the patch holds, and the root it returns updates the selected layout’s `set` or the prop’s `shape`. So gestures queued one behind another
compose — X then Z both land —, *unchanged* is judged against the file, and two quick *Add*s take two ids. A new object
is named after its id, *Box 1*, and selected, as a copy and a moved object are; after *Remove* none is. *Remove* and the
old place of a move write `off: true`; no key is deleted. *Group* creates a named group and reparents its members in one patch, preserving their placement. If a group and one of its children are both selected, they move together once. An edit refused — a bad value, a part of a kind the app cannot read, a group into
itself — writes nothing and is said under its box, or above the card for the other gestures, in the app's words.

***Undo*** (`stage.object.undo`) takes back one object edit, camera pose or lens edit, or camera addition or deletion. For an object it holds the file's
own root before that gesture and as it wrote it, copied; a refused or unchanged gesture leaves the slot as it was, and
another that writes replaces it. *Undo* is one patch that writes the root back only where the file's root, as the patch
finds it, is still the one the gesture wrote — a key absent before is absent after, and a file with no root before has
none again; otherwise it is refused above the card, *This set changed since; nothing undone*, and the slot is kept.
Undo first waits for the existing write and checks its captured viewer and Location authority. While its patch runs *Undo* holds the slot, so a second press queues nothing. A successful undo empties the slot and
selects no object, since the step taken back may have made or moved it; leaving the tab, or another version on screen,
drops the slot. Camera pose and lens edits use that same slot. Their Undo restores only the changed values while they still equal what the gesture wrote; unrelated current values survive. A first edit of an inherited camera removes its own values again. A camera addition or deletion uses that same slot. Undo restores the camera’s previous entry if it still matches the change being undone. Disabled, *Undo* says *Nothing to undo*. **Ctrl+Z** (⌘Z on macOS) runs *Undo* as the button does wherever the focus is inside the tab, the host's header (the Scene's *First* and *Last*) included — a press on the pane takes the focus — and does nothing where the button would be disabled or absent; a focused text box keeps its own Ctrl+Z, and the set is left as it is. The Location, the Prop and the Scene tab share it.

**The markers.** On *Top* and *Front* each readable camera is a dot with its name and a line where it looks — its
forward direction in the view's own plane, foreshortened; a camera looking straight into or out of the view is a ring.
The selected camera's dot is larger. A press within 24 px of a dot selects that camera; on a version the viewer may
write, dragging it moves it in the plane of its own height (*Top*: X and Z) or its own depth (*Front*: X and Y),
through `pointOnPlane`. The two coordinates moved are rounded to the centimetre; the one the plane holds is kept as the
file has it. A drag another gesture takes writes nothing.

**The camera card** (`CameraCard`) uses the same shaded card styling as *General*. It floats above the Location
or Prop viewport. When an object is selected, its property card uses the same styling and sits directly below.
The camera header shows an icon and the current view as the pull-down (`stage.view`). An editable saved
camera has a pencil immediately before its name. The pencil replaces the pull-down with a focused name box.
Enter or focus loss saves a nonblank name and Escape cancels. The fixed Blueprint views and temporary object view
have no rename action.
The see-through switch and a number sign share the row of a perspective camera. The number sign opens number fields.
**The see-through switch** (`stage.view.transparent`, *Show objects see-through* / *Show objects solid*) draws every object of the camera view at half opacity, as a Blueprint draws them — a capsule's and a face disc's primitives included, a posed mannequin as the Blueprint draws it — so that a camera moved behind a wall still sees the set; pressed again, the objects are solid. It is a view setting of the open tab, never written; captures and renders are never see-through, and in a Blueprint the switch stands disabled in the view card's header, its tooltip *A Blueprint already draws objects see-through*. The pane builders take the opacity as `objectOpacity`, through the Location's and the Prop's adapter as through the Scene's pane.
**The picture switch** (`stage.view.rendered`, *Show the rendered picture behind the figures* / *Show the clay set*) stands beside the see-through switch on a Location's and a scene's camera view, and draws, in place of the clay set, the location's rendered picture of that layout through that camera — its Camera view's take in use (§9.0): the pick, else the first usable take — with the view's other layers over it: on a scene, its characters and props, as capsules or mannequins, never hidden by what stands in front of them, so a figure behind a lectern is drawn over it. The picture is placed as the set picture it was rendered from was drawn, at the film's frame: centred, its longer side the pane's longer side (`backdropRect`), so the clay's own projection falls on it. The objects are drawn solid and sharp over it — the see-through switch and depth of field give way while it shows — and the sky is left out. It is a view setting of the open tab, never written. Where the Camera view of the layout and camera on screen holds no usable take, or none names them, the switch stands disabled with *No rendered picture of this camera: render its Camera view on the location's Edit tab*; in a Blueprint, *A Blueprint has no rendered picture: look through a camera*; a Prop has none. A picture that cannot be read draws nothing behind the figures, the set left out still, and the log says why once per picture in the open canvas; pressed again, the switch brings the clay back. While the picture shows, the undrawn set cannot be selected, and its cage and handles are released; figures and props remain selectable. The hosts offer the picture through `StageCanvasSlots.backdrop`, read by `StageBackdropReader`, which logs each new answer once.
A Camera view take uses the existing media freshness status (§6.9). A render becomes outdated when the location's
content time (including camera or set edits) is later than its request's `asked_at` or a later `checked_at`, compared
to the second. All location content edits count; freshness does not compare individual camera fields. Inherited takes
compare the selected base's time. Recorded sources, prompts, stage and inputs retain the ordinary media rules;
a non-render record stays current, and a missing render record or render time is unknown. The location's Camera
card wears the ordinary red outdated outline, and the picture switch's tooltip says *Outdated*. An outdated picture
remains available to draw; its freshness and reason are logged with the backdrop read.
The four-way Move icon on that face returns to the pads (`stage.camera.controls.mode`). The numeric face shows
X, Y, Z (m), Turn, Tilt, Roll (°),
Focal length (mm), Aperture and Focus (m). The fields use their exact paths under `cameras.<id>`. A box commits
on *Enter*, when it loses focus, or when the card switches back to the graphical controls. A nonnumeric
value or nonpositive lens value is refused under its field. Clearing Aperture or Focus removes its own key.

**Lens controls.** The three compact vertical sliders stand beside the pads in a wide card and below them in a narrow
one. In the wide card the five headings share a row.
*Lens* is the left slider. It sets the focal length (`lens.focal_mm`) from 18 to 200 mm in 1 mm steps.
*DOF* adjusts the aperture (`lens.aperture`). *Focus* sets the sharp plane (`lens.focus_m`) on a logarithmic
0.001–1,000 m scale. The short labels have full-name tooltips. Each rectangular thumb displays its value.
The focus readout uses up to two decimal places below 10 m and one decimal place from 10 m. The saved value keeps its precision. The number fields accept values
outside the sliders' ranges. **The depth-of-field square** (`stage.dof`) is drawn under the DOF and Focus sliders,
which stay where they are: outlined while depth of field is off, tinted while it is on; a press on the square — on a
heading or the room around the rails, not on a slider's track, which keeps its own drag and tap — turns depth of field
on or off. Its semantics carry `toggled` and its tooltip *Show depth of field in the Camera view* / *Hide depth of
field*; there is no eye on the header or the panel. The number-fields face has no rails and so no square: depth of
field is turned from the graphical face, and stays as it was while the numbers show. Off, those two sliders are dimmed and remain editable. Depth of
field applies in the perspective view and its captures on the Location and Scene tabs (§24.4). Blueprints stay sharp.

The Up and Down keys move a focused thumb in that direction. Each changed slider value previews in the active
perspective viewport as it is dragged. Release writes the value
once through its camera field. The viewport keeps the preview until the write settles. A cancelled drag or refused
write restores the effective camera. The card logs a slider's gesture whole: `stage.camera.slider.start` with where
it was grabbed and what the card holds, `.preview` with each step's value, its number and the time since the start,
and `.release` or `.cancelled` with the field, the values, the steps and the gesture's elapsed time. Depth of field is a viewing choice for the open tab.

**Autofocus** (`stage.camera.autofocus`) sits below the Focus distance slider in an editable perspective view.
Pressing *AF* shows *Click on the item to focus.* and arms the viewport. A click or tap sets the focus plane at
the camera-axis depth of the nearest actual surface under that pixel. It leaves object selection as it was and
enables the depth-of-field preview. The existing aperture and focal length are kept. A click on empty space
leaves the picker armed. Hiding the floating cards leaves AF ready to pick a previously covered surface.
Pressing *AF* again, Escape, or changing the camera or layout cancels the pick.
The log records the armed view, the hit trail and distance or the miss, and whether the focus change held.

**The Move and Turn pads** stand side by side in the compact camera card. Turn is an upright disc with four inner
sectors around an eye and two outer arcs for roll. Move uses the same layout. Its inner disc tilts to distinguish
forward and back along the floor from the outer raise and lower arcs, which use the same silhouette as Turn's roll arcs.
Each sector's whole shape is its hit
target (`cameraPadSectors`), the sectors kept apart by a thin gap, the centres taking no press; the keyboard reaches
every sector in turn. **The centres** — the eye and the four-way arrows (`stage.camera.help.turn`, `.move`) — open
one *Camera controls* help (`stage.camera.help`) — where the centre's circle reaches a painted sector, the sector
takes the press —: the mouse's, the trackpad's and the touchscreen's three ways to
move the camera in its view, and *Moving closer or farther keeps the camera at the same height and preserves the lens
setting.* Hovering, keyboard focus and a tap open it and it never moves the camera; it stays while the pointer is over
the centre or the help and closes when the pointer has been over neither for 300 ms — the time to cross from the
round centre into the help —, on a tap outside them, on Escape wherever the focus is,
when the centre loses the focus, when the page scrolls under it and when the pads go — no reading deadline; it sits under its centre, else above, kept 8 px inside the
window and scrolled where the window is shorter. Logged `stage.camera.help.opened` (the pad, the camera and the
cause) and `.closed` (the cause and how long it was open, ms). Each sector is a button with its tooltip (*Move forward*, *Move back*, *Move left*, *Move right*, *Raise*, *Lower*, *Turn left*,
*Turn right*, *Tilt up*, *Tilt down*) and its identifier `stage.camera.move.<forward|back|left|right|raise|lower>` or
`stage.camera.turn.<left|right|up|down|roll-clockwise|roll-counterclockwise>`. A press is one step of `nudgeCamera` (§5.16): *Move* 0.25 m along the floor
the way the camera faces, or sideways, keeping its heading; *Raise* and *Lower* 0.25 m, *Lower* stopping at the floor;
*Turn* 15° where the camera stands, the turn the sum and never wrapped; *Tilt* 5°, stopping at straight up and straight
down. *Roll* rotates the picture 5° around the lens axis and keeps the camera's position and aim. The floor and the
±90° bound the pads only: a box, the JSON editor and `set_field` take any number. A press first
commits every box as leaving it does, then steps from the pose the card holds — the draft's values (the tab reads the
3D session's draft, §22.4) with what a box or an earlier press handed on and has not landed, a refused box's value
from the draft unless an earlier press handed one on —, so presses made faster than the
writes land each land; the moved boxes show the step at once, focused or not, and leaving them writes nothing — but a box whose text was
refused keeps its text and its reason, the press written from the draft's value. A press
that changes nothing — *Lower* on the floor, a tilt at its bound — writes nothing; a camera the file holds below the floor, or tilted past ±90°, is brought to the bound by *Raise* or
*Lower*, or by *Tilt up* or *Tilt down*, whichever is pressed, where its step would still end past the bound. On a version that is not the
viewer's the pads are drawn and disabled, each arrow saying *This version is not yours to change.*

**The camera's own gestures in its view.** In the Location and Prop perspective viewport,
`CameraGestureArea` and the pure `CameraGesture` (§5.16) give the mouse's primary drag to Turn when nothing is
selected and autofocus is idle. The drag changes pitch and yaw. Scrolling with that button held rolls the camera.
The secondary drag moves along the floor, sideways and forward or back. Scrolling with that button held raises
or lowers the camera. The matching pad's centre inverts during a held motion and returns on release or cancel.
An ordinary click remains selection. The middle button still moves sideways and up or down, and the unheld wheel
moves forward or back. The Scene tab keeps its own mouse mapping (§24.4). One finger looks round
once it has moved farther from its press than the tap's slop (`computeHitSlop`, the platform's distance within which
its own tap recogniser still calls a contact a tap: recognition, not a limit), from the pixel where it crossed, so
the picture does not jump. Below the slop nothing is stepped and the release is a tap, so a contact is a tap or a
look, never both, and two contacts are never a tap. Two
fingers sliding together move sideways and up or down, and two spreading or pinching move forward or back, a doubling
of their spacing four presses (`cameraPinchStepsPerDoubling`); a trackpad's pan and scale are the two fingers', its
scale told from its pan past 1.05 (`cameraTrackpadPinchThreshold`). Two fingers are told apart once, the first past its
slop (the framework's pan and scale slops) locking the gesture to a slide or a spread, a slide winning a tie; a finger
joining or leaving rebases the origin, so the camera does not jump, and drops the lock. The lens is never touched, a
look never moves the position, forward and back never the height; the floor and ±90° tilt bound it as they bound the
pads. **One owner per contact sequence**, chosen at its first
contact and kept until every contact lifts: a mannequin ring within 24 px on a version the viewer may change takes it
(the Scene tab's rings, §24.3; a mouse's right or middle button never does), as does a primary press a handle
holds in a Location's or a prop's camera view; everything else is the camera's. **The gesture binds at its start** its target — the camera's id, or the Scene
block — its starting pose, the card's (every box committed first, as a press does, so a number typed and not written is
its start, the box then giving up the focus so it follows the camera the gesture moves), and the frame it maps through; it is previewed while held on that target alone and written **once, at the
release of the last contact**, through the camera's transaction with only the moved indices of `position_m` and
`rotation_deg` set, both in one patch where both moved, the rest of each triple, the lens and the name kept; an
epoch's overlay gains the moved key whole. A cancelled pointer, or the view closing, writes nothing and drops the
preview. **Each wheel event is one write** whose step is applied to the camera as the document holds it as its patch
runs (the effective camera, an inherited one included), so events queued before a rebuild each move it; a wheel step during a held gesture joins that gesture, previewed
with it and written in its one write. A coordinate or angle the gesture did not change keeps its value as held: a level look never brings a tilt typed past
±90° to the bound, only a vertical one does. On a version
not the viewer's the gesture is refused at its start and nothing moves. Logged `stage.camera.gesture.owner` (the
owner and why), `.start` (the binding, or the refusal), `.slop` once as one touch leaves the slop (the press, the
pixel, the distance, the slop, *a look from here*), `.locked`, `.rebased`, `.bound`, `.end` (before, after, moved, totals,
mappings, bounds, steps, the decision — at a touch's end inside the slop the farthest it went, the slop and *a tap:
nothing stepped, nothing written* —, ms), `.settled` (*accepted into the draft* or refused), `.cancelled`, `.wheel`
and `.wheel.step` at info (a wheel step joined to a held gesture logs `.wheel` with that decision), the box a gesture
unfocuses `stage.camera.box.unfocused` (the field, the pose, `by` — `gesture`, or `add_camera` for *Add camera*'s
copy of the camera on screen — and its reason), and each accepted preview step, also at info (`stage.camera.gesture.preview`, its input and the
pose), then the write's own `stage.camera.*` or `stage.edit.buffered`. Not handled: a stylus, the keyboard on the
viewport, the web's trackpads (they report scroll, and dolly).

**The slider's ten positions** are the full stops f/1, 1.4, 2, 2.8, 4, 5.6, 8, 11, 16 and 22 (`apertureStops`): a
range of the control, not of the format, which takes any number above zero. A value off the stops (3.5, 0.95, 32)
shows its own number, the thumb at the nearest stop, and is kept and drawn until the slider is moved; nothing is
rounded. Released, the slider commits once, its stop, through the same door as a box — a drag across several stops is
one write; a thumb let go where it was grabbed, or on the value the file holds, writes nothing, so a value off the
stops is never rounded by a tap — but on a lens with no aperture the thumb's stop is chosen, so f/1 is one gesture; each release logs `stage.camera.slider.release` with where it was grabbed and let
go, the value held and the decision —, and shows what it handed on until that write
ends; a refused one follows the file again, its reason under it. It has no *none*: once set, an aperture is removed in
the JSON editor or by `set_field` with nothing. On another's version it is disabled, *This version is not yours to
change.* its tooltip, its value still legible. Its semantic value is its text. The depth-of-field square under it and
the Focus slider (§22.2) turns depth of field on and off (§24.4). Every
number committed reaches the write queue; whether it changes anything is decided against the document as its patch
runs, so a value typed back before an earlier one lands is written, and a value the file already holds writes nothing.
A box keeps what it handed on until that write ends; if it held, the box follows the file again. A box typed in and
not committed when its card goes — the page left, another camera or object chosen — is committed then, through the
film's controller the tab took while it was on screen. A refused value
corrected elsewhere — through the registry — releases the box, which follows the saved value. Beside the pane where
it is at least `Breakpoints.overviewTwoColumns` wide,
below it otherwise. Where the version is the viewer's, the card registers with `FieldRegistry` under those keys, so an
agent's `set_field` commits as a box does; on another's version the boxes are locked and nothing registers.

***Add Camera*** opens a naming dialog. *OK* accepts a name with at least one non-space character, trimmed; *Cancel*
dismisses the dialog and writes nothing. On acceptance the location gets a camera with that display name and a free
`camera-<n>` ID — free across every version of the location, so a sparse override in another epoch never shares it —,
where the view on screen looks from as the name is given, then chooses its view, the selected object kept. From a Blueprint it is `addedCameraAt` (§5.16) of the view as it is drawn —
its zoom and its frame —: 35 mm, straight above or straight in front of the middle of what is seen, far enough back
from the plane through the room's middle to show the width the Blueprint shows; or, where the room is narrower than
the view, above or in front of the room's middle, far enough back to show the room's own width — the room being the
set's bounds, never grown by its cameras; the default 6 m on an empty set —; its pose as computed. Where the room panel stands in the Blueprint's place, the
Blueprint is fitted as at its first draw — to the default 6 × 3 × 6 m on an empty set — at the camera's own 16:9
frame. From a camera's view it is a copy of that camera as its card holds it — every box committed first, a number
typed and not yet written included — with its whole lens as the boxes' writes leave it. A whole number in a box, a
copy or a write is shown and written as an integer only where an integer holds it exactly (`wholeNumber`); a number
past that range stays as it is, never cut to an integer's largest.

The trash button beside a saved camera deletes that entry, or hides it at the current epoch if it is inherited. Deleting the camera currently used as the view returns the pane to *Top*. On read-only locations the person can choose a view and the camera editing actions are disabled.

**One gesture, one write.** A drag ended, a box committed, the slider released, a press of the pads and *Add
camera* are each one `patchEntity` of the version on screen, writing only the keys it moved — `position_m`, `rotation_deg`,
`lens.focal_mm`, `lens.focus_m` or `lens.aperture`, or the new camera whole — so the lens's other values survive a move, and an inherited camera moved on an epoch's overlay writes only the moved
key there. Within a triple only the coordinates the gesture moved are set, on the triple the file holds as the patch
runs, so two commits queued one behind the other both land. A press that moves two coordinates of a triple — a travel at a heading that is not a
right angle — is one patch through the write a drag uses, never two box commits. A writer's refusal is said under the
box, or above the card for a drag, a press or *Add camera* — the moved boxes then back on the file's numbers —, in the app's own sentence where it has one (a changed file, a read-only film, a draft not
written), else by its code. Lens and pose controls commit each change directly.

**Clearing a lens value** — Focus (m) emptied, or `set_field` on `lens.focus_m` or `lens.aperture` with nothing —
removes the key the file itself holds, and every object the removal leaves empty, in one patch that makes nothing on
the way. On the base the value is then absent. On an epoch's overlay the base's value stands again (§8.2's
inheritance): the box shows it, and the log names it the effective value. Where the overlay holds no value of its own,
nothing is written and the box refills with the inherited one: no value is suppressed. Each logs, beside `field`,
`typed`, `before`, `after`, `held`, `wrote` and `ms`, `removed: true`, `inherited` (the base's value on an overlay),
`effective` and `effective_from` (`inherited` or `absent`); the inherited-only case is `stage.camera.unchanged`, *the
file holds no own value: the inherited one stands* (on the base, *the file holds no value: nothing to remove*).

**Deleting the 3D view.** On a location, a trash can at the right end of the Layout and Camera toolbar (`stage.delete3d`, its tooltip
*Delete the 3D view*) asks *Delete the 3D view?*, explains that the public layouts and cameras saved in this version will be deleted and private records stay, and proceeds with *Cancel* and a destructive *Delete*
(`stage.delete3d.cancel`, `stage.delete3d.confirm`, 44 px). *Delete* removes the version’s own public layouts and cameras in
one patch of the version on screen, through the writer and its re-read. The location's `stage_notes` stay available
for the next build. The room panel then stands in the pane's
place — but on an epoch's overlay over a base with a room, whose own public records go and whose base's room then shows again, as
the dialog says in a second line (*This period then shows the base's room again.*); a file changed since it was read is refused as everywhere, nothing written and the reason said above the card.
Every record carrying `private_to` is retained unchanged, including a scene's private layout and camera.
The trash can is disabled with its reason on a version the viewer may not change, and on one that holds no public record of
its own — an epoch's overlay whose set is all its base's, which only the base's own trash can removes.

**A set's colours** (Project Specification §10.5). The tab's own writes store a set's distinct colours themselves, as the
writer would, so that the file holds exactly what the tab wrote: every object gesture (`_objectPatch`; *Undo* excepted, which writes
the previous root back exactly — on a set the rule made; one whose old entries already shared a colour is stepped
again by the writer) and a layout's copy. A new object is stored with the renderer's `#aaaaaa`, and an object given
a colour another top-level object or group already holds — by *Add*, the palette, *Duplicate*, a move into a group, *New
group* — is stored 5 steps away, with no message; the pane and the palette show the stored value, and the undo slot holds
it (`StageEdit.withColours`).

**The first camera.** A set that holds a live object has a public camera: the writer adds `default`, with no position, where a
write leaves none. **A camera with no `position_m`** is the front view fitted to the set it shows, at the film's frame
(`projectFrame`), 85 mm (`readCamera(record, fitted:)`, `StageRead.fittedCamera`); it stays right as the set grows.
Its first geometry or lens edit — a drag, a typed coordinate or the lens — stores that pose whole first
(`storeFittedCamera`), then the edit; *Add Camera* looking through it copies that pose with the fitted lens, the source left
as it was. **The last camera**: the camera menu's delete of the set's last readable public camera is refused with *We need at
least one default camera created. Click the trash can to delete the whole 3D set if you don't want it.* — nothing
deleted, no dialog.

Picture writers receive the `id`, `name` and `notes` of camera objects from the existing source and context only where
the camera is public, not `off` and has non-empty purpose notes. This descriptive projection leaves camera geometry
out of the writer's input and omits `cameras` entirely where no camera qualifies. A location without notes changes
no prompt. A frame's Basic writer includes the kept camera words beside the block it serializes. Where these words
are handed, Smart's instructions explain in one sentence that `cameras` describes what each kept camera is for, by
its notes.

The stock *Create my 3D set* action writes one sentence in the `notes` of each camera it makes, explaining
what that camera is for. *Create my 3D set*, *Change my 3D set* and the scene blocking action judge a camera
by its notes where present, otherwise by its name.

### 22.3 Capture

***Capture*** (`stage.capture`) on a location's tab adds a **Camera view** (Project Specification §10.5): the layout on
screen and the saved camera looked through, written at once as `camera_views.view_N = {layout, camera_id}` in one
`patchEntity` under the gesture's binding, after a box being typed in commits and the last camera or object write
lands. `N` is the first number no version or epoch of the location holds under `camera_views`, `media` or `prompts`,
open drafts included (`cameraViewIds`, `nextCameraViewId`); no counter is kept, so an id nothing holds any more may be
given again. A pair the effective read at the gesture, or the version's document as the patch runs, already holds is
said — *This camera view is already in the Camera box* — and nothing is written; otherwise the app's messenger says
*Camera view added: <layout> · <camera>*. No picture is made: the view's place in the location's Camera card (§9.3)
renders it. On *Blueprint · Top*, *Front* and the temporary object view *Capture* is disabled with *Look through a
saved camera to add its view*; where the set draws nothing, with *Nothing to capture yet: the set is empty.*; on a
version the viewer may not write, with the read-only reason. A `camera_views` that
is not an object is refused in words and never replaced. A refusal stays on the tab's line until the next *Capture*.
Logged as `stage.camera_view.start`, `.added` (the pair and their names, the id, every id held and where, the decision,
`ms`), `.exists` (the id and where it was found) and `.refused` (`notCamera`, `readOnly`, `projectNotOpen`,
`malformed` or the write's own code, and why); the wait as `stage.capture.wait`.

**The picture capture** (`StageCapture`) saves a view as a picture in an entity's *Designs* — the default, which the
scene's capture gestures keep while their buttons are not offered (§24.5) — at the film's frame — the pane's view drawn again at its own shape, scaled so that the rectangle its
lines enclose is the film's frame, and that rectangle kept (`CaptureFrame`: the render's size, the crop, the saved
size) —,
tagged `clay-<n>`, so a render's prompt names it `@md_clay-<n>` and becomes an edit of it. It is run by the film's
controller, not the widget, so it ends where the person has gone; the tab shows *Capturing…* and its spinner while one
runs, and the last refusal inline (`stage.capture.line`), kept there until the next *Capture* starts, though a capture
that started before it lands meanwhile; the message *Captured as @md_clay-<n>* goes to the app's
messenger, and so does a refusal once the tab is gone. The caller may name another place and size: a block's first
frames at the film's delivery size (§24.6), which are not tagged (step 9 does not run). A perspective capture uses
the state of the depth-of-field square at the press. A Blueprint capture is sharp. In order:

1. **The binding**, at the gesture, before anything is awaited: the film's controller, the insertion and the target,
   and the film, the viewer and the write policy (`bindEntityWrite`), kept for the tag's patch; a box being typed in
   loses the focus, which commits it.
2. **The last write waited for** — the box's commit, else the last camera or object write — inside the operation, so
   what is captured is what the card shows; a tab closed meanwhile does not end the capture, and a viewer changed
   meanwhile is refused by the identity check below, before anything is inserted.
3. **Everything typed written** through the one door (`OpenDrafts.write`, §7.1): a capture pressed straight after
   typing waits for that write and goes on. Only a write that failed refuses the capture, at stage `settle`, the
   result carrying the write's own error (`CaptureOutcome.cause`), which the tab says as *Not captured (settle):*
   and its sentence (`writeProblemText`);
   `stage.capture.refused` logs it at error with the cause's code and text, its file and its stage. What
   is drawn is then answered by the caller's function (`StageDrawOf`) on the film as it is now: on a location
   `locationDraw`, the effective set and the view's camera; on a scene the bound block re-found (§24.5). It answers
   the objects, the posed figures and the camera frozen together (`StageDraw`), or a refusal, and the renderer
   (`StageRender`) takes the objects and the figures. The same function is asked once at the gesture too, for what
   `stage.capture.start` logs; only its answer after the settle is drawn.
4. **The read**, what `StageDrawOf` answered after the settle — on a location the settled effective read as §22.1
   draws it —, and the view's camera, the pane's own: on Top and Front the Blueprint the pane holds — its fit, every
   *+*, *−* and box zoom —, carried in the shot (`StageShot.pane`), drawn through its parallel camera, so the picture
   is a true plan or elevation too, its fit in the trail (`blueprint`, `fit: held, as the pane drew it`, in
   `stage.capture.start` and `.settled`), and refused `notDrawn` where the pane drew none; else the camera itself. No
   camera value is changed, refitted or scaled.
5. **The frame**: rendered at the pane's shape — the film's frame on the axis its lines span, the frame plus an even
   margin on the other — by a `ClayRenderer` of its own, closed whatever happens, then cropped to the film's frame,
   centred at whole pixels (`cropFrame`). Every lens value depends on the frame's shape alone, so the saved picture is
   pixel for pixel what the lines enclose in its geometry; depth of field's blur, drawn at another pixel size than the
   display's, is approximate (`dof` in the lines). `stage.capture.start` carries the pane, the render, the crop, the
   size's source (`size_from`: `film_frame`, or `format` for a first frame) and why; `.frame` the render, the cropped
   size, the crop and their times. A uniform frame is kept.
6. **The PNG**, by `dart:ui`, opaque over light grey `#e6e6e6`. With depth of field on, that grey is drawn inside the render (§21). Otherwise the PNG encoder lays the clear sky over it.
7. **The identity**: where the viewer or the write policy changed since the gesture, the capture is refused at
   `identity` and nothing is inserted.
8. **The insertion** of the bytes (`MediaInput.bytes`, `FilesSource`) into the place asked — `designs` by default —, images only, and its job waited
   for: the job's views are subscribed to before the job is read, so a job that ended at once is still seen; a job that
   stops to wait (`waiting`, `needsAttention`) is reported with its code and job, apart from one that failed or was
   cancelled. Nothing is retried, timed out or rolled back.
9. **The tag**, in one `patchEntity` under the gesture's binding: `n` is one above every `clay-<k>` the film's tagged
   media and the patched document hold as that patch runs, so two captures queued together are `clay-1` and
   `clay-2`; `preview` is taken back only where it was absent and the insertion set it to this take.

A film-wide number across two locations is not kept, and a capture the app closes on between its job and its tag
leaves the picture in *Designs* untagged, where the tag dialog names it.

**Any place.** `StageCapture.run` serves the place it is handed: *Designs* by default, tagged as above; any other — a
block's first frames, a render's `set_views` — lands untagged (step 9 does not run); the insertion never makes a
picture of `set_views` the `preview` (`withEntriesInserted`), so nothing is taken back. The outcome carries the landed
take (`CaptureOutcome.reference`). `locationDraw` draws a layout and a camera named by id wherever a record
of that id stands and is not off, a scene's private one included, as the Scene tab resolves an anchor (§24); the 3D
tab's menus hand public ids only, so *Capture* draws as before.

**The drawing for a render** (`SetPictures`, `filmopen_state`; `StageSetPictures`, here, wired in the root). `views`
reads a location's public layouts and cameras with their names and its Camera views, each with its picture in use (`takeInUse`: the pick, else the first usable) where
one is rendered; asked at a scene's frame (`SetFrame`: the scene version, the block, `first` or `last`), it answers the
one pair in force there through `readScene(...).block(...)` — the anchor's layout and camera by id, a private one
named by its id, or the first public camera where the anchor names none (`cameraFrom: first`) — and no pair where the
shot names a layout or camera that is gone or off (`frameUnavailable`), as the Scene tab's capture waits. `draw`
draws a layout of a location version through a camera into the `set_views` of the entity a render is for, at the size
asked with the pane equal to the frame (no crop) and no depth of field, through `run`; it writes the destination's
`set_views` entry alone — where the location is its own destination, that entry and nothing else of it. Every call
draws again; nothing is reused, retried or cleaned up. `render` answers the Camera view's picture in use and draws
nothing (`not-rendered` without one, `no-camera-view` with no view of the pair); `ids` draws the same frame as a
flat pass and `depth` as a depth pass (§21, through `passes`), kept and logged as a clay drawing is, the frame's read
naming its `pass`. The `ids` PNG keeps uncovered pixels transparent (alpha 0) and covered pixels opaque in their
stored object colour; ordinary clay still lays its clear sky over `#e6e6e6`. The existing `stage.capture.png` line
names the background, encoding and reason for that choice. A drawing asked for a film that is not the one open — another film, or one the person closed
(`isCurrent`) — is refused `identityChanged` before anything is resolved or drawn. Without the stage the default answers *not available*.

### 22.4 What it logs

Everything is logged whole, and nothing is masked:

- `stage.set.views` — the location or frame asked, the viewer, the version read, the layouts read, each layout and each camera left
  out and why (`private`, `off`) with the choices' trail whole, the Camera views read and skipped; at a frame the block's read whole, `firstCamera`,
  `cameraFrom`, `layoutSelection`, `unavailable` and the decision (`pair`, or `no-frame` with why), and the answer —
  the blocks the anchor walks read stand once as `anchorBlocks`, and a camera's or a staging's walk that read the same
  says `as anchorBlocks` in their place; within a read batch (§6.2) a scene's read is made once;
  the walk staging and camera both took is a top-level `walk` — `id`, `before`, `adds`, `steps` and `why` —, the
  trail's two `anchors.steps` and staging's `layers` saying `as walk` and both `skipped` lists keeping only their
  entries that are no step: a walk's steps before its block are the same for every block asked after it, so each
  block's are written once per batch and log destination, in `adds` on the first completed walk past it, and a
  line's walk is the `adds` of every line of its `id` up to it, taken to `before`, then its own block's `steps`
  (`why` says how `layers` and `skipped` come back); outside a batch, and after a roll or an added sink, a line's
  `adds` holds every step before its block;
  `stage.set.draw.start` — both stems, `group: set_views`, the layout, the camera, the output, the size and where it
  came from, `explicit` and `from` (`public` or `explicit_record`); `stage.set.draw.done` — the reference, the job, the
  PNG's bytes and SHA-256, `reused: false` and why, ms; `stage.set.draw.refused` — the code, the reason, the trail, ms;
  `stage.set.render.resolved` — the Camera view, its reference in use and `how` (`picked | first_usable`) or why none; and `stage.capture.*` with
  `place: set_views` and `tagged: false`.

- `stage.tab.open` and `stage.tab.read` — the stem, the root, epoch, decision and whether a draft stood in, the read
  whole (on a prop `cameras: n/a`, its file's `cameras` not read), `setObjects`' trail, the duplicate ids
  (`liveIds`), every camera's read, the fitted bounds, whether they are the default bounds and why, the viewer, whether
  the version is editable, ms; `stage.read` — the stem, the root, its stored, inherited and effective values, the
  objects' and the live ids' trails, ms; `stage.view.default`, once as the tab opens on the version — the stem, the view chosen
  (`camera:<id>` or `top`), the camera and the public ids in order (`first_of`), why (`first-camera-readable`, `no public
  camera: Blueprint · Top`, `no public camera readable: Blueprint · Top` with each unreadable camera's problems, `a prop has no
  cameras: Blueprint · Top`), the first camera's read, the camera ids read (`n/a` on a prop), `elapsed_ms`;
  `stage.set.colours` (`door: edit`) — the stem, the root, the layout, the gesture, the colour rule's answer whole, what it
  wrote and `ms`, at info where it wrote, debug where it did not; `stage.camera.stored` — the stem, the camera, the gesture,
  the record before, what was written, the fitted camera, the frame, the bounds, why and `ms`, at a positionless camera's
  first write; `stage.camera.last` — the stem, the camera, the public and the readable cameras, the decision (`refused`, or `allowed`
  where another readable public camera stays), why and `ms`;
  `stage.view.chosen`, `stage.view.start` and `stage.view.ok` — the view, where
  its camera came from (`fitted` or the camera's id), the projection (`orthographic` or `perspective`), its values
  (`ortho_height_m` on a Blueprint), the frame, the fitted bounds, and on a Blueprint its fit whole (`blueprint`: the
  view, the centre, the metres seen top to bottom, the bounds and the frame it was fitted to (`fitted_frame`), the
  extents across and up, which limits, the margin, whether it was `fitted` at this draw or `held` and why, the frame
  drawn and its pixels to the metre), ms, all at info; `stage.view.refused` (a warning), once per view, frame and
  read — the view, the frame, the fitted bounds, the code `no_extent` and the reason, ms; the renderer's `clay.*` events as it
  gives them.
- `stage.zoom.start` — the stem, the view, which (`in`, `out`, `all`, `box`), the held view before whole, the frame,
  and for the box the rectangle in pixels, the pointer's steps and `drag_ms`; then `stage.zoom.ok` — the same with the
  view after whole (its trail: the factor, or the rectangle in pixels and metres and which side limits), the factor or
  the bounds fitted, the reason, the pixels to the metre, ms; or `stage.zoom.refused` (a warning) — the code (`no_box`
  for a rectangle without a width or a height, its sides in pixels in the reason; `bad_shape` for a view that is not
  finite and above zero, the reason the arithmetic's), `nothing zoomed`, ms. `stage.zoom.box.armed` — the view,
  `armed` true or false and why (pressed, pressed again, the rectangle used or no box, cancelled, the view changed,
  the tab left);
  `stage.zoom.box.start` — the pixel pressed, the frame, the camera marker and the object under it, and the decision that the
  rectangle takes the drag; `stage.zoom.box.step`, at each move of the pointer — the step's number, the pixel, the
  rectangle in pixels and in metres; `stage.zoom.box.cancelled` — the cause (`pointer cancelled`, `pan cancelled`,
  `disarmed`, `the view changed`, `the tab was left`), the rectangle, the steps, `nothing zoomed`, `drag_ms`. All at info but the refusal.
- `stage.panel.offer`, once per new values — the stem, `shown` and why (`the set is absent`, `the set is empty`; or
  not shown: `an authored set`, `read only`, `a prop`, `a camera is the chosen view`), and where shown each picture (`media`, `group`, `checked`,
  its entry whole, the thumbnail's source and name), the entries left out and why (`deleted`, `archived`, `listed
  already`), the assistant, whether it offers a `manual` action of the section — its id and every candidate — and,
  where not, why (`no assistant`, `not offered`),
  `elapsed_ms` — where not shown, the stem, `shown` and why alone — at debug; `stage.panel.check` per box, at debug — the stem,
  `media`, `group`, `checked`, how many are checked now; `stage.panel.create.start` at the press — the stem, the
  action, its `candidates` and why, the
  pictures pressed and those left unchecked, the notes, the layout's id and name, whether a press already waits —, then
  `stage.panel.create.step` (`notes-saving`, `elapsed_ms`) while the notes are written first, then either
  `stage.panel.create.refused` — the stem, why (`a press already waits for the notes`, `the panel closed while the
  notes were saved`, `the notes were not saved` with its code, `the layout changed while the notes were saved` with
  both ids), `elapsed_ms` — or `stage.panel.create` — the stem, the action, its `candidates` and why, `from`, the
  pictures pressed whole and those
  left unchecked, the notes sent, `outcome: pressed`, `elapsed_ms`; `stage.panel.notes.edit` on each change — the stem,
  key and text, `into` (`draft` or `panel`) and the milliseconds since the first change not yet saved;
  `stage.panel.notes.start` and `.done` — the stem, key and text, the former with why (`focus`, `create`, `left`),
  `into` and the milliseconds since the first unsaved change, the latter with the save outcome, refusal code and milliseconds
  — notes that did not land logged at error; for notes typed into the page's draft, a settle that leaves it unwritten
  is refused with the draft's own cause, its type as the code and its text as `error`, the box saying it could not
  save them;
  `stage.panel.refused` — the stem, the reason (`no
  assistant`, `not offered`), the assistant, the line shown; `stage.panel.ended` — the stem, why and the path of the
  set's first object.
- `stage.delete3d.start` — the stem, the keys the version holds and each one's size in bytes, their values whole,
  why; `stage.delete3d.cancelled` (the answer, `elapsed_ms`); `stage.delete3d.done` (`stage.edit.buffered {from: stage.delete3d}` where the session's draft takes it) — the stem, the keys removed and
  their sizes, `elapsed_ms`; `stage.delete3d.refused` — the stem, the code, the reason, the keys, `elapsed_ms`;
  `.start` also says whether the version stands over a base with a room (`base_set`).
- `stage.panel.picture_failed`, once per picture while the panel stands — the stem, `media`, `group`, the source tried
  (`thumbnail` or `picture`), the error and its type, the stack, the decision (the stand-in drawn), `elapsed_ms`.
- `stage.object.pick.start` (the pixel, the view), `stage.object.pick` (`pickObject`'s trail whole: the ray, every
  primitive tested, the perspective near clip, the hits, the box-only hits, the ones skipped and why),
  `stage.object.pick.ok` (selected id and path, nearest surface and depth, cycle order and index, whether the tap
  repeated, reason, ms) or `.none` (the reason, including a tap outside the active selection, and ms);
  `stage.object.select` — the stem, the root, `via` (`ray`, `pulldown`, `marker`, `agent`, or the gesture that
  selected its result or none: `add`, `duplicate`, `remove`, `into`, `undo`), the path before and after,
  why, ms — at every selection; `stage.object.select.refused` (the text an agent gave, the selection kept, why).
- `stage.object.start` — the stem, the root, the path, the gesture (`field`, `drag_top`, `drag_front`, `add`,
  `handle_<id>`, `duplicate`, `remove`, `into`, `group`), the key, the field, the typed text, the object as the tab read it, ms
  since the tab opened —; `stage.object.edit`, the edit’s trail as the patch made it, including every member of a group edit; then `stage.object.ok` (`stage.edit.buffered {from: stage.object, root}` where the session's draft takes it; the new ids, the root written, ms), `.unchanged` (why, ms) or `.refused` (code,
  reason, ms — the edit's, the writer's, `readOnly`, `badNumber` before any patch, or `noSuchBox` for an agent's key no
  box holds); `stage.object.drag.start` (the pixel, the pick whole, the plane, the decision), `.end` (the start, the
  world offset, the pixels that met no plane, the steps, the edit whole, the decision and its reason, ms),
  `.step` at `info` for each pointer move (the step, the pixel, the offset, the edit's status, code and trail, the
  decision: `preview`, `refused`, `no_value`, ms) and `.cancelled` (the offset, the steps, the cause — `pan cancelled`,
  `pointer cancelled`, `escape`, `selection changed`, `view changed`, `layout changed` —, ms), only for a drag still held: one released is
  ended, and its write lands with its one Undo. The handle overlay logs `stage.handle.shown` once per change of
  what it shows — the path, the camera, the frame, whether editable and parallel, the tool, the pivot, the shapes'
  or the box's trail whole and every handle's id, node and why it is faint, each arrow or stick cut at the pane's edge
  with its tip, its length and what it was drawn to (`cut_at_edge`: `shortened`, `flipped` — a Move arrow drawn the
  other way along its axis —, or `kept`) — or the reason it shows none (`read_only`,
  `not_live`, `no_frame`, `behind`, `collision` for an occurrence of an id two live objects hold); on a Blueprint's tilted primitive, the reason it has no squares
  (`tilted`) beside its outline; a box's nodes with how they were moved inside the pane, each turn zone moved off its
  corner's square (`turns_moved`: the corner, `clamped`, from, to, the side, why). A drag logs, all at `info`: `stage.handle.start` — the
  pixel, the reach, every handle's distance and why one is faint, the handle taken and its value with its trail, or
  why nothing starts; `stage.handle.step` for each pointer move — the value and its trail, the change so far, the
  edit's status, code and whole trail, and the decision (`preview`, `refused`, `no_value`); `stage.handle.end` or
  `.cancelled` — the steps, the pixels with no value, the decision (`write`, `unmoved`, `refused`, `cancelled`), its
  cause and reason, the refusal or the edit whole, elapsed time; `stage.handle.failed` at `error` with the stage, the
  values and the stack. `stage.handle.held` (the path, the handle, its distance, the pixel, the device) at a primary press
  a live handle takes, and `stage.handle.released` (the hold as one operation: the handle, its distance, the cause — `lifted`, `cancelled`,
  `the overlay went` —, `held_ms`; its drag is told by the start, step and end or cancel lines); a release whose
  subject changed since logs `stage.handle.cancelled` from the tab (`subject_changed`, the drag's object and the one
  selected now); a drag cancelled as its overlay goes
  logs `stage.handle.cancelled` with the cause `overlay_gone`. Through a
  camera a tap logs `stage.object.pick.start` with the device, and `stage.object.pick.none` with *the camera moved in
  this contact sequence* where the sequence moved the camera; `stage.camera.gesture.owner` carries the handle held and
  its distance; a wheel event under a held handle logs, after the area's `.wheel`,
  `stage.camera.gesture.wheel.refused` (the scroll, the metres it would have gone, the camera, the handle and its
  distance, `held_ms`, the decision, the state reached — the camera unchanged — and the reason, `ms`), and no
  write. A tool pressed logs `stage.tool.chosen` once its state is set (the view,
  before, after, the selection, what is disabled and why, the state reached, `ms`); a pad above the object card logs `stage.camera.nudge` as the
  card's do, with where its pose came from. The Object menu logs `stage.object.mark` (a
  Ctrl-click or touch mark: the path, before, after, the decision) and `stage.object.drop` (the path, the target,
  `moved` or `refused` with its reason). The object camera logs `stage.object.frame.start`, then `.ok` or
  `.refused` with the object path, the fit, the view reached or the refusal and elapsed time. Edits of that
  temporary camera log `.changed` with the camera values before and after. The colour dialog logs
  `stage.object.colour.preview` after a wheel tap or drag, a brightness release or valid hex entry, with the
  channel, value, original and proposed colour. A layout's copy, delete or Undo logs
  `stage.layout.start` and, at its end, `stage.layout.<gesture>` with its elapsed time. `stage.layout.carried` logs a
  layout asked for the next opening of a version's tab and its taking. `stage.object.box.released` (the path, the
  field, the refused text, the file at the release, why) as a refusal corrected elsewhere ends;
  `stage.object.box.leaving` for a box committed as its card goes; `stage.undo.kept` (the path, the gesture, the root
  before and as written) at each gesture that wrote, and with why when a refused *Undo* keeps it; `stage.undo.start`,
  `stage.undo.edit` (`undoEdit`'s trail: the slot, the root current as the patch ran, the decision) and `stage.undo.ok` (`stage.edit.buffered {from: stage.undo}` in a session)
  or `.refused` (`changed_since`, why, ms); `stage.undo.dropped` (why).
- `stage.view.transparent` at each press of the see-through switch: the scope, the view, from, to, whether it applies
  (a camera view) and the decision; then `stage.view.transparent.done` from the frame that drew it, with the state
  reached, the objects' opacity and ms — or `.failed` with why, where the tab went before that frame.
- `stage.view.rendered` at each press of the picture switch: the scope, the view, from, to and the picture offered (the Camera view, its take's reference, layout, camera and frame) or why none; `stage.view.backdrop` once per picture drawn, with where it is placed and the pane's size, and `stage.view.backdrop.failed` with the error where it cannot be read; `stage.backdrop.read` at each new answer of the reader: the scope, the source, layout and camera, the location's Camera views, the view and take found, how the take was chosen, whether its file was reached, the frame and the decision.
- `stage.key.undo` at each Ctrl+Z (⌘Z) inside the tab: the scope, the view, the version, the focused widget's type, the
  key, `canUndo`, the outcome (`undone`, `nothing`, `readOnly`, `none` where the tab has no *Undo*, or `text box`), the decision and ms; then the host's own
  `stage.undo.*` lines, as for the button.
- `stage.camera.nudge`, once per press of the pads, when its write ends or at once where nothing is written: the
  camera, `mode` (`move` or `turn`), `direction`, `before` and `after` (the position and the rotation, whole), `key`,
  `moved`, `step` (`nudgeCamera`'s trail: the step and its unit, the heading used, the bound and the reason), `pending`
  (whether it started from a value handed on and not landed) with where each value came from, `status` (`ok`,
  `unchanged`, `refused`), `reason`, `ms`.
- `stage.camera.start`, `.ok`, `.refused` and `.unchanged` — stem, camera, gesture (`drag_top`, `drag_front`, `field`,
  `nudge`, `add`), key, field, typed text, before (the tab's read), after, the indices moved, what the document held as the patch
  ran, what was written, code, reason, ms — a word refused before any patch logs its start too —; `stage.camera.add`
  (the id, the display name, the view it was pressed in, `from` `blueprint` or `camera`; from a Blueprint `addedCameraAt`'s trail — the
  view, the frame, the metres across of the view and of the room, which was framed and why, the room's bounds, the lens
  and the gate, the distance, the plane, how — with whether the Blueprint
  was drawn and why that fit; from a camera the camera, where each value of its pose came from and the lens's source;
  the record, `rounded: false`, ms), then `stage.view.chosen`; a refusal before any patch, `stage.camera.refused` with
  `bad_shape` or `cameraGone`; `stage.camera.box.released` (the camera, the
  field, the refused text, the file at the release, why); `stage.camera.drag.start`, `.end` and `.cancelled` — the
  pixel, the plane, the decision, the pixels whose ray met no plane.
- `stage.capture.wait` (what was pending — `camera`, `object` or `none` —, ms); `stage.capture.line`, the Scene tab's picture capture's (the tag or the
  refusal, the captures still running, whether an earlier refusal is kept); a box committed as its card goes is
  `stage.camera.*` or `stage.object.*` with the gesture `dispose`.
- `stage.capture.start`, `stage.capture.camera.wait.start` and `.camera.wait` (the box unfocused, ms), `.settled`,
`.frame` (bytes, SHA-256, ms), `.png` (type, bytes, SHA-256, background, ms),
  `.job` (id), `.job.phase` (each phase heard), `.tag` (job, reference, tag, the `clay-<k>` taken, whether `preview`
  was taken back), `.ok`; else `.refused` (stage, code, reason, job, ms, and for `identity` the bound and current
  identities) or `.failed` (stage, type, message, stack, ms).

- `stage.frame.start`, `.read`, `.camera`, `.check`, `.around` (the 360° view's camera, `turns`, each quarter's `checks` — its answer and, for each turned quarter, its whole check as `.check` logs the 0° view's: camera, rays, hits, `not_sampled`, `empty_share` and elapsed time, the set and live ids it read referenced as that line's —, and the checks' `ms`), `.render` (its `quarters`, each render's `render_ms`, and a failed quarter's `turn_deg`), `.ok` or `.refused`, and `.failed` describe the read-only frame command (§22.5), with complete inputs, decisions, codes and elapsed milliseconds.

### 22.5 The frame a model asks for

`registerStageCommands` registers `builtin/stage-frame`, read-only and exposed to the assistant and Remote control.
It writes no file, draft or Designs entry. Its required `id` is a concrete location id, such as `lo_flat_base`,
`lo_flat_ann1` or a full stem; stems name the entity and epoch at their working versions, never a historical version.
A group id or another type is `bad-args`. A closed film is `no-project`, no viewer `no-viewer`, a missing location or
undeclared epoch `not-found`, and an undecided working base `no-version`. A deleted working base is refused
before reading the stage, as `not-found` with `deleted: true` and its `stem`. A deleted overlay draws the base, as export reads it.

The command reads `workingRead`'s base and overlay as export does, then hands those chains to `readStage`.
An open form's draft replaces only the handed entity's own content; the other base chain remains stored.
Export ignores that form draft. The answer's epoch is the epoch asked, including when no overlay is stored;
`stage.frame.read` logs that asked epoch beside the stage read's own epoch, which is `base` in that case.

The optional `layout` is a saved layout ID. The command frames that arrangement, or uses the default or first available layout when omitted. An unknown layout ID yields `not-found`. The result names the layout used. The optional `camera` is a stored camera id, `default` when absent, or values with `position_m` and `lens.focal_mm`.
Rotation is `[0, 0, 0]` when `rotation_deg` is absent; `target_m` aims instead.
A stored camera absent or unreadable is `no-camera`, naming the supplied
id, the location's camera ids and its problems; it never chooses another. A JSON text string is an id, not decoded.
A target produces the rounded zero-roll aim (§5.16); both orientation and target, coincident points or unreadable
values are `bad-args` with their problems. Camera provenance is `stored`, `given` or `aimed`; the answer names the
actual position, rotation and lens used, plus the id when stored.

The check (§5.16) answers `close_share`, `obstructed`, `close_objects` and `objects` (each id's grid `share` and
`nearest_m`), `not_sampled`, `empty_share` and `camera_height_m`. Not sampled at this grid never means invisible.
After checking the caller's current authority, guard and deadline, the command renders once at 768 × 432 through
`clayRender` and `pngOf`, sharp with depth of field off as in the 3D tab. Each `stage.frame.render` event records
`depth_of_field: false`. The `frame` descriptor gives `width`, `height`, `mime`, `bytes` and `sha256`. A renderer or
encoder failure keeps all numerical facts, with `frame: none` and the actual `frame_why`; it retries nothing.
The content is the same answer as JSON text followed, when drawn, by one PNG image item carrying its measured
`width` and `height`, 768 and 432. No frame is kept.

The optional `around: true` asks for the 360° view: one picture, still 768 × 432, a 2 × 2 sheet of four 384 × 216
views from the camera's position with its turn advanced by 0°, 90°, 180° and 270° in the pads' sign (a positive turn
looks left), the tilt and the lens unchanged; 0° is top left, 90° top right, 180° bottom left and 270° bottom right,
each labelled with its turn on a white box, the quarters parted by a dark rule; `frame` and the image item carry the
sheet's own measured size. The answer's `camera` and check facts
stay the camera's own; `around` lists the four quarters, each with `turn_deg`, `quarter`, `rotation_deg`,
`obstructed`, `close_share` and `close_objects` from the same check. A quarter whose render fails keeps every fact,
draws nothing after it and answers `frame: none` with its reason. `around` other than a boolean is `bad-args`; absent
or false, the answer is as above.

The command’s `stage.frame.*` events record the call reference, caller, arguments and chat session; both working chains with draft flags,
stems and complete read trails; camera inputs, aim and camera-read trails; all check facts, grid rows and thresholds;
then render metadata or its failure stage, type, reason and stack, and the complete structured answer, result bytes
and elapsed time. PNG media is logged by type, length and SHA-256, without its bytes. Refusals identify the step,
code and problems. An unexpected failure logs its step, type, exception and stack and reaches the registry's honest
failure answer. No provider call, charge, additional renderer, stored state or limit is introduced.

### 22.6 One canvas, and its host

The Location's, the Prop's and a scene's *3D* tabs draw through one widget, `StageCanvas` (`stage_canvas.dart`), and
the tab over them is its **host** (`StageTab`, `SceneTab`, §24). The canvas holds every transient interaction of §22.1–§22.3: the pane sized to
the room it is given, the floating deck and where it sits beside the selection, the view picker and the Blueprints'
zoom, the mouse, touch and trackpad mapping (a camera gesture never takes a held handle's drag), picking and its
click cycle, the selection's cage, the gizmo and Snap, the camera card with its lens controls, the sky and the
depth of field, all drawn through one pane (`clayStagePane`: the figures beside the objects, the outdoor sky through
a camera, the Blueprints' objects at half opacity). It reads and writes no project: no provider, no state, no document is in its reach, and nothing it
is built from imports them (`canvas_host.dart` and the canvas library import neither Riverpod, nor `filmopen_state`,
nor `filmopen_format`; the log is `AppLog`, as before).

**What it is handed** (`StageCanvasHost`, `canvas_host.dart`). The read it draws as a `StageCanvasRead` — the
root, the layout and the layouts, the roots, objects and live ids, the saved cameras readable or not and their names,
the fitted bounds, the dimmed preview objects —, which `StageRead` implements, so a host hands its read as it is.
Beside it: the camera the host decides is looked through, its saved id and its resolved value apart — the value
drawn even where the id names a saved camera —, the key its card's boxes are named by where it has no saved id, and its
name (`looking`; null where the canvas chooses, as on the Location and the Prop, which open through the first readable
public camera, else Blueprint · Top); the name of the host's own camera, offered in the view pull-down while a
saved one is looked through (`ownCamera`); the **shot** where the host decides the camera — a scene's block, its
location, its layout and whose camera it looks through — (`shot`; null on the Location and the Prop): as it changes,
the canvas looks through `looking` again — its saved camera, else the host's own (the view `look`), else Blueprint ·
Top —, fits its Blueprints anew and gives up a temporary view, an armed autofocus and the glass, once no gesture is
held: a gesture held then keeps its view and the camera it showed, its lens included, and the view follows at its
release (`stage.view.followed`, `stage.view.follow.held`); why *Capture* waits, disabling it with
that reason (`captureWaits`); the **subject** a selection belongs to — the Location's film, version and
layout —, whose change forgets the selection, the held gestures and the temporary view, while the layout id alone may
change under an unchanged subject and the selection stays; the **capabilities**, as values (`StageCanvasCapabilities`:
layouts and cameras each none, choose or edit; the read's objects editable, focus-only or none; *Capture*; *Undo*) — a
control whose capability is absent is not built, so the Prop's canvas has no layout pull-down, no saved camera and no
*Capture*, and a layout or camera only chosen has no *Add*, rename or delete; objects focused on only
are picked, outlined, framed and an autofocus target, with no handle, no drag inside, a read-only card, a menu without
its actions, and an agent's field refused (`stage.object.refused`, code `notEditable`); whether the version is the viewer's; the
room panel and whether it stands in the canvas's place; *Capture*'s running line; the **film's frame** its lines and
*Capture* keep (`filmFrame`, the format's `projectFrame` answer, spelled out as `StageFilmFrame` since the canvas reads no
format package). *Capture* is asked of the host with a `StageShot` — the view, the eye, the temporary view and the
**pane** as drawn at the press (`StagePaneView`: its size and, on Top and Front, the Blueprint it holds; none before
its first draw, which the host refuses `notDrawn`).

When a host reports `copiedFrom` for the first private copy of the camera being edited,
the card keeps its identity, numeric mode, controllers and pending text under the same
subject. The view and selection move to the real saved id, and all reads, writes and
field identifiers use that id. This transition logs `stage.view.followed` with
`why: privateCopy` and both camera ids. An ordinary camera or block choice retains its
normal card lifecycle; the Location's camera card is unchanged.

**The host's doors.** Every change is committed by the host, never the canvas: a camera's field, pads, marker,
viewport gesture or lens (`writeCamera`, `poseCamera`, a saved camera by its id, the host's own by none — no id is made
up for it; a box of the host's own camera, or of a saved one where the host decides the shot, committed after its
camera has left the screen still reaches the host through its binding, which answers for it), an object's field, colour, handle or drag, *Add*, *Duplicate*,
*Remove*, *In* and *New group* (`writeObjects`, its edit computed inside the patch as before), a layout chosen, copied
or deleted, a camera added, renamed or deleted, *Undo* and *Capture*; every view chosen — a saved camera, the host's own, a
Blueprint, the one already shown on a host that decides the shot — and every layout chosen is told to the host with
the binding its menu took as it opened — only a choice made in that menu carries it; a dismissed menu's opening is
dropped (`stage.binding.dropped`) and any other choice, the host's door among them, carries none, the host taking its
own current target — (`chooseCamera`, `chooseLayout`), which on the Location writes nothing
(`stage.camera.chosen`) and on a scene saves the block's choice (§24.2). Each carries a
**binding** (`StageBinding`, opaque to the canvas) taken as its operation begins and kept through its commit — a
handle's or a drag's press, a camera gesture's start, the first edit of a card (a box focused, a lens slider grabbed),
a menu's opening — and logged as it is taken (`stage.binding.taken`), so the change lands where it began whatever
the host binds meanwhile, the subject unchanged — a scene's binding names its block's anchor point too (§24.2) —; the Location's binding
names the film, the version and the read, and its host refuses a write whose version is no longer on screen
(`stage.binding.refused`, code `notShown`). A held drag's preview is the host's read with the edit applied
(`preview`); a gesture dropped before its commit tells the host (`stage.binding.cancelled`, with its cause). A
refusal reaches the canvas through the host's `StageCanvasController`: the line above the cards, a box's own reason,
the object selected after a write, the camera shown after *Add camera* or gone after a delete, and the agent's
`set_field` on the cards' keys.

**Slots and layers.** A host may place widgets the canvas positions (`StageCanvasSlots`: `header` above the canvas,
`toolbarEnd` after *Capture* and *Undo*, `pickers` above the object pull-down, `cards` under the inspector); the
Location's *Delete 3D* is its `toolbarEnd`, and a scene fills all four (§24). A **layer** (`StageLayer`) is what a host
lays over the set — a scene's characters and props —: its clay objects and posed figures, drawn with the set; its
things as objects beside the set's own in one root (`roots`, each thing's path in `things`), which the canvas picks
through a camera in the one click cycle with the set's objects — the nearest surface first, a repeated click the next
behind it, a click outside the selection clearing it first, an object of the set whose id two objects hold never
picked, as on the Location; a cycle goes on only while its own choice is still the one selected —, cages, and moves
and turns with the gizmo (Move and Rotate; Snap catching on the set's surfaces), the preview drawn through the layer's
`preview` and the release written through its `write`; the thing selected and its `select`; and its **markers**
(`StageMarker`: a dot on the Blueprints — a thing's, or a camera's with the line where it looks —, or a ring in every
view), which the canvas draws and drags by the one mechanism the saved cameras' markers use: the press takes the
nearest within 24 px, binds, keeps the pane's camera and frame it found — through a camera a ring at its depth from
it —, logs under the marker's own event, and at the release hands the layer the move (`moved`), rounded to the
centimetre, the view's held coordinate kept. A ring within reach takes a press over the gizmo's handles and the
camera, which its claim keeps from starting; with a thing selected, as with an object, the mouse's primary button is
the selection's, never the camera's turn.

**Logged** as before, under the same names (`stage.*`), each line naming the host's scope (`{stem}` on the Location
and the Prop, `{scene}` on a scene); a marker's drag as `<event>.start`, each step `.step` (where it is, the pixel, the rule, `moved` or `missed` and
why), `.end` (`write` or `unmoved`),
`.cancelled`, `.camera_ignored` (with the shot then shown) and `.joined`, each with the binding, the marker and what
its layer names; `stage.marker.press` for a press that takes no marker and `stage.marker.pick` for a tap on the
Blueprints near one; `stage.layer.pick` for a tap through a camera, the pick's trail whole; `stage.layer.markers`
once per view, frame and camera with where each marker fell (`in_frame`, `outside_frame`, `behind`);
`stage.handle.thing` at a thing's gizmo release; `stage.lens` once per new lens values in the pane and
`stage.lens.switch` at each press of the depth-of-field square (`via: square`, or `autofocus` where *AF* turns it on)
with from, to, whether it applies and the decision, then `stage.lens.switch.done` from the frame that drew it (the state
reached, whether the view is drawn soft and why not — off, not through a camera, or the lens's missing value, as `stage.lens` says —, ms) or `.failed` with why; `stage.lens.frames` after each switch; and `stage.canvas.subject` as the subject changes, `stage.canvas.forget` as the host asks the canvas to
forget its selection, `stage.binding.cancelled` and `stage.binding.refused`, and `stage.field.refused` for an agent's
key asked before the canvas has opened; `stage.binding.taken` and `stage.camera.chosen` as above. A lens slider still
held as its card goes logs `stage.camera.slider.cancelled` with the reason, its steps and its time, and writes
nothing.
