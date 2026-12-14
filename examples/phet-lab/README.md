# PhET simulation lab

A web adapter that makes a [PhET](https://phet.colorado.edu/) simulation usable without sight, on PhET's own page. It comes from the Stanford accessible simulation labs (https://guidedot.io/labs/), which do the same on pages of their own.

This is a research prototype. It has been checked with scripts, and no learner has tried it yet.

## What it does

A PhET simulation draws its experiment on a canvas. PhET also builds a described layer for assistive technology: the simulation's sliders, lists, buttons and some text, as ordinary page elements. This adapter reads that layer and turns it into a lab.

- It adds one button at the start of the page, "Open the lab for this simulation".
- The button opens a panel with one key area. The learner works from there.
- The lab has three rows. Settings are what the learner changes. Readings are what the simulation reports. Actions are moves such as grab and reset.
- After each change, the lab says the new value. When PhET's text has stopped changing, it says the readings that changed.

| Keys in the key area | What they do |
|---|---|
| Left, Right | Choose a setting |
| Up, Down | Change it |
| Shift with Left, Right | Choose a reading. Shift with Up or Down says it again |
| Control with Left, Right | Choose an action. Control with Enter does it |
| N, P, S | Next topic, previous topic, skip to experiments |
| D, R, H, Z | Describe, repeat, help, undo |
| Escape | Stop speech and close the panel |

A simulation with an entry in `SIMULATIONS` (in `phet-lab.js`) gets reviewed names, units in words, steps, a scene and terms. Buoyancy: Basics and Resistance in a Wire have one. Any other PhET simulation with a described layer gets a generic lab, made from PhET's own names and text.

## Try it

With Chromium for Playwright installed (`npx playwright install chromium`):

```bash
node examples/phet-lab/try.mjs
node examples/phet-lab/try.mjs "https://phet.colorado.edu/sims/html/resistance-in-a-wire/latest/resistance-in-a-wire_all.html"
```

The script opens the page, turns the adapter on with the toolkit's building blocks, presses the lab's keys with a real keyboard, and prints what the lab said after each one. Speech is recorded, not played.

To use it in your own Chrome, publish it to your toolkit, as the `ai4a11y-toolkit` skill describes:

```bash
node .claude/skills/ai4a11y-toolkit/scripts/adapter.mjs publish examples/phet-lab/phet-lab.js \
  --name "PhET simulation lab" --runs-on "https://phet.colorado.edu/sims/html/*" --for vision \
  --about "Puts a PhET simulation's settings, readings and actions in one key area and says what changed after each change, for learners who cannot see the canvas." \
  --needs examples/phet-lab/needs.json
```

Then open a simulation's own address, such as https://phet.colorado.edu/sims/html/buoyancy-basics/latest/buoyancy-basics_all.html. PhET's page about a simulation shows it inside a frame, and the extension does not run adapters inside frames. PhET puts focus on its own heading when a simulation loads, so the lab's button is one Shift with Tab back from there.

## Adding a simulation

An entry is a few lines of data. The comment above `SIMULATIONS` gives each field. The steps, the rules for the words, and the checks are in the `sim-access-adapter` skill in [`skills/`](./skills/), with the design skills it builds on: principles, interface, language, scene, sound, and learning arc. Point a coding agent at `skills/sim-access-adapter/SKILL.md` and name the simulation.

## Limits

- **It says only what PhET writes as text.** An adapter runs apart from the page's JavaScript, so it cannot read PhET's own values. In Buoyancy: Basics that leaves out the mass, the forces and the liquid level, which PhET only draws. The Stanford labs read them because they load PhET in a page of their own.
- **No described layer, no lab.** The adapter returns false on a simulation that has none, such as Bending Light.
- **No sounds of its own, no typed questions, no prediction questions.** The Stanford labs have them.
- **English only.**
- **One screen per entry.** Other screens get the generic lab.
- **A simulation with several screens opens on PhET's home screen.** There the lab says so, and its actions are PhET's buttons for each screen. Choosing one with Control and Enter opens that screen's lab and says what it has.
- **The generic lab is only as good as PhET's own text.** Where PhET gave a list or a group of choices no name, the lab calls it "List 1" or "Choice 1". Some of PhET's help text comes through as readings. A screen PhET does not describe, such as those of Geometric Optics: Basics, gets a lab with nothing in it, and the lab says so.

## What was checked

- `try.mjs` on PhET's live Buoyancy: Basics: the three topics, each setting both ways, the limits, undo, each reading, grabbing and letting go of the block, and reset. `disable()` left nothing on the page.
- On Buoyancy: Basics with its home screen: choosing the Explore screen from the lab's actions, then the reviewed lab.
- The generic lab on PhET's live Friction, Balloons and Static Electricity, and Resistance in a Wire.
- A script ran the lab on more of PhET's simulations and their screens: Gravity Force Lab: Basics, Density, Buoyancy, Greenhouse Effect, Membrane Transport, Energy Skate Park: Basics, Ratio and Proportion, Build an Atom, Number Pairs, Kepler's Laws, John Travoltage and Circuit Construction Kit: DC. It changed every setting both ways, undid a change, read the readings, and went through the topics. No page errors, and nothing left on the page afterwards. On Quadrilateral, PhET's switches have no names, and the page raised errors when the lab changed them. Ohm's Law, Molarity, Coulomb's Law, Gravity Force Lab, Faraday's Law, Molecules and Light and Area Model Algebra returned false, as they have no described layer at their latest address.
- The Resistance in a Wire entry was added by following the `sim-access-adapter` skill, as a trial of the skill. `try.mjs` on PhET's live page: each setting both ways, the reading after each change, undo, and reset.
- On Bending Light, which has no described layer, `enable()` returned false.
- The published adapter in the real extension (Chromium 156, its user-script world) against a local toolkit, on PhET's live Buoyancy: Basics and Balloons and Static Electricity.
- `lintWebModule` finds nothing. `scripts/verify-adapters/run.mjs --check` passes on the toolkit's test pages, where the adapter has nothing to do and returns false. The toolkit has no test page with a simulation on it.

Not checked: a learner using it, how the speech sounds, a screen reader beside it, and any browser other than Chromium.

## Findings for the toolkit

- **An adapter published with two `--runs-on` patterns restarted every 30 seconds.** Chrome returns a registered script's patterns sorted, the runtime compares them as written (`reconcile` in `extension/background.js`), finds a difference at each sync, and runs the adapter again in open pages. An adapter with state, such as an open panel, loses it. One pattern does not show this.
- **An adapter cannot read values a page keeps in JavaScript and draws on a canvas.** For simulations this is most of the readings. A building block that reads named values from the page would make a full lab possible as an adapter.
