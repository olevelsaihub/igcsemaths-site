/* Group G07 mastery bank: straight lines and graphs, calculus, angles in triangles and polygons. Original questions, not copied from past papers. */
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
  /* poly([[3,2],[-1,1],[4,0]], 'x') gives "3x^2 - x + 4" */
  function poly(terms, v) {
    var s = '';
    v = v || 'x';
    terms.forEach(function (t) {
      var a = clean(t[0]), p = t[1], body;
      if (!a) return;
      var m = Math.abs(a);
      body = p === 0 ? String(m) : (m === 1 ? '' : m) + v + (p === 1 ? '' : '^{' + p + '}');
      s += s ? (a < 0 ? ' - ' : ' + ') + body : (a < 0 ? '-' : '') + body;
    });
    return s || '0';
  }
  function lin(m, c) { return poly([[m, 1], [c, 0]]); }
  function line(m, c) { return 'y = ' + lin(m, c); }
  function M(s) { return '$' + s + '$'; }
  function pt(x, y) { return M('(' + clean(x) + ', ' + clean(y) + ')'); }
  function mc(q, right, wrongs, why, extra) {
    var opts = [right], k;
    wrongs.forEach(function (w) { if (opts.length < 4 && opts.indexOf(w) < 0) opts.push(w); });
    if (opts.length !== 4) throw new Error('need 4 options: ' + q + ' ' + opts.join(' | '));
    var o = { kind: 'mcq', q: q, options: opts, answer: 0, why: why };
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
  var DEG = '^\\circ';

  /* ---------- graph drawing: curves is a list of {f, a, b, col}; points is a list of [x, y, label] ---------- */
  function plot(o) {
    var W = o.w || 320, H = o.h || 260, p = 28, x0 = o.x0, x1 = o.x1, y0 = o.y0, y1 = o.y1, i, s;
    function X(x) { return clean(Math.round((p + (x - x0) / (x1 - x0) * (W - 2 * p)) * 10) / 10); }
    function Y(y) { return clean(Math.round((H - p - (y - y0) / (y1 - y0) * (H - 2 * p)) * 10) / 10); }
    function ln(a, b, c, d, col, wd) { return '<line x1="' + X(a) + '" y1="' + Y(b) + '" x2="' + X(c) + '" y2="' + Y(d) + '" stroke="' + col + '" stroke-width="' + wd + '"/>'; }
    function tx(x, y, t, dx, dy, col) { return '<text x="' + clean(X(x) + (dx || 0)) + '" y="' + clean(Y(y) + (dy || 0)) + '" font-size="11" text-anchor="middle" fill="' + (col || '#3B465A') + '">' + t + '</text>'; }
    s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" style="max-width:100%;height:auto;background:#fff" role="img" aria-label="Graph">';
    var xs = o.xs || 1, ys = o.ys || 1, ax = y0 <= 0 && y1 >= 0 ? 0 : y0, ay = x0 <= 0 && x1 >= 0 ? 0 : x0;
    if (!o.bare) {
      for (i = x0; i <= x1 + 1e-9; i += xs) s += ln(i, y0, i, y1, '#d8dbe2', 1);
      for (i = y0; i <= y1 + 1e-9; i += ys) s += ln(x0, i, x1, i, '#d8dbe2', 1);
    }
    s += ln(x0, ax, x1, ax, '#3B465A', 1.5) + ln(ay, y0, ay, y1, '#3B465A', 1.5);
    if (!o.bare) {
      for (i = x0; i <= x1 + 1e-9; i += xs) if (clean(i) !== ay) s += tx(i, ax, clean(i), 0, 13);
      for (i = y0; i <= y1 + 1e-9; i += ys) if (clean(i) !== ax) s += tx(ay, i, clean(i), -11, 4);
    }
    s += tx(x1, ax, 'x', 12, 4) + tx(ay, y1, 'y', 0, -7) + tx(ay, ax, 'O', -8, 13);
    o.curves.forEach(function (c) {
      var a = c.a === undefined ? x0 : c.a, b = c.b === undefined ? x1 : c.b, run = [], n;
      function flush() { if (run.length > 1) s += '<polyline points="' + run.join(' ') + '" fill="none" stroke="' + (c.col || '#E4464F') + '" stroke-width="2.2"/>'; run = []; }
      for (n = 0; n <= 240; n++) {
        var x = a + (b - a) * n / 240, y = c.f(x);
        if (isFinite(y) && y >= y0 - 1e-9 && y <= y1 + 1e-9) run.push(X(x) + ',' + Y(y)); else flush();
      }
      flush();
    });
    (o.points || []).forEach(function (q) {
      s += '<circle cx="' + X(q[0]) + '" cy="' + Y(q[1]) + '" r="3.5" fill="#3B465A"/>';
      if (q[2]) s += tx(q[0], q[1], q[2], 9, -7);
    });
    return s + '</svg>';
  }

  /* ================= 3-3-T5 line through two points ================= */
  function twoPts() {
    var m = pick([-4, -3, -2, 2, 3, 4]), c = nz(-8, 8), x1 = rint(-4, 2), x2 = x1 + rint(2, 5);
    if (c === m || c === -m) c += c > 0 ? 3 : -3;
    return { m: m, c: c, x1: x1, y1: m * x1 + c, x2: x2, y2: m * x2 + c };
  }
  function through(t) { return 'the line through ' + pt(t.x1, t.y1) + ' and ' + pt(t.x2, t.y2); }
  function gradWhy(t) { return M('m = \\frac{' + t.y2 + ' - ' + br(t.y1) + '}{' + t.x2 + ' - ' + br(t.x1) + '} = ' + t.m); }
  B['3-3-T5'] = { title: 'Find the equation of a line through two points', items: [
    G('gradient', function () { var t = twoPts(); return nm('Find the gradient of ' + through(t) + '.', t.m, gradWhy(t) + '.'); }),
    G('gradient', function () { var x = rint(-5, 3), y = rint(-6, 6), dx = pick([2, 4, 5]), dy = 0; while (dy % dx === 0) dy = nz(-9, 9); return nm('Find the gradient of the line through ' + pt(x, y) + ' and ' + pt(x + dx, y + dy) + '. Give it as a decimal.', dy / dx, 'Change in $y$ over change in $x$: ' + M('\\frac{' + dy + '}{' + dx + '} = ' + clean(dy / dx)) + '.'); }),
    G('find-c', function () { var t = twoPts(); return nm('A line has gradient ' + M(String(t.m)) + ' and goes through ' + pt(t.x2, t.y2) + '. It is ' + M('y = mx + c') + '. Find $c$.', t.c, M(t.y2 + ' = ' + t.m + ' \\times ' + br(t.x2) + ' + c') + ', so ' + M('c = ' + t.c) + '.'); }),
    G('find-c', function () { var t = twoPts(); return nm('Where does ' + through(t) + ' cross the $y$-axis? Give the $y$ value.', t.c, gradWhy(t) + '. Then ' + M('c = ' + t.y1 + ' - ' + br(t.m) + ' \\times ' + br(t.x1) + ' = ' + t.c) + '.'); }),
    G('equation', function () { var t = twoPts(); return mc('Find an equation of ' + through(t) + '.', M(line(t.m, t.c)), [M(line(-t.m, t.c)), M(line(t.m, -t.c)), M(line(t.c, t.m)), M(line(t.m, t.c + t.m))], gradWhy(t) + '. Put in one point to get ' + M('c = ' + t.c) + '.'); }),
    G('equation', function () { var t = twoPts(); return mc('The points ' + pt(t.x1, t.y1) + ' and ' + pt(t.x2, t.y2) + ' lie on a line. Which equation is correct?', M(line(t.m, t.c)), [M(line(t.m, t.y1)), M(line(t.m, t.y2)), M(line(t.m, -t.c)), M(line(-t.m, t.c)), M(line(-t.m, -t.c))], 'Gradient ' + M(String(t.m)) + ' and ' + M('c = ' + t.c) + '. Check: ' + M(t.m + ' \\times ' + br(t.x2) + sg(t.c) + ' = ' + t.y2) + '.'); }),
    G('check', function () { var t = twoPts(), x = rint(4, 9); return nm('A line passes through ' + pt(t.x1, t.y1) + ' and ' + pt(t.x2, t.y2) + '. Find $y$ on this line when ' + M('x = ' + x) + '.', t.m * x + t.c, 'The line is ' + M(line(t.m, t.c)) + ', so ' + M('y = ' + (t.m * x + t.c)) + '.'); }),
    G('check', function () { var t = twoPts(), x = rint(3, 8); return mc('Which point is on the line ' + M(line(t.m, t.c)) + '?', pt(x, t.m * x + t.c), [pt(x, t.m * x - t.c), pt(x, t.m + x + t.c), pt(t.m * x + t.c, x), pt(x, t.m * x + t.c + 1)], 'Put ' + M('x = ' + x) + ' in: ' + M('y = ' + (t.m * x + t.c)) + '.'); }),
    S('method', mc('You find the gradient of the line through $(1, 4)$ and $(5, 12)$. Which working is correct?', '$\\frac{12 - 4}{5 - 1}$', ['$\\frac{12 - 4}{1 - 5}$', '$\\frac{5 - 1}{12 - 4}$', '$\\frac{12 + 4}{5 + 1}$'], '$y$ change goes on top. Use the same point first on the top and the bottom.')),
    G('method', function () { var a = rint(2, 9), b = rint(2, 9); return nm('Work out the change in $y$ from the point ' + pt(1, -a) + ' to the point ' + pt(4, b) + '.', a + b, M(b + ' - (-' + a + ') = ' + (a + b)) + '. Taking away a negative adds.'); })
  ] };

  /* ================= 3-3-T6 parallel ================= */
  function par() { var m = pick([-5, -4, -3, -2, 2, 3, 4, 5]), c = nz(-7, 7), px = nz(-4, 5), d = nz(-9, 9); if (d === c) d = c + (c === -1 ? 2 : 1); return { m: m, c: c, px: px, d: d, py: m * px + d }; }
  B['3-3-T6'] = { title: 'Parallel lines', items: [
    G('read-gradient', function () { var p = par(); return nm('A line is parallel to ' + M(line(p.m, p.c)) + '. What is its gradient?', p.m, 'Parallel lines have the same gradient, the number in front of $x$.'); }),
    G('read-gradient', function () { var m = nz(-5, 5), k = rint(2, 5), c = nz(-6, 6); return nm('Find the gradient of a line parallel to ' + M(k + 'y = ' + lin(k * m, k * c)) + '.', m, 'Divide every term by ' + M(String(k)) + ': ' + M(line(m, c)) + '.'); }),
    G('read-gradient', function () { var m = nz(-5, 5), c = nz(-9, 9); return nm('Find the gradient of a line parallel to ' + M(poly([[-m, 1]]) + ' + y = ' + c) + '.', m, 'Make $y$ alone: ' + M(line(m, c)) + '.'); }),
    G('equation', function () { var p = par(); return mc('Line $L$ is parallel to ' + M(line(p.m, p.c)) + ' and goes through ' + pt(p.px, p.py) + '. Find the equation of $L$.', M(line(p.m, p.d)), [M(line(p.m, p.c)), M(line(p.m, p.py)), M(line(-p.m, p.d)), M(line(p.m, -p.d)), M(line(p.m, p.d + 1)), M(line(-p.m, p.c))], 'Gradient ' + M(String(p.m)) + '. ' + M(p.py + ' = ' + p.m + ' \\times ' + br(p.px) + ' + c') + ', so ' + M('c = ' + p.d) + '.'); }),
    G('equation', function () { var p = par(); return mc('Which line is parallel to ' + M(line(p.m, p.c)) + '?', M(line(p.m, p.d)), [M(line(-p.m, p.c)), M(line(p.c === p.m ? p.c + 7 : p.c, p.m)), M('y = ' + poly([[p.c, 0]]) + (p.m > 0 ? ' - ' : ' + ') + tm(Math.abs(p.m), 'x')), M(line(p.m + 1, p.c))], 'Only this line has gradient ' + M(String(p.m)) + '.'); }),
    G('find-c', function () { var p = par(); return nm('A line parallel to ' + M(line(p.m, p.c)) + ' goes through ' + pt(p.px, p.py) + '. It is ' + M('y = ' + tm(p.m, 'x') + ' + c') + '. Find $c$.', p.d, M('c = ' + p.py + ' - ' + br(p.m) + ' \\times ' + br(p.px) + ' = ' + p.d) + '.'); }),
    G('find-c', function () { var p = par(), k = rint(2, 4); return nm('Line $L$ is parallel to ' + M(k + 'y = ' + lin(k * p.m, k * p.c)) + ' and goes through ' + pt(p.px, p.py) + '. Where does $L$ cross the $y$-axis? Give the $y$ value.', p.d, 'Gradient ' + M(String(p.m)) + ', so ' + M('c = ' + p.py + ' - ' + br(p.m * p.px) + ' = ' + p.d) + '.'); }),
    G('point', function () { var p = par(), x = rint(6, 10); return nm('A line is parallel to ' + M(line(p.m, p.c)) + ' and goes through ' + pt(0, p.d) + '. Find $y$ when ' + M('x = ' + x) + '.', p.m * x + p.d, 'The line is ' + M(line(p.m, p.d)) + '.'); }),
    S('idea', mc('What is true about two parallel lines?', 'They have the same gradient', ['They have the same $y$-intercept', 'Their gradients multiply to $-1$', 'They cross at one point'], 'Parallel lines are equally steep, so they never meet.')),
    S('idea', mc('Which pair of lines is parallel?', '$y = 3x + 1$ and $2y = 6x + 5$', ['$y = 3x + 1$ and $y = -3x + 1$', '$y = 2x + 4$ and $y = 4x + 2$', '$y = 5x$ and $5y = x$'], '$2y = 6x + 5$ is $y = 3x + 2.5$, so both gradients are $3$.'))
  ] };

  /* ================= 3-3-T7 perpendicular ================= */
  B['3-3-T7'] = { title: 'Perpendicular lines', items: [
    G('perp-gradient', function () { var n = pick([2, 3, 4, 5, 6, 7]) * pick([1, -1]); return mc('A line has gradient ' + M(String(n)) + '. What is the gradient of a perpendicular line?', M(fr(-1, n)), [M(fr(1, n)), M(String(-n)), M(String(n))], 'Turn it upside down and change the sign: ' + M(br(n) + ' \\times ' + br(fr(-1, n)) + ' = -1') + '.'); }),
    G('perp-gradient', function () { var a = pick([2, 3, 4, 5]), b = a + pick([1, 2]); if (gcd(a, b) > 1) b += 1; var s = pick([1, -1]); return mc('Line $A$ has gradient ' + M(fr(s * a, b)) + '. Line $B$ is perpendicular to $A$. Find the gradient of $B$.', M(fr(-s * b, a)), [M(fr(s * b, a)), M(fr(-s * a, b)), M(fr(s * a, b))], 'Flip the fraction and change the sign.'); }),
    G('perp-gradient', function () { var n = pick([2, 4, 5, 10]) * pick([1, -1]); return nm('A line has gradient ' + M(fr(1, n)) + '. Find the gradient of a perpendicular line.', -n, 'Flip ' + M(fr(1, n)) + ' and change the sign to get ' + M(String(-n)) + '.'); }),
    G('from-equation', function () { var k = rint(2, 5), m = pick([2, 4, 5]) * pick([1, -1]), c = nz(-6, 6); return nm('Find the gradient of a line perpendicular to ' + M(k + 'y = ' + lin(k * m, k * c)) + '. Give it as a decimal.', -1 / m, 'First ' + M(line(m, c)) + ', so the gradient is ' + M(String(m)) + '. Then ' + M('-\\frac{1}{' + m + '} = ' + clean(-1 / m)) + '.'); }),
    G('equation', function () { var n = pick([2, 3, 4, 5]) * pick([1, -1]), c = nz(-6, 6), k = nz(-3, 3), d = nz(-8, 8), px = n * k, py = -k + d; return mc('Line $L$ is perpendicular to ' + M(line(n, c)) + ' and goes through ' + pt(px, py) + '. Find the equation of $L$.', M('y = ' + fr(-1, n) + 'x' + sg(d)).replace('-1x', '-x'), [M('y = ' + fr(1, n) + 'x' + sg(d)), M(line(-n, d)), M('y = ' + fr(-1, n) + 'x' + sg(c === d ? d + 1 : c)), M(line(n, d))], 'Perpendicular gradient ' + M(fr(-1, n)) + '. Put in the point to get ' + M('c = ' + d) + '.'); }),
    G('find-c', function () { var n = pick([2, 3, 4, 5]) * pick([1, -1]), k = nz(-4, 4), d = nz(-9, 9), px = n * k, py = -k + d; return nm('A line perpendicular to ' + M(line(n, 1)) + ' goes through ' + pt(px, py) + '. Where does it cross the $y$-axis? Give the $y$ value.', d, 'The gradient is ' + M(fr(-1, n)) + ', so ' + M(py + ' = ' + fr(-1, n) + ' \\times ' + br(px) + ' + c') + ' and ' + M('c = ' + d) + '.'); }),
    G('form', function () { var n = rint(2, 6), d = rint(1, 7); return mc('Write ' + M('y = -\\frac{1}{' + n + '}x + ' + d) + ' in the form ' + M('ay + bx = c') + '.', M(n + 'y + x = ' + n * d), [M(n + 'y - x = ' + n * d), M(n + 'y + x = ' + d), M('y + ' + n + 'x = ' + n * d)], 'Multiply every term by ' + M(String(n)) + ', then move the $x$ term to the left.'); }),
    G('form', function () { var n = rint(2, 6), k = rint(1, 5), d = rint(1, 7); return nm('A line is ' + M('y = -\\frac{1}{' + n + '}x + ' + d) + '. It can be written as ' + M(n + 'y + x = c') + '. Find $c$.', n * d, 'Multiply every term by ' + M(String(n)) + ': ' + M('c = ' + n * d) + '.'); }),
    S('check', mc('Which pair of gradients belongs to perpendicular lines?', '$4$ and $-\\frac{1}{4}$', ['$4$ and $\\frac{1}{4}$', '$4$ and $-4$', '$4$ and $4$'], 'Perpendicular gradients multiply to $-1$.')),
    G('check', function () { var n = rint(2, 8); return nm('Work out ' + M('m_1 \\times m_2') + ' when ' + M('m_1 = ' + n) + ' and ' + M('m_2') + ' is the gradient of a perpendicular line.', -1, 'For perpendicular lines the product of the gradients is always $-1$.'); })
  ] };

  /* ================= 3-3-T8 table of values and curve ================= */
  function quadr() { return { a: pick([1, 1, 2, -1]), b: nz(-5, 4), c: nz(-6, 6) }; }
  function qs(q) { return 'y = ' + poly([[q.a, 2], [q.b, 1], [q.c, 0]]); }
  function qv(q, x) { return q.a * x * x + q.b * x + q.c; }
  function sub(q, x) { return M(tm(q.a, '(' + x + ')^2') + sg(q.b) + ' \\times (' + x + ')' + sg(q.c) + ' = ' + qv(q, x)); }
  B['3-3-T8'] = { title: 'Complete a table of values and draw a curve', items: [
    G('substitute-negative', function () { var q = quadr(), x = -rint(1, 4); return nm('For ' + M(qs(q)) + ', find $y$ when ' + M('x = ' + x) + '.', qv(q, x), sub(q, x) + '. Use brackets round the negative number.'); }),
    G('substitute-negative', function () { var x = -rint(2, 7); return nm('Work out ' + M('x^2') + ' when ' + M('x = ' + x) + '.', x * x, M('(' + x + ')^2 = ' + x * x) + ', which is positive.'); }),
    G('substitute', function () { var q = quadr(), x = rint(1, 5); return nm('A table of values is for ' + M(qs(q)) + '. What number goes in the box under ' + M('x = ' + x) + '?', qv(q, x), sub(q, x) + '.'); }),
    G('substitute', function () { var b = nz(-6, 6), c = nz(-5, 5), x = pick([-3, -2, -1, 2, 3]); return nm('For ' + M('y = ' + poly([[1, 3], [b, 1], [c, 0]])) + ', find $y$ when ' + M('x = ' + x) + '.', x * x * x + b * x + c, M('(' + x + ')^3 = ' + x * x * x) + ', ' + M('(' + b + ') \\times (' + x + ') = ' + b * x) + ', then add ' + M(String(c)) + '.'); }),
    G('symmetry', function () { var h = rint(-1, 2), k = rint(-6, 2), v = [], i; for (i = -2; i <= 2; i++) v.push(i * i + k); var gap = pick([3, 4]); var xs = [h - 2, h - 1, h, h + 1, h + 2], shown = v.map(String); shown[gap] = '?'; return nm('A table for a quadratic curve has $x$ values ' + M(xs.join(', ')) + ' and $y$ values ' + M(shown.join(', ')) + '. Find the missing $y$.', v[gap], 'A quadratic table is like a mirror about ' + M('x = ' + h) + '.'); }),
    S('drawing', mc('How should you join the plotted points of a quadratic?', 'With one smooth curve drawn by hand', ['With a ruler, point to point', 'With one straight line of best fit', 'With a sharp V at the bottom'], 'A quadratic is a smooth curve with a round bottom.')),
    S('drawing', mc('One plotted point does not fit your smooth curve. What should you do first?', 'Check the value of $y$ for that point again', ['Bend the curve sharply to reach it', 'Leave that point out', 'Join all points with a ruler'], 'A point off the curve is usually a mistake in the table.')),
    G('which-line', function () { var b = nz(-4, 4), c = nz(-5, 5), m = nz(-4, 4), k = nz(-5, 5); if (m === b) m = -b; if (k === c) k = -c; var lm = m - b, lc = k - c; return mc('You have drawn ' + M('y = ' + poly([[1, 2], [b, 1], [c, 0]])) + '. Which straight line do you draw to solve ' + M(poly([[1, 2], [m, 1], [k, 0]]) + ' = 0') + '?', M('y = ' + lin(b - m, c - k)), [M('y = ' + lin(lm, lc)), M('y = ' + lin(m, k)), M('y = ' + lin(b - m, k - c)), M('y = ' + lin(m - b, c - k))], 'From ' + M('x^2 = ' + lin(-m, -k)) + ', add ' + M(poly([[b, 1], [c, 0]])) + ' to both sides: the right side is ' + M(lin(b - m, c - k)) + '.'); }),
    G('which-line', function () { var b = nz(-4, 4), c = nz(-5, 5), k = nz(-6, 8); if (k === c) k = c + 2; if (k === 0) k = c + 3; return mc('You have drawn ' + M('y = ' + poly([[1, 2], [b, 1], [c, 0]])) + '. Which line helps you solve ' + M(poly([[1, 2], [b, 1], [c - k, 0]]) + ' = 0') + '?', M('y = ' + k), [M('y = ' + (-k)), M('x = ' + k), M('y = ' + (c - k)), M('x = ' + (-k))], 'Add ' + M(String(k)) + ' to both sides to get your curve on the left and ' + M(String(k)) + ' on the right.'); }),
    G('read-graph', function () { var h = rint(-1, 1), d = rint(1, 2), p = h - d, q = h + d, big = pick([true, false]); function f(x) { return (x - p) * (x - q); } return nm('The graph of ' + M('y = ' + poly([[1, 2], [-(p + q), 1], [p * q, 0]])) + ' is shown. Use it to find the ' + (big ? 'bigger' : 'smaller') + ' solution of ' + M('y = 0') + '.', big ? q : p, 'The curve crosses the $x$-axis at ' + M('x = ' + p) + ' and ' + M('x = ' + q) + '.', { svg: plot({ x0: -4, x1: 4, y0: -5, y1: 8, curves: [{ f: f }] }) }); }),
    G('read-graph', function () { var p, q; do { p = rint(-3, -1); q = p + rint(3, 4); } while (p + q === 0); var y = p * q; function f(x) { return (x - p) * (x - q); } return nm('The curve and a flat line are drawn. They cross at $x = 0$ and at one other point. Find the $x$ value of the other point.', p + q, 'Read the $x$ value where the line cuts the curve: ' + M('x = ' + (p + q)) + '.', { svg: plot({ x0: -4, x1: 4, y0: -7, y1: 8, curves: [{ f: f }, { f: function () { return y; }, col: '#3B465A' }] }) }); })
  ] };

  /* ================= 3-3-T9 match graph ================= */
  var FAM = {
    lin: { e: 'y = x', f: function (x) { return x; }, n: 'a straight line going up' },
    nlin: { e: 'y = -x', f: function (x) { return -x; }, n: 'a straight line going down' },
    sq: { e: 'y = x^2', f: function (x) { return x * x; }, n: 'a U shape' },
    nsq: { e: 'y = -x^2', f: function (x) { return -x * x; }, n: 'an upside down U shape' },
    cu: { e: 'y = x^3', f: function (x) { return x * x * x; }, n: 'an S shape going up' },
    ncu: { e: 'y = -x^3', f: function (x) { return -x * x * x; }, n: 'an S shape going down' },
    rec: { e: 'y = \\frac{1}{x}', f: function (x) { return Math.abs(x) < 0.05 ? NaN : 1 / x; }, n: 'two branches, one above and one below the $x$-axis' },
    nrec: { e: 'y = -\\frac{1}{x}', f: function (x) { return Math.abs(x) < 0.05 ? NaN : -1 / x; }, n: 'two branches, top left and bottom right' },
    rec2: { e: 'y = \\frac{1}{x^2}', f: function (x) { return Math.abs(x) < 0.05 ? NaN : 1 / (x * x); }, n: 'two branches, both above the $x$-axis' }
  };
  function famSvg(k) { return plot({ x0: -3, x1: 3, y0: -5, y1: 5, bare: true, w: 240, h: 220, curves: k === 'rec' || k === 'nrec' || k === 'rec2' ? [{ f: FAM[k].f, a: -3, b: -0.1 }, { f: FAM[k].f, a: 0.1, b: 3 }] : [{ f: FAM[k].f }] }); }
  function others(k) { var o = Object.keys(FAM).filter(function (z) { return z !== k; }), out = []; while (out.length < 3) { var z = o.splice(rint(0, o.length - 1), 1)[0]; out.push(z); } return out; }
  function matchQ(keys) { var k = pick(keys); return mc('Which equation could give this graph?', M(FAM[k].e), others(k).map(function (z) { return M(FAM[z].e); }), 'The graph is ' + FAM[k].n + ', which matches ' + M(FAM[k].e) + '.', { svg: famSvg(k) }); }
  B['3-3-T9'] = { title: 'Match a graph to its equation', items: [
    G('polynomial', function () { return matchQ(['sq', 'nsq']); }),
    G('polynomial', function () { return matchQ(['cu', 'ncu']); }),
    G('reciprocal', function () { return matchQ(['rec', 'nrec']); }),
    G('reciprocal', function () { return matchQ(['rec2']); }),
    G('line', function () { return matchQ(['lin', 'nlin']); }),
    G('trig', function () { var sin = pick([true, false]); return mc('This wave is shown for ' + M('x') + ' from $0' + DEG + '$ to $360' + DEG + '$. Which equation could it be?', sin ? '$y = \\sin x$' : '$y = \\cos x$', [sin ? '$y = \\cos x$' : '$y = \\sin x$', '$y = x^3$', '$y = x^2$'], sin ? '$\\sin x$ starts at $0$ and goes up.' : '$\\cos x$ starts at its highest value, $1$.', { svg: plot({ x0: 0, x1: 360, xs: 90, y0: -2, y1: 2, curves: [{ f: function (x) { return sin ? Math.sin(x * Math.PI / 180) : Math.cos(x * Math.PI / 180); } }] }) }); }),
    G('describe', function () { var k = pick(['sq', 'nsq', 'cu', 'ncu', 'rec', 'rec2']); return mc('What shape is the graph of ' + M(FAM[k].e) + '?', FAM[k].n, others(k).map(function (z) { return FAM[z].n; }), 'Name the family first, then look at the sign.'); }),
    G('describe', function () { var k = rint(2, 9); return mc('Which graph is ' + M('y = \\frac{' + k + '}{x^2}') + '?', 'Two branches, both above the $x$-axis', ['A U shape that touches the origin', 'Two branches, one above and one below the $x$-axis', 'An S shape'], 'A square on the bottom is never negative.'); }),
    S('sign', mc('What does a minus sign in front do to a graph?', 'It turns the graph upside down', ['It moves the graph to the left', 'It makes the graph steeper only', 'It does nothing'], 'Every $y$ value changes sign.')),
    S('sign', mc('Which graph never goes below the $x$-axis?', '$y = x^2$', ['$y = x^3$', '$y = \\frac{1}{x}$', '$y = -x^2$'], 'A square is never negative.')),
    S('describe', mc('Which graph never touches the $y$-axis?', '$y = \\frac{3}{x}$', ['$y = 3x^2$', '$y = x^3$', '$y = 3x$'], 'You cannot divide by zero, so there is no point at $x = 0$.'))
  ] };

  /* ================= 3-3-T10 trig graphs ================= */
  function rad(x) { return x * Math.PI / 180; }
  function wave(f, y0, y1, xs) { return plot({ x0: 0, x1: 360, xs: xs || 90, y0: y0, y1: y1, w: 360, curves: [{ f: f }] }); }
  function awave() { var a = rint(2, 4), b = nz(-2, 3), cos = pick([true, false]); return { a: a, b: b, cos: cos, name: 'y = a\\' + (cos ? 'cos' : 'sin') + ' x + b', svg: wave(function (x) { return a * (cos ? Math.cos(rad(x)) : Math.sin(rad(x))) + b; }, b - a - 1, b + a + 1) }; }
  B['3-3-T10'] = { title: 'Trigonometric graphs - find a, b or c', items: [
    G('amplitude', function () { var w = awave(); return nm('The graph shows ' + M(w.name) + ' with $a$ positive. Find $a$.', w.a, 'Top is ' + M(String(w.b + w.a)) + ', bottom is ' + M(String(w.b - w.a)) + '. Half the difference is ' + M(String(w.a)) + '.', { svg: w.svg }); }),
    G('middle', function () { var w = awave(); return nm('The graph shows ' + M(w.name) + '. Find $b$.', w.b, 'The middle line is halfway between ' + M(String(w.b + w.a)) + ' and ' + M(String(w.b - w.a)) + '.', { svg: w.svg }); }),
    G('amplitude', function () { var a = rint(2, 9), c = nz(-6, 6); return nm('A curve ' + M('y = a\\sin x + c') + ' (with $a$ positive) has highest value ' + M(String(c + a)) + ' and lowest value ' + M(String(c - a)) + '. Find $a$.', a, M('(' + (c + a) + ' - ' + br(c - a) + ') \\div 2 = ' + a) + '.'); }),
    G('middle', function () { var a = rint(2, 9), c = nz(-6, 6); return nm('A curve ' + M('y = a\\cos x + c') + ' has highest value ' + M(String(c + a)) + ' and lowest value ' + M(String(c - a)) + '. Find $c$.', c, M('(' + (c + a) + ' + ' + br(c - a) + ') \\div 2 = ' + c) + '.'); }),
    G('waves', function () { var b = rint(2, 4); return nm('The graph shows ' + M('y = \\sin bx') + '. Find $b$.', b, 'There are ' + M(String(b)) + ' full waves in $360' + DEG + '$.', { svg: wave(function (x) { return Math.sin(rad(b * x)); }, -2, 2) }); }),
    G('waves', function () { var b = pick([2, 3, 4, 5, 6]); return nm('How wide, in degrees, is one full wave of ' + M('y = \\cos ' + b + 'x') + '?', 360 / b, M('360 \\div ' + b + ' = ' + 360 / b) + '.', { unit: 'degrees' }); }),
    G('shift', function () { var s = pick([30, 45, 60, 90]), right = pick([true, false]), b = right ? -s : s; return nm('The graph shows ' + M('y = \\sin(x + b)' + '') + ' with ' + M('b') + ' between $-100$ and $100$. The curve crosses the $x$-axis going up at ' + M('x = ' + (right ? s : 360 - s) + DEG) + '. Find $b$.', b, 'It is $\\sin x$ moved ' + (right ? 'right' : 'left') + ' by ' + M(String(s)) + '. Inside the bracket the sign is backwards.', { svg: wave(function (x) { return Math.sin(rad(x + b)); }, -2, 2, 30) }); }),
    G('shift', function () { var s = pick([20, 30, 40, 50, 60]), right = pick([true, false]); return mc('The graph of ' + M('y = \\cos x') + ' moves ' + s + ' degrees to the ' + (right ? 'right' : 'left') + '. What is the new equation?', M('y = \\cos(x ' + (right ? '-' : '+') + ' ' + s + ')'), [M('y = \\cos(x ' + (right ? '+' : '-') + ' ' + s + ')'), M('y = \\cos x + ' + s), M('y = \\cos x - ' + s)], 'A sideways move goes inside the bracket, with the sign backwards.'); }),
    G('points', function () { var x = pick([60, 90, 120, 180, 240, 300]), k = pick([2, 3, 5, 6]); return nm('The point ' + pt(x, k) + ' is on ' + M('y = \\mathrm{f}(x)') + '. What is the $x$-coordinate of the matching point on ' + M('y = \\mathrm{f}(2x)') + '?', x / 2, 'For $\\mathrm{f}(2x)$ the $x$-coordinates halve.'); }),
    G('points', function () { var a = rint(2, 6), c = nz(-4, 4), x = pick([30, 90, 150, 270]), v = x === 270 ? -1 : x === 90 ? 1 : 0.5; return nm('Find $y$ on the curve ' + M('y = ' + a + '\\sin x' + sg(c)) + ' when ' + M('x = ' + x + DEG) + '.', a * v + c, M('\\sin ' + x + DEG + ' = ' + v) + ', so ' + M('y = ' + a + ' \\times ' + br(v) + sg(c) + ' = ' + (a * v + c)) + '.'); })
  ] };

  /* ================= 3-3-T11 transformations ================= */
  function moveQ(kind) {
    var x = nz(-6, 7), y = nz(-4, 4) * 2, k = rint(2, 5), lab, nx = x, ny = y, why, w;
    if (kind === 'right') { lab = 'f(x - ' + k + ')'; nx = x + k; why = 'Inside the bracket, backwards: add ' + k + ' to $x$.'; }
    else if (kind === 'left') { lab = 'f(x + ' + k + ')'; nx = x - k; why = 'Inside the bracket, backwards: take ' + k + ' from $x$.'; }
    else if (kind === 'up') { lab = 'f(x) + ' + k; ny = y + k; why = 'Outside the bracket: add ' + k + ' to $y$.'; }
    else if (kind === 'down') { lab = 'f(x) - ' + k; ny = y - k; why = 'Outside the bracket: take ' + k + ' from $y$.'; }
    else if (kind === 'half') { lab = '\\frac{1}{2}f(x)'; ny = y / 2; why = 'Outside the bracket: halve $y$.'; }
    else if (kind === 'times') { lab = k + 'f(x)'; ny = y * k; why = 'Outside the bracket: multiply $y$ by ' + k + '.'; }
    else if (kind === 'negy') { lab = '-f(x)'; ny = -y; why = 'A minus outside changes the sign of $y$.'; }
    else { lab = 'f(-x)'; nx = -x; why = 'A minus inside changes the sign of $x$.'; }
    w = [pt(x + k, y), pt(x - k, y), pt(x, y + k), pt(x, y - k), pt(-x, y), pt(x, -y), pt(nx, -ny), pt(-nx, ny), pt(x, y)];
    return mc('The minimum point of ' + M('y = f(x)') + ' is ' + pt(x, y) + '. Where is the matching point on ' + M('y = ' + lab) + '?', pt(nx, ny), w, why);
  }
  B['3-3-T11'] = { title: 'Transformations of y = f(x)', items: [
    G('sideways', function () { return moveQ('right'); }),
    G('sideways', function () { return moveQ('left'); }),
    G('up-down', function () { return moveQ(pick(['up', 'down'])); }),
    G('stretch', function () { return moveQ(pick(['half', 'times'])); }),
    G('reflect', function () { return moveQ(pick(['negy', 'negx'])); }),
    G('sideways', function () { var x = rint(-5, 8), k = rint(2, 6); return nm('A point on ' + M('y = f(x)') + ' has $x = ' + x + '$. Find the new $x$-coordinate on ' + M('y = f(x - ' + k + ')') + '.', x + k, 'The graph moves right by ' + k + '.'); }),
    G('sine-values', function () { var a = rint(2, 4), c = nz(-2, 2); return nm('The graph shows ' + M('y = a\\sin(x - b) + c') + ' with $a$ positive. Find $a$.', a, 'Highest ' + M(String(c + a)) + ', lowest ' + M(String(c - a)) + '. ' + M('a') + ' is half the difference.', { svg: wave(function (x) { return a * Math.sin(rad(x - 30)) + c; }, c - a - 1, c + a + 1, 30) }); }),
    G('sine-values', function () { var a = rint(2, 4), c = nz(-2, 2), b = pick([30, 60, 90]); return nm('The graph shows ' + M('y = a\\sin(x - b) + c') + ' with ' + M('a') + ' positive and ' + M('b') + ' between $0$ and $180$. Find $b$.', b, 'The curve goes up through its middle line ' + M('y = ' + c) + ' at ' + M('x = ' + b) + '.', { svg: wave(function (x) { return a * Math.sin(rad(x - b)) + c; }, c - a - 1, c + a + 1, 30) }); }),
    G('sine-values', function () { var a = rint(2, 6), c = nz(-4, 4); return nm('The curve ' + M('y = a\\sin(x - b) + c') + ' has highest value ' + M(String(c + a)) + ' and lowest value ' + M(String(c - a)) + '. Find $c$.', c, 'The middle line is halfway: ' + M(String(c)) + '.'); }),
    S('describe', mc('Which change moves ' + M('y = f(x)') + ' up by $3$?', '$y = f(x) + 3$', ['$y = f(x + 3)$', '$y = f(x - 3)$', '$y = 3f(x)$'], 'Adding outside the bracket adds to every $y$.')),
    G('describe', function () { var k = rint(2, 9); return mc('Describe the move from ' + M('y = f(x)') + ' to ' + M('y = f(x + ' + k + ')') + '.', k + ' to the left', [k + ' to the right', k + ' up', k + ' down'], 'Inside the bracket the move is backwards.'); })
  ] };

  /* ================= 3-3-T12 coordinate geometry with a shape ================= */
  B['3-3-T12'] = { title: 'Coordinate geometry with a shape', items: [
    G('midpoint', function () { var x = rint(-6, 4), y = rint(-6, 4), dx = 2 * nz(-4, 5), dy = 2 * nz(-4, 5); return mc('Opposite corners of a rhombus are ' + pt(x, y) + ' and ' + pt(x + dx, y + dy) + '. Where do the diagonals cross?', pt(x + dx / 2, y + dy / 2), [pt(dx / 2, dy / 2), pt(x + dx, y + dy / 2), pt(2 * x + dx, 2 * y + dy), pt(x + dx / 2, y + dy), pt(x - dx / 2, y - dy / 2)], 'The diagonals cross at the midpoint: add and halve.'); }),
    G('midpoint', function () { var x = rint(-5, 5), j = rint(-9, 9), m = rint(-5, 8); return nm('The midpoint of the line from ' + pt(x, 2) + ' to ' + M('(j, 8)') + ' is ' + M('(m, 5)') + ', where ' + M('m = ' + m) + '. Find $j$.', 2 * m - x, M('\\frac{' + x + ' + j}{2} = ' + m) + ', so ' + M('j = ' + (2 * m - x)) + '.'); }),
    G('length', function () { var t = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]), x = rint(-5, 5), y = rint(-5, 5); return nm('Find the length of the side of a square from ' + pt(x, y) + ' to ' + pt(x + t[0], y - t[1]) + '.', t[2], M('\\sqrt{' + t[0] + '^2 + ' + t[1] + '^2} = ' + t[2]) + '.'); }),
    G('length', function () { var a = rint(2, 7), b = rint(2, 7), x = rint(-4, 4), y = rint(-4, 4); return nm('A kite has a side from ' + pt(x, y) + ' to ' + pt(x + a, y + b) + '. Find the length of this side squared.', a * a + b * b, M(a + '^2 + ' + b + '^2 = ' + (a * a + b * b)) + '.'); }),
    G('gradient', function () { var a = rint(1, 6), b = rint(1, 6); if (a === b) b++; return mc('One diagonal of a kite has gradient ' + M(fr(a, b)) + '. What is the gradient of the other diagonal?', M(fr(-b, a)), [M(fr(b, a)), M(fr(-a, b)), M(fr(a, b))], 'The diagonals of a kite cross at right angles, so the gradients multiply to $-1$.'); }),
    G('unknown', function () { var x = rint(-3, 3), y = rint(-3, 3), a = pick([1, 2]), k = rint(2, 4), run = a * k, m = pick([2, 3, -2, -3]); var j = x + run; return nm('A side of a square goes from ' + pt(x, y) + ' to ' + M('(j, ' + (y + m * run) + ')') + '. Its gradient is ' + M(String(m)) + '. Find $j$.', j, M('\\frac{' + (m * run) + '}{j - ' + br(x) + '} = ' + m) + ', so ' + M('j - ' + br(x) + ' = ' + run) + '.'); }),
    G('unknown', function () { var p = rint(-4, 4), h = rint(2, 6), top = rint(5, 9); var bx = p + h; return nm('Triangle $ABC$ is isosceles with ' + M('AB = AC') + '. ' + M('B = ' + '(' + p + ', 0)') + ' and ' + M('C = (k, 0)') + '. ' + M('A = (' + bx + ', ' + top + ')') + '. Find $k$.', p + 2 * h, '$A$ is above the midpoint of $BC$, so ' + M('\\frac{' + p + ' + k}{2} = ' + bx) + '.'); }),
    G('condition', function () { var r = rint(3, 9), x = rint(-3, 3); var d = rint(2, 6); return nm('The distance from ' + pt(x, 1) + ' to ' + M('(j, 1)') + ' is ' + M(String(d)) + ', and ' + M('j \\lt ' + x) + '. Find $j$.', x - d, 'There are two points, ' + M(String(x - d)) + ' and ' + M(String(x + d)) + '. Keep the one less than ' + M(String(x)) + '.'); }),
    S('facts', mc('In a rhombus, the two diagonals:', 'cross at right angles at their midpoints', ['are always equal in length', 'are parallel', 'never meet'], 'So their gradients multiply to $-1$ and they share one midpoint.')),
    S('facts', mc('A length is $\\sqrt{80}$. What is $(x_2 - x_1)^2 + (y_2 - y_1)^2$?', '$80$', ['$\\sqrt{80}$', '$6400$', '$40$'], 'The sum of the squares is the length squared.')),
    S('facts', mc('Triangle $ABC$ has $AB = AC$ and $M$ is the midpoint of $BC$. Which is true?', '$AM$ is perpendicular to $BC$', ['$AM$ is parallel to $BC$', '$AB$ is perpendicular to $AC$ always', '$AM = BC$ always'], '$AM$ is the line of symmetry of an isosceles triangle.'))
  ] };

  /* ================= 3-3-T13 line meets curve ================= */
  function meet() { var p, q; do { p = rint(-5, 3); q = p + 2 * rint(1, 4); } while (p + q === 0); var m = nz(-3, 4), c = nz(-6, 6), b = m - (p + q), k = c + p * q; return { p: p, q: q, m: m, c: c, b: b, k: k, yp: m * p + c, yq: m * q + c }; }
  function both(t) { return 'The curve ' + M('y = ' + poly([[1, 2], [t.b, 1], [t.k, 0]])) + ' meets the line ' + M(line(t.m, t.c)) + ' at $A$ and $B$. '; }
  function joined(t) { return 'Set them equal: ' + M(poly([[1, 2], [-(t.p + t.q), 1], [t.p * t.q, 0]]) + ' = 0') + ', so ' + M('x = ' + t.p) + ' or ' + M('x = ' + t.q) + '.'; }
  B['3-3-T13'] = { title: 'Where a line meets a curve', items: [
    G('one-equation', function () { var t = meet(); function e(b, k) { return M(poly([[1, 2], [b, 1], [k, 0]]) + ' = 0'); } return mc(both(t) + 'Which equation gives the $x$ values?', e(t.b - t.m, t.k - t.c), [e(t.b + t.m, t.k + t.c), e(t.b - t.m, t.k + t.c), e(t.b + t.m, t.k - t.c), e(t.b, t.k - t.c)], 'Curve equals line, then move everything to one side.'); }),
    G('x-values', function () { var t = meet(), big = pick([true, false]); return nm(both(t) + 'Find the ' + (big ? 'bigger' : 'smaller') + ' $x$ value.', big ? t.q : t.p, joined(t)); }),
    G('y-values', function () { var t = meet(), big = pick([true, false]); return nm(both(t) + 'Find the $y$ value of the point with the ' + (big ? 'bigger' : 'smaller') + ' $x$.', big ? t.yq : t.yp, joined(t) + ' Then ' + M('y = ' + (big ? t.yq : t.yp)) + ' from the line.'); }),
    G('coordinates', function () { var t = meet(); return mc(both(t) + 'What are the coordinates of $A$ and $B$?', pt(t.p, t.yp) + ' and ' + pt(t.q, t.yq), [pt(-t.p, t.m * -t.p + t.c) + ' and ' + pt(-t.q, t.m * -t.q + t.c), pt(t.p, t.yq) + ' and ' + pt(t.q, t.yp), pt(t.p, t.yp - t.c) + ' and ' + pt(t.q, t.yq - t.c), pt(t.p, 0) + ' and ' + pt(t.q, 0)], joined(t) + ' Put each $x$ into the line.'); }),
    G('midpoint', function () { var t = meet(); return nm(both(t) + 'Find the $x$-coordinate of the midpoint of $AB$.', (t.p + t.q) / 2, joined(t) + ' Add and halve.'); }),
    G('midpoint', function () { var t = meet(); return nm(both(t) + 'Find the $y$-coordinate of the midpoint of $AB$.', (t.yp + t.yq) / 2, joined(t) + ' The $y$ values are ' + M(String(t.yp)) + ' and ' + M(String(t.yq)) + '. Add and halve.'); }),
    G('length', function () { var t = meet(), L = R.roundSf(Math.sqrt((t.q - t.p) * (t.q - t.p) * (1 + t.m * t.m)), 3); return nm(both(t) + 'Find the length of $AB$. Give your answer to 3 significant figures.', L, joined(t) + ' Then use Pythagoras with ' + pt(t.p, t.yp) + ' and ' + pt(t.q, t.yq) + '.', { tol: L >= 10 ? 0.05 : 0.005 }); }),
    G('x-values', function () { var k = rint(2, 9); return nm('The curve ' + M('y = x^2') + ' meets the line ' + M('y = ' + k + 'x') + ' at the origin and at point $P$. Find the $x$-coordinate of $P$.', k, M('x^2 = ' + k + 'x') + ' gives ' + M('x(x - ' + k + ') = 0') + '.'); }),
    G('y-values', function () { var k = rint(2, 9); return nm('The line ' + M('y = ' + k * k) + ' meets ' + M('y = x^2') + ' at two points. What is the distance between them?', 2 * k, 'The points are at ' + M('x = -' + k) + ' and ' + M('x = ' + k) + '.'); }),
    S('method', mc('A line meets a curve. You have found two $x$ values. How do you get the $y$ values?', 'Put each $x$ into the line equation', ['Add the two $x$ values', 'Set $y = 0$', 'Halve each $x$ value'], 'Each point is on the line, so the line gives its $y$.'))
  ] };

  /* ================= 3-4-T1 differentiate ================= */
  var DY = '\\frac{dy}{dx}';
  B['3-4-T1'] = { title: 'Differentiate a polynomial', items: [
    G('one-term', function () { var a = rint(2, 9), n = rint(3, 6); return mc('Differentiate ' + M('y = ' + a + 'x^{' + n + '}') + '.', M(poly([[a * n, n - 1]])), [M(poly([[a * n, n]])), M(poly([[a, n - 1]])), M(poly([[a + n, n - 1]])), M(poly([[a * (n - 1), n]]))], 'Multiply by the power, then take one off the power.'); }),
    G('one-term', function () { var a = nz(-9, 9), n = rint(2, 5); return nm('For ' + M('y = ' + poly([[a, n]])) + ', ' + M(DY + ' = k' + poly([[1, n - 1]])) + '. Find $k$.', a * n, M('k = ' + a + ' \\times ' + n + ' = ' + a * n) + '.'); }),
    G('polynomial', function () { var a = rint(2, 6), b = nz(-6, 6), c = nz(-9, 9), d = nz(-9, 9); return mc('Find ' + M(DY) + ' for ' + M('y = ' + poly([[a, 3], [b, 2], [c, 1], [d, 0]])) + '.', M(poly([[3 * a, 2], [2 * b, 1], [c, 0]])), [M(poly([[3 * a, 2], [2 * b, 1], [c, 0]]) + sg(d)), M(poly([[3 * a, 3], [2 * b, 2], [c, 1]])), M(poly([[a, 2], [b, 1], [c, 0]])), M(poly([[3 * a, 2], [2 * b, 1]]))], 'Each term: multiply by the power and take one off. The lone number goes.'); }),
    G('polynomial', function () { var a = nz(-5, 5), b = nz(-9, 9), c = nz(-9, 9); return mc('Differentiate ' + M('y = ' + poly([[a, 2], [b, 1], [c, 0]])) + '.', M(poly([[2 * a, 1], [b, 0]])), [M(poly([[2 * a, 1], [b, 0]]) + sg(c)), M(poly([[2 * a, 2], [b, 1]])), M(poly([[a, 1], [b, 0]])), M(poly([[2 * a, 1]]))], M(poly([[a, 2]])) + ' gives ' + M(poly([[2 * a, 1]])) + ', the $x$ term gives ' + M(String(b)) + ', the number gives $0$.'); }),
    G('linear-constant', function () { var a = nz(-12, 12), c = nz(-9, 9); return nm('Find ' + M(DY) + ' for ' + M('y = ' + lin(a, c)) + '.', a, 'The $x$ term keeps its number and the lone number becomes $0$.'); }),
    G('linear-constant', function () { var c = rint(2, 40); return nm('Find ' + M(DY) + ' for ' + M('y = ' + c) + '.', 0, 'A number on its own differentiates to $0$.'); }),
    G('negative-power', function () { var a = rint(2, 9), n = rint(1, 3); return mc('Differentiate ' + M('y = \\frac{' + a + '}{' + poly([[1, n]]) + '}') + '.', M('-\\frac{' + a * n + '}{x^{' + (n + 1) + '}}'), [M('\\frac{' + a * n + '}{x^{' + (n + 1) + '}}'), M('-\\frac{' + a * n + '}{' + poly([[1, n]]) + '}'), M('-\\frac{' + a + '}{x^{' + (n + 1) + '}}'), M('-\\frac{' + a * n + '}{x^{' + (n + 2) + '}}')], 'Write it as ' + M(a + 'x^{-' + n + '}') + ', then differentiate.'); }),
    G('second-poly', function () { var a = rint(2, 5), b = nz(-7, 7), c = nz(-9, 9); return nm('For ' + M('y = ' + poly([[a, 4], [b, 2], [c, 0]])) + ', ' + M(DY + ' = px^3 + qx') + '. Find ' + M('p + q') + '.', 4 * a + 2 * b, M('p = ' + 4 * a) + ' and ' + M('q = ' + 2 * b) + '.'); }),
    G('brackets', function () { var a = nz(-6, 7), b = nz(-6, 7); if (a + b === 0) b++; if (b === 0) b = 1; return mc('Differentiate ' + M('y = (' + lin(1, a) + ')(' + lin(1, b) + ')') + '.', M(lin(2, a + b)), [M('1'), M(lin(2, a * b)), M(lin(1, a + b)), M(lin(2, a - b === 0 ? a + b + 1 : a + b + 2))], 'Expand first: ' + M(poly([[1, 2], [a + b, 1], [a * b, 0]])) + ', then differentiate.'); }),
    S('meaning', mc('What does ' + M(DY) + ' tell you?', 'The gradient of the curve', ['The height of the curve', 'Where the curve crosses the $y$-axis', 'The area under the curve'], 'The derivative is the gradient rule.'))
  ] };

  /* ================= 3-4-T2 gradient at a point ================= */
  function cub() { var a = rint(1, 3), b = nz(-5, 5), c = nz(-7, 7), d = nz(-6, 6); return { a: a, b: b, c: c, d: d, y: 'y = ' + poly([[a, 3], [b, 2], [c, 1], [d, 0]]), dy: poly([[3 * a, 2], [2 * b, 1], [c, 0]]), g: function (x) { return 3 * a * x * x + 2 * b * x + c; }, f: function (x) { return a * x * x * x + b * x * x + c * x + d; } }; }
  B['3-4-T2'] = { title: 'Find the gradient at a given point', items: [
    G('forward', function () { var k = cub(), x = nz(-3, 3); return nm('Find the gradient of the curve ' + M(k.y) + ' at ' + M('x = ' + x) + '.', k.g(x), M(DY + ' = ' + k.dy) + '. At ' + M('x = ' + x) + ' this is ' + M(String(k.g(x))) + '.'); }),
    G('forward', function () { var a = nz(-5, 5), b = nz(-9, 9), x = nz(-4, 4); return nm('Find the gradient of ' + M('y = ' + poly([[a, 2], [b, 1]])) + ' when ' + M('x = ' + x) + '.', 2 * a * x + b, M(DY + ' = ' + lin(2 * a, b)) + ', then put ' + M('x = ' + x) + '.'); }),
    G('reverse-linear', function () { var a = nz(-4, 4), b = nz(-9, 9), c = nz(-5, 5), x = rint(-5, 6), g = 2 * a * x + b; return nm('The gradient of ' + M('y = ' + poly([[a, 2], [b, 1], [c, 0]])) + ' at point $P$ is ' + M(String(g)) + '. Find the $x$-coordinate of $P$.', x, 'Solve ' + M(lin(2 * a, b) + ' = ' + g) + '.'); }),
    G('reverse-linear', function () { var a = rint(1, 4), b = nz(-8, 8), x = nz(-4, 4), g = 2 * a * x + b, y = a * x * x + b * x; return mc('The gradient of ' + M('y = ' + poly([[a, 2], [b, 1]])) + ' is ' + M(String(g)) + ' at point $P$. Find the coordinates of $P$.', pt(x, y), [pt(x, g), pt(y, x), pt(-x, a * x * x - b * x), pt(x, y + 1), pt(x + 1, y), pt(x - 1, y)], 'Solve ' + M(lin(2 * a, b) + ' = ' + g) + ' to get ' + M('x = ' + x) + ', then put it into $y$.'); }),
    G('reverse-quadratic', function () { var p = rint(1, 4), m = rint(1, 3), g = 3 * m * p * p, c = nz(-5, 5); return nm('The curve ' + M('y = ' + poly([[m, 3], [c, 0]])) + ' has gradient ' + M(String(g)) + ' at two points. Find the positive $x$ value.', p, M(3 * m + 'x^2 = ' + g) + ', so ' + M('x^2 = ' + p * p) + '.'); }),
    G('reverse-quadratic', function () { var p, q; do { p = rint(-4, 2); q = p + 2 * rint(1, 3); } while (p + q === 0); var g = nz(-6, 9), b = -3 * (p + q), c = 6 * p * q + g, big = pick([true, false]); return nm('The gradient of ' + M('y = ' + poly([[2, 3], [b, 2], [c, 1]])) + ' is ' + M(String(g)) + ' at two points. Find the ' + (big ? 'bigger' : 'smaller') + ' $x$ value.', big ? q : p, M(poly([[6, 2], [2 * b, 1], [c, 0]]) + ' = ' + g) + ', so ' + M('6(x - ' + br(p) + ')(x - ' + br(q) + ') = 0') + '.'); }),
    G('height', function () { var k = cub(), x = nz(-2, 3); return nm('For ' + M(k.y) + ', find the $y$-coordinate of the point where ' + M('x = ' + x) + '.', k.f(x), 'Height comes from $y$, not from ' + M(DY) + '.'); }),
    G('fraction', function () { var x = pick([1, 2, 3, 4]), k = rint(1, 5), a = k * x * x; return nm('Find the gradient of ' + M('y = \\frac{' + a + '}{x}') + ' at ' + M('x = ' + x) + '.', -k, M(DY + ' = -\\frac{' + a + '}{x^2}') + ', which is ' + M(String(-k)) + '.'); }),
    S('method', mc('You want the gradient of a curve at $x = 3$. What do you do?', 'Put $x = 3$ into $\\frac{dy}{dx}$', ['Put $x = 3$ into $y$', 'Solve $\\frac{dy}{dx} = 3$', 'Solve $y = 3$'], 'The derivative gives steepness.')),
    S('method', mc('The gradient at $P$ is $5$. How do you find $x$?', 'Solve $\\frac{dy}{dx} = 5$', ['Put $x = 5$ into $\\frac{dy}{dx}$', 'Solve $y = 5$', 'Put $x = 5$ into $y$'], 'Set the gradient rule equal to the gradient.'))
  ] };

  /* ================= 3-4-T3 turning points ================= */
  function tp() { var p, q; do { p = rint(-3, 2); q = p + pick([2, 4]); } while (p + q === 0); var d = nz(-6, 6), b = -3 * (p + q) / 2, c = 3 * p * q; function f(x) { return x * x * x + b * x * x + c * x + d; } return { p: p, q: q, f: f, y: 'y = ' + poly([[1, 3], [b, 2], [c, 1], [d, 0]]), dy: poly([[3, 2], [2 * b, 1], [c, 0]]) }; }
  function tpw(t) { return M(t.dy + ' = 0') + ' gives ' + M('x = ' + t.p) + ' or ' + M('x = ' + t.q) + '.'; }
  B['3-4-T3'] = { title: 'Find the turning points of a curve', items: [
    G('x-values', function () { var t = tp(), big = pick([true, false]); return nm('The curve ' + M(t.y) + ' has two turning points. Find the ' + (big ? 'bigger' : 'smaller') + ' $x$ value.', big ? t.q : t.p, tpw(t)); }),
    G('y-values', function () { var t = tp(), big = pick([true, false]), x = big ? t.q : t.p; return nm('The curve ' + M(t.y) + ' has a turning point at ' + M('x = ' + x) + '. Find its $y$-coordinate.', t.f(x), 'Put ' + M('x = ' + x) + ' into the original equation.'); }),
    G('coordinates', function () { var t = tp(); return mc('Find the turning points of ' + M(t.y) + '.', pt(t.p, t.f(t.p)) + ' and ' + pt(t.q, t.f(t.q)), [pt(t.p, 0) + ' and ' + pt(t.q, 0), pt(-t.p, t.f(-t.p)) + ' and ' + pt(-t.q, t.f(-t.q)), pt(t.p, t.f(t.q)) + ' and ' + pt(t.q, t.f(t.p)), pt(t.p, t.f(t.p) + 1) + ' and ' + pt(t.q, t.f(t.q) + 1)], tpw(t) + ' Then put each into $y$.'); }),
    G('quadratic', function () { var h = nz(-6, 6), c = nz(-9, 9); return nm('Find the $x$-coordinate of the turning point of ' + M('y = ' + poly([[1, 2], [-2 * h, 1], [c, 0]])) + '.', h, M(lin(2, -2 * h) + ' = 0') + ', so ' + M('x = ' + h) + '.'); }),
    G('quadratic', function () { var a = pick([1, 2, 3, -1, -2]), h = nz(-4, 4), c = nz(-9, 9), y = c - a * h * h; return mc('Find the turning point of ' + M('y = ' + poly([[a, 2], [-2 * a * h, 1], [c, 0]])) + '.', pt(h, y), [pt(-h, a * h * h + 2 * a * h * h + c), pt(h, c), pt(h, 0), pt(y, h)], M(DY + ' = ' + lin(2 * a, -2 * a * h) + ' = 0') + ' gives ' + M('x = ' + h) + '.'); }),
    G('set-up', function () { var t = tp(); return mc('Which equation do you solve to find the turning points of ' + M(t.y) + '?', M(t.dy + ' = 0'), [M(t.y.slice(4) + ' = 0'), M(t.dy + ' = x'), M(t.dy + ' = 1'), M(t.dy + ' = y')], 'At a turning point the gradient is $0$.'); }),
    G('cubic-symmetric', function () { var p = rint(1, 5), d = nz(-9, 9); return nm('Find the positive $x$ value at a turning point of ' + M('y = ' + poly([[1, 3], [-3 * p * p, 1], [d, 0]])) + '.', p, M(poly([[3, 2], [-3 * p * p, 0]]) + ' = 0') + ', so ' + M('x^2 = ' + p * p) + '.'); }),
    G('count', function () { var p = rint(1, 6), s = pick([1, -1]); return nm('How many turning points does ' + M('y = ' + poly([[1, 3], [s * 3 * p, 1]])) + ' have?', s > 0 ? 0 : 2, M(poly([[3, 2], [s * 3 * p, 0]]) + ' = 0') + (s > 0 ? ' has no solutions.' : ' has two solutions.')); }),
    S('idea', mc('What is the gradient at a turning point?', '$0$', ['$1$', '$-1$', 'It depends on $y$'], 'The curve is flat there.')),
    S('idea', mc('You know $x$ at a turning point. How do you find $y$?', 'Put $x$ into the original equation', ['Put $x$ into $\\frac{dy}{dx}$', 'Set $y = 0$', 'Differentiate again'], 'The height comes from the curve itself.'))
  ] };

  /* ================= 3-4-T4 max or min ================= */
  B['3-4-T4'] = { title: 'Decide whether a point is a maximum or a minimum', items: [
    G('shape', function () { var a = nz(-6, 6), b = nz(-9, 9), c = nz(-9, 9); return mc('Is the turning point of ' + M('y = ' + poly([[a, 2], [b, 1], [c, 0]])) + ' a maximum or a minimum, and why?', a > 0 ? 'Minimum, because the number before $x^2$ is positive' : 'Maximum, because the number before $x^2$ is negative', [a > 0 ? 'Maximum, because the number before $x^2$ is positive' : 'Minimum, because the number before $x^2$ is negative', 'Maximum, because the number on its own is ' + (c > 0 ? 'positive' : 'negative'), 'Minimum, because the number on its own is ' + (c > 0 ? 'positive' : 'negative')], a > 0 ? 'The curve is a cup, so the point is at the bottom.' : 'The curve is a hill, so the point is at the top.'); }),
    G('signs', function () { var max = pick([true, false]), x = rint(-3, 6); return mc('At ' + M('x = ' + x) + ' a curve is flat. ' + M(DY) + ' is ' + (max ? 'positive' : 'negative') + ' just before and ' + (max ? 'negative' : 'positive') + ' just after. What is the point?', max ? 'A maximum' : 'A minimum', [max ? 'A minimum' : 'A maximum', 'A point where the curve crosses the $x$-axis', 'A point where the curve crosses the $y$-axis'], max ? 'Up then down is the top of a hill.' : 'Down then up is the bottom of a valley.'); }),
    G('classify-cubic', function () { var p = rint(1, 4), max = pick([true, false]), x = max ? -p : p; return mc('The curve ' + M('y = ' + poly([[1, 3], [-3 * p * p, 1]])) + ' has a stationary point at ' + M('x = ' + x) + '. What is it?', max ? 'A maximum' : 'A minimum', [max ? 'A minimum' : 'A maximum', 'Neither, because the gradient there is positive', 'Neither, because the gradient there is negative'], M(DY + ' = ' + poly([[3, 2], [-3 * p * p, 0]])) + ' goes from ' + (max ? 'positive to negative.' : 'negative to positive.')); }),
    G('test-value', function () { var p = rint(2, 6), x = p + pick([-1, 1]); return nm('For ' + M(DY + ' = ' + lin(2, -2 * p)) + ', find the gradient at ' + M('x = ' + x) + '.', 2 * x - 2 * p, M('2 \\times ' + x + ' - ' + 2 * p + ' = ' + (2 * x - 2 * p)) + '.'); }),
    G('unknown-letter', function () { var x = rint(1, 5), a = pick([1, 2, 3, -1, -2]), k = -2 * a * x; return nm('The curve ' + M('y = ' + tm(a, 'x^2') + ' + kx + 3') + ' has a stationary point at ' + M('x = ' + x) + '. Find $k$.', k, M(DY + ' = ' + tm(2 * a, 'x') + ' + k = 0') + ' at ' + M('x = ' + x) + '.'); }),
    G('unknown-letter', function () { var x = rint(1, 4), k = 2 * x * x * x; return nm('The curve ' + M('y = x^2 + \\frac{k}{x}') + ' has a stationary point at ' + M('x = ' + x) + '. Find $k$.', k, M(DY + ' = 2x - \\frac{k}{x^2} = 0') + ', so ' + M('k = 2x^3 = ' + k) + '.'); }),
    G('height', function () { var h = nz(-5, 5), c = rint(2, 20), a = pick([1, -1]), y = c - a * h * h; return nm('Find the ' + (a > 0 ? 'minimum' : 'maximum') + ' value of $y$ for ' + M('y = ' + poly([[a, 2], [-2 * a * h, 1], [c, 0]])) + '.', y, 'The turning point is at ' + M('x = ' + h) + ', where ' + M('y = ' + y) + '.'); }),
    G('height', function () { var x = rint(1, 6); return nm('Find the minimum value of ' + M('y = x + \\frac{' + x * x + '}{x}') + ' for positive $x$.', 2 * x, M('1 - \\frac{' + x * x + '}{x^2} = 0') + ' gives ' + M('x = ' + x) + ', so ' + M('y = ' + 2 * x) + '.'); }),
    S('rewrite', mc('Before you differentiate, how should you write $\\frac{16}{x}$?', '$16x^{-1}$', ['$16x$', '$x^{-16}$', '$-16x$'], 'Then the power rule works.')),
    S('signs', mc('The only stationary point of a curve has gradient signs $-$ before and $+$ after. What should you write?', 'It is a minimum, because the gradient goes from negative to positive', ['It is a maximum, because the gradient goes from negative to positive', 'Minimum', 'It is a minimum, because $y$ is positive'], 'Give the word and the reason.'))
  ] };

  /* ================= 3-4-T5 kinematics ================= */
  function mo() { var a = rint(1, 3), b = nz(-6, 6), c = nz(-9, 9); return { a: a, b: b, c: c, s: 's = ' + poly([[a, 3], [b, 2], [c, 1]], 't'), v: 'v = ' + poly([[3 * a, 2], [2 * b, 1], [c, 0]], 't'), ac: 'a = ' + poly([[6 * a, 1], [2 * b, 0]], 't') }; }
  var PART = 'A particle moves in a straight line. After $t$ seconds its displacement is $s$ metres. ';
  B['3-4-T5'] = { title: 'Kinematics - displacement, velocity and acceleration', items: [
    G('velocity', function () { var k = mo(), t = rint(1, 5), v = 3 * k.a * t * t + 2 * k.b * t + k.c; return nm(PART + M(k.s) + '. Find the velocity when ' + M('t = ' + t) + '.', v, M(k.v) + ', so ' + M('v = ' + v) + '.', { unit: 'm/s' }); }),
    G('velocity', function () { var k = mo(); return mc(PART + M(k.s) + '. Find an expression for the velocity.', M(k.v), [M(k.ac), M('v = ' + poly([[a3(k), 2], [2 * k.b, 1]], 't')), M('v = ' + poly([[k.a, 2], [k.b, 1], [k.c, 0]], 't')), M('v = ' + poly([[3 * k.a, 2], [k.b, 1], [k.c, 0]], 't'))], 'Differentiate $s$ with respect to $t$.'); }),
    G('acceleration', function () { var k = mo(), t = rint(1, 6), a = 6 * k.a * t + 2 * k.b; return nm(PART + M(k.s) + '. Find the acceleration when ' + M('t = ' + t) + '.', a, M(k.ac) + ', so ' + M('a = ' + a) + '.', { unit: 'm/s²' }); }),
    G('acceleration', function () { var k = mo(); return mc(PART + M(k.s) + '. Find an expression for the acceleration.', M(k.ac), [M(k.v.replace('v', 'a')), M('a = ' + poly([[6 * k.a, 1], [k.b, 0]], 't')), M('a = ' + poly([[3 * k.a, 1], [2 * k.b, 0]], 't')), M('a = ' + poly([[6 * k.a, 2], [2 * k.b, 1]], 't'))], 'Differentiate twice.'); }),
    G('at-rest', function () { var p = rint(1, 6); var m = rint(1, 3); return nm(PART + M('s = ' + poly([[m, 3], [-3 * m * p * p, 1]], 't')) + '. Find the time $t$ (positive) when the particle is at rest.', p, M('v = ' + poly([[3 * m, 2], [-3 * m * p * p, 0]], 't') + ' = 0') + ', so ' + M('t = ' + p) + '.', { unit: 's' }); }),
    G('at-rest', function () { var p = rint(2, 9), c = rint(1, 9); return nm(PART + M('s = ' + poly([[-1, 2], [2 * p, 1], [c, 0]], 't')) + '. When is the particle at rest?', p, M('v = ' + poly([[-2, 1], [2 * p, 0]], 't') + ' = 0') + ', so ' + M('t = ' + p) + '.', { unit: 's' }); }),
    G('zero-acceleration', function () { var a = rint(1, 3), t = rint(1, 5), b = -3 * a * t; return nm(PART + M('s = ' + poly([[a, 3], [b, 2], [2, 1]], 't')) + '. Find $t$ when the acceleration is zero.', t, M('a = ' + poly([[6 * a, 1], [2 * b, 0]], 't') + ' = 0') + ', so ' + M('t = ' + t) + '.', { unit: 's' }); }),
    G('displacement', function () { var k = mo(), t = rint(1, 4), s = k.a * t * t * t + k.b * t * t + k.c * t; return nm(PART + M(k.s) + '. Find the displacement when ' + M('t = ' + t) + '.', s, 'Put ' + M('t = ' + t) + ' straight into $s$. No differentiating.', { unit: 'm' }); }),
    S('ladder', mc('How do you get acceleration from displacement $s$?', 'Differentiate $s$ twice', ['Differentiate $s$ once', 'Divide $s$ by $t$', 'Set $s = 0$'], '$s$ to $v$ to $a$ is two steps.')),
    S('ladder', mc('A particle is "at rest". What does this mean?', '$v = 0$', ['$s = 0$', '$a = 0$', '$t = 0$'], 'At rest means the velocity is zero.'))
  ] };
  function a3(k) { return 3 * k.a; }

  /* ================= 3-4-T6 velocity or gradient equals a value ================= */
  B['3-4-T6'] = { title: 'Find when the velocity or gradient equals a value', items: [
    G('velocity-value', function () { var a = rint(1, 5), b = nz(-9, 9), t = rint(2, 8), v = 2 * a * t + b; return nm(PART + M('s = ' + poly([[a, 2], [b, 1]], 't')) + '. Find $t$ when the velocity is ' + M(String(v)) + ' m/s.', t, 'Solve ' + M(poly([[2 * a, 1], [b, 0]], 't') + ' = ' + v) + '.'); }),
    G('velocity-value', function () { var t = rint(2, 6), a = rint(1, 3), c = nz(-9, 9), v = 3 * a * t * t + c; return nm(PART + M('s = ' + poly([[a, 3], [c, 1]], 't')) + '. Find the positive $t$ when the velocity is ' + M(String(v)) + ' m/s.', t, M(poly([[3 * a, 2], [c, 0]], 't') + ' = ' + v) + ', so ' + M('t^2 = ' + t * t) + '.'); }),
    G('velocity-zero', function () { var p = rint(1, 4), q = p + 2 * rint(1, 3), big = pick([true, false]); return nm(PART + M('s = ' + poly([[2, 3], [-3 * (p + q), 2], [6 * p * q, 1]], 't')) + '. Find the ' + (big ? 'second' : 'first') + ' time when the velocity is zero.', big ? q : p, M('v = 6(t - ' + p + ')(t - ' + q + ') = 0') + '.'); }),
    G('gradient-value', function () { var x = rint(1, 6), a = rint(1, 3), c = nz(-9, 9), g = 3 * a * x * x + c; return nm('The curve ' + M('y = ' + poly([[a, 3], [c, 1]])) + ' has gradient ' + M(String(g)) + ' at a point with positive $x$. Find $x$.', x, M(poly([[3 * a, 2], [c, 0]]) + ' = ' + g) + ', so ' + M('x = ' + x) + '.'); }),
    G('gradient-value', function () { var x = rint(-6, 6), a = nz(-4, 4), b = nz(-9, 9), g = 2 * a * x + b; return nm('Find the value of $x$ where the gradient of ' + M('y = ' + poly([[a, 2], [b, 1]])) + ' is ' + M(String(g)) + '.', x, 'Solve ' + M(lin(2 * a, b) + ' = ' + g) + '.'); }),
    G('inequality-quadratic', function () { var p = rint(2, 7), neg = pick([true, false]); var inside = M('-' + p + ' \\lt x \\lt ' + p), out = M('x \\lt -' + p) + ' or ' + M('x \\gt ' + p); return mc('For which $x$ is the gradient of ' + M('y = ' + poly([[1, 3], [-3 * p * p, 1]])) + ' ' + (neg ? 'negative' : 'positive') + '?', neg ? inside : out, [neg ? out : inside, M('x \\lt ' + p), M('x \\gt ' + p)], M(DY + ' = 3(x^2 - ' + p * p + ')') + '. It is negative between $-' + p + '$ and $' + p + '$.'); }),
    G('inequality-quadratic', function () { var p = rint(1, 3), q = p + 2 * rint(1, 3); return mc('For ' + M('y = ' + poly([[2, 3], [-3 * (p + q), 2], [6 * p * q, 1]])) + ', when is the gradient negative?', M(p + ' \\lt x \\lt ' + q), [M('x \\lt ' + p) + ' or ' + M('x \\gt ' + q), M('-' + q + ' \\lt x \\lt -' + p), M('x \\lt ' + q)], M(DY + ' = 6(x - ' + p + ')(x - ' + q + ')') + ' is negative between the two values.'); }),
    G('inequality-linear', function () { var h = nz(-6, 6), neg = pick([true, false]); return mc('For which $x$ is the gradient of ' + M('y = ' + poly([[1, 2], [-2 * h, 1]])) + ' ' + (neg ? 'negative' : 'positive') + '?', M('x ' + (neg ? '\\lt ' : '\\gt ') + h), [M('x ' + (neg ? '\\gt ' : '\\lt ') + h), M('x ' + (neg ? '\\lt ' : '\\gt ') + (-h)), M('x ' + (neg ? '\\gt ' : '\\lt ') + (-h))], M(DY + ' = ' + lin(2, -2 * h)) + ', which is ' + (neg ? 'below' : 'above') + ' $0$ when this is true.'); }),
    S('translate', mc('"The gradient is negative." What do you write?', '$\\frac{dy}{dx} \\lt 0$', ['$y \\lt 0$', '$x \\lt 0$', '$\\frac{dy}{dx} = 0$'], 'Gradient means the derivative.')),
    S('translate', mc('"The velocity is $12$ m/s." What do you write?', '$\\frac{ds}{dt} = 12$', ['$s = 12$', '$t = 12$', '$\\frac{dv}{dt} = 12$'], 'Velocity is the derivative of displacement.'))
  ] };

  /* ================= 3-4-T7 gradient off a graph ================= */
  function tanQ() {
    var a = pick([0.5, -0.5]), h = rint(-1, 1), k = a > 0 ? -3 : 3, d = pick([-2, -1, 1, 2]), x = h + d, y = a * d * d + k, m = 2 * a * d;
    function f(z) { return a * (z - h) * (z - h) + k; }
    function g(z) { return y + m * (z - x); }
    return { x: x, y: y, m: m, svg: plot({ x0: -5, x1: 5, y0: -6, y1: 6, w: 340, h: 340, curves: [{ f: f }, { f: g, col: '#3B465A' }], points: [[x, y, 'P']] }) };
  }
  B['3-4-T7'] = { title: 'Read gradient information off a graph', items: [
    G('tangent', function () { var t = tanQ(); return nm('A tangent is drawn to the curve at $P$. Find the gradient of the curve at $P$.', t.m, 'Take two points on the tangent. Change in $y$ over change in $x$ is ' + M(String(t.m)) + '.', { svg: t.svg, tol: 0.05 }); }),
    G('tangent', function () { var x1 = rint(0, 3), y1 = rint(1, 9), dx = pick([2, 4, 5]), m = pick([-4, -3, -2, 2, 3, 1.5, 0.5]); return nm('A tangent to a curve passes through ' + pt(x1, y1) + ' and ' + pt(x1 + dx, y1 + m * dx) + '. Estimate the gradient of the curve where the tangent touches.', m, M('\\frac{' + clean(m * dx) + '}{' + dx + '} = ' + m) + '.'); }),
    G('zero', function () { var p = rint(-3, -1), q = p + rint(3, 5), mx = pick([true, false]); function f(z) { return (mx ? -1 : 1) * 0.5 * (z - p) * (z - q); } var h = (p + q) / 2; return nm('Use the graph. At what value of $x$ is the gradient zero?', h, 'The curve turns at ' + M('x = ' + h) + '.', { svg: plot({ x0: -5, x1: 5, y0: -8, y1: 8, h: 300, curves: [{ f: f }] }), tol: 0.1 }); }),
    G('sign', function () { var up = pick([true, false]), h = rint(-1, 1), x = h + pick([-2, 2]), s = up ? 1 : -1; function f(z) { return s * 0.5 * (z - h) * (z - h) - s * 2; } var g = s * (x - h); return mc('Look at the curve at $P$. What can you say about the gradient there?', g > 0 ? 'It is positive' : 'It is negative', [g > 0 ? 'It is negative' : 'It is positive', 'It is zero', 'A curve has no gradient'], 'At $P$ the curve goes ' + (g > 0 ? 'up' : 'down') + ' from left to right.', { svg: plot({ x0: -5, x1: 5, y0: -6, y1: 6, curves: [{ f: f }], points: [[x, f(x), 'P']] }) }); }),
    G('steepest', function () { var a = rint(1, 2), b = a + rint(1, 2), c = b + rint(1, 2); var xs = [a, b, c]; var big = pick([2, 3, 4]); return mc('On the curve ' + M('y = x^2') + ', at which point is the gradient largest?', M('x = ' + (c + big)), [M('x = ' + a), M('x = ' + b), M('x = 0')], 'For positive $x$, the curve gets steeper as $x$ grows.'); }),
    G('estimate', function () { var t = rint(1, 4), d = rint(2, 9) * t; return nm('A tangent to a distance-time curve goes through ' + pt(0, 0) + ' and ' + pt(t, d) + '. Estimate the speed where the tangent touches.', d / t, M(d + ' \\div ' + t + ' = ' + d / t) + '.'); }),
    S('method', mc('How do you estimate the gradient of a curve at one point?', 'Draw a tangent there and find its gradient', ['Join two points on the curve with a chord', 'Divide $y$ by $x$ at the point', 'Read the $y$ value'], 'The tangent has the same steepness as the curve at that point.')),
    S('method', mc('Which two points are best for finding the gradient of a tangent?', 'Two points far apart on the tangent', ['Two points very close together', 'The origin and any point on the curve', 'Two points on the curve'], 'Far apart points give a smaller reading error.')),
    S('zero', mc('Where is the gradient of a smooth curve zero?', 'At its turning points', ['Where it crosses the $y$-axis', 'Where it crosses the $x$-axis', 'Where it is steepest'], 'At a turning point the tangent is flat.')),
    S('sign', mc('A curve goes down from left to right at a point. The gradient there is:', 'negative', ['positive', 'zero', 'always $1$'], 'Down means $y$ gets smaller as $x$ grows.'))
  ] };

  /* ================= 3-4-T8 unknown constants ================= */
  function ab() { var a = nz(-4, 4), b = nz(-6, 6), x = pick([-2, -1, 1, 2, 3]); return { a: a, b: b, x: x, y: a * x * x * x + b * x * x, g: 3 * a * x * x + 2 * b * x }; }
  function abq(t) { return 'The curve ' + M('y = ax^3 + bx^2') + ' goes through ' + pt(t.x, t.y) + '. The gradient at this point is ' + M(String(t.g)) + '. '; }
  function abw(t) { return 'Solve ' + M(poly([[t.x * t.x * t.x, 1]], 'a') + (t.x * t.x === 1 ? ' + b' : ' + ' + t.x * t.x + 'b') + ' = ' + t.y) + ' and ' + M(poly([[3 * t.x * t.x, 1]], 'a') + (2 * t.x < 0 ? ' - ' : ' + ') + Math.abs(2 * t.x) + 'b = ' + t.g) + '.'; }
  B['3-4-T8'] = { title: 'Find unknown constants using calculus', items: [
    G('find-a', function () { var t = ab(); return nm(abq(t) + 'Find $a$.', t.a, abw(t)); }),
    G('find-b', function () { var t = ab(); return nm(abq(t) + 'Find $b$.', t.b, abw(t)); }),
    G('point-equation', function () { var t = ab(); function e(c1, c2, r) { return M(poly([[c1, 1]], 'a') + (c2 < 0 ? ' - ' : ' + ') + (Math.abs(c2) === 1 ? '' : Math.abs(c2)) + 'b = ' + r); } var x = t.x; return mc('The point ' + pt(x, t.y) + ' is on ' + M('y = ax^3 + bx^2') + '. Which equation does this give?', e(x * x * x, x * x, t.y), [e(x * x * x, x * x, t.y + 1), e(3 * x * x, 2 * x, t.y), e(x * x * x, x * x, -t.y), e(x * x * x, -x * x, t.y)], 'Put ' + M('x = ' + x) + ' and ' + M('y = ' + t.y) + ' into the curve.'); }),
    G('gradient-equation', function () { var x = pick([2, 3, 4, 5]), g = rint(5, 30); function e(c1, c2) { return M(c1 + 'a + ' + (c2 === 1 ? '' : c2) + 'b = ' + g); } return mc('The curve ' + M('y = ax^3 + bx^2') + ' has gradient ' + M(String(g)) + ' when ' + M('x = ' + x) + '. Which equation is this?', e(3 * x * x, 2 * x), [e(x * x * x, x * x), e(x * x, x), e(3 * x, 2)], M(DY + ' = 3ax^2 + 2bx') + ', then put ' + M('x = ' + x) + '.'); }),
    G('one-unknown', function () { var a = nz(-8, 8), x = nz(-4, 4), b = nz(-6, 6), g = 2 * a * x + b; return nm('The curve ' + M('y = ax^2' + (b < 0 ? ' - ' : ' + ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'x') + ' has gradient ' + M(String(g)) + ' when ' + M('x = ' + x) + '. Find $a$.', a, M(tm(2 * x, 'a') + sg(b) + ' = ' + g) + '.'); }),
    G('one-unknown', function () { var k = nz(-9, 9), x = nz(-3, 3), y = x * x * x + k * x; return nm('The point ' + pt(x, y) + ' is on ' + M('y = x^3 + kx') + '. Find $k$.', k, M(y + ' = ' + x * x * x + ' + ' + br(x) + 'k') + '.'); }),
    G('turning', function () { var p = rint(1, 4), a = -2 * p, b = nz(-9, 9) + p * p, y = p * p + a * p + b; return nm('The curve ' + M('y = x^2 + ax + b') + ' has a turning point at ' + pt(p, y) + '. Find $b$.', b, M('2 \\times ' + p + ' + a = 0') + ' gives ' + M('a = ' + a) + '. Then use the point.'); }),
    G('turning', function () { var p = rint(1, 6), m = rint(1, 3); return nm('The curve ' + M('y = ' + tm(m, 'x^2') + ' + ax + 4') + ' has a turning point at ' + M('x = ' + p) + '. Find $a$.', -2 * m * p, M(DY + ' = ' + tm(2 * m, 'x') + ' + a = 0') + ' at ' + M('x = ' + p) + '.'); }),
    S('method', mc('You know the gradient of a curve at a point. Where do you put it?', 'Equal to $\\frac{dy}{dx}$ at that $x$', ['Equal to $y$', 'In place of $x$', 'In place of $a$'], 'The gradient lives in the derivative.')),
    S('method', mc('A curve has two unknown letters. How many equations do you need?', '$2$', ['$1$', '$3$', '$4$'], 'Two unknowns need two facts.'))
  ] };

  /* ================= 3-4-T9 max or min in practice ================= */
  B['3-4-T9'] = { title: 'Maximum or minimum in a practical problem', items: [
    G('height', function () { var k = rint(2, 8), u = 10 * k; return nm('A ball has height ' + M('h = ' + u + 't - 5t^2') + ' metres after $t$ seconds. When is it highest?', k, M(u + ' - 10t = 0') + ', so ' + M('t = ' + k) + '.', { unit: 's' }); }),
    G('height', function () { var k = rint(2, 7), u = 10 * k, c = rint(1, 9); return nm('A stone has height ' + M('h = ' + c + ' + ' + u + 't - 5t^2') + ' metres. Find its greatest height.', 5 * k * k + c, 'The top is at ' + M('t = ' + k) + ', so ' + M('h = ' + (5 * k * k + c)) + '.', { unit: 'm' }); }),
    G('area', function () { var x = rint(3, 25), L = 4 * x; return nm('A farmer has ' + L + ' metres of fence for three sides of a field next to a wall. The two short sides are $x$ metres, so the area is ' + M('A = x(' + L + ' - 2x)') + '. Find $x$ for the biggest area.', x, M(L + ' - 4x = 0') + ', so ' + M('x = ' + x) + '.', { unit: 'm' }); }),
    G('area', function () { var x = rint(3, 20), P = 4 * x; return nm('A rectangle has sides $x$ and ' + M(2 * x + ' - x') + ' centimetres. Find the largest area it can have.', x * x, M('A = ' + 2 * x + 'x - x^2') + ' is biggest at ' + M('x = ' + x) + ', giving ' + M(String(x * x)) + '.', { unit: 'cm²' }); }),
    G('cost', function () { var x = rint(2, 15), c = rint(5, 40); return nm('The cost of making $x$ items is ' + M('C = ' + poly([[1, 2], [-2 * x, 1], [x * x + c, 0]])) + ' dollars. What is the lowest cost?', c, M(lin(2, -2 * x) + ' = 0') + ' gives ' + M('x = ' + x) + ', and ' + M('C = ' + c) + '.', { unit: 'dollars' }); }),
    G('cost', function () { var x = rint(2, 12); return nm('A cost is ' + M('C = x + \\frac{' + x * x + '}{x}') + ' for positive $x$. Find the value of $x$ that gives the least cost.', x, M('1 - \\frac{' + x * x + '}{x^2} = 0') + ', so ' + M('x = ' + x) + '.'); }),
    G('velocity', function () { var p = rint(2, 8), c = rint(1, 9); return nm(PART + M('s = ' + poly([[-1, 3], [3 * p, 2], [c, 1]], 't')) + '. When is the velocity greatest?', p, M('v = ' + poly([[-3, 2], [6 * p, 1], [c, 0]], 't')) + '. Then ' + M('\\frac{dv}{dt} = -6t + ' + 6 * p + ' = 0') + '.', { unit: 's' }); }),
    G('direction', function () { var p = rint(1, 4), q = p + 2 * rint(1, 3); return mc(PART + M('s = ' + poly([[2, 3], [-3 * (p + q), 2], [6 * p * q, 1]], 't')) + '. When is it moving backwards (velocity negative)?', M(p + ' \\lt t \\lt ' + q), [M('0 \\lt t \\lt ' + p), M('t \\gt ' + q), M('t \\lt ' + p) + ' or ' + M('t \\gt ' + q)], M('v = 6(t - ' + p + ')(t - ' + q + ')') + ' is negative between the two times.'); }),
    G('direction', function () { var p = rint(1, 5), q = p + rint(1, 4); return mc('Particle $P$ has velocity ' + M(lin(1, -p).replace('x', 't')) + ' and particle $Q$ has velocity ' + M(lin(1, -q).replace('x', 't')) + '. When do they move in opposite directions?', M(p + ' \\lt t \\lt ' + q), [M('0 \\lt t \\lt ' + p), M('t \\gt ' + q), M('t \\lt ' + p) + ' or ' + M('t \\gt ' + q)], 'Between the two times one velocity is positive and the other is negative.'); }),
    S('method', mc('A formula gives the area $A$ in terms of $x$. How do you find the biggest area?', 'Solve $\\frac{dA}{dx} = 0$, then put $x$ into $A$', ['Solve $A = 0$', 'Put $x = 0$ into $A$', 'Solve $\\frac{dA}{dx} = A$'], 'The maximum is at a turning point.'))
  ] };

  /* ================= 4-1-T1 parallel lines ================= */
  var PAR = 'Two lines are parallel and a third line crosses them. ';
  function pairQ(kind) {
    var x = rint(35, 145); if (x === 90) x = 92;
    var same = kind !== 'co', ans = same ? x : 180 - x;
    var name = kind === 'alt' ? 'alternate' : kind === 'cor' ? 'corresponding' : 'co-interior';
    return nm(PAR + 'One angle is $' + x + DEG + '$. Find its ' + name + ' angle.', ans, same ? name.charAt(0).toUpperCase() + name.slice(1) + ' angles are equal.' : 'Co-interior angles add to $180' + DEG + '$: ' + M('180 - ' + x + ' = ' + ans) + '.', { unit: 'degrees' });
  }
  B['4-1-T1'] = { title: 'Angles on parallel lines', items: [
    G('alternate', function () { return pairQ('alt'); }),
    G('corresponding', function () { return pairQ('cor'); }),
    G('co-interior', function () { return pairQ('co'); }),
    G('two-steps', function () { var b = rint(50, 75), top = 180 - 2 * b; return nm('Triangle $ABC$ has ' + M('AB = AC') + ' and angle ' + M('A = ' + top + DEG) + '. A line through $A$ is parallel to $BC$. Find the angle between this line and $AB$, outside the triangle.', b, 'Angle ' + M('ABC = ' + b + DEG) + ' (isosceles). The wanted angle is alternate to it.', { unit: 'degrees' }); }),
    G('two-steps', function () { var a = rint(35, 75), b = rint(40, 75); return nm('Line $PQ$ is parallel to $BC$ and passes through $A$. Angle ' + M('PAB = ' + a + DEG) + ' and angle ' + M('QAC = ' + b + DEG) + '. Find angle $BAC$.', 180 - a - b, 'Angles on a straight line at $A$ add to $180' + DEG + '$.', { unit: 'degrees' }); }),
    G('straight-line', function () { var x = rint(25, 155); return nm('Two angles lie on a straight line. One is $' + x + DEG + '$. Find the other.', 180 - x, 'Angles on a straight line add to $180' + DEG + '$.', { unit: 'degrees' }); }),
    G('reason', function () { var k = pick([['alternate', 'Alternate angles are equal', 'Two equal angles sit inside a Z shape'], ['corresponding', 'Corresponding angles are equal', 'Two equal angles sit in an F shape'], ['co-interior', 'Co-interior angles add to $180' + DEG + '$', 'Two angles sit inside a C shape'], ['opposite', 'Vertically opposite angles are equal', 'Two angles face each other where two lines cross']]); var all = ['Alternate angles are equal', 'Corresponding angles are equal', 'Co-interior angles add to $180' + DEG + '$', 'Vertically opposite angles are equal']; return mc(k[2] + '. Which reason do you write?', k[1], all, 'This is the rule for that shape.'); }),
    G('algebra', function () { var x = rint(10, 30), k = rint(2, 4), c = rint(5, 30), v = k * x + c; return nm(PAR + 'Two alternate angles are ' + M('(' + k + 'x + ' + c + ')' + DEG) + ' and $' + v + DEG + '$. Find $x$.', x, M(k + 'x + ' + c + ' = ' + v) + '.'); }),
    G('algebra', function () { var x = rint(15, 40), a = rint(2, 3), c = 180 - a * x - 2 * x; return nm(PAR + 'Two co-interior angles are ' + M(a + 'x' + DEG) + ' and ' + M('(' + lin(2, c) + ')' + DEG) + '. Find $x$.', x, M(lin(a + 2, c) + ' = 180') + '.'); }),
    S('reason', mc('A question says "give a reason for each stage". Which answer earns the marks?', '$65' + DEG + '$ (alternate angles are equal)', ['$65' + DEG + '$', '$65' + DEG + '$ (Z angles)', '$65' + DEG + '$ (it looks equal)'], 'Write the proper name of the rule.'))
  ] };

  /* ================= 4-1-T2 triangle angle sum ================= */
  function tri() { var x, a, b, c1, c2, third; do { x = rint(12, 30); a = rint(2, 4); c1 = rint(5, 30); c2 = nz(-10, 30); third = 180 - (a * x + c1) - (x + c2); } while (third < 25 || third > 100 || x + c2 < 10); return { x: x, a: a, c1: c1, c2: c2, third: third, list: M('(' + a + 'x + ' + c1 + ')' + DEG) + ', ' + M('(x' + sg(c2) + ')' + DEG) + ' and $' + third + DEG + '$' }; }
  function triW(t) { return M((t.a + 1) + 'x' + sg(t.c1 + t.c2 + t.third) + ' = 180') + ', so ' + M('x = ' + t.x) + '.'; }
  B['4-1-T2'] = { title: 'Angle sum and exterior angle of a triangle', items: [
    G('third-angle', function () { var a = rint(25, 90), b = rint(20, 85); return nm('Two angles of a triangle are $' + a + DEG + '$ and $' + b + DEG + '$. Find the third angle.', 180 - a - b, M('180 - ' + a + ' - ' + b + ' = ' + (180 - a - b)) + '.', { unit: 'degrees' }); }),
    G('solve-x', function () { var t = tri(); return nm('The angles of a triangle are ' + t.list + '. Find $x$.', t.x, triW(t)); }),
    G('solve-x', function () { var x = rint(10, 25), a = rint(1, 3), b = rint(1, 3), c = 180 - (a + b + 1) * x; return nm('The angles of a triangle are ' + M((a === 1 ? '' : a) + 'x' + DEG) + ', ' + M((b === 1 ? '' : b) + 'x' + DEG) + ' and ' + M('(x + ' + c + ')' + DEG) + '. Find $x$.', x, M((a + b + 1) + 'x + ' + c + ' = 180') + '.'); }),
    G('largest', function () { var t = tri(), l = Math.max(t.a * t.x + t.c1, t.x + t.c2, t.third); return nm('The angles of a triangle are ' + t.list + '. Find the biggest angle.', l, triW(t) + ' Then work out each angle.', { unit: 'degrees' }); }),
    G('exterior', function () { var a = rint(30, 80), b = rint(30, 80); return nm('Two inside angles of a triangle are $' + a + DEG + '$ and $' + b + DEG + '$. Find the exterior angle at the third corner.', a + b, 'The exterior angle equals the two opposite inside angles added.', { unit: 'degrees' }); }),
    G('exterior', function () { var a = rint(30, 75), e = a + rint(30, 80); return nm('An exterior angle of a triangle is $' + e + DEG + '$. One opposite inside angle is $' + a + DEG + '$. Find the other opposite inside angle.', e - a, M(e + ' - ' + a + ' = ' + (e - a)) + '.', { unit: 'degrees' }); }),
    G('exterior', function () { var x = rint(20, 40), c = rint(5, 30), d = rint(30, 60), e = x + c + d; return nm('An exterior angle of a triangle is $' + e + DEG + '$. The opposite inside angles are ' + M('(x + ' + c + ')' + DEG) + ' and $' + d + DEG + '$. Find $x$.', x, M('x + ' + c + ' + ' + d + ' = ' + e) + '.'); }),
    G('isosceles', function () { var b = rint(40, 80); return nm('The two base angles of an isosceles triangle are both $' + b + DEG + '$. Find the third angle.', 180 - 2 * b, M('180 - 2 \\times ' + b + ' = ' + (180 - 2 * b)) + '.', { unit: 'degrees' }); }),
    G('set-up', function () { var t = tri(), s = (t.a + 1) + 'x' + sg(t.c1 + t.c2 + t.third); return mc('The angles of a triangle are ' + t.list + '. Which equation is correct?', M(s + ' = 180'), [M(s + ' = 360'), M(s + ' = 90'), M((t.a + 1) + 'x' + sg(t.c1 + t.c2) + ' = 180')], 'All three angles add to $180' + DEG + '$.'); }),
    S('rule', mc('What do the angles in a triangle add up to?', '$180' + DEG + '$', ['$90' + DEG + '$', '$270' + DEG + '$', '$360' + DEG + '$'], 'The three corners make a straight line.'))
  ] };

  /* ================= 4-1-T3 isosceles and equilateral ================= */
  B['4-1-T3'] = { title: 'Isosceles and equilateral triangles', items: [
    G('base-angle', function () { var t = 2 * rint(10, 70); return nm('An isosceles triangle has $' + t + DEG + '$ between its equal sides. Find one base angle.', (180 - t) / 2, M('(180 - ' + t + ') \\div 2 = ' + (180 - t) / 2) + '.', { unit: 'degrees' }); }),
    G('top-angle', function () { var b = rint(25, 85); return nm('A base angle of an isosceles triangle is $' + b + DEG + '$. Find the angle between the equal sides.', 180 - 2 * b, M('180 - 2 \\times ' + b + ' = ' + (180 - 2 * b)) + '.', { unit: 'degrees' }); }),
    G('algebra', function () { var x = rint(15, 22), c = rint(1, 20), k = 3, d = k * x + c - 2 * x; return nm('The two equal angles of an isosceles triangle are ' + M('(3x + ' + c + ')' + DEG) + ' and ' + M('(2x' + sg(d) + ')' + DEG) + '. Find $x$.', x, M('3x + ' + c + ' = 2x' + sg(d)) + '.'); }),
    G('equilateral', function () { var x = rint(8, 20), k = rint(2, 4), c = 60 - k * x; return nm('An angle of an equilateral triangle is ' + M('(' + k + 'x' + sg(c) + ')' + DEG) + '. Find $x$.', x, 'Every angle is $60' + DEG + '$: ' + M(k + 'x' + sg(c) + ' = 60') + '.'); }),
    G('equilateral', function () { var s = rint(3, 25); return nm('An equilateral triangle has perimeter ' + 3 * s + ' cm. Find one side.', s, 'All three sides are equal: divide by $3$.', { unit: 'cm' }); }),
    G('area-side', function () { var x = rint(4, 14), C = pick([30, 150]), A = x * x / 4; return nm('An isosceles triangle has two equal sides of $x$ cm with $' + C + DEG + '$ between them. Its area is $' + A + '$ cm². Find $x$.', x, M('\\frac{1}{2}x^2 \\sin ' + C + DEG + ' = ' + A) + ', and ' + M('\\sin ' + C + DEG + ' = 0.5') + ', so ' + M('x^2 = ' + x * x) + '.', { unit: 'cm' }); }),
    G('area-side', function () { var C = pick([40, 50, 70, 100, 110, 130]), A = rint(20, 90), x = R.roundSf(Math.sqrt(2 * A / Math.sin(rad(C))), 3); return nm('Two equal sides of length $x$ cm have $' + C + DEG + '$ between them. The area is $' + A + '$ cm². Find $x$ to 3 significant figures.', x, M('x^2 = \\frac{2 \\times ' + A + '}{\\sin ' + C + DEG + '}') + ', then square root.', { unit: 'cm', tol: x >= 10 ? 0.05 : 0.005 }); }),
    G('area', function () { var s = rint(4, 20), A = R.roundSf(s * s / 2 * Math.sin(rad(60)), 3); return nm('Find the area of an equilateral triangle with side ' + s + ' cm. Give 3 significant figures.', A, M('\\frac{1}{2} \\times ' + s + ' \\times ' + s + ' \\times \\sin 60' + DEG) + '.', { unit: 'cm²', tol: A >= 100 ? 0.5 : A >= 10 ? 0.05 : 0.005 }); }),
    S('facts', mc('What is true about an isosceles triangle?', 'It has two equal sides and two equal angles', ['It has three equal sides', 'It always has a right angle', 'All its angles are different'], 'Equal sides face equal angles.')),
    S('facts', mc('Two equal sides are $x$ with angle $C$ between them. What is the area?', '$\\frac{1}{2}x^2 \\sin C$', ['$x^2 \\sin C$', '$\\frac{1}{2}x \\sin C$', '$\\frac{1}{2}x^2 \\cos C$'], 'Use $\\frac{1}{2}ab\\sin C$ with $a = b = x$.'))
  ] };

  /* ================= 4-1-T4 angles with algebra ================= */
  function sl() { var x = rint(12, 30), a = rint(2, 4), b = rint(1, 3), c1 = rint(1, 30), c2 = 180 - (a + b) * x - c1; return { x: x, a: a, b: b, c1: c1, c2: c2, A: '(' + lin(a, c1) + ')' + DEG, Bb: '(' + lin(b, c2) + ')' + DEG }; }
  B['4-1-T4'] = { title: 'Angles with algebra', items: [
    G('straight-line', function () { var t = sl(); return nm('Angles ' + M(t.A) + ' and ' + M(t.Bb) + ' lie on a straight line. Find $x$.', t.x, M(lin(t.a + t.b, t.c1 + t.c2) + ' = 180') + '.'); }),
    G('straight-line', function () { var t = sl(); return nm('Angles ' + M(t.A) + ' and ' + M(t.Bb) + ' lie on a straight line. Find the size of the first angle.', t.a * t.x + t.c1, 'First ' + M('x = ' + t.x) + ', then put it in.', { unit: 'degrees' }); }),
    G('opposite', function () { var x = rint(10, 35), c = rint(10, 40), d = c - x; return nm('Vertically opposite angles are ' + M('(' + lin(3, d) + ')' + DEG) + ' and ' + M('(2x + ' + c + ')' + DEG) + '. Find $x$.', x, 'They are equal: ' + M('3x' + sg(d) + ' = 2x + ' + c) + '.'); }),
    G('point', function () { var x = rint(20, 35), c = 360 - 9 * x; return nm('Angles round a point are ' + M('2x' + DEG) + ', ' + M('3x' + DEG) + ', ' + M('4x' + DEG) + ' and $' + c + DEG + '$. Find $x$.', x, M('9x + ' + c + ' = 360') + '.'); }),
    G('parallel-test', function () { var a = rint(50, 130), yes = pick([true, false]), b = yes ? 180 - a : 180 - a + pick([-6, -4, 4, 6]); return mc('Two co-interior angles are $' + a + DEG + '$ and $' + b + DEG + '$. Are the lines parallel?', yes ? 'Yes, because they add to $180' + DEG + '$' : 'No, because they do not add to $180' + DEG + '$', [yes ? 'No, because they are not equal' : 'Yes, because they are co-interior', yes ? 'No, because they do not add to $360' + DEG + '$' : 'Yes, because they add to $180' + DEG + '$', 'Yes, because all lines are parallel'], M(a + ' + ' + b + ' = ' + (a + b)) + '.'); }),
    G('parallel-test', function () { var x = rint(20, 40), c = rint(5, 30), v = 2 * x + c; return nm('Two alternate angles are ' + M('(2x + ' + c + ')' + DEG) + ' and $' + v + DEG + '$. What value of $x$ makes the lines parallel?', x, 'For parallel lines alternate angles are equal: ' + M('2x + ' + c + ' = ' + v) + '.'); }),
    G('equation', function () { var t = sl(), s = lin(t.a + t.b, t.c1 + t.c2); return mc('Angles ' + M(t.A) + ' and ' + M(t.Bb) + ' lie on a straight line. Which equation is right?', M(s + ' = 180'), [M(s + ' = 360'), M(s + ' = 90'), M(lin(t.a, t.c1) + ' = ' + lin(t.b, t.c2))], 'Angles on a straight line add to $180' + DEG + '$.'); }),
    G('right-angle', function () { var x = rint(5, 18), a = rint(2, 3), c = 90 - (a + 1) * x; return nm('Angles ' + M(a + 'x' + DEG) + ' and ' + M('(x' + sg(c) + ')' + DEG) + ' make a right angle. Find $x$.', x, M((a + 1) + 'x' + sg(c) + ' = 90') + '.'); }),
    S('method', mc('You must show that two lines are parallel. Which can you NOT do?', 'Start by saying the lines are parallel', ['Use angles on a straight line', 'Use vertically opposite angles', 'Solve for $x$ first'], 'You cannot use the thing you want to show.')),
    S('method', mc('Which shows that two lines are parallel?', 'Alternate angles are equal', ['Angles on a straight line add to $180' + DEG + '$', 'Vertically opposite angles are equal', 'Angles round a point add to $360' + DEG + '$'], 'The other facts are true for any lines.'))
  ] };

  /* ================= 4-2 polygons ================= */
  var SIDES = [3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 30, 36, 40, 45, 60, 72];
  B['4-2-T1'] = { title: 'Exterior angle to number of sides', items: [
    G('sides', function () { var n = pick(SIDES.slice(2)), e = clean(360 / n); return nm('Each exterior angle of a regular polygon is $' + e + DEG + '$. How many sides does it have?', n, M('360 \\div ' + e + ' = ' + n) + '.'); }),
    G('sides', function () { var n = pick([15, 18, 20, 24, 30, 36, 40, 45, 60, 72, 90, 120]), e = clean(360 / n); return nm('A regular polygon has exterior angle $' + e + DEG + '$. Find the number of sides.', n, M('360 \\div ' + e + ' = ' + n) + '.'); }),
    G('exterior', function () { var n = pick(SIDES); return nm('Find one exterior angle of a regular polygon with ' + n + ' sides.', 360 / n, M('360 \\div ' + n + ' = ' + clean(360 / n)) + '.', { unit: 'degrees' }); }),
    G('working', function () { var n = pick([8, 9, 10, 12, 15, 18]), e = 360 / n; return mc('An exterior angle of a regular polygon is $' + e + DEG + '$. Which working gives the number of sides?', M('360 \\div ' + e), [M('180 \\div ' + e), M('360 \\times ' + e), M('(180 - ' + e + ') \\div 2')], 'Exterior angles add to $360' + DEG + '$.'); }),
    G('interior', function () { var n = pick(SIDES), e = clean(360 / n); return nm('A regular polygon has exterior angle $' + e + DEG + '$. Find its interior angle.', 180 - e, M('180 - ' + e + ' = ' + clean(180 - e)) + '.', { unit: 'degrees' }); }),
    G('name', function () { var list = [[5, 'Pentagon'], [6, 'Hexagon'], [8, 'Octagon'], [10, 'Decagon']], k = pick(list); return mc('A regular polygon has exterior angle $' + 360 / k[0] + DEG + '$. What is its name?', k[1], list.map(function (z) { return z[1]; }), M('360 \\div ' + 360 / k[0] + ' = ' + k[0]) + ' sides.'); }),
    G('which', function () { var n = pick([8, 9, 10, 12, 15]), e = clean(360 / n); return mc('Which exterior angle belongs to a regular polygon with ' + n + ' sides?', M(e + DEG), [M(clean(180 / n) + DEG), M(clean(180 - e) + DEG), M(clean(e + 6) + DEG)], M('360 \\div ' + n + ' = ' + e) + '.'); }),
    G('total', function () { var n = rint(5, 30); return nm('What do the exterior angles of a polygon with ' + n + ' sides add up to?', 360, 'The exterior angles of any polygon add to $360' + DEG + '$.', { unit: 'degrees' }); }),
    S('possible', mc('Which could NOT be the exterior angle of a regular polygon?', '$50' + DEG + '$', ['$45' + DEG + '$', '$40' + DEG + '$', '$72' + DEG + '$'], '$360 \\div 50 = 7.2$, which is not a whole number.')),
    S('idea', mc('As a regular polygon gets more sides, each exterior angle:', 'gets smaller', ['gets bigger', 'stays the same', 'becomes $180' + DEG + '$'], 'The same $360' + DEG + '$ is shared between more corners.'))
  ] };

  B['4-2-T2'] = { title: 'Interior angle to number of sides', items: [
    G('sides', function () { var n = pick(SIDES.slice(2)), i = clean(180 - 360 / n); return nm('Each interior angle of a regular polygon is $' + i + DEG + '$. How many sides does it have?', n, 'Exterior angle ' + M('= 180 - ' + i + ' = ' + clean(360 / n)) + '. Then ' + M('360 \\div ' + clean(360 / n) + ' = ' + n) + '.'); }),
    G('sides', function () { var n = pick([15, 18, 20, 24, 30, 36, 40, 45, 60, 72]), i = clean(180 - 360 / n); return nm('A regular polygon has interior angles of $' + i + DEG + '$. Find the number of sides.', n, 'The exterior angle is ' + M(String(clean(360 / n))) + ', and ' + M('360') + ' divided by it is ' + M(String(n)) + '.'); }),
    G('exterior', function () { var i = rint(100, 175); return nm('An interior angle of a polygon is $' + i + DEG + '$. Find the exterior angle at that corner.', 180 - i, M('180 - ' + i + ' = ' + (180 - i)) + '.', { unit: 'degrees' }); }),
    G('working', function () { var n = pick([8, 9, 10, 12, 15, 18]), i = 180 - 360 / n; return mc('Each interior angle of a regular polygon is $' + i + DEG + '$. Which working gives the number of sides?', M('360 \\div (180 - ' + i + ')'), [M('360 \\div ' + i), M('180 \\div (180 - ' + i + ')'), M('(360 - ' + i + ') \\div 180')], 'Find the exterior angle first.'); }),
    G('interior', function () { var n = pick(SIDES), i = clean(180 - 360 / n); return nm('Find each interior angle of a regular polygon with ' + n + ' sides.', i, M('180 - 360 \\div ' + n + ' = ' + i) + '.', { unit: 'degrees' }); }),
    G('joined', function () { var p = pick([[3, 4], [4, 5], [4, 6], [5, 6], [3, 6], [4, 8], [3, 5]]), a = 180 - 360 / p[0], b = 180 - 360 / p[1]; return nm('A regular polygon with ' + p[0] + ' sides and one with ' + p[1] + ' sides share a side. Find the angle left round a shared corner, outside both shapes.', 360 - a - b, M('360 - ' + a + ' - ' + b + ' = ' + (360 - a - b)) + '.', { unit: 'degrees' }); }),
    G('times', function () { var k = pick([2, 3, 4, 5, 8, 9, 11]), e = 180 / (k + 1); return nm('In a regular polygon, the interior angle is ' + k + ' times the exterior angle. How many sides does it have?', 360 / e, 'Exterior ' + M('= 180 \\div ' + (k + 1) + ' = ' + e) + ', then ' + M('360 \\div ' + e + ' = ' + 360 / e) + '.'); }),
    S('rule', mc('Which is true at one corner of a polygon?', 'Interior angle + exterior angle $= 180' + DEG + '$', ['Interior angle + exterior angle $= 360' + DEG + '$', 'Interior angle = exterior angle always', 'Interior angle + exterior angle $= 90' + DEG + '$'], 'They lie on a straight line.')),
    S('rule', mc('Which angles of a polygon add to $360' + DEG + '$ for any number of sides?', 'The exterior angles', ['The interior angles', 'Only the acute angles', 'The angles at the centre of one side'], 'Do not divide $360$ by the interior angle.')),
    S('possible', mc('Which could be the interior angle of a regular polygon?', '$156' + DEG + '$', ['$155' + DEG + '$', '$130' + DEG + '$', '$100' + DEG + '$'], 'Only $180 - 156 = 24$ divides $360$ exactly.'))
  ] };

  B['4-2-T3'] = { title: 'Angle sum of a polygon', items: [
    G('sum', function () { var n = rint(5, 20); return nm('Find the sum of the interior angles of a polygon with ' + n + ' sides.', (n - 2) * 180, M('(' + n + ' - 2) \\times 180 = ' + (n - 2) * 180) + '.', { unit: 'degrees' }); }),
    G('sum', function () { var k = pick([['pentagon', 5], ['hexagon', 6], ['octagon', 8], ['decagon', 10]]); return nm('Find the sum of the interior angles of a ' + k[0] + '.', (k[1] - 2) * 180, 'It has ' + k[1] + ' sides: ' + M((k[1] - 2) + ' \\times 180') + '.', { unit: 'degrees' }); }),
    G('reverse', function () { var n = rint(5, 25); return nm('The interior angles of a polygon add to $' + (n - 2) * 180 + DEG + '$. How many sides does it have?', n, M((n - 2) * 180 + ' \\div 180 = ' + (n - 2)) + ', then add $2$.'); }),
    G('missing', function () { var a, last; do { a = [rint(80, 140), rint(80, 140), rint(80, 140), rint(80, 140)]; last = 540 - a[0] - a[1] - a[2] - a[3]; } while (last < 50 || last > 170); return nm('Four angles of a pentagon are $' + a.join(DEG + '$, $') + DEG + '$. Find the fifth angle.', last, 'A pentagon has angle sum $540' + DEG + '$. Take away the four angles.', { unit: 'degrees' }); }),
    G('missing', function () { var a, last; do { a = [rint(90, 150), rint(90, 150), rint(90, 150), rint(90, 150), rint(90, 150)]; last = 720 - a.reduce(function (p, q) { return p + q; }, 0); } while (last < 50 || last > 170); return nm('Five angles of a hexagon are $' + a.join(DEG + '$, $') + DEG + '$. Find the sixth angle.', last, 'A hexagon has angle sum $720' + DEG + '$.', { unit: 'degrees' }); }),
    G('regular', function () { var n = pick([5, 6, 8, 9, 10, 12, 15, 18, 20]); return nm('Find one interior angle of a regular polygon with ' + n + ' sides.', (n - 2) * 180 / n, M((n - 2) * 180 + ' \\div ' + n + ' = ' + (n - 2) * 180 / n) + '.', { unit: 'degrees' }); }),
    G('algebra', function () { var x, p, q, r; do { x = rint(95, 120); p = rint(1, 4) * 5; q = rint(5, 8) * 5; r = 720 - 6 * x - p - q; } while (r < 1 || x + r > 175); return nm('The angles of a hexagon are $x$, $x$, $x$, ' + M('x + ' + p) + ', ' + M('x + ' + q) + ' and ' + M('x + ' + r) + ' degrees. Find $x$.', x, M('6x + ' + (p + q + r) + ' = 720') + ', so ' + M('x = ' + x) + '.'); }),
    G('algebra', function () { var x = rint(80, 120), c = 540 - 5 * x; return nm('The angles of a pentagon are $x$, $x$, $x$, $x$ and ' + M('(x' + sg(c) + ')') + ' degrees. Find $x$.', x, M('5x' + sg(c) + ' = 540') + '.'); }),
    G('triangle-cut', function () { var n = pick([5, 6, 8, 9, 10, 12]); return nm('$A$, $B$ and $C$ are three corners in a row of a regular polygon with ' + n + ' sides. Find angle $BAC$.', 180 / n, 'Angle $B$ is ' + M(String((n - 2) * 180 / n)) + ' and triangle $ABC$ is isosceles.', { unit: 'degrees' }); }),
    S('formula', mc('What is the sum of the interior angles of an $n$-sided polygon?', '$(n - 2) \\times 180' + DEG + '$', ['$n \\times 180' + DEG + '$', '$(n - 2) \\times 360' + DEG + '$', '$360' + DEG + ' \\div n$'], 'The polygon splits into $n - 2$ triangles.'))
  ] };

  function quadAlg() { var x = rint(20, 35), a = [2 * x + rint(0, 20), x + rint(30, 60), 2 * x + rint(10, 30)]; var d = 360 - a[0] - a[1] - a[2]; return { x: x, a: a, d: d }; }
  function quadT() { var t; do { t = quadAlg(); } while (t.d < 40 || t.d > 170); var c = [t.a[0] - 2 * t.x, t.a[1] - t.x, t.a[2] - 2 * t.x]; t.text = M('(2x' + sg(c[0]) + ')' + DEG) + ', ' + M('(x' + sg(c[1]) + ')' + DEG) + ', ' + M('(2x' + sg(c[2]) + ')' + DEG) + ' and $' + t.d + DEG + '$'; t.eq = M(lin(5, c[0] + c[1] + c[2] + t.d) + ' = 360'); return t; }
  B['4-2-T4'] = { title: 'Angles in a quadrilateral', items: [
    G('fourth', function () { var a, d; do { a = [rint(60, 130), rint(60, 130), rint(60, 130)]; d = 360 - a[0] - a[1] - a[2]; } while (d < 30 || d > 170); return nm('Three angles of a quadrilateral are $' + a.join(DEG + '$, $') + DEG + '$. Find the fourth.', d, 'The four angles add to $360' + DEG + '$.', { unit: 'degrees' }); }),
    G('solve-x', function () { var t = quadT(); return nm('The angles of a quadrilateral are ' + t.text + '. Find $x$.', t.x, t.eq + '.'); }),
    G('largest', function () { var t = quadT(), l = Math.max(t.a[0], t.a[1], t.a[2], t.d); return nm('The angles of a quadrilateral are ' + t.text + '. Find the largest angle.', l, t.eq + ', so ' + M('x = ' + t.x) + '. Then work out all four angles.', { unit: 'degrees' }); }),
    G('ratio', function () { var k = pick([[1, 2, 3, 4], [2, 3, 3, 4], [1, 1, 2, 2], [3, 4, 5, 6], [2, 2, 3, 5], [4, 5, 5, 6], [1, 3, 4, 7], [2, 3, 6, 7]]), sum = k[0] + k[1] + k[2] + k[3], one = 360 / sum, big = pick([true, false]), part = big ? k[3] : k[0]; return nm('The angles of a quadrilateral are in the ratio ' + M(k.join(' : ')) + '. Find the ' + (big ? 'largest' : 'smallest') + ' angle.', part * one, M(sum + ' \\text{ parts} = 360' + DEG) + ', so one part is ' + M(one + DEG) + '. Then ' + M(part + ' \\times ' + one + ' = ' + part * one) + '.', { unit: 'degrees' }); }),
    G('trapezium', function () { var a = rint(55, 125); return nm('In a trapezium, two sides are parallel. One angle at a slanted side is $' + a + DEG + '$. Find the other angle on the same slanted side.', 180 - a, 'Angles between parallel sides add to $180' + DEG + '$.', { unit: 'degrees' }); }),
    G('trapezium', function () { var x = rint(12, 30), a = rint(2, 5), b = rint(1, 3), c = 180 - (a + b) * x; return nm('$AB$ is parallel to $DC$. Angle ' + M('A = ' + a + 'x' + DEG) + ' and angle ' + M('D = (' + (b === 1 ? '' : b) + 'x' + sg(c) + ')' + DEG) + '. Find $x$.', x, M((a + b) + 'x' + sg(c) + ' = 180') + '.'); }),
    G('parallelogram', function () { var a = rint(40, 140), opp = pick([true, false]); return nm('One angle of a parallelogram is $' + a + DEG + '$. Find the angle ' + (opp ? 'opposite to it.' : 'next to it.'), opp ? a : 180 - a, opp ? 'Opposite angles of a parallelogram are equal.' : 'Angles next to each other add to $180' + DEG + '$.', { unit: 'degrees' }); }),
    G('set-up', function () { var t = quadT(), s = t.eq.slice(1, -7); return mc('The angles of a quadrilateral are ' + t.text + '. Which equation is correct?', t.eq, [M(s + ' = 180'), M(s + ' = 540'), M(s + ' = 90')], 'A quadrilateral has angle sum $360' + DEG + '$.'); }),
    S('rule', mc('What do the four angles of a quadrilateral add up to?', '$360' + DEG + '$', ['$180' + DEG + '$', '$540' + DEG + '$', '$720' + DEG + '$'], 'A quadrilateral splits into two triangles.')),
    S('rule', mc('The question asks for the largest angle and you found $x = 23$. What next?', 'Put $x$ into every angle and pick the biggest', ['Write $23$ as the answer', 'Multiply $x$ by $4$', 'Take $x$ from $360$'], '$x$ is only a step, not the angle.'))
  ] };
})();
