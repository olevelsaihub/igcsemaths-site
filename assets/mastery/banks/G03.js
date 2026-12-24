/* Group G03 mastery bank: best value, accuracy and bounds, standard form, applying number, calculators, indices and algebra starters. Original questions, not copied from past papers. */
(function () {
  'use strict';
  var B = window.MASTERY_BANKS = window.MASTERY_BANKS || {};
  var R = window.Mastery;
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function rint(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
  function num(q, a, why, extra) {
    var o = { kind: 'num', q: q, answer: a, tol: 1e-7, why: why }, k;
    for (k in (extra || {})) o[k] = extra[k];
    return o;
  }
  /* first option is right; duplicates are dropped; 4 options at most */
  function mc(q, right, wrongs, why) {
    var opts = [right], i;
    for (i = 0; i < wrongs.length && opts.length < 4; i++) if (opts.indexOf(wrongs[i]) < 0) opts.push(wrongs[i]);
    return { kind: 'mcq', q: q, options: opts, answer: 0, why: why };
  }
  function g(skill, fn) { return { skill: skill, gen: fn }; }
  function f(skill, o) { o.skill = skill; return o; }

  /* exact decimal string of m x 10^e, m a whole number */
  function dec(m, e) {
    var neg = m < 0, s = String(Math.abs(Math.round(m))), ip, fp = '';
    if (s === '0') return '0';
    if (e >= 0) { ip = s + new Array(e + 1).join('0'); }
    else {
      while (s.length <= -e) s = '0' + s;
      ip = s.slice(0, s.length + e); fp = s.slice(s.length + e).replace(/0+$/, '');
    }
    return (neg ? '-' : '') + ip + (fp ? '.' + fp : '');
  }
  function val(m, e) { return Number(dec(m, e)); }
  /* like dec, but keeps the trailing zeros that show the accuracy */
  function fx(m, e) { return e < 0 ? val(m, e).toFixed(-e) : dec(m, e); }
  /* thousands gaps for display inside $...$ */
  function gap(s) {
    var p = String(s).split('.');
    if (p[0].length > 4) p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
    return p.join('.');
  }
  function money(c) { return (c / 100).toFixed(2); }
  function sfm(front, p) { return front + ' \\times 10^{' + p + '}'; }
  function sft(front, p) { return '$' + sfm(front, p) + '$'; }
  /* whole number m x 10^e written in standard form: [front, power] */
  function norm(m, e) {
    var s = String(m), z = s.replace(/0+$/, '');
    return [z.length > 1 ? z.charAt(0) + '.' + z.slice(1) : z, e + s.length - 1];
  }
  function std(m, e) { var n = norm(m, e); return sft(n[0], n[1]); }
  function pw(v, n) { return n === 0 ? '' : n === 1 ? v : v + '^{' + n + '}'; }
  function mono(c, x, a, y, b) {
    var letters = pw(x, a) + pw(y || '', b || 0);
    return '$' + (c === 1 && letters ? '' : c === -1 && letters ? '-' : c) + letters + '$';
  }
  function term(c, v, first) {
    if (c === 0) return '';
    var a = Math.abs(c), body = (a === 1 && v ? '' : a) + v;
    return first ? (c < 0 ? '-' : '') + body : (c < 0 ? ' - ' : ' + ') + body;
  }
  function quad(a, b, c, x) {
    var s = term(a, x + '^{2}', true);
    s += term(b, x, !s);
    return s + term(c, '', !s);
  }
  function lin(x, c) { return '(' + x + term(c, '', false) + ')'; }

  /* ---------------- 1-7-T10 best value ---------------- */
  var ITEMS = ['rice', 'juice', 'soap', 'flour', 'oil', 'milk'];
  function packs() {
    var n1 = pick([2, 3, 4, 5]), n2 = n1 + rint(2, 5), u1 = rint(30, 80) * 2, u2 = u1 + pick([-9, -7, -5, -3, 3, 5, 7, 9]);
    return { n1: n1, n2: n2, u1: u1, u2: u2, p1: n1 * u1, p2: n2 * u2, item: pick(ITEMS) };
  }
  function offer(k) { return 'Shop A sells ' + k.n1 + ' packs of ' + k.item + ' for ' + money(k.p1) + ' dollars. Shop B sells ' + k.n2 + ' packs for ' + money(k.p2) + ' dollars.'; }
  B['1-7-T10'] = { title: 'Compare two offers - best value', items: [
    g('unit-price', function () { var k = packs(); return num(offer(k) + ' What is the price of one pack in Shop A, in dollars?', k.u1 / 100, 'Price of one $= ' + money(k.p1) + ' \\div ' + k.n1 + ' = ' + money(k.u1) + '$ dollars.'); }),
    g('unit-price', function () { var n = pick([200, 250, 400, 500, 800]), per = rint(12, 45); return num('A jar of ' + n + ' grams of jam costs ' + money(n * per / 100) + ' dollars. Work out the cost of 100 grams, in dollars.', per / 100, 'There are $' + (n / 100) + '$ lots of 100 g, so $' + money(n * per / 100) + ' \\div ' + (n / 100) + ' = ' + money(per) + '$.'); }),
    g('which-better', function () {
      var k = packs(), a = k.u1 < k.u2;
      return mc(offer(k) + ' Which shop is better value?', 'Shop ' + (a ? 'A' : 'B') + ', because one pack costs less there', ['Shop ' + (a ? 'B' : 'A') + ', because one pack costs less there', 'Shop A, because the total price is lower', 'Shop B, because you get more packs'], 'One pack: A $= ' + money(k.u1) + '$, B $= ' + money(k.u2) + '$ dollars. The lower price for one is better value.');
    }),
    g('difference', function () { var k = packs(); return num(offer(k) + ' How much cheaper is one pack at the better shop? Give your answer in cents.', Math.abs(k.u1 - k.u2), 'One pack costs ' + k.u1 + ' cents in A and ' + k.u2 + ' cents in B. The difference is ' + Math.abs(k.u1 - k.u2) + ' cents.'); }),
    g('per-money', function () { var p = rint(2, 6), per = pick([120, 150, 160, 180, 220, 250]); return num('A bag holds ' + (p * per) + ' grams of nuts and costs ' + p + ' dollars. How many grams do you get for 1 dollar?', per, 'Grams for 1 dollar $= ' + (p * per) + ' \\div ' + p + ' = ' + per + '$.'); }),
    f('per-money', { kind: 'mcq', q: 'Pack P gives 180 grams for each dollar. Pack Q gives 210 grams for each dollar. Which statement is true?', options: ['Q is better value, because you get more for your money', 'P is better value, because the number is smaller', 'They are the same value', 'You cannot compare them'], answer: 0, why: 'When you find the amount for 1 dollar, the bigger amount is the better value.' }),
    g('currency', function () {
      var r = pick([3, 4, 5]), home = rint(12, 40), other = home * r + pick([-2, -1, 1, 2]) * r;
      return num('A bag costs ' + home + ' pounds in London. The same bag costs ' + other + ' riyals in Doha. 1 pound $= ' + r + '$ riyals. How many pounds cheaper is the cheaper bag?', Math.abs(home - other / r), 'Doha price $= ' + other + ' \\div ' + r + ' = ' + (other / r) + '$ pounds. Difference $= ' + Math.abs(home - other / r) + '$ pounds.');
    }),
    g('currency', function () {
      var r = pick([3, 4, 5]), a = rint(10, 30), d = pick([-3, -2, 2, 3]), b = (a + d) * r;
      return mc('A game costs ' + a + ' euros in shop X and ' + b + ' dirhams in shop Y. 1 euro $= ' + r + '$ dirhams. Which shop is cheaper?', 'Shop ' + (d > 0 ? 'X' : 'Y'), ['Shop ' + (d > 0 ? 'Y' : 'X'), 'They cost the same', 'Shop X, because ' + a + ' is less than ' + b + ' in any money'].slice(0, d > 0 ? 2 : 3), 'Shop Y in euros: $' + b + ' \\div ' + r + ' = ' + (a + d) + '$. Compare this with ' + a + ' euros.');
    }),
    f('method', { kind: 'mcq', q: 'Box A: 6 pens for 3 dollars. Box B: 10 pens for 4 dollars. What should you do first to find the best value?', options: ['Find the price of one pen in each box', 'Compare 3 dollars with 4 dollars', 'Compare 6 pens with 10 pens', 'Add the two prices'], answer: 0, why: 'Compare the price of one: $3 \\div 6 = 0.5$ and $4 \\div 10 = 0.4$.' }),
    g('scale-same', function () { var u = rint(3, 9), a = pick([2, 3]), b = a === 2 ? 3 : 4; return num(a + ' kilograms of apples cost ' + (a * u) + ' dollars. What would ' + (a * b) + ' kilograms cost at the same rate, in dollars?', a * b * u, 'One kilogram costs $' + u + '$ dollars, so $' + (a * b) + ' \\times ' + u + ' = ' + (a * b * u) + '$.'); })
  ] };

  /* ---------------- 1-8-T1 rounding ---------------- */
  function roundInt(m, drop) { var p = Math.pow(10, drop); return Math.floor((m + p / 2) / p); }
  function longNum() { return rint(1, 9) * 10000 + rint(0, 9999); }
  B['1-8-T1'] = { title: 'Round to significant figures or decimal places', items: [
    g('sig-fig', function () { var m = longNum(), sf = pick([1, 2, 3]), e = pick([-6, -5, -3, -2, -1]), r = roundInt(m, 5 - sf); return num('Round $' + dec(m, e) + '$ to ' + sf + ' significant figure' + (sf > 1 ? 's' : '') + '.', val(r, e + 5 - sf), 'Count from the first non-zero digit, then look at the next digit. The answer is $' + fx(r, e + 5 - sf) + '$.', { tol: 1e-9 }); }),
    g('sig-fig-big', function () { var m = longNum(), sf = pick([1, 2, 3]), r = roundInt(m, 5 - sf), a = r * Math.pow(10, 5 - sf); return num('Round $' + gap(m) + '$ to ' + sf + ' significant figure' + (sf > 1 ? 's' : '') + '.', a, 'Keep ' + sf + ' digit' + (sf > 1 ? 's' : '') + ' and fill with zeros to keep the size: $' + gap(a) + '$.'); }),
    g('dec-places', function () { var m = longNum(), dp = pick([1, 2]), r = roundInt(m, 3 - dp); return num('Round $' + dec(m, -3) + '$ to ' + dp + ' decimal place' + (dp > 1 ? 's' : '') + '.', val(r, -dp), 'Look at the digit after decimal place ' + dp + '. The answer is $' + fx(r, -dp) + '$.', { tol: 1e-9 }); }),
    g('estimate', function () {
      var a = rint(3, 9), c = pick([2, 4, 5]), b = rint(2, 9) * 100;
      var x = a * 10 + pick([-3, -2, -1, 1, 2, 3]), y = b + pick([-4, -3, -1, 1, 2, 4]), z = c * 100 + pick([-9, -6, 7, 8]);
      return num('Estimate $\\dfrac{' + dec(x, -1) + ' \\times ' + y + '}{' + dec(z, -2) + '}$ by rounding each number to 1 significant figure.', a * b / c, 'Rounded: $\\dfrac{' + a + ' \\times ' + b + '}{' + c + '} = ' + (a * b / c) + '$.');
    }),
    g('estimate-small', function () {
      var d = pick([2, 4, 5]), a = pick({ 2: [4, 6, 8, 40, 60], 4: [8, 20, 40, 80], 5: [20, 30, 40, 60] }[d]), y = d * 1000 + pick([-300, -200, 100, 300]);
      var x = a * 10 + pick([-4, -2, 1, 3]);
      return num('Estimate $\\dfrac{' + dec(x, -1) + '}{' + dec(y, -5) + '}$ by rounding each number to 1 significant figure.', a * 100 / d, 'Rounded: $\\dfrac{' + a + '}{0.0' + d + '} = ' + (a * 100 / d) + '$. Do not round the bottom to 0.');
    }),
    g('small-number', function () { var d = rint(1, 9) * 10 + rint(1, 4); return mc('Which is $0.0' + d + '$ rounded to 1 significant figure?', '$0.0' + Math.floor(d / 10) + '$', ['$0$', '$0.0$', '$' + Math.floor(d / 10) + '$', '$0.1$'], 'The first non-zero digit is ' + Math.floor(d / 10) + '. Keep it in the same column.'); }),
    g('keep-size', function () { var t = rint(2, 8), u = rint(5, 9), k = rint(1, 9); return mc('Which is $' + t + u + '.' + k + '$ rounded to 1 significant figure?', '$' + (t + 1) + '0$', ['$' + (t + 1) + '$', '$' + t + '0$', '$' + t + u + '$'], 'The next digit is ' + u + ', so round up. Keep the size: $' + (t + 1) + '0$.'); })
    ,
    f('count-figures', { kind: 'num', q: 'How many significant figures does $0.00405$ have?', answer: 3, why: 'Start counting at the first non-zero digit: 4, 0, 5.' }),
    f('sensible', { kind: 'mcq', q: 'Sam says $\\dfrac{61.3 \\times 4.9}{0.198} = 151.7$. Use an estimate to check. Which is correct?', options: ['Not sensible: the estimate is about 1500', 'Sensible: the estimate is about 150', 'Not sensible: the estimate is about 60', 'Not sensible: the estimate is about 15'], answer: 0, why: '$\\dfrac{60 \\times 5}{0.2} = 1500$, so 151.7 is ten times too small.' }),
    f('count-figures', { kind: 'mcq', q: 'Which number is written correct to 2 significant figures from $0.03962$?', options: ['$0.040$', '$0.04$', '$0.039$', '$0.0396$'], answer: 0, why: 'The first two figures are 3 and 9, and the next digit 6 rounds 39 up to 40. Write $0.040$.' })
  ] };

  /* ---------------- 1-8-T2 bounds of one value ---------------- */
  /* each rounding: words, unit as whole number u x 10^e, range of counts */
  var ACC = [
    { w: 'to the nearest $10$ grams', u: 10, e: 0, lo: 12, hi: 90, unit: 'grams', what: 'The mass of a parcel' },
    { w: 'to the nearest centimetre', u: 1, e: 0, lo: 20, hi: 190, unit: 'cm', what: 'The length of a table' },
    { w: 'to $1$ decimal place', u: 1, e: -1, lo: 21, hi: 199, unit: 'metres', what: 'The height of a wall' },
    { w: 'to the nearest $0.5$ mm', u: 5, e: -1, lo: 9, hi: 99, unit: 'mm', what: 'The width of a screw' },
    { w: 'to the nearest $5$ metres', u: 5, e: 0, lo: 8, hi: 60, unit: 'metres', what: 'The length of a field' },
    { w: 'to the nearest $100$ people', u: 100, e: 0, lo: 12, hi: 99, unit: 'people', what: 'The number of people at a match' },
    { w: 'to $2$ decimal places', u: 1, e: -2, lo: 101, hi: 999, unit: 'seconds', what: 'The time of a race' }
  ];
  function meas() {
    var a = pick(ACC), n = rint(a.lo, a.hi), v = n * a.u;
    return { a: a, v: fx(v, a.e), lb: val((2 * v - a.u) * 5, a.e - 1), ub: val((2 * v + a.u) * 5, a.e - 1), half: val(a.u * 5, a.e - 1), unit: dec(a.u, a.e) };
  }
  function bq(k) { return k.a.what + ' is $' + k.v + '$ ' + k.a.unit + ', correct ' + k.a.w + '. '; }
  B['1-8-T2'] = { title: 'Upper and lower bounds of one value', items: [
    g('lower-bound', function () { var k = meas(); return num(bq(k) + 'Write down the lower bound.', k.lb, 'Half of ' + k.unit + ' is ' + k.half + '. Lower bound $= ' + k.v + ' - ' + k.half + ' = ' + k.lb + '$.'); }),
    g('lower-bound', function () { var k = meas(); return num(bq(k) + 'What is the smallest it could be?', k.lb, 'Take away half the rounding unit: $' + k.v + ' - ' + k.half + ' = ' + k.lb + '$.'); }),
    g('upper-bound', function () { var k = meas(); return num(bq(k) + 'Write down the upper bound.', k.ub, 'Half of ' + k.unit + ' is ' + k.half + '. Upper bound $= ' + k.v + ' + ' + k.half + ' = ' + k.ub + '$.'); }),
    g('upper-bound', function () { var k = meas(); return num(bq(k) + 'Find the upper bound.', k.ub, 'Add half the rounding unit: $' + k.v + ' + ' + k.half + ' = ' + k.ub + '$.'); }),
    g('half-unit', function () { var k = meas(); return num('A value is given correct ' + k.a.w + '. How far is each bound from the given value?', k.half, 'The gap is half the rounding unit: $' + k.unit + ' \\div 2 = ' + k.half + '$.'); }),
    g('interval', function () { var k = meas(); return mc(bq(k) + 'The true value is $x$. Which is correct?', '$' + k.lb + ' \\leqslant x \\lt ' + k.ub + '$', ['$' + k.lb + ' \\lt x \\leqslant ' + k.ub + '$', '$' + val(Math.round((Number(k.v) - Number(k.unit)) * 1000), -3) + ' \\leqslant x \\lt ' + val(Math.round((Number(k.v) + Number(k.unit)) * 1000), -3) + '$', '$' + k.lb + ' \\leqslant x \\lt ' + k.v + '$'], 'The lower bound is included and the upper bound is not.'); }),
    g('trap', function () { var n = rint(12, 90) * 10; return mc('A bag has mass $' + n + '$ g, correct to the nearest $10$ g. Which pair gives the lower and upper bounds?', '$' + (n - 5) + '$ and $' + (n + 5) + '$', ['$' + (n / 2) + '$ and $' + (n * 3 / 2) + '$', '$' + (n - 10) + '$ and $' + (n + 10) + '$', '$' + (n - 5) + '$ and $' + (n + 4) + '$'], 'Halve the rounding unit, not the mass: the gap is 5 g.'); }),
    f('trap', { kind: 'mcq', q: 'A length is $18.2$ m, correct to $1$ decimal place. What is the upper bound?', options: ['$18.25$', '$18.24$', '$18.3$', '$18.249$'], answer: 0, why: 'Add half of $0.1$: $18.2 + 0.05 = 18.25$.' }),
    g('sig-fig-bound', function () { var n = rint(2, 9), e = pick([2, 3]), u = Math.pow(10, e); return num('A distance is $' + (n * u) + '$ metres, correct to $1$ significant figure. Write down the lower bound.', n * u - u / 2, 'The rounding unit is ' + u + ', so take away ' + (u / 2) + '.'); })
  , g('sig-fig-bound', function () { var n = rint(12, 98); return num('A mass is $' + n + '0$ kg, correct to $2$ significant figures. Write down the upper bound.', n * 10 + 5, 'The rounding unit is 10, so add 5.'); })
  ] };

  /* ---------------- 1-8-T3 bounds of sum or difference ---------------- */
  /* two values in halves-of-unit integers: value v, rounding unit u */
  function two() {
    var u = pick([1, 5, 10]), u2 = pick([1, 5, 10]), b = rint(4, 20) * u, a = (Math.ceil((b + 20) / u2) + rint(2, 20)) * u2;
    return { a: a, b: b, u: u2, v: u, al: a - u2 / 2, au: a + u2 / 2, bl: b - u / 2, bu: b + u / 2 };
  }
  function near(u) { return u === 1 ? 'the nearest whole number' : 'the nearest $' + u + '$'; }
  function tq(k) { return '$p = ' + k.a + '$ correct to ' + near(k.u) + '. $q = ' + k.b + '$ correct to ' + near(k.v) + '. '; }
  B['1-8-T3'] = { title: 'Bounds of a sum or difference', items: [
    g('upper-sum', function () { var k = two(); return num(tq(k) + 'Work out the upper bound of $p + q$.', k.au + k.bu, 'Use both upper bounds: $' + k.au + ' + ' + k.bu + ' = ' + (k.au + k.bu) + '$.'); }),
    g('lower-sum', function () { var k = two(); return num(tq(k) + 'Work out the lower bound of $p + q$.', k.al + k.bl, 'Use both lower bounds: $' + k.al + ' + ' + k.bl + ' = ' + (k.al + k.bl) + '$.'); }),
    g('upper-diff', function () { var k = two(); return num(tq(k) + 'Work out the upper bound of $p - q$.', k.au - k.bl, 'Big take away small: $' + k.au + ' - ' + k.bl + ' = ' + (k.au - k.bl) + '$.'); }),
    g('upper-diff', function () { var k = two(); return num('A rope is $' + k.a + '$ cm, correct to ' + near(k.u) + ' cm. A piece of $' + k.b + '$ cm, correct to ' + near(k.v) + ' cm, is cut off. Find the greatest possible length left, in cm.', k.au - k.bl, 'Longest rope take away shortest piece: $' + k.au + ' - ' + k.bl + ' = ' + (k.au - k.bl) + '$.'); }),
    g('lower-diff', function () { var k = two(); return num(tq(k) + 'Work out the lower bound of $p - q$.', k.al - k.bu, 'Small take away big: $' + k.al + ' - ' + k.bu + ' = ' + (k.al - k.bu) + '$.'); }),
    g('lower-diff', function () { var k = two(); return num('A tank holds $' + k.a + '$ litres, correct to ' + near(k.u) + '. $' + k.b + '$ litres, correct to ' + near(k.v) + ', is used. Find the least possible amount left, in litres.', k.al - k.bu, 'Least start take away most used: $' + k.al + ' - ' + k.bu + ' = ' + (k.al - k.bu) + '$.'); }),
    g('choose-bounds', function () { var what = pick([['upper bound of $b - a$', 'upper bound of $b$ take away lower bound of $a$'], ['lower bound of $b - a$', 'lower bound of $b$ take away upper bound of $a$']]); return mc('Which gives the ' + what[0] + '?', what[1], ['upper bound of $b$ take away upper bound of $a$', 'lower bound of $b$ take away lower bound of $a$', what[1].indexOf('upper bound of $b$') === 0 ? 'lower bound of $b$ take away upper bound of $a$' : 'upper bound of $b$ take away lower bound of $a$'], 'For a difference, one value takes its upper bound and the other takes its lower bound.'); }),
    g('decimal-sum', function () { var a = rint(31, 99), b = rint(11, 29); return num('Two sticks are $' + fx(a, -1) + '$ cm and $' + fx(b, -1) + '$ cm, each correct to $1$ decimal place. Find the upper bound of the total length, in cm.', val(a + b + 1, -1), '$' + dec(a * 10 + 5, -2) + ' + ' + dec(b * 10 + 5, -2) + ' = ' + dec(a + b + 1, -1) + '$.'); }),
    g('show-bounds', function () { var k = two(), s = k.au + k.bu; return num('A lift can carry two boxes of $' + k.a + '$ kg (correct to ' + near(k.u) + ') and $' + k.b + '$ kg (correct to ' + near(k.v) + '). What is the smallest safe limit that is always enough, in kg?', s, 'The limit must reach the upper bound of the total: $' + k.au + ' + ' + k.bu + ' = ' + s + '$.'); }),
    f('choose-bounds', { kind: 'mcq', q: '$a = 12$ and $b = 30$, both correct to the nearest whole number. Which is the upper bound of $b - a$?', options: ['$30.5 - 11.5$', '$30.5 - 12.5$', '$29.5 - 11.5$', '$30 - 12$'], answer: 0, why: 'Make $b$ big and $a$ small.' })
  ] };

  /* ---------------- 1-8-T4 product or quotient ---------------- */
  function sf3(q, x, why) { var a = R.roundSf(x, 3), half = 0.5 * Math.pow(10, Math.floor(Math.log10(Math.abs(a))) - 2); return num(q + ' Give your answer to 3 significant figures.', a, why + ' This is $' + R.fmtSf(a, 3) + '$ to 3 s.f.', { tol: half * 0.5 }); }
  function w2() { return { a: rint(12, 60), b: rint(3, 9) }; }
  function wq(k) { return '$a = ' + k.a + '$ and $b = ' + k.b + '$, each correct to the nearest whole number. '; }
  B['1-8-T4'] = { title: 'Bounds of a product or quotient', items: [
    g('upper-product', function () { var k = w2(); return num(wq(k) + 'Work out the upper bound of $ab$.', (k.a + 0.5) * (k.b + 0.5), 'Upper times upper: $' + (k.a + 0.5) + ' \\times ' + (k.b + 0.5) + ' = ' + (k.a + 0.5) * (k.b + 0.5) + '$.'); }),
    g('lower-product', function () { var k = w2(); return num(wq(k) + 'Work out the lower bound of $ab$.', (k.a - 0.5) * (k.b - 0.5), 'Lower times lower: $' + (k.a - 0.5) + ' \\times ' + (k.b - 0.5) + ' = ' + (k.a - 0.5) * (k.b - 0.5) + '$.'); }),
    g('upper-quotient', function () { var k = w2(); return sf3(wq(k) + 'Work out the upper bound of $\\dfrac{a}{b}$.', (k.a + 0.5) / (k.b - 0.5), 'Big top, small bottom: $' + (k.a + 0.5) + ' \\div ' + (k.b - 0.5) + '$.'); }),
    g('upper-quotient', function () { var k = w2(); return sf3('A rectangle has area $' + k.a + '$ m$^2$ and width $' + k.b + '$ m, both correct to the nearest whole number. Find the upper bound of its length in metres.', (k.a + 0.5) / (k.b - 0.5), 'Big top, small bottom: $' + (k.a + 0.5) + ' \\div ' + (k.b - 0.5) + '$.'); }),
    g('lower-quotient', function () { var k = w2(); return sf3(wq(k) + 'Work out the lower bound of $\\dfrac{a}{b}$.', (k.a - 0.5) / (k.b + 0.5), 'Small top, big bottom: $' + (k.a - 0.5) + ' \\div ' + (k.b + 0.5) + '$.'); }),
    g('lower-quotient', function () { var k = w2(); return sf3(wq(k) + 'Work out the lower bound of $\\dfrac{b}{a}$.', (k.b - 0.5) / (k.a + 0.5), 'Small top, big bottom: $' + (k.b - 0.5) + ' \\div ' + (k.a + 0.5) + '$.'); }),
    g('choose-bounds', function () { var up = pick([true, false]); var r = up ? '$\\dfrac{\\text{upper } x}{\\text{lower } y}$' : '$\\dfrac{\\text{lower } x}{\\text{upper } y}$'; return mc('$x$ and $y$ are positive rounded values. Which gives the ' + (up ? 'upper' : 'lower') + ' bound of $\\dfrac{x}{y}$?', r, ['$\\dfrac{\\text{upper } x}{\\text{upper } y}$', '$\\dfrac{\\text{lower } x}{\\text{lower } y}$', up ? '$\\dfrac{\\text{lower } x}{\\text{upper } y}$' : '$\\dfrac{\\text{upper } x}{\\text{lower } y}$'], 'The top and the bottom take opposite bounds.'); }),
    g('both-places', function () { var c = rint(2, 9); return mc('$t = ab - c$ with positive values. To get the upper bound of $t$, which bounds do you use for $a$, $b$ and $c$?', 'upper $a$, upper $b$, lower $c$', ['upper $a$, upper $b$, upper $c$', 'lower $a$, lower $b$, upper $c$', 'upper $a$, lower $b$, lower $c$'], 'Make the product big and take away as little as possible.'); }),
    g('three-values', function () { var k = w2(), c = rint(2, 9); return num(wq(k) + '$c = ' + c + '$ to the nearest whole number. Work out the upper bound of $ab - c$.', (k.a + 0.5) * (k.b + 0.5) - (c - 0.5), '$' + (k.a + 0.5) + ' \\times ' + (k.b + 0.5) + ' - ' + (c - 0.5) + ' = ' + ((k.a + 0.5) * (k.b + 0.5) - (c - 0.5)) + '$.'); }),
    g('decimal-product', function () { var a = rint(21, 89), b = rint(11, 59); return num('A rug is $' + fx(a, -1) + '$ m by $' + fx(b, -1) + '$ m, each correct to $1$ decimal place. Find the upper bound of its area in $\\text{m}^2$. Write all the figures.', val((a * 10 + 5) * (b * 10 + 5), -4), '$' + dec(a * 10 + 5, -2) + ' \\times ' + dec(b * 10 + 5, -2) + ' = ' + dec((a * 10 + 5) * (b * 10 + 5), -4) + '$.'); })
  ] };

  /* ---------------- 1-8-T5 bounds inside a formula ---------------- */
  function fv() { return { u: rint(11, 30), a: rint(2, 9), t: rint(4, 12) }; }
  function uq(k) { return '$v = u + at$. $u = ' + k.u + '$, $a = ' + k.a + '$ and $t = ' + k.t + '$, each correct to the nearest whole number. '; }
  B['1-8-T5'] = { title: 'Bounds inside a formula', items: [
    g('add-multiply', function () { var k = fv(), r = (k.u + 0.5) + (k.a + 0.5) * (k.t + 0.5); return num(uq(k) + 'Find the upper bound of $v$.', r, '$' + (k.u + 0.5) + ' + ' + (k.a + 0.5) + ' \\times ' + (k.t + 0.5) + ' = ' + r + '$.'); }),
    g('add-multiply', function () { var k = fv(), r = (k.u - 0.5) + (k.a - 0.5) * (k.t - 0.5); return num(uq(k) + 'Find the lower bound of $v$.', r, '$' + (k.u - 0.5) + ' + ' + (k.a - 0.5) + ' \\times ' + (k.t - 0.5) + ' = ' + r + '$.'); }),
    g('subtracted', function () { var m = rint(50, 90), n = rint(3, 9), p = rint(2, 9), r = (m + 0.5) - (n - 0.5) * (p - 0.5); return num('$w = m - np$. $m = ' + m + '$, $n = ' + n + '$ and $p = ' + p + '$, each correct to the nearest whole number. Find the upper bound of $w$.', r, 'Big $m$, small $n$ and $p$: $' + (m + 0.5) + ' - ' + (n - 0.5) + ' \\times ' + (p - 0.5) + ' = ' + r + '$.'); }),
    g('subtracted', function () { var m = rint(100, 160), n = rint(3, 9), p = rint(2, 9), r = (m - 0.5) - (n + 0.5) * (p + 0.5); return num('$w = m - np$. $m = ' + m + '$, $n = ' + n + '$ and $p = ' + p + '$, each correct to the nearest whole number. Find the lower bound of $w$.', r, 'Small $m$, big $n$ and $p$: $' + (m - 0.5) + ' - ' + (n + 0.5) + ' \\times ' + (p + 0.5) + ' = ' + r + '$.'); }),
    g('denominator', function () { var p = rint(20, 60), q = rint(10, 19), s = rint(3, 9); return sf3('$y = \\dfrac{p + q}{s}$. $p = ' + p + '$, $q = ' + q + '$ and $s = ' + s + '$, each correct to the nearest whole number. Find the upper bound of $y$.', (p + q + 1) / (s - 0.5), 'Big top, small bottom: $' + (p + q + 1) + ' \\div ' + (s - 0.5) + '$.'); }),
    g('denominator', function () { var p = rint(40, 90), q = rint(8, 15), s = rint(2, 5); return sf3('$y = \\dfrac{p}{q - s}$. $p = ' + p + '$, $q = ' + q + '$ and $s = ' + s + '$, each correct to the nearest whole number. Find the upper bound of $y$.', (p + 0.5) / ((q - 0.5) - (s + 0.5)), 'Big $p$, small bottom: $' + (p + 0.5) + ' \\div (' + (q - 0.5) + ' - ' + (s + 0.5) + ')$.'); }),
    g('choose-bounds', function () { var up = pick([true, false]); return mc('$F = \\dfrac{a - b}{c}$, where all values are positive and $a \\gt b$. For the ' + (up ? 'upper' : 'lower') + ' bound of $F$, which do you use?', up ? 'upper $a$, lower $b$, lower $c$' : 'lower $a$, upper $b$, upper $c$', ['upper $a$, upper $b$, upper $c$', 'lower $a$, lower $b$, lower $c$', up ? 'lower $a$, upper $b$, upper $c$' : 'upper $a$, lower $b$, lower $c$'], up ? 'A big top and a small bottom make the answer big.' : 'A small top and a big bottom make the answer small.'); }),
    f('sig-fig-bounds', { kind: 'mcq', q: '$d = 20$, correct to $2$ significant figures. What are the lower and upper bounds?', options: ['$19.5$ and $20.5$', '$19.95$ and $20.05$', '$15$ and $25$', '$19$ and $21$'], answer: 0, why: 'The second figure is in the units column, so the unit is 1 and the gap is $0.5$.' }),
    g('sig-fig-bounds', function () { var m = rint(21, 89); return num('$r = ' + fx(m, -1) + '$, correct to $2$ significant figures. Find the upper bound of $C = 10r + 3$.', val(10 * (m * 10 + 5) + 300, -2), 'Upper bound of $r$ is $' + dec(m * 10 + 5, -2) + '$, then $10r + 3$.'); }),
    g('square', function () { var x = rint(3, 12), c = rint(10, 30), r = (x + 0.5) * (x + 0.5) - (c - 0.5); return num('$z = x^{2} - c$. $x = ' + x + '$ and $c = ' + c + '$, each correct to the nearest whole number. Find the upper bound of $z$.', r, '$' + (x + 0.5) + '^{2} - ' + (c - 0.5) + ' = ' + r + '$.'); })
  ] };

  /* ---------------- 1-8-T6 speed and density ---------------- */
  function dt() { return { d: rint(12, 60) * 10, t: rint(11, 40) }; }
  function dq(k) { return 'A car goes $' + k.d + '$ m (to the nearest $10$ m) in $' + k.t + '$ seconds (to the nearest second). '; }
  function mv() { return { m: rint(150, 900), v: rint(20, 80) }; }
  function mq(k) { return 'A block has mass $' + k.m + '$ g (to the nearest gram) and volume $' + k.v + '$ cm$^3$ (to the nearest cm$^3$). '; }
  B['1-8-T6'] = { title: 'Bounds with speed or density', items: [
    g('greatest-speed', function () { var k = dt(); return sf3(dq(k) + 'Find the greatest possible speed in m/s.', (k.d + 5) / (k.t - 0.5), 'Greatest speed $= ' + (k.d + 5) + ' \\div ' + (k.t - 0.5) + '$.'); }),
    g('greatest-speed', function () { var k = dt(); return sf3(dq(k) + 'Work out the upper bound of the speed in m/s.', (k.d + 5) / (k.t - 0.5), 'Long distance over short time: $' + (k.d + 5) + ' \\div ' + (k.t - 0.5) + '$.'); }),
    g('least-speed', function () { var k = dt(); return sf3(dq(k) + 'Find the least possible speed in m/s.', (k.d - 5) / (k.t + 0.5), 'Least speed $= ' + (k.d - 5) + ' \\div ' + (k.t + 0.5) + '$.'); }),
    g('least-speed', function () { var k = dt(); return sf3(dq(k) + 'Work out the lower bound of the speed in m/s.', (k.d - 5) / (k.t + 0.5), 'Short distance over long time: $' + (k.d - 5) + ' \\div ' + (k.t + 0.5) + '$.'); }),
    g('greatest-density', function () { var k = mv(); return sf3(mq(k) + 'Find the greatest possible density in g/cm$^3$.', (k.m + 0.5) / (k.v - 0.5), 'Big mass over small volume: $' + (k.m + 0.5) + ' \\div ' + (k.v - 0.5) + '$.'); }),
    g('least-density', function () { var k = mv(); return sf3(mq(k) + 'Find the least possible density in g/cm$^3$.', (k.m - 0.5) / (k.v + 0.5), 'Small mass over big volume: $' + (k.m - 0.5) + ' \\div ' + (k.v + 0.5) + '$.'); }),
    g('choose-bounds', function () { var w = pick([['greatest speed', 'biggest distance $\\div$ smallest time', 'smallest distance $\\div$ biggest time'], ['least speed', 'smallest distance $\\div$ biggest time', 'biggest distance $\\div$ smallest time'], ['greatest density', 'biggest mass $\\div$ smallest volume', 'smallest mass $\\div$ biggest volume']]); return mc('How do you find the ' + w[0] + '?', w[1], [w[2], w[0].indexOf('density') > 0 ? 'biggest mass $\\div$ biggest volume' : 'biggest distance $\\div$ biggest time', w[0].indexOf('density') > 0 ? 'smallest mass $\\div$ smallest volume' : 'smallest distance $\\div$ smallest time'], 'The top and the bottom take opposite bounds.'); }),
    g('show-that', function () {
      var t = rint(12, 30), lim = rint(8, 20), over = pick([true, false]), d = over ? lim * t + t + 10 : lim * t - t - 10;
      d = Math.round(d / 10) * 10; var hi = (d + 5) / (t - 0.5), lo = (d - 5) / (t + 0.5);
      var right = lo > lim ? 'Yes, because even the least speed is more than ' + lim + ' m/s' : hi < lim ? 'No, because even the greatest speed is less than ' + lim + ' m/s' : 'You cannot be sure, because ' + lim + ' m/s is between the two bounds';
      return mc('A cyclist rides $' + d + '$ m (nearest $10$ m) in $' + t + '$ s (nearest second). Was the speed definitely more than $' + lim + '$ m/s?', right, ['Yes, because even the least speed is more than ' + lim + ' m/s', 'No, because even the greatest speed is less than ' + lim + ' m/s', 'You cannot be sure, because ' + lim + ' m/s is between the two bounds', 'Yes, because the greatest speed is the answer'], 'Least speed $= ' + (d - 5) + ' \\div ' + (t + 0.5) + ' = ' + R.roundDp(lo, 2) + '$ and greatest $= ' + (d + 5) + ' \\div ' + (t - 0.5) + ' = ' + R.roundDp(hi, 2) + '$.');
    }),
    g('time-bound', function () { var k = dt(), s = rint(4, 15); return sf3('A distance is $' + k.d + '$ m (nearest $10$ m). The speed is $' + s + '$ m/s (nearest whole number). Find the greatest possible time in seconds.', (k.d + 5) / (s - 0.5), 'Time $=$ distance $\\div$ speed. Big over small: $' + (k.d + 5) + ' \\div ' + (s - 0.5) + '$.'); }),
    g('mass-bound', function () { var d = rint(21, 89), v = rint(20, 90); return num('A metal has density $' + fx(d, -1) + '$ g/cm$^3$ (to $1$ decimal place). A piece has volume $' + v + '$ cm$^3$ (nearest cm$^3$). Find the greatest possible mass in grams. Write all the figures.', val((d * 10 + 5) * (v * 10 + 5), -3), 'Mass $=$ density $\\times$ volume $= ' + dec(d * 10 + 5, -2) + ' \\times ' + dec(v * 10 + 5, -1) + '$.'); })
  ] };

  /* ---------------- 1-8-T7 bounds in shapes ---------------- */
  function rect() { var a = rint(61, 150), b = rint(51, 99); return { a: a, b: b }; }
  function lenq(x) { return '$' + fx(x, -1) + '$'; }
  function hi(x) { return x * 10 + 5; }
  function lo(x) { return x * 10 - 5; }
  function shaded(k) { return 'A rectangle is ' + lenq(k.a) + ' cm by ' + lenq(k.b) + ' cm. A rectangle ' + lenq(k.c) + ' cm by ' + lenq(k.d) + ' cm is cut out of it. All lengths are correct to $1$ decimal place. '; }
  function cut() { var k = rect(); k.c = rint(21, 45); k.d = rint(11, 39); return k; }
  B['1-8-T7'] = { title: 'Bounds in a shape or solid', items: [
    g('area', function () { var k = rect(); return num('A rectangle is ' + lenq(k.a) + ' cm by ' + lenq(k.b) + ' cm, each correct to $1$ decimal place. Find the upper bound of its area in cm$^2$. Write all the figures.', val(hi(k.a) * hi(k.b), -4), '$' + dec(hi(k.a), -2) + ' \\times ' + dec(hi(k.b), -2) + ' = ' + dec(hi(k.a) * hi(k.b), -4) + '$.'); }),
    g('area', function () { var k = rect(); return num('A rectangle is ' + lenq(k.a) + ' cm by ' + lenq(k.b) + ' cm, each correct to $1$ decimal place. Find the lower bound of its area in cm$^2$. Write all the figures.', val(lo(k.a) * lo(k.b), -4), '$' + dec(lo(k.a), -2) + ' \\times ' + dec(lo(k.b), -2) + ' = ' + dec(lo(k.a) * lo(k.b), -4) + '$.'); }),
    g('shaded', function () { var k = cut(), r = hi(k.a) * hi(k.b) - lo(k.c) * lo(k.d); return num(shaded(k) + 'Find the upper bound of the shaded area in cm$^2$. Write all the figures.', val(r, -4), '$' + dec(hi(k.a), -2) + ' \\times ' + dec(hi(k.b), -2) + ' - ' + dec(lo(k.c), -2) + ' \\times ' + dec(lo(k.d), -2) + ' = ' + dec(r, -4) + '$.'); }),
    g('shaded', function () { var k = cut(), r = lo(k.a) * lo(k.b) - hi(k.c) * hi(k.d); return num(shaded(k) + 'Find the lower bound of the shaded area in cm$^2$. Write all the figures.', val(r, -4), '$' + dec(lo(k.a), -2) + ' \\times ' + dec(lo(k.b), -2) + ' - ' + dec(hi(k.c), -2) + ' \\times ' + dec(hi(k.d), -2) + ' = ' + dec(r, -4) + '$.'); }),
    g('volume', function () { var a = rint(5, 15), b = rint(3, 9), c = rint(2, 8); return num('A box is $' + a + '$ cm by $' + b + '$ cm by $' + c + '$ cm, each correct to the nearest cm. Find the upper bound of its volume in cm$^3$.', (a + 0.5) * (b + 0.5) * (c + 0.5), '$' + (a + 0.5) + ' \\times ' + (b + 0.5) + ' \\times ' + (c + 0.5) + ' = ' + (a + 0.5) * (b + 0.5) * (c + 0.5) + '$.'); }),
    g('volume', function () { var s = rint(4, 20); return num('A cube has side $' + s + '$ cm, correct to the nearest cm. Find the lower bound of its volume in cm$^3$.', Math.pow(s - 0.5, 3), '$' + (s - 0.5) + '^{3} = ' + Math.pow(s - 0.5, 3) + '$.'); }),
    g('circle', function () { var r = rint(4, 20); return sf3('A circle has radius $' + r + '$ cm, correct to the nearest cm. Find the upper bound of its area in cm$^2$.', Math.PI * (r + 0.5) * (r + 0.5), '$\\pi \\times ' + (r + 0.5) + '^{2}$.'); }),
    g('choose-bounds', function () { var up = pick([true, false]); return mc('A square hole is cut from a square sheet. For the ' + (up ? 'upper' : 'lower') + ' bound of the area left, which do you use?', (up ? 'upper' : 'lower') + ' bound for the sheet and ' + (up ? 'lower' : 'upper') + ' bound for the hole', ['upper bound for both', 'lower bound for both', (up ? 'lower' : 'upper') + ' bound for the sheet and ' + (up ? 'upper' : 'lower') + ' bound for the hole'], 'The hole is taken away, so it takes the opposite bound to the sheet.'); }),
    g('triangle', function () { var b = rint(6, 30), h = rint(4, 20); return num('A triangle has base $' + b + '$ cm and height $' + h + '$ cm, each correct to the nearest cm. Find the upper bound of its area in cm$^2$.', (b + 0.5) * (h + 0.5) / 2, '$\\frac{1}{2} \\times ' + (b + 0.5) + ' \\times ' + (h + 0.5) + ' = ' + (b + 0.5) * (h + 0.5) / 2 + '$.'); }),
    g('perimeter', function () { var k = rect(); return num('A rectangle is ' + lenq(k.a) + ' cm by ' + lenq(k.b) + ' cm, each correct to $1$ decimal place. Find the upper bound of its perimeter in cm.', val(2 * (hi(k.a) + hi(k.b)), -2), '$2 \\times (' + dec(hi(k.a), -2) + ' + ' + dec(hi(k.b), -2) + ') = ' + dec(2 * (hi(k.a) + hi(k.b)), -2) + '$.'); })
  ] };

  /* ---------------- 1-9 standard form ---------------- */
  function digits() { return rint(1, 9) * 100 + rint(0, 9) * 10 + rint(1, 9); }
  function toStd(big) {
    var m = digits(), e = big ? rint(3, 8) : -rint(5, 9), x = dec(m, e), p = e + 2, fr = dec(m, -2);
    return mc('Write $' + gap(x) + '$ in standard form.', sft(fr, p), [sft(dec(m, -1), p - 1), sft(fr, -p), sft(fr, p + (big ? 1 : -1)), sft(dec(m, -3), p + 1)], 'Move the point until one non-zero digit is in front: $' + sfm(fr, p) + '$. ' + (big ? 'A big number has a positive power.' : 'A small number has a negative power.'));
  }
  B['1-9-T1'] = { title: 'Write a number in standard form', items: [
    g('big', function () { return toStd(true); }),
    g('big', function () { return toStd(true); }),
    g('small', function () { return toStd(false); }),
    g('small', function () { return toStd(false); }),
    g('find-power', function () { var m = digits(), e = rint(3, 8); return num('$' + gap(dec(m, e)) + ' = ' + dec(m, -2) + ' \\times 10^{n}$. Find $n$.', e + 2, 'The point moves ' + (e + 2) + ' places.'); }),
    g('find-power', function () { var m = digits(), e = -rint(5, 9); return num('$' + dec(m, e) + ' = ' + dec(m, -2) + ' \\times 10^{n}$. Find $n$.', e + 2, 'The point moves ' + (-e - 2) + ' places and the number is less than 1, so $n = ' + (e + 2) + '$.'); }),
    g('fix-form', function () { var m = rint(11, 99); if (m % 10 === 0) m += 1; var p = rint(3, 9); return mc('Write $' + sfm(m, p) + '$ in standard form.', sft(dec(m, -1), p + 1), [sft(dec(m, -1), p - 1), sft(dec(m, -1), p), sft(dec(m, -2), p + 2)], 'The front must be from 1 to under 10. Divide it by 10 and add 1 to the power.'); }),
    g('fix-form', function () { var m = rint(11, 99); if (m % 10 === 0) m += 1; var p = rint(3, 9); return mc('Write $' + sfm(dec(m, -2), p) + '$ in standard form.', sft(dec(m, -1), p - 1), [sft(dec(m, -1), p + 1), sft(dec(m, -1), p), sft(m, p - 2)], 'Multiply the front by 10 and take 1 from the power.'); }),
    f('spot-form', { kind: 'mcq', q: 'Which number is in standard form?', options: ['$4.7 \\times 10^{6}$', '$47 \\times 10^{5}$', '$0.47 \\times 10^{7}$', '$4.7 \\times 6^{10}$'], answer: 0, why: 'Standard form is a number from 1 to under 10, times a power of ten.' }),
    f('spot-form', { kind: 'multi', q: 'Which numbers are in standard form? Select all that apply.', options: ['$1 \\times 10^{-3}$', '$9.99 \\times 10^{8}$', '$10 \\times 10^{2}$', '$0.5 \\times 10^{4}$'], answers: [0, 1], why: 'The front number must be at least 1 and less than 10.' })
  ] };

  function toOrd(neg) {
    var m = rint(11, 99); if (m % 10 === 0) m += 3; var p = neg ? -rint(2, 6) : rint(3, 7);
    return num('Write $' + sfm(dec(m, -1), p) + '$ as an ordinary number.', val(m, p - 1), 'Move the point ' + Math.abs(p) + ' places ' + (neg ? 'left' : 'right') + ': $' + gap(dec(m, p - 1)) + '$.', { tol: Math.abs(val(m, p - 1)) * 1e-9, display: '$' + dec(m, p - 1) + '$' });
  }
  function ordMc(neg) {
    var m = digits(), p = neg ? -rint(3, 6) : rint(4, 7);
    function s(k) { return '$' + gap(dec(m, k - 2)) + '$'; }
    return mc('Which is $' + sfm(dec(m, -2), p) + '$ as an ordinary number?', s(p), [s(p - 1), s(p + 1), s(-p)], 'The power is ' + p + ', so the point moves ' + Math.abs(p) + ' places ' + (neg ? 'left' : 'right') + '.');
  }
  B['1-9-T2'] = { title: 'Write as an ordinary number', items: [
    g('positive', function () { return toOrd(false); }),
    g('positive', function () { return toOrd(false); }),
    g('positive', function () { return ordMc(false); }),
    g('negative', function () { return toOrd(true); }),
    g('negative', function () { return toOrd(true); }),
    g('negative', function () { return ordMc(true); }),
    g('direction', function () { var p = rint(2, 9) * pick([1, -1]); return mc('To write $' + sfm('6.2', p) + '$ as an ordinary number, how does the decimal point move?', Math.abs(p) + ' places to the ' + (p > 0 ? 'right' : 'left'), [Math.abs(p) + ' places to the ' + (p > 0 ? 'left' : 'right'), (Math.abs(p) - 1) + ' places to the ' + (p > 0 ? 'right' : 'left'), (Math.abs(p) + 1) + ' places to the ' + (p > 0 ? 'right' : 'left')], 'A positive power moves right. A negative power moves left.'); }),
    g('zeros', function () { var p = rint(3, 8), d = rint(2, 9); return num('How many zeros are there when $' + sfm(d, p) + '$ is written as an ordinary number?', p, 'It is ' + d + ' followed by ' + p + ' zeros.'); }),
    g('size', function () { var p = rint(3, 7); return mc('Which of these is less than 1?', sft('7.9', -p), [sft('1.1', p), sft('7.9', p - 1), sft('1.0', 1)], 'Only a negative power gives a number less than 1.'); }),
    f('zeros', { kind: 'num', q: 'Write $3 \\times 10^{-4}$ as an ordinary number.', answer: 0.0003, tol: 1e-12, display: '$0.0003$', why: 'The point moves 4 places left.' })
  ] };

  /* results built as whole numbers: front product then normalised */
  function opt3(q, m, e, why) {
    var n = norm(m, e);
    return mc(q + ' Give your answer in standard form.', sft(n[0], n[1]), [sft(n[0], n[1] - 1), sft(n[0], n[1] + 1), sft(n[0], n[1] + 2), sft(n[0], -n[1])], why + ' In standard form: $' + sfm(n[0], n[1]) + '$.');
  }
  function mult(big) {
    var a = rint(2, 9), b = rint(2, 9); if (big) while (a * b < 10) { a = rint(3, 9); b = rint(3, 9); }
    var m = rint(3, 40), n = rint(3, 40) * pick([1, -1]);
    return opt3('Work out $(' + sfm(a, m) + ') \\times (' + sfm(b, n) + ')$.', a * b, m + n, '$' + a + ' \\times ' + b + ' = ' + a * b + '$ and add the powers: ' + (m + n) + '.');
  }
  function divi() {
    var b = pick([2, 4, 5, 8]), q = pick(b === 2 ? [15, 25, 35, 45] : b === 4 ? [5, 15] : b === 5 ? [12, 14, 16, 8, 4] : [5]);
    var a10 = q * b, m = rint(10, 40), n = rint(2, 9) * pick([1, -1]);
    return opt3('Work out $(' + sfm(dec(a10, -1), m) + ') \\div (' + sfm(b, n) + ')$.', q, m - n - 1, '$' + dec(a10, -1) + ' \\div ' + b + ' = ' + dec(q, -1) + '$ and subtract the powers: ' + (m - n) + '.');
  }
  function addsub(sign) {
    var p = rint(4, 30), a = rint(2, 9), b = rint(2, 9), s = sign > 0 ? a * 10 + b : a * 10 - b;
    return opt3('Work out $(' + sfm(a, p) + ') ' + (sign > 0 ? '+' : '-') + ' (' + sfm(b, p - 1) + ')$.', s, p - 1, 'Match the powers: $' + a * 10 + ' \\times 10^{' + (p - 1) + '} ' + (sign > 0 ? '+ ' : '- ') + b + ' \\times 10^{' + (p - 1) + '} = ' + s + ' \\times 10^{' + (p - 1) + '}$.');
  }
  B['1-9-T3'] = { title: 'Calculate with numbers in standard form', items: [
    g('multiply', function () { return mult(false); }),
    g('multiply', function () { return mult(true); }),
    g('multiply', function () { return mult(true); }),
    g('divide', divi),
    g('divide', divi),
    g('add', function () { return addsub(1); }),
    g('subtract', function () { return addsub(-1); }),
    g('find-power', function () { var a = rint(4, 9), b = rint(4, 9), m = -rint(5, 40), n = rint(60, 200); return num('$(' + sfm(a, m) + ') \\times (' + sfm(b, n) + ')$ is written in standard form $k \\times 10^{t}$. Find $t$.', m + n + 1, 'Add the powers: $' + (m + n) + '$. Then $' + a * b + '$ is 10 or more, so add 1.'); }),
    g('find-power', function () { var b = rint(5, 9), a = rint(2, b - 1), m = rint(20, 90), n = -rint(3, 30); return num('$(' + sfm(a, m) + ') \\div (' + sfm(b, n) + ')$ is written in standard form $k \\times 10^{t}$. Find $t$.', m - n - 1, 'Subtract the powers: $' + (m - n) + '$. The front $' + a + ' \\div ' + b + '$ is less than 1, so take 1 away.'); }),
    f('rule', { kind: 'mcq', q: 'When you multiply two numbers in standard form, what do you do with the powers of 10?', options: ['Add them', 'Multiply them', 'Subtract them', 'Keep the bigger one'], answer: 0, why: '$10^{a} \\times 10^{b} = 10^{a+b}$.' })
  ] };

  var PLANETS = ['P', 'Q', 'R', 'S'];
  function table() {
    var ps = [3, 4, 5, 6, 7, 8].sort(function () { return Math.random() - 0.5; }).slice(0, 4), fr = [];
    var i; for (i = 0; i < 4; i++) fr.push(rint(11, 99));
    var rows = PLANETS.map(function (n, j) { return '<tr><td>' + n + '</td><td>$' + sfm(dec(fr[j], -1), ps[j]) + '$</td></tr>'; });
    return { ps: ps, fr: fr, html: 'The table shows the number of people in four areas.<table><tr><th>Area</th><th>People</th></tr>' + rows.join('') + '</table>' };
  }
  function extreme(big) {
    var t = table(), best = t.ps.indexOf(Math[big ? 'max' : 'min'].apply(null, t.ps));
    return mc(t.html + 'Which area has the ' + (big ? 'most' : 'fewest') + ' people?', 'Area ' + PLANETS[best], PLANETS.filter(function (x, i) { return i !== best; }).map(function (x) { return 'Area ' + x; }), 'Look at the powers first. The ' + (big ? 'biggest' : 'smallest') + ' power is $10^{' + t.ps[best] + '}$.');
  }
  function sumdiff(add) {
    var p = rint(4, 9), a = rint(21, 89), b = rint(21, 89), r = add ? a * 10 + b : a * 10 - b;
    return opt3('Town A has $' + sfm(dec(a, -1), p) + '$ people. Town B has $' + sfm(dec(b, -1), p - 1) + '$ people. Work out ' + (add ? 'the total' : 'how many more people A has than B') + '.', r, p - 2, 'Match the powers: $' + dec(a, -1) + ' \\times 10^{' + p + '} ' + (add ? '+' : '-') + ' ' + dec(b, -2) + ' \\times 10^{' + p + '}$.');
  }
  B['1-9-T4'] = { title: 'Compare quantities from a table in standard form', items: [
    g('largest', function () { return extreme(true); }),
    g('smallest', function () { return extreme(false); }),
    g('difference', function () { return sumdiff(false); }),
    g('difference', function () { return sumdiff(false); }),
    g('total', function () { return sumdiff(true); }),
    g('how-many-times', function () { var b = rint(11, 30), k = pick([20, 25, 40, 50, 200, 300, 400]), p = rint(3, 7); var n = norm(b * k, p - 1), bn = norm(b, p - 1); return num('A lake holds $' + sfm(n[0], n[1]) + '$ litres. A pond holds $' + sfm(bn[0], bn[1]) + '$ litres. The lake holds $k$ times as much as the pond. Find $k$.', k, '$k = (' + sfm(n[0], n[1]) + ') \\div (' + sfm(bn[0], bn[1]) + ') = ' + k + '$.'); }),
    g('ratio', function () { var b = rint(11, 30), k = pick([30, 50, 60, 200, 500, 800]), p = rint(3, 7); var n = norm(b * k, p - 1), bn = norm(b, p - 1); return num('A small island has area $' + sfm(bn[0], bn[1]) + '$ km$^2$. A big island has area $' + sfm(n[0], n[1]) + '$ km$^2$. The ratio small : big is $1 : n$. Find $n$.', k, '$n =$ big $\\div$ small $= ' + k + '$.'); }),
    g('how-many-times', function () { var a = rint(20, 90), b = rint(11, 19), p = rint(5, 8), q = p - rint(2, 3), x = a / b * Math.pow(10, p - q), r = Math.round(x); return num('Country X has $' + sfm(dec(a, -1), p) + '$ cars. Country Y has $' + sfm(dec(b, -1), q) + '$ cars. How many times as many cars does X have? Give your answer to the nearest whole number.', r, '$' + dec(a, -1) + ' \\div ' + dec(b, -1) + ' \\times 10^{' + (p - q) + '} = ' + r + '$ to the nearest whole number.'); }),
    f('compare', { kind: 'mcq', q: 'Which is bigger: $6.8 \\times 10^{3}$ or $1.2 \\times 10^{4}$?', options: ['$1.2 \\times 10^{4}$, because its power is bigger', '$6.8 \\times 10^{3}$, because $6.8$ is bigger than $1.2$', 'They are equal', '$6.8 \\times 10^{3}$, because 3 comes before 4'], answer: 0, why: '$1.2 \\times 10^{4} = 12\\,000$ and $6.8 \\times 10^{3} = 6800$.' }),
    f('compare', { kind: 'mcq', q: 'Which is the smallest?', options: ['$9.1 \\times 10^{-5}$', '$1.3 \\times 10^{-4}$', '$2.0 \\times 10^{2}$', '$5.5 \\times 10^{-3}$'], answer: 0, why: '$-5$ is the smallest power.' })
  ] };

  function power(k) {
    var a = rint(4, 9), n = rint(8, 40), front = Math.pow(a, k), nn = norm(front, k * n);
    return opt3('$x = ' + sfm(a, n) + '$. Work out $x^{' + k + '}$.', front, k * n, '$' + a + '^{' + k + '} \\times 10^{' + k * n + '} = ' + front + ' \\times 10^{' + k * n + '}$.');
  }
  function lettersSq(k) {
    return mc('$x = a \\times 10^{n}$, where $' + (k === 2 ? '4' : '5') + ' \\leqslant a \\lt ' + (k === 2 ? '10' : '10') + '$. Which is $x^{' + k + '}$ in standard form?', k === 2 ? '$\\dfrac{a^{2}}{10} \\times 10^{2n+1}$' : '$\\dfrac{a^{3}}{100} \\times 10^{3n+2}$', k === 2 ? ['$a^{2} \\times 10^{2n}$', '$\\dfrac{a^{2}}{10} \\times 10^{2n-1}$', '$\\dfrac{a^{2}}{10} \\times 10^{n+3}$'] : ['$a^{3} \\times 10^{3n}$', '$\\dfrac{a^{3}}{100} \\times 10^{3n-2}$', '$\\dfrac{a^{3}}{10} \\times 10^{3n+1}$'], k === 2 ? '$a^{2}$ is from 16 to under 100, so divide by 10 and add 1 to the power.' : '$a^{3}$ is from 125 to under 1000, so divide by 100 and add 2 to the power.');
  }
  B['1-9-T5'] = { title: 'Standard form with a formula', items: [
    g('square', function () { return power(2); }),
    g('square', function () { return power(2); }),
    g('cube', function () { return power(3); }),
    g('invert', function () { var a = pick([2, 4, 5, 8]), n = rint(5, 30), f1 = 1000 / a; return opt3('$y = ' + sfm(a, n) + '$. Work out $\\dfrac{1}{y}$.', f1, -n - 3, '$\\dfrac{1}{' + a + '} = ' + dec(f1, -3) + '$, so $\\dfrac{1}{y} = ' + dec(f1, -3) + ' \\times 10^{' + -n + '}$.'); }),
    g('invert', function () { var a = pick([2, 4, 5, 8]), n = rint(5, 30), k = pick([2, 4, 5, 8]); var r = 1000 * k / a; return opt3('$T = \\dfrac{' + k + '}{v}$ and $v = ' + sfm(a, n) + '$. Work out $T$.', r, -n - 3, '$' + k + ' \\div ' + a + ' = ' + dec(r, -3) + '$ and the power is $10^{' + -n + '}$.'); }),
    g('formula', function () { var a = rint(2, 6), n = rint(4, 20), m = pick([4, 6, 8]), mm = rint(4, 20); return opt3('$E = mv^{2}$, with $m = ' + sfm(m, mm) + '$ and $v = ' + sfm(a, n) + '$. Work out $E$.', m * a * a, mm + 2 * n, '$' + m + ' \\times ' + a + '^{2} = ' + m * a * a + '$ and the power is $' + mm + ' + ' + 2 * n + '$.'); }),
    g('find-power', function () { var a = rint(4, 9), n = rint(10, 90); return num('$p = ' + sfm(a, n) + '$. $p^{2}$ is written in standard form as $k \\times 10^{t}$. Find $t$.', 2 * n + 1, '$p^{2} = ' + a * a + ' \\times 10^{' + 2 * n + '}$. Move one power of ten: $t = ' + (2 * n + 1) + '$.'); }),
    g('letters', function () { return lettersSq(2); }),
    g('letters', function () { return lettersSq(3); }),
    g('find-front', function () { var a = rint(4, 9), n = rint(10, 90); return num('$p = ' + sfm(a, n) + '$. $p^{2} = k \\times 10^{t}$ in standard form. Find $k$.', a * a / 10, '$p^{2} = ' + a * a + ' \\times 10^{' + 2 * n + '}$, so $k = ' + a * a / 10 + '$.'); })
  ] };

  function alg(kind) {
    var s = pick(kind === 'half3' ? [4, 6, 7, 8, 9] : kind === 'sq' ? [4, 5, 6, 7, 8, 9, 11, 12] : [5, 6, 7, 8, 9]);
    var k = rint(2, 8), numv, exp, newk, q;
    if (kind === 'half3') { numv = s * s * s; newk = 3 * k; q = '(' + sfm(s * s, 2 * k + 'n') + ')^{\\frac{3}{2}}'; }
    else if (kind === 'sq') { numv = s * s; newk = 2 * k; q = '(' + sfm(s, k + 'n') + ')^{2}'; }
    else { numv = s * s * s; newk = 3 * k; q = '(' + sfm(s, k + 'n') + ')^{3}'; }
    var shift = String(numv).length - 1, fr = dec(numv, -shift);
    return mc('$n$ is a positive integer. Write $' + q + '$ in standard form.', sft(fr, newk + 'n+' + shift), [sft(numv, newk + 'n'), sft(fr, newk + 'n-' + shift), sft(fr, newk + 'n'), sft(fr, k + 'n+' + shift)], 'You get $' + numv + ' \\times 10^{' + newk + 'n}$. Then make the front from 1 to under 10.');
  }
  B['1-9-T6'] = { title: 'Standard form with algebra', items: [
    g('square', function () { return alg('sq'); }),
    g('square', function () { return alg('sq'); }),
    g('cube', function () { return alg('cube'); }),
    g('fraction-power', function () { return alg('half3'); }),
    g('fraction-power', function () { return alg('half3'); }),
    g('square-root', function () { var s = rint(2, 9), k = rint(2, 9); return mc('$n$ is a positive integer. Write $\\sqrt{' + sfm(s * s, 2 * k + 'n') + '}$ in standard form.', sft(s, k + 'n'), [sft(dec(s * s * 5, -1), k + 'n'), sft(s, 2 * k + 'n'), sft(s, k + 'n-1'), sft(s * s, k + 'n')], 'Root each part: $\\sqrt{' + s * s + '} = ' + s + '$ and halve the power.'); }),
    g('index', function () { var k = rint(3, 15), p = pick([[3, 2], [1, 2], [2, 1], [3, 1]]); var base = 2 * k; return num('$(10^{' + base + 'n})^{' + (p[1] === 1 ? p[0] : '\\frac{' + p[0] + '}{' + p[1] + '}') + '} = 10^{cn}$. Find $c$.', base * p[0] / p[1], 'Multiply the indices: $' + base + 'n \\times ' + (p[1] === 1 ? p[0] : '\\frac{' + p[0] + '}{' + p[1] + '}') + ' = ' + base * p[0] / p[1] + 'n$.'); }),
    g('number-part', function () { var s = rint(2, 9); var p = pick([['\\frac{3}{2}', s * s, s * s * s, 'Square root, then cube.'], ['\\frac{1}{2}', s * s, s, 'This is the square root.']]); return num('Work out $' + p[1] + '^{' + p[0] + '}$.', p[2], p[3] + ' The answer is ' + p[2] + '.'); }),
    g('fix-front', function () { var v = pick([125, 216, 343, 512, 729]), k = rint(2, 9) * 3; return mc('Write $' + sfm(v, k + 'n') + '$ in standard form.', sft(dec(v, -2), k + 'n+2'), [sft(dec(v, -2), k + 'n-2'), sft(dec(v, -1), k + 'n+1'), sft(dec(v, -2), k + 'n'), sft(dec(v, -2), (k + 2) + 'n')], 'Divide the front by 100 and add 2 to the power.'); }),
    g('fix-front', function () { var v = rint(11, 99), k = rint(3, 20); if (v % 10 === 0) v += 1; return mc('Write $' + sfm(v, k + 'n') + '$ in standard form.', sft(dec(v, -1), k + 'n+1'), [sft(dec(v, -1), k + 'n-1'), sft(dec(v, -1), k + 'n'), sft(dec(v, -1), (k + 1) + 'n')], 'Divide the front by 10 and add 1 to the power.'); })
  ] };

  /* ---------------- 1-10 applying number ---------------- */
  var CUR = [['rupees', [150, 200, 250, 280]], ['yen', [160, 180, 190]], ['rand', [20, 22, 24]], ['pesos', [21, 24, 26]], ['baht', [44, 45, 48]]];
  function cur() { var c = pick(CUR); return { n: c[0], r: pick(c[1]) }; }
  function ratioQ() {
    var c = cur(), a = rint(1, 3), b = a + rint(1, 4), part = rint(3, 20) * 100, left = part * (a + b), d = pick([3, 4, 5]), total = left * d / (d - 1);
    if (total % 1) { part *= d - 1; left = part * (a + b); total = left * d / (d - 1); }
    return { c: c, a: a, b: b, d: d, part: part, left: left, total: total };
  }
  function ratioText(k) { return 'Ali has ' + k.total + ' ' + k.c.n + '. He changes $\\frac{1}{' + k.d + '}$ of it into euros. He shares the rest between food and travel in the ratio $' + k.a + ' : ' + k.b + '$. '; }
  B['1-10-T1'] = { title: 'Currency conversion', items: [
    g('multiply', function () { var c = cur(), x = rint(20, 300); return num('1 dollar $= ' + c.r + '$ ' + c.n + '. Change ' + x + ' dollars into ' + c.n + '.', x * c.r, '$' + x + ' \\times ' + c.r + ' = ' + x * c.r + '$.'); }),
    g('multiply', function () { var x = rint(12, 90) * 10, r = pick([112, 115, 124, 125]); return num('1 pound $= ' + dec(r, -2) + '$ euros. Change ' + x + ' pounds into euros.', val(x * r, -2), '$' + x + ' \\times ' + dec(r, -2) + ' = ' + dec(x * r, -2) + '$.'); }),
    g('divide', function () { var c = cur(), x = rint(20, 300); return num('1 dollar $= ' + c.r + '$ ' + c.n + '. Change ' + x * c.r + ' ' + c.n + ' into dollars.', x, 'Divide to go back: $' + x * c.r + ' \\div ' + c.r + ' = ' + x + '$.'); }),
    g('divide', function () { var x = rint(12, 90) * 10, r = pick([125, 150, 160, 175]); return num('1 pound $= ' + dec(r, -2) + '$ dollars. Change ' + dec(x * r, -2) + ' dollars into pounds.', x, '$' + dec(x * r, -2) + ' \\div ' + dec(r, -2) + ' = ' + x + '$.'); }),
    g('amount-left', function () { var k = ratioQ(); return num(ratioText(k) + 'How many ' + k.c.n + ' are left after changing money into euros?', k.left, '$' + k.total + ' \\times \\left(1 - \\frac{1}{' + k.d + '}\\right) = ' + k.left + '$.'); }),
    g('ratio-difference', function () { var k = ratioQ(), r = (k.b - k.a) * k.part; return num(ratioText(k) + 'How much more is travel than food, in ' + k.c.n + '?', r, 'Left $= ' + k.left + '$. One part $= ' + k.part + '$. Difference $= ' + (k.b - k.a) + ' \\times ' + k.part + ' = ' + r + '$.'); }),
    g('ratio-share', function () { var k = ratioQ(); return num(ratioText(k) + 'How much is for travel, in ' + k.c.n + '?', k.b * k.part, 'One part $= ' + k.left + ' \\div ' + (k.a + k.b) + ' = ' + k.part + '$, so travel $= ' + k.b * k.part + '$.'); }),
    g('fraction-change', function () { var k = ratioQ(), e = k.total / k.d; var rate = pick([2, 4, 5]); if (e % rate) e = e * rate; return num('1 euro $= ' + rate + '$ dirhams. Sara has ' + e * k.d + ' dirhams. She changes $\\frac{1}{' + k.d + '}$ of it into euros. How many euros does she get?', e / rate, '$' + e * k.d + ' \\div ' + k.d + ' = ' + e + '$ dirhams, and $' + e + ' \\div ' + rate + ' = ' + e / rate + '$.'); }),
    g('which-way', function () { var c = cur(); return mc('1 dollar $= ' + c.r + '$ ' + c.n + '. How do you change $m$ ' + c.n + ' into dollars?', '$m \\div ' + c.r + '$', ['$m \\times ' + c.r + '$', '$' + c.r + ' \\div m$', '$m - ' + c.r + '$'], 'The rate starts from dollars, so going back you divide.'); }),
    g('find-rate', function () { var r = pick([3, 4, 5, 6, 8]), x = rint(20, 90); return num(x + ' pounds changes into ' + x * r + ' riyals. How many riyals do you get for 1 pound?', r, '$' + x * r + ' \\div ' + x + ' = ' + r + '$.'); })
  ] };

  function cmp() {
    var rx = pick([2, 4, 5]), ry = pick([3, 6, 8]), mid = rint(20, 90) * 2, d = rint(2, 9), big = pick([true, false]);
    var y = big ? mid + d : mid - d;
    return { rx: rx, ry: ry, mid: mid, px: mid * rx, py: y * ry, pym: y, d: d, big: big };
  }
  function cq(k) { return 'A phone costs ' + k.px + ' riyals in shop A and ' + k.py + ' rand in shop B. 1 dollar $= ' + k.rx + '$ riyals and 1 dollar $= ' + k.ry + '$ rand. '; }
  B['1-10-T2'] = { title: 'Compare prices in two currencies', items: [
    g('to-middle', function () { var k = cmp(); return num(cq(k) + 'What is the shop A price in dollars?', k.mid, '$' + k.px + ' \\div ' + k.rx + ' = ' + k.mid + '$.'); }),
    g('to-middle', function () { var k = cmp(); return num(cq(k) + 'What is the shop B price in dollars?', k.pym, '$' + k.py + ' \\div ' + k.ry + ' = ' + k.pym + '$.'); }),
    g('difference-middle', function () { var k = cmp(); return num(cq(k) + 'How many dollars cheaper is the cheaper shop?', k.d, 'A $= ' + k.mid + '$ and B $= ' + k.pym + '$ dollars. Difference $= ' + k.d + '$.'); }),
    g('difference-third', function () { var k = cmp(); return num(cq(k) + 'How much cheaper is the cheaper shop, in riyals?', k.d * k.rx, 'Difference is ' + k.d + ' dollars, and $' + k.d + ' \\times ' + k.rx + ' = ' + k.d * k.rx + '$ riyals.'); }),
    g('difference-third', function () { var k = cmp(); return num(cq(k) + 'How much cheaper is the cheaper shop, in rand?', k.d * k.ry, 'Difference is ' + k.d + ' dollars, and $' + k.d + ' \\times ' + k.ry + ' = ' + k.d * k.ry + '$ rand.'); }),
    g('which-cheaper', function () { var k = cmp(); return mc(cq(k) + 'Which shop is cheaper?', 'Shop ' + (k.big ? 'A' : 'B'), ['Shop ' + (k.big ? 'B' : 'A'), 'They cost the same', 'You cannot tell from these rates'], 'In dollars, A is ' + k.mid + ' and B is ' + k.pym + '.'); }),
    g('round', function () { var p = rint(150, 900), r1 = pick([367, 375, 385]), r2 = pick([112, 124, 131]), x = p / (r1 / 100) * (r2 / 100), a = R.roundDp(x, 2); return num('A watch costs ' + p + ' dirhams. 1 dollar $= ' + dec(r1, -2) + '$ dirhams and 1 dollar $= ' + dec(r2, -2) + '$ francs. Find the price in francs, to 2 decimal places.', a, '$' + p + ' \\div ' + dec(r1, -2) + ' \\times ' + dec(r2, -2) + ' = ' + a.toFixed(2) + '$.', { tol: 0.001 }); }),
    g('method', function () { var pair = pick([['euros', 'yen', 'dollars'], ['rupees', 'rand', 'pounds'], ['yen', 'pesos', 'euros']]); return mc('You know 1 ' + pair[2].replace(/s$/, '') + ' in ' + pair[0] + ' and in ' + pair[1] + '. How do you change a price in ' + pair[0] + ' into ' + pair[1] + '?', 'Divide by the ' + pair[0] + ' rate, then multiply by the ' + pair[1] + ' rate', ['Multiply by the ' + pair[0] + ' rate, then divide by the ' + pair[1] + ' rate', 'Multiply by both rates', 'Divide by both rates'], 'Divide to reach the middle money. Multiply to come out of it.'); }),
    f('method', { kind: 'mcq', q: 'One bag costs 40 pounds. Another costs 4000 rupees. What must you do before you subtract the prices?', options: ['Change both prices into the same money', 'Subtract 40 from 4000', 'Round both prices', 'Add the two prices'], answer: 0, why: 'You can only subtract amounts in the same currency.' }),
    g('direct', function () { var r = pick([3, 4, 5]), a = rint(20, 80), d = rint(2, 9); return num('A book costs ' + a + ' euros in Paris and ' + (a + d) * r + ' dirhams in Dubai. 1 euro $= ' + r + '$ dirhams. How many dirhams cheaper is Paris?', d * r, 'Paris is $' + a + ' \\times ' + r + ' = ' + a * r + '$ dirhams, so it is ' + d * r + ' cheaper.'); })
  ] };

  function clock(m) { var h = Math.floor(m / 60) % 24, mm = m % 60; return (h < 10 ? '0' : '') + h + ' ' + (mm < 10 ? '0' : '') + mm; }
  function trip() {
    var s = rint(6, 15) * 60 + rint(6, 11) * 5, dur = rint(1, 5) * 60 + pick([12, 24, 36, 48, 15, 30, 45]);
    return { s: s, dur: dur, e: s + dur, h: Math.floor(dur / 60), m: dur % 60 };
  }
  function tt(k) { return '<table><tr><th>Station</th><th>Train A</th><th>Train B</th></tr><tr><td>Hill Town</td><td>' + clock(k.s) + '</td><td>' + clock(k.s + 55) + '</td></tr><tr><td>Lake City</td><td>' + clock(k.e) + '</td><td>' + clock(k.e + 70) + '</td></tr></table>'; }
  B['1-10-T3'] = { title: 'Timetables', items: [
    g('minutes', function () { var k = trip(); return num(tt(k) + 'How many minutes does Train A take from Hill Town to Lake City?', k.dur, 'From ' + clock(k.s) + ' to ' + clock(k.e) + ' is ' + k.h + ' h ' + k.m + ' min $= ' + k.dur + '$ minutes.'); }),
    g('minutes', function () { var k = trip(); return num(tt(k) + 'How many minutes does Train B take from Hill Town to Lake City?', k.dur + 15, 'From ' + clock(k.s + 55) + ' to ' + clock(k.e + 70) + ' is ' + (k.dur + 15) + ' minutes.'); }),
    g('decimal-hours', function () { var k = trip(); return num('A bus trip takes ' + k.h + ' hours ' + k.m + ' minutes. Write this time in hours, as a decimal.', k.dur / 60, '$' + k.h + ' + \\frac{' + k.m + '}{60} = ' + k.dur / 60 + '$.'); }),
    g('decimal-hours', function () { var k = trip(); return num('A train leaves at ' + clock(k.s) + ' and arrives at ' + clock(k.e) + '. How many hours is this, as a decimal?', k.dur / 60, k.h + ' h ' + k.m + ' min $= ' + k.dur / 60 + '$ hours.'); }),
    g('distance', function () { var k = trip(), v = pick([60, 80, 100, 120, 140, 160, 200]); return num(tt(k) + 'Train A travels at an average speed of ' + v + ' km/h. How far is it from Hill Town to Lake City, in km?', v * k.dur / 60, 'Time $= ' + k.dur / 60 + '$ h, so distance $= ' + v + ' \\times ' + k.dur / 60 + ' = ' + v * k.dur / 60 + '$.'); }),
    g('speed', function () { var k = trip(), v = pick([60, 80, 100, 120]), d = v * k.dur / 60; return num('A train leaves at ' + clock(k.s) + ' and arrives at ' + clock(k.e) + '. It travels ' + d + ' km. Find its average speed in km/h.', v, 'Speed $= ' + d + ' \\div ' + k.dur / 60 + ' = ' + v + '$.'); }),
    g('arrival', function () { var k = trip(); return mc('A coach leaves at ' + clock(k.s) + '. The trip takes ' + k.h + ' h ' + k.m + ' min. When does it arrive?', clock(k.e), [clock(k.e + 60), clock(k.e - 10), clock(k.e + 40), clock(k.e - 60)], 'Add the hours first, then the minutes.'); }),
    g('convert', function () { var h = rint(1, 6), m = pick([6, 12, 18, 24, 36, 42, 48, 54]); return mc('Which is ' + h + ' h ' + m + ' min written in hours?', '$' + dec(h * 10 + m / 6, -1) + '$', ['$' + h + '.' + (m < 10 ? '0' : '') + m + '$', '$' + dec(h * 60 + m, 0) + '$', '$' + dec(h * 10 + m / 6 + 1, -1) + '$'], 'Minutes are sixtieths: $' + m + ' \\div 60 = ' + dec(m / 6, -1) + '$.'); }),
    g('arrive-by-distance', function () { var v = pick([60, 80, 120]), dur = rint(2, 5) * 60 + pick([15, 30, 45]), s = rint(7, 12) * 60 + pick([10, 20, 40, 50]); return mc('A train leaves at ' + clock(s) + ' and travels ' + v * dur / 60 + ' km at ' + v + ' km/h. When does it arrive?', clock(s + dur), [clock(s + dur + 30), clock(s + dur - 15), clock(s + dur + 60)], 'Time $= ' + v * dur / 60 + ' \\div ' + v + ' = ' + dur / 60 + '$ hours.'); }),
    g('overnight', function () { var s = rint(20, 23) * 60 + rint(1, 11) * 5, e = 24 * 60 + rint(2, 6) * 60 + rint(1, 11) * 5; return num('A night train leaves at ' + clock(s) + ' and arrives at ' + clock(e) + ' the next day. How many minutes is the trip?', e - s, 'Count to midnight (' + (1440 - s) + ' min), then add ' + (e - 1440) + ' min.'); })
  ] };

  /* ---------------- 1-11 calculators ---------------- */
  function calcExpr() {
    var k = rawExpr(), x = k.top / k.bot, n;
    for (n = 2; n <= 5; n++) if (R.roundSf(x * (1 + 1e-9), n) !== R.roundSf(x * (1 - 1e-9), n)) return calcExpr();
    return k;
  }
  function rawExpr() {
    var a = rint(21, 98), b = rint(11, 79), c = rint(52, 98), d = rint(11, 39), kind = pick([0, 1, 2]);
    if (kind === 0) return { tex: '\\dfrac{' + dec(a, -1) + ' + ' + dec(b, -1) + '}{' + dec(c, -1) + ' - ' + dec(d, -1) + '}', top: val(a + b, -1), bot: val(c - d, -1) };
    if (kind === 1) return { tex: '\\dfrac{' + dec(a, -1) + '^{2} + ' + dec(b, -1) + '}{' + dec(c, -1) + ' - ' + dec(d, -1) + '}', top: val(a * a + b * 10, -2), bot: val(c - d, -1) };
    return { tex: '\\dfrac{\\sqrt{' + dec(c, 0) + '} + ' + dec(b, -1) + '}{' + dec(a, -1) + ' \\times ' + dec(d, -1) + '}', top: Math.sqrt(c) + b / 10, bot: val(a * d, -2) };
  }
  function sfTol(a, n) { return 0.5 * Math.pow(10, Math.floor(Math.log10(Math.abs(a))) - n + 1) * 0.5; }
  function whole() { var k = calcExpr(), x = k.top / k.bot, a = R.roundSf(x, 5); return num('Use a calculator to work out $' + k.tex + '$. Write your answer to 5 significant figures.', a, 'Put brackets round the top and the bottom. The answer is $' + a + '$.', { tol: sfTol(a, 5) }); }
  function part(which) { var k = calcExpr(), x = R.roundSf(k[which], 5); return num('For $' + k.tex + '$, work out the ' + (which === 'top' ? 'top (numerator)' : 'bottom (denominator)') + ' only. Give up to 5 significant figures.', x, 'The ' + (which === 'top' ? 'top' : 'bottom') + ' is $' + x + '$.', { tol: sfTol(x, 5) }); }
  B['1-11-T1'] = { title: 'Work it out and write down all the figures', items: [
    g('whole', whole), g('whole', whole), g('whole', whole),
    g('numerator', function () { return part('top'); }),
    g('numerator', function () { return part('top'); }),
    g('denominator', function () { return part('bot'); }),
    g('denominator', function () { return part('bot'); }),
    g('brackets', function () { var a = rint(11, 99), b = rint(11, 99), c = rint(11, 99), d = rint(11, 99); var A = dec(a, -1), Bv = dec(b, -1), C = dec(c, -1), D = dec(d, -1); return mc('Which key presses give $\\dfrac{' + A + ' + ' + Bv + '}{' + C + ' + ' + D + '}$ correctly?', '$(' + A + ' + ' + Bv + ') \\div (' + C + ' + ' + D + ')$', ['$' + A + ' + ' + Bv + ' \\div ' + C + ' + ' + D + '$', '$(' + A + ' + ' + Bv + ') \\div ' + C + ' + ' + D + '$', '$' + A + ' + ' + Bv + ' \\div (' + C + ' + ' + D + ')$'], 'Brackets go round the whole top and the whole bottom.'); }),
    f('all-figures', { kind: 'mcq', q: 'The calculator shows $3.857142857$. The question says "write down all the figures on your calculator display". What do you write?', options: ['$3.857142857$', '$3.86$', '$3.9$', '$4$'], answer: 0, why: 'Copy every figure. Do not round.' }),
    f('all-figures', { kind: 'mcq', q: 'Ben types $6 + 9 \\div 2 + 1$ to work out $\\dfrac{6 + 9}{2 + 1}$. What is wrong?', options: ['He did not use brackets', 'He did not round', 'He should multiply', 'Nothing is wrong'], answer: 0, why: 'He should type $(6 + 9) \\div (2 + 1) = 5$.' })
  ] };

  function rsf(sf) {
    var k = calcExpr(), x = k.top / k.bot, a = R.roundSf(x, sf);
    return num('Work out $' + k.tex + '$. Give your answer to ' + sf + ' significant figures.', a, 'The display starts $' + R.roundSf(x, 7) + '$, which rounds to $' + a + '$.', { tol: sfTol(a, sf) });
  }
  function disp(sf) { var m = rint(1, 9) * 1000000 + rint(0, 999999), e = pick([-7, -6, -5, -4]), r = roundInt(m, 7 - sf); return num('A calculator shows $' + dec(m, e) + '$. Round this to ' + sf + ' significant figures.', val(r, e + 7 - sf), 'Keep ' + sf + ' figures and look at the next one: $' + fx(r, e + 7 - sf) + '$.', { tol: 1e-9 }); }
  B['1-11-T2'] = { title: 'Then round the answer', items: [
    g('calc-sf', function () { return rsf(3); }),
    g('calc-sf', function () { return rsf(2); }),
    g('calc-sf', function () { return rsf(4); }),
    g('display-sf', function () { return disp(3); }),
    g('display-sf', function () { return disp(2); }),
    g('display-dp', function () { var m = rint(1000000, 9999999), dp = pick([1, 2, 3]), r = roundInt(m, 5 - dp); return num('A calculator shows $' + dec(m, -5) + '$. Round this to ' + dp + ' decimal place' + (dp > 1 ? 's' : '') + '.', val(r, -dp), 'Look at the digit after place ' + dp + ': $' + fx(r, -dp) + '$.', { tol: 1e-9 }); }),
    g('root', function () { var n = rint(150, 900), d = rint(3, 9), x = Math.sqrt(n / d), a = R.roundSf(x, 3); return num('Work out $\\sqrt{\\dfrac{' + n + '}{' + d + '}}$ to 3 significant figures.', a, 'Do the division and then the root. The display starts $' + R.roundSf(x, 7) + '$.', { tol: sfTol(a, 3) }); }),
    g('place-value', function () { var t = rint(2, 8), r = rint(960, 999); var x = t * 1000 + r; return mc('Which is $' + x + '$ rounded to 2 significant figures?', '$' + (t + 1) * 1000 + '$', ['$' + (t + 1) + '$', '$' + t + '900$', '$' + (t + 1) + '0$'], 'Keep the zeros to hold the place value.'); }),
    f('early-round', { kind: 'mcq', q: 'Part (a) asks for all the figures. Part (b) asks for 3 significant figures. Which is the best plan?', options: ['Keep every figure in (a), then round in (b)', 'Round in (a), then round again in (b)', 'Round each number before you start', 'Write 3 figures for both parts'], answer: 0, why: 'Round only when the question asks.' }),
    f('place-value', { kind: 'num', q: 'Round $4962.7$ to 2 significant figures.', answer: 5000, why: 'The first two figures are 4 and 9. The next is 6, so round up to 5000.' })
  ] };

  /* ---------------- 2-1 indices ---------------- */
  var L = ['t', 'w', 'x', 'y', 'm', 'p'];
  function mulLaw() { var v = pick(L), a = rint(3, 9), b = rint(2, 8); return mc('Simplify $' + v + '^{' + a + '} \\times ' + v + '^{' + b + '}$.', mono(1, v, a + b), [mono(1, v, a * b), mono(1, v, Math.abs(a - b)), mono(2, v, a + b)], 'Multiply, so add the indices: $' + a + ' + ' + b + ' = ' + (a + b) + '$.'); }
  function divLaw() { var v = pick(L), b = rint(2, 6), a = b * rint(2, 3); return mc('Simplify $' + v + '^{' + a + '} \\div ' + v + '^{' + b + '}$.', mono(1, v, a - b), [mono(1, v, a / b), mono(1, v, a + b), mono(1, v, a * b), mono(1, v, a - b + 1)], 'Divide, so subtract the indices: $' + a + ' - ' + b + ' = ' + (a - b) + '$.'); }
  /* (c x^a y^b)^n */
  function brk() { var n = pick([2, 3]), c = rint(2, 6), a = rint(2, 6), b = rint(2, 5); return { n: n, c: c, a: a, b: b, q: '$(' + c + 'x^{' + a + '}y^{' + b + '})^{' + n + '}$' }; }
  function brkMc() { var k = brk(), C = Math.pow(k.c, k.n); return mc('Simplify ' + k.q + '.', mono(C, 'x', k.a * k.n, 'y', k.b * k.n), [mono(k.c, 'x', k.a * k.n, 'y', k.b * k.n), mono(C, 'x', k.a + k.n, 'y', k.b + k.n), mono(k.c * k.n, 'x', k.a * k.n, 'y', k.b * k.n), mono(C + 1, 'x', k.a * k.n, 'y', k.b * k.n), mono(C, 'x', k.a * k.n, 'y', k.b)], 'Every part gets the power: $' + k.c + '^{' + k.n + '} = ' + C + '$ and multiply the indices.'); }
  function pop() { var v = pick(L), a = rint(3, 9), b = rint(2, 6); return num('$(' + v + '^{' + a + '})^{' + b + '} = ' + v + '^{k}$. Find $k$.', a * b, 'A power on a power: $' + a + ' \\times ' + b + ' = ' + a * b + '$.'); }
  B['2-1-T1'] = { title: 'Simplify using index laws', items: [
    g('multiply', mulLaw), g('multiply', mulLaw), g('divide', divLaw), g('divide', divLaw),
    g('bracket', brkMc), g('bracket', brkMc), g('power-of-power', pop),
    g('mixed', function () { var v = pick(L), a = rint(3, 8), b = rint(2, 7), c = rint(2, 5); return num('$\\dfrac{' + v + '^{' + a + '} \\times ' + v + '^{' + b + '}}{' + v + '^{' + c + '}} = ' + v + '^{k}$. Find $k$.', a + b - c, 'Add on top, then subtract: $' + a + ' + ' + b + ' - ' + c + ' = ' + (a + b - c) + '$.'); }),
    g('coefficient', function () { var v = pick(L), c = rint(2, 9), d = rint(2, 9), a = rint(2, 8), b = rint(2, 8); return mc('Simplify $' + c + v + '^{' + a + '} \\times ' + d + v + '^{' + b + '}$.', mono(c * d, v, a + b), [mono(c + d, v, a + b), mono(c * d, v, a * b), mono(c + d, v, a * b), mono(c * d, v, a + b + 1), mono(c * d, v, Math.abs(a - b) + 1)], 'Multiply the numbers and add the indices.'); }),
    f('add-trap', { kind: 'mcq', q: 'Simplify $x + x$.', options: ['$2x$', '$x^{2}$', '$x$', '$2x^{2}$'], answer: 0, why: 'Adding is not multiplying. One $x$ and one $x$ make $2x$.' })
  ] };

  function raise(vs, cRange) {
    var n = pick([2, 3]), c = rint(2, cRange), a = rint(2, 6), b = pick([1, 2, 3, 5]);
    var C = Math.pow(c, n), inner = '(' + c + vs[0] + '^{' + a + '}' + pw(vs[1], b) + ')^{' + n + '}';
    return mc('Simplify $' + inner + '$.', mono(C, vs[0], a * n, vs[1], b * n), [mono(c, vs[0], a * n, vs[1], b * n), mono(c * n, vs[0], a * n, vs[1], b * n), mono(C, vs[0], a + n, vs[1], b + n), mono(C, vs[0], a * n, vs[1], b)], '$' + c + '^{' + n + '} = ' + C + '$. Then multiply each index by ' + n + '.');
  }
  B['2-1-T2'] = { title: 'Raise a bracket to a power', items: [
    g('simplify', function () { return raise(['x', 'y'], 8); }),
    g('simplify', function () { return raise(['r', 't'], 5); }),
    g('simplify', function () { return raise(['d', 'e'], 4); }),
    g('number-part', function () { var c = rint(2, 9), n = pick([2, 3]); return num('$(' + c + 'x^{4})^{' + n + '} = kx^{' + 4 * n + '}$. Find $k$.', Math.pow(c, n), 'The number gets the power too: $' + c + '^{' + n + '} = ' + Math.pow(c, n) + '$.'); }),
    g('number-part', function () { var c = rint(2, 5), n = pick([3, 4]); return num('$(' + c + 'm^{2}p)^{' + n + '} = km^{a}p^{b}$. Find $k$.', Math.pow(c, n), '$' + c + '^{' + n + '} = ' + Math.pow(c, n) + '$.'); }),
    g('index-part', function () { var a = rint(2, 9), n = rint(2, 5); return num('$(2y^{' + a + '})^{' + n + '} = ky^{p}$. Find $p$.', a * n, 'Multiply the indices: $' + a + ' \\times ' + n + ' = ' + a * n + '$.'); }),
    g('index-part', function () { var n = rint(2, 4), a = rint(3, 8); return num('$(3a^{' + a + '}b)^{' + n + '} = ka^{p}b^{q}$. Find $q$.', n, '$b$ means $b^{1}$, so $q = 1 \\times ' + n + ' = ' + n + '$.'); }),
    g('reverse', function () { var c = rint(2, 9), a = rint(2, 6), b = rint(2, 6); return mc('Which expression is equal to $' + c * c + 'x^{' + 2 * a + '}y^{' + 2 * b + '}$?', '$(' + c + 'x^{' + a + '}y^{' + b + '})^{2}$', ['$(' + c * c + 'x^{' + a + '}y^{' + b + '})^{2}$', '$(' + c + 'x^{' + 2 * a + '}y^{' + 2 * b + '})^{2}$', '$(' + c * c / 2 + 'x^{' + a + '}y^{' + b + '})^{2}$'], 'Square each part of the right bracket to check.'); }),
    f('check', { kind: 'mcq', q: 'Which is $(4r^{2}t)^{3}$?', options: ['$64r^{6}t^{3}$', '$4r^{6}t^{3}$', '$12r^{6}t^{3}$', '$64r^{5}t^{3}$'], answer: 0, why: '$4^{3} = 64$, $(r^{2})^{3} = r^{6}$ and $t^{3}$.' }),
    f('check', { kind: 'mcq', q: 'Which is $(5y^{4})^{2}$?', options: ['$25y^{8}$', '$10y^{8}$', '$25y^{6}$', '$5y^{8}$'], answer: 0, why: '$5^{2} = 25$ and $4 \\times 2 = 8$.' })
  ] };

  function frac3(n) { return n < 0 ? '\\dfrac{1}{3}' : n; }
  B['2-1-T3'] = { title: 'Express in terms of a or b using indices', items: [
    g('add-index', function () { var k = rint(1, 3), V = Math.pow(3, k); return mc('$a = 3^{x}$. Express $3^{x+' + k + '}$ in terms of $a$.', '$' + V + 'a$', ['$a + ' + V + '$', '$a^{' + (k + 1) + '}$', '$a + ' + k + '$'], '$3^{x+' + k + '} = 3^{x} \\times 3^{' + k + '} = ' + V + 'a$.'); }),
    g('subtract-index', function () { var k = rint(1, 3), V = Math.pow(3, k); return mc('$b = 3^{y}$. Express $3^{y-' + k + '}$ in terms of $b$.', '$\\dfrac{b}{' + V + '}$', ['$b - ' + V + '$', '$b - ' + k + '$', '$' + V + 'b$'], 'A minus in the index means divide by $3^{' + k + '}$.'); }),
    g('multiple-index', function () { var k = rint(2, 6), v = pick([['a', 'x'], ['b', 'y']]); return mc('$' + v[0] + ' = 3^{' + v[1] + '}$. Express $3^{' + k + v[1] + '}$ in terms of $' + v[0] + '$.', '$' + v[0] + '^{' + k + '}$', ['$' + k + v[0] + '$', '$' + v[0] + ' + ' + k + '$', '$' + Math.pow(3, k) + v[0] + '$'], '$3^{' + k + v[1] + '} = (3^{' + v[1] + '})^{' + k + '} = ' + v[0] + '^{' + k + '}$.'); }),
    g('two-letters', function () { var m = rint(2, 4), n = rint(2, 4); return mc('$a = 3^{x}$ and $b = 3^{y}$. Express $3^{' + m + 'x+' + n + 'y}$ in terms of $a$ and $b$.', '$a^{' + m + '}b^{' + n + '}$', ['$' + m + 'a + ' + n + 'b$', '$a^{' + m + '} + b^{' + n + '}$', '$' + m * n + 'ab$', '$a^{' + n + '}b^{' + (m + 1) + '}$'], 'Adding indices means multiplying: $(3^{x})^{' + m + '} \\times (3^{y})^{' + n + '}$.'); }),
    g('two-letters', function () { var m = rint(2, 5); return mc('$a = 3^{x}$ and $b = 3^{y}$. Express $3^{' + m + 'x-y}$ in terms of $a$ and $b$.', '$\\dfrac{a^{' + m + '}}{b}$', ['$a^{' + m + '} - b$', '$\\dfrac{' + m + 'a}{b}$', '$a^{' + m + '}b$'], 'A minus in the index means divide.'); }),
    g('base-nine', function () { var k = rint(1, 4); return mc('$a = 3^{x}$. Express $9^{x+' + k + '}$ in terms of $a$.', '$' + Math.pow(9, k) + 'a^{2}$', ['$' + Math.pow(9, k) + 'a$', '$' + Math.pow(3, k) + 'a^{2}$', '$a^{2} + ' + Math.pow(9, k) + '$'], '$9^{x+' + k + '} = (3^{x})^{2} \\times 9^{' + k + '}$.'); }),
    g('solve-x', function () { var x = rint(2, 7); return num('$3^{x} = ' + Math.pow(3, x) + '$. Find $x$.', x, '$' + Math.pow(3, x) + ' = 3^{' + x + '}$.'); }),
    g('solve-pair', function () { var x = rint(3, 6), y = rint(1, x - 1); return num('$a = 3^{x}$ and $b = 3^{y}$. $ab = ' + Math.pow(3, x + y) + '$ and $\\dfrac{a}{b} = ' + Math.pow(3, x - y) + '$. Find $x$.', x, '$x + y = ' + (x + y) + '$ and $x - y = ' + (x - y) + '$, so $x = ' + x + '$.'); }),
    g('solve-pair', function () { var x = rint(3, 6), y = rint(1, x - 1); return num('$a = 3^{x}$ and $b = 3^{y}$. $ab = ' + Math.pow(3, x + y) + '$ and $\\dfrac{a}{b} = ' + Math.pow(3, x - y) + '$. Find $y$.', y, '$x + y = ' + (x + y) + '$ and $x - y = ' + (x - y) + '$, so $y = ' + y + '$.'); }),
    f('subtract-index', { kind: 'mcq', q: '$b = 3^{y}$. Which is $3^{y-1}$?', options: ['$\\dfrac{b}{3}$', '$b - 1$', '$b - 3$', '$3b$'], answer: 0, why: '$3^{y-1} = 3^{y} \\div 3$.' })
  ] };

  /* ---------------- 2-2 algebra ---------------- */
  function zeroNeg() {
    var v = pick(L), k = rint(2, 6);
    return mc('Simplify $(' + v + '^{' + k + '})^{0}$.', '$1$', ['$0$', '$' + v + '$', mono(1, v, k)], 'Anything (not zero) to the power 0 is 1.');
  }
  B['2-2-T1'] = { title: 'Index laws - simplify powers', items: [
    g('multiply', mulLaw), g('divide', divLaw), g('power-of-power', pop),
    g('bracket', brkMc),
    g('bracket', function () { var c = rint(2, 5), a = rint(2, 5); return mc('Simplify $(' + c + 'a^{' + a + '}b)^{4}$.', mono(Math.pow(c, 4), 'a', 4 * a, 'b', 4), [mono(c, 'a', 4 * a, 'b', 4), mono(4 * c, 'a', 4 * a, 'b', 4), mono(Math.pow(c, 4), 'a', a + 4, 'b', 4), mono(Math.pow(c, 4), 'a', 4 * a, 'b', 1)], '$' + c + '^{4} = ' + Math.pow(c, 4) + '$ and multiply the indices by 4.'); }),
    g('square-root', function () { var c = rint(2, 12), a = rint(2, 6), b = rint(1, 5); return mc('Simplify $(' + c * c + 'x^{' + 2 * a + '}y^{' + 2 * b + '})^{\\frac{1}{2}}$.', mono(c, 'x', a, 'y', b), [mono(c * c / 2, 'x', a, 'y', b), mono(c, 'x', 2 * a, 'y', 2 * b), mono(c * c, 'x', a, 'y', b), mono(c, 'x', a, 'y', 2 * b)], 'Square root the number and halve each index.'); }),
    g('coefficient-divide', function () { var v = pick(L), d = rint(2, 6), r = rint(2, 9), b = rint(2, 5), a = b + rint(2, 7); return mc('Simplify $' + d * r + v + '^{' + a + '} \\div ' + d + v + '^{' + b + '}$.', mono(r, v, a - b), [mono(d * r - d, v, a - b), mono(r, v, a + b), mono(r + 1, v, a - b)], 'Divide the numbers and subtract the indices.'); }),
    g('zero-index', zeroNeg),
    g('find-index', function () { var v = pick(L), a = rint(2, 9), k = rint(2, 9); return num('$' + v + '^{' + a + '} \\times ' + v + '^{n} = ' + v + '^{' + (a + k) + '}$. Find $n$.', k, '$' + a + ' + n = ' + (a + k) + '$.'); }),
    g('find-index', function () { var v = pick(L), a = rint(10, 20), k = rint(2, 9); return num('$' + v + '^{' + a + '} \\div ' + v + '^{n} = ' + v + '^{' + (a - k) + '}$. Find $n$.', k, '$' + a + ' - n = ' + (a - k) + '$.'); })
  ] };

  function prod(c, x) { return '$' + c + x + '$'; }
  function single() { var k = rint(2, 7), a = pick([1, 2, 3, 5]), b = rint(2, 9) * pick([1, -1]); var out = term(k, 'x', true), inside = term(a, 'x', true) + term(b, '', false); return { k: k, a: a, b: b, q: '$' + out + '(' + inside + ')$' }; }
  function singleMc() { var k = single(); var A = k.k * k.a, C = k.k * k.b; return mc('Expand ' + k.q + '.', '$' + quad(A, C, 0, 'x') + '$', ['$' + quad(A, -C, 0, 'x') + '$', '$' + quad(A, 0, k.b, 'x') + '$', '$' + quad(0, A + C, 0, 'x') + '$', '$' + quad(k.a, C, 0, 'x') + '$'], 'Multiply both inside terms by $' + k.k + 'x$: you get $' + quad(A, C, 0, 'x') + '$.'); }
  function roots() { var p = rint(1, 9) * pick([1, -1]), q = rint(1, 9) * pick([1, -1]); while (p + q === 0) q = rint(1, 9) * pick([1, -1]); return { p: p, q: q, b: p + q, c: p * q }; }
  function dbl() { var k = roots(); return mc('Expand and simplify $' + lin('x', k.p) + lin('x', k.q) + '$.', '$' + quad(1, k.b, k.c, 'x') + '$', ['$' + quad(1, 0, k.c, 'x') + '$', '$' + quad(1, k.b, -k.c, 'x') + '$', '$' + quad(1, -k.b, k.c, 'x') + '$', '$' + quad(1, k.c, k.b, 'x') + '$'], 'Four products: $' + quad(1, 0, 0, 'x') + term(k.q, 'x', false) + term(k.p, 'x', false) + term(k.c, '', false) + '$, then collect.'); }
  B['2-2-T2'] = { title: 'Expand a single bracket', items: [
    g('single', singleMc), g('single', singleMc), g('single', singleMc),
    g('coefficient', function () { var k = rint(2, 9), b = rint(2, 9); return num('$' + k + 'x(x - ' + b + ') = ' + k + 'x^{2} + px$. Find $p$.', -k * b, '$' + k + 'x \\times (-' + b + ') = -' + k * b + 'x$.'); }),
    g('coefficient', function () { var p = rint(2, 6), a = rint(2, 6), b = rint(2, 9); return num('$' + p + 'y(' + a + 'y + ' + b + ') = ky^{2} + ' + p * b + 'y$. Find $k$.', p * a, '$' + p + 'y \\times ' + a + 'y = ' + p * a + 'y^{2}$.'); }),
    g('negative-outside', function () { var k = rint(2, 8), b = rint(2, 9); return mc('Expand $-' + k + '(x - ' + b + ')$.', '$-' + k + 'x + ' + k * b + '$', ['$-' + k + 'x - ' + k * b + '$', '$' + k + 'x - ' + k * b + '$', '$-' + k + 'x - ' + b + '$'], 'A minus times a minus gives a plus.'); }),
    g('double', dbl), g('double', dbl),
    g('double-coefficient', function () { var k = roots(); return num('$' + lin('x', k.p) + lin('x', k.q) + ' = x^{2} + mx + n$. Find $m$.', k.b, 'The $x$ terms give $' + k.p + ' + (' + k.q + ') = ' + k.b + '$.'); }),
    g('count', function () { var n = pick([2, 3, 4]); return num('You expand a bracket with 2 terms by a bracket with ' + n + ' terms. How many products do you get before you collect like terms?', 2 * n, '$2 \\times ' + n + ' = ' + 2 * n + '$.'); })
  ] };

  function fact() { var k = roots(); return mc('Factorise $' + quad(1, k.b, k.c, 'x') + '$.', '$' + lin('x', k.p) + lin('x', k.q) + '$', ['$' + lin('x', -k.p) + lin('x', -k.q) + '$', '$' + lin('x', k.p) + lin('x', -k.q) + '$', '$' + lin('x', -k.p) + lin('x', k.q) + '$', '$x(x' + term(k.b, '', false) + ')$'], 'Two numbers that multiply to ' + k.c + ' and add to ' + k.b + ' are ' + k.p + ' and ' + k.q + '.'); }
  function common() {
    var h = rint(2, 9), a = pick([2, 3, 5, 7]), b = pick([1, 4, 9, 11].filter(function (z) { return z !== a; })), v = pick(['y', 'c', 'x']);
    return { h: h, a: a, b: b, v: v };
  }
  function commonMc() {
    var k = common(), h = k.h, a = k.a, b = k.b, v = k.v;
    var q = '$' + h * b + v + ' + ' + h * a + v + '^{2}$';
    return mc('Factorise fully ' + q + '.', '$' + h + v + '(' + b + ' + ' + term(a, v, true) + ')$', ['$' + h + '(' + term(b, v, true) + ' + ' + a + v + '^{2})$', '$' + v + '(' + h * b + ' + ' + h * a + v + ')$', '$' + h + v + '(' + term(a, v, true) + ')$', '$' + h * b + v + '(1 + ' + a + v + ')$'], 'Both terms share $' + h + v + '$.');
  }
  function hence() { var k = roots(); while (k.p === k.q) k = roots(); var r = [-k.p, -k.q].sort(function (a, b) { return a - b; }); return mc('Solve $' + lin('x', k.p) + lin('x', k.q) + ' = 0$.', '$x = ' + r[0] + '$ or $x = ' + r[1] + '$', ['$x = ' + -r[1] + '$ or $x = ' + -r[0] + '$', '$x = ' + r[0] + '$ or $x = ' + -r[1] + '$', '$x = ' + -r[0] + '$ or $x = ' + r[1] + '$', '$x = ' + (r[0] + r[1]) + '$ or $x = ' + r[0] * r[1] + '$'], 'Each bracket equals 0, so flip the sign of each number.'); }
  function solveLin() { var x = rint(2, 9), a = rint(2, 7), b = rint(1, 9); return num('Solve $' + a + '(x - ' + b + ') = ' + a * (x - b) + '$. Give the value of $x$.', x, '$x - ' + b + ' = ' + (x - b) + '$, so $x = ' + x + '$.'); }
  B['2-2-T3'] = { title: 'Algebra warm-up - short (3 to 5 marks)', items: [
    g('factorise', commonMc), g('factorise', fact),
    g('expand', dbl), g('expand', singleMc),
    g('simplify', mulLaw), g('simplify', brkMc),
    g('hence-solve', hence), g('solve', solveLin),
    g('collect', function () { var a = rint(3, 9), b = rint(2, 8), c = rint(1, 9), d = rint(1, 9); while (c === d) d = rint(1, 9); return mc('Simplify $' + a + 'x + ' + c + 'y + ' + b + 'x - ' + d + 'y$.', '$' + (a + b) + 'x' + term(c - d, 'y', false) + '$', ['$' + (a + b) + 'x + ' + (c + d) + 'y$', '$' + term(a - b, 'x', true) + (a === b ? '0' : '') + term(c - d, 'y', false) + '$', '$' + (a + b + c + d) + 'xy$', '$' + (a + b) + 'x - ' + (c * d) + 'y$'], 'Collect the $x$ terms together and the $y$ terms together.'); }),
    f('command-word', { kind: 'mcq', q: 'A question says "Factorise $x^{2} + 5x$". What is the answer?', options: ['$x(x + 5)$', '$x^{2} + 5x$', '$5x(x)$', '$6x^{3}$'], answer: 0, why: 'Factorise means put the shared factor outside a bracket.' })
  ] };

  function diff() { var h = rint(2, 7), a = pick([1, 2, 3, 5, 7]), b = pick([1, 2, 3, 4, 5, 7, 9]); while (gcd(a, b) !== 1 || a === b) b = rint(1, 11); return { h: h, a: a, b: b }; }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function diffMc() {
    var k = diff(), A = term(k.a, 'g', true), q = '$' + k.h * k.a * k.a + 'g^{2} - ' + k.h * k.b * k.b + '$';
    var br = '(' + A + ' + ' + k.b + ')(' + A + ' - ' + k.b + ')';
    return mc('Factorise fully ' + q + '.', '$' + k.h + br + '$', ['$' + k.h + '(' + term(k.a * k.a, 'g^{2}', true) + ' - ' + k.b * k.b + ')$', '$' + k.h + '(' + A + ' - ' + k.b + ')^{2}$', '$' + br + '$', '$' + k.h + '(' + A + ' + ' + k.b + ')^{2}$'], 'Take out ' + k.h + ', then use the difference of two squares.');
  }
  B['2-2-T4'] = { title: 'Factorise - common factor and simple quadratic', items: [
    g('common-factor', commonMc), g('common-factor', commonMc),
    g('common-factor', function () { var h = rint(3, 9), a = pick([2, 3, 5]), b = pick([7, 11, 13]); return num('$' + h * a + 'c - ' + h * b + ' = k(' + a + 'c - ' + b + ')$. Find $k$.', h, 'The biggest number that goes into both is ' + h + '.'); }),
    g('quadratic', fact), g('quadratic', fact), g('quadratic', fact),
    g('quadratic-number', function () { var k = roots(); return num('$' + quad(1, k.b, k.c, 'x') + ' = (x + p)(x + q)$. Find the larger of $p$ and $q$.', Math.max(k.p, k.q), 'The two numbers are ' + k.p + ' and ' + k.q + '.'); }),
    g('squares', diffMc), g('squares', diffMc),
    g('squares', function () { var a = rint(2, 12); return mc('Factorise $x^{2} - ' + a * a + '$.', '$(x + ' + a + ')(x - ' + a + ')$', ['$(x - ' + a + ')^{2}$', '$(x + ' + a + ')^{2}$', '$x(x - ' + a * a + ')$'], 'Square minus square: one plus bracket and one minus bracket.'); })
  ] };
})();
