---
name: sim-access-interface
description: How to model an interactive science simulation for a nonvisual, keyboard-first interface as three rows - settings (independent variables the learner changes), readings (dependent variables the simulation computes), and actions (moves on the experiment, such as let go or reset) - with how each is spoken, its limits and refusals, the starting state, which keys each part of the session accepts, and how typed requests map onto the same commands. Includes worked examples from the buoyancy, Hooke's law, gravity, and Ohm's law labs and sketches for other simulations. Use when deciding what a new accessible simulation lab lets the learner change, hear, and do.
---

# The interface: settings, readings, actions

Read `sim-access-principles` first for the vocabulary. This skill sorts everything the simulation offers into three rows, and says how each row speaks.

| Row | What it is | In experiment terms | Keys |
|---|---|---|---|
| **Settings** | Values the learner changes directly | Independent variables | Left and Right choose, Up and Down change |
| **Readings** | Values the simulation shows that the learner cannot set | Dependent variables | Shift with Left and Right choose, Shift with Up or Down says it again, Shift with Enter monitors it |
| **Actions** | Moves on the experiment that are not a value | Interventions | Control with Left and Right choose, Control with Enter does it |

The three rows share one pattern. Left and Right choose, Up and Down act on the choice, Enter does the choice's one verb. The modifier picks the row: none for settings, Shift for readings, Control for actions. Learn the pattern once and every row works. Each row keeps its selection, so after the first time, Control with Enter repeats the last action.

Typed requests in the message box map onto the same rows: "make the mass 3 kilograms" is a setting, "what's the buoyant force?" is a reading, "let go" is an action. A typed change is one setting at a time, to an exact value or option (see `sim-access-learning-arc`, Changes in plain words).

## Sorting what the simulation offers

**Follow the simulation's own design first.** Before sorting anything yourself, read what the simulation already says about its parts. A PhET simulation with a described layer groups them into a Play Area (the objects of the experiment and the controls that change them) and a Control Area (what is shown, and Reset All). Read each control's name, range, and keyboard step from the simulation, and each thing it lets the learner grab.

- **Settings are the simulation's Play Area controls,** with its names, and in its order.
- **A value the simulation shows and does not let the learner set is a reading,** even when the lab could set it another way. Buoyancy's block mass is a reading: PhET shows it on the block and offers only the density and the volume.
- **Actions are only what the simulation offers as a grab or a button, plus undo.** Buoyancy's four moves are grabs of the block. Reset is the simulation's Reset All. Do not invent an action the simulation has no control for.
- **A keyboard step counts as the designer's only when the designer chose it.** A step that is exactly one twentieth of the range is the library's default, not a choice. Then use the rule under Settings below.
- **A departure is allowed, and is written down with its reason.** Gravity has one Distance setting where PhET moves each sphere separately, because the distance is the quantity the physics turns on. A reading the simulation makes the learner measure with a tool (the capacitor's voltmeter, bending light's protractor) is given as a reading while placing a tool by key has no design.

Then, for what the simulation does not settle:

Go through every control and every number the simulation shows, and ask:

- **Can the learner set it directly to a value?** It is a setting. A slider, a number spinner, a checkbox, a radio group, a material picker.
- **Does the simulation compute it from other things?** It is a reading. A force, a current, a period, a percent submerged.
- **Is it something you do, with no value of its own?** It is an action. Let go, fire, hold underwater, add a charge, reset, undo.
- **Is it only decoration?** A grid, an arrow's length that repeats a number, an equation whose letters grow. Leave it out. The reading carries the same information.

Some cases need judgment:

- **A setting in one setup can be a reading in another.** In Hooke's law, the spring's displacement is a reading when the learner sets the force, and a setting in the energy setup where the learner sets the stretch.
- **A position the learner drags** is a setting if it has a meaningful value (gravity's distance between the masses), and an action if the learner only puts something in a named place (buoyancy's "hold over the bank").
- **Setups or screens** are a choice setting at the front of the row. Choosing one changes which other settings exist. The first time the learner chooses one, the lab says its scene in place of the outcome, so they hear the new layout and what can change. After that, choosing it says the outcome as usual, and D gives the scene.
- **A value the simulation reports for a different reason** stays out. A held block's "contact force" is really the hand, so buoyancy leaves it out while the block is held.

## Settings

- **Three kinds:** a number, an on and off switch, or a choice from a list.
- **Range and step come from the simulation.** Use the simulation's own slider range and its own keyboard step. Never offer a value it would refuse or quietly change. If the simulation has no keyboard step, stay on the grid its drag handle uses, choose a step that crosses the range in about 10 to 20 presses, and still accept exact typed values.
- **Spoken as label and value:** "Mass: 2 kilograms." At either end of the row add "First setting." or "Last setting." At a limit, the value is followed by "Maximum value." or "Minimum value." (for a list, "Last option." or "First option.", for a switch, "Already on.").
- **A refusal is one plain sentence** that says what is allowed: "Each mass is a whole number of billions of kilograms, from 1 to 10."
- **Say what moved that the learner did not move.** If the simulation adjusts one value when another changes, the outcome says so. In gravity, a growing sphere pushes the two apart: "The spheres moved apart to make room." Without that sentence the learner hears a result that seems to have no cause.
- **Plain typed requests map to settings:** "make the voltage 3 volts", "set the resistance to 200", "use brick".

## Readings

- **Only what the learner cannot set.** A reading that repeats a setting, or repeats another reading, is noise. Hooke's law dropped the series spring's force on the arm because it equalled the spring force. Buoyancy dropped PhET's bank scale, which only repeats the weight and the bank's push.
- **Only what the learner's moves can change.** A readout the lab's actions never reach always says the same thing. Buoyancy dropped PhET's pool scale: the lab lets go of the block beside it, so it always read zero.
- **Most telling first.** Put the readings the experiments turn on near the start of the row, and side quantities after them. Buoyancy's row is submerged, weight, buoyant force, contact force, then liquid level and liquid density.
- **Skip a reading that does not apply right now.** Buoyancy's contact force appears only while the block rests on something.
- **At the simulation's own display precision.** If the simulation shows one decimal, say one decimal. See `sim-access-language`.
- **Name the source in the label,** on the page as in speech: "Mass 2's pull on mass 1", not "Force on mass 1". Signed values in words: "45 newtons, pushing", not "minus 45".
- **Monitors.** A learner can ask to hear a reading whenever it changes. See Monitors below.

## Actions

- **A short verb phrase, said alone:** "Let go." "Hold underwater." No "Action:" in front. The learner knows which row they are on.
- **Act on the experiment, never on focus.** No action opens Settings or moves to the form.
- **Say why it cannot apply,** in words: "The block is not held."
- **Reset and undo end the row** in every lab. Undo says "Last change undone." with the rewind sound, or "No change to undo."
- **Actions are often where motion happens,** so this is where the lab's movement sounds do their work. See `sim-access-sound`.
- **An action can be a prediction moment,** the same as a setting change. "Let go" asks what the block will do, the first time.
- **Few actions.** An action exists only for a move the learner makes in the real simulation (let go, fire, hold underwater), plus reset and undo. A simulation where nothing moves has only reset and undo. Before adding one, ask whether it could be a setting instead: a position with a value is a setting.

## Monitors

A monitor reports a reading whenever it changes, so the learner can follow one quantity across experiments without asking each time.

- **Turning one on or off.** Shift with Enter on the selected reading, or typed: "tell me when the buoyant force changes", "stop monitoring". Settings can be monitored too, since a setting can change without the learner setting it (mass, when volume changes at a fixed density).
- **What it says.** Only the reading, in the row's own words: "The water's upward buoyant force on the block: 19.6 newtons." No "Monitor:" in front. Turning one on says "Monitor on." and the reading as it is now. Turning it off says "Monitor off." and the reading's name.
- **When it speaks.** Once, after the value has held still for about three quarters of a second, so a moving block's passing values stay silent. Not if the learner just heard that value. Several readings that settle together are said in one line, in row order. It waits while the lab is speaking and while a prediction waits.
- **How many.** Keep it to a few. Two or three at once is plenty, and each extra one makes every report longer. The built labs set no limit.
- **Finding them again.** Typed "what am I monitoring?" lists them ("Monitors on." and each reading), or "No monitors on." "Stop all monitors" clears them. These have no key.

## Keys

### The key set

The key set is small and the same in every lab. A new simulation adds items to the rows, not new keys.

| Key | Does | Where |
|---|---|---|
| N | Next: go on, or resume after a stop | Everywhere |
| P | Previous section | Everywhere |
| S | Skip the part | Before experiments |
| R | Repeat the last thing said | Everywhere |
| D | Describe the scene | Everywhere |
| H | Help: where you are, and the keys that work here | Everywhere |
| Escape | Stop the lab speaking. When the lab is quiet, end it | Everywhere |
| Tab | The message box, to type or dictate | Everywhere |
| Arrows, with Shift or Control, and Enter | The three rows | Experiments |
| Z | Undo | Experiments |
| Up, Down, period | Answer a waiting prediction with one of its three options (gravity: stronger, weaker, the same) | While a prediction waits |
| Enter | Skip the prediction and make the change | While a prediction waits |

That is seven letters, the arrows, Enter, Escape, and Tab. Everything else is in a row, or typed in the message box.

### What each moment accepts

The lab narrows the keys to what the moment needs. A key that does not apply says why in a few words ("That key works in experiments.") and does nothing else.

- **Orientation (the scene, sounds, and terms):** the keys marked Everywhere, and S, which skips the current topic. Visible Previous, Next, and Skip topic buttons do the same as P, N, and S. They sit inside the lab's key area, out of the Tab order: Left and Right move along them, starting at Next, and the lab says each name; Enter or Space presses one. Tab goes from the lab straight to the message box.
- **Experiments:** everything except S.
- **A prediction waiting:** the answer keys, and Enter to skip. Keys that only read still work (the readings row, monitors, R, H), since looking before predicting is fine. Keys that would change anything say "Answer first, or press Enter to skip." Escape keeps its one meaning, stop speaking. A change the learner did not mean to make is undone afterward with Z.
- **While the result plays out** (a released block settling): the same keys that change things say "Wait for the block to settle." Then the lab says the outcome itself and compares it with the prediction: "It is floating ... You predicted it would sink to the bottom." The lab does not explain the outcome by itself. After a miss it asks "What do you think made the difference?", and the learner answers in the message box (see `sim-access-learning-arc`, prediction moments).

### Choosing keys

Before adding a key, ask these in order. Stop at the first yes.

- **Is it already in a row?** Then it needs no key. Reset is the last action in the row; it needs no letter.
- **Can it be typed?** Rare commands (list monitors, switch notation, switch profile) are typed or live in Settings. Start over is the one exception: Shift with X, because whoever runs a demo or a test session resets the lab between people and needs it without leaving the lab.
- **Is it used many times in a session?** Only then does it earn a key.

When a key does earn its place:

- **One key, two at most,** and only inside the focused key area. Screen readers use single letters elsewhere on the page.
- **The first letter of the word the lab says:** N for next, R for repeat, D for describe. A learner can guess it.
- **Same key, same meaning,** in every part and every lab.
- **Avoid keys others own.** Control with a letter belongs to the browser (Control with L, N, T, W). Insert and Caps Lock are screen reader keys, and so is Control with Alt. Alt opens menus. On a Mac, Control with Left and Right switch desktops by default, which the actions row uses. That conflict is still open.
- **A held key or a quick run of presses is one change,** asked about once.

### The built labs

All four labs have this key set since Labs v37. X, the number keys, L, F, buoyancy's A, B, and Space, and Escape to cancel a waiting prediction were removed: reset and the block's moves are in the actions row, where am I is part of H, and the readings are typed. Shift with X was removed too, and came back in Labs v42: it starts over as a new learner, as the Settings button does, in any part and even while a prediction waits. It is a reset between testers, so the learner's key help does not list it. W, which read an explanation of the outcome, was removed in Labs v39 with the form's Explain why button: the explanation did not work well, and why something happens is the learner's to find. A typed "why" goes to the question service. It treats a question about something not yet tried as one to answer by experimenting. Since Labs v41, it answers a "why" about the prediction just made from the lab's fixed explanation, with no key.

## Typed requests

The message box takes plain words. The lab first matches them against a fixed list of commands and their common phrasings ("next", "go back", "skip", "go to experiments", "what is density"). The same words always do the same thing. Anything that does not match goes to a model, which may choose one of the same commands or answer in one or two sentences from the lab's facts. It can never do something outside the list.

So every command a learner can type needs a fixed name and a few plain phrasings. Choose them when you design the rows.

The learner profile can be typed too, in every part, since it changes how the lab presents things and never the experiment: "low vision", "switch to sighted", "I'm blind", "fewer facts" or "fewer facts off", "undo profile", and "what profile". The lab confirms in fixed words ("Profile: Low vision."), as the Settings control does.

Notation can be typed the same way, in every part: "short notation", "use symbols", "turn off short notation", "full names", and "what notation". The lab answers with the names it uses from now on ("Short notation from now on: en, k g, el, ..."). When a retired channel (such as a live guide's tool) was the only way to do something, give it a typed phrase before retiring it.

## The starting state

Start at the simplest state the simulation allows: the fewest things acting, round numbers from the simulation's own ranges. Buoyancy starts with the block on the bank, out of the water, so nothing is balancing yet. Check the simulation's minimums before promising simple numbers. Gravity cannot go below 1 billion kilograms.

Simplest does not mean inert. From the starting state, the first change to any setting should move the reading the lab asks predictions about. The capacitor lab starts with its battery at 1.5 volts, not the simulation's 0 volts, because at 0 volts the plates hold no charge whatever the learner does to them, and no prediction is asked.

The reset action returns here, and its phrase says the state: "Reset: both masses 2 billion kilograms, 4 kilometers apart."

## Examples from the built labs

| Lab | Settings | Readings | Actions |
|---|---|---|---|
| Buoyancy | Block material, density, volume, liquid | Submerged percent, weight, buoyant force, contact force, mass, liquid level, liquid density | Hold underwater, let go, hold above the liquid, hold over the bank, reset, undo |
| Hooke's law | Setup (one spring, series, parallel, energy), spring constant (or two), applied force, displacement in the energy setup | Spring force, displacement, combined spring constant, each spring's force and displacement, elastic potential energy, length | Reset, undo |
| Gravity | Distance between centers, mass 1, mass 2, constant size | Mass 2's pull on mass 1, mass 1's pull on mass 2 | Reset, undo |
| Ohm's law | Voltage, resistance | Current | Reset, undo |

Buoyancy is the only built lab with its own actions, because its block moves. The others change only through settings.

## Sketches for simulations not yet built

These show how the sorting might go. Each is a starting point to check against the real simulation, not a tested design.

**Pendulum.** Settings: length, mass, gravity, friction. Readings: the period, the angle, the speed at the bottom (only if the simulation shows them). Actions: pull back to a starting angle (or make the angle a setting), let go, stop, reset, undo. The swing is motion, so it needs movement sounds rather than a change tone.

**Projectile motion.** Settings: launch angle, launch speed, launch height, mass, air resistance on or off. Readings: time in the air, range, highest point, from the simulation's measuring tool. Actions: fire, clear the paths, reset, undo. Each launch is a prediction moment ("farther, shorter, or the same?").

**Charges and fields.** The learner adds and removes objects, which none of the built labs do. Actions: add a positive charge, add a negative charge, add a sensor, remove the selected one. Settings: which object is selected, then its position. Readings: the field's strength and direction at the selected sensor. Positions in two dimensions need a new key design that still fits one or two keys. This is an open design question.

## Brief section

```markdown
## Interface
Settings:  <label> (<kind>, range, step, unit) ...
Readings:  <label with source> (when it applies, precision) ...
Actions:   <verb phrase> (what it says when it cannot apply) ..., reset, undo
Typed phrasings: <command>: "<phrase>", "<phrase>" ...
Monitors worth suggesting: <one or two readings>
Starting state: <one sentence, as the reset phrase says it>
Moved by itself: <values the simulation adjusts on its own, and the sentence that says so>
Left out: <decorations and values reported for other reasons>
```
