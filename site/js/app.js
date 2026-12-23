(function () {
'use strict';
const KEY = 'ecpc-2027';
const LEVELS = ['', 'Beginner', 'Easy', 'Medium', 'Hard', 'Expert'];
const RANGE = ['', '800 to 1000', '1100 to 1300', '1400 to 1600', '1700 to 1900', '2000 to 2300'];
const main = document.getElementById('main');
const topic = Object.fromEntries(TOPICS.map(t => [t.id, t]));
const EMPTY = () => ({done: {}, redo: {}, notes: {}, mocks: {}});
let state = load(), canSave = true;

function load() {
  try { return Object.assign(EMPTY(), JSON.parse(localStorage.getItem(KEY)) || {}); }
  catch (e) { return EMPTY(); }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); }
  catch (e) { if (canSave) toast('This browser is blocking storage, so progress will not be saved.'); canSave = false; }
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const prose = s => esc(s).replace(/([\w)])\^(\d+|[a-z]\b|\([^)]+\))/g, (m, x, y) => x + '<sup>' + y.replace(/^\((.*)\)$/, '$1') + '</sup>');
const balloon = (c, cls) => `<svg class="b ${cls || ''}" style="--c:${c}" viewBox="0 0 24 30" aria-hidden="true"><use href="#balloon"/></svg>`;
const ext = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;
const lv = n => `<span class="lv lv${n}">${LEVELS[n]}</span>`;
const isDone = x => !!state.done[x.id];
const share = (a, b) => b ? a / b : 0;
const items = n => n + (n === 1 ? ' solved item' : ' solved items');
const tally = list => ({d: list.filter(isDone).length, n: list.length});
const core = (t, l) => PROBLEMS.filter(p => p.core && (!t || p.topic === t) && (!l || p.level === l));
const day = s => new Date(s + 'T00:00:00');
const fmt = s => day(s).toLocaleDateString('en-GB', {day: 'numeric', month: 'short'});

/* One live region for every message, so screen readers hear each one. A message can carry one action, such as Undo. */
const live = document.createElement('div');
live.className = 'toast'; live.setAttribute('role', 'status'); live.hidden = true;
live.innerHTML = '<span></span><button class="mini" type="button" hidden></button>';
document.body.append(live);
const [liveText, liveBtn] = live.children;
let toastTimer, toastWait = 0;
const hideToast = () => { live.hidden = true; liveText.textContent = ''; liveBtn.hidden = true; };
const armToast = () => { clearTimeout(toastTimer); toastTimer = setTimeout(hideToast, toastWait); };
function toast(text, action) {
  liveText.textContent = text;
  liveBtn.hidden = !action;
  if (action) { liveBtn.textContent = action.label; liveBtn.onclick = () => { hideToast(); action.run(); }; }
  live.hidden = false; toastWait = action ? 10000 : 3500; armToast();
}
['mouseenter', 'focusin'].forEach(ev => live.addEventListener(ev, () => clearTimeout(toastTimer)));
['mouseleave', 'focusout'].forEach(ev => live.addEventListener(ev, () => { if (!live.hidden) armToast(); }));

/* Before a backup is loaded or progress is deleted, keep the old progress so it can come back. */
const UNDO = KEY + '-undo';
const hasProgress = s => ['done', 'redo', 'notes', 'mocks'].some(k => Object.keys(s[k] || {}).length);
function keepUndo(why) {
  if (!hasProgress(state)) return false;
  try { localStorage.setItem(UNDO, JSON.stringify({why, at: new Date().toISOString(), state})); return true; }
  catch (e) { return false; }
}
function readUndo() { try { return JSON.parse(localStorage.getItem(UNDO)); } catch (e) { return null; } }
function restoreUndo() {
  const u = readUndo(); if (!u) return;
  state = Object.assign(EMPTY(), u.state); save();
  try { localStorage.removeItem(UNDO); } catch (e) {}
  show(true); toast(`Your earlier progress is back: ${items(Object.keys(state.done).length)}.`);
}

/* Theme: follow the device, or a choice saved in this browser. */
const THEMES = ['auto', 'light', 'dark'], THEME_KEY = KEY + '-theme';
let theme = document.documentElement.dataset.theme || 'auto';
function applyTheme(t) {
  theme = t;
  if (t === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t;
  try { if (t === 'auto') localStorage.removeItem(THEME_KEY); else localStorage.setItem(THEME_KEY, t); } catch (e) {}
  const b = document.querySelector('[data-theme-toggle]');
  if (b) b.textContent = 'Theme: ' + t[0].toUpperCase() + t.slice(1);
  document.querySelectorAll('meta[name=theme-color]').forEach((m, i) =>
    m.content = t === 'auto' ? ['#ffffff', '#12152b'][i] : t === 'light' ? '#ffffff' : '#12152b');
}

/* A row with a balloon to tick. Used for problems, past problems, mocks and lessons. */
function tick(item, color) {
  return `<button class="tick" type="button" data-tick="${item.id}" aria-pressed="${isDone(item)}" aria-label="Done: ${esc(item.name)}" style="--c:${color}">${balloon(color)}</button>`;
}
function acts(item) {
  return `<div class="acts"><button class="mini" type="button" data-redo="${item.id}" aria-pressed="${!!state.redo[item.id]}" title="Solve this again later">Redo</button><button class="mini ${state.notes[item.id] ? 'has' : ''}" type="button" data-note="${item.id}" aria-expanded="false">Note</button></div>`;
}
function row(p, showTopic) {
  const t = topic[p.topic];
  return `<li class="row ${isDone(p) ? 'done' : ''} ${p.core ? '' : 'extra'}" data-id="${p.id}" data-sub="${esc(p.sub)}">${tick(p, t.color)}
    <div class="t">${ext(p.url, p.name)}<span>${esc((showTopic ? t.name + ', ' : '') + (showTopic && p.sub === 'Mixed practice' ? 'mixed practice' : p.sub))}, ${esc(p.source)}</span></div>
    ${lv(p.level)}<span class="rate num"${p.rating ? ' title="Codeforces rating"' : ''}>${p.rating || ''}</span>${acts(p)}</li>`;
}

function phaseNow() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return PHASES.find(p => day(p.end) >= today) || PHASES[PHASES.length - 1];
}
const phaseItems = p => p.level ? core(null, p.level) : PAST;
function perWeek(p) {
  const c = tally(phaseItems(p)), today = new Date(); today.setHours(0, 0, 0, 0);
  const from = Math.max(today, day(p.start)), weeks = Math.max(1, (day(p.end) - from + 864e5) / 6048e5);
  return Math.ceil((c.n - c.d) / weeks);
}
/* Lowest unfinished Core level first, one topic at a time so practice stays mixed. */
function nextUp(k) {
  const left = core().filter(p => !isDone(p));
  if (!left.length) return [];
  const low = Math.min(...left.map(p => p.level)), by = {};
  left.filter(p => p.level === low).forEach(p => (by[p.topic] = by[p.topic] || []).push(p));
  const order = TOPICS.map(t => t.id).filter(id => by[id])
    .sort((a, b) => tally(core(a, low)).d - tally(core(b, low)).d);
  const out = [];
  for (let i = 0; out.length < k && order.some(id => by[id][i]); i++)
    order.forEach(id => { if (by[id][i] && out.length < k) out.push(by[id][i]); });
  return out;
}

const pages = {
  '': function () {
    const now = phaseNow();
    return {title: 'Road to ECPC 2027', html: `
      <div class="lead"><h1>Raise all 17 balloons before the ECPC 2027 qualifiers</h1>
      <p>In ICPC contests, every solved problem earns a balloon. Here, each balloon is a topic, and it climbs as you solve that topic's Core problems.</p></div>
      <div class="sky"><span class="ceil">All Core problems solved</span><div class="welcome" data-welcome hidden><p><b>Every balloon starts on the ground.</b> Open a problem from the list below and solve it. Then press its balloon to mark it done, and that topic's balloon starts to rise.</p><button class="btn" type="button" data-to="next">Show me where to start</button></div><div class="rack">${TOPICS.map(t => `<a href="#/topics/${t.id}" data-rise="${t.id}" data-s="${t.short}" aria-label="${esc(t.name)}"><span class="s"></span>${balloon(t.color)}</a>`).join('')}</div></div>
      <div class="names" aria-hidden="true">${TOPICS.map(t => `<span>${t.short}<b data-names="${t.id}"></b></span>`).join('')}</div>
      <div class="two">
        <section><div class="head"><h2>Solve these next</h2><button class="mini" type="button" data-again>Refresh list</button></div><ul class="list" id="next">${nextList()}</ul></section>
        <section class="phase"><h2>Phase ${now.n}: ${esc(now.name)}</h2><p class="soft">${fmt(now.start)} to ${fmt(now.end)}</p><div id="phase"></div><p>Goal: ${esc(now.goal)}.</p><p style="margin-top:1rem"><a href="#/roadmap">See the whole roadmap</a></p></section>
      </div>
      <section><h2>Scoreboard</h2><p>Core problems solved, by topic and level. Select a cell to open those problems.</p>
        <div class="scroll"><table class="score"><thead><tr><th scope="col">Topic</th>${[1, 2, 3, 4].map(l => `<th scope="col">${LEVELS[l]}</th>`).join('')}<th scope="col">Total</th><th scope="col">2026 ECPC</th></tr></thead>
        <tbody>${TOPICS.map(t => `<tr><td><a href="#/topics/${t.id}">${balloon(t.color)}${esc(t.name)}</a></td>${[1, 2, 3, 4, 0].map(l => core(t.id, l).length ? `<td><a class="cell" data-cell="${t.id}/${l}" href="#/problems?topic=${t.id}&set=core${l ? '&level=' + l : ''}"></a></td>` : '<td></td>').join('')}<td class="num">${t.seen}</td></tr>`).join('')}</tbody></table></div>
        <p class="soft" style="margin-top:.75rem">The last column counts how many of 29 real problems (the 2026 final and qualifier day 1) used the topic. One problem can use several topics.</p></section>`, after: paint};
  },
  problems: function (_, q) {
    const f = {q: q.get('q') || '', topic: q.get('topic') || '', level: q.get('level') || '', set: q.get('set') || '', source: q.get('source') || '', status: q.get('status') || ''};
    const opt = (name, label, list) => `<label>${label}<select name="${name}">${list.map(([v, t]) => `<option value="${esc(v)}"${f[name] === String(v) ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
    const sources = [...new Set(PROBLEMS.map(p => p.source))].sort();
    return {title: 'Problems', html: `<h1>Problems</h1><p>${PROBLEMS.length} problems, sorted by topic and then by difficulty. Core problems are the main path. The rest are extra practice.</p>
      <form class="filters" id="filters"><label class="grow">Search<input name="q" type="search" value="${esc(f.q)}" placeholder="Name or subtopic"></label>
      ${opt('topic', 'Topic', [['', 'All topics'], ...TOPICS.map(t => [t.id, t.name])])}
      ${opt('level', 'Level', [['', 'All levels'], ...[1, 2, 3, 4, 5].map(l => [l, LEVELS[l]])])}
      ${opt('set', 'Set', [['', 'Core and extra'], ['core', 'Core only'], ['extra', 'Extra only']])}
      ${opt('source', 'Source', [['', 'All sources'], ...sources.map(s => [s, s])])}
      ${opt('status', 'Status', [['', 'Any status'], ['todo', 'To do'], ['done', 'Solved'], ['redo', 'Redo list'], ['notes', 'With notes']])}</form>
      <div class="count"><span id="count" aria-live="polite"></span><button class="btn alt" type="button" data-pick>Pick one for me</button><button class="mini" type="button" data-clear>Clear filters</button></div><div id="results"></div><div class="more" id="more"></div>`,
      after() { filter(); }};
  },
  topics: function (id) {
    if (!id) return {title: 'Topics', html: `<h1>Topics</h1><p>Each page has the key ideas, how to spot the topic, C++ templates you can copy, lessons, and the problems in order.</p>
      <ul class="topics">${TOPICS.map(t => { const c = tally(core(t.id)); return `<li>${balloon(t.color)}<div><h2><a href="#/topics/${t.id}">${esc(t.name)}</a></h2><p>${esc(t.blurb)}</p><div class="bar sm" style="--p:${share(c.d, c.n)};--fill:${t.color}"><i></i></div><p class="soft num">${c.d} of ${c.n} Core solved</p></div></li>`; }).join('')}</ul>`};
    const t = topic[id]; if (!t) return missing();
    const i = TOPICS.indexOf(t), all = PROBLEMS.filter(p => p.topic === id), prev = TOPICS[i - 1], next = TOPICS[i + 1];
    const subs = [...new Set(all.map(p => p.sub))];
    const code = c => esc(c).replace(/((?:^|\s)\/\/.*)$/gm, '<i>$1</i>');
    return {title: t.name, html: `<div class="thead">${balloon(t.color)}<div><h1>${esc(t.name)}</h1><p>${esc(t.blurb)}</p></div></div>
      <div class="bar" style="--p:0;--fill:${t.color}" data-tbar="${id}"><i></i></div><p class="soft num" data-ttext="${id}" style="margin-top:.4rem"></p>
      <div class="jump"><button class="btn" type="button" data-to="s-problems">Go to problems</button><button class="btn alt" type="button" data-to="s-code">Templates</button></div>
      <div class="topic"><div>
        <section><h2>How to spot it</h2><ul class="plain">${t.spot.map(x => `<li>${prose(x)}</li>`).join('')}</ul></section>
        <section><h2>What to learn, in order</h2><ul class="ideas">${t.ideas.map(([l, x]) => `<li>${lv(l)}<span>${prose(x)}</span></li>`).join('')}</ul></section>
        <section><h2>Common mistakes</h2><ul class="plain">${t.traps.map(x => `<li>${prose(x)}</li>`).join('')}</ul></section>
        <section id="s-code"><h2>Templates</h2><p>${id === 'adhoc' ? 'Start every C++ solution from this file.' : 'The C++ snippets assume the contest starter from <a href="#/topics/adhoc">Implementation &amp; ad hoc</a>.'} Type each one yourself a few times before you copy it.</p>
          ${t.code.map(([name, c], k) => `<div class="code"><header><h3>${esc(name)}</h3><button class="mini" type="button" data-copy="${id}/${k}">Copy code</button></header><pre tabindex="0"><code>${code(c)}</code></pre></div>`).join('')}</section></div>
        <aside><h3>Lessons</h3><ul class="links">${t.lessons.map(([a, u]) => `<li>${ext(u, a)}</li>`).join('')}</ul>${t.videos.length ? `<h3>Videos</h3><ul class="links">${t.videos.map(([a, u]) => `<li>${ext(u, a)}</li>`).join('')}</ul>` : ''}
          <h3>In the 2026 ECPC</h3><p>${t.seen} of the 29 problems on the <a href="#/contests">Contests page</a> used this topic.</p></aside></div>
      <section id="s-problems"><h2>Problems</h2><p>Solve the Core problems first. Move to the next level when they feel routine.</p>
        ${subs.length > 1 ? `<div class="chips" role="group" aria-label="Subtopic"><button class="chip" type="button" data-sub="" aria-pressed="true">All <span class="num">${all.length}</span></button>${subs.map(x => `<button class="chip" type="button" data-sub="${esc(x)}" aria-pressed="false">${esc(x)} <span class="num">${all.filter(p => p.sub === x).length}</span></button>`).join('')}</div>` : ''}
        ${[1, 2, 3, 4, 5].map(l => { const v = all.filter(p => p.level === l); return v.length ? `<div class="lvgroup"><div class="lvhead"><h3>${LEVELS[l]}</h3><span class="soft">Rated ${RANGE[l]}</span></div><ul class="list">${v.map(p => row(p)).join('')}</ul></div>` : ''; }).join('')}</section>
      <div class="pn"><span>${prev ? `Previous: <a href="#/topics/${prev.id}">${esc(prev.name)}</a>` : ''}</span><span>${next ? `Next: <a href="#/topics/${next.id}">${esc(next.name)}</a>` : ''}</span></div>`, after: paint};
  },
  roadmap: function () {
    const now = phaseNow();
    return {title: 'Roadmap', html: `<h1>Roadmap</h1><p>Finish one level across every topic before you start the next one. The 2027 dates are not announced yet, so this plan assumes qualifiers in late August, as in 2026.</p>
      <ol class="phases">${PHASES.map(p => { const c = tally(phaseItems(p)); return `<li class="${p === now ? 'now' : ''}"><div class="when"><b>Phase ${p.n}</b>${fmt(p.start)} to ${fmt(p.end)}${p === now ? '<span class="here">You are here</span>' : ''}</div><div><h2>${esc(p.name)}</h2><p style="margin-top:.4rem">Goal: ${esc(p.goal)}.</p><ul class="plain">${p.todo.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <div class="bar" style="--p:${share(c.d, c.n)}"><i></i></div><p class="soft num" style="margin-top:.4rem">${c.d} of ${c.n} solved. ${c.d === c.n ? 'Finished.' : 'About ' + perWeek(p) + ' a week to finish on time.'} <a href="${p.level ? `#/problems?set=core&level=${p.level}&status=todo` : '#/contests'}">Open the list</a></p></div></li>`; }).join('')}</ol>
      <section><h2>A normal week</h2><div class="scroll"><table class="week"><tbody>${WEEK.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</tbody></table></div></section>
      <section><h2>Rules that make practice count</h2><ul class="plain"><li>If you read the editorial, close it and write the code yourself. Then mark the problem Redo.</li><li>Clear the Redo list every two weeks.</li><li>Write one line in the note: what was the idea you missed?</li><li>If you solve everything without help, move up a level.</li></ul></section>`};
  },
  contests: function () {
    return {title: 'Contests', html: `<h1>Contests</h1><p>Real ECPC problems, and full contests to run as five-hour mocks with your team.</p>
      <section><h2>What it took in 2026</h2><p>Problems solved at each rank. More than 3,000 teams entered and about 150 reached the final.</p><div class="scroll"><table style="max-width:34rem"><thead><tr><th scope="col">Contest</th><th scope="col">Place</th><th scope="col">Solved</th></tr></thead><tbody>${RESULTS.map(r => `<tr>${r.map(x => `<td class="num">${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>
      ${['2026 Qualifier Day 1', '2026 Final'].map(c => `<section><h2>${c === '2026 Final' ? 'The 2026 final, problem by problem' : '2026 qualifier, day 1'}</h2><p>${c === '2026 Final' ? 'Each balloon has the color that problem had on the contest floor. ' : ''}Easiest first. Ratings and topics are from VoidHub.</p><ul class="list">${PAST.filter(p => p.contest === c).map(p => `<li class="row ${isDone(p) ? 'done' : ''}" data-id="${p.id}">${tick(p, p.balloon || '#1f9d55')}<div class="t">${ext(p.url, p.name)}<span>${esc(p.tags.join(', '))}</span></div><span></span><span class="rate num">${p.rating}</span>${acts(p)}</li>`).join('')}</ul></section>`).join('')}
      <section><h2>Full mocks</h2><p>One computer, three people, five hours. Afterwards, solve at least one more problem than you did in the contest.</p><div class="scroll"><table class="mock"><thead><tr><th scope="col">Done</th><th scope="col">Contest</th><th scope="col">When</th><th scope="col">Target</th><th scope="col">Solved</th><th scope="col">After</th></tr></thead><tbody>
        ${MOCKS.map(m => { const s = state.mocks[m.id] || {}; return `<tr data-id="${m.id}"><td>${tick(m, '#1f9d55')}</td><td>${ext(m.url, m.name)}${m.problems ? `<br><span class="soft">${m.problems} problems</span>` : ''}</td><td data-h="When">${esc(m.when)}</td><td data-h="Target">${esc(m.target)}</td>${['solved', 'after'].map(k => `<td data-h="${k === 'solved' ? 'Solved' : 'After'}"><input class="inp" type="number" min="0" max="20" data-mock="${m.id}" data-k="${k}" value="${esc(s[k] == null ? '' : s[k])}" aria-label="${k === 'solved' ? 'Solved in the contest' : 'Solved afterwards'}: ${esc(m.name)}"></td>`).join('')}</tr>`; }).join('')}</tbody></table></div></section>`};
  },
  training: function () {
    return {title: 'Training', html: `<h1>Training</h1><p>The community sheets, videos and books behind this plan. Use them for lessons and extra practice beside the Core problems.</p>
      ${[...new Set(TRAINING.map(t => t.group))].map(g => `<section class="group"><h2>${esc(g)}</h2><ul class="list">${TRAINING.filter(t => t.group === g).map(t => `<li class="row ${isDone(t) ? 'done' : ''}" data-id="${t.id}">${tick(t, '#1f7ae0')}<div class="t">${ext(t.url, t.name)}<span>${esc(t.when)}${t.problems ? `, ${t.problems} problems` : ''}</span></div><span></span><span></span>${acts(t)}</li>`).join('')}</ul></section>`).join('')}`};
  },
  backup: function () {
    const u = readUndo();
    return {title: 'Backup', html: `<h1>Backup</h1><p>Progress lives in this browser. Download a file to keep it safe, or to move it to another device.</p>
      ${u && u.state ? `<section class="undo"><h2>Undo the last change</h2><p>Before you ${u.why === 'load' ? 'loaded a backup file' : 'deleted your progress'} on ${esc(new Date(u.at).toLocaleString('en-GB', {day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'}))}, this browser had ${items(Object.keys(u.state.done || {}).length)}. You can bring that progress back.</p><p style="margin-top:1rem"><button class="btn" type="button" data-undo>Bring back that progress</button></p></section>` : ''}
      <section><h2>Save a copy</h2><p>The file holds your solved problems, Redo list, notes and mock scores.</p><p style="margin-top:1rem"><button class="btn" type="button" data-export>Download backup</button></p></section>
      <section><h2>Load a copy</h2><p>This replaces the progress in this browser with the file. You can undo it afterwards.</p><p style="margin-top:1rem"><label class="btn" tabindex="0" role="button">Choose a backup file<input type="file" accept="application/json,.json" id="import" hidden></label></p></section>
      <section><h2>Start over</h2><p>This deletes all progress in this browser. You can undo it right away, but download a backup first to be safe.</p><p style="margin-top:1rem"><button class="btn alt" type="button" data-reset>Delete all progress</button></p></section>`};
  }
};
const missing = () => ({title: 'Page not found', html: '<h1>There is no page here</h1><p>The link may be old. <a href="#/">Go to the home page</a> or <a href="#/topics">pick a topic</a>.</p>'});
const nextList = () => nextUp(6).map(p => row(p, true)).join('') || '<li class="row"><span></span><p>Every Core problem is solved. Try the extra problems at level Expert.</p></li>';

/* Update numbers in place so the page does not jump when a balloon is ticked. */
function paint() {
  const all = s => main.querySelectorAll(s);
  all('[data-rise]').forEach(a => { const c = tally(core(a.dataset.rise)); a.style.setProperty('--p', share(c.d, c.n)); a.setAttribute('aria-label', `${topic[a.dataset.rise].name}: ${c.d} of ${c.n} Core problems solved`); });
  all('[data-names]').forEach(b => { const c = tally(core(b.dataset.names)); b.textContent = `${c.d}/${c.n}`; });
  all('[data-cell]').forEach(a => { const [t, l] = a.dataset.cell.split('/'), c = tally(core(t, +l)); a.textContent = `${c.d}/${c.n}`; a.style.setProperty('--p', share(c.d, c.n)); a.classList.toggle('full', c.d === c.n); a.setAttribute('aria-label', `${topic[t].name}, ${+l ? LEVELS[l] : 'all levels'}: ${c.d} of ${c.n} solved`); });
  all('[data-tbar]').forEach(b => { const c = tally(core(b.dataset.tbar)); b.style.setProperty('--p', share(c.d, c.n)); });
  all('[data-ttext]').forEach(b => { const c = tally(core(b.dataset.ttext)), a = tally(PROBLEMS.filter(p => p.topic === b.dataset.ttext)); b.textContent = `${c.d} of ${c.n} Core problems solved, ${a.d} of ${a.n} in total`; });
  const w = main.querySelector('[data-welcome]'); if (w) w.hidden = Object.keys(state.done).length > 0;
  const ph = document.getElementById('phase');
  if (ph) {
    const p = phaseNow(), c = tally(phaseItems(p)), week = Object.values(state.done).filter(d => Date.now() - new Date(d) < 6048e5).length;
    ph.innerHTML = `<div class="bar" style="--p:${share(c.d, c.n)}"><i></i></div><dl><dt>Solved in this phase</dt><dd class="num">${c.d} of ${c.n}</dd><dt>Weekly target</dt><dd class="num">${c.d === c.n ? 'Finished' : perWeek(p) + ' problems'}</dd><dt>Ticked in the last 7 days</dt><dd class="num">${week}</dd></dl>`;
  }
}
function matches() {
  const f = Object.fromEntries(new FormData(document.getElementById('filters'))), q = f.q.trim().toLowerCase();
  return {f, list: PROBLEMS.filter(p => (!f.topic || p.topic === f.topic) && (!f.level || p.level === +f.level) && (!f.source || p.source === f.source) &&
    (!f.set || p.core === (f.set === 'core')) && (!q || (p.name + ' ' + p.sub + ' ' + topic[p.topic].name).toLowerCase().includes(q)) &&
    (!f.status || {todo: !isDone(p), done: isDone(p), redo: !!state.redo[p.id], notes: !!state.notes[p.id]}[f.status]))};
}
const STEP = 50;
let shown = STEP;
function filter(keep) {
  const {f, list} = matches(), c = tally(list);
  if (!keep) shown = STEP;
  document.getElementById('count').textContent = `${list.length} problem${list.length === 1 ? '' : 's'}, ${c.d} solved`;
  const per = {};
  list.forEach(p => { per[p.topic] = (per[p.topic] || 0) + 1; });
  const groups = [];
  list.slice(0, shown).forEach(p => { const g = groups[groups.length - 1]; if (g && g.t === p.topic) g.items.push(p); else groups.push({t: p.topic, items: [p]}); });
  document.getElementById('results').innerHTML = !list.length
    ? '<p class="empty">No problems match. <button class="mini" type="button" data-clear>Clear filters</button></p>'
    : groups.map(g => { const t = topic[g.t]; return `<section class="pgroup">${f.topic ? '' : `<h2 class="gh">${balloon(t.color)}<a href="#/topics/${t.id}">${esc(t.name)}</a><span class="soft num">${per[g.t]}</span></h2>`}<ul class="list">${g.items.map(p => row(p)).join('')}</ul></section>`; }).join('');
  const left = list.length - shown;
  document.getElementById('more').innerHTML = left > 0 ? `<button class="btn alt" type="button" data-more>Show ${Math.min(STEP, left)} more</button><span class="soft num">${shown} of ${list.length} shown</span>` : '';
  const qs = new URLSearchParams(Object.entries(f).filter(([, v]) => v)).toString();
  history.replaceState(null, '', '#/problems' + (qs ? '?' + qs : ''));
}

function show(keep) {
  const [path, qs] = location.hash.replace(/^#\/?/, '').split('?'), [name, arg] = path.split('/');
  const make = Object.prototype.hasOwnProperty.call(pages, name) ? pages[name] : missing;
  const page = make(arg, new URLSearchParams(qs));
  main.innerHTML = page.html;
  document.title = name ? page.title + ' | Road to ECPC 2027' : page.title;
  document.querySelectorAll('nav a').forEach(a => a.getAttribute('href') === '#/' + name ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (page.after) page.after();
  if (!keep) { scrollTo(0, 0); main.focus({preventScroll: true}); }
}

document.addEventListener('click', e => {
  const b = e.target.closest('button,[data-skip]'); if (!b) return;
  const d = b.dataset;
  if ('skip' in d) { e.preventDefault(); main.focus(); }
  if (d.tick) {
    const on = !state.done[d.tick];
    if (on) state.done[d.tick] = new Date().toISOString(); else delete state.done[d.tick];
    save();
    b.setAttribute('aria-pressed', on); b.classList.toggle('pop', on);
    const r = b.closest('[data-id]'); if (r) r.classList.toggle('done', on);
    paint();
    const n = document.getElementById('count'); if (n && document.getElementById('filters')) { const {list} = matches(); n.textContent = n.textContent.replace(/, .*/, `, ${tally(list).d} solved`); }
  }
  if (d.redo) { const on = !state.redo[d.redo]; if (on) state.redo[d.redo] = 1; else delete state.redo[d.redo]; save(); b.setAttribute('aria-pressed', on); }
  if (d.note) {
    const r = b.closest('[data-id]'), old = r.querySelector('.note');
    b.setAttribute('aria-expanded', !old);
    if (old) return old.remove();
    const box = document.createElement('div'); box.className = 'note';
    const what = r.querySelector('.t a, td a');
    box.innerHTML = `<textarea aria-label="${esc('Note' + (what ? ': ' + what.textContent : ''))}" placeholder="What was the key idea?">${esc(state.notes[d.note] || '')}</textarea>`;
    r.append(box); const ta = box.firstChild; ta.focus();
    ta.addEventListener('input', () => { if (ta.value.trim()) state.notes[d.note] = ta.value; else delete state.notes[d.note]; b.classList.toggle('has', !!state.notes[d.note]); save(); });
  }
  if (d.to) {
    const el = document.getElementById(d.to);
    el.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: d.to === 'next' ? 'center' : 'start'});
    const a = d.to === 'next' && el.querySelector('.t a'); if (a) a.focus({preventScroll: true});
  }
  if (d.copy) { const [t, k] = d.copy.split('/'); navigator.clipboard.writeText(topic[t].code[k][1]).then(() => { b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy code', 1500); }, () => toast('Copying is blocked here. Select the code and copy it by hand.')); }
  if ('again' in d) document.getElementById('next').innerHTML = nextList();
  if ('clear' in d) { document.querySelectorAll('#filters input,#filters select').forEach(x => x.value = ''); filter(); }
  if ('pick' in d) {
    const all = matches().list, list = all.filter(p => !isDone(p));
    if (!list.length) return toast('Nothing left to solve in this list.');
    const pick = list[Math.floor(Math.random() * list.length)], at = all.indexOf(pick);
    if (at >= shown) { shown = Math.ceil((at + 1) / STEP) * STEP; filter(true); }
    const r = main.querySelector(`[data-id="${pick.id}"]`);
    main.querySelectorAll('.picked').forEach(x => x.classList.remove('picked'));
    r.classList.add('picked');
    r.scrollIntoView({block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'});
    r.querySelector('.t a').focus({preventScroll: true});
  }
  if ('export' in d) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(Object.assign({app: KEY}, state), null, 1)], {type: 'application/json'}));
    a.download = `ecpc-progress-${new Date().toISOString().slice(0, 10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  if ('reset' in d) {
    if (d.reset !== 'sure') {
      d.reset = 'sure'; b.textContent = 'Press again to delete everything';
      const undo = () => { if (b.dataset.reset === 'sure') { b.dataset.reset = ''; b.textContent = 'Delete all progress'; } };
      setTimeout(undo, 5000); b.addEventListener('blur', undo, {once: true});
      return;
    }
    const kept = keepUndo('delete');
    state = EMPTY(); save(); show(true);
    toast('All progress deleted.', kept ? {label: 'Undo', run: restoreUndo} : null);
  }
  if ('undo' in d) restoreUndo();
  if ('themeToggle' in d) applyTheme(THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length]);
  if ('more' in d) {
    const from = shown; shown += STEP; filter(true);
    const first = matches().list[from]; if (first) main.querySelector(`[data-id="${first.id}"] .t a`).focus();
  }
  if (d.sub !== undefined && b.classList.contains('chip')) {
    const sec = b.closest('section');
    sec.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c === b));
    sec.querySelectorAll('.row[data-sub]').forEach(r => r.hidden = !!d.sub && r.dataset.sub !== d.sub);
    sec.querySelectorAll('.lvgroup').forEach(g => g.hidden = !g.querySelector('.row:not([hidden])'));
  }
});
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('label.btn')) { e.preventDefault(); e.target.click(); } });
document.addEventListener('submit', e => e.preventDefault());
let filterTimer;
document.addEventListener('input', e => {
  const t = e.target;
  if (t.closest('#filters')) { clearTimeout(filterTimer); filterTimer = setTimeout(filter, t.type === 'search' ? 150 : 0); }
  if (t.dataset.mock) { const m = state.mocks[t.dataset.mock] = state.mocks[t.dataset.mock] || {}; if (t.value === '') delete m[t.dataset.k]; else m[t.dataset.k] = +t.value; save(); }
});
document.addEventListener('change', async e => {
  if (e.target.id !== 'import' || !e.target.files[0]) return;
  try {
    const d = JSON.parse(await e.target.files[0].text());
    if (d.app !== KEY) throw 0;
    const s = EMPTY();
    Object.keys(s).forEach(k => { if (d[k] && typeof d[k] === 'object') s[k] = d[k]; });
    const kept = keepUndo('load');
    state = s; save(); show(true);
    toast(`Loaded ${items(Object.keys(s.done).length)}.`, kept ? {label: 'Undo', run: restoreUndo} : null);
  } catch (x) { toast('That file is not a backup from this site.'); }
  e.target.value = '';
});
addEventListener('storage', e => { if (e.key === KEY) { state = load(); show(true); } });
addEventListener('hashchange', () => show());
applyTheme(theme);
show(true);
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol))
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
})();
