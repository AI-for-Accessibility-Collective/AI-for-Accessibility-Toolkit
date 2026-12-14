---
name: sim-access-learning-arc
description: How a session in an accessible science simulation lab unfolds and what the lab may say in it - the two parts (orientation, with its topics the scene, sounds, and terms; then experiments) and how the learner moves through them, terms that name without relating, predict-observe-explain moments and when to ask them, outcomes, answers to typed questions, and staying in scope. Use when designing or reviewing the guided parts, prediction questions, concepts, or typed answers for such a lab.
---

# The learning arc

Read `sim-access-principles` first. A session has two parts: orientation, then experiments. Orientation has three topics, in order: the scene, sounds, and terms. The scene and sounds have their own skills (`sim-access-scene`, `sim-access-sound`). This skill covers how orientation is offered, terms, and experiments.

## How orientation is offered

The lab reads each topic itself, in fixed words, as a list of short sections. The opening names the structure once: "Lab on. It has two parts: orientation, then experiments. Orientation covers the scene, sounds, and terms. Press N for the scene."

- **Offered once each, in order.** When a topic ends, the lab offers the next one: "Press N for sounds." After terms, it offers experiments. The learner can enter a topic, skip it, or come back later.
- **The learner moves with navigation.** N goes on, P goes back a section, S skips the current topic (not all of orientation), the Skip topic button does the same, R repeats, H says where they are and which keys work. Typing "next", "go back", a topic's name, "orientation" (its first topic), or "go to experiments" does the same. H names the place as "Orientation: sounds, section 1 of 2."
- **Nothing starts or resumes by itself.** Every command stops what is playing. After a stop or a question, N picks up from the sentence that was cut off.
- **Sections stop without a question.** A section ends on its last fact, then says how to go on. The first time in a session, that is "Press N to go on, or S to skip this topic." After that, every section that is not the last of its topic ends with "Press N to go on." The last section offers the next topic instead. No section ends in silence: a learner cannot tell a silent end from a lab that is still working.
- **Short sections.** At most about 100 words, one fact per sentence.
- **Only navigation works in orientation** (see `sim-access-interface`).
- **Section, topic, part.** Leads count sections ("Terms, in two short sections."). "Part" means only orientation or experiments, so the words never say a topic has parts.
- **The experiment is put back** after a part moves things, without narrating the return.

## Terms

This topic names things. It does not relate them. It is called "terms", not "terms and concepts", because concepts are kept back (below) and the topic never states one. Typing "concepts" still goes to it.

- **Name each quantity, with a meaning.** "Mass 1 and mass 2: how much matter each sphere has, in billion kilograms." A meaning says what the quantity is, never how it depends on another. Hooke's law once said "The spring's force on the robotic arm." with nothing after it. That is a name without a meaning.
- **Relate nothing.** No "more than", "equal", "proportional", "because", "twice", "balance", "decides". No readings. Stating relations gave away what experiments are for.
- **End with:** "How they connect is for you to find out in experiments."
- **Few terms.** Group them in two short sections, such as the settings and then the forces. Five forces in one breath was too dense.
- **Only what the learner needs to start.** A term that appears later (buoyancy's contact force, when the block first rests on the bottom) gets one sentence the first time it happens. Hooke's law's terms once had a third section on its other setups, heard before the first experiment with one spring. Now the first choice of a setup says that setup's scene, and two springs add one sentence on the combined spring constant.
- **Names follow the learner's notation** (see `sim-access-language`).

**Concepts are kept back.** Each lab has a short list of the relations it can show, such as gravity's "Each mass pulls the other with a force of the same size, toward itself, even when one mass is bigger." They are used to explain what the learner has already observed, as in the explain step after a missed prediction (below). If the learner asks about one first, the lab says, in fixed words, "That's for you to find out in experiments. Ask again for the answer." Asking again gets that concept's fixed text. The model only picks which concept was asked about. It never words the concept itself. A concept with a common name (Snell's law, the critical angle) also needs a fixed definition that says what the name refers to and never how or when it holds, or "what is Snell's law?" is answered as a definition with the concept in it.

Example, gravity's terms:

> Three settings. Mass 1 and mass 2: how much matter each sphere has, in billion kilograms. The distance between their centers, in kilometers. And constant size, which draws both spheres the same size without changing their masses.
>
> One kind of force, measured in newtons: gravity, the attraction between masses. Mass 2's gravitational pull on mass 1: how hard mass 2 pulls mass 1 toward itself. And mass 1's gravitational pull on mass 2: how hard mass 1 pulls mass 2 toward itself. How they connect is for you to find out in experiments.

## Experiments

- **Open with the exact starting values,** the reading the experiments turn on among them, then one sentence naming the three key rows. Gravity: "Experiments, with both masses at 2 billion kilograms, their centers 4 kilometers apart. Each pulls the other with 16.7 newtons. The arrows change either mass or the distance. Add Shift for the readings, or Control for actions such as reset, and Control with Enter does one." Without the pull, the first change has nothing to be compared with.
- **An outcome is said from a fresh reading** after the change, not as a recap of the state before it.
- **An outcome is a reading, never the setting just set.** In Hooke's law's energy setup the learner sets the displacement. The outcome there is the energy stored, not "The spring is stretched 0.5 meters", which the key had just said.
- **Say what moved that the learner did not move.** "The spheres moved apart to make room."
- **Changes in plain words.** The learner can type a change or an idea: "make the voltage 3 volts", "use brick", "what if both masses were 10?" The lab turns it into setting changes within each setting's range, makes them as one step that Z undoes, and says the outcome as it would for keys. A change outside the range gets the setting's own refusal. Something the lab cannot turn into settings ("make it float") gets a fixed reply naming what can change: "The lab can't make that change. You can change the block and the liquid, and move the block." A prediction moment applies as it does for keys. Built since Labs v37 for one setting at a time, and for a "what if" that names one change. Several changes in one step are not built yet.

## Prediction moments

Predict, observe, explain. Before a change takes effect, the lab asks what will happen. The learner answers, the change runs, and the lab says the outcome in its own words and compares it with the prediction.

- **Only at moments that matter.** By default, the first change of each kind: a setting and a direction ("mass 1 up"), not an exact value. Choosing a setup is not a moment. A kind answered in one setup is not asked again in another unless something is new there: in Hooke's law, pulling harder is asked once, and a stiffer spring once in each setup. A change whose answer never varies is not a moment: in Hooke's law's energy setup the learner sets the stretch, so the length cannot change.
- **Three options, and the keys that answer them.** "Before I change it, will the pull between them get stronger, weaker, or stay the same? Up for stronger, Down for weaker, period for the same, or Enter to skip." The first question says the keys. Later ones can leave them out, and H lists them. The short form the keys speak names what is predicted too: "Predict the pull. Up: stronger.", not "Predict first. Up: stronger."
- **A reason is typed.** The question does not ask why, since a key cannot say it. A learner who wants to give one types the answer with it ("stronger, because mass 1 doubled"). The lab takes the option from it, and the outcome stays in fixed words. Not built yet; today only the keys answer.
- **The prediction comes only from the learner.** The lab never answers for them. A plain change request is never taken as skipping the prediction.
- **Only the answer keys change anything while the question waits:** Up, Down, and period to answer, Enter to skip. Keys that only read still work. Narrowing the keys keeps the learner in the predict, observe, explain loop. A change made by mistake is undone afterward with Z.
- **A quick run of key presses is one prediction.** The value is held, and one question follows once the keys are still.
- **After a miss, one second try.** The next change of that kind asks again, once.
- **After a miss, the learner explains first.** The outcome ends with one fixed question: "It is resting on the bottom of the pool, fully under the water. You predicted it would float. What do you think made the difference?" The first time, it adds "Press Tab, then type your idea." A term met for the first time on that settle (buoyancy's contact force) comes after the comparison and before the question, so the outcome and the prediction stay together and the question is still last. The learner types an idea, and the lab answers it in one or two sentences, worded by the question-service model: what in the idea fits, or plainly that it is not what decided it, then the fact that did, with its readings ("Its size did not decide it. The block sank because it is denser than water, 2 kilograms per liter against 1."). "I don't know" gets that fact. The answer comes from the lab's fixed explanation of the result, never ends with a question, and never asks the learner to try again. After a match or "unsure", the lab asks nothing.
- **The learner can ignore the question.** It is asked once and never repeated. A change ends it, and a typed command still runs as a command.
- **A "why" about the round just seen gets an answer,** from the same fixed explanation. It is no longer something to find out: the learner just watched it. A question about something not yet tried still gets "That's for you to find out in experiments." Built in Labs v41 in all four labs.
- **The learner controls it.** Settings offers "At key moments", "Before every change", and "Never".

## No practice questions

Earlier labs asked the learner to work out a hidden reading after a correct prediction ("What is the pull now, in newtons?"). Only the live voice guide could ask them, so they left with it. A fixed-word version could come back. It would need to hide the asked reading from every surface until the learner answers.

## Answers to typed questions

A typed message that is not a command goes to a model, with a packet of the lab's facts: the scene and its detail, the readings once the learner is in experiments, the learner's current names (see `sim-access-language`), the definitions and concepts, each sound's meaning (see `sim-access-sound`), a short description of the lab, a sheet of what the screen shows (shapes, colors, layout), and a list of common questions with their answers.

- **One or two sentences,** worded freely, with facts only from the packet. "What is the shape of the block?" is answered from the sheet of what the screen shows.
- **An answer never moves the learner's place** in the session. N goes on from where they were.
- **What the packet lacks gets a fixed reply,** never a guess from general knowledge. An in-scope fact the packet does not hold: "The lab doesn't say." An off-topic question: "That's outside this lab." Next-door topics are the one exception (see Staying in scope).
- **A relation asked about before the learner has seen it** gets the fixed reply in Concepts are kept back, then the concept's own text if asked again.
- **Gaps show what to add.** Each answer is marked as grounded in the facts or not. When the learner allows it in Settings, ungrounded questions are kept, so the packet can gain the facts learners actually ask for.

## Staying in scope

- **What the simulation shows: answer in full.**
- **Next-door topics** (orbits, F = ma, pressure with depth): one or two sentences, a note that this lab cannot show it, and stop. No lecture.
- **No check-ins,** no "let me know if", no "I'll tell you when". Quiet time is thinking time.
- **Questions only at prediction moments.** Answers and confirmations end without one.

## Brief section

```markdown
## Session
Terms, settings section: <name: meaning> ...
Terms, readings section: <name: meaning> ... "How they connect is for you to find out in experiments."
Concepts kept back: <relations the simulation can show>
Experiments opening: <exact starting values, the three key rows>
Prediction moments: <kind of change> -> "<question>" (<three options and their keys>); not a moment: <...>
Typed changes: <phrasings> -> <settings>; what cannot be set gets: "<fixed reply>"
Facts for answers: <what the screen shows; sound meanings; common questions and answers>
Next door: <topics to mention and stop>
```
