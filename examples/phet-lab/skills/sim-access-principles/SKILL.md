---
name: sim-access-principles
description: Shared principles and vocabulary for making an interactive science simulation usable without sight - keyboard first, with the lab speaking for itself in fixed words, typed or dictated questions answered from known facts, and a session that narrows what the learner can do to what each moment needs. Covers who the learner is, what the lab may and may not say, the session arc (orientation, with the scene, sounds, and terms; then experiments), and how the other sim-access skills fit together. Use first when designing, reviewing, or explaining an accessible simulation lab, or when another sim-access skill points here.
---

# Accessible simulation labs: principles

This set of skills describes how we design a simulation for a learner who cannot see it. It is about design conventions and language, not code. The same ideas hold for any simulation engine. Our labs drive PhET simulations, and the code for building one in this repo is in the `phet-access-lab` skill.

## The skills in this set

| Skill | The question it answers |
|---|---|
| `sim-access-principles` (this one) | What do we believe, and what words do we use? |
| `sim-access-interface` | What can the learner change, read, and do, and with which keys? |
| `sim-access-language` | How do we name things and say numbers so they are heard correctly? |
| `sim-access-scene` | How do we describe what is there before anything happens? |
| `sim-access-sound` | Which sounds earn a place, and how do they map to the experiment? |
| `sim-access-learning-arc` | How does a session unfold, and what may the lab ask or answer? |

Work through them roughly in that order for a new simulation. Each one ends with its section of the **lab design brief** below, so the result of the design work is one short document.

## How the learner uses the lab

- **Keyboard first.** The learner works in one focused key area. Arrow keys and single letters do everything the experiment offers, one key per command, two at most. The keys work only inside that area, because screen readers use single letters for navigation elsewhere on the page.
- **The lab speaks for itself.** Every confirmation, description, outcome, and part of the session is spoken in the lab's own fixed words, and shown as text on the page. Learners turn their screen reader's speech off inside the lab, so the lab's voice is the only speech there.
- **Questions are typed.** Tab from the key area reaches a message box. The learner types a question or a request in plain words, or uses Dictate to say it into the box. The lab first tries to match it to a known command. Otherwise a model answers in one or two sentences, from the lab's facts only.
- **No live conversation.** Earlier versions had a voice agent the learner talked with back and forth. It was not reliable enough, and it made the facts depend on a model. Microphone listening and push to talk are gone. Dictating into the message box stays.

## Learner profiles

A blind learner comes first. A profile changes how the lab presents itself, never the facts, and the learner can switch it mid-session and undo the switch. It has two independent parts:

- **Vision: blind, low vision, or sighted.** Blind is the lab as described here. Low vision and sighted show the simulation beside the lab and stop narrating motion the learner can see. Low vision also enlarges the lab's text with high contrast.
- **Fewer facts at a time,** for limited working memory, with any vision. Long texts (the scene, the readings, a part's section) are said a few sentences at a time, in their written order, and the budget drops when the learner asks for a fact again. This is why every skill asks for one fact per sentence, most important first.

## Principles

**The simulation computes, the lab describes.** All physics comes from the simulation. The lab never calculates a reading, fills a gap with a formula, or runs its own time. If the simulation does not expose a value, the lab leaves it out.

**Fixed words for facts.** Descriptions, confirmations, outcomes, and the parts of the session are built from the simulation's readings by fixed code, and the lab speaks them itself. The same state always gets the same words. A model is used only to understand a typed message and to answer a question, and its answer may use only facts the lab gives it.

**Narrow what the learner can do to what the moment needs.** Each part of the session accepts only the keys that make sense in it. Before experiments, only the keys that move through the session work. While a prediction question waits, only the answer keys work. Any other key gets a short reason in words: "That key works in experiments." This keeps the learner oriented and makes the session a scaffold rather than an open screen.

**Predictions come from the learner, answers from the simulation.** The lab never predicts for the learner and never states a result before the simulation shows it.

**The learner sets the pace.** Nothing starts or resumes by itself. Every command stops what is playing. The lab offers each part of the session once, and the learner decides whether and when to enter it. There are no check-ins and no routine questions.

**Short.** One sentence by default, two at most, for confirmations and for answers to questions.

**Stay in scope.** What the simulation shows gets a full answer. A next-door topic gets one or two sentences, a note that the lab cannot show it, and a stop.

**Every sound carries information.** No "heard you" or "working" sounds. Changes, limits, and refusals are confirmed in the lab's words. Silence is correct when nothing has changed. See `sim-access-sound`.

**Sound never carries something text lacks.** Anything a sound tells you, the learner can also get in words.

**One way in.** The lab is the first control on the page. A complete form of the same controls is available behind a disclosure, as a fallback. Nothing starts or takes focus when the page loads.

**Start simple.** The experiment starts in the simplest state the simulation allows. See `sim-access-interface`.

## The session arc

A session has two parts: orientation, then experiments. Orientation has three topics, in order: the scene, sounds, and terms. Only navigation works in orientation; experiments opens the settings, readings, and actions. The two-part split follows the moment the keys open, which is the boundary the learner feels. The lab offers each topic once, and the learner moves through them with the navigation keys or by typing ("next", "skip", "go to experiments"). See `sim-access-learning-arc`.

"Representational primitives" is our internal name for what learners hear as "sounds" and "terms".

## Shared vocabulary

| Word | Meaning |
|---|---|
| **Key area** | The focused region where the lab's keys work. |
| **Setting** | A value the learner changes directly (mass, voltage, the liquid). An independent variable. |
| **Reading** | A value the simulation shows that the learner cannot set (buoyant force, current). A dependent variable. |
| **Action** | Something the learner does to the experiment that is not a value (let go, hold underwater, reset, undo). |
| **Navigation** | The keys and commands that move through the session: next, previous, skip, repeat, help. |
| **Outcome** | What happened after a change, said from a fresh reading. |
| **Scene, recap, detail** | The opening description (D says it again, with numbers once in experiments), the one-sentence "welcome back" version, and the longer facts typed answers draw on. |
| **Part, section** | A part of the session arc, and one short piece of it. |
| **Lab voice** | The lab's own speech: fixed phrases for keys and confirmations, and the lab reading its parts and answers. |
| **Message box** | Where the learner types or dictates a question or request. |
| **Answer** | The one or two sentences a model gives to a typed question, from the lab's facts. |
| **Cue** | Any non-speech sound. |
| **Term ladder** | A quantity's full name and its short form ("the water's upward buoyant force on the block", "F B"). The learner chooses when to switch. |
| **Prediction moment** | A point where the lab asks the learner to predict before a change takes effect. |
| **Monitor** | A reading the learner asked to hear whenever it changes. |
| **Readings row** | The readings the learner steps through with Shift and the arrows. See `sim-access-interface`. |
| **Notation** | Whether the lab uses full names or short ones ("F B", "k g"). The learner chooses, and every surface follows. See `sim-access-language`. |
| **Changes in plain words** | A typed change or idea ("use brick", "what if mass 1 were 5?") that the lab turns into a setting change. One setting at a time; several in one step is not built yet. See `sim-access-learning-arc`. |
| **Learner profile** | How the lab presents itself: vision (blind, low vision, sighted) and fewer facts at a time. See Learner profiles above. |

## The lab design brief

Fill this in for a new simulation before writing any code. Each skill describes its section. The first section is written last, from the others, and is the part a teacher reviews (see Teacher review below).

```markdown
# <Simulation> lab: design brief

## For the teacher      (Teacher review, below)
What the learner can change, hear, and do. How the lab starts, and the scene, word for word.
Names and short names. Each prediction question and when it is asked. What is left out and why.
Questions for you. Review: who, when, and what changed, or "not reviewed yet".

## Interface            (sim-access-interface)
Settings, readings, actions, the starting state, and which keys each part accepts.

## Names and numbers    (sim-access-language)
Term ladder for each quantity, units as spoken, display precision.

## Scene                (sim-access-scene)
Layout sentence, state sentence, what you can change. Recap. Detail. What the screen shows.

## Sounds               (sim-access-sound)
Each sound, what it follows or marks, and how the sounds part demonstrates it.

## Session              (sim-access-learning-arc)
Terms and meanings, prediction moments, facts for answers, next-door topics.

## Open questions
What the simulation does not expose, and what needs a learner to try it.
```

## Teacher review

The design is reviewed by a person before it is built. The reviewer is someone who teaches blind learners, in most cases a teacher of the visually impaired (TVI). The brief opens with a summary written for them, and the build waits for their answer. The skills give a sound first design; the teacher knows the learners and the lesson.

- **Write for the teacher.** Use plain words, with no code, file names, or details of how keys are handled. It should fit about one page and make sense to someone who has not read these skills.
- **Quote what the learner will hear.** Give the scene, the starting state, each prediction question, and one outcome word for word, with the real values. A teacher judges wording by reading it, not by a description of it.
- **Say what the learner meets first.** Describe the first minute of experiments: the starting state, and what happens on the first change to each setting.
- **Ask about the choices you were least sure of.** Give two to four as questions, each with the choice made, the reason, and the other option.
- **What the teacher can change:** wording, names and short names, the order of the readings, the starting state, the size of a key step, which moments ask for a prediction, and what is left out.
- **What stays as it is:** the simulation computes every number, the lab does not state the relation the learner is meant to find, and every sound also has words. If a requested change conflicts with one of these, say so and offer the nearest change that fits.
- **Record the review.** Under the summary, note who reviewed it, the date, and what changed. Then update the sections below it, so the brief stays one consistent document and the build follows it.

If the lab is built without waiting, the summary is still written and marked "not reviewed yet", so a teacher can review the built lab against it later.
