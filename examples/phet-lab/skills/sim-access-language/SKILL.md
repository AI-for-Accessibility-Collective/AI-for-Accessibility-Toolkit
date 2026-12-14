---
name: sim-access-language
description: Conventions for the words an accessible science simulation lab speaks - naming forces and other quantities by source and recipient, term ladders from full names to short symbols, exact numbers at the simulation's display precision, units and symbols a speech engine reads correctly, signed values in words, the rules a model's answers follow, and plain on-screen help text. Use when writing or reviewing any phrase, label, description, or prompt text that a learner will hear or read in such a lab.
---

# Language: names, numbers, and phrases

Read `sim-access-principles` first. A blind learner gets the experiment almost entirely through words, so small wording choices change what they understand. Most of these rules came from a learner hearing something wrong.

## Name what acts and what it acts on

A force has a source and a recipient. Say both.

- Yes: "the water's upward buoyant force on the block", "mass 2's gravitational pull on mass 1", "the spring's force on the robotic arm".
- No: "the block's buoyancy", "mass 1's gravity", "the force on mass 1".

The rule carries over to quantities that are not forces. Say what produces the quantity and where it is: "the battery's voltage across the resistor", "the current through the resistor", "the resistor's resistance". For a field: "the field the charges produce at the sensor", and "the force on the test charge".

Labels follow the same rule, on the page as in speech: "Mass 2's pull on mass 1", never "Force on mass 1".

## Term ladders

Each quantity and unit has a full name and a short one. The short form is spelled the way the lab says it, and the page shows the usual symbol.

| Full | Said short | Shown short |
|---|---|---|
| the water's upward buoyant force on the block | F B | F B |
| the downward pull of gravity on the block, its weight | F g | F g |
| mass 2's gravitational pull on mass 1 | F 2 on 1 | F 2 on 1 |
| the spring's force on the robotic arm | F s | F s |
| the current through the resistor | I | I |
| newtons | en | N |
| kilograms | k g | kg |
| liters | el | L |
| kilograms per liter | k g over el | kg/L |
| newtons per meter | en over em | N/m |
| milliamps | em A | mA |

- **Start with full names.** The learner switches to short names in Settings, and the lab never switches on its own. Every surface then uses the current names: speech, labels, monitors, and answers to typed questions.
- **A short name only where every surface uses it.** Units, forces, and readings whose line in the readings row says the short name. A setting keeps its label on its key ("Spring constant: 100 en over em."), so it has no symbol. The three later labs once promised r, k, x, V, and R in short notation while their keys still said "Distance", "Spring constant", and "Voltage", so one thing had two names.
- **One sound, one meaning.** Ohm's law used V for the voltage and for the volt, and said "V is 1.5 V". V is now only the unit.
- **Teach the full name, then add the short one:** "its weight, or F g". A unit with no short form ("ohms") says the word once, never "ohms, or ohms".

## Verbs that cannot mislead

- "The block takes up 5 liters and has a mass of 2 kilograms." Not "has 5 liters", which sounds like it holds liquid.
- "Has a mass of", never "weighs", for mass. Weight is a force.
- "Resting on the bank, out of the liquid." Not "on or above the bank". Say a state precisely, or leave it out.

## Numbers

- **Exact, at the simulation's own display precision.** If it shows one decimal, say one. One quantity can have two displays with different precision; use each one's own. In experiments, never "about" or "roughly": the learner forms mathematical ideas from the numbers. Before experiments the scene uses overview words instead (see `sim-access-scene`).
- **Drop trailing zeros:** "2 kilograms", not "2.00 kilograms". A unit is singular for exactly 1: "1 kilogram".
- **Signed values in words:** "50 newtons, pulling" or "45 newtons, pushing", never "minus 50", on the page too.
- **Word the equal case.** A comparison written for different values reads wrong when they are equal. "Even though mass 1 is 2 billion and mass 2 is 2 billion" and "the more massive sphere is the bigger one" both broke at the starting state, where the masses are equal. Check each sentence at the starting state.

## Phrases a speech engine can misread

Speech engines rewrite text before speaking it. Every phrase shape needs to be heard, not only read.

- **A number after a colon** can become a ratio or a time. "Mass 1: 2 billion kilograms" was heard as "mass one to two billion". The lab now speaks it as "Mass 1, 2 billion kilograms".
- **Two numbers side by side** can merge. Say "both masses 2 billion kilograms", not "2 and 2 billion kilograms".
- **Unit symbols** come out wrong. "kg/L" came back as "clo". A lone letter after a number is expanded back into the word, so "5 L" is said "five liters" and the short name is lost. Spell short units as letter names the voice cannot expand: "5 el", "19.6 en", "0.4 k g over el", "15 em A". The page still shows the symbol.
- **Letters next to numbers** blur: "F 2 on 1" can be heard as one word.
- **A one-letter symbol keeps its case** at the start of a sentence: "r is 4 k m", not "R is".

When a shape misreads, fix it once for every lab, not by rewording one phrase.

## Never name the engine

Nothing the learner hears names PhET or "the simulation". State readings directly: "The buoyant force is 20 newtons", not "PhET reads 20 newtons". The page's credits can still name PhET.

## Answers written by a model

A typed question is answered by a model, from the lab's facts. The learner hears it between the lab's fixed words, so it follows the same rules.

- **The current names.** Short names when the learner chose them, full names otherwise, spelled as the lab says them ("19.6 en", not "19.6 N"). Short names come only from the ladder; an answer never invents its own abbreviation.
- **Source and recipient,** as everywhere: "the water's upward buoyant force on the block", never "the buoyancy".
- **Readings exactly as given,** with their units and signs in words. Never "about", and never a number the lab did not give.
- **The lab's verbs:** "has a mass of", "takes up".
- **No engine, no persona.** Never "PhET" or "the simulation", and no "I think" or "let me check". State the fact.
- **The learner's reading level, when they chose one** (plain words, easy read, or a school grade). It changes the wording of a model's answer only: shorter, more common words and shorter sentences, with every number, unit, and name kept as the facts give it, and no fact added or dropped. The lab's fixed words do not change with the level. Rewriting them for each learner would mean a model writes the facts.

## Speech speed

The learner chooses how fast the lab speaks, from half to twice its normal speed, and the lab confirms at the new speed ("Speech at 1.5 times normal speed."). Blind listeners often want speech faster than a default voice. The speed changes the audio only, at the same pitch: never the words, the order, or how many facts are said. Normal speed stays what the lab was tuned to, and a new phrase is still listened to at normal speed before it ships.

## On-screen help text

- **Name interface elements and what they do.** "Dictate listens for one thing you say, writes it in the box, and reads it back." Not "I'll listen to you". The lab is not a persona.
- **Short sentences with full stops.** Few semicolons or dashes.
- **Plain words**, as in a well-written manual.

## Brief section

```markdown
## Names and numbers
Term ladders: <full> / <said short> / <shown short> for each quantity and unit
Precision: <quantity>: <decimals the simulation shows>
Signed values: <how each signed reading is said in words>
Phrases to listen to: <one of each shape: setting, limit, outcome, reading, reset>
```
