---
name: sim-access-scene
description: How to write the spoken scene description for an accessible science simulation - the short opening overview of what is there, where, what it is doing, and what the learner can change - plus its recap, its longer detail on request, the exact version once experiments begin, and the sheet of what the screen shows for answering questions about appearance. Covers sentence order, overview words versus numbers, spatial wording, what to leave out, and examples from four built labs. Use when writing, reviewing, or adapting a scene description for a simulation.
---

# The scene description

Read `sim-access-principles` first. The scene is the first part of the session. It answers "what is in front of me?" before anything changes. It orients the learner. It does not teach, and it does not ask.

## The scaffold

Write the scene in this order, one fact per sentence:

- **Layout.** What is there and where, in one sentence. The fixed things first, then the objects the learner works with.
- **State.** What the objects are doing right now. One sentence per object or relation, in overview words.
- **Sound, only when true.** "You can hear the water now." only if that sound is playing.
- **What you can change.** A statement, never a request, that names what can change but not the keys: "You can change the voltage and the resistance." The keys work only in experiments, so the experiments part names them when it opens, and H lists them at any time.

Why this order: the "fewer facts at a time" profile cuts long text by sentence and plays the first sentences first. So the first sentence has to make sense alone, and each later sentence adds one thing.

Aim for about 15 seconds of speech, three to five short sentences.

## Examples from the built labs

Each is the lab's scene at its starting state.

**Buoyancy**, block on the bank:
> In front of you is a pool of water, with a dry bank on each side. A wood block is out of the water, resting on the bank to the left of the pool. You can change the block and the liquid, and move the block.

**Buoyancy**, block floating, liquid sounds on (the middle of the scene):
> A wood block is floating in the water with about half of it underwater. You can hear the water now.

**Hooke's law:**
> A spring lies along a level line, its left end fixed to a wall and its right end gripped by a robotic arm. Right now the arm is not pushing or pulling, so the spring rests at its natural length, its equilibrium position. The spring is fairly soft. You can change how hard the arm pushes or pulls, and how stiff the spring is.

**Gravity:**
> Two spheres sit on a straight line, mass 1 on the left and mass 2 on the right, each held still by a robot. Mass 2 has the same mass as mass 1, and they are a moderate distance apart. Each pulls the other toward it. You can change either mass and the distance between them.

**Ohm's law:**
> A simple circuit: a battery and a resistor, joined by wires in one loop. Current flows through the loop and the resistor. The battery's voltage across the resistor is low. The resistor's resistance is low. The current through the resistor is moderate. You can change the voltage and the resistance.

## Overview words, then numbers

- **Before experiments, no digits, units, or percent.** Use words from bands of the real reading. Buoyancy's share underwater: just a sliver (under 10 percent), a small part (under 35), about half (35 to 65), most (under 90), nearly all. Ohm's law: low, moderate, high. Hooke's law: "the spring is fairly soft". A digit inside a name, such as "mass 1", is fine.
- **Once the learner reaches experiments, exact numbers** at the simulation's display precision, in the learner's current names. The experiments part opens with them: "Experiments, with a wood block: 5 liters, 2 kilograms, so 0.4 kilograms per liter. The water is 1 kilogram per liter. It's floating in the water with 40 percent of it underwater."

The bands come from the real reading, so the overview is still a fact. Choose band edges that match what a learner would call low or high in the simulation's own range.

## The other versions

- **Recap**, for a returning learner. One sentence of state: "Welcome back: a wood block is floating in the water with about half of it underwater." Same overview rule.
- **Exact**, what D says once the learner has reached experiments. The same scaffold with numbers in place of overview words. It must fit the control voice's limit for one request (600 characters in this repo) at its longest values, or it falls back to the browser's voice. Before experiments, D says the overview scene.
- **Detail**, never spoken on its own. It is part of the facts typed answers come from, so "where is mass 1?" or "what other setups are there?" gets an answer. Sizes, ranges, positions, other setups, and the current readings, with numbers. Gravity's detail gives each center's position ("2 kilometers left of the middle"), how far each can move, the closest the centers can come, and each sphere's radius. Hooke's law's detail gives how far each setting goes and names the other setups: two springs in series or in parallel, or energy, where the learner sets the displacement. Its scene once ended with a sentence about those setups, which made it twice as long as the others and left "what you can change" in the middle.

The experiments part's opening is not a scene. It gives the starting values in one or two sentences and names the three key rows (see `sim-access-learning-arc`).

## What to say and what to leave out

- **Describe only what the simulation shows.** Gravity's first scene said the spheres "float in space". The simulation shows them on a line with robots holding them.
- **If the simulation does not expose a position or size, do not guess one.** Say a state precisely or leave it out, and word the equal case (see `sim-access-language`).
- **Visual decorations become readings, or nothing.** Ohm's law shows letters of its equation growing and shrinking. The scene names the circuit. The values come as readings, in experiments.
- **No relations.** The scene says each pulls the other. It does not say a bigger mass pulls harder. That is for the learner to find out.
- **No question and no request.** The scene ends on what the learner can change.
- **A new setup is a new scene.** When a choice changes the layout and the settings (Hooke's law's two springs in series), the lab says that setup's scene the first time the learner chooses it. The opening scene does not list setups the learner has not met.

## Spatial wording

The built labs are mostly one-dimensional, so spatial wording is still young. What works so far:

- **Anchor to the learner.** "In front of you is a pool." Then left and right as the learner would face it.
- **Anchor to fixed landmarks.** The wall, the bank, the middle. "Its left end fixed to a wall." "2 kilometers left of the middle."
- **Say position relative to something, not as coordinates,** in the scene. Coordinates belong in detail, if anywhere.

Proposed for two-dimensional scenes, not yet tried with a learner:

- **Name a small number of fixed regions** (top left, center, bottom right) and place each object in one.
- **Describe relations between objects** ("the sensor is above the positive charge, close to it") rather than absolute positions.
- **Order objects** the way the learner would meet them reading left to right, top to bottom.
- **Keep the scene to the objects there now.** If the learner can add objects, the scene says how many and what kind, and detail says where each one is.

## What the screen shows

A short sheet, per lab, of what the simulation draws: shapes, colors, sizes, labels, layout. The scene leaves most of it out, but a learner may ask "what shape is the block?" or "what color is the water?", and typed answers come from this sheet. Write it from the simulation as it is drawn, and say what is decoration and what carries a value.

## Profiles

- **Fewer facts at a time:** the scaffold order is what makes this work. Test the scene cut to one and two sentences.
- **Low vision and sighted:** the learner can see the simulation, so the scene should be much shorter, or left out. The simulation, shown large and clear, does its job. Since Labs v37 the scene part and D say only "The simulation is shown on this page." and what can change; typed answers still draw on the whole scene.

## Checklist

- [ ] First sentence is the layout and stands alone.
- [ ] One fact per sentence.
- [ ] No digits, units, or percent before experiments.
- [ ] Every fact comes from a reading or from what the simulation draws.
- [ ] Reads correctly at the starting state, including equal values.
- [ ] Ends with what the learner can change, as a statement, without naming keys.
- [ ] Recap, detail, and exact versions written.

## Brief section

```markdown
## Scene
Layout: <one sentence>
State: <sentence per object, with the overview bands used>
Can change: <one sentence, no keys>
Recap: <one sentence>
Detail adds: <sizes, ranges, positions, other setups>
What the screen shows: <shapes, colors, labels, layout>
Left out: <what the simulation draws but the scene skips, and why>
```
