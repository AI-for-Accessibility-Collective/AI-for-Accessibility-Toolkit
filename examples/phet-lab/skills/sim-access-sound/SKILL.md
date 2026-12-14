---
name: sim-access-sound
description: How to design the non-speech sound of an accessible science simulation lab - which sounds earn a place, the kinds available (state beds or ambience, event sounds or earcons, motion textures, position beacons, a change tone, the undo rewind), how each maps to the simulation's readings, how they mix under speech, and how the sounds part of the session demonstrates them. Use when choosing, reviewing, or adding sounds, ambience, earcons, or sonification to such a lab.
---

# Sound

Read `sim-access-principles` first. Sound in these labs carries what is happening in the experiment, faster than words can. It never confirms that the lab heard you, and it never repeats something speech is already saying.

## Rules every sound follows

- **It carries information about the experiment.** A state, an event, a movement, or a change in a reading. If you cannot say what a sound tells the learner in one sentence, it does not belong.
- **No acknowledgment sounds.** No "heard you", "listening", "working", or "done" sounds. Silence is correct while nothing has changed.
- **The lab's words confirm changes, limits, and refusals.** The labs once had ticks for a setting going up or down, a tap at a limit, and a buzz for a refusal. Each repeated speech that always followed, the learner found them noisy, and they were removed. Keep the lab's own spoken confirmation fast instead.
- **Nothing only in sound.** Whatever a sound tells you, the learner can also get in words: a reading, a scene sentence, or the answer to a typed "what was that sound?" (see Teaching the sounds).
- **It comes from the simulation.** Sounds are driven by the simulation's real readings and events, sampled often enough to catch brief ones. The lab does not play a sequence that pretends something happened.

## The kinds of sound

| Kind | What it does | Plays | Buoyancy example |
|---|---|---|---|
| **State bed** (ambience) | Marks a state that lasts | Continuously while the state holds, silent otherwise | Surface ripples while the block floats. A muffled version while it is fully under. Silence on the dry bank. |
| **Event sound** (earcon or auditory icon) | Marks a moment of change | Once per event, with a short cooldown | Splash entering the water, drips leaving it, a knock on the pool's bottom, a dry thud on the bank |
| **Motion texture** | Follows how fast something moves | While moving, louder with speed | Bubbles while the block moves through the water |
| **Beacon** | Follows a position while it changes | Short pulses during movement only | A soft pluck whose pitch falls as the block goes deeper |
| **Change tone** | Follows one reading when it changes | One glide from the old pitch to the new | Hooke's law: the spring's length. Gravity: the pull. Ohm's law: the current. |
| **Undo rewind** | Marks a restore, not a move | Once per undo | A quick fluttering sweep, so jumping back is not heard as a new movement |

The undo rewind is the only command sound.

## Choosing sounds for a simulation

Use only the kinds that carry something in this simulation. Most simulations need two or three kinds, not all six.

- **A state bed only for a lasting state worth hearing,** one the learner would otherwise have to ask about. Buoyancy's water ripples say "floating" without a word. Many simulations have no such state. Ohm's law's circuit is always closed, so a hum would mark nothing. Constant ambience that marks nothing is noise.
- **Does something move over time?** Event sounds, a motion texture, and a beacon can follow it, as in buoyancy. A pendulum, a projectile, or a sinking block all move.
- **Nothing moves, values just change?** The change tone and the undo rewind are the base. Add an event sound only for a moment the tone does not already mark.
- **For events, prefer the sound of the real thing** (a splash, a thud) over an abstract beep. Learners recognize it without being taught.
- **For quantities, use pitch.** Higher means more. Use a musical scale (each step up multiplies the frequency), not a linear one.
- **One followed reading.** The change tone follows the reading the learner most needs. A simulation with many readings still picks one. Sonifying a whole field or map is an open question.

Ideas to try for the built labs that have only the tone. Generate each, listen to it in the mix, and keep it only if it tells the learner something the tone and the words do not:

- **Hooke's law:** a short spring creak as the spring passes its equilibrium position, so the change from stretched to compressed is heard.
- **Gravity:** a soft bump when the spheres reach their closest distance, or when one pushes the other apart to make room.
- **Ohm's law:** probably nothing more. The current is the one reading, and the change tone follows it.

Sketches for simulations not yet built, to check against the real thing:

- **Pendulum:** a soft tick each time the bob passes the bottom (the period, by ear), and a beacon whose pitch follows the bob's height. Silence when it stops. No state bed.
- **Projectile motion:** a whoosh while in flight, its pitch following height, and a landing thud. Silence once it lands.

## Mapping a reading to sound

- **Cover the whole range.** Find the smallest and largest value with every switch in both positions. Gravity's tone stopped at 1,068 newtons, the strongest pull without constant size. With constant size on the pull reaches 3,949 newtons, and the tone fell silent above the old ceiling.
- **Use a curve when most changes are small.** A stiff spring moves by centimeters in a range of meters. A square root or log curve lets small changes still glide.
- **Ignore jitter.** A tiny threshold stops numerical noise from making sound. Buoyancy's beacon needs 3 millimeters of travel, or 10 when reversing.
- **Limit the rate.** Buoyancy's beacon pulses at most every 0.45 seconds. Event sounds have cooldowns of about a second.
- **Silence at rest.** A still block makes no beacon pulse. A setting that did not change makes no tone.

## Mixing with speech

- **Speech stays on top.** Sounds sit below the voice. Buoyancy measured each sound's loudness against the lab's voice and adjusted until none was much louder than speech.
- **Dip, don't stop.** While the lab speaks, sounds drop to about 65 percent, and come back smoothly afterward.
- **Every sound has a switch** in Settings and follows one sound volume control. Ending the lab stops them all.
- **Switches can be typed too:** "turn off the bubbles", "sounds off", "turn the sound down". The lab confirms in words ("Bubbles off.") and Settings shows the change. Not built yet.
- **Balance layers against each other.** Buoyancy's ripples play whenever a block floats, so they were turned down. The muffled underwater bed was too quiet to hear and was turned up.

## Teaching the sounds

The sounds part of the session introduces the sounds by really making them.

- **Say the state and the next move. Let the sounds play. Say the new state.** "The block is floating in the water. I'll push it under." (splash, bubbles, beacon) "It's fully under. I'll let go." (bubbles, drips) "It's floating at the surface again."
- **Never explain each sound after it plays.** The learner found a sound-by-sound commentary far too wordy. For an abstract sound such as the change tone, say once, in a few words, what it follows: "The change tone follows the pull between the spheres."
- **Say a move before the lab makes it, even the setup.** Buoyancy's lab starts with the block on the bank, and the sounds part dropped it into the water before saying anything, so the splash and drips played with no words. Now it says "I'll put the block in the water." first. Gravity's part moved the spheres apart, with a falling tone, before its first word. It now opens with what the tone follows and "I'll move them far apart."
- **Putting the experiment back is silent.** When the part ends and the simulation jumps back to the learner's setup, no event sound plays: buoyancy's block used to splash and thud its way back to the bank, sounds that no movement made.
- **Move the real simulation,** and cover the sounds the learner will meet often. Buoyancy first described the bank's silence without moving the block there, and the learner heard the ripples carry on.
- **Each step adds a sound, or it goes.** Buoyancy's second section (brick to the bottom, lifted out, dropped on the bank) mostly replayed the first section's splash, bubbles, and drips. It was cut to one more step, the sink to the bottom, for the knock. The bank's thud is left to the bank key, whose words name it.
- **Demonstrate where the sound moves widely.** Hooke's law's tone barely moved on a stiff spring, so the sounds part switches to one soft spring first, then puts the learner's experiment back.
- **Name only the sounds that are on.**
- **Give each sound a one-sentence meaning.** Gravity: "The change tone rising: the pull between the masses getting stronger." The meanings are part of the facts typed answers draw on, so "what was that sound?" or "what do the bubbles mean?" gets the same meaning every time. Only sounds switched on are named.

## Making the sound files

Recorded sounds should sound like the real thing. Check each new one for clicks, a late loud tail, and how it sits next to the others. Tones and the rewind can be made in the browser. How the files are generated and recorded is in the build skill.

## Verifying

Automated checks can prove when a sound is scheduled and how loud it is. They cannot prove how it is heard. Listen to each sound in the mix, and have a learner try it. Say which of these was done.

## Brief section

```markdown
## Sounds
Moves over time: <yes or no>
<sound>: <kind>, follows or marks <reading or event>, silent when <...>, meaning: "<one sentence>"
Change tone follows: <reading>, range <min to max across every switch>, curve <linear, square root, log>
Sounds part: <state> -> "<next move>" -> (sounds) -> <new state> ...
Not used, and why: <...>
```
