// sim-access knowledge module. See ./README.md for scope, provenance, and limits.
// Design conventions for making an interactive science simulation usable
// without sight, distilled from four keyboard-first labs built on PhET
// simulations (buoyancy, Hooke's law, gravity, Ohm's law).
//
// Words used throughout: the "simulation" is the engine that computes the
// physics. The "lab" is the nonvisual interface around it, and the only thing
// the learner hears. Pure data and two pure helpers. No dependencies.

// =============================================================================
// Principles
// =============================================================================

export const principles = [
  { id: "simulationComputes", title: "The simulation computes, the lab describes",
    rule: "Every value comes from the simulation. The lab does not calculate a reading, fill a gap with a formula, or run its own clock. A value the simulation does not expose is left out." },
  { id: "fixedWords", title: "Fixed words for facts",
    rule: "Descriptions, confirmations, and outcomes are built from the simulation's readings by fixed code, so the same state gets the same words. A model only interprets a typed message and words a short answer from facts the lab gives it." },
  { id: "keyboardFirst", title: "Keyboard first",
    rule: "The learner works in one focused key area. One key per command, two at most. Single letters work only inside that area, because screen readers use them for navigation elsewhere on the page." },
  { id: "labSpeaks", title: "The lab speaks for itself",
    rule: "Everything the lab says is spoken in its own voice and shown as text. What the learner hears states readings directly and does not name the engine: \"The buoyant force is 20 newtons.\"" },
  { id: "narrowTheMoment", title: "Narrow what the learner can do to what the moment needs",
    rule: "Each part of the session accepts only the keys that make sense in it. A key that does not apply gets a short reason in words, such as \"That key works in experiments.\", and does nothing else." },
  { id: "learnerPredicts", title: "Predictions come from the learner, answers from the simulation",
    rule: "The lab does not predict for the learner and does not state a result before the simulation shows it." },
  { id: "learnerSetsPace", title: "The learner sets the pace",
    rule: "Nothing starts or resumes by itself. Every command stops what is playing. There are no check-ins and no routine questions." },
  { id: "short", title: "Short",
    rule: "One sentence by default, two at most, for confirmations and for answers to questions." },
  { id: "stayInScope", title: "Stay in scope",
    rule: "What the simulation shows gets a full answer. A nearby topic gets one or two sentences, a note that the lab cannot show it, and a stop." },
  { id: "soundCarriesInformation", title: "Every sound carries information",
    rule: "A sound marks a state, an event, a movement, or a change in a reading. There are no \"heard you\" or \"working\" sounds. Silence is correct when nothing has changed." },
  { id: "textParity", title: "Sound never carries something text lacks",
    rule: "Anything a sound tells the learner is also available in words." },
  { id: "startSimple", title: "Start simple",
    rule: "The experiment starts in the simplest state the simulation allows: the fewest things acting, and round numbers from its own ranges." },
];

// =============================================================================
// Interface model: settings, readings, actions
// =============================================================================
// Sort every control and every number the simulation shows into one of three
// rows. Decoration (a grid, an arrow whose length repeats a number) is left out.

export const interfaceModel = {
  rows: {
    settings: {
      meaning: "Values the learner changes directly. The independent variables.",
      test: "Can the learner set it directly to a value?",
      kinds: ["number", "switch", "choice"],
      spoken: "Label and value: \"Density: 2 kilograms per liter.\" At a limit the value is followed by \"Maximum value.\" or \"Minimum value.\"",
      rules: [
        "Follow the simulation's own design first. Settings are the controls the simulation itself offers for the experiment, under its names and in its order. A value it shows and does not let the learner set is a reading, even when the lab could set it another way. Write down any departure with its reason.",
        "Range and step come from the simulation. Do not offer a value it would refuse or quietly change.",
        "A refusal is one plain sentence that says what is allowed.",
        "When the simulation moves a value the learner did not move, the outcome says so: \"The spheres moved apart to make room.\"",
      ],
      examples: ["block material, density, volume, liquid (buoyancy)", "voltage, resistance (Ohm's law)"],
    },
    readings: {
      meaning: "Values the simulation computes and the learner cannot set. The dependent variables.",
      test: "Does the simulation compute it from other things?",
      spoken: "Name with its source, then the value at the simulation's display precision: \"Mass 2's pull on mass 1: 16.7 newtons.\"",
      rules: [
        "Leave out a reading that repeats a setting or another reading.",
        "Leave out a reading the learner's moves cannot change.",
        "Put the readings the experiments turn on first, and side quantities after them.",
        "Skip a reading that does not apply right now.",
        "A learner can monitor a reading. The lab then says it once each time it changes and has settled. Two or three monitors at once is plenty.",
      ],
      examples: ["submerged percent, weight, buoyant force (buoyancy)", "current (Ohm's law)"],
    },
    actions: {
      meaning: "Moves on the experiment that have no value of their own.",
      test: "Is it something the learner does, with no value?",
      spoken: "A short verb phrase said alone: \"Let go.\" No category word in front.",
      rules: [
        "An action acts on the experiment and does not move focus.",
        "When it cannot apply, the lab says why: \"The block is not held.\"",
        "Reset and undo end the row. Undo says \"Last change undone.\"",
        "Keep actions few. A position with a meaningful value is a setting.",
      ],
      examples: ["hold underwater, let go, reset, undo (buoyancy)", "reset, undo (labs where nothing moves)"],
    },
  },
  keyPattern: {
    summary: "One pattern for all three rows. Left and Right choose an item, Up and Down act on it, Enter does its one verb. A modifier picks the row.",
    modifiers: { settings: "none", readings: "Shift", actions: "Control" },
    navigation: "A small fixed set of letters moves through the session: next, previous, skip, repeat, describe, help. A new simulation adds items to the rows, not new keys.",
    addingAKey: [
      "If it is already in a row, it needs no key.",
      "If it is rare, it can be typed instead.",
      "It earns a key only if it is used many times in a session.",
      "Use the first letter of the word the lab says, with the same meaning in every part.",
    ],
  },
  typedRequests: "Plain typed words map onto the same rows: \"make the density 2 kilograms per liter\" is a setting, \"what's the buoyant force?\" is a reading, \"let go\" is an action. A fixed phrase table is tried first, so the same words do the same thing each time. A typed change meets the same limits, prediction moment, and undo as its key.",
  startingState: "The simplest state the simulation allows. Reset returns to it, and the reset phrase says the state: \"Reset: both masses 2 billion kilograms, 4 kilometers apart.\"",
};

// =============================================================================
// Scene description
// =============================================================================
// The spoken answer to "what is in front of me?" before anything changes.

export const sceneDescription = {
  order: [
    { step: "layout", rule: "What is there and where, in one sentence that stands alone. Fixed things first, then the objects the learner works with." },
    { step: "state", rule: "What the objects are doing now. One sentence per object or relation, in overview words." },
    { step: "sound", rule: "One sentence about a sound, only if that sound is playing." },
    { step: "canChange", rule: "A statement of what the learner can change. It names no keys and is not a request." },
  ],
  length: "Three to five short sentences, about 15 seconds of speech. One fact per sentence, most important first, so the scene still makes sense cut to its first one or two sentences.",
  overviewWords: "Before experiments the scene uses no digits, units, or percent. It uses words from bands of the real reading (low, moderate, high, about half), so the overview is still a fact. Once the learner reaches experiments, the same scaffold uses exact numbers.",
  versions: {
    recap: "One sentence of state for a returning learner.",
    exact: "The scene with numbers in place of overview words, once experiments have begun.",
    detail: "Sizes, ranges, positions, and other setups. Not spoken on its own. Typed answers draw on it.",
    appearance: "A short sheet of what the simulation draws (shapes, colors, labels, layout) for questions such as \"what color is the water?\"",
  },
  leaveOut: [
    "Anything the simulation does not show. Do not guess a position or a size.",
    "Decoration. A visual flourish becomes a reading, or nothing.",
    "Relations between quantities. Those are for the learner to find.",
    "Questions and requests.",
    "Setups the learner has not met. A new setup gets its own scene the first time it is chosen.",
  ],
  spatial: [
    "Anchor to the learner: \"In front of you is a pool.\" Then left and right as the learner would face it.",
    "Anchor to fixed landmarks: the wall, the bank, the middle.",
    "Say position relative to something. Coordinates belong in the detail version.",
  ],
  example: "Two spheres sit on a straight line, mass 1 on the left and mass 2 on the right, each held still by a robot. Mass 2 has the same mass as mass 1, and they are a moderate distance apart. Each pulls the other toward it. You can change either mass and the distance between them.",
};

// =============================================================================
// Language: names, numbers, and phrases
// =============================================================================

export const language = {
  sourceAndRecipient: {
    rule: "A force has a source and a recipient. Say both, in speech and in labels. The same holds for other quantities: say what produces it and where it is.",
    yes: ["the water's upward buoyant force on the block", "mass 2's gravitational pull on mass 1", "the current through the resistor"],
    no: ["the block's buoyancy", "mass 1's gravity", "the force on mass 1"],
  },
  termLadders: {
    rule: "Each quantity and unit has a full name and a short one. The lab starts with full names, and the learner chooses when to switch. Every surface then uses the current names: speech, labels, monitors, and model answers.",
    teach: "Teach the full name, then add the short one: \"its weight, or F g\".",
    oneSoundOneMeaning: "A short name stands for one thing. Do not use the same letter for a quantity and its unit.",
    examples: [
      { full: "the water's upward buoyant force on the block", saidShort: "F B", shownShort: "F B" },
      { full: "newtons", saidShort: "en", shownShort: "N" },
      { full: "kilograms per liter", saidShort: "k g over el", shownShort: "kg/L" },
    ],
  },
  verbs: [
    "\"Has a mass of\" for mass, not \"weighs\". Weight is a force.",
    "\"Takes up 5 liters\", not \"has 5 liters\", which sounds like it holds liquid.",
    "Say a state precisely, or leave it out.",
  ],
  numbers: [
    "Exact, at the simulation's own display precision. If it shows one decimal, say one. In experiments, no \"about\" or \"roughly\".",
    "Drop trailing zeros: \"2 kilograms\". The unit is singular for exactly 1.",
    "Signed values in words: \"45 newtons, pushing\", not \"minus 45\".",
    "Check each comparison sentence where the values are equal, which is often the starting state.",
  ],
  speechEngine: {
    rule: "Speech engines rewrite text before speaking it. Listen to one phrase of each shape. When a shape misreads, fix the shape everywhere.",
    hazards: [
      "A number after a colon can be read as a ratio or a time. Speak \"Mass 1, 2 billion kilograms\".",
      "Two numbers side by side can merge. Say \"both masses 2 billion kilograms\".",
      "Unit symbols come out wrong. Speak short units as letter names the voice cannot expand (\"5 el\", \"19.6 en\") and show the symbol on the page.",
    ],
  },
  helpText: "On-screen help names interface elements and what they do, in short plain sentences. The lab is not a persona, so no \"I'll listen to you\".",
};

// =============================================================================
// Sound
// =============================================================================

export const sound = {
  rules: [
    "A sound carries information about the experiment. If one sentence cannot say what it tells the learner, it does not belong.",
    "No acknowledgment sounds: no \"heard you\", \"listening\", \"working\", or \"done\".",
    "The lab's words confirm changes, limits, and refusals. A sound that repeats speech that follows it is noise.",
    "Sound never carries information that is unavailable in text.",
    "Sounds are driven by the simulation's real readings and events.",
  ],
  kinds: [
    { kind: "stateBed", does: "Marks a state that lasts.", plays: "While the state holds, silent otherwise.", example: "Surface ripples while a block floats." },
    { kind: "eventSound", does: "Marks a moment of change.", plays: "Once per event, with a short cooldown.", example: "A splash entering the water." },
    { kind: "motionTexture", does: "Follows how fast something moves.", plays: "While moving, louder with speed.", example: "Bubbles while a block moves through water." },
    { kind: "beacon", does: "Follows a position while it changes.", plays: "Short pulses during movement only.", example: "A pluck whose pitch falls as the block goes deeper." },
    { kind: "changeTone", does: "Follows one reading when it changes.", plays: "One glide from the old pitch to the new.", example: "The current in a circuit." },
    { kind: "undoRewind", does: "Marks a restore, so jumping back is not heard as a new movement.", plays: "Once per undo.", example: "A quick sweep. It is the only command sound." },
  ],
  choosing: [
    "Most simulations need two or three kinds.",
    "If something moves over time, event sounds, a motion texture, and a beacon can follow it.",
    "If values only change, the change tone and the undo rewind are the base.",
    "A state bed is for a lasting state the learner would otherwise have to ask about.",
    "For events, prefer the sound of the real thing over an abstract beep.",
    "For quantities, use pitch on a musical scale. Higher means more. Pick one reading to follow.",
  ],
  mapping: [
    "Cover the whole range of the reading, with every switch in both positions.",
    "Use a square root or log curve when most changes are small.",
    "Ignore jitter with a small threshold, and limit how often a sound can repeat.",
    "Silence at rest.",
  ],
  mixing: [
    "Speech stays on top. No sound is much louder than the voice.",
    "While the lab speaks, sounds dip (to about 65 percent in our labs) and come back smoothly. They do not stop.",
    "Each sound has a switch, and all follow one volume control.",
  ],
  teaching: [
    "Introduce the sounds by making them in the real simulation. Say the state and the next move, let the sounds play, then say the new state.",
    "Say a move before the lab makes it. Do not explain each sound after it plays.",
    "Give each sound a one-sentence meaning that typed answers can use.",
  ],
  verifying: "Automated checks can show when a sound is scheduled and how loud it is. They cannot show how it is heard. Listen to each sound in the mix, have a learner try it, and say which was done.",
};

// =============================================================================
// Learning arc
// =============================================================================

export const learningArc = {
  parts: [
    { id: "orientation", topics: ["scene", "sounds", "terms"], accepts: "Navigation only." },
    { id: "experiments", accepts: "Navigation, plus the settings, readings, and actions." },
  ],
  orientation: [
    "The lab offers each topic once, in order. The learner chooses whether and when to enter it.",
    "Each topic is a few short sections of at most about 100 words.",
    "A section ends on its last fact and then says how to go on. It does not end with a question, and it does not end in silence.",
    "After a stop or a question, going on resumes from the sentence that was cut off.",
  ],
  terms: [
    "Name each quantity with a meaning that says what it is, not how it depends on another.",
    "State no relations. The topic ends with \"How they connect is for you to find out in experiments.\"",
    "Introduce only the terms the learner needs to start. A later term gets one sentence when it first appears.",
  ],
  experiments: [
    "Open with the exact starting values, including the reading the experiments turn on, then name the three rows.",
    "An outcome is said from a fresh reading after the change. It is a reading, not the setting just set.",
  ],
  predictionMoments: {
    loop: ["predict", "observe", "explain"],
    when: "By default, the first change of each kind: a setting and a direction, not an exact value. A change whose answer cannot vary is not a moment.",
    question: "Three options, each with a key, and a way to skip: \"Will the pull between them get stronger, weaker, or stay the same?\"",
    whileWaiting: "Only the answer keys change anything. Keys that only read still work, since looking before predicting is fine.",
    afterAMiss: "The outcome is compared with the prediction, and the lab asks once what made the difference. The learner may type an idea or ignore the question.",
    control: "The learner can choose key moments only, every change, or none.",
  },
  conceptsKeptBack: "Each lab keeps a short list of the relations it can show, in fixed text. They explain what the learner has already observed. Asked about one first, the lab says it is for the learner to find out, and gives the fixed text only if asked again.",
};

// =============================================================================
// Learner profiles
// =============================================================================
// A profile changes how the lab presents itself, not the facts.

export const learnerProfiles = {
  vision: {
    blind: { change: "The lab as described in this module.", testedWithLearners: null },
    lowVision: { change: "Shows the simulation beside the lab, enlarges text with high contrast, and stops narrating motion the learner can see.", testedWithLearners: false },
    sighted: { change: "Shows the simulation beside the lab and stops narrating motion the learner can see.", testedWithLearners: false },
  },
  fewerFactsAtATime: {
    change: "For limited working memory, with any vision. Long texts are said a few sentences at a time, in their written order. This is why every text is one fact per sentence, most important first.",
    testedWithLearners: false,
  },
};

// =============================================================================
// Rules for a model answering a typed question
// =============================================================================

export const answerRules = {
  fixedReplies: {
    missingFact: "The lab doesn't say.",
    offTopic: "That's outside this lab.",
    keptBack: "That's for you to find out in experiments. Ask again for the answer.",
  },
  rules: [
    "Answer in one sentence. Use two only when one cannot hold the answer.",
    "Use only facts from the facts below. Do not add a fact from general knowledge.",
    "Give readings exactly as written, with their units. Do not round, and do not say \"about\".",
    "Name what acts and what it acts on, in the words the facts use. Do not shorten a force to a bare noun.",
    "Use the names and units exactly as the facts spell them. Do not invent an abbreviation.",
    "State the fact directly. Do not name the software, and do not say \"I think\" or \"let me check\".",
    "Do not end with a question, an offer, or a suggestion to try something.",
    "Do not predict what a change will do. The learner finds that out by making it.",
    "For a nearby topic the lab cannot show, give one or two sentences, say the lab cannot show it, and stop.",
  ],
  factsPacket: [
    { key: "description", holds: "What the lab is, in a few sentences." },
    { key: "scene", holds: "The scene as the lab says it now." },
    { key: "detail", holds: "Sizes, ranges, positions, and other setups." },
    { key: "readings", holds: "The current settings and readings, as the lab says them. Leave out until the learner reaches experiments." },
    { key: "terms", holds: "Each quantity's name and meaning, in the learner's current names." },
    { key: "explanation", holds: "The lab's fixed explanation of the result the learner just observed, if any." },
    { key: "keptBack", holds: "Relations the learner has not yet observed. The model does not explain these." },
    { key: "sounds", holds: "A one-sentence meaning for each sound that is switched on." },
    { key: "appearance", holds: "What the simulation draws: shapes, colors, labels, layout." },
    { key: "faq", holds: "Common questions with their answers." },
    { key: "nextDoor", holds: "Nearby topics the lab cannot show." },
  ],
  host: [
    "Try a fixed phrase table before calling a model.",
    "An answer does not move the learner's place in the session.",
    "Mark each answer as grounded in the facts or not. Ungrounded questions show which facts to add.",
  ],
};

// =============================================================================
// Review checklist
// =============================================================================

export const checklist = [
  { id: "physics-source", area: "principles", check: "Every spoken value comes from the simulation. The lab computes none." },
  { id: "fixed-words", area: "principles", check: "The same state produces the same words each time." },
  { id: "nothing-autostarts", area: "principles", check: "Nothing starts, resumes, or takes focus by itself, and every command stops what is playing." },
  { id: "rows-sorted", area: "interface", check: "Every control and number is a setting, a reading, an action, or left out as decoration." },
  { id: "limits-spoken", area: "interface", check: "Each limit and refusal is one plain sentence that says what is allowed." },
  { id: "no-duplicate-readings", area: "interface", check: "No reading repeats a setting or another reading." },
  { id: "moved-by-itself", area: "interface", check: "When the simulation moves a value the learner did not move, the outcome says so." },
  { id: "keys-scoped", area: "interface", check: "Single-letter keys work only inside the focused key area, and each command is one or two keys." },
  { id: "keys-narrowed", area: "interface", check: "A key that does not apply in this part says why in a few words." },
  { id: "typed-parity", area: "interface", check: "A typed change meets the same limits, prediction moment, and undo as its key." },
  { id: "scene-order", area: "scene", check: "The scene's first sentence is the layout and stands alone, with one fact per sentence after it." },
  { id: "scene-overview", area: "scene", check: "The scene has no digits, units, or percent before experiments, and exact numbers after." },
  { id: "scene-ends", area: "scene", check: "The scene ends with what the learner can change, as a statement that names no keys." },
  { id: "scene-shown-only", area: "scene", check: "Every scene fact comes from a reading or from what the simulation draws." },
  { id: "source-recipient", area: "language", check: "Each force and quantity names its source and recipient, in speech and in labels." },
  { id: "precision", area: "language", check: "Numbers match the simulation's display precision, with signs said in words." },
  { id: "equal-case", area: "language", check: "Each sentence reads correctly at the starting state, including equal values." },
  { id: "heard", area: "language", check: "One phrase of each shape has been listened to in the lab's voice." },
  { id: "engine-unnamed", area: "language", check: "Nothing the learner hears names the engine." },
  { id: "sound-meaning", area: "sound", check: "Each sound has a one-sentence meaning, and that meaning is also available in words." },
  { id: "no-ack-sounds", area: "sound", check: "No sound only acknowledges input or repeats speech." },
  { id: "sound-range", area: "sound", check: "Each mapped sound covers the reading's whole range and is silent at rest." },
  { id: "speech-on-top", area: "sound", check: "Sounds sit below the voice and dip while the lab speaks." },
  { id: "terms-no-relations", area: "learningArc", check: "The terms topic names and defines quantities and states no relation between them." },
  { id: "no-trailing-question", area: "learningArc", check: "Sections, confirmations, and answers end without a question. Questions come only at prediction moments." },
  { id: "prediction-from-learner", area: "learningArc", check: "The lab asks for a prediction only at moments that matter, does not answer for the learner, and lets them turn the questions off." },
  { id: "answers-grounded", area: "answers", check: "A model answer uses only the facts packet, in one or two sentences." },
  { id: "answers-missing", area: "answers", check: "A missing fact gets the fixed reply, not a guess." },
];

// =============================================================================
// Helpers
// =============================================================================

function factLines(value) {
  if (Array.isArray(value)) return value.map((v) => `- ${v}`);
  if (value && typeof value === "object") return Object.entries(value).map(([k, v]) => `- ${k}: ${v}`);
  return [String(value)];
}

// Build a system prompt for the model that answers a learner's typed question.
// `facts` is an object keyed as in answerRules.factsPacket. Each value is a
// string, an array of strings, or a plain object of name to text. Keys that
// are missing or empty are skipped. Other keys are added after the known ones.
// `notation` is "full" (the default) or "short".
export function buildAnswerPrompt(facts = {}, { notation = "full" } = {}) {
  const packet = facts && typeof facts === "object" ? facts : {};
  const { missingFact, offTopic, keptBack } = answerRules.fixedReplies;
  const known = answerRules.factsPacket.map((f) => f.key);
  const keys = [...known, ...Object.keys(packet).filter((k) => !known.includes(k))];

  const sections = [];
  for (const key of keys) {
    const value = packet[key];
    if (value == null || value === "" || (Array.isArray(value) && value.length === 0)) continue;
    sections.push(`[${key}]`, ...factLines(value), "");
  }

  return [
    "You answer a typed question from a learner in a science lab. The learner cannot see the simulation and hears your answer in the lab's voice.",
    "",
    "Rules:",
    ...answerRules.rules.map((r) => `- ${r}`),
    notation === "short"
      ? "- Use the short names of quantities and units, spelled as the facts spell them."
      : "- Use the full names of quantities and units.",
    `- If the question is about this lab and the facts do not hold the answer, reply with exactly: ${missingFact}`,
    `- If the question is not about this lab or a nearby topic, reply with exactly: ${offTopic}`,
    `- If the question asks about a relation listed under [keptBack], reply with exactly: ${keptBack}`,
    "",
    "Facts:",
    ...(sections.length ? sections : ["(none given)"]),
  ].join("\n").trimEnd();
}

// Format the checklist as Markdown task lists grouped by area. Pass `area` to
// get one group.
export function formatChecklist(items = checklist, { area } = {}) {
  const chosen = area ? items.filter((i) => i.area === area) : items;
  const out = [];
  for (const a of [...new Set(chosen.map((i) => i.area))]) {
    out.push(`## ${a}`, ...chosen.filter((i) => i.area === a).map((i) => `- [ ] ${i.check}`), "");
  }
  return out.join("\n").trimEnd();
}
