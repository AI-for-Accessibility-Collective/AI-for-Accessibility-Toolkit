// phet-lab.js — A keyboard lab over a PhET simulation, built from the simulation's own described layer.
// Barrier: A PhET simulation draws its experiment on a canvas. A learner who cannot see it gets no
// spoken account of what changed after they change something, and has to hunt through the page for
// each value.
//
// Suggested in onboarding for: vision (a suggestion only, never a gate).
// The person's settings it reads: speechRate (through s.speech.say).
// What the person can adjust: nothing of their profile. Everything it changes is in the simulation.
//
// Options:
//   voice: 'lab' (the default) speaks with s.speech.say, for a learner whose screen reader speech
//          is off while they use the lab. 'screen-reader' sends the same words through s.announce.
//
// What it does:
//   • Adds one button at the start of the tab order, "Open the lab for this simulation". It opens
//     a panel with one key area. Nothing is spoken and focus does not move until the learner
//     presses that button.
//   • Sorts what PhET's described layer offers into three rows, in PhET's own order and with
//     PhET's own names: settings (the sliders, lists, radio groups and checkboxes of the Play Area,
//     then of the Control Area), readings (the text PhET gives that is not a control), and actions
//     (PhET's buttons, then Undo).
//   • Keys, only inside the key area: Left and Right choose a setting, Up and Down change it.
//     Shift with Left and Right choose a reading, Shift with Up or Down says it again. Control with
//     Left and Right choose an action, Control with Enter does it. N next, P previous, S skip to
//     experiments, D describe, R repeat, H help, Z undo. Escape stops speech (the speech block).
//   • After a change it says the new value, waits for PhET's text to stop changing, then says the
//     readings that changed. Every number comes from PhET's page. The adapter computes none.
//   • An action that makes PhET hand over a draggable object (a "Grab" button) leaves focus in
//     PhET's own control, so PhET's own keys move it. When PhET gives focus back, the lab takes it
//     and says what changed.
//   • A simulation with an entry in SIMULATIONS below gets reviewed names, units in words, steps,
//     a scene and terms. Any other PhET simulation with a described layer gets the generic lab.
//
// Decisions:
//   • It reads and operates the described layer only (.a11y-pdom-root): the controls PhET itself
//     exposes to assistive technology. It never reads PhET's JavaScript objects. A user script
//     cannot reach them, and the toolkit's rules rule out the workarounds.
//   • It sends PhET the same events a keyboard would (keydown on a slider, click on a button). An
//     input event with a new value moves a PhET slider by one step only, so exact values are
//     reached with PhET's coarse step and then its Shift fine step.
//   • The key area is one focusable region with role application, as PhET's own draggable objects
//     are. Its keys work only while it has focus. It adds no page-wide shortcut.
//   • PhET's collapsed accordion boxes keep their text current, so their values are readings
//     without opening the boxes.
//   • Orientation comes before experiments: the scene, then terms where an entry has them. The
//     learner moves with N, P and S. Nothing starts by itself.
//
// What it cannot do:
//   • Read a value PhET only draws. In Buoyancy: Basics that is the mass on the block, the force
//     values and the liquid level. They are drawn text with nothing that says which is which.
//   • Work on a simulation with no described layer (it returns false there).
//   • Answer typed questions, play sounds of its own, or ask for a prediction. The Stanford
//     access labs do; this adapter does not yet.
//   • Other languages. The fixed words are English, and units are put in words for English.

const clean = (text) => String(text == null ? '' : text).replace(/[‪-‮⁦-⁩]/g, '').replace(/\s+/g, ' ').trim();

// Units PhET writes as symbols, in words a speech engine reads correctly. Only after a number.
// A one-letter unit also needs a space before it, so a name such as "Block 2A" is left alone.
const UNIT_WORDS = [
  [/(\d)\s*kg\/L(?![A-Za-z])/g, '$1 kilograms per liter'], [/(\d)\s*kg\/m\^?3/g, '$1 kilograms per cubic meter'],
  [/(\d)\s*N\/m(?![A-Za-z])/g, '$1 newtons per meter'], [/(\d)\s*m\/s(?![A-Za-z])/g, '$1 meters per second'],
  [/(\d)\s*mol\/L(?![A-Za-z])/g, '$1 moles per liter'], [/(\d)\s*kg(?![A-Za-z])/g, '$1 kilograms'],
  [/(\d)\s*cm(?![A-Za-z])/g, '$1 centimeters'], [/(\d)\s*mA(?![A-Za-z])/g, '$1 milliamps'],
  [/(\d)\s+N(?![A-Za-z])/g, '$1 newtons'], [/(\d)\s+L(?![A-Za-z])/g, '$1 liters'], [/(\d)\s+J(?![A-Za-z])/g, '$1 joules'],
  [/(\d)\s+V(?![A-Za-z])/g, '$1 volts'], [/(\d)\s+A(?![A-Za-z])/g, '$1 amps'], [/(\d)\s*Ω/g, '$1 ohms'],
  [/(\d)\s+m(?![A-Za-z])/g, '$1 meters'], [/(\d)\s+s(?![A-Za-z])/g, '$1 seconds'], [/(\d)\s*%/g, '$1 percent'], [/^%\s*/, 'Percent '],
];
const speakable = (text) => UNIT_WORDS.reduce((t, [from, to]) => t.replace(from, to), clean(text));
const sentence = (text) => { const t = clean(text); return !t || /[.!?]$/.test(t) ? t : t + '.'; };

// Reviewed entries, one per simulation, keyed by the simulation's name in its address
// (/sims/html/<name>/). An entry names the items of one screen and gives them units, steps and
// fixed words. Write one with the sim-access skills; see the README beside this file.
//   screen: text PhET's screen heading must contain for the entry to apply.
//   settings: in PhET's Play Area order. find says which PhET control: its kind ('number', 'list',
//     'choice', 'switch'), then its PhET name, or nth (0 is the first of that kind) where PhET
//     gave it no name. unit is [one, many]. step replaces PhET's keyboard step. digits is how
//     many decimals PhET shows for it, when the value should be said that way ("0.50").
//   readings: group is the name of PhET's box, pattern picks the line, say words it.
//   actions: find by PhET's button name. label is what the lab says. held names what a Grab
//     button hands over ("Holding the block.").
const SIMULATIONS = {
  'buoyancy-basics': {
    screen: 'Explore',
    settings: [
      { find: { kind: 'list', nth: 0 }, label: 'Block material' },
      { find: { kind: 'number', name: 'Density' }, label: 'Density', unit: ['kilogram per liter', 'kilograms per liter'], step: 0.1, digits: 2 },
      { find: { kind: 'number', name: 'Volume' }, label: 'Volume', unit: ['liter', 'liters'], step: 0.1, digits: 2 },
      { find: { kind: 'list', nth: -1 }, label: 'Liquid' },
    ],
    readings: [
      { group: '% Submerged', pattern: /^Block A: ([\d.]+)\s*%$/, say: (m) => `Submerged: ${m[1]} percent.` },
      { group: 'Density Comparison', pattern: /^Block A: ([\d.]+) kg\/L$/, say: (m) => `Block density: ${m[1]} kilograms per liter.` },
      { group: 'Density Comparison', pattern: /^(?!Block )(.+): ([\d.]+) kg\/L$/, say: (m) => `${m[1]} density: ${m[2]} kilograms per liter.` },
    ],
    actions: [
      { find: { name: 'Grab Mass A' }, label: 'Grab the block', held: 'the block' },
      { find: { name: 'Reset All' }, label: 'Reset' },
    ],
    scene: 'A pool of liquid sits in the ground, with a bank on each side. One block is in the scene. You can change what the block is made of, its density, its volume, and the liquid in the pool. You can grab the block, move it, and let it go.',
    terms: 'Four settings. Material: what the block is made of. Density: how heavy each liter is, mass divided by volume, in kilograms per liter. Volume: the space the block takes up, in liters. And the liquid in the pool, which has its own density. Submerged is the share of the block under the surface of the liquid, in percent.',
  },
  'resistance-in-a-wire': {
    screen: 'Resistance in a Wire',
    settings: [
      { find: { kind: 'number', name: 'rho, Resistivity' }, label: 'Resistivity', unit: ['ohm centimeter', 'ohm centimeters'], digits: 2 },
      { find: { kind: 'number', name: 'L, Length' }, label: 'Length', unit: ['centimeter', 'centimeters'], digits: 2 },
      { find: { kind: 'number', name: 'A, Area' }, label: 'Area', unit: ['square centimeter', 'square centimeters'], digits: 2 },
    ],
    readings: [
      { group: 'The Wire', pattern: /Resistance is ([\d.]+) ohms/, say: (m) => `The wire's resistance is ${m[1]} ohms.` },
    ],
    actions: [
      { find: { name: 'Reset All' }, label: 'Reset' },
    ],
    scene: 'A piece of wire lies across the screen, with the equation for its resistance above it. You can change the resistivity, the length, and the area of the wire.',
    terms: 'Three settings. Resistivity: a property of the wire\'s material, in ohm centimeters. Length: how long the wire is, in centimeters. Area: the size of the wire\'s cross section, in square centimeters. The resistance of the wire, in ohms: how much the wire opposes the current. How they connect is for you to find out in experiments.',
  },
};

const HELP_ORIENTATION = 'N goes on. P goes back. S skips to experiments. D describes the simulation. R repeats. Escape stops speech.';
const HELP_EXPERIMENTS = 'Left and Right choose a setting. Up and Down change it. Shift with Left and Right choose a reading. Control with Left and Right choose an action, and Control with Enter does it. Z undoes the last change. D describes the simulation. R repeats. Escape stops speech.';

const PANEL_CSS = `
.phet-lab-body { font-size: max(16px, 1em); line-height: 1.5; }
.phet-lab-body p { margin: 0 0 0.6em; }
.phet-lab-keys { border: 2px solid currentColor; border-radius: 4px; padding: 10px 12px; min-height: 44px; }
.phet-lab-keys:focus { outline: 3px solid #1a5fb4; outline-offset: 2px; }
.phet-lab-keys dl { margin: 0; }
.phet-lab-keys dt { font-weight: 600; }
.phet-lab-keys dd { margin: 0 0 0.5em; }
.phet-lab-said { margin-top: 0.6em; }
`;

function createLab(s, toolkit, options) {
  const doc = document;
  const layer = () => doc.querySelector('.a11y-pdom-root');
  const simName = (location.pathname.match(/\/sims\/html\/([^/]+)\//) || location.pathname.match(/\/([a-z][a-z-]+?)(?:-\d[\d.]*)?(?:_[a-z_A-Z]+)?\.html$/) || [])[1] || '';
  const voice = options.voice === 'screen-reader' ? 'screen-reader' : 'lab';

  // ── What PhET's described layer says ────────────────────────────────────────
  const shown = (el) => !el.closest('[hidden]');
  // PhET's list buttons name themselves by their label and their own text (the current value).
  // The name is the label alone.
  const byIds = (ids, self) => clean(String(ids || '').split(/\s+/).map((id) => (id && id !== self && doc.getElementById(id) ? doc.getElementById(id).textContent : '')).join(' '));
  const nameOf = (el) => clean(el.getAttribute('aria-label')) || byIds(el.getAttribute('aria-labelledby'), el.id)
    || (el.id && clean(layer()?.querySelector(`label[for="${CSS.escape(el.id)}"]`)?.textContent)) || '';

  function readLayer() {
    const root = layer();
    const out = { title: '', overview: [], settings: [], readings: [], actions: [] };
    if (!root) return out;
    // A simulation with several screens has one article for each, and for its home screen. All but
    // the one in front are hidden.
    const article = [...root.querySelectorAll('article')].find(shown) || root.querySelector('article') || root;
    out.title = clean(article.querySelector('h1')?.textContent);
    const sections = [...article.querySelectorAll('section')].filter(shown);
    const areas = sections.length ? sections : [article];
    // Text that names or explains a control is that control's, not a reading.
    const labelIds = new Set([...root.querySelectorAll('[aria-labelledby], [aria-describedby]')].flatMap((el) => `${el.getAttribute('aria-labelledby') || ''} ${el.getAttribute('aria-describedby') || ''}`.split(/\s+/)));
    // The heading PhET put over a line of text, when it is not in a named box.
    const headingOver = (el, area) => {
      for (let box = el.parentElement; box && box !== area; box = box.parentElement) {
        const before = [...box.children].filter((c) => c.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING && !c.contains(el));
        const heading = before.reverse().find((c) => /^H[3-6]$/.test(c.tagName) && clean(c.textContent));
        if (heading) return clean(heading.textContent);
        const label = box.id && labelIds.size && root.querySelector(`h3[id="${CSS.escape(box.id.replace('-primary-', '-label-'))}"], h4[id="${CSS.escape(box.id.replace('-primary-', '-label-'))}"]`);
        if (label && clean(label.textContent)) return clean(label.textContent);
      }
      return '';
    };
    const isText = (el) => !labelIds.has(el.id) && !el.querySelector('input, button, label, select') && !el.closest('[role="listbox"], [role="radiogroup"], label, button');
    // The screen's own summary: the paragraphs before its areas.
    for (const p of article.querySelectorAll('p, li')) {
      if (!shown(p) || p.closest('section') || !isText(p)) continue;
      const text = clean(p.textContent);
      if (text) out.overview.push(text);
    }
    const count = {};
    const nth = (kind) => { count[kind] = (count[kind] || 0) + 1; return count[kind] - 1; };
    const radioGroups = new Map();
    for (const area of areas) {
      for (const el of area.querySelectorAll('input, button, p, li')) {
        if (el.matches('p, li')) {
          // Text that is not a control. A collapsed box hides its lines but keeps them current.
          const region = el.closest('[role="region"]');
          if (region ? !shown(region) : !shown(el)) continue;
          if (!isText(el)) continue;
          const text = clean(el.textContent);
          if (text) out.readings.push({ kind: 'reading', el, group: region ? nameOf(region) : headingOver(el, area), text });
          continue;
        }
        if (!shown(el) || el.disabled || el.getAttribute('aria-disabled') === 'true') continue;
        if (el.matches('input[type="range"]')) out.settings.push({ kind: 'number', el, name: nameOf(el), nth: nth('number') });
        else if (el.matches('input[type="checkbox"]')) out.settings.push({ kind: 'switch', el, name: nameOf(el), nth: nth('switch') });
        else if (el.matches('input[type="radio"]')) {
          const key = el.name || el.closest('[role="radiogroup"]')?.id || 'radio';
          let group = radioGroups.get(key);
          if (!group) {
            const box = el.closest('[role="radiogroup"]');
            group = { kind: 'choice', el, name: box ? nameOf(box) : '', nth: nth('choice'), options: [] };
            radioGroups.set(key, group);
            out.settings.push(group);
          }
          group.options.push({ el, label: nameOf(el) });
        } else if (el.matches('button[aria-haspopup="listbox"]')) {
          const labels = String(el.getAttribute('aria-labelledby') || '').split(/\s+/).filter((id) => id && id !== el.id);
          const list = [...root.querySelectorAll('[role="listbox"]')].find((l) => labels.includes(l.getAttribute('aria-labelledby')));
          out.settings.push({ kind: 'list', el, name: nameOf(el), nth: nth('list'), list });
        } else if (el.matches('button') && !el.hasAttribute('aria-expanded') && !el.hasAttribute('aria-haspopup')) {
          const name = nameOf(el) || clean(el.textContent);
          if (name) out.actions.push({ kind: 'action', el, name });
        }
      }
    }
    return out;
  }

  // ── The three rows: an entry's reviewed items, else everything PhET offers ──
  const entryFor = (raw) => { const e = SIMULATIONS[simName]; return e && (!e.screen || raw.title.includes(e.screen)) ? e : null; };
  const unnamed = { number: 'Slider', list: 'List', choice: 'Choice', switch: 'Switch' };

  function rows() {
    const raw = readLayer();
    const entry = entryFor(raw);
    const model = { title: raw.title, entry, overview: raw.overview, settings: [], readings: [], actions: [] };
    if (entry) {
      for (const spec of entry.settings || []) {
        const kind = raw.settings.filter((c) => c.kind === spec.find.kind);
        const item = spec.find.name != null ? kind.find((c) => c.name === spec.find.name) : kind[spec.find.nth < 0 ? kind.length + spec.find.nth : spec.find.nth];
        if (item) model.settings.push({ ...item, label: spec.label || item.name, unit: spec.unit, step: spec.step, digits: spec.digits, id: `${spec.find.kind}:${spec.label}` });
      }
      for (const spec of entry.readings || []) {
        for (const r of raw.readings) {
          if (spec.group != null && r.group !== spec.group) continue;
          const m = r.text.match(spec.pattern);
          if (m) { model.readings.push({ ...r, say: sentence(spec.say(m)), id: `${spec.group}:${spec.pattern}:${model.readings.length}` }); break; }
        }
      }
      for (const spec of entry.actions || []) {
        const item = raw.actions.find((a) => a.name === spec.find.name);
        if (item) model.actions.push({ ...item, label: spec.label || item.name, held: spec.held, id: `action:${item.name}` });
      }
    } else {
      const seen = {};
      for (const c of raw.settings) {
        const base = c.name || `${unnamed[c.kind]} ${c.nth + 1}`;
        seen[base] = (seen[base] || 0) + 1;
        model.settings.push({ ...c, label: seen[base] > 1 ? `${base}, ${seen[base]}` : base, id: `${c.kind}:${base}:${seen[base]}` });
      }
      raw.readings.forEach((r, i) => model.readings.push({ ...r, say: sentence(speakable((r.group ? r.group + '. ' : '') + r.text)), id: `reading:${r.group}:${i}` }));
      for (const a of raw.actions) model.actions.push({ ...a, label: a.name, id: `action:${a.name}:${model.actions.length}` });
    }
    model.actions.push({ kind: 'undo', label: 'Undo', id: 'undo' });
    return model;
  }

  // ── Reading and changing one PhET control ───────────────────────────────────
  const key = (el, name, shift) => { for (const type of ['keydown', 'keyup']) el.dispatchEvent(new KeyboardEvent(type, { key: name, code: name, bubbles: true, cancelable: true, shiftKey: !!shift })); };
  const numberOf = (item) => Number(item.el.value);
  const optionsOf = (item) => item.kind === 'list' ? [...(item.list ? item.list.querySelectorAll('[role="option"]') : [])].map((el) => ({ el, label: clean(el.textContent) })) : item.options;
  const currentOf = (item) => item.kind === 'list' ? clean(item.el.textContent) : (item.options.find((o) => o.el.checked) || {}).label || '';
  function valueText(item) {
    if (item.kind === 'number') {
      const value = numberOf(item);
      if (item.unit && Number.isFinite(value)) return `${item.digits != null ? value.toFixed(item.digits) : item.el.value} ${value === 1 ? item.unit[0] : item.unit[1]}`;
      return speakable(item.el.getAttribute('aria-valuetext') || (Number.isFinite(value) ? String(Math.round(value * 100) / 100) : item.el.value));
    }
    if (item.kind === 'switch') return item.el.checked ? 'on' : 'off';
    return currentOf(item);
  }
  const settingLine = (item) => sentence(`${item.label}: ${valueText(item)}`);
  const valueOf = (item) => item.kind === 'number' ? numberOf(item) : item.kind === 'switch' ? item.el.checked : currentOf(item);

  // PhET's slider takes one keyboard step per key, and a hundredth-size step with Shift.
  function driveTo(item, target) {
    const el = item.el, low = Number(el.min), high = Number(el.max);
    const goal = Math.min(high, Math.max(low, target));
    const near = (v) => Math.abs(v - goal) < 1e-6;
    for (const fine of [false, true]) {
      let value = Number(el.value);
      const direction = Math.sign(goal - value);
      if (!direction || near(value)) break;
      for (let i = 0; i < 400; i++) {
        key(el, direction > 0 ? 'ArrowRight' : 'ArrowLeft', fine);
        const next = Number(el.value);
        if (next === value) break;
        value = next;
        if (near(value) || Math.sign(goal - value) !== direction) break;
      }
    }
    return Number(el.value);
  }
  function choose(item, option) {
    if (item.kind === 'list') { item.el.click(); option.el.click(); } else option.el.click();
  }
  function restore(item, before) {
    if (item.kind === 'number') driveTo(item, before);
    else if (item.kind === 'switch') { if (item.el.checked !== before) item.el.click(); }
    else { const option = optionsOf(item).find((o) => o.label === before); if (option) choose(item, option); }
  }

  // ── The panel and its key area ──────────────────────────────────────────────
  s.css('phet-lab', PANEL_CSS);
  const panel = s.panel({ kind: 'dialog', label: 'Simulation lab', corner: 'bottom-left', width: 380 });
  panel.body.classList.add('phet-lab-body');
  const intro = s.el('p', { text: 'The keys below work while the key area has focus. Press H there for help.' });
  const keys = s.el('div', { attrs: { class: 'phet-lab-keys', role: 'application', tabindex: '0', 'aria-label': 'Lab keys' } });
  const list = s.el('dl', {});
  const line = (term) => { const dt = s.el('dt', { text: term }); const dd = s.el('dd', { text: '' }); list.append(dt, dd); return dd; };
  const shownSetting = line('Setting'), shownReading = line('Reading'), shownAction = line('Action');
  keys.append(list);
  const said = s.el('p', { attrs: { class: 'phet-lab-said' }, text: '' });
  panel.body.append(intro, keys, said);

  const state = { part: 'orientation', topic: -1, setting: 0, reading: 0, action: 0, visited: {}, undo: [], last: '', turn: 0, holding: null, speech: null, opened: false };

  function say(text) {
    const words = clean(text);
    if (!words) return Promise.resolve();
    state.last = words;
    said.textContent = words;
    if (voice === 'screen-reader') { s.announce(words); return Promise.resolve(); }
    state.speech = s.speech.say(words);
    return state.speech && state.speech.done ? state.speech.done : Promise.resolve();
  }
  const pick = (items, index) => items.length ? items[Math.min(items.length - 1, Math.max(0, index))] : null;
  function show(model) {
    const setting = pick(model.settings, state.setting), reading = pick(model.readings, state.reading), action = pick(model.actions, state.action);
    shownSetting.textContent = setting ? settingLine(setting) : 'None.';
    shownReading.textContent = reading ? reading.say : 'None.';
    shownAction.textContent = action ? sentence(action.label) : 'None.';
  }

  const snapshot = () => rows().readings.map((r) => r.say);
  // Wait until PhET's text has stopped changing, then say the readings that differ.
  function outcome(before, spoken, lead) {
    const turn = state.turn;
    let last = snapshot().join('|'), still = 0, waited = 0;
    const stop = s.every(() => {
      waited += 150;
      const now = snapshot().join('|');
      if (now === last) still += 150; else { still = 0; last = now; }
      if (still < 750 && waited < 8000) return;
      stop();
      // Wait for the value to be said, but not for a voice that never reports its end.
      const patience = new Promise((resolve) => s.timer(resolve, 1500 + 60 * state.last.length));
      Promise.race([Promise.resolve(spoken), patience]).then(() => {
        if (turn !== state.turn || !s.alive()) return;
        const model = rows();
        show(model);
        // Readings under one heading: say the heading once.
        let group = null;
        const changed = model.readings.filter((r) => !before.includes(r.say)).slice(0, 3).map((r) => {
          const again = !model.entry && r.group && r.group === group;
          group = r.group;
          return again ? sentence(speakable(r.text)) : r.say;
        });
        const words = [lead, ...changed].filter(Boolean).join(' ');
        if (words) say(words);
      });
    }, 150);
  }
  const takeFocusBack = () => { const root = layer(); if (root && root.contains(doc.activeElement)) keys.focus(); };

  const topics = (model) => {
    const scene = model.entry && model.entry.scene ? model.entry.scene : model.overview.map(sentence).join(' ');
    const list = [];
    if (scene) list.push({ name: 'The scene', text: scene });
    if (model.entry && model.entry.terms) list.push({ name: 'Terms', text: model.entry.terms });
    return list;
  };
  const count = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
  const screensOf = (model) => model.actions.filter((a) => a.kind !== 'undo');
  const isHome = (model) => !model.settings.length && screensOf(model).length > 0 && screensOf(model).every((a) => a.label.endsWith('Screen'));
  const experimentsLine = (model) => {
    if (isHome(model)) return `This is the simulation's home screen. It has ${count(screensOf(model).length, 'screen')}. Control with Left and Right choose one. Control with Enter opens it.`;
    if (!model.settings.length && !model.readings.length && !screensOf(model).length) return 'Experiments. PhET describes no controls on this screen, so the lab has nothing to offer here.';
    return `Experiments. ${count(model.settings.length, 'setting')}, ${count(model.readings.length, 'reading')}, ${count(model.actions.length, 'action')}. Left and Right choose a setting. Press H for all the keys.`;
  };
  function startExperiments(model) {
    state.part = 'experiments';
    say(experimentsLine(model));
  }

  function moveRow(model, row, step) {
    const items = model[row + 's'];
    if (!items.length) return say(`No ${row}s here.`);
    const from = Math.min(items.length - 1, Math.max(0, state[row]));
    // The first key in a row says where the row is, without moving.
    const to = state.visited[row] ? Math.min(items.length - 1, Math.max(0, from + step)) : from;
    state.visited[row] = true;
    state[row] = to;
    const item = items[to];
    const edge = !step ? '' : to === 0 ? ` First ${row}.` : to === items.length - 1 ? ` Last ${row}.` : '';
    show(model);
    say((row === 'setting' ? settingLine(item) : row === 'reading' ? item.say : sentence(item.label)) + edge);
  }

  function change(model, direction) {
    const item = pick(model.settings, state.setting);
    if (!item) return say('No settings here.');
    const before = valueOf(item), readings = snapshot();
    let limit = '';
    if (item.kind === 'number') {
      if (item.step) driveTo(item, Math.round((numberOf(item) + direction * item.step) * 1e6) / 1e6);
      else key(item.el, direction > 0 ? 'ArrowRight' : 'ArrowLeft', false);
      if (numberOf(item) === before) limit = direction > 0 ? ' Maximum value.' : ' Minimum value.';
    } else if (item.kind === 'switch') {
      if (item.el.checked === direction > 0) limit = item.el.checked ? ' Already on.' : ' Already off.';
      else item.el.click();
    } else {
      const options = optionsOf(item), at = options.findIndex((o) => o.label === before), option = options[at + direction];
      if (!option) limit = direction > 0 ? ' Last option.' : ' First option.';
      else choose(item, option);
    }
    takeFocusBack();
    const after = rows();
    const at = after.settings.findIndex((c) => c.el === item.el);
    if (at >= 0) state.setting = at;
    const now = at >= 0 ? after.settings[at] : pick(after.settings, state.setting);
    show(after);
    if (limit) return say(settingLine(now || item) + limit);
    state.undo.push({ id: item.id, before });
    outcome(readings, say(settingLine(now || item)), '');
  }

  function undo(model) {
    const last = state.undo.pop();
    if (!last) return say('No change to undo.');
    const item = model.settings.find((c) => c.id === last.id);
    if (!item) return say('That setting is not here now.');
    const readings = snapshot();
    restore(item, last.before);
    takeFocusBack();
    const after = rows(), now = after.settings.find((c) => c.id === last.id) || item;
    show(after);
    outcome(readings, say(`Last change undone. ${settingLine(now)}`), '');
  }

  function act(model) {
    const item = pick(model.actions, state.action);
    if (!item) return say('No actions here.');
    if (item.kind === 'undo') return undo(model);
    const readings = snapshot();
    item.el.focus();
    item.el.click();
    const root = layer(), active = doc.activeElement;
    if (root && root.contains(active) && active !== item.el && active.getAttribute('role') === 'application') {
      // PhET handed over one of its own draggable objects. Its keys are PhET's.
      state.holding = { el: active, name: item.held || nameOf(active) || item.label, readings };
      return say(`Holding ${state.holding.name}. The arrow keys move it. Space lets go.`);
    }
    keys.focus();
    state.undo.length = 0;
    const title = model.title, said = say(sentence(item.label));
    // PhET needs a moment to put another screen in front. A new screen is announced as a
    // whole. Its readings are not changes to the old one's.
    s.timer(() => {
      if (!s.alive()) return;
      const after = rows();
      if (after.title === title) return outcome(readings, said, '');
      Object.assign(state, { setting: 0, reading: 0, action: 0, visited: {} });
      show(after);
      say(`${sentence(after.title)} ${experimentsLine(after)}`);
    }, 600);
  }

  // While PhET's draggable has focus: say what changed when the keys rest, and take focus back
  // when PhET returns it to its own button.
  s.listen(doc, 'keyup', () => {
    if (!state.holding) return;
    const before = state.holding.readings;
    state.turn++;
    state.holding.readings = snapshot();
    outcome(before, null, '');
  }, true);
  s.listen(doc, 'focusin', (e) => {
    if (!state.holding) return;
    if (e.target === state.holding.el) return;
    const held = state.holding;
    state.holding = null;
    state.turn++;
    // PhET puts focus on its Grab button, sometimes twice. Take it once PhET is done.
    s.timer(takeFocusBack, 60);
    s.timer(takeFocusBack, 300);
    outcome(held.readings, null, `Let go of ${held.name}.`);
  }, true);

  s.listen(keys, 'keydown', (e) => {
    if (e.altKey || e.metaKey) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    const arrow = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: 1, ArrowDown: -1 }[k];
    const letter = !e.ctrlKey && !e.shiftKey && 'npsdrhz'.includes(k) && k.length === 1;
    if (!arrow && !letter && k !== 'Enter') return;
    e.preventDefault();
    e.stopPropagation();
    state.turn++;
    const model = rows();
    const horizontal = k === 'ArrowLeft' || k === 'ArrowRight';
    if (k === 'r') return say(state.last || 'Nothing said yet.');
    if (k === 'h') return say(state.part === 'orientation' ? HELP_ORIENTATION : HELP_EXPERIMENTS);
    if (k === 'd') { const scene = topics(model)[0]; return say(scene ? scene.text : 'The simulation gives no description.'); }
    if (state.part === 'orientation') {
      const list = topics(model);
      if (k === 's') return startExperiments(model);
      if (k === 'n') {
        state.topic++;
        if (state.topic >= list.length) return startExperiments(model);
        return say(`${list[state.topic].name}. ${list[state.topic].text}`);
      }
      if (k === 'p') {
        state.topic = Math.max(0, state.topic - 1);
        return say(list.length ? `${list[state.topic].name}. ${list[state.topic].text}` : 'No topics here.');
      }
      return say('That key works in experiments. Press S to go there.');
    }
    if (k === 'n' || k === 's') return say('You are in experiments.');
    if (k === 'p') { state.part = 'orientation'; state.topic = Math.max(0, topics(model).length - 1); const t = topics(model)[state.topic]; return say(t ? `${t.name}. ${t.text}` : 'No topics here.'); }
    if (k === 'z') return undo(model);
    if (e.ctrlKey) {
      if (horizontal) return moveRow(model, 'action', arrow);
      if (k === 'Enter') return act(model);
      return say('Control with Left and Right choose an action. Control with Enter does it.');
    }
    if (e.shiftKey) {
      if (horizontal) return moveRow(model, 'reading', arrow);
      if (arrow) return moveRow(model, 'reading', 0);
      return say('Shift with Left and Right choose a reading.');
    }
    if (horizontal) return moveRow(model, 'setting', arrow);
    if (arrow) return change(model, arrow);
    return say('Up and Down change the setting.');
  });

  const entry = s.focus.entry({
    label: 'Open the lab for this simulation',
    onActivate: () => {
      const model = rows();
      panel.title && (panel.title.textContent = model.title ? `Lab: ${model.title}` : 'Simulation lab');
      show(model);
      panel.open(entry);
      keys.focus();
      if (!state.opened) {
        state.opened = true;
        try { const told = toolkit.observe('Opened the simulation lab.'); if (told && told.catch) told.catch(() => {}); } catch { /* not connected */ }
      }
      const list = topics(model);
      if (state.part === 'orientation') {
        state.topic = -1;
        say(`Lab for ${model.title || 'this simulation'}. ${list.length ? `Before experiments: ${list.map((t) => t.name.toLowerCase()).join(', then ')}. Press N to go on, or S to skip to experiments.` : 'Press S for experiments.'} Press H for help.`);
      } else say(experimentsLine(model));
    },
  });
  return { rows, state, panel, keys };
}

export default {
  async enable(options = {}, toolkit) {
    if (this.s && !this.s.ended) return;
    if (!toolkit) return false;
    const s = (this.s = toolkit.session());
    // PhET builds its described layer after the page loads. Wait for it, up to a minute.
    const ready = () => { const root = document.querySelector('.a11y-pdom-root'); return !!root && !!root.querySelector('h1') && !!root.querySelector('input, button'); };
    const found = ready() || await new Promise((resolve) => {
      let waited = 0;
      const stop = s.every(() => {
        waited += 500;
        if (ready() || waited >= 60000) { stop(); resolve(ready()); }
      }, 500);
      s.onEnd(() => resolve(false));
    });
    if (!found || s.ended) { this.disable(); return false; }
    this.lab = createLab(s, toolkit, options || {});
  },
  disable() {
    if (this.s) this.s.end();
    this.s = null;
    this.lab = null;
  },
};
