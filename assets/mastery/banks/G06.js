/* Group G06 mastery bank: inequalities and regions, sequences, functions, straight-line graphs. Original questions, not copied from past papers. */
(function () {
  'use strict';
  var B = window.MASTERY_BANKS = window.MASTERY_BANKS || {};
  var R = window.Mastery;
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function rint(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
  function nz(lo, hi) { var v = 0; while (v === 0) v = rint(lo, hi); return v; }
  function clean(x) { return Math.round(x * 1e6) / 1e6; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function fr(n, d) { var g = gcd(n, d); n /= g; d /= g; if (d < 0) { n = -n; d = -d; } if (d === 1) return String(n); return (n < 0 ? '-' : '') + '\\frac{' + Math.abs(n) + '}{' + d + '}'; }
  function sg(n) { n = clean(n); return n > 0 ? ' + ' + n : n < 0 ? ' - ' + (-n) : ''; }
  function br(n) { return n < 0 ? '(' + n + ')' : String(n); }
  function tm(a, v) { return a === 1 ? v : a === -1 ? '-' + v : a + v; }
  function lin(a, b, v) { v = v || 'x'; if (a === 0) return String(b); return tm(a, v) + sg(b); }
  function quad(a, b, c, v) { v = v || 'x'; return tm(a, v + '^2') + (b ? (b > 0 ? ' + ' : ' - ') + tm(Math.abs(b), v) : '') + sg(c); }
  function M(s) { return '$' + s + '$'; }
  function pt(x, y) { return M('(' + clean(x) + ', ' + clean(y) + ')'); }
  function mc(q, right, wrongs, why, extra) {
    var opts = [right];
    wrongs.forEach(function (w) { if (opts.length < 4 && opts.indexOf(w) < 0) opts.push(w); });
    var o = { kind: 'mcq', q: q, options: opts, answer: 0, why: why }, k;
    for (k in extra) o[k] = extra[k];
    return o;
  }
  function nm(q, ans, why, extra) {
    ans = clean(ans);
    var o = { kind: 'num', q: q, answer: ans, tol: 1e-9, unit: '', display: M(String(ans)), why: why }, k;
    for (k in extra) o[k] = extra[k];
    return o;
  }
  function S(skill, o) { o.skill = skill; return o; }
  function G(skill, fn) { return { skill: skill, gen: fn }; }

  /* ---------- grid drawings ---------- */
  function grid(x0, x1, y0, y1, draw) {
    var u = 26, p = 18, w = (x1 - x0) * u + 2 * p, h = (y1 - y0) * u + 2 * p, i, s;
    function X(x) { return clean(p + (x - x0) * u); }
    function Y(y) { return clean(p + (y1 - y) * u); }
    s = '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" style="max-width:100%;height:auto;background:#fff" role="img" aria-label="Coordinate grid">';
    function ln(a, b, c, d, col, wd, dash) { return '<line x1="' + X(a) + '" y1="' + Y(b) + '" x2="' + X(c) + '" y2="' + Y(d) + '" stroke="' + col + '" stroke-width="' + wd + '"' + (dash ? ' stroke-dasharray="6 5"' : '') + '/>'; }
    function tx(x, y, t, dx, dy, size, col) { return '<text x="' + (X(x) + (dx || 0)) + '" y="' + (Y(y) + (dy || 0)) + '" font-size="' + (size || 11) + '" text-anchor="middle" fill="' + (col || '#3B465A') + '">' + t + '</text>'; }
    var api = {
      X: X, Y: Y, line: ln, text: tx,
      poly: function (pts) { return '<polygon points="' + pts.map(function (q) { return X(q[0]) + ',' + Y(q[1]); }).join(' ') + '" fill="#E4464F" fill-opacity="0.25"/>'; },
      path: function (pts) { return '<polyline points="' + pts.map(function (q) { return X(q[0]) + ',' + Y(q[1]); }).join(' ') + '" fill="none" stroke="#E4464F" stroke-width="2.5"/>'; }
    };
    for (i = x0; i <= x1; i++) s += ln(i, y0, i, y1, '#d8dbe2', 1);
    for (i = y0; i <= y1; i++) s += ln(x0, i, x1, i, '#d8dbe2', 1);
    s += ln(x0, 0, x1, 0, '#3B465A', 1.5) + ln(0, y0, 0, y1, '#3B465A', 1.5);
    for (i = x0; i <= x1; i++) if (i) s += tx(i, 0, i, 0, 13);
    for (i = y0; i <= y1; i++) if (i) s += tx(0, i, i, -9, 4);
    s += tx(0, 0, '0', -7, 13) + tx(x1, 0, 'x', 10, 4, 13) + tx(0, y1, 'y', 0, -5, 13);
    return s + draw(api) + '</svg>';
  }
  var NAVY = '#3B465A';

  /* ================= 2-8-T6 ================= */
  function regionNums() { var a = rint(-1, 2), b = rint(-1, 2), c = a + b + rint(4, 6); return { a: a, b: b, c: c }; }
  function three(a, b, c, s1, s2, s3) { return M('x ' + s1 + ' ' + a) + ', ' + M('y ' + s2 + ' ' + b) + ' and ' + M('x + y ' + s3 + ' ' + c); }
  var GE = '\\geqslant', LE = '\\leqslant';
  B['2-8-T6'] = { title: 'Shade the region defined by given inequalities', items: [
    G('test-point', function () {
      var r = regionNums(), px = r.a + 1, py = r.b + 1;
      return mc('A region $R$ follows three rules: ' + three(r.a, r.b, r.c, GE, GE, LE) + '. Which point is in $R$?', pt(px, py),
        [pt(r.a - 1, r.b + 1), pt(r.a + 1, r.b - 1), pt(r.c - r.b + 1, r.b + 1)],
        'Test each rule. ' + M(px + ' ' + GE + ' ' + r.a) + ', ' + M(py + ' ' + GE + ' ' + r.b) + ' and ' + M((px + py) + ' ' + LE + ' ' + r.c) + ' are all true.');
    }),
    G('test-point', function () {
      var m = rint(1, 3), c = nz(-4, 4), x = rint(1, 3), y = m * x + c + pick([-3, -2, 2, 3]), ok = y <= m * x + c;
      return mc('Is the point ' + pt(x, y) + ' allowed by ' + M('y \\leqslant ' + lin(m, c)) + '?',
        (ok ? 'Yes, because ' + M(y + ' \\leqslant ' + (m * x + c)) + ' is true' : 'No, because ' + M(y + ' \\leqslant ' + (m * x + c)) + ' is false'),
        [(ok ? 'No, because ' + M(y + ' \\leqslant ' + (m * x + c)) + ' is false' : 'Yes, because ' + M(y + ' \\leqslant ' + (m * x + c)) + ' is true'), 'Yes, because every point is allowed', 'No, because the point is not on the line'],
        'Put ' + M('x = ' + x) + ' into ' + M(lin(m, c)) + ' to get ' + M(String(m * x + c)) + '. Then compare with ' + M('y = ' + y) + '.');
    }),
    G('boundary', function () {
      var k = nz(-5, 5), v = pick(['x', 'y']), s = pick(['\\leqslant', '\\geqslant']);
      return mc('You want to shade ' + M(v + ' ' + s + ' ' + k) + '. Which boundary line do you draw first?',
        'The ' + (v === 'x' ? 'vertical' : 'horizontal') + ' line ' + M(v + ' = ' + k),
        ['The ' + (v === 'x' ? 'horizontal' : 'vertical') + ' line ' + M(v + ' = ' + k), 'The line ' + M('y = ' + tm(k, 'x')), 'The line ' + M('x + y = ' + k)],
        'Change the sign to $=$. The line ' + M(v + ' = ' + k) + ' is ' + (v === 'x' ? 'vertical (up and down).' : 'horizontal (flat).'));
    }),
    G('side', function () {
      var k = rint(-4, 4), v = pick(['x', 'y']), less = pick([true, false]);
      var right = v === 'x' ? (less ? 'Left of the line' : 'Right of the line') : (less ? 'Below the line' : 'Above the line');
      return mc('Which side of the line ' + M(v + ' = ' + k) + ' is allowed by ' + M(v + (less ? ' \\leqslant ' : ' \\geqslant ') + k) + '?', right,
        ['Left of the line', 'Right of the line', 'Below the line', 'Above the line'],
        M(v) + ' must be ' + (less ? 'smaller than' : 'bigger than') + ' or equal to ' + M(String(k)) + ', so take the side: ' + right.toLowerCase() + '.');
    }),
    G('side', function () {
      var m = rint(1, 3), c = nz(1, 5) * pick([-1, 1]), s = pick(['\\leqslant', '\\geqslant']), ok = s === '\\leqslant' ? 0 <= c : 0 >= c;
      return mc('For ' + M('y ' + s + ' ' + lin(m, c)) + ', you test the point $(0, 0)$. What should you do?',
        ok ? 'Keep the side that has $(0, 0)$' : 'Keep the side that does not have $(0, 0)$',
        [ok ? 'Keep the side that does not have $(0, 0)$' : 'Keep the side that has $(0, 0)$', 'Keep both sides', 'Keep only the line'],
        'At $(0, 0)$ the rule says ' + M('0 ' + s + ' ' + c) + '. This is ' + (ok ? 'true' : 'false') + '.');
    }),
    G('region', function () {
      var a = rint(1, 2), b = rint(1, 2), c = a + b + rint(3, 4), which = rint(0, 3);
      var rules = [[GE, GE, LE], [LE, GE, LE], [GE, LE, LE], [GE, GE, GE]][which];
      var pts = [[a + 0.8, b + 0.8], [a - 0.5, b + 1.5], [a + 1.5, b - 0.5], [c - b, b + 2]];
      var svg = grid(0, 9, 0, 9, function (g) {
        var s = g.line(a, 0, a, 9, NAVY, 2) + g.line(0, b, 9, b, NAVY, 2) + g.line(0, c, c, 0, NAVY, 2);
        pts.forEach(function (q, i) { s += g.text(q[0], q[1], 'ABCD'.charAt(i), 0, 5, 15, '#E4464F'); });
        return s;
      });
      var o = mc('The lines ' + M('x = ' + a) + ', ' + M('y = ' + b) + ' and ' + M('x + y = ' + c) + ' are drawn. Which letter is in the region ' + three(a, b, c, rules[0], rules[1], rules[2]) + '?',
        'ABCD'.charAt(which), ['A', 'B', 'C', 'D'], 'Test each letter in all three rules. Only ' + 'ABCD'.charAt(which) + ' passes all three.', { svg: svg });
      return o;
    }),
    G('count-points', function () {
      var a = rint(0, 2), b = rint(0, 2), k = rint(2, 4), c = a + b + k, n = (k + 1) * (k + 2) / 2;
      return nm('How many points with whole number coordinates satisfy ' + three(a, b, c, GE, GE, LE) + '? Points on the lines count.', n,
        'Go one ' + M('x') + ' value at a time, from ' + M(String(a)) + ' to ' + M(String(a + k)) + '. The counts are ' + M(k + 1 + '') + ' down to $1$, total ' + M(String(n)) + '.');
    }),
    G('count-points', function () {
      var m = rint(1, 3), c = rint(0, 4), x = rint(1, 4);
      return nm('A region has ' + M('y \\leqslant ' + lin(m, c)) + '. When ' + M('x = ' + x) + ', what is the biggest whole number $y$ can be?', m * x + c,
        'Put ' + M('x = ' + x) + ' in: ' + M('y \\leqslant ' + (m * x + c)) + '.');
    }),
    G('boundary', function () {
      var a = rint(1, 5), c = a + rint(2, 6);
      return mc('Two boundary lines of a region are ' + M('x = ' + a) + ' and ' + M('x + y = ' + c) + '. Where do they cross?', pt(a, c - a),
        [pt(c - a, a), pt(a, c), pt(a, c + a), pt(c, a), pt(a, a)], 'Put ' + M('x = ' + a) + ' into ' + M('x + y = ' + c) + ', so ' + M('y = ' + (c - a)) + '.');
    }),
    G('boundary', function () {
      var k = rint(3, 9);
      return mc('To draw the boundary ' + M('x + y = ' + k) + ', which two points can you join?', pt(k, 0) + ' and ' + pt(0, k),
        [pt(k, k) + ' and ' + pt(0, 0), pt(-k, 0) + ' and ' + pt(0, k), pt(1, k) + ' and ' + pt(k, 1)],
        'When ' + M('y = 0') + ', ' + M('x = ' + k) + '. When ' + M('x = 0') + ', ' + M('y = ' + k) + '.');
    }),
    S('region', mc('A question has three inequalities. Which part do you label $R$?', 'The part that follows all three rules', ['The part that follows any one rule', 'The biggest part on the grid', 'The part that follows no rule'], 'The region must pass every rule at the same time.'))
  ] };

  /* ================= 2-8-T7 ================= */
  function signs(v, rhs, right) { return ['\\geqslant', '\\leqslant', '>', '<'].filter(function (s) { return s !== right; }).map(function (s) { return M(v + ' ' + (s === '>' ? '\\gt' : s === '<' ? '\\lt' : s) + ' ' + rhs); }); }
  function setOf(l) { return l.map(M).join(', '); }
  B['2-8-T7'] = { title: 'Write the inequalities for a shaded region', items: [
    G('one-line', function () {
      var v = pick(['x', 'y']), k = nz(-2, 2), more = pick([true, false]), s = more ? '\\geqslant' : '\\leqslant';
      var svg = grid(-4, 4, -4, 4, function (g) {
        var e = more ? 4 : -4;
        return v === 'x' ? g.poly([[k, -4], [e, -4], [e, 4], [k, 4]]) + g.line(k, -4, k, 4, NAVY, 2.5) : g.poly([[-4, k], [-4, e], [4, e], [4, k]]) + g.line(-4, k, 4, k, NAVY, 2.5);
      });
      return mc('The line is solid. Which inequality gives the shaded part?', M(v + ' ' + s + ' ' + k),
        [M(v + ' ' + (more ? '\\leqslant' : '\\geqslant') + ' ' + k), M((v === 'x' ? 'y' : 'x') + ' ' + s + ' ' + k), M((v === 'x' ? 'y' : 'x') + ' ' + (more ? '\\leqslant' : '\\geqslant') + ' ' + k)],
        'The line is ' + M(v + ' = ' + k) + '. In the shaded part ' + M(v) + ' is ' + (more ? 'bigger' : 'smaller') + ' than ' + M(String(k)) + '.', { svg: svg });
    }),
    G('test-point', function () {
      var m = nz(-3, 3), c = nz(-4, 4), x = rint(-2, 2), up = pick([true, false]), y = m * x + c + (up ? 1 : -1) * rint(2, 4);
      var right = up ? '\\geqslant' : '\\leqslant';
      return mc('The solid line ' + M('y = ' + lin(m, c)) + ' is a boundary. The point ' + pt(x, y) + ' is in the shaded region. Which inequality is right?',
        M('y ' + right + ' ' + lin(m, c)), signs('y', lin(m, c), right),
        'At ' + M('x = ' + x) + ' the line gives ' + M(String(m * x + c)) + '. The point has ' + M('y = ' + y) + ', which is ' + (up ? 'bigger.' : 'smaller.'));
    }),
    G('test-point', function () {
      var k = rint(3, 7), up = pick([true, false]), x = up ? k : 1, y = up ? rint(1, 3) : 1, right = up ? '\\geqslant' : '\\leqslant';
      return mc('The solid line ' + M('x + y = ' + k) + ' is a boundary. The point ' + pt(x, y) + ' is in the shaded region. Which inequality is right?',
        M('x + y ' + right + ' ' + k), signs('x + y', k, right),
        M(x + ' + ' + y + ' = ' + (x + y)) + ', which is ' + (up ? 'bigger' : 'smaller') + ' than ' + M(String(k)) + '.');
    }),
    G('line-style', function () {
      var m = rint(1, 3), c = nz(-4, 4), up = pick([true, false]), right = up ? '>' : '<';
      return mc('The line ' + M('y = ' + lin(m, c)) + ' is dashed. The shaded region is ' + (up ? 'above' : 'below') + ' the line. Which inequality is right?',
        M('y ' + (up ? '\\gt' : '\\lt') + ' ' + lin(m, c)), signs('y', lin(m, c), right),
        'A dashed line uses ' + M(up ? '\\gt' : '\\lt') + ' with no equals. ' + (up ? 'Above means $y$ is bigger.' : 'Below means $y$ is smaller.'));
    }),
    G('full-region', function () {
      var a = rint(-3, -1), b = rint(-3, -1), c = rint(1, 2);
      var svg = grid(-4, 6, -4, 6, function (g) {
        return g.poly([[a, b], [a, c - a], [c - b, b]]) + g.line(a, -4, a, 6, NAVY, 2) + g.line(-4, b, 6, b, NAVY, 2) + g.line(Math.max(-4, c - 6), Math.min(6, c + 4), Math.min(6, c + 4), Math.max(-4, c - 6), NAVY, 2);
      });
      var x = 'x', y = 'y';
      return mc('All lines are solid. Which three inequalities give the shaded triangle?', setOf([x + ' \\geqslant ' + a, y + ' \\geqslant ' + b, 'x + y \\leqslant ' + c]),
        [setOf([x + ' \\leqslant ' + a, y + ' \\geqslant ' + b, 'x + y \\leqslant ' + c]), setOf([x + ' \\geqslant ' + a, y + ' \\geqslant ' + b, 'x + y \\geqslant ' + c]), setOf([x + ' \\geqslant ' + b + '', y + ' \\leqslant ' + a, 'x + y \\leqslant ' + c])],
        'Test a point inside, such as $(0, 0)$: it passes all three of these rules.', { svg: svg });
    }),
    G('full-region', function () {
      var a = rint(3, 5), b = rint(0, 1);
      var svg = grid(-1, 6, -1, 6, function (g) {
        return g.poly([[b, b], [a, b], [a, a]]) + g.line(a, -1, a, 6, NAVY, 2) + g.line(-1, b, 6, b, NAVY, 2) + g.line(-1, -1, 6, 6, NAVY, 2);
      });
      return mc('All lines are solid. The sloping line is $y = x$. Which three inequalities give the shaded triangle?', setOf(['x \\leqslant ' + a, 'y \\geqslant ' + b, 'y \\leqslant x']),
        [setOf(['x \\leqslant ' + a, 'y \\geqslant ' + b, 'y \\geqslant x']), setOf(['x \\geqslant ' + a, 'y \\geqslant ' + b, 'y \\leqslant x']), setOf(['x \\leqslant ' + a, 'y \\leqslant ' + b, 'y \\leqslant x'])],
        'Test $(' + (a - 1) + ', ' + (b + 1) + ')$ inside: it is left of ' + M('x = ' + a) + ', above ' + M('y = ' + b) + ' and below $y = x$.', { svg: svg });
    }),
    G('boundary-equation', function () {
      var p = rint(2, 6), m = rint(1, 3), q = m * p;
      return mc('A boundary line goes through ' + pt(p, 0) + ' and ' + pt(0, q) + '. What is its equation?', M('y = ' + lin(-m, q)),
        [M('y = ' + lin(m, q)), M('y = ' + lin(-m, p)), M('y = ' + lin(q, -m)), M('y = ' + lin(m, -q))],
        'It crosses the $y$-axis at ' + M(String(q)) + '. It falls ' + M(String(q)) + ' in ' + M(String(p)) + ', so the gradient is ' + M(String(-m)) + '.');
    }),
    G('boundary-equation', function () {
      var k = rint(2, 5);
      var svg = grid(-1, 6, -1, 6, function (g) { return g.poly([[0, 0], [k, 0], [0, k]]) + g.line(-1, k + 1, k + 1, -1, NAVY, 2.5); });
      return nm('The sloping line is a boundary of the shaded triangle. The rule for it is $x + y \\leqslant k$. Find $k$.', k,
        'The line crosses the axes at ' + pt(k, 0) + ' and ' + pt(0, k) + ', so it is ' + M('x + y = ' + k) + '.', { svg: svg });
    }),
    G('one-line', function () {
      var a = rint(-3, 0), b = a + rint(2, 4);
      var svg = grid(-4, 5, -3, 3, function (g) { return g.poly([[a, -3], [b, -3], [b, 3], [a, 3]]) + g.line(a, -3, a, 3, NAVY, 2.5) + g.line(b, -3, b, 3, NAVY, 2.5); });
      return mc('Both lines are solid. Which describes the shaded strip?', M(a + ' \\leqslant x \\leqslant ' + b),
        [M(a + ' \\leqslant y \\leqslant ' + b), M('x \\leqslant ' + a), M('x \\geqslant ' + b)],
        'In the strip, $x$ is between ' + M(String(a)) + ' and ' + M(String(b)) + '.', { svg: svg });
    }),
    S('line-style', mc('A boundary line of a region is solid. Which signs can you use?', '$\\leqslant$ or $\\geqslant$', ['$\\lt$ or $\\gt$', '$=$ only', '$\\neq$ only'], 'A solid line means points on the line are allowed.')),
    S('test-point', mc('You want to know which way the inequality goes. What is the safest way?', 'Put a point inside the shading into the equation of the line', ['Copy the sign from another line', 'Use $\\leqslant$ if the shading looks low', 'Use $\\geqslant$ for every line'], 'A test point gives numbers you can compare.'))
  ] };

  /* ================= 2-8-T8 ================= */
  function roots() { var p, q; do { p = rint(-7, 5); q = p + rint(2, 7); } while (p === 0 || q === 0 || p + q === 0); return [p, q]; }
  function between(a, b, s) { return M(a + ' ' + s + ' x ' + s + ' ' + b); }
  function outside(a, b, l, g) { return M('x ' + l + ' ' + a) + ' or ' + M('x ' + g + ' ' + b); }
  function ivQ(strict, out) {
    var r = roots(), p = r[0], q = r[1], lt = strict ? '\\lt' : '\\leqslant', gt = strict ? '\\gt' : '\\geqslant';
    var sign = out ? gt : lt, right = out ? outside(p, q, lt, gt) : between(p, q, lt);
    var wrong = out ? [between(p, q, lt), outside(-q, -p, lt, gt), M('x ' + gt + ' ' + q)] : [outside(p, q, lt, gt), between(-q, -p, lt), M('x ' + lt + ' ' + q)];
    return mc('Solve ' + M(quad(1, -(p + q), p * q) + ' ' + sign + ' 0'), right, wrong,
      'The critical values are ' + M(String(p)) + ' and ' + M(String(q)) + '. The U curve is ' + (out ? 'above zero outside them.' : 'below zero between them.'));
  }
  B['2-8-T8'] = { title: 'Solve a quadratic inequality', items: [
    G('between', function () { return ivQ(true, false); }),
    G('between', function () { return ivQ(false, false); }),
    G('outside', function () { return ivQ(pick([true, false]), true); }),
    G('square', function () {
      var k = rint(2, 12), out = pick([true, false]);
      return mc('Solve ' + M('x^2 ' + (out ? '\\gt ' : '\\lt ') + k * k), out ? outside(-k, k, '\\lt', '\\gt') : between(-k, k, '\\lt'),
        [M('x \\gt ' + k), M('x \\lt ' + k), out ? between(-k, k, '\\lt') : outside(-k, k, '\\lt', '\\gt')],
        'The critical values are ' + M('-' + k) + ' and ' + M(String(k)) + '. Take the ' + (out ? 'outside.' : 'middle.'));
    }),
    G('rearrange', function () {
      var p = -rint(1, 6), q = rint(1, 7); if (p + q === 0) q++;
      var b = -(p + q), c = -p * q;
      return mc('Solve ' + M(quad(1, b, 0) + ' \\leqslant ' + c), between(p, q, '\\leqslant'),
        [outside(p, q, '\\leqslant', '\\geqslant'), between(-q, -p, '\\leqslant'), M('x \\leqslant ' + q)],
        'Make one side zero: ' + M(quad(1, b, -c) + ' \\leqslant 0') + '. The critical values are ' + M(String(p)) + ' and ' + M(String(q)) + '.');
    }),
    G('two-x-squared', function () {
      var m = pick([2, 3, 5]), n = 0; while (n === 0 || gcd(m, n) !== 1) n = rint(1, 7);
      var q = rint(Math.floor(n / m) + 1, 8), lo = fr(n, m);
      return mc('Solve ' + M(quad(m, -(m * q + n), n * q) + ' \\lt 0'), between(lo, q, '\\lt'),
        [outside(lo, q, '\\lt', '\\gt'), between(fr(-n, m), q, '\\lt'), between(n, q + m, '\\lt')],
        'Factorise: ' + M('(' + lin(m, -n) + ')(x - ' + q + ') \\lt 0') + '. The critical values are ' + M(lo) + ' and ' + M(String(q)) + '.');
    }),
    G('integers', function () {
      var r = roots(), p = r[0], q = r[1], strict = pick([true, false]), n = strict ? q - p - 1 : q - p + 1;
      return nm('How many integers $x$ satisfy ' + M(quad(1, -(p + q), p * q) + (strict ? ' \\lt 0' : ' \\leqslant 0')) + '?', n,
        'The answer is ' + between(p, q, strict ? '\\lt' : '\\leqslant') + '. Count the whole numbers in it: ' + M(String(n)) + '.');
    }),
    G('integers', function () {
      var r = roots(), p = r[0], q = r[1];
      return nm('Find the biggest integer $x$ with ' + M(quad(1, -(p + q), p * q) + ' \\lt 0'), q - 1,
        'The answer is ' + between(p, q, '\\lt') + ', so the biggest integer is ' + M(String(q - 1)) + '.');
    }),
    G('critical', function () {
      var r = roots(), p = r[0], q = r[1], big = pick([true, false]);
      return nm('To solve ' + M(quad(1, -(p + q), p * q) + ' \\gt 0') + ', first find the critical values. What is the ' + (big ? 'bigger' : 'smaller') + ' one?', big ? q : p,
        'Factorise: ' + M('(x' + sg(-p) + ')(x' + sg(-q) + ') = 0') + ', so ' + M('x = ' + p) + ' or ' + M('x = ' + q) + '.');
    }),
    G('zero-root', function () {
      var k = rint(2, 12), out = pick([true, false]);
      return mc('Solve ' + M('x^2 ' + (out ? '\\geqslant ' : '\\leqslant ') + k + 'x'), out ? outside(0, k, '\\leqslant', '\\geqslant') : between(0, k, '\\leqslant'),
        [M('x ' + (out ? '\\geqslant ' : '\\leqslant ') + k), out ? between(0, k, '\\leqslant') : outside(0, k, '\\leqslant', '\\geqslant'), between(-k, k, '\\leqslant')],
        'Write ' + M('x(x - ' + k + ') ' + (out ? '\\geqslant' : '\\leqslant') + ' 0') + '. Do not divide by $x$. The critical values are $0$ and ' + M(String(k)) + '.');
    }),
    S('outside', mc('A quadratic with $+x^2$ has critical values $2$ and $6$. Where is it greater than $0$?', '$x \\lt 2$ or $x \\gt 6$', ['$2 \\lt x \\lt 6$', '$x \\gt 2$', '$x \\lt 6$'], 'The U curve is above the axis outside the two values.'))
  ] };

  /* ================= 3-1-T1 ================= */
  function seq(a, d, n) { var o = [], i; for (i = 0; i < n; i++) o.push(clean(a + i * d)); return o; }
  function lst(l) { return M(l.join(',\\ ')); }
  function AS(l) { return 'An arithmetic sequence starts ' + lst(l) + '. '; }
  B['3-1-T1'] = { title: 'Continue a sequence and find the next term', items: [
    G('next-term', function () { var a = rint(1, 30), d = rint(2, 12); return nm(AS(seq(a, d, 4)) + 'Find the next term.', a + 4 * d, 'The step is ' + M(String(d)) + '. ' + M((a + 3 * d) + ' + ' + d + ' = ' + (a + 4 * d))); }),
    G('falling', function () { var d = -rint(3, 11), a = rint(10, 80); return nm(AS(seq(a, d, 4)) + 'Find the next term.', a + 4 * d, 'The step is ' + M(String(d)) + '. ' + M((a + 3 * d) + ' - ' + (-d) + ' = ' + (a + 4 * d))); }),
    G('falling', function () { var d = -rint(2, 9), a = rint(5, 40); return nm(AS(seq(a, d, 4)) + 'What is the step? Give its sign.', d, 'Second term minus first term: ' + M((a + d) + ' - ' + br(a) + ' = ' + d)); }),
    G('next-term', function () { var d = pick([0.5, 1.5, 0.3, 2.5, 0.25]), a = rint(1, 9); return nm(AS(seq(a, d, 4)) + 'Find the next term.', a + 4 * d, 'The step is ' + M(String(d)) + '. Add it to ' + M(String(clean(a + 3 * d))) + '.'); }),
    G('further-term', function () { var a = rint(-9, 20), d = nz(-8, 9), k = rint(6, 8); return nm(AS(seq(a, d, 4)) + 'Find term number $' + k + '$.', a + (k - 1) * d, 'Keep adding ' + M(String(d)) + '. From term 4 to term ' + k + ' is ' + (k - 4) + ' more steps.'); }),
    G('missing', function () { var a = rint(2, 30), d = nz(-7, 9), s = seq(a, d, 5), h = rint(1, 3), shown = s.map(String); shown[h] = '\\square'; return nm('This is an arithmetic sequence: ' + M(shown.join(',\\ ')) + '. Find the missing term.', s[h], 'The step is ' + M(String(d)) + ', so the missing term is ' + M(String(s[h])) + '.'); }),
    G('missing', function () { var a = rint(2, 30), d = nz(-7, 9); return nm('Terms number $2$, $3$ and $4$ of an arithmetic sequence are ' + lst(seq(a + d, d, 3)) + '. Find term number $1$.', a, 'Go back one step: ' + M((a + d) + ' - ' + br(d) + ' = ' + a)); }),
    G('negative', function () { var d = -rint(3, 9), a = rint(4, 2 * -d); return nm(AS(seq(a, d, 3)) + 'Find term number $5$.', a + 4 * d, 'The step is ' + M(String(d)) + '. Take it four times from ' + M(String(a)) + '.'); }),
    G('spot', function () { var a = rint(2, 12), d = rint(2, 8); return mc('Which list is an arithmetic sequence?', lst(seq(a, d, 4)), [lst([a, 2 * a, 4 * a, 8 * a]), lst([a, a + d, a + 3 * d, a + 6 * d]), lst([a, a + d, a + 2 * d, a + 4 * d])], 'Only this list has the same step ' + M(String(d)) + ' every time.'); }),
    G('spot', function () { var a = rint(1, 9), d = rint(3, 8), k = rint(8, 15), yes = a + k * d; return mc(AS(seq(a, d, 4)) + 'Which number is in the sequence?', M(String(yes)), [M(String(yes + 1)), M(String(yes - 1)), M(String(yes + d + 1))], M(yes + ' - ' + a + ' = ' + k * d) + ', which is a whole number of steps of ' + M(String(d)) + '.'); })
  ] };

  /* ================= 3-1-T2 ================= */
  function nthQ(a, d) {
    var c = a - d;
    return mc(AS(seq(a, d, 4)) + 'Find the $n$th term.', M(lin(d, c, 'n')), [M(lin(d, a, 'n')), M(lin(1, d, 'n')), M(lin(c === 0 ? d + 1 : c, d, 'n')), M(lin(-d, c, 'n'))],
      'The step is ' + M(String(d)) + ', so start with ' + M(tm(d, 'n')) + '. First term minus step is ' + M(String(c)) + '.');
  }
  B['3-1-T2'] = { title: 'nth term of an arithmetic sequence', items: [
    G('nth-term', function () { var d = rint(2, 9), a = 0; while (a === 0 || a === d) a = rint(-6, 15); return nthQ(a, d); }),
    G('nth-term', function () { var d = -rint(2, 9), a = rint(5, 40); return nthQ(a, d); }),
    G('correction', function () { var d = nz(-9, 9), c = nz(-12, 12); return nm(AS(seq(d + c, d, 4)) + 'The $n$th term is ' + M(tm(d, 'n') + ' + k') + '. Find $k$.', c, M('k = ') + 'first term minus step ' + M('= ' + (d + c) + ' - ' + br(d) + ' = ' + c)); }),
    G('use-rule', function () { var d = nz(-8, 9), c = nz(-12, 12), k = rint(12, 60); return nm('The $n$th term of a sequence is ' + M(lin(d, c, 'n')) + '. Find term number $' + k + '$.', d * k + c, 'Put ' + M('n = ' + k) + ': ' + M(d + ' \\times ' + k + sg(c) + ' = ' + (d * k + c))); }),
    G('use-rule', function () { var d = nz(-8, 9), c = nz(-12, 12), k = rint(12, 60), v = d * k + c; return nm('The $n$th term of a sequence is ' + M(lin(d, c, 'n')) + '. Which term number is equal to $' + v + '$?', k, 'Solve ' + M(lin(d, c, 'n') + ' = ' + v) + ', so ' + M('n = ' + k) + '.'); }),
    G('use-rule', function () { var d = rint(2, 9), c = nz(-8, 8), s = seq(d + c, d, 3); return mc('The $n$th term is ' + M(lin(d, c, 'n')) + '. What are the first three terms?', lst(s), [lst(seq(c, d, 3)), lst(seq(d + c, c, 3)), lst(seq(2 * d + c, d, 3)), lst(seq(d + c, d + 1, 3))], 'Put ' + M('n = 1, 2, 3') + ' into the rule.'); }),
    G('next-n', function () { var d = nz(-8, 9), c = nz(-9, 9); if (d === 1) d = 2; return mc('The $n$th term is ' + M(lin(d, c, 'n')) + '. Write the $(n + 1)$th term.', M(lin(d, c + d, 'n')), [M(lin(d, c + 1, 'n')), M(lin(d + 1, c, 'n')), M(lin(d, c - d, 'n')), M(lin(d, c, 'n'))], 'Use brackets: ' + M(d + '(n + 1)' + sg(c) + ' = ' + lin(d, c + d, 'n'))); }),
    G('nth-term', function () { var d = pick([0.5, 1.5, 2.5]), c = rint(1, 6); return mc(AS(seq(d + c, d, 4)) + 'Find the $n$th term.', M(d + 'n + ' + c), [M(d + 'n + ' + clean(d + c)), M('n + ' + d), M(c + 'n + ' + d)], 'The step is ' + M(String(d)) + ' and the first term minus the step is ' + M(String(c)) + '.'); }),
    S('form', mc('A sequence is $6,\\ 10,\\ 14,\\ 18$. Which is the correct way to write the $n$th term?', '$4n + 2$', ['$n = 4n + 2$', '$n + 4$', '$6n + 4$'], 'The $n$th term is an expression. It has no $=$ sign.')),
    G('use-rule', function () { var d = rint(3, 9), c = rint(1, 9), t = rint(100, 400), n = Math.floor((t - c) / d) + 1; return nm('The $n$th term is ' + M(lin(d, c, 'n')) + '. What is the first term bigger than $' + t + '$?', d * n + c, 'Solve ' + M(lin(d, c, 'n') + ' \\gt ' + t) + '. The first whole $n$ is ' + M(String(n)) + ', and the term is ' + M(String(d * n + c)) + '.'); })
  ] };

  /* ================= 3-1-T3 ================= */
  function patternSvg(d, c) {
    var s = '', x = 6, n, i, j, sz = 14, H = Math.max(d, c) * sz + 6;
    function sq(px, py, col) { return '<rect x="' + px + '" y="' + py + '" width="12" height="12" fill="' + col + '"/>'; }
    for (n = 1; n <= 3; n++) {
      var x0 = x;
      for (i = 0; i < c; i++) s += sq(x, H - (i + 1) * sz, '#3B465A');
      x += sz;
      for (j = 0; j < n; j++) { for (i = 0; i < d; i++) s += sq(x, H - (i + 1) * sz, '#E4464F'); x += sz; }
      s += '<text x="' + (x0 + x) / 2 + '" y="' + (H + 16) + '" font-size="11" text-anchor="middle" fill="#3B465A">Pattern ' + n + '</text>';
      x += 34;
    }
    return '<svg viewBox="0 0 ' + x + ' ' + (H + 22) + '" width="' + x + '" height="' + (H + 22) + '" style="max-width:100%;height:auto;background:#fff" role="img" aria-label="Three patterns of small squares">' + s + '</svg>';
  }
  function pat() { var d = rint(2, 4), c = rint(1, 4); while (c === d) c = rint(1, 4); return { d: d, c: c }; }
  var LOOK = 'Look at the patterns of small squares. The patterns go on in the same way. ';
  B['3-1-T3'] = { title: 'Sequences from a pattern of diagrams', items: [
    G('count-next', function () { var p = pat(), k = rint(5, 12); return nm(LOOK + 'How many squares are in Pattern number $' + k + '$?', p.d * k + p.c, 'Each pattern adds ' + M(String(p.d)) + ' squares: ' + M(p.d + ' \\times ' + k + ' + ' + p.c + ' = ' + (p.d * k + p.c)), { svg: patternSvg(p.d, p.c) }); }),
    G('rule', function () { var p = pat(); return mc(LOOK + 'How many squares are in Pattern number $n$?', M(lin(p.d, p.c, 'n')), [M(lin(p.d, p.d + p.c, 'n')), M(lin(1, p.d, 'n')), M(lin(p.c, p.d, 'n')), M(lin(p.d + 1, p.c, 'n'))], 'The step is ' + M(String(p.d)) + '. The first count minus the step is ' + M(String(p.c)) + '.', { svg: patternSvg(p.d, p.c) }); }),
    G('find-n', function () { var p = pat(), k = rint(15, 60), N = p.d * k + p.c; return nm(LOOK + 'One pattern has $' + N + '$ squares. What is its pattern number?', k, 'Solve ' + M(lin(p.d, p.c, 'n') + ' = ' + N) + ', so ' + M('n = ' + k) + '.', { svg: patternSvg(p.d, p.c) }); }),
    G('find-n', function () { var k = rint(10, 50), N = 3 * k + 1; return nm('Squares in a row are made with sticks. Pattern $1$ uses $4$ sticks, Pattern $2$ uses $7$ and Pattern $3$ uses $10$. Which pattern uses $' + N + '$ sticks?', k, 'The rule is $3n + 1$. So ' + M('3n + 1 = ' + N) + ' and ' + M('n = ' + k) + '.'); }),
    G('count-next', function () { var k = rint(10, 50); return nm('Triangles in a row are made with sticks. Patterns $1$, $2$ and $3$ use $3$, $5$ and $7$ sticks. How many sticks are in Pattern $' + k + '$?', 2 * k + 1, 'The rule is $2n + 1$, so ' + M('2 \\times ' + k + ' + 1 = ' + (2 * k + 1))); }),
    G('rule', function () { var d = rint(3, 6), c = rint(1, 3), s = seq(d + c, d, 3); return mc('Patterns $1$, $2$ and $3$ have ' + lst(s) + ' dots. How many dots are in Pattern $n$?', M(lin(d, c, 'n')), [M(lin(d, d + c, 'n')), M(lin(1, d, 'n')), M(lin(d + c, -c, 'n'))], 'Step ' + M(String(d)) + '. Correction ' + M(s[0] + ' - ' + d + ' = ' + c) + '.'); }),
    G('greatest', function () { var d = rint(3, 6), c = rint(1, 4), t = rint(80, 250), n = Math.floor((t - c) / d); return nm('Pattern number $n$ uses ' + M(lin(d, c, 'n')) + ' tiles. You have $' + t + '$ tiles. What is the biggest pattern number you can make?', n, 'Solve ' + M(lin(d, c, 'n') + ' \\leqslant ' + t) + '. The biggest whole $n$ is ' + M(String(n)) + '.'); }),
    G('can-make', function () { var d = rint(3, 6), c = rint(1, 2), k = rint(15, 40), N = d * k + c + 1; return mc('Pattern number $n$ has ' + M(lin(d, c, 'n')) + ' dots. Can a pattern have exactly $' + N + '$ dots?', 'No, because $n$ is not a whole number', ['Yes, because $' + N + '$ is bigger than $' + d + '$', 'Yes, because $n$ can be a decimal', 'No, because the number of dots is too big'], 'Solving ' + M(lin(d, c, 'n') + ' = ' + N) + ' gives ' + M('n = ' + fr(N - c, d)) + '.'); }),
    G('step', function () { var p = pat(); return nm(LOOK + 'How many more squares does each new pattern have?', p.d, 'Count two patterns that are next to each other and subtract. The step is ' + M(String(p.d)) + '.', { svg: patternSvg(p.d, p.c) }); }),
    G('greatest', function () { var k = rint(8, 30), N = 2 * k + 2; return nm('Tables are put in a row. $1$ table seats $4$ people, $2$ tables seat $6$ and $3$ tables seat $8$. How many tables are needed to seat $' + N + '$ people?', k, 'The rule is $2n + 2$. So ' + M('2n + 2 = ' + N) + ' and ' + M('n = ' + k) + '.'); })
  ] };

  /* ================= 3-1-T4 ================= */
  function fl(n, f, g) { var o = [], i; for (i = 1; i <= n; i++) o.push('\\frac{' + f(i) + '}{' + g(i) + '}'); return M(o.join(',\\ ')); }
  function frp() { var a = rint(1, 5), b = nz(0, 4) - 0, c = rint(2, 6), d = rint(1, 7); return { a: a, b: b, c: c, d: d }; }
  function top(p) { return function (i) { return p.a * i + p.b; }; }
  function bot(p) { return function (i) { return p.c * i + p.d; }; }
  B['3-1-T4'] = { title: 'Fraction and other non-linear sequences', items: [
    G('fraction-rule', function () { var p = frp(), T = lin(p.a, p.b, 'n'), Bt = lin(p.c, p.d, 'n'); function f(x, y) { return M('\\frac{' + x + '}{' + y + '}'); } return mc('Find the $n$th term of ' + fl(4, top(p), bot(p)), f(T, Bt), [f(Bt, T), f(lin(p.a, p.a + p.b, 'n'), lin(p.c, p.c + p.d, 'n')), f(lin(1, p.a, 'n'), lin(1, p.c, 'n')), f(T, lin(p.d, p.c, 'n')), f(T, lin(p.c + 1, p.d, 'n'))], 'Tops go up in ' + M(String(p.a)) + 's and bottoms go up in ' + M(String(p.c)) + 's. Find each rule on its own.'); }),
    G('next-fraction', function () { var p = frp(), k = rint(8, 20); return nm('Here is a sequence: ' + fl(4, top(p), bot(p)) + '. What is the top number of term $' + k + '$? Do not simplify.', p.a * k + p.b, 'The tops follow ' + M(lin(p.a, p.b, 'n')) + '. Put ' + M('n = ' + k) + '.'); }),
    G('next-fraction', function () { var p = frp(), k = rint(8, 20); return nm('Here is a sequence: ' + fl(4, top(p), bot(p)) + '. What is the bottom number of term $' + k + '$? Do not simplify.', p.c * k + p.d, 'The bottoms follow ' + M(lin(p.c, p.d, 'n')) + '. Put ' + M('n = ' + k) + '.'); }),
    G('squares', function () { var k = nz(-1, 9), s = [1 + k, 4 + k, 9 + k, 16 + k]; return mc('Find the $n$th term of ' + lst(s), M('n^2' + sg(k)), [M('2n' + sg(k)), M(lin(3, s[0] - 3, 'n')), M('n^2' + sg(k + 1)), M('(n' + sg(k) + ')^2')], 'Compare with the square numbers $1, 4, 9, 16$.'); }),
    G('squares', function () { var k = nz(-5, 9), m = rint(1, 3), n = rint(7, 10); return nm('A sequence is ' + lst([1, 2, 3, 4].map(function (i) { return m * i * i + k; })) + '. Find term number $' + n + '$.', m * n * n + k, 'The rule is ' + M(tm(m, 'n^2') + sg(k)) + '. Put ' + M('n = ' + n) + '.'); }),
    G('differences', function () { var a = rint(1, 9), d = rint(2, 5), e = rint(1, 4), s = [a, a + d, a + 2 * d + e, a + 3 * d + 3 * e]; return nm('Look at the gaps between terms. Find the next term of ' + lst(s) + '.', a + 4 * d + 6 * e, 'The gaps are ' + M(d + ',\\ ' + (d + e) + ',\\ ' + (d + 2 * e)) + '. The next gap is ' + M(String(d + 3 * e)) + '.'); }),
    G('fraction-rule', function () { var k = rint(1, 5), f = function (x) { return M('\\frac{n}{' + x + '}'); }; return mc('Find the $n$th term of ' + fl(4, function (i) { return i; }, function (i) { return i * i + k; }), f('n^2 + ' + k), [f(lin(2, k - 1, 'n')), f('n + ' + k), M('\\frac{n^2 + ' + k + '}{n}'), f('n^2')], 'The tops are $n$. The bottoms are ' + M(String(k)) + ' more than the square numbers.'); }),
    G('value', function () { var k = rint(3, 12); return nm('The $n$th term of a sequence is ' + M('\\frac{n}{n + ' + k + '}') + '. Which term number is equal to $\\frac{1}{2}$?', k, 'The bottom is double the top: ' + M('n + ' + k + ' = 2n') + ', so ' + M('n = ' + k) + '.'); }),
    G('product', function () { var k = rint(1, 4), s = [1, 2, 3, 4].map(function (i) { return i * (i + k); }); return mc('Find the $n$th term of ' + lst(s), M('n(n + ' + k + ')'), [M('n + ' + k), M('n^2 + ' + k), M(lin(s[1] - s[0], s[0] - (s[1] - s[0]), 'n'))], 'Check $n = 2$: ' + M('2 \\times ' + (2 + k) + ' = ' + s[1])); }),
    G('value', function () { var p = frp(), k = rint(3, 9), t = p.a * k + p.b, u = p.c * k + p.d; return mc('The $n$th term is ' + M('\\frac{' + lin(p.a, p.b, 'n') + '}{' + lin(p.c, p.d, 'n') + '}') + '. What is term number $' + k + '$?', M(fr(t, u)), [M(fr(u, t)), M(fr(t + p.a, u + p.c)), M(fr(t, u + 1)), M(fr(t + 1, u)), M(fr(t + 2, u))], 'Put ' + M('n = ' + k) + ' into top and bottom: ' + M('\\frac{' + t + '}{' + u + '}')); })
  ] };

  /* ================= 3-1-T5 ================= */
  function two() { var a = rint(-10, 40), d = nz(-7, 9), m = rint(2, 6), n = m + rint(3, 10); return { a: a, d: d, m: m, n: n, tm: a + (m - 1) * d, tn: a + (n - 1) * d }; }
  function TT(p) { return 'In an arithmetic series, term $' + p.m + '$ is $' + p.tm + '$ and term $' + p.n + '$ is $' + p.tn + '$. '; }
  B['3-1-T5'] = { title: 'Find a and d from two given terms', items: [
    G('find-d', function () { var p = two(); return nm(TT(p) + 'Find the common difference $d$.', p.d, 'There are ' + M(String(p.n - p.m)) + ' steps, so ' + M((p.n - p.m) + 'd = ' + (p.tn - p.tm)) + '.'); }),
    G('find-a', function () { var p = two(); return nm(TT(p) + 'Find the first term $a$.', p.a, M('d = ' + p.d) + ', then ' + M('a = ' + p.tm + ' - ' + (p.m - 1) + ' \\times ' + br(p.d) + ' = ' + p.a)); }),
    G('other-term', function () { var p = two(), k = rint(20, 40); return nm(TT(p) + 'Find term $' + k + '$.', p.a + (k - 1) * p.d, M('a = ' + p.a) + ' and ' + M('d = ' + p.d) + ', so ' + M('a + ' + (k - 1) + 'd = ' + (p.a + (k - 1) * p.d))); }),
    G('sum', function () { var p = two(), k = pick([10, 20, 30]), s = k / 2 * (2 * p.a + (k - 1) * p.d); return nm(TT(p) + 'Find the sum of the first $' + k + '$ terms.', s, M('a = ' + p.a + ',\\ d = ' + p.d) + ', so ' + M('S = ' + k / 2 + '(' + 2 * p.a + sg((k - 1) * p.d) + ') = ' + s)); }),
    G('write-equation', function () { var m = rint(4, 15), v = rint(10, 60); return mc('Term $' + m + '$ of an arithmetic series is $' + v + '$. Which equation is right?', M('a + ' + (m - 1) + 'd = ' + v), [M('a + ' + m + 'd = ' + v), M(m + 'a + d = ' + v), M(m + '(a + d) = ' + v)], 'Term ' + M(String(m)) + ' is ' + M(String(m - 1)) + ' steps after the first term.'); }),
    G('find-d', function () { var a = rint(20, 60), d = -pick([0.5, 1.5, 2.4, 3.5]), m = rint(3, 6), n = m + rint(4, 10), p = { m: m, n: n, tm: clean(a + (m - 1) * d), tn: clean(a + (n - 1) * d) }; return nm(TT(p) + 'Find $d$.', d, 'The list falls, so $d$ is negative: ' + M((n - m) + 'd = ' + clean(p.tn - p.tm))); }),
    G('find-a', function () { var a = rint(1, 30), d = nz(-6, 8), m = rint(6, 15), v = a + (m - 1) * d; return nm('An arithmetic series has $d = ' + d + '$. Term $' + m + '$ is $' + v + '$. Find the first term.', a, M('a = ' + v + ' - ' + (m - 1) + ' \\times ' + br(d) + ' = ' + a)); }),
    G('other-term', function () { var p = two(), k = p.n + rint(2, 8); return nm(TT(p) + 'Find term $' + k + '$.', p.a + (k - 1) * p.d, M('d = ' + p.d) + '. Add ' + M(String(k - p.n)) + ' more steps to ' + M(String(p.tn)) + '.'); }),
    G('write-equation', function () { var m = rint(2, 8), n = m + rint(3, 9); return nm('How many times must you add $d$ to get from term $' + m + '$ to term $' + n + '$?', n - m, M(n + ' - ' + m + ' = ' + (n - m)) + ' steps.'); }),
    S('write-equation', mc('Which is term $6$ of an arithmetic series with first term $a$ and difference $d$?', '$a + 5d$', ['$a + 6d$', '$6a + d$', '$5a + d$'], 'There are $5$ steps from term $1$ to term $6$.'))
  ] };

  /* ================= 3-1-T6 ================= */
  function sumS(a, d, n) { return n * (2 * a + (n - 1) * d) / 2; }
  B['3-1-T6'] = { title: 'Sum of the first n terms', items: [
    G('sum-ad', function () { var a = rint(1, 20), d = rint(2, 9), n = pick([10, 20, 30, 40]); return nm('An arithmetic series has $a = ' + a + '$ and $d = ' + d + '$. Find the sum of the first $' + n + '$ terms.', sumS(a, d, n), M('S = ' + n / 2 + '(2 \\times ' + a + ' + ' + (n - 1) + ' \\times ' + d + ') = ' + sumS(a, d, n))); }),
    G('sum-list', function () { var a = rint(2, 30), d = nz(-6, 8), n = pick([12, 16, 25, 50]); return nm('Find the sum of the first $' + n + '$ terms of ' + M(seq(a, d, 4).join(' + ') .replace(/\+ -/g, '- ') + ' + \\ldots'), sumS(a, d, n), M('a = ' + a + ',\\ d = ' + d) + ', so ' + M('S = \\frac{' + n + '}{2}(' + 2 * a + sg((n - 1) * d) + ') = ' + sumS(a, d, n))); }),
    G('count-n', function () { var y = rint(2011, 2030), n = rint(8, 30); return nm('A person saves every year from $' + y + '$ to $' + (y + n - 1) + '$, including both years. How many years is that?', n, M((y + n - 1) + ' - ' + y + ' + 1 = ' + n)); }),
    G('context', function () { var a = pick([100, 200, 500]), d = pick([20, 50, 100]), n = rint(8, 20), y = 2025; return nm('Ali saves ' + a + ' dollars in $' + y + '$. Each year he saves ' + d + ' dollars more than the year before. How much does he save in total from $' + y + '$ to $' + (y + n - 1) + '$, including both?', sumS(a, d, n), M('n = ' + n) + ', so ' + M('S = \\frac{' + n + '}{2}(' + 2 * a + ' + ' + (n - 1) * d + ') = ' + sumS(a, d, n)), { unit: 'dollars' }); }),
    G('find-d', function () { var a = rint(2, 15), d = rint(2, 9), n = pick([10, 12, 20]); return nm('The first term is $' + a + '$. The sum of the first $' + n + '$ terms is $' + sumS(a, d, n) + '$. Find $d$.', d, M(sumS(a, d, n) + ' = ' + n / 2 + '(' + 2 * a + ' + ' + (n - 1) + 'd)') + ', so ' + M('d = ' + d) + '.'); }),
    G('find-a', function () { var a = rint(2, 30), d = nz(-5, 8), n = pick([10, 16, 20]); return nm('The common difference is $' + d + '$. The sum of the first $' + n + '$ terms is $' + sumS(a, d, n) + '$. Find the first term.', a, M(sumS(a, d, n) + ' = ' + n / 2 + '(2a' + sg((n - 1) * d) + ')') + ', so ' + M('a = ' + a) + '.'); }),
    G('formula', function () { var a = rint(3, 12), d = rint(2, 9), n = rint(15, 40); while (d === a) d++; function f(h, c, m) { return M('\\frac{' + h + '}{2}(2 \\times ' + c + ' + ' + m + ' \\times ' + d + ')'); } return mc('Which gives the sum of the first $' + n + '$ terms when $a = ' + a + '$ and $d = ' + d + '$?', f(n, a, n - 1), [f(n, a, n), f(n - 1, a, n - 1), M(n + '(2 \\times ' + a + ' + ' + (n - 1) + ' \\times ' + d + ')')], 'Use ' + M('S_n = \\frac{n}{2}[2a + (n - 1)d]') + '.'); }),
    G('sum-list', function () { var n = rint(20, 200); return nm('Find the sum of the whole numbers from $1$ to $' + n + '$.', n * (n + 1) / 2, M('a = 1,\\ d = 1,\\ n = ' + n) + ', so ' + M('S = \\frac{' + n + '}{2}(1 + ' + n + ') = ' + n * (n + 1) / 2)); }),
    G('expression', function () { var a = rint(1, 6), h = rint(2, 5), d = 2 * h, c = a - h; while (c === 0) { a++; c = a - h; } return mc('An arithmetic series has $a = ' + a + '$ and $d = ' + d + '$. Which is $S_n$?', M(quad(h, c, 0, 'n')), [M(quad(d, c, 0, 'n')), M(quad(h, a, 0, 'n')), M(lin(d, a - d, 'n'))], M('S_n = \\frac{n}{2}(' + 2 * a + ' + ' + d + '(n - 1))') + ', then multiply out.'); }),
    G('sum-ad', function () { var d = -rint(2, 6), a = rint(40, 90), n = pick([10, 20]); return nm('Find the sum of the first $' + n + '$ terms when $a = ' + a + '$ and $d = ' + d + '$.', sumS(a, d, n), M('S = ' + n / 2 + '(' + 2 * a + sg((n - 1) * d) + ') = ' + sumS(a, d, n))); })
  ] };

  /* ================= 3-1-T7 ================= */
  function t7() { var a = rint(2, 12), d = pick([2, 4, 6]), N = rint(8, 30); return { a: a, d: d, N: N, S: sumS(a, d, N) }; }
  B['3-1-T7'] = { title: 'Find how many terms give a required sum', items: [
    G('find-N', function () { var p = t7(); return nm('An arithmetic series has $a = ' + p.a + '$ and $d = ' + p.d + '$. The sum of the first $N$ terms is $' + p.S + '$. Find $N$.', p.N, 'Solve ' + M('\\frac{N}{2}(' + 2 * p.a + ' + ' + p.d + '(N - 1)) = ' + p.S) + '. Keep the positive whole root, ' + M(String(p.N)) + '.'); }),
    G('find-N', function () { var a = rint(1, 9), d = rint(1, 5), N = rint(10, 30), S0 = sumS(a, d, N); return nm('The first term of an arithmetic series is $' + a + '$ and the second is $' + (a + d) + '$. The first $N$ terms add to $' + S0 + '$. Find $N$.', N, M('d = ' + d) + '. Put into the sum formula and solve. The positive root is ' + M(String(N)) + '.'); }),
    G('from-terms', function () { var p = t7(); return nm('Term $2$ of an arithmetic series is $' + (p.a + p.d) + '$ and term $5$ is $' + (p.a + 4 * p.d) + '$. The sum of the first $N$ terms is $' + p.S + '$. Find $N$.', p.N, M('d = ' + p.d + ',\\ a = ' + p.a) + '. Solving the sum formula gives ' + M('N = ' + p.N) + '.'); }),
    G('from-terms', function () { var p = t7(); return mc('Term $2$ of an arithmetic series is $' + (p.a + p.d) + '$ and term $5$ is $' + (p.a + 4 * p.d) + '$. What are $a$ and $d$?', M('a = ' + p.a + ',\\ d = ' + p.d), [M('a = ' + (p.a - p.d) + ',\\ d = ' + p.d), M('a = ' + p.d + ',\\ d = ' + (p.a === p.d ? p.a + 1 : p.a)), M('a = ' + (p.a + p.d) + ',\\ d = ' + p.d)], M('a + d = ' + (p.a + p.d)) + ' and ' + M('a + 4d = ' + (p.a + 4 * p.d)) + '.'); }),
    G('make-quadratic', function () { var p = t7(), h = p.d / 2, c = p.a - h; return mc('With $a = ' + p.a + '$, $d = ' + p.d + '$ and $S_N = ' + p.S + '$, which quadratic in $N$ is right?', M(quad(h, c, -p.S, 'N') + ' = 0'), [M(quad(p.d, c, -p.S, 'N') + ' = 0'), M(quad(h, p.a, -p.S, 'N') + ' = 0'), M(quad(h, c, p.S, 'N') + ' = 0')], M('\\frac{N}{2}(' + 2 * p.a + ' + ' + p.d + '(N - 1)) = ' + p.S) + ', then make one side zero.'); }),
    G('reject', function () { var p = t7(), h = p.d / 2, c = p.a - h, other = fr(-p.S, h * p.N); return mc('Solving a quadratic for $N$ gives $N = ' + p.N + '$ or ' + M('N = ' + other) + '. What is $N$, the number of terms?', M(String(p.N)), [M(other), 'Both answers', M(String(p.N - 1))], 'A number of terms must be a positive whole number.'); }),
    G('at-least', function () { var a = rint(2, 9), d = rint(2, 6), N = rint(8, 25), t = sumS(a, d, N - 1) + rint(1, 5); return nm('An arithmetic series has $a = ' + a + '$ and $d = ' + d + '$. What is the smallest number of terms with a sum bigger than $' + t + '$?', N, 'The sum of ' + M(String(N - 1)) + ' terms is ' + M(String(sumS(a, d, N - 1))) + ' (not enough). The sum of ' + M(String(N)) + ' terms is ' + M(String(sumS(a, d, N))) + '.'); }),
    G('at-least', function () { var a = pick([10, 20, 30]), d = pick([5, 10]), N = rint(6, 20), t = sumS(a, d, N); return nm('Sara saves ' + a + ' dollars in week $1$. Each week she saves ' + d + ' dollars more than the week before. After how many weeks is her total exactly ' + t + ' dollars?', N, 'Solve ' + M('\\frac{N}{2}(' + 2 * a + ' + ' + d + '(N - 1)) = ' + t) + ', so ' + M('N = ' + N) + '.', { unit: 'weeks' }); }),
    G('find-N', function () { var N = rint(10, 45); return nm('The numbers $1 + 2 + 3 + \\ldots + N$ add to $' + N * (N + 1) / 2 + '$. Find $N$.', N, M('\\frac{N(N + 1)}{2} = ' + N * (N + 1) / 2) + ' gives ' + M('N = ' + N) + '.'); }),
    S('reject', mc('Why do you reject $N = -15$ when you find the number of terms?', 'You cannot have a negative number of terms', ['Negative numbers can never solve a quadratic', 'The sum is always negative', 'The first term is always positive'], '$N$ counts terms, so it must be a positive whole number.')),
    S('reject', mc('Why do you reject $N = 7.5$ when you find the number of terms?', '$N$ must be a whole number', ['$N$ must be even', '$N$ must be bigger than $10$', 'Decimals cannot go in a formula'], 'You cannot add half a term.'))
  ] };

  /* ================= 3-1-T8 ================= */
  function tri() {
    var p, r, t, x, d, A;
    do { p = rint(1, 6); r = rint(2, 9); t = rint(3, 14); } while (2 * r - p - t === 0 || r === p || t === r);
    x = rint(2, 9); d = nz(-6, 14); A = rint(10, 40);
    var c = [A - p * x, A + d - r * x, A + 2 * d - t * x];
    return { p: p, r: r, t: t, q: c[0], s: c[1], u: c[2], x: x, d: d, A: A };
  }
  function TR(k) { return '$' + lin(k.p, k.q) + '$, $' + lin(k.r, k.s) + '$ and $' + lin(k.t, k.u) + '$ are consecutive terms of an arithmetic sequence. '; }
  function eqn(k) { return M('(' + lin(k.r, k.s) + ') - (' + lin(k.p, k.q) + ') = (' + lin(k.t, k.u) + ') - (' + lin(k.r, k.s) + ')'); }
  B['3-1-T8'] = { title: 'Consecutive terms with algebra', items: [
    G('solve-x', function () { var k = tri(); return nm(TR(k) + 'Find $x$.', k.x, 'Set the two differences equal: ' + eqn(k) + '. So ' + M('x = ' + k.x) + '.'); }),
    G('find-d', function () { var k = tri(); return nm(TR(k) + 'Find the common difference.', k.d, M('x = ' + k.x) + '. The terms are ' + lst([k.A, k.A + k.d, k.A + 2 * k.d]) + '.'); }),
    G('terms', function () { var k = tri(); return nm(TR(k) + 'Find the value of the first of these three terms.', k.A, M('x = ' + k.x) + ', so the first term is ' + M(String(k.A)) + '.'); }),
    G('terms', function () { var k = tri(); return nm(TR(k) + 'Find the term that comes next.', k.A + 3 * k.d, 'The terms are ' + lst([k.A, k.A + k.d, k.A + 2 * k.d]) + '. Add ' + M(String(k.d)) + ' again.'); }),
    G('brackets', function () { var p = rint(1, 5), r = p + rint(2, 6), q = rint(3, 25), s = nz(-9, 9); return mc('Work out ' + M('(' + lin(r, s) + ') - (' + lin(p, q) + ')'), M(lin(r - p, s - q)), [M(lin(r - p, s + q)), M(lin(r + p, s + q)), M(lin(r - p, q - s)), M(lin(r + p, s - q))], 'The minus changes both signs in the second bracket.'); }),
    G('equation', function () { var k = tri(); return mc(TR(k) + 'Which equation is right?', eqn(k), [M('(' + lin(k.r, k.s) + ') - (' + lin(k.p, k.q) + ') = (' + lin(k.r, k.s) + ') - (' + lin(k.t, k.u) + ')'), M('(' + lin(k.r, k.s) + ') + (' + lin(k.p, k.q) + ') = (' + lin(k.t, k.u) + ') + (' + lin(k.r, k.s) + ')'), M(lin(k.p, k.q) + ' = ' + lin(k.t, k.u))], 'Later term minus earlier term, both times.'); }),
    G('solve-x', function () { var x = rint(3, 12), d = rint(2, 9), A = x - d; return nm('$' + A + '$, $x$ and $' + (x + d) + '$ are consecutive terms of an arithmetic sequence. Find $x$.', x, 'The middle term is half way: ' + M('\\frac{' + A + ' + ' + (x + d) + '}{2} = ' + x)); }),
    G('find-d', function () { var x = rint(3, 12), m = rint(2, 5), d = (m - 1) * x; return nm('$x$, $' + m + 'x$ and $' + (2 * d + x) + '$ are consecutive terms of an arithmetic sequence. Find the common difference.', d, M(tm(m, 'x') + ' - x = ' + (2 * d + x) + ' - ' + m + 'x') + ' gives ' + M('x = ' + x) + '.'); }),
    G('brackets', function () { var p = rint(2, 6), q = nz(-9, 9), r = p + rint(1, 5), s = nz(-9, 9); return mc('Two terms next to each other are $' + lin(p, q) + '$ then $' + lin(r, s) + '$. Which is the common difference?', M(lin(r - p, s - q)), [M(lin(p - r, q - s)), M(lin(r - p, s + q)), M(lin(r + p, s + q))], 'Do later minus earlier, with brackets.'); }),
    S('equation', mc('Three terms $A$, $B$, $C$ are consecutive terms of an arithmetic sequence. Which is always true?', '$B - A = C - B$', ['$B - A = B - C$', '$A + B = C$', '$\\frac{B}{A} = \\frac{C}{B}$'], 'Arithmetic means the step is the same each time.'))
  ] };

  /* ================= 3-1-T9 ================= */
  var POLY = (function () {
    var out = [], n, d, a, m, list, v;
    for (n = 4; n <= 12; n++) for (d = -12; d <= 12; d++) {
      if (!d) continue;
      a = (180 * (n - 2) - n * (n - 1) * d / 2) / n;
      if (a !== Math.round(a) || a <= 0 || a >= 180 || a + (n - 1) * d >= 180 || a + (n - 1) * d <= 0) continue;
      list = [];
      for (m = 3; m <= 60; m++) { v = m * (2 * a + (m - 1) * d) / 2; if (v === 180 * (m - 2) && a + (m - 1) * d > 0 && a + (m - 1) * d < 180) list.push(m); }
      if (list.length === 1) out.push({ n: n, d: d, a: a });
    }
    return out;
  })();
  function PG(p) { return 'All interior angles of a polygon are less than $180$ degrees. They form an arithmetic sequence. The first angle is $' + p.a + '$ degrees and the common difference is $' + p.d + '$ degrees. '; }
  B['3-1-T9'] = { title: 'Sequences combined with another topic', items: [
    G('find-sides', function () { var p = pick(POLY); return nm(PG(p) + 'How many sides does the polygon have?', p.n, 'Solve ' + M('\\frac{n}{2}(' + 2 * p.a + ' + ' + br(p.d) + '(n - 1)) = 180(n - 2)') + '. The answer that works is ' + M('n = ' + p.n) + '.'); }),
    G('first-angle', function () { var p = pick(POLY); return nm('The interior angles of a polygon with $' + p.n + '$ sides form an arithmetic sequence with common difference $' + p.d + '$ degrees. Find the first angle.', p.a, 'Angle sum is ' + M(180 * (p.n - 2) + '') + '. So ' + M('\\frac{' + p.n + '}{2}(2a' + sg((p.n - 1) * p.d) + ') = ' + 180 * (p.n - 2)) + ' and ' + M('a = ' + p.a) + '.', { unit: 'degrees' }); }),
    G('angle-sum', function () { var n = rint(5, 15); return nm('What is the sum of the interior angles of a polygon with $' + n + '$ sides, in degrees?', 180 * (n - 2), M('(' + n + ' - 2) \\times 180 = ' + 180 * (n - 2)), { unit: 'degrees' }); }),
    G('equation', function () { var p = pick(POLY), L = '\\frac{n}{2}(' + 2 * p.a + ' + ' + br(p.d) + '(n - 1))'; return mc(PG(p) + 'The polygon has $n$ sides. Which equation is right?', M(L + ' = 180(n - 2)'), [M(L + ' = 360'), M(L + ' = 180n'), M(p.a + ' + ' + br(p.d) + '(n - 1) = 180(n - 2)')], 'The sum of all the interior angles is ' + M('180(n - 2)') + '.'); }),
    G('shape-angles', function () { var d = rint(4, 30), a = 60 - d; return nm('The three angles of a triangle form an arithmetic sequence. The smallest is $' + a + '$ degrees. Find the biggest angle.', 60 + d, 'The middle angle is ' + M('180 \\div 3 = 60') + '. The step is ' + M(String(d)) + '.', { unit: 'degrees' }); }),
    G('shape-angles', function () { var d = 2 * rint(3, 20), a = 90 - 3 * d / 2; return nm('The four angles of a quadrilateral form an arithmetic sequence with common difference $' + d + '$ degrees. Find the smallest angle.', a, M('4a + 6 \\times ' + d + ' = 360') + ', so ' + M('a = ' + a) + '.', { unit: 'degrees' }); }),
    G('perimeter', function () { var a = rint(8, 20), d = rint(1, 4), n = 3; return nm('The sides of a triangle form an arithmetic sequence. The shortest side is $' + a + '$ cm and the perimeter is $' + (3 * a + 3 * d) + '$ cm. Find the longest side.', a + 2 * d, M(n + ' \\times ' + a + ' + 3d = ' + (3 * a + 3 * d)) + ', so ' + M('d = ' + d) + '.', { unit: 'cm' }); }),
    G('perimeter', function () { var k = rint(2, 12); return nm('A right-angled triangle has sides $x - d$, $x$ and $x + d$, an arithmetic sequence. The step is $d = ' + k + '$. Find the longest side.', 5 * k, 'Pythagoras: ' + M('(x - ' + k + ')^2 + x^2 = (x + ' + k + ')^2') + ' gives ' + M('x = ' + 4 * k) + '.'); }),
    G('money', function () { var a = pick([200, 300, 400]), d = pick([10, 20, 25]), n = rint(10, 24); return nm('A loan is paid back in monthly payments. The first is ' + a + ' dollars. Each payment is ' + d + ' dollars more than the one before. The loan is ' + sumS(a, d, n) + ' dollars. How many months does it take?', n, 'Solve ' + M('\\frac{n}{2}(' + 2 * a + ' + ' + d + '(n - 1)) = ' + sumS(a, d, n)) + ' and keep the positive root.', { unit: 'months' }); }),
    S('equation', mc('The angles of a polygon get smaller by $3$ degrees each time. What is $d$?', '$-3$', ['$3$', '$357$', '$180$'], 'A falling sequence has a negative step.')),
    S('angle-sum', mc('Which is the sum of the interior angles of a polygon with $n$ sides, in degrees?', '$180(n - 2)$', ['$360$', '$180n$', '$360(n - 2)$'], 'Only the exterior angles add to $360$.'))
  ] };

  /* ================= 3-2-T1 ================= */
  function FX(s) { return '$f(x) = ' + s + '$'; }
  B['3-2-T1'] = { title: 'Work out f(a) - substitute a number', items: [
    G('linear', function () { var a = nz(-7, 9), b = nz(-9, 9), k = nz(-8, 8); return nm(FX(lin(a, b)) + '. Find $f(' + k + ')$.', a * k + b, M(a + ' \\times ' + br(k) + sg(b) + ' = ' + (a * k + b))); }),
    G('fraction', function () { var a = rint(2, 5), b = rint(1, 9), c = pick([2, 4, 5]), k = -rint(1, 8); return nm(FX('\\frac{' + lin(a, -b) + '}{' + c + '}') + '. Find $f(' + k + ')$.', (a * k - b) / c, M('\\frac{' + a + '(' + k + ') - ' + b + '}{' + c + '} = \\frac{' + (a * k - b) + '}{' + c + '}')); }),
    G('quadratic', function () { var b = nz(-6, 6), c = nz(-9, 9), k = -rint(2, 6); return nm(FX(quad(1, b, c)) + '. Find $f(' + k + ')$.', k * k + b * k + c, M('(' + k + ')^2 = ' + k * k) + '. Then ' + M(k * k + sg(b * k) + sg(c) + ' = ' + (k * k + b * k + c))); }),
    G('quadratic', function () { var a = rint(10, 40), b = rint(2, 4), k = -rint(2, 5); return nm(FX(a + ' - ' + b + 'x^2') + '. Find $f(' + k + ')$.', a - b * k * k, 'Square first: ' + M(a + ' - ' + b + ' \\times ' + k * k + ' = ' + (a - b * k * k))); }),
    G('root', function () { var r = rint(2, 9), a = rint(2, 5), k = rint(1, 6), b = r * r - a * k; return nm(FX('\\sqrt{' + lin(a, b) + '}') + '. Find $f(' + k + ')$.', r, M('\\sqrt{' + a * k + sg(b) + '} = \\sqrt{' + r * r + '} = ' + r)); }),
    G('fraction', function () { var k = rint(1, 6), v = nz(-6, 8), den = pick([2, 4, 5]), c = den - k, top = v * den; return nm(FX('\\frac{' + top + '}{x' + sg(c) + '}') + '. Find $f(' + k + ')$.', v, 'The bottom is ' + M(k + sg(c) + ' = ' + den) + '. Then ' + M(top + ' \\div ' + den + ' = ' + v)); }),
    G('two-values', function () { var a = rint(2, 6), b = nz(-9, 9), k = rint(2, 6), j = -rint(1, 5); return nm(FX(lin(a, b)) + '. Work out $f(' + k + ') - f(' + j + ')$.', a * (k - j), M('f(' + k + ') = ' + (a * k + b) + ',\\ f(' + j + ') = ' + (a * j + b))); }),
    G('exact', function () { var a = rint(1, 7), k = rint(1, 6), c = rint(2, 7); while (c === a) c++; var t = k + a, u = k + c; return mc(FX('\\frac{x + ' + a + '}{x + ' + c + '}') + '. Find $f(' + k + ')$.', M(fr(t, u)), [M(fr(u, t)), M(fr(a, c)), M(fr(k * a, k * c + 1)), M(fr(t, u + 1))], M('\\frac{' + k + ' + ' + a + '}{' + k + ' + ' + c + '}')); }),
    G('setup', function () { var a = rint(2, 7), b = rint(2, 9), k = rint(2, 6); return mc(FX(tm(a, 'x^2') + ' - ' + b) + '. Which shows $f(-' + k + ')$?', M(a + '(-' + k + ')^2 - ' + b), [M('-' + a + '(' + k + ')^2 - ' + b), M('(' + a + ' \\times -' + k + ')^2 - ' + b), M(a + '(-' + k + ') - ' + b)], 'Put $-' + k + '$ in a bracket where $x$ was. Only $x$ is squared.'); }),
    S('setup', mc('What does $f(3)$ mean?', 'Put $3$ into the rule in place of $x$', ['Multiply $f$ by $3$', 'Solve $f(x) = 3$', 'Divide the rule by $3$'], '$f(3)$ is the output when the input is $3$.')),
    G('linear', function () { var a = rint(2, 9), b = nz(-9, 9); return nm(FX(quad(1, a, b)) + '. Find $f(0)$.', b, 'Every $x$ term is $0$, so ' + M('f(0) = ' + b) + '.'); })
  ] };

  /* ================= 3-2-T2 ================= */
  var WHICH = ' Which value of $x$ must be left out of the domain?';
  B['3-2-T2'] = { title: 'Values that must be left out of the domain', items: [
    G('simple-bottom', function () { var a = nz(-12, 12), k = rint(2, 9); return nm(FX('\\frac{' + k + '}{x' + sg(-a) + '}') + '.' + WHICH, a, 'The bottom cannot be $0$: ' + M('x' + sg(-a) + ' = 0') + ' gives ' + M('x = ' + a) + '.'); }),
    G('harder-bottom', function () { var m = pick([2, 4, 5]), b = nz(-15, 15); return nm(FX('\\frac{x + 1}{' + lin(m, -b) + '}') + '.' + WHICH, b / m, M(lin(m, -b) + ' = 0') + ' gives ' + M('x = ' + clean(b / m)) + '.'); }),
    G('harder-bottom', function () { var a = rint(2, 9), m = rint(2, 4), v = nz(-6, 6); return nm(FX('\\frac{x - ' + a + '}{' + lin(m, -m * v) + '}') + '.' + WHICH, v, 'Use the bottom, not the top: ' + M(lin(m, -m * v) + ' = 0') + ', so ' + M('x = ' + v) + '.'); }),
    G('two-values', function () { var p = rint(1, 9), q = rint(1, 9); while (q === p) q = rint(1, 9); return mc(FX('\\frac{5}{(x - ' + p + ')(x + ' + q + ')}') + '. Which values must be left out?', M('x = ' + p) + ' and ' + M('x = -' + q), [M('x = -' + p) + ' and ' + M('x = ' + q), M('x = ' + p) + ' only', M('x = -' + q) + ' only', M('x = 0') + ' only'], 'Each bracket can make the bottom $0$.'); }),
    G('two-values', function () { var k = rint(2, 11); return mc(FX('\\frac{x}{x^2 - ' + k * k + '}') + '. Which values must be left out?', M('x = ' + k) + ' and ' + M('x = -' + k), [M('x = ' + k) + ' only', M('x = 0') + ' only', M('x = ' + k * k) + ' only', M('x = 0') + ' and ' + M('x = ' + k)], M('x^2 = ' + k * k) + ' has two answers.'); }),
    G('root', function () { var a = nz(-9, 9); return mc(FX('\\sqrt{x' + sg(-a) + '}') + '. Which values of $x$ are allowed?', M('x \\geqslant ' + a), [M('x \\leqslant ' + a), M('x \\gt ' + a), M('x \\geqslant ' + (-a))], 'The inside of a square root cannot be negative.'); }),
    G('root', function () { var m = rint(2, 5), v = rint(2, 9), e = rint(1, m - 1), b = m * v - e; return nm(FX('\\sqrt{' + lin(m, -b) + '}') + '. What is the smallest integer in the domain?', v, M(lin(m, -b) + ' \\geqslant 0') + ' gives ' + M('x \\geqslant ' + fr(b, m)) + '.'); }),
    G('root', function () { var a = rint(2, 20); return nm(FX('\\sqrt{' + a + ' - x}') + '. What is the biggest value of $x$ that is allowed?', a, M(a + ' - x \\geqslant 0') + ' gives ' + M('x \\leqslant ' + a) + '.'); }),
    G('root-bottom', function () { var a = rint(1, 12); return mc(FX('\\frac{1}{\\sqrt{x - ' + a + '}}') + '. Which values of $x$ are allowed?', M('x \\gt ' + a), [M('x \\geqslant ' + a), M('x \\lt ' + a), M('x \\neq ' + a)], 'The inside cannot be negative, and the bottom cannot be $0$.'); }),
    G('reverse', function () { var a = rint(2, 9), f = function (s) { return M('\\frac{1}{' + s + '}'); }; return mc('Which function cannot have $x = ' + a + '$ in its domain?', f('x - ' + a), [f('x + ' + a), M('\\frac{x - ' + a + '}{2}'), f(a + 'x - 1')], 'When ' + M('x = ' + a) + ' the bottom is $0$.'); }),
    S('reverse', mc('Why can you not put a number into a function if it makes the bottom $0$?', 'You cannot divide by $0$', ['The answer would be $0$', 'The answer would be negative', 'You cannot add $0$'], 'Division by zero has no value.'))
  ] };

  /* ================= 3-2-T3 ================= */
  function curve() {
    var s = pick([-4, -3, -2]), L = s + 2, H = L + pick([4, 6]), e = H + 2, K = [[0, s], [2, H], [6, L], [8, e]];
    function f(x) { var i = 0; while (i < 2 && x > K[i + 1][0]) i++; var p = K[i], q = K[i + 1], t = (x - p[0]) / (q[0] - p[0]); return p[1] + (q[1] - p[1]) * (1 - Math.cos(Math.PI * t)) / 2; }
    var svg = grid(-1, 9, s - 1, e + 1, function (g) { var pts = [], i; for (i = 0; i <= 80; i++) pts.push([i / 10, f(i / 10)]); return g.path(pts); });
    return { s: s, L: L, H: H, e: e, f: function (x) { return Math.round(f(x)); }, svg: svg };
  }
  var GR = 'The graph shows $y = f(x)$ for $x$ from $0$ to $8$. ';
  B['3-2-T3'] = { title: 'Read values off the graph of y = f(x)', items: [
    G('read-f', function () { var c = curve(); return nm(GR + 'Find $f(0)$.', c.s, 'The curve cuts the $y$-axis at height ' + M(String(c.s)) + '.', { svg: c.svg }); }),
    G('read-f', function () { var c = curve(), x = pick([1, 2, 4, 6, 7, 8]); return nm(GR + 'Find $f(' + x + ')$.', c.f(x), 'Go from ' + M('x = ' + x) + ' to the curve, then across. The height is ' + M(String(c.f(x))) + '.', { svg: c.svg }); }),
    G('solve', function () { var c = curve(), y = c.f(1); return nm(GR + 'Find the smallest solution of $f(x) = ' + y + '$.', 1, 'Draw a flat line at height ' + M(String(y)) + '. The first crossing is at $x = 1$.', { svg: c.svg }); }),
    G('solve', function () { var c = curve(), y = c.f(7); return nm(GR + 'Find the biggest solution of $f(x) = ' + y + '$.', 7, 'Draw a flat line at height ' + M(String(y)) + '. The last crossing is at $x = 7$.', { svg: c.svg }); }),
    G('count', function () { var c = curve(), t = pick([['b', c.L + 1, 3], ['b', c.H - 1, 3], ['H', c.H, 2], ['L', c.L, 2], ['a', c.H + 1, 1], ['l', c.L - 1, 1]]); return nm(GR + 'How many solutions does $f(x) = ' + t[1] + '$ have?', t[2], 'A flat line at height ' + M(String(t[1])) + ' meets the curve ' + M(String(t[2])) + ' time(s).', { svg: c.svg }); }),
    G('two-solutions', function () { var c = curve(); return mc(GR + 'For which values of $k$ does $f(x) = k$ have exactly two solutions?', M('k = ' + c.L) + ' and ' + M('k = ' + c.H), [M('k = 2') + ' and ' + M('k = 6'), M('k = ' + c.H) + ' only', M('k = ' + c.s) + ' and ' + M('k = ' + c.e)], 'Flat lines through the top of the hill and the bottom of the valley each meet the curve twice.', { svg: c.svg }); }),
    G('turning', function () { var c = curve(), top = pick([true, false]); return mc(GR + 'What are the coordinates of the ' + (top ? 'top of the hill' : 'bottom of the valley') + '?', top ? pt(2, c.H) : pt(6, c.L), [top ? pt(c.H, 2) : pt(c.L, 6), top ? pt(6, c.L) : pt(2, c.H), pt(8, c.e), pt(0, c.s)], 'Read across then up: $x$ first, then $y$.', { svg: c.svg }); }),
    G('count', function () { var c = curve(), k = rint(c.L + 1, c.H - 1); return nm(GR + 'How many solutions does $f(x) = ' + k + '$ have?', 3, 'The line at height ' + M(String(k)) + ' lies between the valley and the hill, so it crosses three times.', { svg: c.svg }); }),
    G('two-solutions', function () { var c = curve(); return nm(GR + '$f(x) = k$ has exactly two solutions. $k$ is bigger than $' + (c.L + 1) + '$. Find $k$.', c.H, 'The flat line through the top of the hill meets the curve twice, so ' + M('k = ' + c.H) + '.', { svg: c.svg }); }),
    S('two-solutions', mc('In $f(x) = k$, what is $k$ on the graph?', 'A height on the $y$-axis', ['A value on the $x$-axis', 'The gradient of the curve', 'The number of crossings'], '$f(x)$ is the height of the curve.'))
  ] };

  /* ================= 3-2-T4 ================= */
  var INV = 'Find $f^{-1}(x)$.';
  function ratio(a, b) { return '\\frac{' + a + '}{' + b + '}'; }
  function mob() { var p = rint(2, 6), q = nz(-9, 9), r = nz(-7, 7); while (q === -p * r || r === p || q === r) { q = nz(-9, 9); r = nz(-7, 7); } return { p: p, q: q, r: r }; }
  B['3-2-T4'] = { title: 'Find the inverse function', items: [
    G('linear', function () { var a = rint(2, 9), b = nz(-9, 9); return mc(FX(lin(a, b)) + '. ' + INV, M(ratio(lin(1, -b), a)), [M(ratio(lin(1, b), a)), M(ratio(1, lin(a, b))), M(lin(a, -b)), M(ratio('x', a) + sg(-b))], 'Write ' + M('y = ' + lin(a, b)) + ', make $x$ the subject, then swap letters.'); }),
    G('linear', function () { var a = rint(2, 9), b = nz(-9, 9); return mc(FX(ratio(lin(1, b), a)) + '. ' + INV, M(lin(a, -b)), [M(lin(a, b)), M(ratio(lin(1, -b), a)), M(ratio(a, lin(1, b)))], 'Multiply by ' + M(String(a)) + ', then undo ' + M(sg(b).trim()) + '.'); }),
    G('one-x', function () { var k = rint(2, 12), c = nz(-9, 9); return mc(FX(ratio(k, lin(1, -c))) + '. ' + INV, M(ratio(k, 'x') + sg(c)), [M(ratio(lin(1, -c), k)), M(ratio(k, 'x') + sg(-c)), M(ratio(k, lin(1, c)))], M('x - ' + br(c) + ' = ' + ratio(k, 'y')) + ', then swap letters.'); }),
    G('x-twice', function () { var p = rint(2, 9), c = nz(-9, 9); while (Math.abs(c) === p) c = nz(-9, 9); return mc(FX(ratio(tm(p, 'x'), lin(1, -c))) + '. ' + INV, M(ratio(tm(c, 'x'), lin(1, -p))), [M(ratio(lin(1, -c), tm(p, 'x'))), M(ratio(tm(c, 'x'), lin(1, p))), M(ratio(tm(p, 'x'), lin(1, -c))), M(ratio(tm(p, 'x'), lin(1, c)))], M('y(x' + sg(-c) + ') = ' + p + 'x') + ', collect $x$, then factorise.'); }),
    G('x-twice', function () { var m = mob(); return mc(FX(ratio(lin(m.p, m.q), lin(1, -m.r))) + '. ' + INV, M(ratio(lin(m.r, m.q), lin(1, -m.p))), [M(ratio(lin(1, -m.r), lin(m.p, m.q))), M(ratio(lin(m.r, -m.q), lin(1, -m.p))), M(ratio(lin(m.r, m.q), lin(1, m.p)))], M('y(x' + sg(-m.r) + ') = ' + lin(m.p, m.q)) + ', so ' + M('x(y - ' + m.p + ') = ' + lin(m.r, m.q, 'y')) + '.'); }),
    G('value', function () { var a = rint(2, 9), b = nz(-9, 9), v = nz(-8, 9); return nm(FX(lin(a, b)) + '. Find $f^{-1}(' + (a * v + b) + ')$.', v, 'Solve ' + M(lin(a, b) + ' = ' + (a * v + b)) + ', so ' + M('x = ' + v) + '.'); }),
    G('value', function () { var v = rint(3, 8), c = v - pick([1, 2]), p = rint(2, 6), d = v - c, top = p * v; while (top % d !== 0) { p++; top = p * v; } var k = top / d; return nm(FX(ratio(tm(p, 'x'), lin(1, -c))) + '. Find $f^{-1}(' + k + ')$.', v, 'Solve ' + M(ratio(tm(p, 'x'), lin(1, -c)) + ' = ' + k) + ', so ' + M('x = ' + v) + '.'); }),
    G('steps', function () { var m = mob(); return mc('You are finding the inverse and have ' + M('xy' + sg(-m.r) + 'y = ' + lin(m.p, m.q)) + '. What is the best next line?', M('x(y - ' + m.p + ') = ' + lin(m.r, m.q, 'y')), [M('x(y + ' + m.p + ') = ' + lin(m.r, m.q, 'y')), M('x(y - ' + m.p + ') = ' + lin(-m.r, m.q, 'y')), M('x = ' + ratio(lin(m.p, m.q), lin(1, -m.r, 'y')))], 'Put all $x$ terms on one side, then take $x$ outside a bracket.'); }),
    S('meaning', mc('What does $f^{-1}$ mean?', 'The function that undoes $f$', ['$\\frac{1}{f(x)}$', '$f(-x)$', '$-f(x)$'], 'The inverse takes an output back to its input.')),
    G('meaning', function () { var a = rint(1, 9), b = rint(11, 30); return nm('$f(' + a + ') = ' + b + '$. What is $f^{-1}(' + b + ')$?', a, 'The inverse sends ' + M(String(b)) + ' back to ' + M(String(a)) + '.'); })
  ] };

  /* ================= 3-2-T5 ================= */
  function FG(f, g) { return '$f(x) = ' + f + '$ and $g(x) = ' + g + '$. '; }
  B['3-2-T5'] = { title: 'Composite function fg(x)', items: [
    G('number', function () { var a = rint(2, 6), b = nz(-9, 9), c = rint(2, 6), d = nz(-9, 9), k = nz(-5, 6), u = c * k + d; return nm(FG(lin(a, b), lin(c, d)) + 'Find $fg(' + k + ')$.', a * u + b, 'First ' + M('g(' + k + ') = ' + u) + ', then ' + M('f(' + u + ') = ' + (a * u + b))); }),
    G('number', function () { var a = rint(2, 6), b = nz(-9, 9), c = nz(-9, 9), k = nz(-5, 6), u = a * k + b; return nm(FG(lin(a, b), 'x^2' + sg(c)) + 'Find $gf(' + k + ')$.', u * u + c, 'First ' + M('f(' + k + ') = ' + u) + ', then ' + M('g(' + u + ') = ' + (u * u + c))); }),
    G('linear', function () { var a = rint(2, 6), b = nz(-9, 9), c = rint(2, 6), d = nz(-9, 9); return mc(FG(lin(a, b), lin(c, d)) + 'Find $fg(x)$.', M(lin(a * c, a * d + b)), [M(lin(a * c, c * b + d)), M(lin(a * c, d + b)), M(lin(a + c, b + d)), M(lin(a * c, a * d)), M(lin(a * c, a * d - b)), M(lin(a * c, a * d + b + 1))], M('fg(x) = ' + a + '(' + lin(c, d) + ')' + sg(b))); }),
    G('quadratic', function () { var h = nz(-7, 7), c = nz(-9, 9); return mc(FG('x^2' + sg(c), lin(1, h)) + 'Find $fg(x)$.', M(quad(1, 2 * h, h * h + c)), [M(quad(1, 0, h * h + c)), M(quad(1, h, h * h + c)), M(quad(1, 0, c + h)), M(quad(1, 2 * h, c))], M('(' + lin(1, h) + ')^2' + sg(c)) + ', then expand the bracket.'); }),
    G('quadratic', function () { var m = rint(2, 5), h = nz(-6, 6); return nm(FG('x^2', lin(m, h)) + 'Write $fg(x)$ as $px^2 + qx + r$. Find $q$.', 2 * m * h, M('(' + lin(m, h) + ')^2 = ' + quad(m * m, 2 * m * h, h * h))); }),
    G('fraction', function () { var k = rint(2, 12), m = rint(2, 5), b = nz(-9, 9), c = nz(-9, 9); while (b === c) c = nz(-9, 9); return mc(FG('\\frac{' + k + '}{' + lin(1, c) + '}', lin(m, b)) + 'Find $fg(x)$.', M('\\frac{' + k + '}{' + lin(m, b + c) + '}'), [M('\\frac{' + k * m + '}{' + lin(1, c) + '}' + sg(b)), M('\\frac{' + k + '}{' + lin(m, b) + '}'), M('\\frac{' + k + '}{' + lin(m, c) + '}')], 'Put all of $g(x)$ where $x$ was in $f$.'); }),
    G('repeat', function () { var a = rint(2, 5), b = nz(-7, 7), k = nz(-4, 5), u = a * k + b; return nm(FX(lin(a, b)) + '. Find $ff(' + k + ')$.', a * u + b, M('f(' + k + ') = ' + u) + ', then ' + M('f(' + u + ') = ' + (a * u + b))); }),
    G('order', function () { var a = rint(2, 9), b = rint(2, 9); return mc(FG('x + ' + a, tm(b, 'x')) + 'Find $gf(x)$.', M(lin(b, a * b)), [M(lin(b, a)), M(lin(b + 1, a)), M(tm(b, 'x^2') + ' + ' + a * b + 'x')], 'Do $f$ first, then multiply all of it by ' + M(String(b)) + '.'); }),
    S('order', mc('In $fg(x)$, which function do you use first?', '$g$', ['$f$', 'Both at the same time', 'It does not matter'], 'The letter next to the bracket works first.')),
    G('order', function () { var a = rint(2, 6), b = rint(1, 9); return mc(FG(tm(a, 'x'), 'x - ' + b) + 'Which is $fg(x)$?', M(a + '(x - ' + b + ')'), [M(a + 'x - ' + b), M(a + 'x(x - ' + b + ')'), M(a + 'x + x - ' + b)], '$g$ first, then $f$ multiplies the whole answer.'); })
  ] };

  /* ================= 3-2-T6 ================= */
  function P() { var p = 2 * nz(-5, 5), q = 2 * nz(-5, 5); while (Math.abs(q) === Math.abs(p)) q = 2 * nz(-5, 5); return { p: p, q: q }; }
  function tr(kind) {
    var P0 = P(), p = P0.p, q = P0.q, k = rint(2, 9), eq, x = p, y = q, why;
    if (kind === 'up') { eq = 'f(x) + ' + k; y = q + k; why = 'Outside the bracket: add ' + k + ' to $y$.'; }
    if (kind === 'down') { eq = 'f(x) - ' + k; y = q - k; why = 'Outside the bracket: take ' + k + ' from $y$.'; }
    if (kind === 'left') { eq = 'f(x + ' + k + ')'; x = p - k; why = '$+' + k + '$ inside moves LEFT ' + k + '.'; }
    if (kind === 'right') { eq = 'f(x - ' + k + ')'; x = p + k; why = '$-' + k + '$ inside moves RIGHT ' + k + '.'; }
    if (kind === 'stretchY') { eq = '2f(x)'; y = 2 * q; why = 'Outside: double $y$.'; }
    if (kind === 'stretchX') { eq = 'f(2x)'; x = p / 2; why = 'Inside: halve $x$.'; }
    if (kind === 'flipY') { eq = '-f(x)'; y = -q; why = 'The minus outside changes the sign of $y$.'; }
    if (kind === 'flipX') { eq = 'f(-x)'; x = -p; why = 'The minus inside changes the sign of $x$.'; }
    return mc('The curve $y = f(x)$ has a turning point at ' + pt(p, q) + '. Where is this point on ' + M('y = ' + eq) + '?', pt(x, y),
      [pt(2 * p - x, 2 * q - y), pt(p + (y - q), q + (x - p)), pt(p, q), pt(-p, -q), pt(q, p), pt(x, -y)], why);
  }
  B['3-2-T6'] = { title: 'Transformations of y = f(x)', items: [
    G('up-down', function () { return tr('up'); }),
    G('up-down', function () { return tr('down'); }),
    G('sideways', function () { return tr('left'); }),
    G('sideways', function () { return tr('right'); }),
    G('stretch', function () { return tr('stretchY'); }),
    G('stretch', function () { return tr('stretchX'); }),
    G('flip', function () { return tr('flipY'); }),
    G('flip', function () { return tr('flipX'); }),
    G('name-equation', function () { var a = P(), k = rint(2, 9), left = pick([true, false]); return mc('The maximum of $y = f(x)$ is at ' + pt(a.p, a.q) + '. A new curve has its maximum at ' + pt(left ? a.p - k : a.p + k, a.q) + '. What is its equation?', M('y = f(x ' + (left ? '+' : '-') + ' ' + k + ')'), [M('y = f(x ' + (left ? '-' : '+') + ' ' + k + ')'), M('y = f(x) + ' + k), M('y = f(x) - ' + k)], 'Only $x$ changed, so the change is inside, with the opposite sign.'); }),
    G('name-equation', function () { var a = P(), k = rint(2, 9), up = pick([true, false]); return mc('The minimum of $y = f(x)$ is at ' + pt(a.p, a.q) + '. A new curve has its minimum at ' + pt(a.p, up ? a.q + k : a.q - k) + '. What is its equation?', M('y = f(x) ' + (up ? '+' : '-') + ' ' + k), [M('y = f(x) ' + (up ? '-' : '+') + ' ' + k), M('y = f(x + ' + k + ')'), M('y = f(x - ' + k + ')')], 'Only $y$ changed, so the change is outside the bracket.'); }),
    S('flip', mc('$y = f(x)$ has a maximum. What does $y = -f(x)$ have at the same $x$ value?', 'A minimum', ['A maximum', 'No turning point', 'A point on the $x$-axis always'], 'The curve is turned upside down.'))
  ] };

  /* ================= 3-2-T7 ================= */
  function sq(p, q) { return quad(1, -2 * p, p * p + q); }
  function GX(s, dom) { return '$g(x) = ' + s + '$' + (dom ? ' with $' + dom + '$' : '') + '. '; }
  B['3-2-T7'] = { title: 'Range of a function', items: [
    G('min-value', function () { var p = nz(-6, 6), q = nz(-12, 12); return nm(GX(sq(p, q)) + 'What is the smallest value of $g(x)$?', q, 'Complete the square: ' + M('(x' + sg(-p) + ')^2' + sg(q)) + '.'); }),
    G('range', function () { var p = nz(-6, 6), q = nz(-12, 12); while (q === p) q = nz(-12, 12); return mc(GX(sq(p, q), 'x \\geqslant ' + p) + 'What is the range?', M('g(x) \\geqslant ' + q), [M('g(x) \\leqslant ' + q), M('g(x) \\geqslant ' + p), M('x \\geqslant ' + q), M('g(x) \\geqslant ' + (p * p + q))], M('g(x) = (x' + sg(-p) + ')^2' + sg(q)) + ', so the lowest value is ' + M(String(q)) + '.'); }),
    G('range', function () { var p = nz(-5, 5), q = nz(-9, 14); while (q === p) q = nz(-9, 14); return mc(GX(q + ' - (x' + sg(-p) + ')^2') + 'What is the range?', M('g(x) \\leqslant ' + q), [M('g(x) \\geqslant ' + q), M('g(x) \\leqslant ' + p), M('g(x) \\geqslant ' + p)], 'You take a square away, so the biggest value is ' + M(String(q)) + '.'); }),
    G('restricted', function () { var p = rint(-4, 4), q = rint(-9, 9), t = rint(2, 5), r = p + t; return mc(GX('(x' + sg(-p) + ')^2' + sg(q), 'x \\geqslant ' + r) + 'What is the range?', M('g(x) \\geqslant ' + (t * t + q)), [M('g(x) \\geqslant ' + q), M('g(x) \\geqslant ' + r), M('g(x) \\leqslant ' + (t * t + q)), M('g(x) \\geqslant ' + (t * t + q + 1))], 'The domain starts after the turning point, so use ' + M('g(' + r + ') = ' + (t * t + q)) + '.'); }),
    G('restricted', function () { var a = rint(2, 6), b = nz(-9, 9), k = nz(-4, 6); return mc(FX(lin(a, b)) + ' with ' + M('x \\gt ' + k) + '. What is the range?', M('f(x) \\gt ' + (a * k + b)), [M('f(x) \\lt ' + (a * k + b)), M('f(x) \\gt ' + k), M('f(x) \\gt ' + (a * k + b + a)), M('f(x) \\gt ' + (a * k + b + 1))], 'The line goes up, so start from ' + M('f(' + k + ') = ' + (a * k + b)) + '.'); }),
    G('turning', function () { var p = nz(-7, 7), q = nz(-9, 9); return nm(GX(sq(p, q)) + 'At which value of $x$ is $g(x)$ smallest?', p, 'The square ' + M('(x' + sg(-p) + ')^2') + ' is $0$ when ' + M('x = ' + p) + '.'); }),
    G('inverse-domain', function () { var p = nz(-6, 6), q = nz(-12, 12); while (q === p) q = nz(-12, 12); return mc(GX(sq(p, q), 'x \\geqslant ' + p) + 'What is the domain of $g^{-1}$?', M('x \\geqslant ' + q), [M('x \\geqslant ' + p), M('x \\leqslant ' + q), 'All values of $x$'], 'The domain of the inverse is the range of $g$.'); }),
    G('sign', function () { var p = rint(1, 8), q = rint(1, 12), plus = pick([true, false]); return mc(GX('(x - ' + p + ')^2 + ' + q, 'x ' + (plus ? '\\geqslant ' : '\\leqslant ') + p) + 'Which is $g^{-1}(x)$?', M(p + (plus ? ' + ' : ' - ') + '\\sqrt{x - ' + q + '}'), [M(p + (plus ? ' - ' : ' + ') + '\\sqrt{x - ' + q + '}'), M(p + ' \\pm \\sqrt{x - ' + q + '}'), M(p + (plus ? ' + ' : ' - ') + '\\sqrt{x + ' + q + '}')], 'The domain says ' + M('x ' + (plus ? '\\geqslant ' : '\\leqslant ') + p) + ', so take the ' + (plus ? 'plus' : 'minus') + ' root.'); }),
    G('min-value', function () { var p = nz(-5, 5), q = rint(-5, 15); return nm(GX(quad(-1, 2 * p, q - p * p)) + 'What is the biggest value of $g(x)$?', q, 'Write it as ' + M(q + ' - (x' + sg(-p) + ')^2') + '.'); }),
    S('sign', mc('What is the range of a function?', 'All the values that come out', ['All the values that go in', 'The biggest input minus the smallest input', 'The values that are not allowed'], 'Domain is inputs. Range is outputs.'))
  ] };

  /* ================= 3-2-T8 ================= */
  function iq() { var p = nz(-7, 7), q = nz(-12, 12); while (Math.abs(q) === Math.abs(p)) q = nz(-12, 12); return { p: p, q: q }; }
  function inv(p, s, q) { return M(p + ' ' + s + ' \\sqrt{x' + sg(-q) + '}'); }
  function invQ(plus) {
    var k = iq(), s = plus ? '+' : '-', o = plus ? '-' : '+';
    return mc(FX(sq(k.p, k.q)) + ' with ' + M('x ' + (plus ? '\\geqslant ' : '\\leqslant ') + k.p) + '. ' + INV, inv(k.p, s, k.q), [inv(k.p, o, k.q), inv(k.p, s, -k.q), inv(-k.p, s, k.q)],
      M('y = (x' + sg(-k.p) + ')^2' + sg(k.q)) + '. Undo it and take the ' + (plus ? 'plus' : 'minus') + ' root.');
  }
  B['3-2-T8'] = { title: 'Inverse of a quadratic', items: [
    G('complete-square', function () { var k = iq(), f = function (a, b) { return M('(x' + sg(-a) + ')^2' + sg(b)); }; return mc('Write ' + M(sq(k.p, k.q)) + ' in completed square form.', f(k.p, k.q), [f(-k.p, k.q), f(k.p, k.p * k.p + k.q), f(k.p, -k.q), f(-k.p, -k.q)], 'Halve ' + M(String(-2 * k.p)) + ', then fix the number: ' + M((k.p * k.p + k.q) + ' - ' + k.p * k.p + ' = ' + k.q)); }),
    G('complete-square', function () { var k = iq(); return nm(M(sq(k.p, k.q) + ' = (x' + sg(-k.p) + ')^2 + c') + '. Find $c$.', k.q, M((k.p * k.p + k.q) + ' - ' + k.p * k.p + ' = ' + k.q)); }),
    G('inverse', function () { return invQ(true); }),
    G('inverse', function () { return invQ(false); }),
    G('value', function () { var k = iq(), t = rint(1, 6), plus = pick([true, false]), x = plus ? k.p + t : k.p - t, y = t * t + k.q; return nm(FX(sq(k.p, k.q)) + ' with ' + M('x ' + (plus ? '\\geqslant ' : '\\leqslant ') + k.p) + '. Find $f^{-1}(' + y + ')$.', x, 'Solve ' + M('(x' + sg(-k.p) + ')^2 = ' + t * t) + ' and keep the root in the domain: ' + M('x = ' + x) + '.'); }),
    G('inverse-domain', function () { var k = iq(); return mc(FX(sq(k.p, k.q)) + ' with ' + M('x \\leqslant ' + k.p) + '. What is the domain of $f^{-1}$?', M('x \\geqslant ' + k.q), [M('x \\leqslant ' + k.q), M('x \\leqslant ' + k.p), M('x \\geqslant ' + k.p)], 'The domain of the inverse is the range of $f$.'); }),
    G('sign', function () { var p = rint(2, 9), plus = pick([true, false]); return mc('You have ' + M('(x - ' + p + ')^2 = y + 3') + ' and ' + M('x ' + (plus ? '\\geqslant ' : '\\leqslant ') + p) + '. Which line is right?', M('x - ' + p + ' = ' + (plus ? '' : '-') + '\\sqrt{y + 3}'), [M('x - ' + p + ' = ' + (plus ? '-' : '') + '\\sqrt{y + 3}'), M('x - ' + p + ' = \\pm\\sqrt{y + 3}'), M('x + ' + p + ' = ' + (plus ? '' : '-') + '\\sqrt{y + 3}')], 'The domain tells you if ' + M('x - ' + p) + ' is positive or negative.'); }),
    G('sign', function () { var k = iq(); return mc(FX('(x' + sg(-k.p) + ')^2' + sg(k.q)) + '. Which domain gives $f^{-1}(x) = ' + k.p + ' - \\sqrt{x' + sg(-k.q) + '}$?', M('x \\leqslant ' + k.p), [M('x \\geqslant ' + k.p), M('x \\geqslant ' + k.q), M('x \\leqslant ' + k.q)], 'The minus root gives values no bigger than ' + M(String(k.p)) + '.'); }),
    G('value', function () { var k = iq(), t = rint(2, 6), a = k.p + t; return nm(FX(sq(k.p, k.q)) + ' with ' + M('x \\geqslant ' + k.p) + '. $f(' + a + ') = b$. Find $f^{-1}(b)$.', a, 'The inverse undoes $f$, so you get back ' + M(String(a)) + '.'); }),
    S('inverse', mc('Why must an inverse not keep the $\\pm$ sign?', 'A function gives only one answer for each input', ['Square roots are never negative numbers in maths', 'The $\\pm$ sign means zero', 'The answer must always be positive'], 'The domain tells you which one sign to keep.'))
  ] };

  /* ================= 3-2-T9 ================= */
  B['3-2-T9'] = { title: 'Solve an equation involving f and g', items: [
    G('composite', function () { var a = rint(2, 6), b = nz(-9, 9), c = rint(2, 6), d = nz(-9, 9), k = nz(-6, 8), v = a * (c * k + d) + b; return nm(FG(lin(a, b), lin(c, d)) + 'Solve $fg(x) = ' + v + '$.', k, M('fg(x) = ' + lin(a * c, a * d + b)) + ', so ' + M('x = ' + k) + '.'); }),
    G('composite', function () { var a = rint(2, 6), b = nz(-9, 9), c = rint(2, 6), d = nz(-9, 9), k = nz(-6, 8), v = c * (a * k + b) + d; return nm(FG(lin(a, b), lin(c, d)) + 'Solve $gf(x) = ' + v + '$.', k, M('gf(x) = ' + lin(a * c, c * b + d)) + ', so ' + M('x = ' + k) + '.'); }),
    G('fraction', function () { var m = rint(2, 5), b = nz(-9, 9), den = nz(-5, 5), v = nz(-6, 6), k = rint(1, 6), top = v * den, c = den - m * k - b; return nm(FG('\\frac{' + top + '}{x' + sg(c) + '}', lin(m, b)) + 'Solve $fg(x) = ' + v + '$.', k, M('\\frac{' + top + '}{' + lin(m, b + c) + '} = ' + v) + ', so ' + M(lin(m, b + c) + ' = ' + den) + '.'); }),
    G('inverse', function () { var a = rint(2, 7), k = nz(-6, 6), b = k * (1 - a); return nm(FX(lin(a, b)) + '. Solve $f(x) = f^{-1}(x)$.', k, 'Here ' + M('f(x) = f^{-1}(x)') + ' happens when ' + M('f(x) = x') + ': ' + M(lin(a, b) + ' = x') + '.'); }),
    G('inverse', function () { var a = rint(2, 7), b = nz(-9, 9), v = nz(-8, 8); return nm(FX(lin(a, b)) + '. Solve $f^{-1}(x) = ' + v + '$.', a * v + b, 'If ' + M('f^{-1}(x) = ' + v) + ' then ' + M('x = f(' + v + ') = ' + (a * v + b))); }),
    G('quadratic', function () { var h = nz(-6, 6), r = rint(Math.abs(h) + 1, 12); return nm(FG('x^2', lin(1, h)) + 'Solve $fg(x) = ' + r * r + '$. Give the positive solution.', r - h, M('(' + lin(1, h) + ')^2 = ' + r * r) + ', so ' + M(lin(1, h) + ' = \\pm ' + r) + '. The positive $x$ is ' + M(String(r - h)) + '.'); }),
    G('quadratic', function () { var h = nz(-6, 6), r = rint(2, 9); while (r === Math.abs(h)) r++; function two(a, b) { return M('x = ' + a) + ' or ' + M('x = ' + b); } return mc(FG('x^2', lin(1, h)) + 'Solve $fg(x) = ' + r * r + '$.', two(r - h, -r - h), [two(r + h, -r + h), M('x = ' + (r - h)) + ' only', two(r, -r)], M(lin(1, h) + ' = ' + r) + ' or ' + M(lin(1, h) + ' = -' + r)); }),
    G('equal', function () { var a = rint(4, 9), c = rint(2, a - 1), k = nz(-6, 8), b = nz(-9, 9), d = a * k + b - c * k; return nm(FG(lin(a, b), lin(c, d)) + 'Solve $f(x) = g(x)$.', k, M(lin(a, b) + ' = ' + lin(c, d)) + ', so ' + M('x = ' + k) + '.'); }),
    G('setup', function () { var a = rint(2, 6), b = rint(1, 9), c = rint(2, 6), d = rint(1, 9), v = rint(10, 60); return mc(FG(lin(a, -b), lin(c, d)) + 'Which equation means $fg(k) = ' + v + '$?', M(a + '(' + lin(c, d, 'k') + ') - ' + b + ' = ' + v), [M(c + '(' + lin(a, -b, 'k') + ') + ' + d + ' = ' + v), M('(' + lin(a, -b, 'k') + ')(' + lin(c, d, 'k') + ') = ' + v), M(a * c + 'k + ' + d + ' - ' + b + ' = ' + v)], 'Do $g$ first, then put all of it into $f$.'); }),
    S('setup', mc('To solve $fg(x) = 5$, what do you do first?', 'Write out $fg(x)$, with $g$ inside $f$', ['Multiply $f(x)$ by $g(x)$', 'Put $x = 5$ into $f$', 'Add $f(x)$ and $g(x)$'], 'Build the composite, then set it equal to $5$.'))
  ] };

  /* ================= 3-2-T10 ================= */
  function move(kind) {
    var a = P(), p = a.p, q = a.q, c = rint(2, 9), k = rint(2, 9), eq, x, y, why, fn = 'f';
    if (kind === 0) { eq = 'f(x - ' + c + ') + ' + k; x = p + c; y = q + k; why = 'Right ' + c + ', up ' + k + '.'; }
    if (kind === 1) { eq = 'f(x + ' + c + ') - ' + k; x = p - c; y = q - k; why = 'Left ' + c + ', down ' + k + '.'; }
    if (kind === 2) { eq = 'f(\\frac{x}{2}) - ' + k; x = 2 * p; y = q - k; why = 'Inside: double $x$. Outside: take ' + k + ' from $y$.'; }
    if (kind === 3) { eq = 'f(2x) + ' + k; x = p / 2; y = q + k; why = 'Inside: halve $x$. Outside: add ' + k + ' to $y$.'; }
    if (kind === 4) { fn = 'g'; eq = '-g(x - ' + c + ')'; x = p + c; y = -q; why = 'Right ' + c + '. The minus outside flips $y$.'; }
    if (kind === 5) { fn = 'g'; eq = 'g(-x) + ' + k; x = -p; y = q + k; why = 'The minus inside flips $x$. Then up ' + k + '.'; }
    if (kind === 6) { fn = 'g'; eq = '3g(x + ' + c + ')'; x = p - c; y = 3 * q; why = 'Left ' + c + '. Then multiply $y$ by $3$.'; }
    return { p: p, q: q, x: x, y: y, why: why, eq: eq, fn: fn };
  }
  function mq(kinds) {
    var m = move(pick(kinds));
    return mc('The point ' + pt(m.p, m.q) + ' is on $y = ' + m.fn + '(x)$. Where does it move to on ' + M('y = ' + m.eq) + '?', pt(m.x, m.y),
      [pt(2 * m.p - m.x, m.y), pt(m.x, m.q), pt(m.p, m.y), pt(2 * m.p - m.x, 2 * m.q - m.y), pt(m.y, m.x)], m.why);
  }
  B['3-2-T10'] = { title: 'Functions combined with a curve or line', items: [
    G('shift', function () { return mq([0]); }),
    G('shift', function () { return mq([1]); }),
    G('stretch', function () { return mq([2]); }),
    G('stretch', function () { return mq([3]); }),
    G('flip', function () { return mq([4]); }),
    G('flip', function () { return mq([5]); }),
    G('flip', function () { return mq([6]); }),
    G('one-coordinate', function () { var m = move(rint(0, 6)), wantX = pick([true, false]); return nm('The point ' + pt(m.p, m.q) + ' is on $y = ' + m.fn + '(x)$. It moves to a point on ' + M('y = ' + m.eq) + '. What is the $' + (wantX ? 'x' : 'y') + '$-coordinate of the new point?', wantX ? m.x : m.y, m.why + ' The new point is ' + pt(m.x, m.y) + '.'); }),
    G('reverse', function () { var m = move(rint(0, 3)); return mc('A point on ' + M('y = ' + m.eq) + ' is ' + pt(m.x, m.y) + '. It came from which point on $y = f(x)$?', pt(m.p, m.q), [pt(2 * m.x - m.p, 2 * m.y - m.q), pt(m.x, m.q), pt(m.p, m.y), pt(m.x, m.y)], 'Undo each change. The first point was ' + pt(m.p, m.q) + '.'); }),
    G('line', function () { var a = rint(2, 5), b = nz(-8, 8), c = rint(2, 6); return mc('The line $y = f(x)$ is $y = ' + lin(a, b) + '$. What is the line $y = f(x - ' + c + ')$?', M('y = ' + lin(a, b - a * c)), [M('y = ' + lin(a, b + a * c)), M('y = ' + lin(a, b - c)), M('y = ' + lin(a, b + c))], 'Replace $x$ with $(x - ' + c + ')$: ' + M(a + '(x - ' + c + ')' + sg(b))); }),
    S('one-coordinate', mc('For $y = f(x) - 3$, which coordinate of each point changes?', 'Only $y$', ['Only $x$', 'Both $x$ and $y$', 'Neither one'], 'The $-3$ is outside the bracket, so only $y$ changes.'))
  ] };

  /* ================= 3-3-T1 ================= */
  function ends() { var a = nz(-9, 9), b = nz(-9, 9), c = nz(-9, 9), d = nz(-9, 9); while (a === c) c = nz(-9, 9); while (b === d) d = nz(-9, 9); return { a: a, b: b, c: c, d: d }; }
  function AB(e) { return '$A$ is ' + pt(e.a, e.b) + ' and $B$ is ' + pt(e.c, e.d) + '. '; }
  B['3-3-T1'] = { title: 'Midpoint of a line segment', items: [
    G('midpoint', function () { var e = ends(), x = (e.a + e.c) / 2, y = (e.b + e.d) / 2; return mc(AB(e) + 'Find the midpoint of $AB$.', pt(x, y), [pt((e.c - e.a) / 2, (e.d - e.b) / 2), pt(e.a + e.c, e.b + e.d), pt(y, x), pt((e.a + e.b) / 2, (e.c + e.d) / 2), pt(x + 1, y), pt(x, y + 1)], 'Add and halve: ' + M('x = ' + clean(x)) + ', ' + M('y = ' + clean(y)) + '.'); }),
    G('one-coordinate', function () { var e = ends(); return nm(AB(e) + 'Find the $x$-coordinate of the midpoint of $AB$.', (e.a + e.c) / 2, M('\\frac{' + e.a + ' + ' + br(e.c) + '}{2} = ' + clean((e.a + e.c) / 2))); }),
    G('one-coordinate', function () { var e = ends(); return nm(AB(e) + 'Find the $y$-coordinate of the midpoint of $AB$.', (e.b + e.d) / 2, M('\\frac{' + e.b + ' + ' + br(e.d) + '}{2} = ' + clean((e.b + e.d) / 2))); }),
    G('other-end', function () { var e = ends(), x = 2 * e.c - e.a, y = 2 * e.d - e.b; return mc('$M$ ' + pt(e.c, e.d) + ' is the midpoint of $AB$. $A$ is ' + pt(e.a, e.b) + '. Find $B$.', pt(x, y), [pt((e.a + e.c) / 2, (e.b + e.d) / 2), pt(2 * e.a - e.c, 2 * e.b - e.d), pt(e.c - e.a, e.d - e.b), pt(y, x), pt(x + 1, y), pt(x, y + 1)], 'Double $M$, then take away $A$.'); }),
    G('other-end', function () { var a = nz(-9, 9), m = nz(-9, 9); return nm('$M$ is the midpoint of $AB$. The $x$-coordinate of $A$ is $' + a + '$ and of $M$ is $' + m + '$. Find the $x$-coordinate of $B$.', 2 * m - a, M('2 \\times ' + br(m) + ' - ' + br(a) + ' = ' + (2 * m - a))); }),
    G('unknown', function () { var a = nz(-9, 9), m = nz(-9, 9), y = rint(1, 9); return nm('The midpoint of $(' + a + ', 1)$ and $(k, ' + y + ')$ has $x$-coordinate $' + m + '$. Find $k$.', 2 * m - a, M('\\frac{' + a + ' + k}{2} = ' + m) + ', so ' + M('k = ' + (2 * m - a)) + '.'); }),
    G('circle', function () { var e = ends(), x = (e.a + e.c) / 2, y = (e.b + e.d) / 2; return mc('$AB$ is a diameter of a circle. ' + AB(e) + 'Where is the centre?', pt(x, y), [pt((e.a - e.c) / 2, (e.b - e.d) / 2), pt(e.a + e.c, e.b + e.d), pt(y, x), pt(x + 1, y), pt(x, y + 1)], 'The centre is the midpoint of the diameter.'); }),
    G('midpoint', function () { var k = rint(2, 9), j = rint(2, 9); return mc('Find the midpoint of $(-' + k + ', ' + j + ')$ and $(' + k + ', -' + j + ')$.', pt(0, 0), [pt(k, j), pt(-k, j), pt(k, -j)], 'Each pair of numbers adds to $0$.'); }),
    S('method', mc('How do you find the $x$-coordinate of a midpoint?', 'Add the two $x$ values, then divide by $2$', ['Take away the two $x$ values', 'Add the $x$ value and the $y$ value, then halve', 'Multiply the two $x$ values'], 'The midpoint is the average of the two ends.')),
    G('unknown', function () { var p = rint(1, 9), h = rint(1, 6); return nm('The points $(2, p)$ and $(8, ' + (p + 2 * h) + ')$ have midpoint $(5, ' + (p + h) + ')$. Find $p$.', p, M('\\frac{p + ' + (p + 2 * h) + '}{2} = ' + (p + h)) + ', so ' + M('p = ' + p) + '.'); })
  ] };

  /* ================= 3-3-T2 ================= */
  function lineSeg(g, m, c, x0, x1, y0, y1) {
    var pts = [];
    [x0, x1].forEach(function (x) { var y = m * x + c; if (y >= y0 && y <= y1) pts.push([x, y]); });
    if (m !== 0) [y0, y1].forEach(function (y) { var x = (y - c) / m; if (x > x0 && x < x1) pts.push([x, y]); });
    return g.line(pts[0][0], pts[0][1], pts[1][0], pts[1][1], '#E4464F', 2.5);
  }
  B['3-3-T2'] = { title: 'Draw a straight-line graph from its equation', items: [
    G('table', function () { var m = nz(-5, 5), c = nz(-7, 7), x = -rint(1, 4); return nm('For the graph of ' + M('y = ' + lin(m, c)) + ', find $y$ when $x = ' + x + '$.', m * x + c, M(m + ' \\times (' + x + ')' + sg(c) + ' = ' + (m * x + c))); }),
    G('table', function () { var m = nz(-5, 5), c = nz(-7, 7), a = -rint(1, 3), b = rint(2, 4); function row(f) { return lst([a, 0, b].map(f)); } return mc('Which $y$ values go with $x = ' + a + ',\\ 0,\\ ' + b + '$ on ' + M('y = ' + lin(m, c)) + '?', row(function (x) { return m * x + c; }), [row(function (x) { return m * Math.abs(x) + c; }), row(function (x) { return m * x; }), row(function (x) { return m * x - c; }), row(function (x) { return c * x + m; })], 'Put each $x$ into the equation.'); }),
    G('point-on-line', function () { var m = nz(-4, 4), c = nz(-6, 6), x = nz(-4, 4), y = m * x + c; return mc('Which point is on the line ' + M('y = ' + lin(m, c)) + '?', pt(x, y), [pt(x, y + 1), pt(x, m * x - c), pt(x, -y), pt(x, y - 2), pt(x + 1, y)], M('x = ' + x) + ' gives ' + M('y = ' + y) + '.'); }),
    G('crossing', function () { var m = nz(-5, 5), c = nz(-8, 8); return nm('At what height does the line ' + M('y = ' + lin(m, c)) + ' cross the $y$-axis?', c, 'Put $x = 0$, so ' + M('y = ' + c) + '.'); }),
    G('crossing', function () { var m = nz(-5, 5), x = nz(-6, 6), c = -m * x; return nm('At what value of $x$ does the line ' + M('y = ' + lin(m, c)) + ' cross the $x$-axis?', x, 'Put $y = 0$: ' + M(lin(m, c) + ' = 0') + ', so ' + M('x = ' + x) + '.'); }),
    G('which-graph', function () {
      var m = pick([1, 2]), c = nz(-2, 2);
      var opts = [[m, c], [-m, c], [m, -c], [-m, -c]], names = ['A', 'B', 'C', 'D'], order = [0, 1, 2, 3].sort(function () { return Math.random() - 0.5; });
      var right = names[order.indexOf(0)];
      var figs = order.map(function (k, i) {
        return '<figure style="display:inline-block;margin:4px;text-align:center"><figcaption>Graph ' + names[i] + '</figcaption>' + grid(-3, 3, -4, 4, function (g) { return lineSeg(g, opts[k][0], opts[k][1], -3, 3, -4, 4); }) + '</figure>';
      }).join('');
      return mc('Which graph shows ' + M('y = ' + lin(m, c)) + '?', right, names, 'It crosses the $y$-axis at ' + M(String(c)) + ' and goes ' + (m > 0 ? 'uphill.' : 'downhill.'), { svg: figs });
    }),
    G('which-wrong', function () { var m = nz(-4, 4), c = nz(-6, 6), bad = rint(0, 3), xs = [-2, -1, 1, 3], pts = xs.map(function (x, i) { return pt(x, m * x + c + (i === bad ? 2 : 0)); }); return mc('Sam plots four points for ' + M('y = ' + lin(m, c)) + '. One point is wrong. Which one?', pts[bad], pts.filter(function (_, i) { return i !== bad; }), 'At ' + M('x = ' + xs[bad]) + ' the right value is ' + M('y = ' + (m * xs[bad] + c)) + '.'); }),
    G('range', function () { var m = nz(-4, 4), c = nz(-6, 6), a = -rint(1, 4), b = rint(2, 5); return mc('You draw ' + M('y = ' + lin(m, c)) + ' for values of $x$ from $' + a + '$ to $' + b + '$. What are the two end points of your line?', pt(a, m * a + c) + ' and ' + pt(b, m * b + c), [pt(0, c) + ' and ' + pt(b, m * b + c), pt(a, m * -a + c) + ' and ' + pt(b, m * b + c), pt(a, m * a) + ' and ' + pt(b, m * b)], 'Put the two ends of the range into the equation.'); }),
    S('range', mc('A table gives three points for a straight line, but they are not in a straight line. What should you do?', 'Check the sums again', ['Draw a curve through them', 'Join only the two closest points', 'Draw two different lines'], 'A wrong point means a wrong sum.')),
    G('which-wrong', function () { var c = rint(2, 6), m = rint(2, 5), x = -rint(2, 4); return nm('On ' + M('y = ' + c + ' - ' + m + 'x') + ', find $y$ when $x = ' + x + '$.', c - m * x, 'A minus times a minus is plus: ' + M(c + ' + ' + (-m * x) + ' = ' + (c - m * x))); })
  ] };

  /* ================= 3-3-T3 ================= */
  function std() { var b = pick([2, 4, 5, -2]), m = nz(-12, 12) / 2; if (m * b !== Math.round(m * b)) m = m * 2; var c = nz(-6, 6); return { b: b, A: -m * b, C: c * b, m: m, c: c }; }
  function ax(k) { return tm(k.b, 'y') + (k.A > 0 ? ' + ' : ' - ') + tm(Math.abs(k.A), 'x') + ' = ' + k.C; }
  B['3-3-T3'] = { title: 'Find the gradient from an equation', items: [
    G('direct', function () { var m = nz(-9, 9), c = nz(-9, 9); return nm('What is the gradient of the line ' + M('y = ' + c + (m > 0 ? ' + ' : ' - ') + tm(Math.abs(m), 'x')) + '?', m, 'The gradient is the number in front of $x$, with its sign: ' + M(String(m)) + '.'); }),
    G('rearrange', function () { var k = std(); return nm('Find the gradient of the line ' + M(ax(k)) + '.', k.m, 'Make $y$ alone: ' + M('y = ' + lin(k.m, k.c)) + '.'); }),
    G('rearrange', function () { var k = std(); return nm('Find the gradient of the line ' + M(ax(k)) + '. Give your answer as a number.', k.m, 'Move the $x$ term and divide every term by ' + M(String(k.b)) + ': ' + M('y = ' + lin(k.m, k.c)) + '.'); }),
    G('intercept', function () { var k = std(); return mc('Where does the line ' + M(ax(k)) + ' cross the $y$-axis?', pt(0, k.c), [pt(k.c, 0), pt(0, k.C), pt(0, -k.c)], 'Put $x = 0$: ' + M(tm(k.b, 'y') + ' = ' + k.C) + ', so ' + M('y = ' + k.c) + '.'); }),
    G('intercept', function () { var k = std(); return nm('The line ' + M(ax(k)) + ' is written as $y = mx + c$. Find $c$.', k.c, M('c = ' + k.C + ' \\div ' + br(k.b) + ' = ' + k.c)); }),
    G('form', function () { var k = std(); return mc('Write ' + M(ax(k)) + ' in the form $y = mx + c$.', M('y = ' + lin(k.m, k.c)), [M('y = ' + lin(-k.m, k.c)), M('y = ' + lin(k.m, k.C)), M('y = ' + lin(-k.A, k.c)), M('y = ' + lin(k.m, -k.c))], 'Move the $x$ term across, then divide every term by ' + M(String(k.b)) + '.'); }),
    G('x-minus-y', function () { var m = nz(-8, 8), c = nz(-9, 9); return nm('Find the gradient of ' + M((m > 0 ? tm(m, 'x') + ' - y' : tm(-m, 'x') + ' + y') + ' = ' + (m > 0 ? -c : c)) + '.', m, M('y = ' + lin(m, c)) + ', so the gradient is ' + M(String(m)) + '.'); }),
    G('direct', function () { var d = pick([2, 4, 5]), c = nz(-9, 9); return nm('What is the gradient of ' + M('y = \\frac{x}{' + d + '}' + sg(c)) + '? Give a decimal.', 1 / d, M('\\frac{x}{' + d + '}') + ' means ' + M('\\frac{1}{' + d + '}x') + ', so the gradient is ' + M(String(1 / d)) + '.'); }),
    S('form', mc('What is the gradient of $2y + 7x = 10$?', '$-3.5$', ['$7$', '$-7$', '$3.5$'], '$y = 5 - 3.5x$, so the gradient is $-3.5$.')),
    G('form', function () { var a = rint(2, 9), c = nz(-9, 9); return mc('Which line has gradient $' + a + '$?', M('y - ' + a + 'x = ' + c), [M('y + ' + a + 'x = ' + c), M(a + 'y - x = ' + c), M('x - ' + a + 'y = ' + c)], M('y = ' + lin(a, c)) + ' after moving the $x$ term.'); })
  ] };

  /* ================= 3-3-T4 ================= */
  function gl(neg) {
    var opt = pick([[1, 1], [2, 1], [3, 1], [1, 2], [3, 2]]), up = opt[0], al = opt[1], sgn = neg === undefined ? pick([1, -1]) : neg ? -1 : 1, c = nz(-2, 2), m = sgn * up / al;
    var svg = grid(-4, 4, -6, 6, function (g) { return lineSeg(g, m, c, -4, 4, -6, 6); });
    return { m: m, c: c, mt: fr(sgn * up, al), up: sgn * up, al: al, svg: svg };
  }
  function eq(mt, c) { return M('y = ' + (mt === '1' ? '' : mt === '-1' ? '-' : mt) + 'x' + sg(c)); }
  var LG = 'Line $L$ is drawn on the grid. ';
  B['3-3-T4'] = { title: 'Find the equation of a line drawn on a grid', items: [
    G('intercept', function () { var k = gl(); return nm(LG + 'Where does $L$ cross the $y$-axis? Give the height.', k.c, 'The line crosses the $y$-axis at ' + M(String(k.c)) + '.', { svg: k.svg }); }),
    G('gradient', function () { var k = gl(false); return nm(LG + 'Find the gradient of $L$.', k.m, 'Go ' + M(String(k.al)) + ' along and ' + M(String(k.up)) + ' up: gradient ' + M(String(k.m)) + '.', { svg: k.svg }); }),
    G('gradient', function () { var k = gl(true); return nm(LG + 'Find the gradient of $L$.', k.m, 'Go ' + M(String(k.al)) + ' along and ' + M(String(-k.up)) + ' down: gradient ' + M(String(k.m)) + '.', { svg: k.svg }); }),
    G('equation', function () { var k = gl(); return mc(LG + 'Find the equation of $L$.', eq(k.mt, k.c), [eq(fr(-k.up, k.al), k.c), eq(k.mt, -k.c), eq(fr(k.c, 1), k.up), eq(fr(k.al * (k.up < 0 ? -1 : 1), Math.abs(k.up)), k.c), eq(fr(-k.up, k.al), -k.c)], M('c = ' + k.c) + ' and ' + M('m = ' + k.mt) + '.', { svg: k.svg }); }),
    G('two-points', function () { var m = nz(-5, 5), c = nz(-7, 7), x = rint(1, 4); return mc('A line goes through ' + pt(0, c) + ' and ' + pt(x, m * x + c) + '. What is its equation?', eq(String(m), c), [eq(String(-m), c), eq(String(m), -c), eq(String(c), m), eq(fr(1, m), c), eq(String(m), c + 1)], M('m = \\frac{' + m * x + '}{' + x + '} = ' + m) + ' and ' + M('c = ' + c) + '.'); }),
    G('two-points', function () { var m = nz(-5, 5), a = -rint(1, 4), b = rint(1, 4), c = nz(-6, 6); return nm('A line goes through ' + pt(a, m * a + c) + ' and ' + pt(b, m * b + c) + '. Find its gradient.', m, M('\\frac{' + (m * b + c) + ' - ' + br(m * a + c) + '}{' + b + ' - ' + br(a) + '} = ' + m)); }),
    G('use-equation', function () { var k = gl(), x = k.al * rint(5, 9); return nm(LG + 'The line goes on past the grid. Find $y$ on $L$ when $x = ' + x + '$.', k.m * x + k.c, 'The equation is ' + eq(k.mt, k.c) + '. Put ' + M('x = ' + x) + '.', { svg: k.svg }); }),
    S('gradient', mc('A line goes downhill from left to right. What is true about its gradient?', 'It is negative', ['It is positive', 'It is zero', 'It is always $-1$'], 'Downhill means $y$ gets smaller as $x$ gets bigger.')),
    S('gradient', mc('How do you work out a gradient?', 'Change in $y$ divided by change in $x$', ['Change in $x$ divided by change in $y$', 'Change in $y$ times change in $x$', 'Change in $x$ take away change in $y$'], 'Up divided by along.')),
    S('equation', mc('The gradient of $L$ is $1.5$ and it crosses the $y$-axis at $-1$. Which is the full equation?', '$y = 1.5x - 1$', ['$1.5x - 1$', '$L = 1.5x - 1$', '$y = -x + 1.5$'], 'The answer must start with $y =$.'))
  ] };
})();
