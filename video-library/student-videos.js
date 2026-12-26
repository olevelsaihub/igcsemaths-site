/* Teach Me (Physics layout): an English and an Urdu button on every Maths type lesson and above its practice.
   Each button opens the full guided lesson, which stops for in-video questions (a wrong answer replays the part),
   so the questions can never be skipped from a quick player. Lessons come from video-library/index.json. */
(() => {
  'use strict';
  if (window.olvMathsVideosLoaded) return;
  window.olvMathsVideosLoaded = true;
  const base = '/igcsemaths/video-library/';
  const style = document.createElement('link');
  style.rel = 'stylesheet'; style.href = base + 'student-videos.css?v=421a732d6e'; document.head.append(style);
  const mounted = new WeakSet();
  let catalogue;
  const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  function node(tag, text, className) {
    const item = document.createElement(tag);
    if (text !== undefined) item.textContent = text;
    if (className) item.className = className;
    return item;
  }
  function lessons() {
    catalogue ||= fetch(base + 'index.json', {credentials: 'same-origin', cache: 'no-store'})
      .then(r => { if (!r.ok) throw new Error('Lessons unavailable'); return r.json(); })
      .catch(err => { catalogue = undefined; throw err; });
    return catalogue;
  }
  function button(lesson, title, description, extra) {
    const a = node('a', undefined, 'maths-teach-me-action' + (extra || ''));
    a.href = base + lesson.page;
    a.setAttribute('aria-label', `${title}: ${lesson.title}`);
    const icon = node('span', '▶', 'maths-teach-me-icon'); icon.setAttribute('aria-hidden', 'true');
    const words = node('span', undefined, 'maths-teach-me-wording');
    words.append(node('strong', title, 'maths-video-title'), node('span', description, 'maths-teach-me-description'));
    a.append(icon, words, node('span', (lesson.language === 'ur' ? 'Urdu' : 'English') + (lesson.duration ? ' · ' + clock(lesson.duration) : ''), 'maths-video-duration'));
    return a;
  }
  function mount(root) {
    if (mounted.has(root)) return;
    mounted.add(root);
    const id = root.dataset.typeLesson || root.dataset.methodCard;
    if (!/^\d+-\d+-T\d+$/.test(id || '')) return;
    lessons().then(data => {
      const lesson = data.lessons[id];
      if (!lesson || !root.isConnected) return;
      const entry = node('aside', undefined, 'maths-teach-me-entry');
      entry.dataset.englishVideo = id;
      entry.append(button(lesson, 'Teach Me', 'Watch this type explained, step by step. The video stops for short questions.'));
      const urdu = lesson.variants && lesson.variants.ur;
      if (urdu) entry.append(button(urdu, 'Teach Me in Urdu', 'Urdu explanation with English maths words.', ' maths-teach-me-action-urdu'));
      if (root.matches('[data-type-lesson]')) root.prepend(entry); else root.before(entry);
      const practice = root.querySelector('#practice');
      if (practice) {
        const row = node('div', undefined, 'maths-teach-me-row');
        const en = node('a', '▶  Teach Me', 'maths-teach-me-practice'); en.href = base + lesson.page; row.append(en);
        if (urdu) { const ur = node('a', '▶  Teach Me in Urdu', 'maths-teach-me-practice maths-teach-me-practice-urdu'); ur.href = base + urdu.page; row.append(ur); }
        practice.prepend(row);
      }
    }).catch(() => {});
  }
  function initialise(root = document) {
    const types = [...root.querySelectorAll('[data-type-lesson]')];
    if (root.matches?.('[data-type-lesson]')) types.unshift(root);
    for (const t of types) mount(t);
  }
  document.addEventListener('olv:content-ready', event => initialise(event.detail?.root || document));
  initialise();
})();
