---
name: sim-access-adapter
description: Make a PhET simulation usable without sight on PhET's own page, as an entry in the phet-lab web adapter for the AI for Accessibility Toolkit. The adapter is one JavaScript file the toolkit's browser extension runs on phet.colorado.edu. It reads only the simulation's described layer and sorts it into settings, readings, and actions. Use when asked to add a simulation to the toolkit adapter, to make an adapter or adaptor for a PhET simulation, or to point the lab at a new PhET simulation in the browser.
---

# A simulation in the toolkit adapter

Read `sim-access-principles` first for the vocabulary, then `sim-access-interface` for the three rows. This skill is the build for one target: the `phet-lab` web adapter in the AI for Accessibility Toolkit.

## What the adapter is

- **One file,** `examples/phet-lab/phet-lab.js` in a checkout of the toolkit. The toolkit's browser extension runs it on `https://phet.colorado.edu/sims/html/*`.
- **A generic lab for any PhET simulation with a described layer.** With no work from you, it lists every control PhET offers, in PhET's order and under PhET's names. It says PhET's own text as readings.
- **A reviewed entry for a simulation makes it a real lab.** The entry is your job. It picks the items that belong, names them, gives units in words, sets steps, and adds the scene and the terms.

The toolkit's own skill, `ai4a11y-toolkit`, has the rules every web adapter follows. Read its section "A web adapter" before changing the adapter's code. An entry alone needs only this skill.

## What an adapter can and cannot reach

Checked in the real extension in December 2026.

- **It can read and operate the described layer.** That is the hidden page PhET builds for assistive technology, under `.a11y-pdom-root`: sliders, lists, radio groups, checkboxes, buttons, and text.
- **It cannot read PhET's own objects.** The extension runs adapters apart from the page's JavaScript. A value PhET only draws is out of reach.
- **So a reading exists only if PhET writes it as text in the described layer.** Do not work a value out yourself. PhET computes all physics.
- **A simulation with no described layer gets no lab.** The adapter returns false there. Say so and stop.

## Steps

1. **Look at what PhET offers.** Run the generic lab and read the rows it prints:

   ```bash
   node examples/phet-lab/try.mjs "https://phet.colorado.edu/sims/html/<name>/latest/<name>_all.html" --generic --keys "n n"
   ```

   The last lines list the screen's title, settings, readings, and actions. Add `?screens=2` to the address to open one screen of a simulation with several.

2. **Sort them, following `sim-access-interface`.** Settings are the Play Area controls, in PhET's order. Leave out display switches that change only what is drawn. Readings are text the learner cannot set, most telling first. Leave out help text. Actions are PhET's buttons that act on the experiment. Reset comes last, and the adapter adds Undo after it.

3. **Write the entry** in `SIMULATIONS` in `phet-lab.js`, keyed by the simulation's name in its address. The comment above `SIMULATIONS` gives each field. In short:

   - `screen`: text the screen's heading contains. The entry applies only there.
   - `settings`: each with `find` (the kind and PhET's name, or `nth` where PhET gave no name), a `label`, and for a number a `unit` as `[one, many]` in words and `digits`, the decimals PhET shows for it. To find PhET's keyboard step, press Up once in the generic lab and take the difference. Its range is where "Maximum value." and "Minimum value." are said. Add `step` only when PhET's keyboard step is the slider library's default, one twentieth of the range. Then choose a step as `sim-access-interface` says.
   - `readings`: each with the `group` (the name of PhET's box, or the heading over the line), a `pattern` for the line, and `say`, which words it from the match.
   - `actions`: each with `find` by PhET's button name and a `label`. A Grab button also takes `held`, the thing PhET hands over.
   - `scene` and `terms`: fixed text.

4. **Write the words.** Follow `sim-access-language` for every label and sentence: units in words, numbers at PhET's display precision, forces named by source and recipient. Write the scene as `sim-access-scene` says: what is there, where, and what the learner can change, with no numbers. The scene is fixed text, so leave out anything a setting changes, such as how long the wire is now. Write the terms as `sim-access-learning-arc` says: they name things and do not relate them.

5. **Check it** with the same script, without `--generic`. Give it keys that visit every setting, change each one both ways, read every reading, and do every action:

   ```bash
   node examples/phet-lab/try.mjs "<address>" --keys "n n n ArrowRight ArrowUp ArrowDown ArrowRight ArrowUp Shift+ArrowRight Shift+ArrowRight Control+ArrowRight Control+Enter"
   ```

   The first arrow key in a row names where the row is and does not move, so the list needs one more arrow than there are items. Read each line it prints. It passes when:

   - every setting says a label, a value, and a unit in words;
   - Up and Down change the value, and the limits say "Maximum value." or "Minimum value.";
   - after a change, the readings that changed are said, and they match what PhET shows;
   - no reading is a sentence of help text;
   - "page errors" is 0, and nothing is left on the page after `disable()`.

6. **Report what is missing.** List each value PhET shows that the entry could not give, and why. A lab that says less and says it truly is the goal.

## Rules

- **Names come from PhET.** Change a name only where PhET gave none, or where its name would be said wrongly aloud.
- **Leave out text that gives the answer away.** PhET sometimes writes the relation the learner is there to find, such as an equation in words. Do not list it as a reading.
- **Do not invent an action.** If PhET has no button or grab for it, the lab has none.
- **Never compute a reading.** If mass is density times volume and PhET does not write the mass, the lab does not say the mass.
- **One entry, one screen.** A second screen is a second entry, when the adapter supports it. Today an entry covers one screen and the other screens get the generic lab.
- **The script does not prove what a learner hears.** It records the words, not the voice. Say so in your report.
