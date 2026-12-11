# Figure authoring

## 20. Figure authoring tools

`python3 scripts/figures/recipe.py --tools <private-folder>` installs Blender 4.5.16 LTS and MPFB 2.0.18 on x86-64
Linux without root or a display. It checks official archives, cached or downloaded, against pinned SHA-256 values
and refuses a mismatch. Each invocation extracts Blender and installs MPFB into an isolated `BLENDER_USER_RESOURCES`
profile. The profile's saved MPFB preferences are required; the recipe does not use `--factory-startup`.

JSON lines log inputs, decisions, archive measurements, subprocess output, elapsed times and exit codes.
An unexpected failure carries its traceback and a nonzero exit code, without retrying.

Adding `--output <review-folder>` builds the bodies named by `--body <token>`, repeatable, or every body where none
is named; a token the recipe does not know is refused, and logged with the raw arguments, before any install or
build. Each body is built in its own Blender process from MPFB's bundled CC0 core body and game-engine rig, and
every event of that process names its body. There are five bodies. The medium adult's morphology macros are fixed at
0.5, with each race macro at 0.33; the others change only these: `infant` age 0.0, `child` age 0.15, `light` weight
0.2 and muscle 0.4, `heavy` weight 0.9 and muscle 0.5. Each height is read from its export, never assumed. The
recipe bakes those targets and removes helper geometry. It projects torso depth onto interpolated elliptical
cross-sections, replacing chest and pelvic relief, and projects the head onto an ellipsoid.

These regions are derived for each body from its own baked surface and fitted skeleton, never carried over in metres
from another. Seven torso sections lie at fixed fractions of the height from the `pelvis` to the `neck_01` joint. At
each, the widest trunk vertex (arms left out) in a band of 1% of the height, and the depth of the vertices within
half that width, scale the medium adult's tuned half-width and half-depth by this body's measure over the medium
adult's, and its centre offset by the depth's ratio, so the medium adult keeps its tuned values. The head's
ellipsoid and its blend heights lie at fixed fractions from the `head` joint to the top; its half-width and
half-depth scale the same way from the vertices above the `head` joint, and its height radius with the span from the
`head` joint to the top. The derived values are written into the body's record, and logged with the measures and the
medium adult's own.

Each hand becomes a mitten: its fingers and thumb fused into one smooth rounded paddle. The vertices weighted at
least half to the hand and its finger joints are projected from the paddle's centre onto a superellipsoid (exponent
3) that spans from 0.1 to 1.08 of the wrist-to-middle-fingertip length and the index-to-little-finger knuckle span
plus 0.18 of it each side, 0.42 of that width thick, blending in from the wrist; a closed paddle of the same surface
is joined so the hand is solid. The finger joints and their weights remain; a bent finger is not modelled. The
recipe then applies a 0.007 m voxel remesh, eight smoothing iterations at 0.8 and decimation at 0.12. Nearest-face
interpolation transfers the original skin weights to that surface. The original fitted 53-joint skeleton remains
intact.

Every body is striped: after decimation the surface is cut at six heights into seven equal bands of its rest height,
as the capsule has seven, and each face takes its band's material slot — slot 0, `Figure`, on the first, third,
fifth and seventh bands, to be painted the figure's colour, and slot 1, `Stripe`, on the others, to be painted
black. The cuts come before the weight transfer, so every vertex they add is weighted. The GLB contains one neutral
mesh and skin, its mesh in two primitives, one per slot, slot 0's first; it has the two slots' materials, a grey and
a black, and no textures or animation. Because slot 0 holds the lowest and the highest band, the first primitive's
bounds are the whole body's. Separate Blender processes must produce identical bytes.
`python3 scripts/figures/check_body.py <first.glb> <second.glb>` checks one body's export, its four normalised skin
influences, byte equality, the stripes — the two materials in slot order, and every triangle of slot 0 on an even
band of the seven and of slot 1 on an odd one, by its centroid's height, with every band filled — and each hand's
envelope: the vertices whose strongest joint is a distal finger or thumb joint lie within 1.6 index-to-little-finger
knuckle spans of each other, measured at the joints' bind positions; separate fingers measure about two spans.
Front, side and back clay renders, framed on the body's half height with 1.15 of its height in view and painting
slot 0 grey and slot 1 black, reimport the exported file for inspection before any asset is committed. Each of the five
bodies' GLBs is bundled by name, its SHA-256 pinned by a test to the one recorded for it; for these five recorded
files the hosted moderation check's result is evidence and a person decides by looking. A GLB with a new hash passes
the moderation check before it replaces one.

`figures.json` is an object keyed by body token; each body's GLB is `<token>.glb` beside it, and each value
describes that body: tool versions and archive hashes, core input and recipe hashes, macro values, neutral geometry
parameters, GLB hash and size, triangle count, rest height (`rest_height_m`) and CC0 evidence. A body is in the
record only when its GLB is committed. The recipe writes the record from every body built into its output folder.
Sorted keys and one-space indentation make the record readable and reproducible; render hashes stay in the execution
log. The GPL tools have separate licence fields. Each body's skeleton follows its exported skin's joint order;
parents are zero-based indices into that array, with null for the root. Translations, quaternion rotations and
scales are local glTF transforms, in metres with +Y up; the armature parent's transform is retained separately.
`check_record.py <record> <token> <glb>` refuses a record that is not a map by token and a token the map lacks; it
reads every body's skeleton from JSON alone, then independently checks the named body against its exported
hierarchy, transforms, measurements, GLB hash and recipe hashes.

`readSkeleton(record, restHeightM)` reads the 53 joints in skin order, retaining the armature parent's transform.
Parents must precede children; invalid counts, names, local transforms and heights are reported without guessing.
Rest rotations accumulate as quaternions; rest positions follow the recorded local TRS chain. The pure reader
logs nothing itself. Its `toLog()` retains the record whole, the height, computed frames and problems for its caller.

A pose without a base uses `standing`. The hand-written tables are `standing` (arms only), `sitting` and
`walking`; other names are reported as unknown. Walking keeps standing's arms, turns the left thigh −25° and
the right thigh 25° about X and bends the right calf 5°. Both `foot_l` and `foot_r` stay within 2 cm of their
standing heights on all five bundled bodies. A pose's joint replaces the base's degree triple whole.
Degrees turn in body axes as `Ry × Rx × Rz`: local rotation is inverse rest-world parent rotation × delta ×
rest-world joint rotation. Rotations accumulate without decomposing translated TRS matrices. An explicit zero
keeps the recorded rest local exactly. Joint limits and floor penetration are not guarded.

The sitting table lowers the pelvis by 0.24 of standing height in body Y, walking by 0.049; standing has zero offset. The base
alone owns this offset. Height converts it to body-space metres, then the inverse rest-parent rotation converts
it to `pelvisLocalDeltaM`, added once to the pelvis's rest translation. The same delta determines `jointWorld`
landmarks and the rendered pose. `PoseEvaluation.toLog()` retains the given pose, chosen base and reason, each
joint's source and resolved values, problems, the delta and landmarks; its caller persists that trail whole.

An unrotated figure faces +Z with its left hand at +X, following the imported glTF convention.
