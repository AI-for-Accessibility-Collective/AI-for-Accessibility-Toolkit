// sim-access knowledge module: the module imports with no dependencies, and
// its exports have the shapes the README documents.
//
// Run: node tools/test/sim-access-insight-test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import * as simAccess from '../insights/sim-access/index.js';

const {
  principles, interfaceModel, sceneDescription, language, sound, learningArc,
  learnerProfiles, answerRules, checklist, buildAnswerPrompt, formatChecklist,
} = simAccess;

const isText = (v) => typeof v === 'string' && v.trim().length > 0;
const isTextList = (v) => Array.isArray(v) && v.length > 0 && v.every(isText);

// Every string anywhere in the data exports.
function strings(value, out = []) {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => strings(v, out));
  return out;
}

test('exports are the documented set', () => {
  assert.deepEqual(Object.keys(simAccess).sort(), [
    'answerRules', 'buildAnswerPrompt', 'checklist', 'formatChecklist', 'interfaceModel',
    'language', 'learnerProfiles', 'learningArc', 'principles', 'sceneDescription', 'sound',
  ]);
});

test('principles: unique ids, each with a title and a rule', () => {
  assert.ok(principles.length >= 8);
  for (const p of principles) assert.ok(isText(p.id) && isText(p.title) && isText(p.rule), p.id);
  assert.equal(new Set(principles.map((p) => p.id)).size, principles.length);
});

test('interfaceModel: three rows, each with a meaning, a test, how it is spoken, and rules', () => {
  assert.deepEqual(Object.keys(interfaceModel.rows), ['settings', 'readings', 'actions']);
  for (const [name, row] of Object.entries(interfaceModel.rows)) {
    assert.ok(isText(row.meaning) && isText(row.test) && isText(row.spoken), name);
    assert.ok(isTextList(row.rules) && isTextList(row.examples), name);
  }
  assert.deepEqual(Object.keys(interfaceModel.keyPattern.modifiers), ['settings', 'readings', 'actions']);
  assert.ok(isText(interfaceModel.typedRequests) && isText(interfaceModel.startingState));
});

test('sceneDescription: the sentence order is layout, state, sound, what can change', () => {
  assert.deepEqual(sceneDescription.order.map((s) => s.step), ['layout', 'state', 'sound', 'canChange']);
  assert.ok(sceneDescription.order.every((s) => isText(s.rule)));
  assert.ok(isTextList(sceneDescription.leaveOut) && isTextList(sceneDescription.spatial));
  assert.deepEqual(Object.keys(sceneDescription.versions), ['recap', 'exact', 'detail', 'appearance']);
  assert.ok(!/\d+(\.\d+)?\s*(percent|newtons|kilograms|kilometers)/.test(sceneDescription.example),
    'the example scene uses overview words, not numbers with units');
});

test('language: source and recipient, term ladders, numbers, speech hazards', () => {
  assert.ok(isText(language.sourceAndRecipient.rule));
  assert.ok(isTextList(language.sourceAndRecipient.yes) && isTextList(language.sourceAndRecipient.no));
  assert.ok(language.sourceAndRecipient.yes.every((s) => / on | through /.test(s)));
  for (const t of language.termLadders.examples) assert.ok(isText(t.full) && isText(t.saidShort) && isText(t.shownShort));
  assert.ok(isTextList(language.numbers) && isTextList(language.verbs) && isTextList(language.speechEngine.hazards));
});

test('sound: six kinds, and text parity is among the rules', () => {
  assert.deepEqual(sound.kinds.map((k) => k.kind),
    ['stateBed', 'eventSound', 'motionTexture', 'beacon', 'changeTone', 'undoRewind']);
  for (const k of sound.kinds) assert.ok(isText(k.does) && isText(k.plays) && isText(k.example), k.kind);
  assert.ok(sound.rules.includes('Sound never carries information that is unavailable in text.'));
  for (const key of ['rules', 'choosing', 'mapping', 'mixing', 'teaching']) assert.ok(isTextList(sound[key]), key);
});

test('learningArc: orientation with three topics, then experiments', () => {
  assert.deepEqual(learningArc.parts.map((p) => p.id), ['orientation', 'experiments']);
  assert.deepEqual(learningArc.parts[0].topics, ['scene', 'sounds', 'terms']);
  assert.deepEqual(learningArc.predictionMoments.loop, ['predict', 'observe', 'explain']);
  for (const key of ['orientation', 'terms', 'experiments']) assert.ok(isTextList(learningArc[key]), key);
});

test('learnerProfiles: the untested variants are marked untested', () => {
  // null: what testing the blind presentation has had is not yet written up.
  assert.equal(learnerProfiles.vision.blind.testedWithLearners, null);
  assert.equal(learnerProfiles.vision.lowVision.testedWithLearners, false);
  assert.equal(learnerProfiles.fewerFactsAtATime.testedWithLearners, false);
});

test('answerRules: rules, fixed replies, and a facts packet with unique keys', () => {
  assert.ok(isTextList(answerRules.rules) && isTextList(answerRules.host));
  assert.deepEqual(Object.keys(answerRules.fixedReplies), ['missingFact', 'offTopic', 'keptBack']);
  const keys = answerRules.factsPacket.map((f) => f.key);
  assert.equal(new Set(keys).size, keys.length);
  assert.ok(answerRules.factsPacket.every((f) => isText(f.key) && isText(f.holds)));
});

test('checklist: unique ids, known areas, one check each', () => {
  const areas = new Set(['principles', 'interface', 'scene', 'language', 'sound', 'learningArc', 'answers']);
  assert.equal(new Set(checklist.map((c) => c.id)).size, checklist.length);
  for (const c of checklist) assert.ok(areas.has(c.area) && isText(c.check), c.id);
  assert.deepEqual(new Set(checklist.map((c) => c.area)), areas);
});

test('buildAnswerPrompt: carries the rules, the fixed replies, and only the facts given', () => {
  const prompt = buildAnswerPrompt({
    scene: 'A simple circuit: a battery and a resistor, joined by wires in one loop.',
    readings: ['Voltage: 4.5 volts.', 'The current through the resistor: 9 milliamps.'],
    sounds: { 'change tone': 'It follows the current through the resistor.' },
    faq: [],
    custom: 'An extra section.',
  });
  for (const r of answerRules.rules) assert.ok(prompt.includes(r), r);
  for (const r of Object.values(answerRules.fixedReplies)) assert.ok(prompt.includes(r), r);
  assert.ok(prompt.includes('[scene]\nA simple circuit'));
  assert.ok(prompt.includes('- The current through the resistor: 9 milliamps.'));
  assert.ok(prompt.includes('- change tone: It follows the current through the resistor.'));
  assert.ok(prompt.includes('[custom]\nAn extra section.'));
  assert.ok(!prompt.includes('[faq]') && !prompt.includes('[detail]'), 'empty and missing keys are skipped');
  assert.ok(prompt.indexOf('[scene]') < prompt.indexOf('[readings]') && prompt.indexOf('[sounds]') < prompt.indexOf('[custom]'));
  assert.ok(prompt.includes('Use the full names'));
  assert.ok(buildAnswerPrompt({}, { notation: 'short' }).includes('Use the short names'));
  assert.ok(buildAnswerPrompt().endsWith('(none given)'));
  assert.ok(buildAnswerPrompt(null).endsWith('(none given)'));
  assert.equal(buildAnswerPrompt({ scene: 'x' }), buildAnswerPrompt({ scene: 'x' }), 'pure: same input, same prompt');
});

test('formatChecklist: one task line per item, grouped by area', () => {
  const all = formatChecklist();
  assert.equal(all.match(/^- \[ \] /gm).length, checklist.length);
  assert.equal(all.match(/^## /gm).length, new Set(checklist.map((c) => c.area)).size);
  const soundOnly = formatChecklist(checklist, { area: 'sound' });
  assert.ok(soundOnly.startsWith('## sound\n'));
  assert.equal(soundOnly.match(/^- \[ \] /gm).length, checklist.filter((c) => c.area === 'sound').length);
  assert.equal(formatChecklist([], {}), '');
});

test('wording: no em dashes, and nothing presents the engine as the speaker', () => {
  const data = { principles, interfaceModel, sceneDescription, language, sound, learningArc, learnerProfiles, answerRules, checklist };
  for (const s of [...strings(data), buildAnswerPrompt({ scene: 'x' })]) {
    assert.ok(!s.includes('—'), `em dash in: ${s}`);
    assert.ok(!/PhET (reads|says|reports|shows)/i.test(s), `engine as speaker in: ${s}`);
  }
});
