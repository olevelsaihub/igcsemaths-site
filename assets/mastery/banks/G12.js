/* Group G12 mastery bank: statistical measures and probability. Original questions, not copied from past papers. */
(function () {
  'use strict';
  var B = window.MASTERY_BANKS = window.MASTERY_BANKS || {};
  var R = window.Mastery;
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function rint(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
  function clean(x) { return Math.round(x * 1e6) / 1e6; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function M(s) { return '$' + s + '$'; }
  function fr(n, d) { var g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : '\\frac{' + n + '}{' + d + '}'; }
  function rf(n, d) { return '\\frac{' + n + '}{' + d + '}'; }
  function S(skill, o) { o.skill = skill; return o; }
  function G(skill, fn) { return { skill: skill, gen: fn }; }
  function mc(q, right, wrongs, why) {
    var opts = [right];
    wrongs.forEach(function (w) { if (opts.length < 4 && opts.indexOf(w) < 0) opts.push(w); });
    return { kind: 'mcq', q: q, options: opts, answer: 0, why: why };
  }
  function nm(q, ans, why) {
    ans = clean(ans);
    return { kind: 'num', q: q, answer: ans, tol: 1e-9, unit: '', display: M(String(ans)), why: why };
  }
  /* four different fraction options; right and wrongs are [top, bottom] */
  function fq(q, right, wrongs, why) {
    var seen = [right[0] / right[1]], opts = [M(fr(right[0], right[1]))], k = 1;
    function add(w) {
      var v = w[0] / w[1], i;
      if (opts.length >= 4 || !(v > 0 && v < 1)) return;
      for (i = 0; i < seen.length; i++) if (Math.abs(seen[i] - v) < 1e-9) return;
      seen.push(v); opts.push(M(fr(w[0], w[1])));
    }
    wrongs.forEach(add);
    add([right[1] - right[0], right[1]]);
    while (opts.length < 4 && k < 40) { add([right[0] + k, right[1]]); add([right[0] - k, right[1]]); add([right[0], right[1] + k]); k++; }
    return { kind: 'mcq', q: q, options: opts, answer: 0, why: why };
  }
  /* four different decimal options */
  function dq(q, right, wrongs, why) {
    var vals = [clean(right)], k = 1;
    function add(w) { w = clean(w); if (vals.length < 4 && w > 0 && w < 1 && vals.indexOf(w) < 0) vals.push(w); }
    wrongs.forEach(add);
    while (vals.length < 4 && k < 99) { add(right + k / 100); add(right - k / 100); k++; }
    return mc(q, M(String(vals[0])), vals.slice(1).map(function (v) { return M(String(v)); }), why);
  }
  function table(head, rows) {
    return '<table border="1" cellpadding="6" style="border-collapse:collapse;text-align:center;margin:8px 0"><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
  }

  /* ================= 6-2-T7 combined mean ================= */
  function groups() {
    var a, b; do { a = rint(1, 4); b = rint(1, 4); } while (a === b || gcd(a, b) !== 1);
    var k = rint(3, 7), m1 = rint(20, 60), t = pick([-2, -1, 1, 2]);
    var n1 = a * k, n2 = b * k, m2 = m1 + (a + b) * t, mean = m1 + b * t;
    return { n1: n1, n2: n2, m1: m1, m2: m2, mean: mean, t1: n1 * m1, t2: n2 * m2 };
  }
  var PAIR = [['boys', 'girls', 'score in a test'], ['red boxes', 'blue boxes', 'mass in kilograms'], ['children in class A', 'children in class B', 'mark']];
  function story(g, p) { return 'There are ' + M(g.n1) + ' ' + p[0] + ' and ' + M(g.n2) + ' ' + p[1] + '. The mean ' + p[2] + ' of the ' + p[0] + ' is ' + M(g.m1) + '. The mean ' + p[2] + ' of the ' + p[1] + ' is ' + M(g.m2) + '. '; }
  B['6-2-T7'] = { title: 'Combined mean of two groups', items: [
    G('combined', function () { var g = groups(), p = pick(PAIR); return nm(story(g, p) + 'Find the mean ' + p[2] + ' of all of them together.', g.mean, M('(' + g.n1 + ' \\times ' + g.m1 + ' + ' + g.n2 + ' \\times ' + g.m2 + ') \\div ' + (g.n1 + g.n2) + ' = ' + g.mean)); }),
    G('total', function () { var n = rint(12, 30), m = rint(11, 45); return nm('A team of ' + M(n) + ' players has a mean of ' + M(m) + ' points each. What is the total number of points?', n * m, 'Total $=$ mean $\\times$ how many: ' + M(m + ' \\times ' + n + ' = ' + n * m)); }),
    G('total', function () { var g = groups(); return nm(story(g, PAIR[2]) + 'Find the total of all the marks.', g.t1 + g.t2, M(g.n1 + ' \\times ' + g.m1 + ' + ' + g.n2 + ' \\times ' + g.m2 + ' = ' + (g.t1 + g.t2))); }),
    G('given-total', function () { var g = groups(); return nm('Group A has ' + M(g.n1) + ' people. Their total score is ' + M(g.t1) + '. Group B has ' + M(g.n2) + ' people. Their mean score is ' + M(g.m2) + '. Find the mean score of all the people.', g.mean, 'The total of A is ready. Total of B is ' + M(g.t2) + '. Then ' + M((g.t1 + g.t2) + ' \\div ' + (g.n1 + g.n2) + ' = ' + g.mean)); }),
    G('given-total', function () { var g = groups(); return nm('Box A holds ' + M(g.n1) + ' eggs. Their total mass is ' + M(g.t1) + ' grams. Box B holds ' + M(g.n2) + ' eggs. Their total mass is ' + M(g.t2) + ' grams. Find the mean mass of one egg from all the eggs, in grams.', g.mean, 'Add the totals and add the counts: ' + M((g.t1 + g.t2) + ' \\div ' + (g.n1 + g.n2) + ' = ' + g.mean)); }),
    G('backwards', function () { var g = groups(); return nm('There are ' + M(g.n1 + g.n2) + ' students. Their mean mark is ' + M(g.mean) + '. ' + M(g.n1) + ' of them are boys, and the mean mark of the boys is ' + M(g.m1) + '. The rest are girls. Find the mean mark of the girls.', g.m2, 'Girls total: ' + M((g.n1 + g.n2) + ' \\times ' + g.mean + ' - ' + g.n1 + ' \\times ' + g.m1 + ' = ' + g.t2) + '. Then ' + M(g.t2 + ' \\div ' + g.n2 + ' = ' + g.m2)); }),
    G('method', function () { var g = groups(); return mc(story(g, PAIR[0]) + 'Which working gives the mean of all of them?', M('\\frac{' + g.n1 + ' \\times ' + g.m1 + ' + ' + g.n2 + ' \\times ' + g.m2 + '}{' + (g.n1 + g.n2) + '}'),
      [M('\\frac{' + g.m1 + ' + ' + g.m2 + '}{2}'), M('\\frac{' + g.n1 + ' \\times ' + g.m1 + ' + ' + g.n2 + ' \\times ' + g.m2 + '}{2}'), M('\\frac{' + g.m1 + ' + ' + g.m2 + '}{' + (g.n1 + g.n2) + '}')], 'Add the two totals. Then divide by the number of people.'); }),
    G('sense', function () { var g = groups(), lo = Math.min(g.m1, g.m2), hi = Math.max(g.m1, g.m2), big = g.n1 > g.n2 ? g.m1 : g.m2;
      return mc('A group of ' + M(g.n1) + ' has mean ' + M(g.m1) + '. A group of ' + M(g.n2) + ' has mean ' + M(g.m2) + '. Without working it out, what must be true about the mean of both together?',
        'It is between ' + M(lo) + ' and ' + M(hi) + ', closer to ' + M(big), ['It is between ' + M(lo) + ' and ' + M(hi) + ', closer to ' + M(big === lo ? hi : lo), 'It is bigger than ' + M(hi), 'It is smaller than ' + M(lo)], 'The bigger group pulls the mean towards its own mean.'); }),
    G('combined', function () { var g = groups(); return nm('A shop sold ' + M(g.n1) + ' bags on Monday with a mean price of ' + M(g.m1) + ' dollars. It sold ' + M(g.n2) + ' bags on Tuesday with a mean price of ' + M(g.m2) + ' dollars. Find the mean price of all the bags, in dollars.', g.mean, M((g.t1 + g.t2) + ' \\div ' + (g.n1 + g.n2) + ' = ' + g.mean)); }),
    S('method', mc('Two classes have different sizes. You know the mean of each class. What can you add together?', 'The two totals', ['The two means', 'A mean and a count', 'Nothing can be added'], 'Totals can be added. Means of different sized groups cannot.'))
  ] };

  /* ================= 6-2-T8 compare data ================= */
  function cmp() {
    var ctx = pick([['Maths', 'Science', 'marks'], ['Class P', 'Class Q', 'marks'], ['Town A', 'Town B', 'ages'], ['Farm X', 'Farm Y', 'egg masses']]);
    var m1 = rint(30, 60), m2, i1 = rint(8, 25), i2;
    do { m2 = rint(30, 60); } while (Math.abs(m2 - m1) < 3);
    do { i2 = rint(8, 25); } while (Math.abs(i2 - i1) < 3);
    return { a: ctx[0], b: ctx[1], w: ctx[2], m1: m1, m2: m2, i1: i1, i2: i2 };
  }
  function tab(c) { return table(['', c.a, c.b], [['Median', c.m1, c.m2], ['Interquartile range', c.i1, c.i2]]); }
  B['6-2-T8'] = { title: 'Compare two sets of data', items: [
    G('average', function () { var c = cmp(), hi = c.m1 > c.m2 ? c.a : c.b, lo = c.m1 > c.m2 ? c.b : c.a;
      return mc(tab(c) + 'Which is the best comparison of the averages?', 'On the whole, the ' + c.w + ' in ' + hi + ' are higher, because its median is higher', ['On the whole, the ' + c.w + ' in ' + lo + ' are higher, because its median is higher', 'Every value in ' + hi + ' is higher than every value in ' + lo, 'The ' + c.w + ' in ' + hi + ' are more spread out, because its median is higher'], 'The median shows a typical value. It does not tell us about every value.'); }),
    G('spread', function () { var c = cmp(), wide = c.i1 > c.i2 ? c.a : c.b, tight = c.i1 > c.i2 ? c.b : c.a;
      return mc(tab(c) + 'Which is the best comparison of the spread?', 'The ' + c.w + ' in ' + tight + ' are more consistent, because its interquartile range is smaller', ['The ' + c.w + ' in ' + wide + ' are more consistent, because its interquartile range is bigger', 'The ' + c.w + ' in ' + wide + ' are higher, because its interquartile range is bigger', 'The ' + c.w + ' in ' + tight + ' are lower, because its interquartile range is smaller'], 'A small interquartile range means the middle values are close together.'); }),
    G('both', function () { var c = cmp(), hi = c.m1 > c.m2 ? c.a : c.b, wide = c.i1 > c.i2 ? c.a : c.b, lo = hi === c.a ? c.b : c.a, tight = wide === c.a ? c.b : c.a;
      function t(h, w) { return h + ' has higher ' + c.w + ' on the whole, and ' + w + ' has more spread out ' + c.w; }
      return mc(tab(c) + 'Which pair of comparisons is correct?', t(hi, wide), [t(lo, wide), t(hi, tight), t(lo, tight)], 'Median tells which is higher. Interquartile range tells which is more spread out.'); }),
    G('fast-time', function () { var a = rint(20, 40), b = a + rint(3, 9), who = pick([['Sam', 'Ali'], ['Sara', 'Hana']]);
      return mc(who[0] + ' and ' + who[1] + ' run many races. The median time of ' + who[0] + ' is ' + M(a) + ' seconds. The median time of ' + who[1] + ' is ' + M(b) + ' seconds. Which is right?', 'On the whole, ' + who[0] + ' is faster', ['On the whole, ' + who[1] + ' is faster', who[0] + ' is always faster in every race', who[0] + ' has more consistent times'], 'A smaller time means faster. The median does not show every race or the spread.'); }),
    G('iqr', function () { var q1 = rint(10, 40), q3 = q1 + rint(6, 30); return nm('For a class, the lower quartile is ' + M(q1) + ' and the upper quartile is ' + M(q3) + '. Find the interquartile range, so you can compare spread.', q3 - q1, M('Q_3 - Q_1 = ' + q3 + ' - ' + q1 + ' = ' + (q3 - q1))); }),
    G('iqr', function () { var lo = rint(2, 20), l = [lo, lo + rint(1, 9), lo + rint(10, 19), lo + rint(20, 30)]; return nm('A team scored ' + M([l[2], l[0], l[3], l[1]].join(',\\ ')) + '. Find the range, so you can compare spread.', l[3] - l[0], 'Biggest take away smallest: ' + M(l[3] + ' - ' + l[0] + ' = ' + (l[3] - l[0]))); }),
    G('consistent', function () { var r = rint(3, 8), x = [r, r + rint(3, 6)]; x.push(x[1] + rint(3, 6)); x.push(x[2] + rint(3, 6));
      return mc('Four players have these ranges of scores. Ann: ' + M(x[1]) + '. Ben: ' + M(x[0]) + '. Cal: ' + M(x[2]) + '. Dan: ' + M(x[3]) + '. Who is the most consistent?', 'Ben', ['Ann', 'Cal', 'Dan'], 'The smallest range means the scores are closest together.'); }),
    S('write', mc('A question says: compare the two sets of data. Write two comparisons. What should you write?', 'One about an average and one about spread, using the story', ['Two sentences about the average', 'Two sentences about the biggest value', 'Only the numbers, with no words'], 'One average and one spread, with what each means.')),
    S('write', mc('Which sentence is the best comparison for test marks?', 'Class A marks are more spread out than Class B marks (interquartile range $20$ against $12$)', ['$20$ is bigger than $12$', 'Class A is better because it has a bigger spread', 'Class A has a higher interquartile range so its students got higher marks'], 'Name the measure and say what it means for the marks.')),
    S('average', mc('Which of these measures tells you about a typical value?', 'Median', ['Range', 'Interquartile range', 'Upper quartile take away lower quartile'], 'The median is an average. The others measure spread.')),
    S('spread', mc('The interquartile range of plant heights in garden A is bigger than in garden B. What does this mean?', 'The middle half of heights in A is more spread out', ['The plants in A are taller', 'The plants in B are taller', 'A has more plants than B'], 'Interquartile range measures spread, not size or count.'))
  ] };

  /* ================= 6-2-T9 find the numbers ================= */
  function five() {
    var p, q, r, x, m, tries = 0;
    do { p = rint(2, 9); q = p + rint(1, 5); r = rint(q - p + 4, q - p + 12); x = rint(q + 1, p + r - 1); tries++; } while ((3 * p + q + r + x + p - p) % 5 !== 0 && tries < 500);
    m = (3 * p + q + r + x) / 5;
    return { p: p, q: q, r: r, x: x, m: m };
  }
  function fiveText(f) { return 'Five whole numbers are written in order, smallest first. The mode is ' + M(f.p) + '. The median is ' + M(f.q) + '. The range is ' + M(f.r) + '. The mean is ' + M(f.m) + '. The first two numbers are both equal to the mode. '; }
  B['6-2-T9'] = { title: 'Find the numbers from given averages', items: [
    G('mean-missing', function () { var n = 5, m = rint(13, 30), l = [], i, s = 0; for (i = 0; i < n - 1; i++) { l.push(m + pick([-4, -3, -1, 1, 2, 3])); s += l[i]; } return nm('The mean of these five numbers is ' + M(m) + ': ' + M(l.join(',\\ ') + ',\\ x') + '. Find $x$.', n * m - s, 'Total must be ' + M('5 \\times ' + m + ' = ' + 5 * m) + '. Take away ' + M(s) + ' to get ' + M(5 * m - s) + '.'); }),
    G('range', function () { var a = rint(3, 12), r = rint(15, 30); return nm('The numbers ' + M(a + ',\\ ' + (a + 3) + ',\\ ' + (a + 7) + ',\\ k') + ' are in order. The range is ' + M(r) + '. Find $k$.', a + r, 'Biggest $=$ smallest $+$ range: ' + M(a + ' + ' + r + ' = ' + (a + r))); }),
    G('range', function () { var top = rint(30, 50), r = rint(12, 25); return nm('The numbers ' + M('h,\\ ' + (top - 8) + ',\\ ' + (top - 5) + ',\\ ' + top) + ' are in order. The range is ' + M(r) + '. Find $h$.', top - r, 'Smallest $=$ biggest $-$ range: ' + M(top + ' - ' + r + ' = ' + (top - r))); }),
    G('median', function () { var a = rint(8, 20), d = rint(1, 4), med = a + d; return nm('These six numbers are in order: ' + M((a - 5) + ',\\ ' + (a - 2) + ',\\ ' + a + ',\\ j,\\ ' + (a + 2 * d + 3) + ',\\ ' + (a + 2 * d + 6)) + '. The median is ' + M(med) + '. Find $j$.', a + 2 * d, 'The median is halfway between ' + M(a) + ' and $j$: ' + M('j = 2 \\times ' + med + ' - ' + a + ' = ' + (a + 2 * d))); }),
    G('mode', function () { var a = rint(2, 9), k = a + rint(3, 6); return nm('The list ' + M(a + ',\\ ' + (a + 1) + ',\\ ' + k + ',\\ w,\\ ' + (k + 2) + ',\\ ' + (k + 5)) + ' has exactly one mode. The mode is ' + M(k) + '. Find $w$.', k, 'The mode appears most often, so $w$ must make a second ' + M(k) + '.'); }),
    G('all-clues', function () { var f = five(); return nm(fiveText(f) + 'Find the biggest number.', f.p + f.r, 'Biggest $=$ smallest $+$ range: ' + M(f.p + ' + ' + f.r + ' = ' + (f.p + f.r))); }),
    G('all-clues', function () { var f = five(); return nm(fiveText(f) + 'Find the fourth number.', f.x, 'The total is ' + M(5 * f.m) + '. The other four are ' + M([f.p, f.p, f.q, f.p + f.r].join(',\\ ')) + '. So the fourth is ' + M(f.x) + '.'); }),
    G('total', function () { var m = rint(6, 25), n = rint(6, 12); return nm(M(n) + ' numbers have a mean of ' + M(m) + '. What is their total?', m * n, 'Total $=$ mean $\\times$ how many $=' + m * n + '$.'); }),
    G('median-eight', function () { var a = rint(3, 9), lo = a + 4, hi = lo + 2 * rint(1, 3), l = [a, a + 1, a + 2, lo, hi, hi + 1, hi + 3, hi + 4]; return mc('What is the median of ' + M(l.join(',\\ ')) + '?', M((lo + hi) / 2), [M(lo), M(hi), M(lo + hi)], 'With eight numbers, take halfway between the 4th and 5th: ' + M((lo + hi) / 2) + '.'); }),
    S('method', mc('Four numbers are in order: $a,\\ b,\\ c,\\ d$. Which is the median?', '$\\frac{b + c}{2}$', ['$b$', '$c$', '$\\frac{a + d}{2}$'], 'With an even list, take the mean of the two middle numbers.')),
    S('method', mc('You know the mean of seven numbers. How do you find their total?', 'Multiply the mean by $7$', ['Divide the mean by $7$', 'Add $7$ to the mean', 'Use the middle number times $7$'], 'Mean is total divided by how many, so total is mean times how many.'))
  ] };

  /* ================= 6-2-T10 averages with algebra ================= */
  function abl() { var a = rint(3, 12), d = 2 * rint(1, 5), b = a + d, N = b + rint(2, 10); return { a: a, b: b, N: N, r: N - a, med: (a + b) / 2 }; }
  function abText(v) { return 'These four numbers are in order: ' + M('a,\\ a,\\ b,\\ ' + v.N) + '. The range is ' + M(v.r) + '. The median is ' + M((v.a + v.b) / 2) + '. '; }
  B['6-2-T10'] = { title: 'Averages with algebra', items: [
    G('range-eq', function () { var v = abl(); return nm('These numbers are in order: ' + M('a,\\ a,\\ b,\\ ' + v.N) + '. The range is ' + M(v.r) + '. Find $a$.', v.a, M(v.N + ' - a = ' + v.r) + ', so ' + M('a = ' + v.a) + '.'); }),
    G('median-eq', function () { var v = abl(), med = (v.a + v.b) / 2, L = [v.a - 2, v.a, v.b, v.b + 4]; return nm('These four numbers are in order: ' + M((v.a - 2) + ',\\ ' + v.a + ',\\ b,\\ ' + (v.b + 4)) + '. The median is ' + M(med) + '. Find $b$.', v.b, M('\\frac{' + L[1] + ' + b}{2} = ' + med) + ', so ' + M('b = ' + v.b) + '.'); }),
    G('two-unknowns', function () {
    var a = rint(3, 10), b = a + rint(2, 8), N = b + rint(2, 8); while ((a + 2 * b + N) % 4) N++;
    var m = (a + 2 * b + N) / 4;
    return nm('These four numbers are in order: ' + M('a,\\ b,\\ b,\\ ' + N) + '. The range is ' + M(N - a) + '. The mean is ' + M(m) + '. Find $b$.', b,
      'Range gives ' + M('a = ' + a) + '. The total is ' + M('4 \\times ' + m + ' = ' + 4 * m) + ', so ' + M('2b = ' + 4 * m + ' - ' + a + ' - ' + N + ' = ' + 2 * b) + '.');
  }),
    G('two-unknowns', function () { var v = abl(); return nm(abText(v) + 'Find the value of $b$.', v.b, 'Range: ' + M('a = ' + v.N + ' - ' + v.r + ' = ' + v.a) + '. The two middle numbers are $a$ and $b$, so ' + M('\\frac{' + v.a + ' + b}{2} = ' + v.med) + ' and ' + M('b = ' + v.b) + '.'); }),
    G('mean-eq', function () { var x = rint(3, 15), p = rint(1, 6), q = rint(7, 12), total = 4 * x + p + q; while (total % 3) { q++; total = 4 * x + p + q; } return nm('The mean of ' + M('x,\\ x + ' + p + ',\\ 2x + ' + q) + ' is ' + M(total / 3) + '. Find $x$.', x, M('\\frac{4x + ' + (p + q) + '}{3} = ' + total / 3) + ', so ' + M('4x = ' + 4 * x) + ' and ' + M('x = ' + x) + '.'); }),
    G('form', function () { var p = rint(1, 6), q = rint(7, 12), m = rint(9, 20); return mc('The mean of ' + M('x,\\ x + ' + p + ',\\ x + ' + q) + ' is ' + M(m) + '. Which equation is right?', M('\\frac{3x + ' + (p + q) + '}{3} = ' + m), [M('3x + ' + (p + q) + ' = ' + m), M('x + ' + p + ' = ' + m), M('\\frac{3x + ' + (p + q) + '}{2} = ' + m)], 'Add the three terms, then divide by $3$.'); }),
    G('expression', function () { var p = rint(1, 5), q = rint(8, 15); return mc('The numbers ' + M('x,\\ x + ' + p + ',\\ x + ' + q + ',\\ x + ' + (q + 2)) + ' are in order. What is the median?', M('x + ' + (p + q) / 2), [M('x + ' + p), M('x + ' + q), M('2x + ' + (p + q))], 'Take the mean of the two middle terms: ' + M('\\frac{2x + ' + (p + q) + '}{2}') + '.'); }),
    G('expression', function () { var p = rint(1, 4), q = rint(9, 15); return nm('The numbers ' + M('x + ' + p + ',\\ x + ' + (p + 3) + ',\\ x + ' + q) + ' are in order. Find the range.', q - p, 'Biggest $-$ smallest: the $x$ cancels, so ' + M(q + ' - ' + p + ' = ' + (q - p)) + '.'); }),
    G('median-solve', function () { var x = rint(4, 15), p = rint(1, 3), q = p + 2 * rint(1, 3), m = x + (p + q) / 2; return nm('These numbers are in order: ' + M('x - 1,\\ x + ' + p + ',\\ x + ' + q + ',\\ x + ' + (q + 5)) + '. The median is ' + M(m) + '. Find $x$.', x, M('x + ' + (p + q) / 2 + ' = ' + m) + ', so ' + M('x = ' + x) + '.'); }),
    S('form', mc('The list is $a,\\ a,\\ b,\\ 40$, in order. What is the total of the list?', '$2a + b + 40$', ['$a + b + 40$', '$a^2 + b + 40$', '$2a + b$'], 'Both copies of $a$ count.'))
  ] };
  /* ================= 6-3-T1 expected frequency ================= */
  function est(text, num, den, tries) { return nm(text, num * tries / den, M(rf(num, den) + ' \\times ' + tries + ' = ' + num * tries / den)); }
  B['6-3-T1'] = { title: 'Expected frequency: estimate how many times', items: [
    G('decimal', function () { var p = rint(1, 19) * 5, n = 20 * rint(3, 20); return nm('The probability that a seed grows is ' + M(p / 100) + '. A farmer plants ' + M(n) + ' seeds. Estimate how many grow.', p * n / 100, M(p / 100 + ' \\times ' + n + ' = ' + p * n / 100)); }),
    G('decimal', function () { var p = rint(1, 9), n = 10 * rint(3, 30); return nm('The probability that a bus is late is ' + M(p / 10) + '. Estimate how many times it is late in ' + M(n) + ' days.', p * n / 10, M(p / 10 + ' \\times ' + n + ' = ' + p * n / 10)); }),
    G('spinner', function () { var d = pick([4, 5, 8, 10]), w = rint(1, d - 1), n = d * rint(8, 30); return est('A fair spinner has ' + M(d) + ' equal parts. ' + M(w) + ' of them are red. It is spun ' + M(n) + ' times. Estimate how many times it lands on red.', w, d, n); }),
    G('dice', function () { var o = pick([['an even number', 3], ['a number bigger than $4$', 2], ['a $6$', 1], ['a number less than $5$', 4]]), n = 6 * rint(10, 50); return est('A fair six-sided dice is thrown ' + M(n) + ' times. Estimate how many times it shows ' + o[0] + '.', o[1], 6, n); }),
    G('bag', function () { var r = rint(2, 6), b = rint(2, 6), t = r + b, n = t * rint(5, 20); return est('A bag has ' + M(r) + ' red and ' + M(b) + ' blue balls. One ball is taken and put back. This is done ' + M(n) + ' times. Estimate how many times the ball is red.', r, t, n); }),
    G('not', function () { var p = rint(1, 9), n = 10 * rint(5, 30); return nm('The probability that it rains on a day is ' + M(p / 10) + '. Estimate on how many of ' + M(n) + ' days it does NOT rain.', (10 - p) * n / 10, M('(1 - ' + p / 10 + ') \\times ' + n + ' = ' + (10 - p) * n / 10)); }),
    G('working', function () { var p = rint(2, 8), n = 10 * rint(4, 30); return mc('A biased coin lands on heads with probability ' + M(p / 10) + '. It is thrown ' + M(n) + ' times. Which working estimates the number of heads?', M(p / 10 + ' \\times ' + n), [M(n + ' \\div ' + p / 10), M(n + ' - ' + p / 10), M(p / 10 + ' \\div ' + n)], 'Expected frequency $=$ probability $\\times$ number of tries.'); }),
    S('meaning', mc('You work out that a spinner should land on blue $12$ times in $30$ spins. What does this mean?', 'About $12$ times, but it may not be exactly $12$', ['It will land on blue exactly $12$ times', 'It lands on blue every $12$th spin', 'The probability of blue is $12$'], 'It is an estimate. Chance is not certain.')),
    S('meaning', mc('A question asks how many times something happens in $30$ tries. Which is the best final answer?', '$12$', ['$\\frac{12}{30}$', '$0.4$', '$40$'], 'The answer is a number of times, not a probability.')),
    S('meaning', mc('An estimate of how many times, in $50$ tries, can never be which of these?', '$60$', ['$0$', '$25$', '$49$'], 'It cannot happen more times than you try.'))
  ] };

  /* ================= 6-3-T2 probability table ================= */
  function probs() { var a, b, c, d; do { a = rint(2, 8) * 5; b = rint(2, 8) * 5; c = rint(2, 8) * 5; d = 100 - a - b - c; } while (d < 5); return [a / 100, b / 100, c / 100, d / 100, a, b, c, d]; }
  function ptab(v) { return table(['Colour', 'Red', 'Blue', 'Green', 'Yellow'], [['Probability'].concat(v)]); }
  function twoBox(k) { var s, a, b; do { a = rint(1, 6) * 5; b = rint(1, 6) * 5; s = 100 - a - b; } while (s <= 0 || s % (k + 1)); return { a: a / 100, b: b / 100, left: s / 100, x: s / (k + 1) / 100 }; }
  B['6-3-T2'] = { title: 'Complete a probability table', items: [
    G('missing', function () { var p = probs(); return nm('A spinner has four colours.' + ptab([p[0], p[1], p[2], '?']) + 'Find the missing probability.', p[3], M('1 - (' + p[0] + ' + ' + p[1] + ' + ' + p[2] + ') = ' + p[3])); }),
    G('missing', function () { var p = probs(); return nm('A spinner has four colours.' + ptab([p[0], '?', p[2], p[3]]) + 'Find the probability of blue.', p[1], M('1 - (' + p[0] + ' + ' + p[2] + ' + ' + p[3] + ') = ' + p[1])); }),
    G('or', function () { var p = probs(); return nm('A spinner has four colours.' + ptab([p[0], p[1], p[2], p[3]]) + 'Find the probability of red or green.', (p[4] + p[6]) / 100, 'For "or", add: ' + M(p[0] + ' + ' + p[2] + ' = ' + clean((p[4] + p[6]) / 100))); }),
    G('not', function () { var p = probs(); return nm('A spinner has four colours.' + ptab([p[0], p[1], p[2], p[3]]) + 'Find the probability that it is not blue.', (100 - p[5]) / 100, M('1 - ' + p[1] + ' = ' + clean((100 - p[5]) / 100))); }),
    G('ratio-box', function () { var t = twoBox(2); return nm(ptab([t.a, t.b, '?', '?']) + 'Green is twice as likely as yellow. Find the probability of yellow.', t.x, 'Left over is ' + M(t.left) + '. It is $3$ equal shares: ' + M(t.left + ' \\div 3 = ' + t.x)); }),
    G('ratio-box', function () { var t = twoBox(3); return nm(ptab([t.a, t.b, '?', '?']) + 'Green is three times as likely as yellow. Find the probability of green.', clean(3 * t.x), 'Left over is ' + M(t.left) + ', in $4$ shares of ' + M(t.x) + '. Green is $3$ shares: ' + M(clean(3 * t.x))); }),
    G('estimate', function () { var p = probs(), n = 20 * rint(4, 30); return nm(ptab([p[0], p[1], p[2], '?']) + 'The spinner is spun ' + M(n) + ' times. Estimate how many times it lands on yellow.', p[7] * n / 100, 'Yellow is ' + M(p[3]) + ', and ' + M(p[3] + ' \\times ' + n + ' = ' + clean(p[7] * n / 100))); }),
    G('working', function () { var p = probs(); return mc(ptab([p[0], p[1], p[2], '?']) + 'Which working finds the missing probability?', M('1 - (' + p[0] + ' + ' + p[1] + ' + ' + p[2] + ')'), [M(p[0] + ' + ' + p[1] + ' + ' + p[2]), M('1 - ' + p[0] + ' \\times ' + p[1] + ' \\times ' + p[2]), M('(' + p[0] + ' + ' + p[1] + ' + ' + p[2] + ') \\div 3')], 'All the probabilities add to $1$.'); }),
    S('rule', mc('All the outcomes of a spinner are in a table. What must the probabilities add up to?', '$1$', ['$0$', '$100$', 'The number of colours'], 'One of the outcomes must happen.')),
    S('rule', mc('Which number can NOT be a probability?', '$1.3$', ['$0$', '$0.07$', '$1$'], 'A probability is from $0$ to $1$.'))
  ] };

  /* ================= 6-3-T3 frequency table ================= */
  function freq() { var f; do { f = [rint(2, 9), rint(2, 9), rint(2, 9), rint(2, 9)]; } while (f[0] === f[1]); return { f: f, t: f[0] + f[1] + f[2] + f[3] }; }
  var LEN = [20, 30, 40, 50];
  function ftab(d) { return 'A box holds nails.' + table(['Length in mm'].concat(LEN), [['Number of nails'].concat(d.f)]); }
  var ONE = 'One nail is taken at random. ';
  var BACK = 'A nail is taken at random and put back. Then a second nail is taken. ';
  B['6-3-T3'] = { title: 'Probability from a frequency table', items: [
    G('total', function () { var d = freq(); return nm(ftab(d) + 'What number goes on the bottom of the probability fraction when one nail is taken?', d.t, 'Add all the counts: ' + M(d.f.join(' + ') + ' = ' + d.t)); }),
    G('one-row', function () { var d = freq(), i = rint(0, 3); return fq(ftab(d) + ONE + 'What is the probability that it is ' + M(LEN[i]) + ' mm long?', [d.f[i], d.t], [[1, 4], [d.f[i], d.t - d.f[i]], [d.f[(i + 1) % 4], d.t]], M(d.f[i]) + ' out of ' + M(d.t) + ' nails.'); }),
    G('or', function () { var d = freq(), i = rint(0, 1), j = rint(2, 3), n = d.f[i] + d.f[j]; return fq(ftab(d) + ONE + 'What is the probability that it is ' + M(LEN[i]) + ' mm or ' + M(LEN[j]) + ' mm long?', [n, d.t], [[2, 4], [d.f[i] * d.f[j], d.t * d.t], [n, d.t - n]], 'Add the two rows: ' + M(rf(d.f[i] + ' + ' + d.f[j], d.t))); }),
    G('less-more', function () { var d = freq(), n = d.f[0] + d.f[1]; return fq(ftab(d) + ONE + 'What is the probability that it is less than $35$ mm long?', [n, d.t], [[n + d.f[2], d.t], [d.f[1], d.t], [d.f[0], d.t]], 'Only the $20$ mm and $30$ mm rows: ' + M(rf(n, d.t))); }),
    G('less-more', function () { var d = freq(), n = d.f[2] + d.f[3]; return fq(ftab(d) + ONE + 'What is the probability that it is more than $30$ mm long?', [n, d.t], [[n + d.f[1], d.t], [d.f[3], d.t], [d.f[0] + d.f[1], d.t]], 'More than $30$ means $40$ mm and $50$ mm: ' + M(rf(n, d.t))); }),
    G('two-same', function () { var d = freq(), i = rint(0, 3), k = d.f[i], t = d.t; return fq(ftab(d) + BACK + 'What is the probability that both are ' + M(LEN[i]) + ' mm long?', [k * k, t * t], [[k * (k - 1), t * (t - 1)], [2 * k, t], [k, t]], 'Put back, so the total stays ' + M(t) + ': ' + M(rf(k, t) + ' \\times ' + rf(k, t))); }),
    G('two-orders', function () { var d = freq(), a = d.f[1], b = d.f[3], t = d.t; return fq(ftab(d) + BACK + 'What is the probability that one is $30$ mm and the other is $50$ mm?', [2 * a * b, t * t], [[a * b, t * t], [a + b, t], [2 * a * b, t * (t - 1)]], 'Two orders: ' + M('2 \\times ' + rf(a, t) + ' \\times ' + rf(b, t))); }),
    G('two-orders', function () { var d = freq(), a = d.f[0], b = d.f[2], t = d.t; return fq(ftab(d) + BACK + 'What is the probability that the first is $20$ mm and the second is $40$ mm?', [a * b, t * t], [[2 * a * b, t * t], [a + b, t], [a * b, t * (t - 1)]], 'One order only: ' + M(rf(a, t) + ' \\times ' + rf(b, t))); }),
    S('total', mc('A table shows $4$ kinds of coin and how many there are of each. What is the total for the probability?', 'All the numbers of coins added together', ['$4$', 'The biggest number of coins', 'All the coin values added together'], 'The total is how many coins there are.')),
    S('two-same', mc('A coin is taken, put back, and a second coin is taken. What happens to the total for the second coin?', 'It stays the same', ['It goes down by $1$', 'It goes up by $1$', 'It doubles'], 'The coin was put back.'))
  ] };

  /* ================= 6-3-T4 independent events ================= */
  function sp() { var d = pick([5, 6, 8, 10]), w; do { w = rint(1, d - 1); } while (2 * w === d); return { w: w, d: d, q: 'A fair spinner has ' + M(d) + ' equal parts. ' + M(w) + ' of them are red. ' }; }
  B['6-3-T4'] = { title: 'Two independent events: multiply', items: [
    G('both', function () { var s = sp(); return fq(s.q + 'It is spun twice. What is the probability of red both times?', [s.w * s.w, s.d * s.d], [[2 * s.w, s.d], [s.w * (s.w - 1), s.d * (s.d - 1)], [s.w, s.d]], 'Multiply: ' + M(rf(s.w, s.d) + ' \\times ' + rf(s.w, s.d))); }),
    G('both', function () { var a = rint(2, 9), b = rint(2, 9); return nm('The probability that Amir wins his game is ' + M(a / 10) + '. The probability that Bina wins her game is ' + M(b / 10) + '. The games are independent. Find the probability that both win.', a * b / 100, M(a / 10 + ' \\times ' + b / 10 + ' = ' + a * b / 100)); }),
    G('not', function () { var s = sp(), n = s.d - s.w; return fq(s.q + 'It is spun twice. What is the probability of no red at all?', [n * n, s.d * s.d], [[s.d * s.d - s.w * s.w, s.d * s.d], [s.w * s.w, s.d * s.d], [n, s.d]], 'Not red is ' + M(rf(n, s.d)) + ', and you multiply it by itself.'); }),
    G('not', function () { var a = rint(1, 9), b = rint(1, 9); return nm('The probability that a red light is on is ' + M(a / 10) + '. The probability that a green light is on is ' + M(b / 10) + '. They are independent. Find the probability that both lights are off.', (10 - a) * (10 - b) / 100, M((10 - a) / 10 + ' \\times ' + (10 - b) / 10 + ' = ' + (10 - a) * (10 - b) / 100)); }),
    G('once-two', function () { var s = sp(), n = s.d - s.w; return fq(s.q + 'It is spun twice. What is the probability of red exactly once?', [2 * s.w * n, s.d * s.d], [[s.w * n, s.d * s.d], [s.w * s.w, s.d * s.d], [s.w, s.d]], 'Two orders: ' + M('2 \\times ' + rf(s.w, s.d) + ' \\times ' + rf(n, s.d))); }),
    G('once-three', function () { var d = pick([2, 3, 4, 5, 6]), n = d - 1; return fq('The probability of a win is ' + M(rf(1, d)) + ' each game. There are three independent games. What is the probability of exactly one win?', [3 * n * n, d * d * d], [[n * n, d * d * d], [3 * n, d * d * d], [1, d * d * d]], 'The win can be 1st, 2nd or 3rd: ' + M('3 \\times ' + rf(1, d) + ' \\times ' + rf(n, d) + ' \\times ' + rf(n, d))); }),
    G('three-all', function () { var d = pick([3, 4, 5, 6]), w = rint(1, d - 1); while (gcd(w, d) !== 1) w = rint(1, d - 1); return fq('The probability that a plant flowers is ' + M(rf(w, d)) + '. There are three plants, and they are independent. What is the probability that all three flower?', [w * w * w, d * d * d], [[3 * w, d * d * d], [w, d], [w * w, d * d]], M('(' + rf(w, d) + ')^3')); }),
    G('dice', function () { var a = rint(1, 5), b = rint(1, 5); return fq('A fair six-sided dice is thrown twice. What is the probability that the first number is less than ' + M(a + 1) + ' and the second is more than ' + M(6 - b) + '?', [a * b, 36], [[a + b, 12], [a + b, 36], [a * b, 30]], M(rf(a, 6) + ' \\times ' + rf(b, 6))); }),
    S('meaning', mc('Two events are independent. What does this mean?', 'One result does not change the other', ['Both cannot happen', 'Both must happen', 'They have the same probability'], 'Independent events do not affect each other.')),
    S('meaning', mc('Events $A$ and $B$ are independent. How do you find the probability of $A$ and $B$?', 'Multiply their probabilities', ['Add their probabilities', 'Take one away from the other', 'Divide one by the other'], '"And" for independent events means multiply.'))
  ] };

  /* ================= 6-3-T5 tree, independent ================= */
  function late() { var p = rint(1, 9); return { p: p, n: 10 - p, q: 'The probability that a train is late on any day is ' + M(p / 10) + '. A tree diagram shows Monday and Tuesday. ' }; }
  B['6-3-T5'] = { title: 'Tree diagram: two independent events', items: [
    G('branch', function () { var v = late(); return nm(v.q + 'What goes on the "not late" branch?', v.n / 10, M('1 - ' + v.p / 10 + ' = ' + v.n / 10)); }),
    G('path', function () { var v = late(); return nm(v.q + 'Find the probability that it is late on both days.', v.p * v.p / 100, 'Multiply along the path: ' + M(v.p / 10 + ' \\times ' + v.p / 10)); }),
    G('path', function () { var v = late(); return nm(v.q + 'Find the probability that it is late on Monday and not late on Tuesday.', v.p * v.n / 100, M(v.p / 10 + ' \\times ' + v.n / 10 + ' = ' + v.p * v.n / 100)); }),
    G('add-paths', function () { var v = late(); return nm(v.q + 'Find the probability that it is late on exactly one day.', 2 * v.p * v.n / 100, 'Two paths: ' + M(v.p * v.n / 100 + ' + ' + v.p * v.n / 100 + ' = ' + 2 * v.p * v.n / 100)); }),
    G('at-least', function () { var v = late(); return nm(v.q + 'Find the probability that it is late at least once.', 1 - v.n * v.n / 100, M('1 - ' + v.n / 10 + ' \\times ' + v.n / 10 + ' = ' + clean(1 - v.n * v.n / 100))); }),
    G('at-least', function () { var d = pick([3, 4, 5, 8]), n = d - 1; return fq('The probability of rain is ' + M(rf(1, d)) + ' on each of two days, and the days are independent. What is the probability of rain on at least one day?', [d * d - n * n, d * d], [[1, d * d], [2, d], [n, d * d]], M('1 - ' + rf(n, d) + ' \\times ' + rf(n, d))); }),
    G('same', function () { var v = late(); return nm(v.q + 'Find the probability that both days are the same (both late or both not late).', (v.p * v.p + v.n * v.n) / 100, M(v.p * v.p / 100 + ' + ' + v.n * v.n / 100 + ' = ' + (v.p * v.p + v.n * v.n) / 100)); }),
    G('which-paths', function () { return mc('A tree shows ' + pick(['two races: win (W) or lose (L)', 'two games: win (W) or lose (L)']) + '. Which paths give at least one win?', 'WW, WL and LW', ['WL and LW only', 'WW only', 'WL, LW and LL'], '"At least one" means one or two wins.'); }),
    S('branch', mc('On a tree diagram, what must each pair of branches add up to?', '$1$', ['$2$', '$0$', '$4$'], 'One of the two branches must happen.')),
    S('which-paths', mc('You go along one path of a tree. What do you do with the probabilities on it?', 'Multiply them', ['Add them', 'Subtract them', 'Find their mean'], 'Multiply along a path. Add different paths.'))
  ] };

  /* ================= 6-3-T6 tree, dependent ================= */
  function bus() {
    var p = rint(2, 8), a = rint(1, 4), b; do { b = rint(1, 6); } while (b === a);
    return { p: p, a: a, b: b, late: p * a + (10 - p) * b,
      q: 'Sara goes to school by bus or by bike. The probability she goes by bus is ' + M(p / 10) + '. If she goes by bus, the probability she is late is ' + M(a / 10) + '. If she goes by bike, the probability she is late is ' + M(b / 10) + '. ' };
  }
  B['6-3-T6'] = { title: 'Tree diagram: the second probability depends on the first', items: [
    G('branch', function () { var v = bus(); return nm(v.q + 'What goes on the branch "not late" after "bike"?', 1 - v.b / 10, 'Use the bike sentence: ' + M('1 - ' + v.b / 10 + ' = ' + clean(1 - v.b / 10))); }),
    G('branch', function () { var v = bus(); return dq(v.q + 'What goes on the branch "late" after "bike"?', v.b / 10, [v.a / 10, 1 - v.b / 10, v.p / 10, 1 - v.a / 10], 'The bike sentence gives ' + M(v.b / 10) + '.'); }),
    G('path', function () { var v = bus(); return nm(v.q + 'Find the probability that she goes by bike and is late.', (10 - v.p) * v.b / 100, M((10 - v.p) / 10 + ' \\times ' + v.b / 10 + ' = ' + (10 - v.p) * v.b / 100)); }),
    G('one-day', function () { var v = bus(); return nm(v.q + 'Find the probability that she is late on one day.', v.late / 100, M(v.p / 10 + ' \\times ' + v.a / 10 + ' + ' + (10 - v.p) / 10 + ' \\times ' + v.b / 10 + ' = ' + v.late / 100)); }),
    G('one-day', function () { var v = bus(); return nm(v.q + 'Find the probability that she is not late on one day.', (100 - v.late) / 100, 'P(late) is ' + M(v.late / 100) + ', so ' + M('1 - ' + v.late / 100 + ' = ' + (100 - v.late) / 100)); }),
    G('two-days', function () { var v = bus(), l = v.late / 100; return nm(v.q + 'The two days are independent. Find the probability that she is late on both days.', v.late * v.late / 10000, 'P(late) on one day is ' + M(l) + ', and ' + M(l + ' \\times ' + l + ' = ' + v.late * v.late / 10000)); }),
    G('at-least', function () { var v = bus(), n = 100 - v.late; return nm(v.q + 'The two days are independent. Find the probability that she is late on at least one of two days.', 1 - n * n / 10000, M('1 - ' + n / 100 + '^2 = ' + clean(1 - n * n / 10000))); }),
    G('estimate', function () { var v = bus(), n = 100 * rint(1, 3); return nm(v.q + 'Estimate on how many of ' + M(n) + ' days she is late.', v.late * n / 100, 'P(late) is ' + M(v.late / 100) + ', and ' + M(v.late / 100 + ' \\times ' + n + ' = ' + v.late * n / 100)); }),
    G('working', function () { var v = bus(); function w(a, b, c, d) { return M(a / 10 + ' \\times ' + b / 10 + ' + ' + c / 10 + ' \\times ' + d / 10); }
      return mc(v.q + 'Which working gives the probability that she is late?', w(v.p, v.a, 10 - v.p, v.b), [w(v.p, v.a, 10 - v.p, v.a), w(v.p, v.b, 10 - v.p, v.a), M(v.a / 10 + ' + ' + v.b / 10)], 'Each way of travel has its own chance of being late. Multiply, then add.'); }),
    S('working', mc('The chance of being late is different for bus and for bike. What must the second pairs of branches show?', 'Different numbers: one pair for bus and one pair for bike', ['The same numbers on both pairs', 'The bus and bike chances again', 'Numbers that add to $0.5$'], 'What happens second depends on what happened first.'))
  ] };

  /* ================= 6-3-T7 without replacement ================= */
  function bag() { var r, b; do { r = rint(3, 9); b = rint(3, 9); } while (r === b); var t = r + b; return { r: r, b: b, t: t, q: 'A bag has ' + M(r) + ' red and ' + M(b) + ' blue sweets. Ali takes a sweet and eats it. Then he takes another. ' }; }
  B['6-3-T7'] = { title: 'Without replacement: conditional probability', items: [
    G('second-branch', function () { var v = bag(); return fq(v.q + 'The first sweet is red. What is the probability that the second is red?', [v.r - 1, v.t - 1], [[v.r, v.t], [v.r, v.t - 1], [v.r - 1, v.t]], 'One red is gone: ' + M(rf(v.r - 1, v.t - 1))); }),
    G('second-branch', function () { var v = bag(); return fq(v.q + 'The first sweet is red. What is the probability that the second is blue?', [v.b, v.t - 1], [[v.b, v.t], [v.b - 1, v.t - 1], [v.r - 1, v.t - 1]], 'All ' + M(v.b) + ' blue are still there, out of ' + M(v.t - 1) + '.'); }),
    G('second-branch', function () { var v = bag(); return nm(v.q + 'How many sweets are in the bag when he takes the second one?', v.t - 1, M(v.r + ' + ' + v.b + ' - 1 = ' + (v.t - 1))); }),
    G('both', function () { var v = bag(); return fq(v.q + 'What is the probability that both are red?', [v.r * (v.r - 1), v.t * (v.t - 1)], [[v.r * v.r, v.t * v.t], [v.r * (v.r - 1), v.t * v.t], [v.r, v.t]], M(rf(v.r, v.t) + ' \\times ' + rf(v.r - 1, v.t - 1))); }),
    G('both', function () { var v = bag(); return fq(v.q + 'What is the probability that the first is blue and the second is red?', [v.b * v.r, v.t * (v.t - 1)], [[v.b * v.r, v.t * v.t], [v.b * (v.r - 1), v.t * (v.t - 1)], [2 * v.b * v.r, v.t * (v.t - 1)]], M(rf(v.b, v.t) + ' \\times ' + rf(v.r, v.t - 1))); }),
    G('one-each', function () { var v = bag(); return fq(v.q + 'What is the probability that he eats one of each colour?', [2 * v.r * v.b, v.t * (v.t - 1)], [[v.r * v.b, v.t * (v.t - 1)], [2 * v.r * v.b, v.t * v.t], [v.r * v.b, v.t * v.t]], 'Red then blue, or blue then red: ' + M('2 \\times ' + rf(v.r, v.t) + ' \\times ' + rf(v.b, v.t - 1))); }),
    G('same', function () { var v = bag(), n = v.r * (v.r - 1) + v.b * (v.b - 1); return fq(v.q + 'What is the probability that both are the same colour?', [n, v.t * (v.t - 1)], [[v.r * v.r + v.b * v.b, v.t * v.t], [v.r * (v.r - 1), v.t * (v.t - 1)], [n, v.t * v.t]], 'Red red plus blue blue, with the second bottom ' + M(v.t - 1) + '.'); }),
    G('at-least', function () { var v = bag(), d = v.t * (v.t - 1), bb = v.b * (v.b - 1); return fq(v.q + 'What is the probability that at least one is red?', [d - bb, d], [[v.t * v.t - v.b * v.b, v.t * v.t], [bb, d], [v.r * (v.r - 1), d]], M('1 - ' + rf(v.b, v.t) + ' \\times ' + rf(v.b - 1, v.t - 1))); }),
    S('meaning', mc('A card is taken and not put back. What happens to the bottom number for the second card?', 'It goes down by $1$', ['It stays the same', 'It goes up by $1$', 'It halves'], 'There is one card fewer.')),
    S('meaning', mc('A pen is taken and not put back. It was black. Which counts change for the second pen?', 'The number of black pens and the total', ['Only the total', 'Only the number of black pens', 'The number of every colour and the total'], 'Only the kind taken drops, and the total drops too.'))
  ] };

  /* ================= 6-3-T8 take two or three ================= */
  function bag3() { var r, b; do { r = rint(3, 8); b = rint(3, 7); } while (r === b); var t = r + b; return { r: r, b: b, t: t, d: t * (t - 1) * (t - 2), q: 'A bag has ' + M(r) + ' red and ' + M(b) + ' blue counters. Three counters are taken at random, without putting any back. ' }; }
  function ways(n, s) { var i, j, c = 0; for (i = 1; i <= n; i++) for (j = i + 1; j <= n; j++) if (i + j === s) c++; return c; }
  B['6-3-T8'] = { title: 'Cards and counters: take two or three at random', items: [
    G('all-three', function () { var v = bag3(), n = v.r * (v.r - 1) * (v.r - 2); return fq(v.q + 'What is the probability that all three are red?', [n, v.d], [[v.r * v.r * v.r, v.t * v.t * v.t], [v.r * (v.r - 1), v.t * (v.t - 1)], [3 * v.r, v.t]], M(rf(v.r, v.t) + ' \\times ' + rf(v.r - 1, v.t - 1) + ' \\times ' + rf(v.r - 2, v.t - 2))); }),
    G('exactly-two', function () { var v = bag3(), n = v.r * (v.r - 1) * v.b; return fq(v.q + 'What is the probability of exactly two red?', [3 * n, v.d], [[n, v.d], [2 * n, v.d], [3 * v.r * v.r * v.b, v.t * v.t * v.t]], 'RRB, RBR and BRR: ' + M('3 \\times ' + rf(v.r, v.t) + ' \\times ' + rf(v.r - 1, v.t - 1) + ' \\times ' + rf(v.b, v.t - 2))); }),
    G('at-least', function () { var v = bag3(), bbb = v.b * (v.b - 1) * (v.b - 2); return fq(v.q + 'What is the probability of at least one red?', [v.d - bbb, v.d], [[bbb, v.d], [v.t * v.t * v.t - v.b * v.b * v.b, v.t * v.t * v.t], [3 * v.r * v.b * (v.b - 1), v.d]], 'Take the chance of no red from $1$: ' + M('1 - ' + rf(v.b, v.t) + ' \\times ' + rf(v.b - 1, v.t - 1) + ' \\times ' + rf(v.b - 2, v.t - 2))); }),
    G('one-of-each', function () { var v = bag3(), x = v.r * v.b * (v.r - 1 + v.b - 1); return fq(v.q + 'What is the probability of at least one of each colour?', [3 * x, v.d], [[x, v.d], [v.d - 3 * x, v.d], [2 * x, v.d]], '$1 -$ (all red) $-$ (all blue).'); }),
    G('same', function () { var a = rint(2, 5), b = rint(2, 5), c = rint(2, 5), t = a + b + c, n = a * (a - 1) + b * (b - 1) + c * (c - 1); return fq('A jar has ' + M(a) + ' lemon, ' + M(b) + ' mint and ' + M(c) + ' cola sweets. Two are taken at random, without putting any back. What is the probability that they are the same flavour?', [n, t * (t - 1)], [[a * a + b * b + c * c, t * t], [t * (t - 1) - n, t * (t - 1)], [n, t * t]], 'Add lemon lemon, mint mint and cola cola: ' + M(rf(n, t * (t - 1)))); }),
    G('sum', function () { var n = rint(5, 9), s = rint(5, n + 1), w = ways(n, s); return fq('Cards are numbered $1$ to ' + M(n) + '. Two cards are taken at random, without putting any back. What is the probability that the sum is ' + M(s) + '?', [2 * w, n * (n - 1)], [[w, n * (n - 1)], [s - 1, n * n], [w, n]], 'There are ' + M(w) + ' pairs, each in $2$ orders, out of ' + M(n + ' \\times ' + (n - 1)) + ' orders.'); }),
    G('sum', function () { var n = rint(5, 9), s = rint(5, n + 1), w = ways(n, s); return nm('Cards are numbered $1$ to ' + M(n) + '. Two different cards are taken. How many different pairs of cards have a sum of ' + M(s) + '? Do not count the order.', w, 'List them: ' + M(Array.apply(null, Array(w)).map(function (x, i) { return '(' + (i + 1) + ', ' + (s - i - 1) + ')'; }).join(',\\ '))); }),
    G('orders', function () { var o = pick([['two red and one blue', 3], ['one red and two blue', 3], ['one red, one blue and one green', 6], ['three red', 1]]); return nm('Three counters are taken one by one. In how many different orders can you get ' + o[0] + '?', o[1], 'List the orders. There ' + (o[1] === 1 ? 'is $1$.' : 'are ' + M(o[1]) + '.')); }),
    S('method', mc('Three counters are taken. You want at least one red. What is the quickest method?', '$1 -$ P(no red)', ['P(one red) only', 'P(red) $\\times 3$', 'P(three red) only'], '"No red" is just one order, so it is quick.')),
    S('method', mc('A question says "Tom takes two cards at random". It does not say he puts a card back. What should you assume?', 'The first card is not put back', ['The first card is put back', 'Both cards are the same', 'The total stays the same'], 'Taking two together means without replacement.'))
  ] };

  /* ================= 6-3-T9 two bags ================= */
  function two() { var a = rint(2, 9), b = rint(2, 9), c = rint(2, 9), d = rint(2, 9); if (a === b) b++; if (c === d) d++; var t = a + b, u = c + d; return { a: a, b: b, c: c, d: d, t: t, u: u, den: t * u, q: 'Bag X has ' + M(a) + ' red and ' + M(b) + ' blue balls. Bag Y has ' + M(c) + ' red and ' + M(d) + ' blue balls. One ball is taken from each bag. ' }; }
  B['6-3-T9'] = { title: 'Two bags or two boxes', items: [
    G('one-bag', function () { var v = two(); return fq(v.q + 'What is the probability that the ball from bag Y is red?', [v.c, v.u], [[v.c, v.u - 1], [v.a + v.c, v.t + v.u], [v.a, v.t]], 'Look only at bag Y: ' + M(rf(v.c, v.u))); }),
    G('one-bag', function () { var v = two(); return nm(v.q + 'The ball from bag X is red. How many balls are in bag Y when you take from it?', v.u, 'Nothing was taken from bag Y: ' + M(v.c + ' + ' + v.d + ' = ' + v.u)); }),
    G('both', function () { var v = two(); return fq(v.q + 'What is the probability that both balls are red?', [v.a * v.c, v.den], [[v.a + v.c, v.t + v.u], [v.a * v.c, v.t * (v.u - 1)], [v.b * v.d, v.den]], M(rf(v.a, v.t) + ' \\times ' + rf(v.c, v.u))); }),
    G('both', function () { var v = two(); return fq(v.q + 'What is the probability that both balls are blue?', [v.b * v.d, v.den], [[v.b + v.d, v.t + v.u], [v.b * v.d, v.t * (v.u - 1)], [v.a * v.c, v.den]], M(rf(v.b, v.t) + ' \\times ' + rf(v.d, v.u))); }),
    G('same', function () { var v = two(), n = v.a * v.c + v.b * v.d; return fq(v.q + 'What is the probability that both balls are the same colour?', [n, v.den], [[v.a * v.c, v.den], [v.a * v.d + v.b * v.c, v.den], [n, v.t * (v.u - 1)]], 'Red red plus blue blue: ' + M(rf(v.a * v.c + ' + ' + v.b * v.d, v.den))); }),
    G('different', function () { var v = two(), n = v.a * v.d + v.b * v.c; return fq(v.q + 'What is the probability that the two colours are different?', [n, v.den], [[v.a * v.d, v.den], [v.a * v.c + v.b * v.d, v.den], [v.b * v.c, v.den]], 'Red blue plus blue red: ' + M(rf(v.a * v.d + ' + ' + v.b * v.c, v.den))); }),
    G('at-least', function () { var v = two(), n = v.den - v.b * v.d; return fq(v.q + 'What is the probability that at least one ball is red?', [n, v.den], [[v.b * v.d, v.den], [v.a * v.c, v.den], [v.a * v.d + v.b * v.c, v.den]], M('1 - ' + rf(v.b, v.t) + ' \\times ' + rf(v.d, v.u))); }),
    G('path', function () { var p = rint(1, 9), q = rint(1, 9); return nm('A red ball has probability ' + M(p / 10) + ' from box A and ' + M(q / 10) + ' from box B. One ball is taken from each box. Find the probability of red from A and not red from B.', p * (10 - q) / 100, M(p / 10 + ' \\times ' + (10 - q) / 10 + ' = ' + p * (10 - q) / 100)); }),
    S('same', mc('Two bags each have red and green balls. One ball is taken from each. Which outcomes give the same colour?', 'Red and red, or green and green', ['Red and red only', 'Red and green, or green and red', 'Green and green only'], 'Both colours can match.')),
    S('one-bag', mc('One pen is taken from box A and one from box B. Does the first pick change the chances for box B?', 'No, the two boxes are separate', ['Yes, box B has one pen fewer', 'Yes, you must add the two totals', 'Only if the two pens have the same colour'], 'Nothing was taken from box B.'))
  ] };

  /* ================= 6-3-T10 work backwards ================= */
  function frq() { return pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5]]); }
  B['6-3-T10'] = { title: 'Work backwards from a given probability', items: [
    G('cube-root', function () { var f = frq(), n = f[0], d = f[1]; return fq('A biased coin is thrown three times. The probability of three heads is ' + M(rf(n * n * n, d * d * d)) + '. What is the probability of a head on one throw?', [n, d], [[n * n * n, 3 * d * d * d], [n * n, d * d], [d - n, d]], 'Cube root of top and bottom: ' + M(rf(n, d))); }),
    G('cube-root', function () { var f = frq(), n = f[0], d = f[1]; return fq('A biased coin is thrown three times. The probability of three heads is ' + M(rf(n * n * n, d * d * d)) + '. What is the probability of a tail on one throw?', [d - n, d], [[d * d * d - n * n * n, d * d * d], [n, d], [1, d * d]], 'First P(head) $=' + rf(n, d) + '$. Then take it from $1$.'); }),
    G('square-root', function () { var p = rint(2, 9); return nm('A spinner is spun twice. The probability that it lands on yellow both times is ' + M(p * p / 100) + '. Find the probability of yellow on one spin.', p / 10, M('\\sqrt{' + p * p / 100 + '} = ' + p / 10)); }),
    G('square-root', function () { var p = rint(1, 9); return nm('A biased dice is thrown twice. The probability of no six on the first throw and no six on the second throw is ' + M((10 - p) * (10 - p) / 100) + '. Find the probability of a six on one throw.', p / 10, 'P(no six) $= \\sqrt{' + (10 - p) * (10 - p) / 100 + '} = ' + (10 - p) / 10 + '$. Then take it from $1$.'); }),
    G('then-event', function () { var p = rint(2, 9); if (p === 5) p = 6; return nm('A biased coin is thrown twice. The probability of two heads is ' + M(p * p / 100) + '. Find the probability of two tails.', (10 - p) * (10 - p) / 100, 'P(head) $=' + p / 10 + '$, P(tail) $=' + (10 - p) / 10 + '$, and ' + M((10 - p) / 10 + '^2 = ' + (10 - p) * (10 - p) / 100)); }),
    G('divide', function () { var a = pick([2, 4, 5, 8]), b = rint(1, 9); return nm('Events $A$ and $B$ are independent. P($A$) is ' + M(a / 10) + '. P($A$ and $B$) is ' + M(a * b / 100) + '. Find P($B$).', b / 10, M(a * b / 100 + ' \\div ' + a / 10 + ' = ' + b / 10)); }),
    G('count', function () { var f = frq(), k = rint(3, 9), n = f[0] * k, t = f[1] * k; return nm('A bag has ' + M(n) + ' yellow counters and some others. The probability of taking a yellow counter is ' + M(rf(f[0], f[1])) + '. How many counters are in the bag?', t, M(n + ' \\div ' + f[0] + ' \\times ' + f[1] + ' = ' + t)); }),
    G('count', function () { var p = rint(2, 8), k = rint(2, 9) * 10; return nm('The probability of taking a black bead from a box is ' + M(p / 10) + '. There are ' + M(p * k / 10) + ' black beads. How many beads are in the box?', k, M(p * k / 10 + ' \\div ' + p / 10 + ' = ' + k)); }),
    S('method', mc('The probability of the same result three times in a row is $\\frac{8}{125}$. How do you find the probability for one time?', 'Take the cube root of top and bottom', ['Divide by $3$', 'Take the square root', 'Take it away from $1$'], '$p \\times p \\times p = \\frac{8}{125}$, so $p = \\frac{2}{5}$.')),
    S('method', mc('P(two wins) $= 0.36$ for two independent games with the same chance. What is P(one win in one game)?', '$0.6$', ['$0.18$', '$0.64$', '$0.72$'], '$p^2 = 0.36$, so $p = 0.6$.'))
  ] };

  /* ================= 6-3-T11 algebraic unknown ================= */
  function solveN() { var n = rint(7, 16); return { n: n, k: rint(3, n - 3) }; }
  B['6-3-T11'] = { title: 'Probability with an algebraic unknown', items: [
    G('expression', function () { var k = rint(3, 8); return mc('A bag has $n$ counters. ' + M(k) + ' are red. One counter is taken and not put back. It is red. What is the probability that the second is red?', M(rf(k - 1, 'n - 1')), [M(rf(k, 'n')), M(rf(k - 1, 'n')), M(rf(k, 'n - 1'))], 'One red fewer and one counter fewer.'); }),
    G('expression', function () { var k = rint(3, 8); return mc('A bag has $x$ red and ' + M(k) + ' green balls. What is the probability of taking a green ball?', M(rf(k, 'x + ' + k)), [M(rf(k, 'x')), M(rf('x', 'x + ' + k)), M(rf(k, 'x - ' + k))], 'The total is $x + ' + k + '$.'); }),
    G('equation', function () { var v = solveN(), k = v.k, P = fr(k * (k - 1), v.n * (v.n - 1)); return mc('A bag has $n$ counters and ' + M(k) + ' are red. Two are taken without putting back. P(both red) is ' + M(P) + '. Which equation is right?', M(rf(k, 'n') + ' \\times ' + rf(k - 1, 'n - 1') + ' = ' + P), [M(rf(k, 'n') + ' \\times ' + rf(k, 'n') + ' = ' + P), M(rf(k, 'n') + ' + ' + rf(k - 1, 'n - 1') + ' = ' + P), M('2 \\times ' + rf(k, 'n') + ' \\times ' + rf(k - 1, 'n - 1') + ' = ' + P)], 'Without replacement, the second chance is ' + M(rf(k - 1, 'n - 1')) + '.'); }),
    G('solve-total', function () { var v = solveN(), n = v.n, k = v.k, prod = n * (n - 1); return nm('A bag has $n$ counters and ' + M(k) + ' are red. Two are taken without putting back. P(both red) is ' + M(fr(k * (k - 1), prod)) + '. Find $n$.', n, 'The equation gives ' + M('n(n - 1) = ' + prod) + ', so ' + M('n^2 - n - ' + prod + ' = 0') + ' and ' + M('n = ' + n) + ' (not negative).'); }),
    G('solve-part', function () { var t = rint(8, 15), x = rint(3, t - 2); return nm('A bag has ' + M(t) + ' sweets and $x$ of them are mint. Two are taken without putting back. P(both mint) is ' + M(fr(x * (x - 1), t * (t - 1))) + '. Find $x$.', x, 'The equation gives ' + M('x(x - 1) = ' + x * (x - 1)) + ', so ' + M('x = ' + x) + '.'); }),
    G('quadratic', function () { var n = rint(8, 16), p = n * (n - 1); return mc('A question gives ' + M('\\frac{6}{n(n - 1)} = \\frac{6}{' + p + '}') + '. Which quadratic equation follows?', M('n^2 - n - ' + p + ' = 0'), [M('n^2 + n - ' + p + ' = 0'), M('n^2 - n + ' + p + ' = 0'), M('n^2 - ' + p + ' = 0')], 'Then ' + M('n(n - 1) = ' + p) + '. Expand and move everything to one side.'); }),
    G('reject', function () { var n = rint(7, 15); return mc('Solving for the number of balls $n$ gives ' + M('(n - ' + n + ')(n + ' + (n - 1) + ') = 0') + '. How many balls are there?', M(n), [M(-(n - 1)), M(n - 1), M(2 * n - 1)], 'A number of balls cannot be negative.'); }),
    G('then-answer', function () { var x = rint(4, 10), k = rint(2, 6), t = x + k; return nm('A bag has $x$ red balls and ' + M(k) + ' blue balls. P(red) is ' + M(fr(x, t)) + '. Find $x$.', x, M(rf('x', 'x + ' + k) + ' = ' + fr(x, t)) + ' gives ' + M('x = ' + x) + '.'); }),
    S('orders', mc('A bag has $x$ red and $y$ blue balls, $t$ in total. Two are taken without putting back. What is P(exactly one red)?', '$2 \\times \\frac{x}{t} \\times \\frac{y}{t - 1}$', ['$\\frac{x}{t} \\times \\frac{y}{t - 1}$', '$\\frac{x}{t} + \\frac{y}{t - 1}$', '$2 \\times \\frac{x}{t} \\times \\frac{x - 1}{t - 1}$'], 'Red then blue, and blue then red.')),
    S('reject', mc('You solve a quadratic to find a number of pens. The roots are $9$ and $-\\frac{5}{2}$. What is the number of pens?', '$9$', ['$-\\frac{5}{2}$', '$\\frac{5}{2}$', '$\\frac{13}{2}$'], 'A count must be a positive whole number.'))
  ] };

  /* ================= 6-3-T12 sets ================= */
  function venn() { var a = rint(3, 10), b = rint(3, 9), c = rint(2, 8), n = rint(2, 6); return { a: a, b: b, c: c, n: n, A: a + b, C: b + c, t: a + b + c + n }; }
  function vq(v) { return 'There are ' + M(v.t) + ' students. ' + M(v.A) + ' play football. ' + M(v.C) + ' play tennis. ' + M(v.n) + ' play neither. '; }
  B['6-3-T12'] = { title: 'Probability from sets or a two-way situation', items: [
    G('overlap', function () { var v = venn(); return nm(vq(v) + 'How many play both?', v.b, M(v.A + ' + ' + v.C + ' + ' + v.n + ' - ' + v.t + ' = ' + v.b)); }),
    G('region', function () { var v = venn(); return nm(vq(v) + 'How many play football only?', v.a, 'Both is ' + M(v.b) + ', so football only is ' + M(v.A + ' - ' + v.b + ' = ' + v.a)); }),
    G('region', function () { var v = venn(); return nm(vq(v) + 'How many play exactly one of the two sports?', v.a + v.c, 'Both is ' + M(v.b) + '. Exactly one is ' + M(v.a + ' + ' + v.c + ' = ' + (v.a + v.c))); }),
    G('one-person', function () { var v = venn(); return fq(vq(v) + 'One student is chosen at random. What is the probability that the student plays both?', [v.b, v.t], [[v.A, v.t], [v.b, v.t - v.n], [v.A + v.C, 2 * v.t]], 'Both is ' + M(v.b) + ' out of ' + M(v.t) + '.'); }),
    G('two-people', function () { var v = venn(), b = v.b, t = v.t; return fq(vq(v) + 'Two students are chosen at random. What is the probability that both of them play both sports?', [b * (b - 1), t * (t - 1)], [[b * b, t * t], [b * (b - 1), t * t], [b, t]], 'Overlap is ' + M(b) + ': ' + M(rf(b, t) + ' \\times ' + rf(b - 1, t - 1))); }),
    G('two-people', function () { var v = venn(), n = v.n, t = v.t; return fq(vq(v) + 'Two students are chosen at random. What is the probability that both play neither sport?', [n * (n - 1), t * (t - 1)], [[n * n, t * t], [n * (n - 1), t * t], [n, t]], M(rf(n, t) + ' \\times ' + rf(n - 1, t - 1))); }),
    G('two-way', function () { var a = rint(4, 12), b = rint(4, 12), c = rint(4, 12), d = rint(4, 12), t = a + b + c + d; return fq(table(['', 'Walk', 'Bus'], [['Boys', a, b], ['Girls', c, d]]) + 'One child is chosen at random. What is the probability that the child is a girl who walks?', [c, t], [[c, c + d], [c, a + c], [a + c, t]], M(c) + ' girls walk, out of ' + M(t) + ' children.'); }),
    G('two-way', function () { var a = rint(4, 12), b = rint(4, 12), c = rint(4, 12), d = rint(4, 12); return fq(table(['', 'Walk', 'Bus'], [['Boys', a, b], ['Girls', c, d]]) + 'A child is chosen at random from the girls. What is the probability that she takes the bus?', [d, c + d], [[d, a + b + c + d], [d, b + d], [c, c + d]], 'Only the girls: ' + M(d) + ' out of ' + M(c + d) + '.'); }),
    G('equation', function () { var v = venn(); return mc(vq(v) + 'Let $x$ be the number who play both. Which equation is right?', M('(' + v.A + ' - x) + x + (' + v.C + ' - x) + ' + v.n + ' = ' + v.t), [M(v.A + ' + ' + v.C + ' + x + ' + v.n + ' = ' + v.t), M(v.A + ' + ' + v.C + ' + ' + v.n + ' = x'), M('(' + v.A + ' - x) + (' + v.C + ' - x) + ' + v.n + ' = ' + v.t)], 'The four parts of the Venn diagram add to the total.'); }),
    S('region', mc('In a Venn diagram of two clubs, where do the people in neither club go?', 'Inside the box but outside both circles', ['In the overlap', 'Inside one circle only', 'They are not counted'], 'They are still part of the total.'))
  ] };
})();
