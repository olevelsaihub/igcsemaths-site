/* Group G01 mastery bank: fractions, recurring decimals, powers, roots, surds, sets. Original questions, not copied from past papers. */
(function () {
  'use strict';
  var B = window.MASTERY_BANKS = window.MASTERY_BANKS || {};
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function rint(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
  function sample(a, n) { a = a.slice(); var out = []; while (out.length < n) out.push(a.splice(rint(0, a.length - 1), 1)[0]); return out; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function lcm(a, b) { return a * b / gcd(a, b); }
  function G(skill, fn) { return { skill: skill, gen: fn }; }
  function S(skill, o) { o.skill = skill; return o; }
  function num(q, answer, why, display) { var o = { kind: 'num', q: q, answer: answer, tol: 1e-9, why: why }; if (display != null) o.display = display; return o; }
  function mcq(q, correct, wrongs, why) {
    var opts = [correct];
    wrongs.forEach(function (w) { if (opts.length < 4 && opts.indexOf(w) < 0) opts.push(w); });
    return { kind: 'mcq', q: q, options: opts, answer: 0, why: why };
  }
  function m(s) { return '$' + s + '$'; }
  function raw(n, d) { return '\\frac{' + n + '}{' + d + '}'; }
  function fr(n, d) {
    if (d < 0) { n = -n; d = -d; }
    var g = gcd(n, d) || 1; n /= g; d /= g;
    if (d === 1) return String(n);
    return (n < 0 ? '-' : '') + raw(Math.abs(n), d);
  }
  function mixed(n, d) {
    var g = gcd(n, d); n /= g; d /= g;
    var w = Math.floor(n / d), r = n - w * d;
    if (!r) return String(w);
    return (w ? w : '') + raw(r, d);
  }
  /* fraction options: distinct in value, in lowest terms */
  function fmcq(q, n, d, cands, why, fmt) {
    fmt = fmt || fr;
    var vals = [n / d], opts = [m(fmt(n, d))];
    var extra = [[n + 1, d], [n, d + 1], [n + d, d], [n + 2, d], [2 * n + 1, d + 2], [n + 3, d + 1]];
    cands.concat(extra).forEach(function (c) {
      if (opts.length >= 4 || !(c[0] > 0) || !(c[1] > 0)) return;
      var v = c[0] / c[1];
      if (vals.some(function (x) { return Math.abs(x - v) < 1e-9; })) return;
      vals.push(v); opts.push(m(fmt(c[0], c[1])));
    });
    return { kind: 'mcq', q: q, options: opts, answer: 0, why: why };
  }
  /* a random mixed number whole n/d with fraction in lowest terms */
  function mx(wlo, whi, dens) {
    var d = pick(dens || [3, 4, 5, 6, 7, 8]), n;
    do { n = rint(1, d - 1); } while (gcd(n, d) > 1);
    var w = rint(wlo, whi);
    return { w: w, n: n, d: d, top: w * d + n, tex: w + raw(n, d) };
  }
  function proper(dens) { var f = mx(0, 0, dens); f.tex = raw(f.n, f.d); return f; }
  function twoProper() { var a, b; do { a = proper(); b = proper(); } while (a.d === b.d); return [a, b]; }

  /* ---------- 1-2-T1 ---------- */
  function addSub(isAdd, isMixed) {
    var a, b;
    do {
      a = isMixed ? mx(1, 4) : proper(); b = isMixed ? mx(1, 4) : proper();
    } while (a.d === b.d || (!isAdd && a.top * b.d <= b.top * a.d));
    var L = lcm(a.d, b.d), x = a.top * L / a.d, y = b.top * L / b.d, t = isAdd ? x + y : x - y;
    return { a: a, b: b, L: L, x: x, y: y, t: t, op: isAdd ? '+' : '-' };
  }
  function lcdQ() {
    var p = twoProper(), a = p[0], b = p[1], L = lcm(a.d, b.d);
    return num('You want to add ' + m(a.tex) + ' and ' + m(b.tex) + '. What is the <b>lowest</b> common denominator?', L, m(String(L)) + ' is the smallest number that both ' + m(String(a.d)) + ' and ' + m(String(b.d)) + ' go into.');
  }
  function growQ() {
    var a = proper(), k = rint(2, 9);
    return num('Find the missing top number: ' + m(a.tex + ' = \\frac{?}{' + (a.d * k) + '}'), a.n * k, 'The bottom was multiplied by ' + m(String(k)) + ', so multiply the top too: ' + m(a.n + ' \\times ' + k + ' = ' + (a.n * k)) + '.');
  }
  function improperQ() {
    var a = mx(1, 6);
    return fmcq('Write ' + m(a.tex) + ' as an improper fraction.', a.top, a.d, [[a.w + a.n, a.d], [a.w * a.n + a.d, a.d], [a.w * a.d, a.d], [a.top, a.d * a.w + 1]], 'Whole times bottom plus top: ' + m(a.w + ' \\times ' + a.d + ' + ' + a.n + ' = ' + a.top) + '. Keep the bottom.');
  }
  function sumQ(isAdd, isMixed) {
    var s = addSub(isAdd, isMixed), a = s.a, b = s.b;
    return fmcq('Work out ' + m(a.tex + ' ' + s.op + ' ' + b.tex) + '.', s.t, s.L,
      [[isAdd ? a.top + b.top : Math.abs(a.top - b.top), isAdd ? a.d + b.d : Math.abs(a.d - b.d)], [isAdd ? a.top + b.top : Math.abs(a.top - b.top), s.L], [s.t + s.L, s.L], [s.t + 1, s.L]],
      m(raw(s.x, s.L) + ' ' + s.op + ' ' + raw(s.y, s.L) + ' = ' + raw(s.t, s.L)) + '.', isMixed ? mixed : fr);
  }
  function numerQ(isAdd) {
    var s = addSub(isAdd, false);
    return num('Complete the working: ' + m(s.a.tex + ' ' + s.op + ' ' + s.b.tex + ' = \\frac{?}{' + s.L + '}'), s.t, m(raw(s.x, s.L) + ' ' + s.op + ' ' + raw(s.y, s.L) + ' = ' + raw(s.t, s.L)) + '. Add or subtract the tops only.');
  }
  function lineQ() {
    var s = addSub(true, false), a = s.a, b = s.b;
    return mcq('A "show that" question asks for ' + m(a.tex + ' + ' + b.tex + ' = ' + fr(s.t, s.L)) + '. Which line of working is correct?',
      m(raw(s.x, s.L) + ' + ' + raw(s.y, s.L)),
      [m(raw(a.n, s.L) + ' + ' + raw(b.n, s.L)), m(raw(a.n + b.n, a.d + b.d)), m(raw(s.x, a.d) + ' + ' + raw(s.y, b.d))],
      'Each top is multiplied by the same number as its bottom, to make the bottom ' + m(String(s.L)) + '.');
  }
  B['1-2-T1'] = { title: 'Show that - add or subtract fractions', items: [
    G('common-den', lcdQ), G('common-den', growQ),
    G('improper', improperQ),
    G('add', function () { return sumQ(true, false); }), G('add', function () { return sumQ(true, true); }), G('add', function () { return numerQ(true); }),
    G('subtract', function () { return sumQ(false, false); }), G('subtract', function () { return numerQ(false); }),
    G('working', lineQ),
    S('working', { kind: 'mcq', q: 'A question says "Show that" two fractions add to a given answer. Which method gets the marks?', options: ['Write every fraction step, using a common denominator', 'Change both fractions to decimals and add them', 'Write only the final answer', 'Type it into a calculator and write "correct"'], answer: 0, why: 'The answer is already given, so the marks are for the fraction working. Decimals score nothing.' }),
    S('working', { kind: 'mcq', q: 'Sam writes ' + m('\\frac{1}{2} + \\frac{1}{3} = \\frac{2}{5}') + '. What did Sam do wrong?', options: ['Sam added the bottom numbers', 'Sam should have multiplied the fractions', 'Sam should have flipped the second fraction', 'Nothing is wrong'], answer: 0, why: 'Make the bottoms the same first: ' + m('\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}') + '.' })
  ] };

  /* ---------- 1-2-T2 ---------- */
  function mul() { var a = mx(1, 4), b = mx(1, 4); return { a: a, b: b, t: a.top * b.top, u: a.d * b.d }; }
  function mulQ() {
    var s = mul();
    return fmcq('Work out ' + m(s.a.tex + ' \\times ' + s.b.tex) + '. Give a mixed number or a whole number.', s.t, s.u,
      [[s.a.w * s.b.w * s.u + s.a.n * s.b.n, s.u], [s.t + s.u, s.u], [s.a.top * s.b.d, s.a.d * s.b.top], [s.a.w * s.u + s.a.n * s.b.n, s.u]],
      m(raw(s.a.top, s.a.d) + ' \\times ' + raw(s.b.top, s.b.d) + ' = ' + raw(s.t, s.u)) + ', then cancel.', mixed);
  }
  function mulTopQ(isTop) {
    var s = mul();
    return num('Change to improper fractions and multiply, <b>without cancelling</b>: ' + m(s.a.tex + ' \\times ' + s.b.tex) + '. What is the ' + (isTop ? 'top' : 'bottom') + ' number?', isTop ? s.t : s.u,
      m(raw(s.a.top, s.a.d) + ' \\times ' + raw(s.b.top, s.b.d) + ' = ' + raw(s.t, s.u)) + '.');
  }
  function mulPropQ() {
    var a = proper(), b = proper();
    return fmcq('Work out ' + m(a.tex + ' \\times ' + b.tex) + '. Give your answer in its simplest form.', a.n * b.n, a.d * b.d,
      [[a.n + b.n, a.d + b.d], [a.n * b.d, a.d * b.n], [a.n + b.n, a.d * b.d]], 'Top times top, bottom times bottom: ' + m(raw(a.n * b.n, a.d * b.d)) + ', then cancel.');
  }
  function cancelQ() {
    var p, q, g = rint(3, 12);
    do { p = rint(2, 15); q = rint(2, 15); } while (gcd(p, q) > 1);
    return fmcq('Cancel ' + m(raw(p * g, q * g)) + ' to its simplest form.', p, q, [[q, p], [p * g - g, q * g - g], [p + 1, q + 1]], 'Divide top and bottom by ' + m(String(g)) + '.');
  }
  function mulLineQ() {
    var s = mul(), a = s.a, b = s.b;
    return mcq('Which is the correct first line of working for ' + m(a.tex + ' \\times ' + b.tex) + '?', m(raw(a.top, a.d) + ' \\times ' + raw(b.top, b.d)),
      [m((a.w * b.w) + ' + ' + raw(a.n, a.d) + ' \\times ' + raw(b.n, b.d)), m(raw(a.w + a.n, a.d) + ' \\times ' + raw(b.w + b.n, b.d)), m(raw(a.top, a.d) + ' \\times ' + raw(b.d, b.top))],
      'Make each mixed number improper first: whole times bottom plus top.');
  }
  B['1-2-T2'] = { title: 'Show that - multiply fractions', items: [
    G('improper', improperQ),
    G('improper', function () { var a = mx(2, 7); return num(m(a.tex + ' = \\frac{?}{' + a.d + '}') + '. Find the missing top number.', a.top, m(a.w + ' \\times ' + a.d + ' + ' + a.n + ' = ' + a.top) + '.'); }),
    G('first-line', mulLineQ), G('first-line', mulLineQ),
    G('multiply', function () { return mulTopQ(true); }), G('multiply', function () { return mulTopQ(false); }), G('multiply', mulPropQ),
    G('cancel', cancelQ), G('answer', mulQ), G('answer', mulQ),
    S('working', { kind: 'mcq', q: 'Lee works out ' + m('2\\frac{1}{2} \\times 3\\frac{1}{3}') + ' as ' + m('2 \\times 3 + \\frac{1}{2} \\times \\frac{1}{3}') + '. What should Lee do instead?', options: [m('\\frac{5}{2} \\times \\frac{10}{3}'), m('\\frac{5}{2} \\times \\frac{3}{10}'), m('\\frac{3}{2} \\times \\frac{4}{3}'), m('5 \\times \\frac{5}{6}')], answer: 0, why: 'Change both numbers to improper fractions before you multiply.' })
  ] };

  /* ---------- 1-2-T3 ---------- */
  function dv(isMixed) { var a, b; do { a = isMixed ? mx(1, 4) : proper(); b = isMixed ? mx(1, 4) : proper(); } while (a.top * b.d === a.d * b.top); return { a: a, b: b, t: a.top * b.d, u: a.d * b.top }; }
  function divQ(isMixed) {
    var s = dv(isMixed);
    return fmcq('Work out ' + m(s.a.tex + ' \\div ' + s.b.tex) + '.', s.t, s.u, [[s.a.top * s.b.top, s.a.d * s.b.d], [s.u, s.t], [s.a.d * s.b.d, s.a.top * s.b.top], [s.t + s.u, s.u]],
      'Flip the second fraction: ' + m(raw(s.a.top, s.a.d) + ' \\times ' + raw(s.b.d, s.b.top) + ' = ' + raw(s.t, s.u)) + ', then cancel.', isMixed ? mixed : fr);
  }
  function flipQ(isMixed) {
    var s, a, b;
    do { s = dv(isMixed); a = s.a; b = s.b; } while (a.top === a.d || b.top === b.d);
    return mcq('Which multiplication is equal to ' + m(a.tex + ' \\div ' + b.tex) + '?', m(raw(a.top, a.d) + ' \\times ' + raw(b.d, b.top)),
      [m(raw(a.d, a.top) + ' \\times ' + raw(b.top, b.d)), m(raw(a.d, a.top) + ' \\times ' + raw(b.d, b.top)), m(raw(a.top, a.d) + ' \\times ' + raw(b.top, b.d))],
      'Keep the first fraction. Turn only the second one upside down and change divide to times.');
  }
  function divTopQ() {
    var s = dv(true);
    return num('For ' + m(s.a.tex + ' \\div ' + s.b.tex) + ', flip and multiply <b>without cancelling</b>. What is the top number?', s.t, m(raw(s.a.top, s.a.d) + ' \\times ' + raw(s.b.d, s.b.top) + ' = ' + raw(s.t, s.u)) + '.');
  }
  B['1-2-T3'] = { title: 'Show that - divide fractions', items: [
    G('improper', improperQ),
    G('improper', function () { var a = mx(2, 7); return num(m(a.tex + ' = \\frac{?}{' + a.d + '}') + '. Find the missing top number.', a.top, m(a.w + ' \\times ' + a.d + ' + ' + a.n + ' = ' + a.top) + '.'); }),
    G('flip', function () { return flipQ(false); }), G('flip', function () { return flipQ(true); }),
    G('multiply', divTopQ), G('multiply', cancelQ),
    G('answer', function () { return divQ(false); }), G('answer', function () { return divQ(true); }),
    G('answer', function () { var a = proper(), k = rint(2, 7); return fmcq('Work out ' + m(a.tex + ' \\div ' + k) + '.', a.n, a.d * k, [[a.n * k, a.d], [a.d * k, a.n], [a.d, a.n * k]], 'Dividing by ' + m(String(k)) + ' is the same as times ' + m(raw(1, k)) + '.'); }),
    S('trap', { kind: 'mcq', q: 'When you divide one fraction by another, which fraction do you turn upside down?', options: ['Only the fraction after the divide sign', 'Only the fraction before the divide sign', 'Both fractions', 'Neither fraction'], answer: 0, why: 'The first fraction never moves. Only the second one flips.' }),
    S('trap', { kind: 'mcq', q: 'In a "show that" division question, which answer gets no marks?', options: ['All the working done in decimals', 'Changing mixed numbers to improper fractions', 'Writing the fraction before cancelling', 'Multiplying by the flipped fraction'], answer: 0, why: 'A "show that" fraction question needs fraction working.' })
  ] };

  /* ---------- 1-2-T4 ---------- */
  function subM() { var s; do { s = addSub(false, true); } while (s.t <= 0); return s; }
  function borrowPair() { var s; do { s = subM(); } while (!(s.a.n * s.b.d < s.b.n * s.a.d && s.a.w > s.b.w)); return s; }
  function wholeGap() {
    var s = borrowPair();
    return mcq('Look at ' + m(s.a.tex + ' - ' + s.b.tex) + '. Which is the safest first step?', m(raw(s.a.top, s.a.d) + ' - ' + raw(s.b.top, s.b.d)),
      [m((s.a.w - s.b.w) + ' + ' + raw(s.b.n, s.b.d) + ' - ' + raw(s.a.n, s.a.d)), m(raw(s.a.w + s.a.n, s.a.d) + ' - ' + raw(s.b.w + s.b.n, s.b.d)), m(raw(s.a.top, s.a.d) + ' - ' + raw(s.b.d, s.b.top))],
      'The second fraction part is bigger than the first, so change both to improper fractions.');
  }
  function subNumQ() {
    var s = subM();
    return num('Complete: ' + m(s.a.tex + ' - ' + s.b.tex + ' = \\frac{?}{' + s.L + '}'), s.t, m(raw(s.x, s.L) + ' - ' + raw(s.y, s.L) + ' = ' + raw(s.t, s.L)) + '.');
  }
  function convertBoth() {
    var s = subM();
    return num('To work out ' + m(s.a.tex + ' - ' + s.b.tex) + ', you write ' + m(raw(s.a.top, s.a.d)) + ' with bottom ' + m(String(s.L)) + '. What is its top number?', s.x, m(raw(s.a.top, s.a.d) + ' = ' + raw(s.x, s.L)) + '.');
  }
  function toMixedQ() {
    var d = pick([5, 7, 8, 9, 11, 12, 15]), w = rint(1, 4), r;
    do { r = rint(1, d - 1); } while (gcd(r, d) > 1);
    var n = w * d + r;
    return mcq('Write ' + m(raw(n, d)) + ' as a mixed number.', m(w + raw(r, d)), [m((w + 1) + raw(r, d)), m(r + raw(w, d)), m(w + raw(d - r, d)), m((w - 1) + raw(r, d)), m((w + 2) + raw(r, d))], m(n + ' \\div ' + d + ' = ' + w) + ' remainder ' + m(String(r)) + '.');
  }
  B['1-2-T4'] = { title: 'Show that - mixed numbers with subtraction', items: [
    G('improper', improperQ),
    G('improper', function () { var a = mx(2, 7); return num(m(a.tex + ' = \\frac{?}{' + a.d + '}') + '. Find the missing top number.', a.top, m(a.w + ' \\times ' + a.d + ' + ' + a.n + ' = ' + a.top) + '.'); }),
    G('common-den', convertBoth), G('common-den', lcdQ),
    G('subtract', subNumQ), G('subtract', function () { return sumQ(false, true); }), G('subtract', function () { return sumQ(false, true); }),
    G('to-mixed', toMixedQ), G('to-mixed', toMixedQ),
    G('method', wholeGap), G('method', wholeGap),
    S('method', { kind: 'mcq', q: 'What should be the last line of a "show that" answer?', options: ['The answer printed in the question', 'The improper fraction only', 'A decimal from the calculator', 'The common denominator'], answer: 0, why: 'End with the printed answer so the marker can see you reached it.' })
  ] };

  /* ---------- 1-2-T5 ---------- */
  function ofQ() {
    var a = proper([3, 4, 5, 6, 8]), k = rint(6, 40), N = a.d * k;
    return num(m(a.tex) + ' of the ' + N + ' students in a school walk to school. How many students walk?', a.n * k, m(N + ' \\div ' + a.d + ' \\times ' + a.n + ' = ' + (a.n * k)) + '.');
  }
  function reverseQ() {
    var d = pick([3, 4, 5, 7, 8]), n = rint(2, d - 1), k = rint(6, 30);
    while (gcd(n, d) > 1) n = rint(1, d - 1);
    return num(m(raw(n, d)) + ' of the people at a fair are children. There are ' + (n * k) + ' children. How many people are at the fair?', d * k, 'One part is ' + m((n * k) + ' \\div ' + n + ' = ' + k) + '. All ' + m(String(d)) + ' parts are ' + m(String(d * k)) + '.');
  }
  function restQ() {
    var a = pick([2, 3, 4, 5]), b = pick([3, 4, 5, 6]), k = rint(3, 20), N = a * b * k, rest = N - N / a, sec = rest / b;
    return num('A farmer has ' + N + ' eggs. He sells ' + m(raw(1, a)) + ' of them. Then he sells ' + m(raw(1, b)) + ' of the eggs that are <b>left</b>. How many eggs does he still have?', rest - sec,
      'After the first sale ' + m(String(rest)) + ' are left. ' + m(raw(1, b)) + ' of that is ' + m(String(sec)) + ', so ' + m(rest + ' - ' + sec + ' = ' + (rest - sec)) + '.');
  }
  function fracLeftQ() {
    var a = pick([3, 4, 5]), b = pick([2, 3, 5, 7]);
    return fmcq('Ali eats ' + m(raw(1, a)) + ' of a cake. Then Sara eats ' + m(raw(1, b)) + ' of what is <b>left</b>. What fraction of the whole cake is left now?', (a - 1) * (b - 1), a * b,
      [[a * b - a - b, a * b], [a - 1, a * b], [(a - 1), a], [1, a * b]], m(raw(a - 1, a) + ' \\times ' + raw(b - 1, b)) + ' of the cake is left.');
  }
  function fracRatioQ() {
    var d = pick([3, 4, 5]), p = rint(1, 4), q = rint(1, 4), k = rint(3, 12), grp = (p + q) * k, N = grp * d / (d - 1);
    while (N % 1 !== 0) { k++; grp = (p + q) * k; N = grp * d / (d - 1); }
    return num('A box has ' + N + ' pens. ' + m(raw(1, d)) + ' of the pens are red. The other pens are blue and black in the ratio ' + m(p + ' : ' + q) + '. How many pens are blue?', p * k,
      'Not red: ' + m(String(grp)) + '. One ratio part is ' + m(grp + ' \\div ' + (p + q) + ' = ' + k) + ', so blue is ' + m(String(p * k)) + '.');
  }
  function backTotalQ() {
    var d = pick([3, 4, 5]), p = rint(1, 4), q = rint(1, 4), k;
    k = (d - 1) * rint(2, 9);
    var grp = (p + q) * k, N = grp * d / (d - 1);
    return num(m(raw(1, d)) + ' of the animals on a farm are cows. The rest are sheep and goats in the ratio ' + m(p + ' : ' + q) + '. There are ' + (p * k) + ' sheep. How many animals are on the farm?', N,
      'One ratio part is ' + m(String(k)) + ', so the rest is ' + m(String(grp)) + '. That is ' + m(raw(d - 1, d)) + ' of the farm, so the total is ' + m(String(N)) + '.');
  }
  function twoFracQ() {
    var a = pick([3, 4]), b = pick([5, 6, 8]), k = rint(2, 10), N = lcm(a, b) * k;
    return num('Mia has ' + N + ' dollars. She spends ' + m(raw(1, a)) + ' of it on a book and ' + m(raw(1, b)) + ' of it on a pen. How many dollars are left?', N - N / a - N / b,
      'Book ' + m(String(N / a)) + ', pen ' + m(String(N / b)) + '. Left: ' + m(N + ' - ' + (N / a) + ' - ' + (N / b) + ' = ' + (N - N / a - N / b)) + '.');
  }
  B['1-2-T5'] = { title: 'Fraction of an amount in a word problem', items: [
    G('fraction-of', ofQ), G('fraction-of', twoFracQ),
    G('reverse', reverseQ), G('reverse', reverseQ),
    G('of-the-rest', restQ), G('of-the-rest', restQ),
    G('fraction-left', fracLeftQ), G('fraction-left', fracLeftQ),
    G('with-ratio', fracRatioQ), G('with-ratio', backTotalQ),
    G('reverse', function () { var d = pick([3, 4, 5, 6]), k = rint(4, 25); return num('After spending ' + m(raw(1, d)) + ' of his money, Omar has ' + ((d - 1) * k) + ' dollars left. How many dollars did he have at the start?', d * k, 'The money left is ' + m(raw(d - 1, d)) + ', so one part is ' + m(String(k)) + ' and the start is ' + m(String(d * k)) + '.'); })
  ] };

  /* ---------- recurring decimals ---------- */
  function dot1(d, i) { return (i || 0) + '.\\dot{' + d + '}'; }
  function dot2(a, b, i) { return (i || 0) + '.\\dot{' + a + '}\\dot{' + b + '}'; }
  function rep(s, n) { var o = ''; for (var i = 0; i < n; i++) o += s; return o; }
  function two() { var a, b; do { a = rint(0, 9); b = rint(0, 9); } while (a === b); return [a, b, 10 * a + b]; }
  B['1-3-T1'] = { title: 'One repeating digit', items: [
    G('meaning', function () { var d = rint(1, 8), e = d === 8 ? 7 : d + 1; return mcq('Which decimal is ' + m('0.' + e + '\\dot{' + d + '}') + '?', m('0.' + e + rep(d, 4) + '\\ldots'), [m('0.' + rep('' + e + d, 2) + '\\ldots'), m('0.' + e + d), m('0.' + rep(e, 4) + d + '\\ldots')], 'Only the digit with the dot repeats.'); }),
    S('multiplier', { kind: 'mcq', q: 'One digit repeats in ' + m('x = 0.444\\ldots') + '. Which number should you multiply by?', options: [m('10'), m('100'), m('9'), m('4')], answer: 0, why: 'One repeating digit means multiply by ' + m('10') + ', so the tails line up.' }),
    G('multiplier', function () { var d = rint(1, 8), i = rint(0, 6); return num(m('x = ' + i + '.' + rep(d, 4) + '\\ldots') + '. What is the whole-number part of ' + m('10x') + '?', 10 * i + d, m('10x = ' + (10 * i + d) + '.' + rep(d, 3) + '\\ldots') + '.'); }),
    G('subtract', function () { var d = rint(1, 8); return num(m('x = ' + dot1(d)) + '. What is the value of ' + m('10x - x') + '?', d, m('10x - x = ' + d + '.' + rep(d, 3) + '\\ldots - 0.' + rep(d, 3) + '\\ldots = ' + d) + '.'); }),
    G('subtract', function () { var d = rint(1, 8), i = rint(1, 7); return num(m('x = ' + dot1(d, i)) + '. You find ' + m('10x - x = 9x') + '. What number is ' + m('9x') + ' equal to?', 9 * i + d, m((10 * i + d) + '.' + rep(d, 2) + '\\ldots - ' + i + '.' + rep(d, 2) + '\\ldots = ' + (9 * i + d)) + '.'); }),
    G('fraction', function () { var d = rint(1, 8); return fmcq('Write ' + m(dot1(d)) + ' as a fraction in its simplest form.', d, 9, [[d, 10], [d, 99], [d, 90]], m('9x = ' + d) + ', so ' + m('x = ' + raw(d, 9)) + (d % 3 ? '.' : m(' = ' + fr(d, 9)) + '.')); }),
    G('fraction', function () { var d = rint(1, 8), i = rint(1, 5); return fmcq('Write ' + m(dot1(d, i)) + ' as an improper fraction in its simplest form.', 9 * i + d, 9, [[10 * i + d, 9], [10 * i + d, 10], [i * d, 9]], m('9x = ' + (9 * i + d)) + ', so ' + m('x = ' + raw(9 * i + d, 9)) + ', then cancel if you can.'); }),
    G('after-digit', function () { var a = rint(1, 8), d; do { d = rint(1, 8); } while (d === a); return num(m('x = 0.' + a + '\\dot{' + d + '}') + '. Find the value of ' + m('100x - 10x') + '.', 9 * a + d, m('100x - 10x = ' + (10 * a + d) + '.' + rep(d, 2) + '\\ldots - ' + a + '.' + rep(d, 2) + '\\ldots = ' + (9 * a + d)) + '.'); }),
    G('after-digit', function () { var a = rint(1, 8), d; do { d = rint(1, 8); } while (d === a); return fmcq('Write ' + m('0.' + a + '\\dot{' + d + '}') + ' as a fraction in its simplest form.', 9 * a + d, 90, [[10 * a + d, 99], [10 * a + d, 90], [10 * a + d, 100]], m('90x = ' + (9 * a + d)) + ', so ' + m('x = ' + raw(9 * a + d, 90)) + ', then cancel if you can.'); }),
    G('meaning', function () { var d = pick([1, 2, 4, 5, 7, 8]); return mcq('Which decimal is equal to ' + m(raw(d, 9)) + '?', m(dot1(d)), [m('0.' + d), m('0.' + d + '9'), m('0.0\\dot{' + d + '}')], m(d + ' \\div 9 = 0.' + rep(d, 3) + '\\ldots')); })
  ] };

  B['1-3-T2'] = { title: 'Two repeating digits', items: [
    S('multiplier', { kind: 'mcq', q: m('x = 0.373737\\ldots') + ' Which subtraction removes the repeating tail?', options: [m('100x - x'), m('10x - x'), m('1000x - x'), m('100x - 10x')], answer: 0, why: 'Two digits repeat, so multiply by ' + m('100') + '.' }),
    G('meaning', function () { var t = two(), a = t[0], b = t[1]; return mcq('Which decimal is ' + m(dot2(a, b)) + '?', m('0.' + rep('' + a + b, 3) + '\\ldots'), [m('0.' + a + rep(b, 5) + '\\ldots'), m('0.' + rep(a, 3) + rep(b, 3) + '\\ldots'), m('0.' + a + b)], 'Both dotted digits repeat as a pair.'); }),
    G('subtract', function () { var t = two(); return num(m('x = ' + dot2(t[0], t[1])) + '. You find ' + m('100x - x = 99x') + '. What number is ' + m('99x') + ' equal to?', t[2], 'The tails cancel, so ' + m('99x = ' + t[2]) + '.'); }),
    G('subtract', function () { var t = two(), i = rint(1, 6); return num(m('x = ' + dot2(t[0], t[1], i)) + '. Find the value of ' + m('100x - x') + '.', 99 * i + t[2], m((100 * i + t[2]) + ' - ' + i + ' = ' + (99 * i + t[2])) + ', because the tails cancel.'); }),
    G('subtract', function () { var t = two(); return num(m('x = ' + dot2(t[0], t[1])) + '. What is the whole-number part of ' + m('100x') + '?', t[2], 'Multiplying by ' + m('100') + ' moves both repeating digits in front of the point.'); }),
    G('fraction', function () { var t = two(); return fmcq('Write ' + m(dot2(t[0], t[1])) + ' as a fraction in its simplest form.', t[2], 99, [[t[2], 100], [t[2], 90], [t[2], 9]], m('99x = ' + t[2]) + ', so ' + m('x = ' + raw(t[2], 99)) + ', then cancel if you can.'); }),
    G('fraction', function () { var t = two(), i = rint(1, 4); return fmcq('Write ' + m(dot2(t[0], t[1], i)) + ' as an improper fraction in its simplest form.', 99 * i + t[2], 99, [[100 * i + t[2], 99], [100 * i + t[2], 100], [9 * i + t[2], 9]], m('99x = ' + (99 * i + t[2])) + ', then divide by ' + m('99') + ' and cancel if you can.'); }),
    G('simplify', function () { var t; do { t = two(); } while (gcd(t[2], 99) === 1); var g = gcd(t[2], 99); return num(m(dot2(t[0], t[1]) + ' = ' + raw(t[2], 99)) + '. Cancel this fraction fully. What is the new bottom number?', 99 / g, 'Divide top and bottom by ' + m(String(g)) + ': ' + m(fr(t[2], 99)) + '.'); }),
    G('simplify', function () { var t; do { t = two(); } while (gcd(t[2], 99) === 1); var g = gcd(t[2], 99); return num(m(dot2(t[0], t[1]) + ' = ' + raw(t[2], 99)) + '. Cancel this fraction fully. What is the new top number?', t[2] / g, 'Divide top and bottom by ' + m(String(g)) + ': ' + m(fr(t[2], 99)) + '.'); }),
    G('meaning', function () { var t = two(); while (gcd(t[2], 99) !== 1) t = two(); var a = t[0], b = t[1]; return mcq('Which decimal is equal to ' + m(raw(t[2], 99)) + '?', m(dot2(a, b)), [m('0.' + a + b), m('0.' + a + '\\dot{' + b + '}'), m(dot2(b, a))], m(raw(t[2], 99) + ' = 0.' + rep('' + a + b, 2) + '\\ldots')); })
  ] };

  function t3() {
    var a, b, c;
    do { a = rint(1, 8); b = rint(0, 9); c = rint(0, 9); } while (b === c || a === c);
    return { a: a, b: b, c: c, tex: '0.' + a + '\\dot{' + b + '}\\dot{' + c + '}', diff: 100 * a + 10 * b + c - a, big: 100 * a + 10 * b + c };
  }
  function t3one() { var a = rint(1, 8), b; do { b = rint(1, 8); } while (a === b); return { a: a, b: b, tex: '0.' + a + '\\dot{' + b + '}', diff: 9 * a + b }; }
  function t3two() { var a = rint(1, 9), b = rint(0, 9), c; do { c = rint(1, 8); } while (c === b); var h = 10 * a + b; return { h: h, c: c, tex: '0.' + a + b + '\\dot{' + c + '}', diff: 9 * h + c }; }
  B['1-3-T3'] = { title: 'A non-repeating digit before the repeat', items: [
    G('lines', function () { var s = t3(); return mcq(m('x = ' + s.tex) + '. Which two lines should you subtract?', m('1000x - 10x'), [m('1000x - x'), m('100x - x'), m('1000x - 100x')], m('10x') + ' and ' + m('1000x') + ' both have the repeat starting straight after the point.'); }),
    G('lines', function () { var s = t3two(); return mcq(m('x = ' + s.tex) + '. Which two lines should you subtract?', m('1000x - 100x'), [m('100x - x'), m('1000x - x'), m('10x - x')], 'Two digits do not repeat, so start from ' + m('100x') + '. One digit repeats, so then go to ' + m('1000x') + '.'); }),
    G('small-multiplier', function () { var s = pick([[t3(), 10], [t3one(), 10], [t3two(), 100]]); return num(m('x = ' + s[0].tex) + '. What is the smallest number to multiply ' + m('x') + ' by so that the repeating part starts straight after the point?', s[1], 'Move the decimal point past every digit that does not repeat: times ' + m(String(s[1])) + '.'); }),
    G('subtract', function () { var s = t3(); return num(m('x = ' + s.tex) + '. Find the value of ' + m('1000x - 10x') + '.', s.diff, m('1000x - 10x = ' + s.big + ' - ' + s.a + ' = ' + s.diff) + ', because the tails cancel.'); }),
    G('subtract', function () { var s = t3one(); return num(m('x = ' + s.tex) + '. You find ' + m('100x - 10x = 90x') + '. What number is ' + m('90x') + ' equal to?', s.diff, m((10 * s.a + s.b) + ' - ' + s.a + ' = ' + s.diff) + '.'); }),
    G('subtract', function () { var s = t3two(); return num(m('x = ' + s.tex) + '. Find the value of ' + m('1000x - 100x') + '.', s.diff, m((10 * s.h + s.c) + ' - ' + s.h + ' = ' + s.diff) + '.'); }),
    G('fraction', function () { var s = t3(); return fmcq('Write ' + m(s.tex) + ' as a fraction in its simplest form.', s.diff, 990, [[s.big, 999], [s.big, 990], [s.big, 1000]], m('990x = ' + s.diff) + ', so ' + m('x = ' + raw(s.diff, 990)) + ', then cancel if you can.'); }),
    G('fraction', function () { var s = t3one(); return fmcq('Write ' + m(s.tex) + ' as a fraction in its simplest form.', s.diff, 90, [[10 * s.a + s.b, 99], [10 * s.a + s.b, 90], [10 * s.a + s.b, 100]], m('90x = ' + s.diff) + ', so ' + m('x = ' + raw(s.diff, 90)) + ', then cancel if you can.'); }),
    G('fraction', function () { var s = t3two(); return fmcq('Write ' + m(s.tex) + ' as a fraction in its simplest form.', s.diff, 900, [[10 * s.h + s.c, 999], [10 * s.h + s.c, 900], [10 * s.h + s.c, 1000]], m('900x = ' + s.diff) + ', so ' + m('x = ' + raw(s.diff, 900)) + ', then cancel if you can.'); }),
    G('meaning', function () { var s = t3(); return mcq('Which decimal is ' + m(s.tex) + '?', m('0.' + s.a + rep('' + s.b + s.c, 3) + '\\ldots'), [m('0.' + rep('' + s.a + s.b + s.c, 2) + '\\ldots'), m('0.' + s.a + s.b + rep(s.c, 4) + '\\ldots'), m('0.' + s.a + s.b + s.c)], 'The first digit appears once. Only the dotted digits repeat.'); })
  ] };

  function fx(q, correct, wrongs, why) { return mcq(q + ' The letter ' + m('x') + ' is a digit. Write it as a fraction in terms of ' + m('x') + '.', m(correct), wrongs.map(m), why); }
  var ND = [1, 2, 4, 5, 7, 8];
  B['1-3-T4'] = { title: 'Recurring decimals with algebra', items: [
    G('place-value', function () { var a = rint(2, 9); return mcq('The letter ' + m('x') + ' is a digit. What is the value of the two-digit number ' + m(a + 'x') + '?', m((10 * a) + ' + x'), [m(a + ' \\times x'), m(a + ' + x'), m('10x + ' + a)], 'The ' + m(String(a)) + ' is in the tens place and ' + m('x') + ' is in the units place.'); }),
    G('place-value', function () { var a = rint(2, 9); return mcq('The letter ' + m('x') + ' is a digit. What does the decimal ' + m(a + '.x') + ' mean?', m(a + ' + \\frac{x}{10}'), [m(a + ' \\times x'), m(a + ' + x'), m(a + ' + \\frac{x}{100}')], m('x') + ' is in the tenths place.'); }),
    G('subtract', function () { var a = rint(2, 9); return mcq(m('y = 0.' + a + '\\dot{x}') + ' where ' + m('x') + ' is a digit. What is ' + m('100y - 10y') + '?', m((9 * a) + ' + x'), [m((10 * a) + ' + x'), m(a + ' + x'), m((11 * a) + ' + x')], m('(' + (10 * a) + ' + x) - ' + a + ' = ' + (9 * a) + ' + x') + '.'); }),
    G('one-repeat', function () { var i = rint(1, 5); return fx(m('y = ' + i + '.\\dot{x}') + '.', '\\frac{' + (9 * i) + ' + x}{9}', ['\\frac{' + (10 * i) + ' + x}{9}', '\\frac{' + (10 * i) + ' + x}{10}', '\\frac{' + i + ' + x}{9}'], m('10y - y = (' + (10 * i) + ' + x) - ' + i) + ', so ' + m('9y = ' + (9 * i) + ' + x') + '.'); }),
    G('after-digit', function () { var a = rint(2, 9); return fx(m('y = 0.' + a + '\\dot{x}') + '.', '\\frac{' + (9 * a) + ' + x}{90}', ['\\frac{' + (10 * a) + ' + x}{99}', '\\frac{' + (10 * a) + ' + x}{90}', '\\frac{' + a + 'x}{90}'], m('90y = (' + (10 * a) + ' + x) - ' + a + ' = ' + (9 * a) + ' + x') + '.'); }),
    G('after-digit', function () { var a = pick(ND); return fx(m('y = 0.x\\dot{' + a + '}') + '.', '\\frac{9x + ' + a + '}{90}', ['\\frac{10x + ' + a + '}{99}', '\\frac{10x + ' + a + '}{90}', '\\frac{x + ' + a + '}{90}'], m('90y = (10x + ' + a + ') - x = 9x + ' + a) + '.'); }),
    G('two-repeat', function () { var a = rint(2, 9); return fx(m('y = 0.\\dot{' + a + '}\\dot{x}') + '.', '\\frac{' + (10 * a) + ' + x}{99}', ['\\frac{' + (9 * a) + ' + x}{90}', '\\frac{' + (10 * a) + ' + x}{100}', '\\frac{' + a + 'x}{99}'], m('100y - y = ' + (10 * a) + ' + x') + '.'); }),
    G('two-repeat', function () { var a = rint(1, 9); return fx(m('y = 0.\\dot{x}\\dot{' + a + '}') + '.', '\\frac{10x + ' + a + '}{99}', ['\\frac{9x + ' + a + '}{90}', '\\frac{10x + ' + a + '}{100}', '\\frac{x + ' + a + '}{99}'], m('99y = 10x + ' + a) + '.'); }),
    G('two-repeat', function () { var a = rint(1, 9); return fx(m('y = 0.' + a + '\\dot{x}\\dot{' + (a % 9 + 1) + '}') + '.', '\\frac{' + (99 * a + a % 9 + 1) + ' + 10x}{990}', ['\\frac{' + (100 * a + a % 9 + 1) + ' + 10x}{999}', '\\frac{' + (100 * a + a % 9 + 1) + ' + 10x}{990}', '\\frac{' + (99 * a + a % 9 + 1) + ' + 10x}{900}'], m('1000y - 10y = (' + (100 * a + a % 9 + 1) + ' + 10x) - ' + a) + ', so ' + m('990y = ' + (99 * a + a % 9 + 1) + ' + 10x') + '.'); }),
    G('subtract', function () { var a = rint(1, 9), x = rint(0, 8); return num(m('y = 0.' + a + '\\dot{x}') + ' gives ' + m('y = \\frac{' + (9 * a) + ' + x}{90}') + '. If ' + m('y = \\frac{' + (9 * a + x) + '}{90}') + ', find the digit ' + m('x') + '.', x, m((9 * a) + ' + x = ' + (9 * a + x)) + '.'); })
  ] };

  /* ---------- powers ---------- */
  function pw(b, n) { return b + '^{' + n + '}'; }
  function powQ(b, ans, wrongs, q, why) { return mcq('Write ' + m(q) + ' as a single power of ' + m(String(b)) + '.', m(pw(b, ans)), wrongs.map(function (w) { return m(pw(b, w)); }).concat([m(pw(b, ans + 1)), m(pw(b, ans - 1)), m(pw(b, ans + 2))]), why); }
  B['1-4-T1'] = { title: 'Write as a single power', items: [
    G('multiply', function () { var b = pick([2, 3, 5, 7]), x = rint(3, 9), y = rint(3, 9); return powQ(b, x + y, [x * y, Math.abs(x - y)], pw(b, x) + ' \\times ' + pw(b, y), 'Same base, so add the indices: ' + m(x + ' + ' + y + ' = ' + (x + y)) + '.'); }),
    G('multiply', function () { var b = pick([2, 3, 5, 7]), x = rint(2, 6), y = rint(2, 6); return num(m(pw(b, x) + ' \\times ' + b + ' \\times ' + pw(b, y) + ' = ' + pw(b, 'n')) + '. Find ' + m('n') + '.', x + y + 1, m(b + ' = ' + pw(b, 1)) + ', so ' + m('n = ' + x + ' + 1 + ' + y) + '.'); }),
    G('divide', function () { var b = pick([2, 3, 7, 11]), y = rint(2, 6), x = y + rint(3, 9); return powQ(b, x - y, [x + y, x * y], pw(b, x) + ' \\div ' + pw(b, y), 'Dividing, so subtract: ' + m(x + ' - ' + y + ' = ' + (x - y)) + '.'); }),
    G('divide', function () { var b = pick([2, 3, 5]), y = rint(3, 8), n = rint(2, 9); return num(m(pw(b, 'n') + ' \\div ' + pw(b, y) + ' = ' + pw(b, n)) + '. Find ' + m('n') + '.', n + y, m('n - ' + y + ' = ' + n) + '.'); }),
    G('bracket', function () { var b = pick([3, 5, 7]), x = rint(3, 8), y = rint(3, 8); return powQ(b, x * y, [x + y], '(' + pw(b, x) + ')^{' + y + '}', 'A power of a power: multiply ' + m(x + ' \\times ' + y + ' = ' + (x * y)) + '.'); }),
    G('bracket', function () { var b = pick([2, 3, 5]), x = rint(2, 6), y = rint(2, 6); return num(m('(' + pw(b, x) + ')^{n} = ' + pw(b, x * y)) + '. Find ' + m('n') + '.', y, m(x + 'n = ' + (x * y)) + '.'); }),
    G('mixed-rules', function () { var b = pick([2, 3, 5]), x = rint(4, 8), y = rint(4, 8), z = rint(2, 6); return powQ(b, x + y - z, [x * y - z, x + y + z], '\\frac{' + pw(b, x) + ' \\times ' + pw(b, y) + '}{' + pw(b, z) + '}', 'Add on the top, then take away: ' + m(x + ' + ' + y + ' - ' + z + ' = ' + (x + y - z)) + '.'); }),
    G('mixed-rules', function () { var b = pick([2, 3, 7]), x = rint(2, 4), y = rint(3, 5), z = rint(2, 5); return num(m('(' + pw(b, x) + ')^{' + y + '} \\div ' + pw(b, z) + ' = ' + pw(b, 'n')) + '. Find ' + m('n') + '.', x * y - z, m('n = ' + x + ' \\times ' + y + ' - ' + z) + '.'); }),
    G('rewrite-base', function () { var t = pick([[4, 2, 2], [8, 2, 3], [9, 3, 2], [27, 3, 3], [25, 5, 2]]), x = rint(2, 6), y = rint(2, 6); return powQ(t[1], t[2] * x + y, [x + y, t[2] + x + y], pw(t[0], x) + ' \\times ' + pw(t[1], y), m(t[0] + ' = ' + pw(t[1], t[2])) + ', so ' + m(pw(t[0], x) + ' = ' + pw(t[1], t[2] * x)) + '. Then add the indices.'); }),
    S('trap', { kind: 'mcq', q: 'Which of these can <b>not</b> be written as a single power using the index rules alone?', options: [m('2^{3} \\times 5^{4}'), m('2^{3} \\times 2^{4}'), m('5^{9} \\div 5^{4}'), m('(7^{2})^{5}')], answer: 0, why: 'The add and subtract rules need the same base. ' + m('2') + ' and ' + m('5') + ' are different.' })
  ] };

  var PR = [2, 3, 5, 7];
  function prodTex(es, primes) { var o = []; primes.forEach(function (p, i) { if (es[i] > 0) o.push(es[i] === 1 ? String(p) : pw(p, es[i])); }); return o.join(' \\times '); }
  function val(es, primes) { return primes.reduce(function (v, p, i) { return v * Math.pow(p, es[i]); }, 1); }
  function pf() { var es, n; do { es = [rint(1, 4), rint(0, 3), rint(0, 2), rint(0, 1)]; n = val(es, PR); } while (n < 40 || n > 1500 || es[1] + es[2] + es[3] === 0); return { es: es, n: n }; }
  function pfQ() {
    var s = pf(), e = s.es, t = e.slice(); t[0] += 1; var u = e.slice(); u[1] += 1; var v = e.slice(); if (v[0] > 1) v[0] -= 1; else v[0] += 2;
    return mcq('Write ' + m(String(s.n)) + ' as a product of powers of its prime factors.', m(prodTex(e, PR)), [m(prodTex(t, PR)), m(prodTex(u, PR)), m(prodTex(v, PR))], 'Divide by primes again and again: ' + m(s.n + ' = ' + prodTex(e, PR)) + '.');
  }
  B['1-4-T2'] = { title: 'Write a number as a product of its prime factors', items: [
    G('write', pfQ), G('write', pfQ), G('write', pfQ),
    G('index', function () { var s = pf(); return num('In the prime factors of ' + m(String(s.n)) + ', what is the power of ' + m('2') + '?', s.es[0], m(s.n + ' = ' + prodTex(s.es, PR)) + '.'); }),
    G('index', function () { var a = rint(2, 5), b = rint(1, 3), n = Math.pow(2, a) * Math.pow(3, b); return num(m(n + ' = 2^{a} \\times 3^{b}') + '. Find ' + m('a + b') + '.', a + b, m(n + ' = 2^{' + a + '} \\times 3^{' + b + '}') + '.'); }),
    G('largest', function () { var p = pick([11, 13, 17, 19, 23]), k = pick([12, 18, 20, 24, 30, 36]); return num('What is the largest prime factor of ' + m(String(p * k)) + '?', p, m(p * k + ' = ' + k + ' \\times ' + p) + ' and ' + m(String(p)) + ' is prime.'); }),
    G('value', function () { var s = pf(); return num('Work out the number ' + m(prodTex(s.es, PR)) + '.', s.n, 'Multiply the powers together to get ' + m(String(s.n)) + '.'); }),
    G('recognise', function () { var t = sample([2, 3, 5, 7, 11], 3), c = pick([4, 9, 15]); return mcq('Which is written as a product of <b>prime</b> factors?', m(t[0] + ' \\times ' + t[1] + ' \\times ' + t[2]), [m(t[0] + ' \\times ' + c), m(c + ' \\times ' + t[1]), m('1 \\times ' + (t[1] * t[2]))], 'Every number in the product must be prime. ' + m('1') + ' and ' + m(String(c)) + ' are not prime.'); }),
    S('recognise', { kind: 'mcq', q: 'Which number is <b>not</b> prime?', options: [m('51'), m('29'), m('31'), m('37')], answer: 0, why: m('51 = 3 \\times 17') + '.' }),
    G('method', function () { var p = pick([3, 5, 7, 11]), k = pick([2, 4, 8]), q = pick([3, 5, 13]); var n = k * p * q; return num('You are splitting ' + m(String(n)) + ' into primes. You have written ' + m(n + ' = ' + k + ' \\times ' + p + ' \\times ?') + '. What is the missing number?', q, m(n + ' \\div ' + (k * p) + ' = ' + q) + '.'); }),
    S('method', { kind: 'mcq', q: 'A question says "Write 360 as a product of powers of its prime factors. Show your working clearly." Which answer is complete?', options: ['A factor tree, then ' + m('2^{3} \\times 3^{2} \\times 5'), m('2^{3} \\times 3^{2} \\times 5') + ' with no working', 'A factor tree, then ' + m('2, 2, 2, 3, 3, 5'), 'A factor tree, then ' + m('8 \\times 9 \\times 5')], answer: 0, why: 'You need the working and the primes multiplied, with powers.' })
  ] };

  function pairHL() {
    var g, p, q;
    do { g = pick([4, 6, 8, 9, 12, 14, 15, 18, 21]); p = rint(2, 11); q = rint(2, 11); } while (gcd(p, q) > 1 || p === q);
    return { a: g * p, b: g * q, h: g, l: g * p * q };
  }
  B['1-4-T3'] = { title: 'HCF and LCM of two numbers', items: [
    G('hcf', function () { var s = pairHL(); return num('Find the highest common factor (HCF) of ' + m(String(s.a)) + ' and ' + m(String(s.b)) + '.', s.h, m(String(s.h)) + ' is the biggest number that divides both ' + m(String(s.a)) + ' and ' + m(String(s.b)) + '.'); }),
    G('hcf', function () { var s = pairHL(); return num('Find the HCF of ' + m(String(2 * s.a)) + ' and ' + m(String(2 * s.b)) + '.', 2 * s.h, 'Split both into primes and multiply the shared primes: ' + m(String(2 * s.h)) + '.'); }),
    G('lcm', function () { var s = pairHL(); return num('Find the lowest common multiple (LCM) of ' + m(String(s.a)) + ' and ' + m(String(s.b)) + '.', s.l, 'HCF is ' + m(String(s.h)) + ', and ' + m(s.a + ' \\times ' + s.b + ' \\div ' + s.h + ' = ' + s.l) + '.'); }),
    G('lcm', function () { var s = pairHL(); return num('Find the smallest number that is in both the ' + m(String(s.a)) + ' times table and the ' + m(String(s.b)) + ' times table.', s.l, 'This is the LCM: ' + m(String(s.l)) + '.'); }),
    G('word-lcm', function () { var s = pairHL(); return num('One light flashes every ' + s.a + ' seconds. Another flashes every ' + s.b + ' seconds. They flash together now. After how many seconds will they next flash together?', s.l, 'The answer is the LCM of ' + m(String(s.a)) + ' and ' + m(String(s.b)) + ', which is ' + m(String(s.l)) + '.'); }),
    G('word-hcf', function () { var s = pairHL(); return num('A shop has ' + s.a + ' red sweets and ' + s.b + ' green sweets. It makes bags that are all the same, using every sweet. What is the greatest number of bags?', s.h, 'The number of bags must divide both numbers, so it is the HCF, ' + m(String(s.h)) + '.'); }),
    G('word-hcf', function () { var s = pairHL(); return num('Two ropes are ' + s.a + ' cm and ' + s.b + ' cm long. They are cut into equal pieces with nothing left over. What is the longest possible piece, in cm?', s.h, 'The longest piece is the HCF, ' + m(String(s.h)) + '.'); }),
    G('relation', function () { var s = pairHL(); return num('Two numbers have HCF ' + m(String(s.h)) + ' and LCM ' + m(String(s.l)) + '. One number is ' + m(String(s.a)) + '. Find the other number.', s.b, m(s.h + ' \\times ' + s.l + ' \\div ' + s.a + ' = ' + s.b) + '.'); }),
    G('relation', function () { var s = pairHL(); return mcq('Which pair of numbers has HCF ' + m(String(s.h)) + ' and LCM ' + m(String(s.l)) + '?', m(s.a + ',\\ ' + s.b), [m(s.h + ',\\ ' + (2 * s.l)), m((2 * s.a) + ',\\ ' + (2 * s.b)), m(s.h + ',\\ ' + (s.l + s.h))], 'The HCF divides both, and both divide the LCM. Check ' + m(String(s.a)) + ' and ' + m(String(s.b)) + '.'); }),
    S('words', { kind: 'mcq', q: 'What does "highest common factor" mean?', options: ['The biggest number that divides both numbers', 'The smallest number that both numbers divide', 'The two numbers multiplied together', 'The bigger of the two numbers'], answer: 0, why: 'A factor divides a number exactly. Common means it works for both.' })
  ] };

  var P3 = [2, 3, 5, 7];
  function pairPF() {
    var a, b;
    do { a = [rint(1, 5), rint(1, 5), rint(0, 3), rint(0, 3)]; b = [rint(1, 5), rint(1, 5), rint(0, 3), rint(0, 3)]; }
    while (a[0] === b[0] || a[1] === b[1] || (a[2] > 0) === (b[2] > 0) && (a[3] > 0) === (b[3] > 0));
    return { a: a, b: b, lo: a.map(function (x, i) { return Math.min(x, b[i]); }), hi: a.map(function (x, i) { return Math.max(x, b[i]); }), sum: a.map(function (x, i) { return x + b[i]; }) };
  }
  function ab(s) { return m('A = ' + prodTex(s.a, P3)) + ' and ' + m('B = ' + prodTex(s.b, P3)) + '. '; }
  function hlQ(isH) {
    var s = pairPF(), prod = function (e) { return m(prodTex(e, P3)); };
    var mix = s.hi.map(function (x, i) { return s.lo[i] > 0 ? s.lo[i] : x; });
    var only = s.lo.map(function (x, i) { return x > 0 ? s.hi[i] : 0; });
    return mcq(ab(s) + 'Find the ' + (isH ? 'HCF' : 'LCM') + ' of ' + m('A') + ' and ' + m('B') + ' as a product of powers.', prod(isH ? s.lo : s.hi),
      isH ? [prod(s.hi), prod(only), prod(mix), prod(s.sum)] : [prod(s.lo), prod(s.sum), prod(only), prod(mix)],
      isH ? 'HCF: primes in both numbers, each at its lowest power.' : 'LCM: every prime from either number, each at its highest power.');
  }
  B['1-4-T4'] = { title: 'HCF and LCM given the prime-factor form', items: [
    G('hcf', function () { return hlQ(true); }), G('hcf', function () { return hlQ(true); }),
    G('lcm', function () { return hlQ(false); }), G('lcm', function () { return hlQ(false); }),
    G('one-prime', function () { var x = rint(2, 8), y = x + rint(1, 5), f = pick([true, false]); return num(m('A = 3^{' + x + '} \\times 5') + ' and ' + m('B = 3^{' + y + '} \\times 7') + '. What is the power of ' + m('3') + ' in the ' + (f ? 'HCF' : 'LCM') + '?', f ? x : y, f ? 'The HCF takes the lower power, ' + m(String(x)) + '.' : 'The LCM takes the higher power, ' + m(String(y)) + '.'); }),
    G('unknown-index', function () { var n = rint(2, 6), big = n + rint(1, 4); return num(m('A = 2^{n} \\times 3^{5}') + ' and ' + m('B = 2^{' + big + '} \\times 3^{2}') + '. The HCF of ' + m('A') + ' and ' + m('B') + ' is ' + m('2^{' + n + '} \\times 3^{2}') + '. Find ' + m('n') + '.', n, 'The HCF shows the lower power of ' + m('2') + ', so ' + m('n = ' + n) + '.'); }),
    G('unknown-index', function () { var k = rint(5, 9), low = rint(1, 4); return num(m('A = 5^{' + low + '} \\times 7') + ' and ' + m('B = 5^{k} \\times 11') + '. The LCM of ' + m('A') + ' and ' + m('B') + ' is ' + m('5^{' + k + '} \\times 7 \\times 11') + '. Find ' + m('k') + '.', k, 'The LCM shows the higher power of ' + m('5') + ', so ' + m('k = ' + k) + '.'); }),
    G('unknown-index', function () { var a = rint(2, 5), b = rint(2, 5); return num('The HCF of ' + m('2^{a} \\times 3^{7}') + ' and ' + m('2^{8} \\times 3^{b}') + ' is ' + m('2^{' + a + '} \\times 3^{' + b + '}') + '. Find ' + m('a + b') + '.', a + b, 'Each HCF power is the lower one, so ' + m('a = ' + a) + ' and ' + m('b = ' + b) + '.'); }),
    G('value', function () { var x = rint(1, 3), y = rint(1, 2); return num(m('A = 2^{' + (x + 2) + '} \\times 3^{' + y + '}') + ' and ' + m('B = 2^{' + x + '} \\times 3^{' + (y + 1) + '} \\times 5') + '. Work out the HCF as a number.', Math.pow(2, x) * Math.pow(3, y), 'HCF ' + m('= 2^{' + x + '} \\times 3^{' + y + '} = ' + (Math.pow(2, x) * Math.pow(3, y))) + '.'); }),
    S('method', { kind: 'mcq', q: 'You have two numbers written as products of prime powers. How do you find the LCM?', options: ['Take every prime, each at its highest power', 'Take shared primes, each at its lowest power', 'Add all the indices', 'Multiply all the indices'], answer: 0, why: 'You choose powers. You do not add them.' }),
    G('value', function () { var x = rint(2, 4); return num(m('A = 2^{' + x + '} \\times 3') + ' and ' + m('B = 2 \\times 5') + '. Work out the LCM as a number.', Math.pow(2, x) * 15, 'LCM ' + m('= 2^{' + x + '} \\times 3 \\times 5 = ' + (Math.pow(2, x) * 15)) + '.'); })
  ] };

  var ROOTS = [[4, 2], [9, 3], [16, 4], [25, 5], [36, 6], [49, 7], [64, 8], [81, 9], [100, 10]];
  B['1-4-T5'] = { title: 'Zero, negative and fractional indices', items: [
    G('zero', function () { var a = rint(3, 99), b = rint(2, 9); return num('Work out ' + m(a + '^{0} + ' + b + '^{1}') + '.', 1 + b, m(a + '^{0} = 1') + ' and ' + m(b + '^{1} = ' + b) + '.'); }),
    G('negative', function () { var t = pick([[2, 1], [2, 2], [2, 3], [4, 1], [4, 2], [5, 1], [5, 2], [10, 1], [10, 2], [10, 3]]), v = Math.pow(t[0], t[1]); return num('Write ' + m(t[0] + '^{-' + t[1] + '}') + ' as a decimal.', 1 / v, m(t[0] + '^{-' + t[1] + '} = ' + raw(1, v) + ' = ' + (1 / v)) + '.'); }),
    G('negative', function () { var b = pick([3, 6, 7, 9]), n = 2, v = Math.pow(b, n); return mcq('What is the value of ' + m(b + '^{-' + n + '}') + '?', m(raw(1, v)), [m('-' + v), m('-' + (b * n)), m(raw(1, b * n))], 'A negative power means one over: ' + m(raw(1, b + '^{2}') + ' = ' + raw(1, v)) + '.'); }),
    G('root', function () { var t = pick(ROOTS); return num('Work out ' + m(t[0] + '^{\\frac{1}{2}}') + '.', t[1], 'The power ' + m('\\frac{1}{2}') + ' means square root: ' + m('\\sqrt{' + t[0] + '} = ' + t[1]) + '.'); }),
    G('root', function () { var t = pick([[8, 3, 2], [27, 3, 3], [64, 3, 4], [125, 3, 5], [1000, 3, 10], [16, 4, 2], [81, 4, 3], [32, 5, 2]]); return num('Work out ' + m(t[0] + '^{\\frac{1}{' + t[1] + '}}') + '.', t[2], m(t[2] + '^{' + t[1] + '} = ' + t[0]) + '.'); }),
    G('root-power', function () { var t = pick([[8, 3, 2, 2], [27, 3, 2, 3], [16, 4, 3, 2], [25, 2, 3, 5], [32, 5, 3, 2], [64, 3, 2, 4], [81, 4, 3, 3], [9, 2, 3, 3]]); var v = Math.pow(t[3], t[2]); return num('Work out ' + m(t[0] + '^{\\frac{' + t[2] + '}{' + t[1] + '}}') + '.', v, 'Root first to get ' + m(String(t[3])) + ', then the power: ' + m(t[3] + '^{' + t[2] + '} = ' + v) + '.'); }),
    G('negative-fraction', function () { var t = pick([[8, 3, 2, 2], [27, 3, 2, 3], [16, 4, 3, 2], [25, 2, 3, 5], [64, 3, 2, 4], [9, 2, 3, 3]]); var v = Math.pow(t[3], t[2]); return mcq('Work out ' + m(t[0] + '^{-\\frac{' + t[2] + '}{' + t[1] + '}}') + '.', m(raw(1, v)), [m(String(v)), m('-' + v), m(raw(1, t[3] * t[2])), m(raw(1, v + 1))], 'Root, then power, then flip: ' + m(raw(1, v)) + '.'); }),
    G('negative-fraction', function () { var p = sample([2, 3, 5, 7], 2), a = p[0], b = p[1]; return mcq('Work out ' + m('\\left(' + raw(a * a, b * b) + '\\right)^{-\\frac{1}{2}}') + '.', m(raw(b, a)), [m(raw(a, b)), m('-' + raw(a, b)), m(raw(b * b, a * a))], 'Square root gives ' + m(raw(a, b)) + ', then the minus flips it.'); }),
    G('find-n', function () { var b = pick([2, 3, 5]), k = rint(2, 4), v = Math.pow(b, k); return num(m(raw(1, v) + ' = ' + b + '^{n}') + '. Find ' + m('n') + '.', -k, m(v + ' = ' + b + '^{' + k + '}') + ', and one over it has index ' + m('-' + k) + '.'); }),
    G('find-n', function () { var b = pick([2, 3, 5, 7]), t = pick([[2, '\\sqrt{' + b + '}'], [3, '\\sqrt[3]{' + b + '}']]); return mcq(m(t[1] + ' = ' + b + '^{n}') + '. What is ' + m('n') + '?', m(raw(1, t[0])), [m(String(t[0])), m('-' + t[0]), m('-' + raw(1, t[0]))], 'A root is a fraction power: ' + m(t[1] + ' = ' + b + '^{' + raw(1, t[0]) + '}') + '.'); })
  ] };

  B['1-4-T6'] = { title: 'Find the index from an equation', items: [
    G('same-base', function () { var t = pick([[2, 4, 2], [2, 8, 3], [2, 16, 4], [2, 32, 5], [3, 9, 2], [3, 27, 3], [3, 81, 4], [5, 25, 2], [5, 125, 3]]), k = rint(2, 6); return num(m(t[0] + '^{x} = ' + t[1] + '^{' + k + '}') + '. Find ' + m('x') + '.', t[2] * k, m(t[1] + ' = ' + t[0] + '^{' + t[2] + '}') + ', so ' + m('x = ' + t[2] + ' \\times ' + k) + '.'); }),
    G('same-base', function () { var t = pick([[4, 8, 1.5], [4, 32, 2.5], [9, 27, 1.5], [16, 32, 1.25], [16, 8, 0.75], [25, 125, 1.5], [4, 2, 0.5], [9, 3, 0.5]]); return num('Find ' + m('x') + ' when ' + m(t[0] + '^{x} = ' + t[1]) + '.', t[2], 'Write both with the same base, then make the indices equal: ' + m('x = ' + t[2]) + '.'); }),
    G('reciprocal', function () { var t = pick([[2, 2], [2, 3], [2, 5], [3, 2], [3, 4], [5, 2], [7, 2]]), v = Math.pow(t[0], t[1]); return num(m(t[0] + '^{x} = ' + raw(1, v)) + '. Find ' + m('x') + '.', -t[1], m(raw(1, v) + ' = ' + t[0] + '^{-' + t[1] + '}') + '.'); }),
    G('reciprocal', function () { var b = pick([2, 3, 5]), k = rint(2, 5), c = rint(1, 6); return num(m(b + '^{x + ' + c + '} = \\left(' + raw(1, b) + '\\right)^{' + k + '}') + '. Find ' + m('x') + '.', -k - c, m('x + ' + c + ' = -' + k) + '.'); }),
    G('root', function () { var b = pick([2, 3, 5, 7]), k = pick([3, 5, 7, 9]); return num(m(b + '^{x} = (\\sqrt{' + b + '})^{' + k + '}') + '. Find ' + m('x') + '.', k / 2, m('\\sqrt{' + b + '} = ' + b + '^{\\frac{1}{2}}') + ', so ' + m('x = ' + (k / 2)) + '.'); }),
    G('root', function () { var b = pick([2, 3, 5]), k = rint(2, 6); return num(m(b + '^{x} = ' + b + '^{' + k + '} \\times \\sqrt{' + b + '}') + '. Find ' + m('x') + '.', k + 0.5, m('x = ' + k + ' + \\frac{1}{2}') + '.'); }),
    G('index-rules', function () { var b = pick([3, 7, 11]), x = rint(2, 6), y = rint(2, 5), z = rint(2, 9); return num(m('(' + b + '^{-' + x + '})^{' + y + '} \\div ' + b + '^{' + z + '} = ' + b + '^{n}') + '. Find ' + m('n') + '.', -x * y - z, m('n = -' + x + ' \\times ' + y + ' - ' + z) + '.'); }),
    G('index-rules', function () { var b = pick([2, 5, 7]), p = rint(2, 5), n = rint(2, 9), q = rint(2, 6); return num(m(b + '^{n} \\times ' + b + '^{' + p + '} = ' + b + '^{' + (n + p + q) + '} \\div ' + b + '^{' + q + '}') + '. Find ' + m('n') + '.', n, m('n + ' + p + ' = ' + (n + p + q) + ' - ' + q) + '.'); }),
    G('linear-index', function () { var b = pick([2, 3, 5]), x = rint(2, 7), a = rint(2, 4), c = rint(1, 5); return num(m(b + '^{' + a + 'x - ' + c + '} = ' + b + '^{' + (a * x - c) + '}') + '. Find ' + m('x') + '.', x, 'Same base, so ' + m(a + 'x - ' + c + ' = ' + (a * x - c)) + '.'); }),
    G('linear-index', function () { var x = rint(2, 6), c = rint(1, 4), t = pick([[2, 4, 2], [3, 9, 2], [2, 8, 3], [3, 27, 3]]), r = t[2] * x - c; return num(m(t[1] + '^{x} = ' + t[0] + '^{' + r + '} \\times ' + t[0] + '^{' + c + '}') + '. Find ' + m('x') + '.', x, m(t[2] + 'x = ' + r + ' + ' + c) + '.'); })
  ] };

  /* ---------- surds ---------- */
  var SF = [2, 3, 5, 6, 7, 10, 11];
  function sq(n) { return '\\sqrt{' + n + '}'; }
  function sterm(k, n) { if (k === 0) return '0'; return (k === 1 ? '' : k === -1 ? '-' : k) + sq(n); }
  function surd(a, b, n) { if (!b) return String(a); if (!a) return sterm(b, n); return a + (b > 0 ? ' + ' : ' - ') + sterm(Math.abs(b), n); }
  function smcq(q, a, b, n, cands, why) {
    var list = cands.concat([[a + 1, b], [a, b + 1], [a - 1, b], [a, b - 1]]);
    return mcq(q, m(surd(a, b, n)), list.map(function (c) { return m(surd(c[0], c[1], n)); }), why);
  }
  function simpQ() {
    var k = rint(2, 9), n = pick(SF);
    return mcq('Simplify ' + m(sq(k * k * n)) + '.', m(sterm(k, n)), [m(sterm(k * k, n)), m(sterm(n, k)), m(sterm(k + 1, n)), m(sterm(k - 1, n)), m(sterm(k, 2 * n))], m(sq(k * k * n) + ' = ' + sq(k * k) + ' \\times ' + sq(n) + ' = ' + sterm(k, n)) + '.');
  }
  B['1-4-T7'] = { title: 'Simplify a surd', items: [
    G('simplify', simpQ), G('simplify', simpQ),
    G('simplify', function () { var k = rint(2, 10), n = pick(SF); return num(m(sq(k * k * n) + ' = k' + sq(n)) + '. Find ' + m('k') + '.', k, m((k * k * n) + ' = ' + (k * k) + ' \\times ' + n) + '.'); }),
    G('square-factor', function () { var k = pick([3, 4, 5, 6]), n = pick([2, 3, 5, 7]), N = k * k * n; return num('What is the biggest square number that divides ' + m(String(N)) + ' exactly?', k * k, m(N + ' = ' + (k * k) + ' \\times ' + n) + '.'); }),
    G('add', function () { var a = rint(2, 5), b = rint(2, 5), n = pick([2, 3, 5, 7]), f = pick([1, -1]); if (f < 0 && a <= b) a = b + rint(1, 3); var r = a + f * b; return mcq('Simplify ' + m(sq(a * a * n) + (f > 0 ? ' + ' : ' - ') + sq(b * b * n)) + '.', m(sterm(r, n)), [m(sq(a * a * n + f * b * b * n)), m(sterm(a * a + f * b * b, n)), m(sterm(r, 2 * n)), m(sterm(r + 1, n))], m(sterm(a, n) + (f > 0 ? ' + ' : ' - ') + sterm(b, n) + ' = ' + sterm(r, n)) + '.'); }),
    G('add', function () { var a = rint(2, 6), b = rint(2, 6), n = pick([2, 3, 5]); return num(m(sq(a * a * n) + ' + ' + sq(b * b * n) + ' = k' + sq(n)) + '. Find ' + m('k') + '.', a + b, m(sterm(a, n) + ' + ' + sterm(b, n)) + '.'); }),
    G('multiply', function () { var n = pick([2, 3, 5]), a = rint(2, 5), b = rint(1, 3); return num('Work out ' + m(sq(a * a * n) + ' \\times ' + sq(b * b * n)) + '.', a * b * n, m(sq(a * a * b * b * n * n) + ' = ' + (a * b * n)) + '.'); }),
    G('divide', function () { var k = rint(2, 9), n = pick([2, 3, 5, 7]); return num('Work out ' + m('\\frac{' + sq(k * k * n) + '}{' + sq(n) + '}') + '.', k, m(sq(k * k) + ' = ' + k) + '.'); }),
    G('reverse', function () { var k = rint(2, 9), n = pick(SF); return num(m(sterm(k, n) + ' = ' + sq('N')) + '. Find ' + m('N') + '.', k * k * n, m(k + '^{2} \\times ' + n + ' = ' + (k * k * n)) + '.'); }),
    G('collect', function () { var a = rint(2, 9), k = rint(2, 6), j = rint(2, 6), n = pick([2, 3]); return smcq('Write ' + m(a + ' + ' + sq(k * k * n) + ' + ' + sq(j * j * n)) + ' in the form ' + m('a + b' + sq(n)) + '.', a, k + j, n, [[a + k + j, 0 + 1], [a, k * j], [a, k * k + j * j]], m(a + ' + ' + sterm(k, n) + ' + ' + sterm(j, n)) + '.'); })
  ] };

  B['1-4-T8'] = { title: 'Expand brackets containing surds', items: [
    G('single', function () { var n = pick([2, 3, 5, 7]), a = rint(2, 9); return smcq('Expand ' + m(sq(n) + '(' + a + ' + ' + sq(n) + ')') + '.', n, a, n, [[1, a], [0, a + 1], [n * n, a]], m(sq(n) + ' \\times ' + sq(n) + ' = ' + n) + '.'); }),
    G('two-brackets', function () { var n = pick([2, 3, 5, 7]), a = rint(1, 7), b = rint(1, 7); return smcq('Expand and simplify ' + m('(' + a + ' + ' + sq(n) + ')(' + b + ' + ' + sq(n) + ')') + '.', a * b + n, a + b, n, [[a * b, a + b], [a * b + n, a * b], [a * b + n * n, a + b]], m((a * b) + ' + ' + sterm(a, n) + ' + ' + sterm(b, n) + ' + ' + n) + '.'); }),
    G('two-brackets', function () { var n = pick([2, 3, 5, 7]), a = rint(2, 8), b; do { b = rint(1, 8); } while (a === b); return smcq('Expand and simplify ' + m('(' + a + ' + ' + sq(n) + ')(' + b + ' - ' + sq(n) + ')') + '.', a * b - n, b - a, n, [[a * b + n, b - a], [a * b - n, a + b], [a * b - n, a - b]], m((a * b) + ' - ' + sterm(a, n) + ' + ' + sterm(b, n) + ' - ' + n) + '.'); }),
    G('square', function () { var n = pick([2, 3, 5, 7]), a = rint(1, 8), f = pick([1, -1]); return smcq('Expand and simplify ' + m('(' + a + (f > 0 ? ' + ' : ' - ') + sq(n) + ')^{2}') + '.', a * a + n, 2 * a * f, n, [[a * a + n, 0], [a * a - n, 2 * a * f], [a * a + n, a * f]], 'Keep the middle terms: ' + m(surd(a * a + n, 2 * a * f, n)) + '.'); }),
    G('square', function () { var p = sample([2, 3, 5, 7], 2); return mcq('Expand and simplify ' + m('(' + sq(p[0]) + ' + ' + sq(p[1]) + ')^{2}') + '.', m((p[0] + p[1]) + ' + 2' + sq(p[0] * p[1])), [m(String(p[0] + p[1])), m((p[0] + p[1]) + ' + ' + sq(p[0] * p[1])), m((p[0] * p[1]) + ' + 2' + sq(p[0] + p[1]))], m(p[0] + ' + ' + p[1]) + ' plus two middle terms ' + m(sq(p[0] * p[1])) + '.'); }),
    G('difference', function () { var n = pick([2, 3, 5, 7, 11]), a = rint(4, 12); return num('Work out ' + m('(' + a + ' + ' + sq(n) + ')(' + a + ' - ' + sq(n) + ')') + '.', a * a - n, 'The surd terms cancel: ' + m((a * a) + ' - ' + n + ' = ' + (a * a - n)) + '.'); }),
    G('difference', function () { var n = pick([8, 12, 18, 20]), a = rint(2, 6); return num(m('a = ' + sq(n) + ' + ' + a) + ' and ' + m('b = ' + sq(n) + ' - ' + a) + '. Work out ' + m('ab') + '.', n - a * a, m('ab = ' + n + ' - ' + (a * a) + ' = ' + (n - a * a)) + '.'); }),
    G('letters', function () { var k = pick([2, 3]), n = pick([2, 3, 5]), a = rint(1, 6); return mcq(m('a = ' + sq(k * k * n) + ' + ' + a) + ' and ' + m('b = ' + sq(k * k * n) + ' - ' + a) + '. Find ' + m('a + b') + '.', m(sterm(2 * k, n)), [m(String(2 * a)), m(sterm(k, n)), m(sterm(2 * k, n) + ' + ' + (2 * a))], 'The ' + m(String(a)) + ' and ' + m('-' + a) + ' cancel: ' + m('2' + sq(k * k * n) + ' = ' + sterm(2 * k, n)) + '.'); }),
    G('simplify-after', function () { var k = pick([2, 3, 4]), n = pick([2, 3, 5]), a = rint(2, 9); return num(m(a + ' \\times ' + sq(k * k * n) + ' = c' + sq(n)) + '. Find ' + m('c') + '.', a * k, m(sq(k * k * n) + ' = ' + sterm(k, n)) + ', then ' + m(a + ' \\times ' + k + ' = ' + (a * k)) + '.'); }),
    G('two-brackets', function () { var n = pick([2, 3, 5]), a = rint(2, 4), b = rint(2, 6), c = rint(1, 5); return smcq('Expand and simplify ' + m('(' + a + sq(n) + ' + ' + b + ')(' + sq(n) + ' + ' + c + ')') + '.', a * n + b * c, a * c + b, n, [[a + b * c, a * c + b], [b * c, a * c + b], [a * n + b * c, a * c]], m((a * n) + ' + ' + sterm(a * c, n) + ' + ' + sterm(b, n) + ' + ' + (b * c)) + '.'); })
  ] };

  function ratSimple() { var n = pick([2, 3, 5, 7]), k = rint(2, 6), top = k * n; return mcq('Rationalise the denominator of ' + m('\\frac{' + top + '}{' + sq(n) + '}') + ' and simplify.', m(sterm(k, n)), [m(sterm(top, n)), m(String(k)), m('\\frac{' + sq(n) + '}{' + k + '}')], m('\\frac{' + top + sq(n) + '}{' + n + '} = ' + sterm(k, n)) + '.'); }
  function conj() { var t = pick([[2, 7], [2, 3], [3, 7], [3, 5], [3, 2], [4, 11], [4, 13], [4, 14], [5, 23], [3, 6], [2, 2]]); return { b: t[0], n: t[1], d: t[0] * t[0] - t[1] }; }
  function ratConj(f) {
    var s = conj(), k = rint(2, 6), top = k * s.d;
    var sign = f > 0 ? ' + ' : ' - ';
    return smcq('Rationalise the denominator of ' + m('\\frac{' + top + '}{' + s.b + sign + sq(s.n) + '}') + ' and simplify.', k * s.b, -f * k, s.n, [[k * s.b, f * k], [top * s.b, -f * top], [k * s.b, -f * 1]],
      'Multiply top and bottom by ' + m(s.b + (f > 0 ? ' - ' : ' + ') + sq(s.n)) + '. The bottom becomes ' + m(String(s.d)) + '.');
  }
  B['1-4-T9'] = { title: 'Rationalise the denominator', items: [
    G('single-surd', ratSimple), G('single-surd', ratSimple),
    G('single-surd', function () { var n = pick([3, 5, 7, 11]), a = rint(1, 2); return mcq('Rationalise the denominator of ' + m('\\frac{' + a + '}{' + sq(n) + '}') + '.', m('\\frac{' + sterm(a, n) + '}{' + n + '}'), [m('\\frac{' + a + '}{' + n + '}'), m(sterm(a, n)), m('\\frac{' + sterm(a, n) + '}{' + (n * n) + '}')], 'Multiply top and bottom by ' + m(sq(n)) + '.'); }),
    G('multiplier', function () { var s = conj(), f = pick([1, -1]), a = rint(2, 9); return mcq('To rationalise ' + m('\\frac{' + a + '}{' + s.b + (f > 0 ? ' + ' : ' - ') + sq(s.n) + '}') + ', what do you multiply the top and bottom by?', m(s.b + (f > 0 ? ' - ' : ' + ') + sq(s.n)), [m(s.b + (f > 0 ? ' + ' : ' - ') + sq(s.n)), m(sq(s.n)), m(String(s.b))], 'Use the same two terms with the middle sign changed.'); }),
    G('bottom', function () { var s = conj(); return num('Work out ' + m('(' + s.b + ' - ' + sq(s.n) + ')(' + s.b + ' + ' + sq(s.n) + ')') + '.', s.d, m((s.b * s.b) + ' - ' + s.n + ' = ' + s.d) + '.'); }),
    G('bottom', function () { var p = sample([2, 3, 5, 7, 11, 13], 2); return num('Work out ' + m('(' + sq(p[0]) + ' + ' + sq(p[1]) + ')(' + sq(p[0]) + ' - ' + sq(p[1]) + ')') + '.', p[0] - p[1], 'The surd terms cancel: ' + m(p[0] + ' - ' + p[1] + ' = ' + (p[0] - p[1])) + '.'); }),
    G('conjugate', function () { return ratConj(1); }), G('conjugate', function () { return ratConj(-1); }),
    G('conjugate', function () { var t = pick([[2, 3], [3, 7], [3, 5], [2, 2], [4, 14]]), b = t[0], n = t[1], den = b * b - n, c = den * rint(1, 3) - b; while (c <= 0) c += den; var A = (c * b + n) / den, C = (c + b) / den; return smcq('Rationalise the denominator of ' + m('\\frac{' + c + ' + ' + sq(n) + '}{' + b + ' - ' + sq(n) + '}') + ' and simplify.', A, C, n, [[A, -C], [c * b + n, c + b], [c * b - n, c - b]], 'Multiply top and bottom by ' + m(b + ' + ' + sq(n)) + '. The bottom becomes ' + m(String(den)) + ', then divide every term by it.'); }),
    S('method', { kind: 'mcq', q: 'After multiplying top and bottom, you get ' + m('\\frac{18 + 6\\sqrt{7}}{2}') + '. What is the simplest form?', options: [m('9 + 3\\sqrt{7}'), m('9 + 6\\sqrt{7}'), m('18 + 3\\sqrt{7}'), m('12\\sqrt{7}')], answer: 0, why: 'Divide every term on the top by ' + m('2') + '.' })
  ] };

  B['1-4-T10'] = { title: 'Find the integers in a given surd form', items: [
    G('expand-ab', function () { var n = pick([2, 3, 5, 7]), a = rint(1, 7), b = rint(1, 7); return num(m('(' + a + ' + ' + sq(n) + ')(' + b + ' + ' + sq(n) + ') = p + q' + sq(n)) + ' where ' + m('p') + ' and ' + m('q') + ' are integers. Find ' + m('p') + '.', a * b + n, 'Numbers without a root: ' + m((a * b) + ' + ' + n + ' = ' + (a * b + n)) + '.'); }),
    G('expand-ab', function () { var n = pick([2, 3, 5, 7]), a = rint(2, 9), b = rint(2, 9); return num(m('(' + a + ' + ' + sq(n) + ')(' + b + ' - ' + sq(n) + ') = p + q' + sq(n)) + ' where ' + m('p') + ' and ' + m('q') + ' are integers. Find ' + m('q') + '.', b - a, 'Surd terms: ' + m(sterm(b, n) + ' - ' + sterm(a, n)) + ', so ' + m('q = ' + (b - a)) + '.'); }),
    G('square', function () { var n = pick([2, 3, 5, 7]), a = rint(1, 6), b = rint(2, 4); return num(m('(' + a + ' + ' + b + sq(n) + ')^{2} = p + q' + sq(n)) + '. Find ' + m('p') + '.', a * a + b * b * n, m('p = ' + (a * a) + ' + ' + (b * b) + ' \\times ' + n + ' = ' + (a * a + b * b * n)) + '.'); }),
    G('square', function () { var n = pick([2, 3, 5, 7]), a = rint(2, 9), b = rint(2, 5); return num(m('(' + a + ' - ' + b + sq(n) + ')^{2} = p + q' + sq(n)) + '. Find ' + m('q') + '.', -2 * a * b, 'The two middle terms give ' + m('q = -2 \\times ' + a + ' \\times ' + b + ' = -' + (2 * a * b)) + '.'); }),
    G('unknown-x', function () { var x = pick([5, 7, 11, 13, 17, 19]), a = rint(2, 6), b = rint(2, 6), c = x + a * b; return num(m('(\\sqrt{x} + ' + a + ')(\\sqrt{x} + ' + b + ') = y\\sqrt{x} + ' + c) + ' where ' + m('x') + ' is prime. Find ' + m('x') + '.', x, 'Numbers without a root: ' + m('x + ' + (a * b) + ' = ' + c) + '.'); }),
    G('unknown-x', function () { var a = rint(2, 9), b; do { b = rint(2, 9); } while (a === b); var x = pick([5, 7, 11, 13, 17, 19, 23]), c = x - a * b; return num(m('(\\sqrt{x} + ' + a + ')(\\sqrt{x} - ' + b + ') = y\\sqrt{x}' + (c < 0 ? ' - ' + (-c) : c > 0 ? ' + ' + c : '')) + ' where ' + m('x') + ' is prime. Find ' + m('x') + '.', x, 'Numbers without a root: ' + m('x - ' + (a * b) + ' = ' + c) + '.'); }),
    G('unknown-y', function () { var a = rint(2, 9), b; do { b = rint(2, 9); } while (a === b); return num(m('(\\sqrt{x} + ' + a + ')(\\sqrt{x} - ' + b + ') = y\\sqrt{x} + k') + ' where ' + m('x') + ' is prime. Find ' + m('y') + '.', a - b, 'The ' + m('\\sqrt{x}') + ' terms give ' + m('y = ' + a + ' - ' + b + ' = ' + (a - b)) + '.'); }),
    G('match', function () { var n = pick([2, 3, 5]), a = rint(2, 6), b = rint(2, 6); return num(m(sq(a * a * n) + ' + ' + sq(b * b * n) + ' = k' + sq(n)) + ' where ' + m('k') + ' is an integer. Find ' + m('k') + '.', a + b, m(sterm(a, n) + ' + ' + sterm(b, n)) + '.'); }),
    S('rule', { kind: 'mcq', q: 'Here ' + m('x') + ' is a positive number. What is ' + m('\\sqrt{x} \\times \\sqrt{x}') + '?', options: [m('x'), m('x^{2}'), m('\\sqrt{x}'), m('2\\sqrt{x}')], answer: 0, why: 'A square root times itself gives the number inside.' }),
    G('rule', function () { var a = rint(2, 9); return mcq('Expand ' + m('(\\sqrt{x} + ' + a + ')^{2}') + '.', m('x + ' + (2 * a) + '\\sqrt{x} + ' + (a * a)), [m('x + ' + (a * a)), m('x + ' + a + '\\sqrt{x} + ' + (a * a)), m('x^{2} + ' + (2 * a) + '\\sqrt{x} + ' + (a * a))], 'Two brackets give four terms. The two middle ones are the same.'); })
  ] };

  B['1-4-T11'] = { title: 'Index equations with algebra', items: [
    G('rewrite', function () { var t = pick([[18, 1, 2], [12, 2, 1], [6, 1, 1], [24, 3, 1], [54, 1, 3], [72, 3, 2]]), k = rint(2, 5); return mcq('Write ' + m(t[0] + '^{' + k + 'n}') + ' using powers of ' + m('2') + ' and ' + m('3') + '.', m('2^{' + (t[1] * k) + 'n} \\times 3^{' + (t[2] * k) + 'n}'), [m('2^{' + k + 'n} \\times 3^{' + k + 'n + 2}'), m('2^{' + (t[2] * k) + 'n} \\times 3^{' + (t[1] * k + 1) + 'n}'), m('2^{' + (t[1] + k) + 'n} \\times 3^{' + (t[2] + k) + 'n}'), m('6^{' + (k + 1) + 'n}')], m(t[0] + ' = ' + prodTex([t[1], t[2]], [2, 3])) + ', and the outside power multiplies each index.'); }),
    G('rewrite', function () { var k = rint(2, 6); return num(m('18^{' + k + 'n} = 2^{' + k + 'n} \\times 3^{cn}') + '. Find ' + m('c') + '.', 2 * k, m('18 = 2 \\times 3^{2}') + ', so the index of ' + m('3') + ' is ' + m('2 \\times ' + k + 'n') + '.'); }),
    G('one-base', function () { var n = rint(2, 8), a = rint(2, 5), b = rint(1, 4), c = a * n + 2 * (n + b); return num(m('2^{' + a + 'n} \\times 4^{n + ' + b + '} = 2^{' + c + '}') + '. Find ' + m('n') + '.', n, m(a + 'n + 2(n + ' + b + ') = ' + c) + ', so ' + m('n = ' + n) + '.'); }),
    G('one-base', function () { var n = rint(3, 9), b = rint(1, 2), c = 3 * n - 2 * (n - b); return num(m('\\frac{27^{n}}{9^{n - ' + b + '}} = 3^{' + c + '}') + '. Find ' + m('n') + '.', n, m('3n - 2(n - ' + b + ') = ' + c) + ', so ' + m('n = ' + n) + '.'); }),
    G('one-base', function () { var b = rint(1, 4), c = rint(1, 5), n = 2 * b + c; return num(m('8^{n} = 4^{n + ' + b + '} \\times 2^{' + c + '}') + '. Find ' + m('n') + '.', n, m('3n = 2(n + ' + b + ') + ' + c) + ', so ' + m('n = ' + n) + '.'); }),
    G('two-primes', function () { var a = rint(1, 5), b = rint(1, 5); return num(m('12^{a} \\times 18^{b} = 2^{' + (2 * a + b) + '} \\times 3^{' + (a + 2 * b) + '}') + '. Find ' + m('a') + '.', a, 'Match the indices: ' + m('2a + b = ' + (2 * a + b)) + ' and ' + m('a + 2b = ' + (a + 2 * b)) + '.'); }),
    G('two-primes', function () { var n = rint(2, 7), k = rint(2, 5); return num(m('6^{n} \\times 3^{' + k + '} = 2^{' + n + '} \\times 3^{m}') + ' and ' + m('m = ' + (n + k)) + '. Find ' + m('n') + '.', n, 'The index of ' + m('3') + ' is ' + m('n + ' + k + ' = ' + (n + k)) + '.'); }),
    G('quadratic', function () { var p = rint(2, 6), q = rint(1, 5), s = p - q, pr = p * q; var rhs = (s === 0 ? '' : s === 1 ? 'n + ' : s === -1 ? '-n + ' : s + 'n + ') + pr; return num(m('2^{n^{2}} = 2^{' + rhs + '}') + '. Find the <b>positive</b> value of ' + m('n') + '.', p, 'Solve ' + m('n^{2} = ' + rhs) + '. The values are ' + m('n = ' + p) + ' and ' + m('n = -' + q) + '.'); }),
    G('quadratic', function () { var p = rint(3, 7), q = rint(1, p - 1); var B1 = p + q, C = p * q; return num(m('3^{n^{2} + ' + C + '} = 3^{' + B1 + 'n}') + '. Find the <b>larger</b> value of ' + m('n') + '.', p, m('n^{2} - ' + B1 + 'n + ' + C + ' = 0') + ' gives ' + m('n = ' + q) + ' or ' + m('n = ' + p) + '.'); }),
    G('quadratic', function () { var p = rint(2, 5), q; do { q = rint(1, 5); } while (q === p); var s = p - q, pr = p * q; var rhs = (s === 0 ? '' : s === 1 ? 'n + ' : s === -1 ? '-n + ' : s + 'n + ') + pr; return mcq(m('(5^{n})^{n} = 5^{' + rhs + '}') + '. Find all values of ' + m('n') + '.', m('n = ' + p + ' \\text{ or } n = -' + q), [m('n = -' + p + ' \\text{ or } n = ' + q), m('n = ' + p + ' \\text{ only}'), m('n = ' + p + ' \\text{ or } n = ' + q), m('n = ' + (p + 1) + ' \\text{ or } n = -' + q)], 'Solve ' + m('n^{2} = ' + rhs) + '. Both values are allowed.'); })
  ] };

  /* ---------- sets ---------- */
  function range(a, b) { var o = []; for (var i = a; i <= b; i++) o.push(i); return o; }
  function isPrime(n) { if (n < 2) return false; for (var i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; }
  function rules(N) {
    return [['even numbers', function (x) { return x % 2 === 0; }], ['odd numbers', function (x) { return x % 2 === 1; }], ['multiples of 3', function (x) { return x % 3 === 0; }],
      ['multiples of 4', function (x) { return x % 4 === 0; }], ['prime numbers', isPrime], ['square numbers', function (x) { return Math.sqrt(x) % 1 === 0; }], ['factors of ' + N, function (x) { return N % x === 0; }]];
  }
  function inter(a, b) { return a.filter(function (x) { return b.indexOf(x) >= 0; }); }
  function minus(a, b) { return a.filter(function (x) { return b.indexOf(x) < 0; }); }
  function union(a, b) { return a.concat(minus(b, a)).sort(function (x, y) { return x > y ? 1 : x < y ? -1 : 0; }); }
  function st(a) { return a.length ? '\\{' + a.join(', ') + '\\}' : '\\varnothing'; }
  function sets() {
    var N, U, r, A, C;
    do { N = pick([12, 15, 16, 18]); U = range(1, N); r = sample(rules(N), 2); A = U.filter(r[0][1]); C = U.filter(r[1][1]); }
    while (!inter(A, C).length || !minus(A, C).length || !minus(C, A).length || !minus(U, union(A, C)).length);
    return { N: N, U: U, A: A, C: C, text: m('\\xi = \\{1, 2, 3, \\ldots, ' + N + '\\}') + ', ' + m('A') + ' = {' + r[0][0] + '} and ' + m('B') + ' = {' + r[1][0] + '}. ' };
  }
  function listQ(sym) {
    var s = sets(), U = s.U, A = s.A, C = s.C;
    var all = { 'A \\cap B': inter(A, C), 'A \\cup B': union(A, C), "A'": minus(U, A), "A \\cap B'": minus(A, C), "A' \\cap B": minus(C, A), "(A \\cup B)'": minus(U, union(A, C)), "(A \\cap B)'": minus(U, inter(A, C)) };
    var ans = all[sym];
    var wrong = Object.keys(all).filter(function (k) { return k !== sym; }).map(function (k) { return m(st(all[k])); });
    wrong = sample(wrong, wrong.length).concat([m(st(ans.slice(1))), m(st(ans.concat([0])))]);
    var words = { 'A \\cap B': 'in both sets', 'A \\cup B': 'in either set or both', "A'": 'not in A', "A \\cap B'": 'in A and not in B', "A' \\cap B": 'in B and not in A', "(A \\cup B)'": 'in neither set', "(A \\cap B)'": 'not in both sets at once' };
    return mcq(s.text + 'List the members of ' + m(sym) + '.', m(st(ans)), wrong, 'These are the numbers ' + words[sym] + '.');
  }
  B['1-5-T1'] = { title: 'List the members of a set', items: [
    G('intersection', function () { return listQ('A \\cap B'); }), G('intersection', function () { var s = sets(); return num(s.text + 'Find ' + m('n(A \\cap B)') + '.', inter(s.A, s.C).length, m('A \\cap B = ' + st(inter(s.A, s.C))) + '.'); }),
    G('union', function () { return listQ('A \\cup B'); }), G('union', function () { var s = sets(), u = union(s.A, s.C); return num(s.text + 'Find ' + m('n(A \\cup B)') + '.', u.length, m('A \\cup B = ' + st(u)) + '. Count each member once.'); }),
    G('complement', function () { return listQ("A'"); }), G('complement', function () { return listQ("(A \\cup B)'"); }),
    G('mixed', function () { return listQ("A \\cap B'"); }), G('mixed', function () { return listQ("A' \\cap B"); }), G('mixed', function () { return listQ("(A \\cap B)'"); }),
    G('letters', function () { var w = sample([['garden', 'orange'], ['planet', 'silent'], ['market', 'tiger'], ['school', 'choose'], ['window', 'winter'], ['pencil', 'circle']], 1)[0]; var f = function (s) { return s.split('').filter(function (c, i) { return s.indexOf(c) === i; }); }; var a = f(w[0]), b = f(w[1]), i = a.filter(function (c) { return b.indexOf(c) >= 0; }); var u = a.concat(b.filter(function (c) { return a.indexOf(c) < 0; })); return mcq(m('P') + ' = {letters in the word "' + w[0] + '"} and ' + m('Q') + ' = {letters in the word "' + w[1] + '"}. List the members of ' + m('P \\cap Q') + '.', m(st(i)), [m(st(u)), m(st(a.filter(function (c) { return b.indexOf(c) < 0; }))), m(st(i.slice(1))), m(st(b.filter(function (c) { return a.indexOf(c) < 0; })))], 'Keep only the letters that are in both words, each written once.'); }),
    G('reason', function () { var s = sets(), i = inter(s.A, s.C); var out = minus(s.U, union(s.A, s.C)); return mcq(s.text + 'Sam says ' + m('A \\cap B = \\varnothing') + '. Why is Sam wrong?', m(String(i[0])) + ' is in both ' + m('A') + ' and ' + m('B'), [m(String(out[0])) + ' is in neither set', m(String(minus(s.A, s.C)[0])) + ' is in ' + m('A') + ' only', m(String(minus(s.C, s.A)[0])) + ' is in ' + m('B') + ' only'], 'The empty set means no member is in both. One shared member shows this is false.'); })
  ] };

  function venn2Q(region) {
    var s = sets();
    var R = { both: inter(s.A, s.C), onlyA: minus(s.A, s.C), onlyB: minus(s.C, s.A), out: minus(s.U, union(s.A, s.C)) };
    var names = { both: 'in the overlap of the two circles', onlyA: 'in circle A but outside circle B', onlyB: 'in circle B but outside circle A', out: 'inside the box but outside both circles' };
    var wrong = [m(st(s.A)), m(st(s.C))].concat(Object.keys(R).filter(function (k) { return k !== region; }).map(function (k) { return m(st(R[k])); }));
    return mcq(s.text + 'You draw a Venn diagram. Which numbers go ' + names[region] + '?', m(st(R[region])), wrong, 'Put the shared members in the overlap first, then fill the rest.');
  }
  function threeSets() { var U = range(1, 20), A, B2, C; do { A = U.filter(function (x) { return x % 2 === 0; }); var r = sample([3, 4, 5], 2); B2 = U.filter(function (x) { return x % r[0] === 0; }); C = U.filter(function (x) { return x % r[1] === 0; }); var all = inter(inter(A, B2), C); } while (!all.length); return { r: r, all: all, A: A, B: B2, C: C }; }
  B['1-5-T2'] = { title: 'Complete a Venn diagram from lists', items: [
    G('overlap', function () { return venn2Q('both'); }), G('overlap', function () { return venn2Q('both'); }),
    G('one-circle', function () { return venn2Q('onlyA'); }), G('one-circle', function () { return venn2Q('onlyB'); }),
    G('outside', function () { return venn2Q('out'); }), G('outside', function () { var s = sets(), o = minus(s.U, union(s.A, s.C)); return num(s.text + 'In the Venn diagram, how many numbers are outside both circles?', o.length, 'These are ' + m(st(o)) + '.'); }),
    G('three-sets', function () { var t = threeSets(); return mcq(m('\\xi = \\{1, 2, \\ldots, 20\\}') + ', ' + m('A') + ' = {even numbers}, ' + m('B') + ' = {multiples of ' + t.r[0] + '}, ' + m('C') + ' = {multiples of ' + t.r[1] + '}. Which numbers go in the middle, where all three circles overlap?', m(st(t.all)), [m(st(inter(t.A, t.B))), m(st(inter(t.A, t.C))), m(st(inter(t.B, t.C))), m(st(t.A)), m(st(t.B))], 'A middle member must obey all three rules.'); }),
    G('from-regions', function () { var v = sample(range(2, 30), 8), a = v.slice(0, 2), b = v.slice(2, 4), c = v.slice(4, 6), d = v.slice(6); var srt = function (x) { return x.slice().sort(function (p, q) { return p - q; }); }; return mcq('In a Venn diagram, circle A only has ' + m(st(srt(a))) + ', the overlap has ' + m(st(srt(b))) + ', circle B only has ' + m(st(srt(c))) + ', and ' + m(st(srt(d))) + ' are outside both. List the members of set ' + m('B') + '.', m(st(srt(b.concat(c)))), [m(st(srt(c))), m(st(srt(a.concat(b)))), m(st(srt(a.concat(b, c))))], 'Set B is the whole of circle B, including the overlap.'); }),
    G('possible-set', function () { var s = sets(), ok = minus(s.U, s.A), good = sample(ok, 2).sort(function (a, b) { return a - b; }); var bad = function () { return [pick(s.A), pick(ok)].sort(function (a, b) { return a - b; }); }; var w = [m(st(bad())), m(st(bad())), m(st(bad())), m(st(sample(s.A, 2).sort(function (a, b) { return a - b; }))), m(st(sample(s.A, 1)))]; return mcq(s.text + 'Set ' + m('D') + ' is inside ' + m('\\xi') + ' and ' + m('A \\cap D = \\varnothing') + '. Which could be set ' + m('D') + '?', m(st(good)), w, m('D') + ' must share no member with ' + m('A') + '.'); }),
    S('rules', { kind: 'mcq', q: 'A number is in ' + m('\\xi') + ' but in none of the sets. Where do you write it on the Venn diagram?', options: ['Inside the box, outside all the circles', 'In the overlap', 'Outside the box', 'You do not write it'], answer: 0, why: 'Every member of the universal set must be somewhere inside the box.' }),
    G('count', function () { var s = sets(), o = minus(s.A, s.C); return num(s.text + 'In the Venn diagram, how many numbers are in circle A only?', o.length, 'These are ' + m(st(o)) + '.'); })
  ] };

  function svgWrap(body) { return '<svg viewBox="0 0 260 190" width="260" style="display:block;max-width:100%;height:auto;margin:8px 0" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="254" height="184"></rect>' + body + '</svg>'; }
  function tx(x, y, s) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="14" fill="currentColor" stroke="none">' + s + '</text>'; }
  function venn2(v, names) { return svgWrap('<circle cx="100" cy="100" r="66"></circle><circle cx="160" cy="100" r="66"></circle>' + tx(45, 32, names[0]) + tx(215, 32, names[1]) + tx(68, 105, v[0]) + tx(130, 105, v[1]) + tx(192, 105, v[2]) + tx(235, 175, v[3])); }
  /* order: Aonly, Bonly, Conly, AB, AC, BC, ABC, none */
  function venn3(v, names) {
    return svgWrap('<circle cx="100" cy="75" r="55"></circle><circle cx="160" cy="75" r="55"></circle><circle cx="130" cy="122" r="55"></circle>' + tx(34, 24, names[0]) + tx(226, 24, names[1]) + tx(200, 170, names[2]) +
      tx(72, 66, v[0]) + tx(188, 66, v[1]) + tx(130, 160, v[2]) + tx(130, 55, v[3]) + tx(93, 112, v[4]) + tx(167, 112, v[5]) + tx(130, 96, v[6]) + tx(30, 175, v[7]));
  }
  var REG = ['p', 'q', 'r', 's'];
  var EXPR = [['A \\cap B', 'q'], ['A \\cup B', 'pqr'], ["A'", 'rs'], ["B'", 'ps'], ["A \\cap B'", 'p'], ["A' \\cap B", 'r'], ["(A \\cup B)'", 's'], ["(A \\cap B)'", 'prs'], ["A \\cup B'", 'pqs'], ["A' \\cup B", 'qrs']];
  function regDiag() { return 'The letters name the four regions.' + venn2(REG, ['A', 'B']); }
  function regList(s) { return s.split('').map(function (c) { return m(c); }).join(', '); }
  function shadeQ(list) { var e = pick(list); return { kind: 'multi', q: regDiag() + 'Which regions make up ' + m(e[0]) + '? Select all that apply.', options: REG.map(function (r) { return m(r); }), answers: e[1].split('').map(function (c) { return REG.indexOf(c); }), why: m(e[0]) + ' is made of ' + regList(e[1]) + '.', keepOrder: true }; }
  function describeQ(list) { var e = pick(list); return mcq(regDiag() + 'The shaded regions are ' + regList(e[1]) + '. Which set notation describes them?', m(e[0]), sample(EXPR.filter(function (x) { return x[1] !== e[1]; }), 3).map(function (x) { return m(x[0]); }), 'Say it in words, then turn the words into symbols: ' + m(e[0]) + '.'); }
  B['1-5-T3'] = { title: 'Shade a region and use set notation', items: [
    G('shade-simple', function () { return shadeQ(EXPR.slice(0, 4)); }), G('shade-simple', function () { return shadeQ(EXPR.slice(0, 4)); }),
    G('shade-dash', function () { return shadeQ(EXPR.slice(4, 8)); }), G('shade-dash', function () { return shadeQ(EXPR.slice(4)); }), G('shade-dash', function () { return shadeQ(EXPR.slice(6)); }),
    G('describe', function () { return describeQ(EXPR.slice(0, 4)); }), G('describe', function () { return describeQ(EXPR.slice(4)); }), G('describe', function () { return describeQ(EXPR); }),
    S('symbols', { kind: 'mcq', q: 'What does ' + m('A \\cap B') + ' mean?', options: ['In A and also in B', 'In A or B or both', 'Not in A', 'In A but not in B'], answer: 0, why: m('\\cap') + ' means both.' }),
    S('symbols', { kind: 'mcq', q: 'What does ' + m("B'") + ' mean?', options: ['Everything in the box that is not in B', 'Everything in B', 'Only the overlap', 'Nothing at all'], answer: 0, why: 'The dash means "not in".' }),
    S('symbols', { kind: 'mcq', q: 'Which symbol means "in either set or in both"?', options: [m('\\cup'), m('\\cap'), m("'"), m('\\in')], answer: 0, why: m('\\cup') + ' is the union.' })
  ] };

  function nQ(expr) {
    var v = sample(range(2, 20), 4), idx = { p: 0, q: 1, r: 2, s: 3 }, e = pick(expr), parts = e[1].split('').map(function (c) { return v[idx[c]]; });
    var t = parts.reduce(function (a, b) { return a + b; }, 0);
    return num('The numbers show how many elements are in each region.' + venn2(v, ['A', 'B']) + 'Find ' + m('n(' + e[0] + ')') + '.', t, 'Add the regions you need: ' + m(parts.join(' + ') + (parts.length > 1 ? ' = ' + t : '')) + '.');
  }
  B['1-5-T4'] = { title: 'Read numbers off a Venn diagram', items: [
    G('both-either', function () { return nQ(EXPR.slice(0, 2)); }), G('both-either', function () { return nQ([EXPR[1]]); }),
    G('dash', function () { return nQ(EXPR.slice(2, 4)); }), G('dash', function () { return nQ(EXPR.slice(4)); }), G('dash', function () { return nQ(EXPR.slice(6)); }),
    G('total', function () { var v = sample(range(2, 20), 4), t = v[0] + v[1] + v[2] + v[3]; return num('The numbers show how many elements are in each region.' + venn2(v, ['A', 'B']) + 'Find ' + m('n(\\xi)') + '.', t, 'Add every number in the box: ' + m(v.join(' + ') + ' = ' + t) + '.'); }),
    G('unknown', function () { var v = sample(range(3, 15), 3), x = rint(2, 12), t = v[0] + v[1] + v[2] + x; return num(venn2([v[0], 'x', v[1], v[2]], ['A', 'B']) + 'The numbers are counts and ' + m('n(\\xi) = ' + t) + '. Find ' + m('x') + '.', x, m(v.join(' + ') + ' + x = ' + t) + '.'); }),
    G('unknown', function () { var x = rint(3, 10), a = rint(2, 8), o = rint(1, 9), r = rint(2, 8), t = x + (x + a) + r + o; return num(venn2(['x + ' + a, 'x', r, o], ['A', 'B']) + 'The numbers are counts and ' + m('n(\\xi) = ' + t) + '. Find ' + m('n(A)') + '.', 2 * x + a, m('2x + ' + (a + r + o) + ' = ' + t) + ' gives ' + m('x = ' + x) + ', so ' + m('n(A) = ' + (2 * x + a)) + '.'); }),
    G('three', function () { var v = sample(range(1, 14), 8); var e = pick([['A \\cap B', [3, 6]], ['B \\cap C', [5, 6]], ['A', [0, 3, 4, 6]], ["(A \\cup B)'", [2, 7]], ['A \\cap B \\cap C', [6]], ["A \\cap C'", [0, 3]]]); var parts = e[1].map(function (i) { return v[i]; }), t = parts.reduce(function (a, b) { return a + b; }, 0); return num('The numbers show how many elements are in each region.' + venn3(v, ['A', 'B', 'C']) + 'Find ' + m('n(' + e[0] + ')') + '.', t, 'Add the regions: ' + m(parts.join(' + ') + (parts.length > 1 ? ' = ' + t : '')) + '.'); }),
    G('probability', function () { var v = sample(range(2, 15), 4), t = v[0] + v[1] + v[2] + v[3], na = v[0] + v[1]; return fmcq('The numbers are counts of students.' + venn2(v, ['A', 'B']) + 'One student in set ' + m('A') + ' is picked at random. Find the probability that this student is also in ' + m('B') + '.', v[1], na, [[v[1], t], [v[1], v[1] + v[2]], [v[0], na]], 'The bottom is everyone in ' + m('A') + ', ' + m(String(na)) + '. The top is the overlap, ' + m(String(v[1])) + '.'); })
  ] };

  function w2() { var onlyA = rint(4, 14), both = rint(3, 10), onlyB = rint(4, 14), none = rint(2, 9); var p = pick([['play football', 'play tennis', 'students'], ['study French', 'study Spanish', 'students'], ['like tea', 'like coffee', 'people'], ['have a cat', 'have a dog', 'families']]); var s = { a: onlyA, x: both, b: onlyB, n: none, A: onlyA + both, B: onlyB + both, T: onlyA + both + onlyB + none, p: p }; return s; }
  function intro(s) { return 'There are ' + s.T + ' ' + s.p[2] + '. ' + s.A + ' ' + s.p[0] + '. ' + s.B + ' ' + s.p[1] + '. ' + s.n + ' do neither. '; }
  function intro2(s) { return intro(s).replace(' do neither.', ' are in neither group.'); }
  function overlapWhy(s) { return m(s.A + ' + ' + s.B + ' + ' + s.n + ' - ' + s.T + ' = ' + s.x) + ' are in both.'; }
  B['1-5-T5'] = { title: 'Build a Venn diagram from a word problem - two sets', items: [
    G('overlap', function () { var s = w2(); return num(intro2(s) + 'How many are in both groups?', s.x, overlapWhy(s)); }),
    G('overlap', function () { var s = w2(); return num(intro2(s) + 'You write ' + m('x') + ' in the overlap. What is ' + m('x') + '?', s.x, overlapWhy(s)); }),
    G('one-only', function () { var s = w2(); return num(intro2(s) + 'How many ' + s.p[0] + ' only?', s.a, overlapWhy(s) + ' Then ' + m(s.A + ' - ' + s.x + ' = ' + s.a) + '.'); }),
    G('one-only', function () { var s = w2(); return num(intro2(s) + 'How many ' + s.p[1] + ' only?', s.b, overlapWhy(s) + ' Then ' + m(s.B + ' - ' + s.x + ' = ' + s.b) + '.'); }),
    G('neither', function () { var s = w2(); return num('There are ' + s.T + ' ' + s.p[2] + '. ' + s.A + ' ' + s.p[0] + ', ' + s.B + ' ' + s.p[1] + ' and ' + s.x + ' are in both groups. How many are in neither group?', s.n, 'In at least one group: ' + m(s.A + ' + ' + s.B + ' - ' + s.x + ' = ' + (s.T - s.n)) + '. Then ' + m(s.T + ' - ' + (s.T - s.n) + ' = ' + s.n) + '.'); }),
    G('total', function () { var s = w2(); return num(s.A + ' ' + s.p[2] + ' ' + s.p[0] + '. ' + s.B + ' ' + s.p[1] + '. ' + s.x + ' are in both groups and ' + s.n + ' are in neither. How many ' + s.p[2] + ' are there altogether?', s.T, m(s.a + ' + ' + s.x + ' + ' + s.b + ' + ' + s.n + ' = ' + s.T) + '.'); }),
    G('equation', function () { var s = w2(); return mcq(intro2(s) + m('x') + ' are in both groups. Which equation is correct?', m('(' + s.A + ' - x) + x + (' + s.B + ' - x) + ' + s.n + ' = ' + s.T), [m(s.A + ' + x + ' + s.B + ' + ' + s.n + ' = ' + s.T), m('(' + s.A + ' - x) + (' + s.B + ' - x) + ' + s.n + ' = ' + s.T), m('(' + s.A + ' - x) + x + (' + s.B + ' - x) = ' + s.T)], 'Add all four regions: A only, both, B only and neither.'); }),
    G('probability', function () { var s = w2(); return fmcq(intro2(s) + 'One is picked at random from all of them. Find the probability that this one is in both groups.', s.x, s.T, [[s.x, s.A], [s.x, s.T - s.n], [s.A, s.T]], overlapWhy(s) + ' The probability is ' + m(raw(s.x, s.T)) + '.'); }),
    G('probability', function () { var s = w2(); return fmcq(intro2(s) + 'One is picked from those who ' + s.p[0] + '. Find the probability that this one is also in the other group.', s.x, s.A, [[s.x, s.T], [s.x, s.B], [s.a, s.A]], overlapWhy(s) + ' The bottom is ' + m(String(s.A)) + '.'); }),
    G('exactly-one', function () { var s = w2(); return num(intro2(s) + 'How many are in exactly one of the two groups?', s.a + s.b, overlapWhy(s) + ' Then ' + m(s.a + ' + ' + s.b + ' = ' + (s.a + s.b)) + '.'); })
  ] };

  /* v: Gonly, Sonly, Conly, GS, GC, SC, all, none */
  function w3() {
    var v = [rint(4, 14), rint(4, 14), rint(4, 14), rint(2, 9), rint(2, 9), rint(2, 9), rint(2, 7), rint(1, 9)];
    var s = { v: v, G: v[0] + v[3] + v[4] + v[6], S: v[1] + v[3] + v[5] + v[6], C: v[2] + v[4] + v[5] + v[6], GS: v[3] + v[6], GC: v[4] + v[6], SC: v[5] + v[6], all: v[6], none: v[7] };
    s.T = v.reduce(function (a, b) { return a + b; }, 0);
    s.text = 'There are ' + s.T + ' farmers. ' + s.G + ' have goats (G), ' + s.S + ' have sheep (S), ' + s.C + ' have chickens (C). ' + s.GS + ' have goats and sheep. ' + s.GC + ' have goats and chickens. ' + s.SC + ' have sheep and chickens. ' + s.all + ' have all three. ';
    return s;
  }
  function pairQ(i, names, tot) { var s = w3(); return num(s.text + 'How many have ' + names + ' but not the third animal?', s.v[i], 'Take the middle away from the pair: ' + m(s[tot] + ' - ' + s.all + ' = ' + s.v[i]) + '.'); }
  function onlyQ(i, name, tot, o1, o2) { var s = w3(); return num(s.text + 'How many have ' + name + ' only?', s.v[i], m(s[tot] + ' - ' + s.v[o1] + ' - ' + s.v[o2] + ' - ' + s.all + ' = ' + s.v[i]) + '.'); }
  B['1-5-T6'] = { title: 'Three sets from a word problem', items: [
    G('pair', function () { return pairQ(3, 'goats and sheep', 'GS'); }), G('pair', function () { return pairQ(5, 'sheep and chickens', 'SC'); }),
    G('single', function () { return onlyQ(0, 'goats', 'G', 3, 4); }), G('single', function () { return onlyQ(2, 'chickens', 'C', 4, 5); }),
    G('none', function () { var s = w3(); return num(s.text + 'How many have none of these animals?', s.none, 'The seven inside regions add to ' + m(String(s.T - s.none)) + ', and ' + m(s.T + ' - ' + (s.T - s.none) + ' = ' + s.none) + '.'); }),
    G('none', function () { var s = w3(); return num('The numbers are counts.' + venn3([s.v[0], s.v[1], s.v[2], s.v[3], s.v[4], s.v[5], s.v[6], 'y'], ['G', 'S', 'C']) + 'There are ' + s.T + ' in total. Find ' + m('y') + '.', s.none, 'Take all seven inside regions away from ' + m(String(s.T)) + '.'); }),
    G('read', function () { var s = w3(), t = s.v[0] + s.v[3]; return num('The numbers are counts.' + venn3(s.v, ['G', 'S', 'C']) + 'Find ' + m("n(G \\cap C')") + '.', t, 'In G but outside C: ' + m(s.v[0] + ' + ' + s.v[3] + ' = ' + t) + '.'); }),
    G('read', function () { var s = w3(), t = s.v[3] + s.v[4] + s.v[5]; return num('The numbers are counts.' + venn3(s.v, ['G', 'S', 'C']) + 'How many have exactly two kinds of animal?', t, m(s.v[3] + ' + ' + s.v[4] + ' + ' + s.v[5] + ' = ' + t) + '.'); }),
    G('probability', function () { var s = w3(); return fmcq('The numbers are counts.' + venn3(s.v, ['G', 'S', 'C']) + 'One farmer who has goats is picked at random. Find the probability that this farmer also has sheep.', s.GS, s.G, [[s.GS, s.T], [s.v[3], s.G], [s.GS, s.S]], 'Choose from G only, so the bottom is ' + m(String(s.G)) + '. Those with sheep too: ' + m(String(s.GS)) + '.'); }),
    S('method', { kind: 'mcq', q: 'You have three overlapping circles to fill from a word problem. Which region do you fill first?', options: ['The middle, where all three overlap', 'The part for goats only', 'The outside region', 'A region where two overlap'], answer: 0, why: 'Start in the middle and work outwards.' }),
    S('method', { kind: 'mcq', q: '17 people have sheep and chickens. 6 people have all three animals. What number goes in the region for sheep and chickens but not goats?', options: [m('11'), m('17'), m('23'), m('6')], answer: 0, why: m('17 - 6 = 11') + ', because the 17 includes the 6 in the middle.' })
  ] };
})();
