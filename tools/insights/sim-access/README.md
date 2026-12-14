# sim-access

Design conventions for making an interactive science simulation usable without
sight, distilled from four nonvisual, keyboard-first labs built at Stanford on
PhET simulations: buoyancy, Hooke's law, gravity, and Ohm's law. In each lab the
learner uses one-key commands and typed questions, and the lab speaks fixed
words built from the simulation's readings.

Live labs: https://guidedot.io/labs/

Source: the labs' repository, which is not public yet. The conventions are
maintained there as plain language design notes (principles, interface,
language, scene, sound, learning arc). This module is a shorter version of
them. A copy of the notes is in `examples/phet-lab/skills/`.

Two words are used in a fixed way here. The **simulation** is the engine that
computes the physics. The **lab** is the nonvisual interface around it, and the
only thing the learner hears.

## Scope

Apply when the consumer is building or reviewing a nonvisual interface to an
**interactive simulation with settings the learner changes and readings the
simulation computes**: a physics, chemistry, or math simulation, or a model
with sliders and readouts. The module covers what the learner can change, hear,
and do, the words the lab speaks, its sounds, the order of a session, and the
rules for a model that answers typed questions.

Do *not* apply it to static content such as images, charts, documents, or
video. It does not describe pages for screen-reader browsing either. These labs
speak for themselves, and learners turn their screen reader's speech off while
inside one.

It is also not a simulation engine, a speech or audio library, or a set of
adapters. It holds no code that touches a page. It is knowledge to design and
review with, and to put in a model prompt.

## What this is based on

The conventions come from one team designing, building, and revising four
labs. We tested the labs with a blind learner and held a co-design session.
That work shaped several of the conventions:

- which information goes to sound and which to speech
- introducing the sounds and terms one at a time, as representational
  primitives, before the experiments build on them
- dropping sounds that carry no information, such as cues that only
  acknowledge a key press
- letting the learner set the pace, so nothing starts by itself

Many of the rules record a specific correction, such as a sentence that was
heard wrong or a sound that turned out to be noise. There is no formal study
behind them and no measured learning outcome. See [Known gaps](#known-gaps).

## Exports

All exports live in [`index.js`](./index.js). It has no dependencies.

- **`principles`**: short rules, each with an `id`, a `title`, and a
  `rule`. For example, the simulation computes and the lab describes, and the
  learner sets the pace.

- **`interfaceModel`**: the three rows every control and number is sorted into.
  `rows.settings` are values the learner changes, `rows.readings` are values
  the simulation computes, and `rows.actions` are moves such as let go or
  reset. Each row has its `meaning`, a `test` question for sorting, how it is
  `spoken`, its `rules`, and `examples`. Also `keyPattern`, `typedRequests`,
  and `startingState`.

- **`sceneDescription`**: how to write the opening description. `order` gives
  the sentence order (layout, state, sound, what can change). Also `length`,
  `overviewWords`, the other `versions`, what to `leaveOut`, `spatial` wording,
  and one `example`.

- **`language`**: naming by source and recipient (`sourceAndRecipient`), full
  and short names (`termLadders`), `verbs`, `numbers` at the simulation's
  display precision, phrases a speech engine misreads (`speechEngine`), and
  `helpText`.

- **`sound`**: the `rules` a sound has to meet, the `kinds` of sound (state bed,
  event sound, motion texture, beacon, change tone, undo rewind), and notes on
  `choosing`, `mapping` a reading to sound, `mixing` under speech, `teaching`
  the sounds, and `verifying`.

- **`learningArc`**: the two `parts` of a session (orientation with the scene,
  sounds, and terms, then experiments), how `orientation` and `terms` are
  written, how `experiments` open and report outcomes, when to ask for a
  prediction (`predictionMoments`), and `conceptsKeptBack`.

- **`learnerProfiles`**: the presentation variants (blind, low vision, sighted,
  and fewer facts at a time). Each has a `testedWithLearners` flag: `true`
  for the blind variant, and `false` for the variants no learner has tried.

- **`answerRules`**: rules for a model that answers a learner's typed question.
  `rules` are written as instructions to the model. `fixedReplies` are the
  exact sentences for a missing fact, an off-topic question, and a relation
  the learner has not yet observed. `factsPacket` lists what the host hands the
  model. `host` lists what the calling code does around the model.

- **`checklist`**: review checks, each with an `id`, an `area` (`principles`,
  `interface`, `scene`, `language`, `sound`, `learningArc`, `answers`), and a
  `check`.

- **`buildAnswerPrompt(facts, { notation })`**: returns a system prompt for the
  answering model, made of `answerRules` and the facts given. `facts` is keyed
  as in `answerRules.factsPacket`. Empty keys are skipped. `notation` is
  `"full"` (the default) or `"short"`.

- **`formatChecklist(items, { area })`**: returns the checklist as Markdown
  task lists grouped by area.

## How consumers use it

```js
// Answer a learner's typed question from the lab's facts only.
import { buildAnswerPrompt, answerRules } from '../../tools/insights/sim-access/index.js';

const systemPrompt = buildAnswerPrompt({
  scene: 'A simple circuit: a battery and a resistor, joined by wires in one loop.',
  readings: ['Voltage: 4.5 volts.', 'Resistance: 500 ohms.', 'The current through the resistor: 9 milliamps.'],
  terms: { current: 'How much charge passes through the resistor each second, in milliamps.' },
  nextDoor: ['power', 'circuits with more than one resistor'],
});

const answer = await ai.complete(systemPrompt, 'What is the current right now?');
const grounded = answer.trim() !== answerRules.fixedReplies.missingFact;
```

```js
// Review a new accessible simulation against the conventions.
import { formatChecklist, sound } from '../../tools/insights/sim-access/index.js';

console.log(formatChecklist());                              // every area
console.log(formatChecklist(undefined, { area: 'sound' }));  // one area
console.log(sound.kinds.map((k) => `${k.kind}: ${k.does}`).join('\n'));
```

The data exports can also go straight into a design prompt, for example
`JSON.stringify({ interfaceModel, sceneDescription, language })` when asking a
model to draft the settings, readings, actions, and scene for a new simulation.

## Provenance and citation

The labs are research from Stanford University by Saehui Hwang, Bhavya Shah,
Lin Wu, Sean Follmer, and Hari Subramonyam. They drive the published PhET
Interactive Simulations from the University of Colorado Boulder, which compute
all of the physics.

- Live labs: https://guidedot.io/labs/
- Code and the full design notes: the labs' repository, not public yet

There is no paper yet. If this knowledge informs published work or production
features, cite the labs by the team and the URL above.

The text here is paraphrased from the design notes. If the notes change, update
this module to match.

## Known gaps

- **Not a formal study.** The conventions come from one team's design and
  revision. They have not been evaluated in a controlled study, and no
  learning outcome has been measured. Testing so far is with a blind learner
  and a co-design session, and it is not published.
- **Low vision and working memory variants are untested with those learners.**
  The low vision and sighted presentations and "fewer facts at a time" are
  built, but have not been tried by learners with low vision or with limited
  working memory. `learnerProfiles` marks them `testedWithLearners: false`.
- **Four simulations, mostly one-dimensional.** All four are physics
  simulations with a few sliders and readouts. Spatial wording for
  two-dimensional scenes, simulations where the learner adds and removes
  objects, and sound for a whole field or map are open questions.
- **English only.** The speech hazards in `language.speechEngine` were heard
  with one English voice. Other voices and languages will misread different
  shapes.
- **Numbers from our labs are starting points.** The 65 percent dip under
  speech, the 15 second scene, and the 100 word section were tuned by ear in
  these labs, not measured.
- **`buildAnswerPrompt` covers answering only.** In the labs, the same model
  call can also return a command from a fixed list, and the page decides when
  a kept-back concept's fixed text is given. Neither is in this module. The
  prompt it builds is a rewrite for general use and has not been evaluated
  against the labs' own prompts.
- **Checks on hearing need a person.** Automated tests can show what was
  dispatched and scheduled. They cannot show how a phrase or a sound is heard.
