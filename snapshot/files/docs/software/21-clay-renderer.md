# Clay renderer

## 21. Scenes and capture

`filmopen_clay` is the one renderer boundary. It builds boxes, cylinders, cones, spheres and imported skinned figures from frozen values. Primitive inputs hold position, rotation, full size and ARGB colour. Lit clay is matte and dielectric, its authored colour converted to linear light, under a key light that casts shadows — which darken the ambient light as well as the key's own, so that a figure's shadow on the floor shows where it stands — a cool fill, a weaker bounce from below, a dimmed environment and ambient occlusion — one scene setup, the numbers `clayLook`'s, for a view and a capture alike; unlit colours, which support measured landmarks, are drawn as authored. It owns no project file, account, provider or product page. Its caller persists structured events through an injected sink. Initialization determines availability and retains the backend's reason on failure; a view delegates the unavailable presentation to its caller.

A view keeps its scene across unchanged objects, figures and primitive opacity, including camera-only parent
rebuilds. A change to those inputs replaces the scene and logs the reason. The Blueprint viewport builds alpha-blended
primitive materials so it can show overlapping surfaces at half opacity. A capture uses its ordinary clay materials.

A camera looks along local −Z, with +Y up and +X right. Its degree rotations are right-handed, in `Ry × Rx × Rz` order: positive x tilts up and positive y turns left. Pixel coordinates start at the top left. The focal length in pixels is `focal_mm / 36 × max(width, height)`. The renderer mirrors Z once for both scene and camera orientation into Flutter Scene's left-handed world. Pure projection is available without a Flutter binding through `values.dart`. A camera may carry a depth of field, `ClayDepthOfField`: an f-number and a focus distance in metres, each a finite number above zero or refused; without one every distance is sharp. Its values appear in the camera's JSON, and so in every capture's start line, as `depth_of_field` only where it is carried, so a camera without one logs as before. A camera may instead be parallel: `orthoHeightM`, the metres it shows top to bottom, a finite number above zero or refused, the width following the frame. It is drawn through Flutter Scene's orthographic camera on the same basis and the same one mirror, at `height / orthoHeightM` pixels to the metre whatever a point's depth, its middle on the camera's axis; a point at or behind the camera still has no pixel, and `projectClayPoint` takes the same branch. It appears in the camera's JSON as `ortho_height_m` only where it is set. A parallel camera draws no depth of field, whatever it carries, since it has no lens to blur through.

The native camera consumes a pure-Dart basis of mirrored eye, forward and up. Forward and up use the active orientation matrix shared with object transforms. An independent look-at reconstruction tests that actual basis against the same four pinhole fixtures before native capture verification.

Capture draws an isolated scene on demand into an exact physical-sized manual target. Inputs are frozen and captures and final close are serialized against reuse of their scene and target. Deferred materials and tables are preloaded before rendering. The submitted target image is drawn into a picture, `Picture.toImage` is awaited, and that raster copy is read as raw RGBA. Pictures and images are released after reading; close disposes handles and drops its private scene and target references after admitted captures, allowing their retained GPU allocations to be collected. Invalid sizes and closed owners are refused, and a failed render, copy or wrong-sized read returns an honest failure. Uniform content is valid. A camera's depth of field is set on the scene inside the serial block, just before each render, so two queued captures each draw their own lens; without one, or for a frame without a size, the scene's depth of field is off and adds no pass, so a frame drawn off is byte for byte the frame drawn off before it in the same process. It is Flutter Scene's own: the f-stop and focus distance as carried, the focal length `focal_mm / 1000` m and the sensor height `0.036 × height / max(width, height)` m, the 36 mm gate on the longer side, so the blur follows the projection. A view sets the same from its camera as it builds, never rebuilding its scene for it. Without a supplied background the blur preserves alpha. With `depthOfFieldBackdropGray`, a view or capture draws an opaque neutral sky behind the objects before depth of field, so an out-of-focus edge can soften into the sky. The requested grey is in sRGB, with white limited to channel 250 before conversion to scene radiance to keep highlight transitions soft. The backdrop is used only while depth of field is drawn; otherwise the renderer clears to transparent. The explicitly named wrong-read control reads the submitted texture directly solely to demonstrate the ordering defect in native release proofs.

**Passes** (`ClayOutput`). A renderer draws one output for every capture it makes: `clay`, the look above; `flat`,
every object and figure surface unlit in its authored colour, which a linear tone curve at exposure 1 and the
display's encoding give back exactly, with no light, environment, occlusion, depth of field or smoothing, so each
pixel holds a colour the set stores and no edge is blended; or `depth`, the same unlit surfaces black under a white
linear fog from the eye. The fog's far end is set per capture inside the serial block: the farthest corner of any
object, or a figure's position and two metres above it, from the eye, with a centimetre to spare (`clayFarthestM`).
After read-back a depth frame is decoded (`clayDepthPicture`): the fog's grey, its alpha divided out and its sRGB
encoding undone, is the distance from the eye; through a perspective camera that distance becomes the distance from
the camera's plane by the pixel's offset from the middle at the focal length in pixels, through a parallel one it is
already that. Each covered pixel is written opaque on the capture's eye-to-fog-end scale: grey decreases linearly
from white at the eye to black at that far end, quantised down to an 8-bit level. The observed nearest and farthest
surface depths are diagnostics and never set the scale, so rounded fog noise on a flat wall is not stretched across
the grey range. An uncovered pixel is black. Flutter Scene's fog
measures a straight line from the eye through a perspective camera and the distance along the axis through a
parallel one, which is why the decoding branches. A pass logs its look whole in `clay.scene.start` (`output`, unlit,
no lights, no occlusion, no smoothing, linear tone mapping, exposure 1), and a depth capture `clay.depth.range` (the
camera, the range and why) and `clay.depth.decoded` (the range, the focal length in pixels, the nearest and the
farthest metres, the covered and the total pixels, both normalisation endpoints, the encoding and why the capture
range sets the scale).

The perspective stage preview can opt into `ClayView.showOutdoorSky`. The renderer draws a blue gradient by world
direction before lens blur. It uses the same lighting as the view without the sky. `clay.lens` identifies the active
sky as outdoor, neutral or clear. The sky is a viewport choice.

`clayRendererPin` (`values.dart`) names the pinned renderer and the look of its frame, and is part of every clay still's key (§24.7). It changes with the Flutter Scene version and with any change to how a frame is lit, shaded or laid over its ground; a change to the look that leaves it as it is shows the stills already drawn under the old look. Look 3 is the look whose numbers `clayLook` holds — matte clay in linear light under a shadow-casting key whose shadow darkens the ambient light at `shadow_ambient_strength` 0.7 (Flutter Scene's `DirectionalLight.shadowAmbientStrength`; look 2 left the ambient untouched, and its shadows barely showed), a fill and a bounce, a dimmed environment and ambient occlusion — and `clayLinear` is its conversion of an authored colour.

The sink receives initialization start and outcome, scene inputs and construction outcome — `clay.scene.start` carries the look whole (`look`: the pin and `clayLook`) before anything is built, `clay.scene.ok` the pin, and `clay.scene.failed` the stage it failed in (`look`, `objects` or `figures`) and the look it was building —, capture inputs and outcome, `clay.lens` at every capture and once per new values in a view (where, the camera whole, the logical size, the device pixel ratio and the physical size, on or off, the f-stop, focus distance, focal length and sensor height handed to the renderer, `backdrop_gray` while the lens is on, and the decision: `off: orthographic`, `off: the camera carries none`, `off: the frame has no size` or `on`), and start/completion events for preload, render, copy, read and release with elapsed milliseconds and decision codes. Binary output is identified by byte size and SHA-256. Unexpected failures retain stage, type, message and stack. There is no retry, delay or fallback. The app's sink (`stageSink`) writes a failure, a refusal and an unavailable backend as warnings, and a figure's load warning, the frame command's outcome (`stage.frame.ok`, §22.5), and the lines that say which camera and projection drew a frame and what its lens did (`clay.capture.start`, `clay.lens`) at info, so an ordinary session keeps them; every other event is a routine step of a frame or a read, at `debug`, its `objects`, `figures` and `camera` written whole once and cited after (`AppLog.cite`, §6.2).

The self-running release probe calibrates landscape, portrait and rotated-camera landmarks through this adapter, then moves the camera before each of 300 captures per readback mode. A frame is correct only when all three coloured landmarks are within 2 px of the pinhole calculation. The raster path must pass all 300, with all three calibration frames correct, while the direct control must fail on at least one frame. Desktop builds write the named JSON output; Android emits numbered UTF-8 logcat parts below 900 bytes; the collector joins each record before JSON decoding and names any missing part. The collector reads frame evidence and counts, refusing absent or failed output and contradictory control verdicts rather than accepting a process exit alone.

A `ClayFigure` imports frozen GLB bytes once, logging byte length, SHA-256, joint names, importer warnings and
timed outcomes. The hash identifies the input and is not enforced. `ClayPosed` freezes its figure, position,
Ry × Rx × Rz placement, one uniform scale (finite, above 0, default 1),
ARGB colour, optional ARGB colours by material slot, named glTF-local quaternion rotations and
`pelvisLocalDeltaM`. Plain validation checks finite triples, four finite quaternion components, the scale and each
colour's range without a figure; posing checks names
against the imported skin and refuses unknown joints with their names.

Each renderer occurrence clones the imported tree, rebinds its cloned skin and places it under a parent owned
by clay. That parent alone carries mirrored placement and the scale. The import root's original Z
reflection is left intact, with no second reflection. Local rotations replace the cloned rest locals; the pelvis delta is added once to
its rest translation. Each mesh's primitive i receives a clay material of slot colour i, and of the figure's colour where the slot
list is absent or shorter; a striped body's two primitives are its two slots, its colour's first (§20). Pose
completion logs each primitive's colour. Scene and capture inputs include
the figures whole with their binary hashes; pose start, completion, refusal and unexpected failure retain
values, decisions and elapsed milliseconds. `ClayView` takes figures beside its primitives
and builds them into its scene; a change of either's values rebuilds it (`clay.view.changed`, with
both whole, the camera and the reason), a moved camera does not. **The view draws on demand, never every frame**:
a new camera or scene, a finished load and a change of size repaint it, and it holds no ticker, so a page showing it
goes idle like any other (an agent's idle wait is met on the 3D tab).

The desktop figure release probe reads the figure binary and skeleton record from the checkout, loads once
and captures four independent occurrences at 1920×1080: standing in the room through Wide, full-figure front,
sitting on the sofa and an asymmetric forward reach through an oblique camera. The level front camera uses
an 800 mm lens at 75 m. Standing turns only the arms, retaining the GLB POSITION rest extremes; the observed
top and bottom rows must each lie within 2 px of max.y and min.y projected at the body's origin plane.
The reach requires separated correct and Z-reflected hand projections, with the correct landmark inside
the figure silhouette and the reflected landmark outside its 2 px neighborhood. The room pictures are
visually assessed. Records retain the whole skeleton and pose trails, each PNG's byte length and SHA-256,
projection inputs, observed values and check outcomes. The collector refuses missing or failed frames.

### The figure style

A character's figure is drawn in clay one of two ways, its own `figure.shape`, else the project file of record's
`figure_style` (Project Specification §10.5): `capsule`, the default, or `mannequin`. **A capsule** is `clayCapsule`
(`values.dart`): ten of clay's own primitives — nine without the face — and no new shape, material or renderer code —
seven cylinders filling y = r … h − r, where r = 0.14 h, alternating the figure's colour and its stripe colour (black
where the caller names none), colour first and last, every band in the colour where the stripe is null; two spheres of
diameter 2r at y = r and y = h − r in the colour; and, where the face is on (the default), a sphere flattened to
1.4r × 1.4r × 0.3r, white and unlit so it stays white in shade, centred at y = h − 2r, z = +r — the face, on +Z, where
an unrotated figure faces. Its proportions are fixed: a body changes only the height it is drawn at. Every part carries the figure's
rotation and sits at its position plus its offset turned by that rotation, so the face turns with the figure. A height
that is not a finite number above zero, or a position or rotation that is not three finite numbers, is refused with
an `ArgumentError` naming it. Clay logs nothing of its own for a capsule: its parts reach `clay.scene.start` whole when
drawn. **A mannequin** is the body's figure (`ClayFigure`), its two material slots painted through `ClayPosed.slotColors`
— slot 0 the colour, slot 1 the stripe colour, or the colour again where there is none (§20); where the build has
none for a body, the Character tab (§23) says so and draws nothing. Its face disc is not a renderer matter: the
caller hands a white unlit flattened sphere like the capsule's — sized to the head, 0.8 of its length across and a quarter as deep — to `ClayView` as a primitive beside the figure (§23.2).

**The setting** is the project page's *Default 3D*, on its General card after the type of project, the aspect ratio
and the resolution: a pull-down of exactly *Capsules* and *Mannequins* keyed `figure_style`, with no helper, a file
without the key shown as *Capsules*, which it means. A person's choice and an agent's typing go through one setter: a
listed token is written, except *Capsules* on a file without the key, which changes nothing and writes nothing; an
agent's empty token removes the key; anything else is refused and written nowhere. It is logged from
`project.figure_style.start {value, old}` to `project.figure_style {old, new, outcome, ms}` — `accepted`, `default`
where the key was removed, `unchanged` where the choice on show is chosen again and nothing is written — or
`project.figure_style.refused {value, old, reason, ms}`, `shape` where the key holds another shape and `not_listed`
for any other token.
