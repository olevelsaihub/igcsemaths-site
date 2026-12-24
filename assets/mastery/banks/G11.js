/* Group G11 mastery bank: vectors (shapes and grids), transformations, statistical graphs, averages and spread. Original questions, not copied from past papers. */
(function () {
  'use strict';
  var B = window.MASTERY_BANKS = window.MASTERY_BANKS || {};
  var R = window.Mastery;
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function rint(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
  function nz(lo, hi) { var v = 0; while (v === 0) v = rint(lo, hi); return v; }
  function shuffle(a) { var i, j, t; a = a.slice(); for (i = a.length - 1; i > 0; i--) { j = rint(0, i); t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function clean(x) { return Math.round(x * 1e6) / 1e6; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function sum(a) { return a.reduce(function (s, v) { return s + v; }, 0); }
  function asc(a) { return a.slice().sort(function (x, y) { return x - y; }); }
  function M(s) { return '$' + s + '$'; }
  function br(n) { return n < 0 ? '(' + n + ')' : String(n); }
  function fr(n, d) { var g = gcd(n, d); n /= g; d /= g; if (d < 0) { n = -n; d = -d; } if (d === 1) return String(n); return (n < 0 ? '-' : '') + '\\frac{' + Math.abs(n) + '}{' + d + '}'; }
  /* vector (p/d) a + (q/d) b */
  function vec(p, q, d) {
    d = d || 1;
    function term(n, sym) { var g = gcd(n, d), t = Math.abs(n) / g, e = d / g; return (e === 1 ? (t === 1 ? '' : String(t)) : '\\frac{' + t + '}{' + e + '}') + '\\mathbf{' + sym + '}'; }
    var s = '';
    if (p) s = (p < 0 ? '-' : '') + term(p, 'a');
    if (q) s += s ? (q < 0 ? ' - ' : ' + ') + term(q, 'b') : (q < 0 ? '-' : '') + term(q, 'b');
    return s || '\\mathbf{0}';
  }
  function V(n) { return '\\overrightarrow{' + n + '}'; }
  function cv(x, y) { return M('\\binom{' + x + '}{' + y + '}'); }
  function pt(x, y) { return M('(' + clean(x) + ', ' + clean(y) + ')'); }
  function mc(q, right, wrongs, why, svg) {
    var opts = [right];
    wrongs.forEach(function (w) { if (opts.length < 4 && opts.indexOf(w) < 0) opts.push(w); });
    var o = { kind: 'mcq', q: q, options: opts, answer: 0, why: why };
    if (svg) o.svg = svg;
    return o;
  }
  function nm(q, ans, why, svg) {
    ans = clean(ans);
    var o = { kind: 'num', q: q, answer: ans, tol: 1e-9, unit: '', display: M(String(ans)), why: why };
    if (svg) o.svg = svg;
    return o;
  }
  function S(skill, o) { o.skill = skill; return o; }
  function G(skill, fn) { return { skill: skill, gen: fn }; }
  function table(rows) {
    return '<table style="border-collapse:collapse;margin:6px 0">' + rows.map(function (r) {
      return '<tr>' + r.map(function (c) { return '<td style="border:1px solid #3B465A;padding:2px 10px;text-align:center">' + c + '</td>'; }).join('') + '</tr>';
    }).join('') + '</table>';
  }

  /* ---------- drawings ---------- */
  var NAVY = '#3B465A', CORAL = '#E4464F';
  function wrap(w, h, label, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" style="max-width:100%;height:auto;background:#fff" role="img" aria-label="' + label + '">' + body + '</svg>'; }
  function seg(x1, y1, x2, y2, col, wd) { return '<line x1="' + clean(x1) + '" y1="' + clean(y1) + '" x2="' + clean(x2) + '" y2="' + clean(y2) + '" stroke="' + col + '" stroke-width="' + wd + '"/>'; }
  function txt(x, y, t, size, col, anchor) { return '<text x="' + clean(x) + '" y="' + clean(y) + '" font-size="' + (size || 11) + '" text-anchor="' + (anchor || 'middle') + '" fill="' + (col || NAVY) + '">' + t + '</text>'; }
  /* square coordinate grid from -L to L with labelled polygons */
  function coords(L, shapes) {
    var u = 22, p = 16, w = 2 * L * u + 2 * p, i, s = '';
    function X(x) { return p + (x + L) * u; }
    function Y(y) { return p + (L - y) * u; }
    for (i = -L; i <= L; i++) s += seg(X(i), Y(-L), X(i), Y(L), '#d8dbe2', 1) + seg(X(-L), Y(i), X(L), Y(i), '#d8dbe2', 1);
    s += seg(X(-L), Y(0), X(L), Y(0), NAVY, 1.5) + seg(X(0), Y(-L), X(0), Y(L), NAVY, 1.5);
    for (i = -L; i <= L; i++) if (i) s += txt(X(i), Y(0) + 11, i, 9) + txt(X(0) - 8, Y(i) + 3, i, 9);
    s += txt(X(L) + 8, Y(0) + 4, 'x', 12) + txt(X(0), Y(L) - 5, 'y', 12);
    shapes.forEach(function (sh) {
      var cx = 0, cy = 0;
      sh.pts.forEach(function (q) { cx += q[0] / sh.pts.length; cy += q[1] / sh.pts.length; });
      s += '<polygon points="' + sh.pts.map(function (q) { return X(q[0]) + ',' + Y(q[1]); }).join(' ') + '" fill="' + sh.col + '" fill-opacity="0.3" stroke="' + sh.col + '" stroke-width="2"/>';
      s += txt(X(cx), Y(cy) + 4, sh.name, 13, NAVY);
    });
    return wrap(w, w, 'Shapes on a coordinate grid', s);
  }
  /* graph with numbered axes, starting at (x0, 0) */
  function chart(o) {
    var W = 360, H = 240, l = 46, t = 12, i, s = '';
    function X(x) { return l + (x - o.x0) / (o.x1 - o.x0) * W; }
    function Y(y) { return t + H - y / o.y1 * H; }
    for (i = o.x0; i <= o.x1 + 1e-9; i += o.xs) s += seg(X(i), Y(0), X(i), Y(o.y1), '#d8dbe2', 1) + txt(X(i), Y(0) + 13, clean(i), 10);
    for (i = 0; i <= o.y1 + 1e-9; i += o.ys) s += seg(X(o.x0), Y(i), X(o.x1), Y(i), '#d8dbe2', 1) + (o.noY ? '' : txt(X(o.x0) - 6, Y(i) + 3, clean(i), 10, NAVY, 'end'));
    s += seg(X(o.x0), Y(0), X(o.x1), Y(0), NAVY, 1.5) + seg(X(o.x0), Y(0), X(o.x0), Y(o.y1), NAVY, 1.5);
    s += txt(l + W / 2, t + H + 30, o.xl, 12) + '<text transform="translate(13,' + (t + H / 2) + ') rotate(-90)" font-size="12" text-anchor="middle" fill="' + NAVY + '">' + o.yl + '</text>';
    if (o.bars) o.bars.forEach(function (b) { s += '<rect x="' + clean(X(b[0])) + '" y="' + clean(Y(b[2])) + '" width="' + clean(X(b[1]) - X(b[0])) + '" height="' + clean(Y(0) - Y(b[2])) + '" fill="' + CORAL + '" fill-opacity="0.3" stroke="' + NAVY + '" stroke-width="1.5"/>'; });
    if (o.path) s += '<polyline points="' + o.path.map(function (q) { return clean(X(q[0])) + ',' + clean(Y(q[1])); }).join(' ') + '" fill="none" stroke="' + CORAL + '" stroke-width="2.5"/>';
    if (o.dots) o.dots.forEach(function (q) { s += txt(X(q[0]), Y(q[1]) + 5, '&#215;', 16, CORAL); });
    return wrap(l + W + 16, t + H + 40, o.yl + ' against ' + o.xl, s);
  }

  /* ================= 5-1-T5 ================= */
  function trap() { var p = rint(2, 8), m = pick([2, 3]), q = rint(1, 5); return { p: p, r: p * m, m: m, q: q }; }
  function trapText(t) { return '$ABCD$ is a trapezium with $AB$ parallel to $DC$. ' + M(V('AB') + ' = ' + vec(t.p, 0)) + ', ' + M(V('AD') + ' = ' + vec(0, t.q)) + ' and ' + M(V('DC') + ' = ' + vec(t.r, 0)) + '. '; }
  function para() { var p = rint(2, 9), q = rint(2, 9); return { p: p, q: q }; }
  function paraText(t) { return '$ABCD$ is a parallelogram. ' + M(V('AB') + ' = ' + vec(t.p, 0)) + ' and ' + M(V('AD') + ' = ' + vec(0, t.q)) + '. '; }
  B['5-1-T5'] = { title: 'Vectors in a parallelogram or trapezium', items: [
    G('diagonal', function () { var t = para(); return mc(paraText(t) + 'Find ' + M(V('AC')) + '.', M(vec(t.p, t.q)), [M(vec(t.p, -t.q)), M(vec(-t.p, t.q)), M(vec(-t.p, -t.q))], 'Go ' + M('A \\to B \\to C') + '. ' + M(V('BC') + ' = ' + V('AD')) + ', so ' + M(V('AC') + ' = ' + vec(t.p, t.q)) + '.'); }),
    G('diagonal', function () { var t = para(); return mc(paraText(t) + 'Find ' + M(V('BD')) + '.', M(vec(-t.p, t.q)), [M(vec(t.p, -t.q)), M(vec(t.p, t.q)), M(vec(-t.p, -t.q))], 'Go ' + M('B \\to A \\to D') + '. Going back along $AB$ gives a minus sign.'); }),
    G('opposite-side', function () { var t = para(); return mc(paraText(t) + 'Find ' + M(V('CD')) + '.', M(vec(-t.p, 0)), [M(vec(t.p, 0)), M(vec(0, t.q)), M(vec(0, -t.q))], M(V('DC') + ' = ' + V('AB')) + ' and ' + M(V('CD')) + ' goes the other way.'); }),
    G('trapezium-side', function () { var t = trap(); return mc(trapText(t) + 'Find ' + M(V('BC')) + '.', M(vec(t.r - t.p, t.q)), [M(vec(0, t.q)), M(vec(t.r + t.p, t.q)), M(vec(t.p - t.r, t.q)), M(vec(t.r - t.p, -t.q))], M(V('BC') + ' = ' + V('BA') + ' + ' + V('AD') + ' + ' + V('DC') + ' = ' + vec(t.r - t.p, t.q)) + '.'); }),
    G('trapezium-side', function () { var t = trap(); return mc(trapText(t) + 'Find ' + M(V('AC')) + '.', M(vec(t.r, t.q)), [M(vec(t.p, t.q)), M(vec(t.r, -t.q)), M(vec(t.r - t.p, t.q)), M(vec(-t.r, t.q))], 'Go ' + M('A \\to D \\to C') + '.'); }),
    G('fraction', function () {
      var t = para(), n = pick([3, 4, 5]);
      return mc(paraText(t) + '$E$ is on $BD$ with ' + M('BE = \\frac{1}{' + n + '}BD') + '. Find ' + M(V('AE')) + '.', M(vec((n - 1) * t.p, t.q, n)),
        [M(vec(t.p, (n - 1) * t.q, n)), M(vec(-t.p, t.q, n)), M(vec((n + 1) * t.p, -t.q, n)), M(vec(t.p, t.q, n))],
        M(V('AE') + ' = ' + V('AB') + ' + \\frac{1}{' + n + '}' + V('BD')) + ' and ' + M(V('BD') + ' = ' + vec(-t.p, t.q)) + '.');
    }),
    G('fraction', function () {
      var t = para(), r = pick([[1, 2], [2, 1], [1, 3], [3, 1]]), n = r[0] + r[1];
      return mc(paraText(t) + '$M$ is on $DC$ with ' + M('DM : MC = ' + r[0] + ' : ' + r[1]) + '. Find ' + M(V('AM')) + '.', M(vec(r[0] * t.p, n * t.q, n)),
        [M(vec(r[1] * t.p, n * t.q, n)), M(vec(n * t.p, r[0] * t.q, n)), M(vec(r[0] * t.p, -n * t.q, n)), M(vec(r[0] * t.p, t.q, n))],
        M('DM = \\frac{' + r[0] + '}{' + n + '}DC') + ', so ' + M(V('AM') + ' = ' + V('AD') + ' + \\frac{' + r[0] + '}{' + n + '}' + V('DC')) + '.');
    }),
    G('multiple', function () { var t = trap(); return nm(trapText(t) + 'Given ' + M(V('DC') + ' = k' + V('AB')) + ', find $k$.', t.m, M('k = ' + t.r + ' \\div ' + t.p + ' = ' + t.m) + '.'); }),
    G('multiple', function () {
      var p = rint(1, 5), q = rint(1, 5), k = rint(2, 5);
      return nm(M(V('AE') + ' = ' + vec(2 * p, 2 * q)) + ' and ' + M(V('BC') + ' = ' + vec(2 * p * k + p, 2 * q * k + q)) + '. So ' + M(V('BC') + ' = n' + V('AE')) + '. Find $n$ as a decimal.', (2 * k + 1) / 2, 'Divide the matching numbers: ' + M((2 * p * k + p) + ' \\div ' + (2 * p) + ' = ' + clean((2 * k + 1) / 2)) + '. The $\\mathbf{b}$ numbers give the same value.');
    }),
    S('parallel', mc('You found ' + M(V('BC') + ' = 3' + V('AE')) + '. What does this show?', '$BC$ is parallel to $AE$ and 3 times as long', ['$BC$ is equal to $AE$', '$AE$ is parallel to $BC$ and 3 times as long', '$BC$ is at a right angle to $AE$'], 'One vector is a number times the other, so the lines are parallel. $BC$ is the longer one.')),
    S('trapezium-rule', mc('In a trapezium $ABCD$, $AB$ is parallel to $DC$. Which statement is true?', M(V('DC') + ' = k' + V('AB')) + ' for some number $k$', [M(V('DC') + ' = ' + V('AB')), M(V('BC') + ' = ' + V('AD')), M(V('BC') + ' = k' + V('AB'))], 'Parallel sides are multiples of each other. They have different lengths.'))
  ] };

  /* ================= 5-1-T6 ================= */
  function tri() { return M(V('OA') + ' = \\mathbf{a}') + ' and ' + M(V('OB') + ' = \\mathbf{b}'); }
  B['5-1-T6'] = { title: 'Show that points lie on a straight line', items: [
    G('multiple', function () { var p = rint(1, 6), q = nz(-6, 6), k = rint(2, 5); return nm(M(V('AB') + ' = ' + vec(p, q)) + ' and ' + M(V('AC') + ' = ' + vec(k * p, k * q)) + '. So ' + M(V('AC') + ' = n' + V('AB')) + '. Find $n$.', k, M(vec(k * p, k * q) + ' = ' + k + '(' + vec(p, q) + ')') + '.'); }),
    G('which-line', function () {
      var p = rint(1, 5), q = rint(1, 5), k = rint(2, 4);
      return mc(M(V('PQ') + ' = ' + vec(p, q)) + '. Which vector ' + M(V('PR')) + ' puts $P$, $Q$ and $R$ on one straight line?', M(vec(k * p, k * q)),
        [M(vec(k * p, k * q + 1)), M(vec(p + k, q + k)), M(vec(k * p, -k * q)), M(vec(k * p + 1, k * q))], M(vec(k * p, k * q) + ' = ' + k + '(' + vec(p, q) + ')') + ', a multiple of ' + M(V('PQ')) + '.');
    }),
    G('second-vector', function () {
      var p = rint(1, 5), q = rint(1, 5), k = rint(2, 4);
      return mc(M(V('OP') + ' = ' + vec(p, q)) + ' and ' + M(V('OQ') + ' = ' + vec((k) * p, q + k)) + '. Find ' + M(V('PQ')) + '.', M(vec((k - 1) * p, k)),
        [M(vec((k + 1) * p, 2 * q + k)), M(vec(-(k - 1) * p, -k)), M(vec(k * p, q + k))], M(V('PQ') + ' = -' + V('OP') + ' + ' + V('OQ') + ' = ' + vec((k - 1) * p, k)) + '.');
    }),
    G('ratio-from-fraction', function () {
      var d = rint(5, 13), n = rint(1, d - 1); while (gcd(n, d) !== 1) n = rint(1, d - 1);
      return mc('$P$ is on the line $AB$ and ' + M(V('AP') + ' = \\frac{' + n + '}{' + d + '}' + V('AB')) + '. Find ' + M('AP : PB') + '.', M(n + ' : ' + (d - n)), [M(n + ' : ' + d), M((d - n) + ' : ' + n), M(d + ' : ' + n)], 'The rest of the line is ' + M('PB = \\frac{' + (d - n) + '}{' + d + '}AB') + '.');
    }),
    G('ratio-to-vector', function () {
      var m = rint(1, 4), n = rint(1, 5); if (m === n) n++;
      var t = m + n;
      return mc(tri() + '. $P$ is on $AB$ with ' + M('AP : PB = ' + m + ' : ' + n) + '. Find ' + M(V('OP')) + '.', M(vec(n, m, t)),
        [M(vec(m, n, t)), M(vec(-m, m, t)), M(vec(t, m, t)), M(vec(n, -m, t))], M(V('OP') + ' = \\mathbf{a} + \\frac{' + m + '}{' + t + '}(\\mathbf{b} - \\mathbf{a})') + '.');
    }),
    G('solve-k', function () {
      /* P on AB: (1-k)a + kb equals lambda (p a + q b) */
      var p = rint(1, 5), q = rint(1, 5);
      var right = fr(q, p + q);
      return mc(tri() + '. $P$ is on $AB$ and also on the line from $O$ in the direction ' + M(vec(p, q)) + '. So ' + M(V('OP') + ' = (1 - k)\\mathbf{a} + k\\mathbf{b} = \\lambda(' + vec(p, q) + ')') + '. Find $k$.', M('k = ' + right),
        [M('k = ' + fr(p, p + q + (p === q ? 1 : 0))), M('k = ' + fr(q, p + q + 1)), M('k = ' + fr(1, p + q)), M('k = ' + fr(q + 1, p + q)), M('k = ' + fr(p + q, q)), M('k = ' + fr(1, p + q + 1))],
        'Match the parts: ' + M('1 - k = ' + (p === 1 ? '' : p) + '\\lambda') + ' and ' + M('k = ' + (q === 1 ? '' : q) + '\\lambda') + '. Add them: ' + M('1 = ' + (p + q) + '\\lambda') + ', so ' + M('k = ' + right) + '.');
    }),
    G('solve-k', function () {
      var p = rint(1, 5), q = rint(1, 5), m = rint(2, 4);
      return nm('Matching the two vectors to $P$ gives ' + M((p === 1 ? '' : p) + 'k = ' + (p * m === 1 ? '' : p * m) + '\\lambda') + ' and ' + M('k + ' + q + '\\lambda = ' + (m + q)) + '. Find $\\lambda$.', 1, 'The first gives ' + M('k = ' + m + '\\lambda') + '. Then ' + M((m + q) + '\\lambda = ' + (m + q)) + ', so ' + M('\\lambda = 1') + '.');
    }),
    G('second-vector', function () {
      var p = rint(1, 5), q = rint(1, 5), k = rint(2, 5);
      return nm(M(V('AB') + ' = ' + vec(p, q)) + ' and ' + M(V('BC') + ' = ' + vec(k * p, k * q)) + '. $A$, $B$ and $C$ are on a straight line. How many times as long as $AB$ is $AC$?', k + 1, M(V('AC') + ' = ' + V('AB') + ' + ' + V('BC') + ' = ' + (k + 1) + V('AB')) + '.');
    }),
    S('reason', mc('You show ' + M(V('AC') + ' = 3' + V('AB')) + '. Which sentence proves that $A$, $B$, $C$ are on a straight line?', 'The vectors are parallel and both pass through $A$', ['The vectors are parallel, and that is enough', 'The vectors have the same length', 'The number 3 is positive'], 'You need two facts: one vector is a multiple of the other, and they share a point.')),
    S('reason', mc('$P$ is on line $AB$ and on line $MN$. You write ' + M(V('AP') + ' = k' + V('AB')) + '. What should you use on the line $MN$?', 'A different letter: ' + M(V('MP') + ' = \\lambda' + V('MN')), ['The same letter: ' + M(V('MP') + ' = k' + V('MN')), 'No letter: ' + M(V('MP') + ' = ' + V('MN')), 'The same vector: ' + M(V('MP') + ' = k' + V('AB'))], '$P$ is a different fraction of the way along each line.')),
    G('which-line', function () { var p = rint(1, 5), q = rint(1, 5), k = rint(2, 4); return mc(M(V('XY') + ' = ' + vec(p, q)) + ' and ' + M(V('XZ') + ' = ' + vec(k * p, k * q)) + '. Which is true?', '$X$, $Y$, $Z$ are on one straight line', ['$XY$ and $XZ$ meet at a right angle', '$Y$ and $Z$ are the same point', '$XY$ is longer than $XZ$'], M(V('XZ') + ' = ' + k + V('XY')) + ' and both start at $X$.'); })
  ] };

  /* ================= 5-1-T7 ================= */
  function gridPic(pts) {
    var u = 34, p = 20, nx = 9, ny = 7, w = nx * u + 2 * p, h = ny * u + 2 * p, i, s = '';
    function X(x) { return p + x * u; }
    function Y(y) { return p + (ny - y) * u; }
    for (i = 0; i <= nx; i++) s += seg(X(i), Y(0), X(i), Y(ny), '#c9cdd6', 1);
    for (i = 0; i <= ny; i++) s += seg(X(0), Y(i), X(nx), Y(i), '#c9cdd6', 1);
    s += seg(X(0), Y(0), X(1), Y(0), CORAL, 3) + txt((X(0) + X(1)) / 2, Y(0) + 14, 'a &#8594;', 13, CORAL) + seg(X(0), Y(0), X(0), Y(1), CORAL, 3) + txt(X(0) - 11, Y(0.5), 'b &#8593;', 12, CORAL);
    pts.forEach(function (q) { s += '<circle cx="' + X(q[1]) + '" cy="' + Y(q[2]) + '" r="4" fill="' + NAVY + '"/>' + txt(X(q[1]) + 9, Y(q[2]) - 6, q[0], 14); });
    return wrap(w, h, 'Grid of parallel lines with marked points', s);
  }
  var STEPS = 'On the grid, one step right is $\\mathbf{a}$ and one step up is $\\mathbf{b}$. ';
  function twoPts() { var P = ['P', rint(1, 8), rint(1, 6)], Q; do { Q = ['Q', rint(1, 8), rint(1, 6)]; } while (Math.abs(Q[1] - P[1]) < 2 || Math.abs(Q[2] - P[2]) < 2); return [P, Q]; }
  B['5-1-T7'] = { title: 'Vectors on a grid of parallel lines', items: [
    G('count-steps', function () { var t = twoPts(), x = t[1][1] - t[0][1], y = t[1][2] - t[0][2]; return mc(STEPS + 'Find ' + M(V('PQ')) + '.', M(vec(x, y)), [M(vec(-x, -y)), M(vec(y, x)), M(vec(x, -y)), M(vec(-x, y))], 'From $P$ to $Q$ count across, then up: ' + M(vec(x, y)) + '.', gridPic(t)); }),
    G('count-steps', function () { var t = twoPts(), x = t[1][1] - t[0][1], y = t[1][2] - t[0][2]; return mc(STEPS + 'Find ' + M(V('QP')) + '.', M(vec(-x, -y)), [M(vec(x, y)), M(vec(-y, -x)), M(vec(x, -y)), M(vec(-x, y))], 'Count from $Q$ to $P$. It is the reverse of ' + M(V('PQ')) + '.', gridPic(t)); }),
    G('mark-point', function () {
      var x = rint(2, 4), y = rint(2, 4); if (x === y) y = x === 4 ? 2 : x + 1;
      var P = [1, 1], c = shuffle([[P[0] + x, P[1] + y], [P[0] + y, P[1] + x], [P[0] + x + 1, P[1] + y + 1], [P[0] + x + 2, P[1] + y]]);
      var right = 'A'; c.forEach(function (q, i) { if (q[0] === P[0] + x && q[1] === P[1] + y) right = 'ABCD'.charAt(i); });
      var pts = [['P', 1, 1]].concat(c.map(function (q, i) { return ['ABCD'.charAt(i), q[0], q[1]]; }));
      return mc(STEPS + M(V('PT') + ' = ' + vec(x, y)) + '. Which letter shows the point $T$?', right, ['A', 'B', 'C', 'D'], 'From $P$ go ' + x + ' steps right, then ' + y + ' steps up.', gridPic(pts));
    }),
    G('between', function () { var p = rint(2, 6), q = nz(-4, 4), r = rint(1, 7), s = rint(1, 6); if (p === r && q === s) r++; return mc(M(V('PQ') + ' = ' + vec(p, q)) + ' and ' + M(V('PR') + ' = ' + vec(r, s)) + '. Find ' + M(V('QR')) + '.', M(vec(r - p, s - q)), [M(vec(p - r, q - s)), M(vec(p + r, q + s)), M(vec(r - p, s + q)), M(vec(r + p, s - q))], M(V('QR') + ' = -' + V('PQ') + ' + ' + V('PR')) + '.'); }),
    G('fraction', function () { var n = pick([3, 4, 5]), m = rint(1, n - 1), x = n * rint(1, 3), y = n * nz(-3, 3); return mc(M(V('PR') + ' = ' + vec(x, y)) + ' and ' + M(V('PM') + ' = \\frac{' + m + '}{' + n + '}' + V('PR')) + '. Find ' + M(V('PM')) + '.', M(vec(m * x, m * y, n)), [M(vec(x, y, n + 1)), M(vec(m * x, y * n, n)), M(vec(-m * x, -m * y, n)), M(vec((n + m) * x, (n + m) * y, n))], 'Multiply both numbers by ' + M('\\frac{' + m + '}{' + n + '}') + '.'); }),
    G('path', function () { var p = rint(1, 5), q = rint(1, 5), r = rint(2, 7), s = nz(-5, 5); return mc(M(V('PM') + ' = ' + vec(p, q)) + ' and ' + M(V('PN') + ' = ' + vec(r, s)) + '. Find ' + M(V('MN')) + '.', M(vec(r - p, s - q)), [M(vec(r + p, s + q)), M(vec(p - r, q - s)), M(vec(r - p, s + q)), M(vec(r + p, s - q))], M(V('MN') + ' = ' + V('MP') + ' + ' + V('PN')) + ' and ' + M(V('MP') + ' = -' + V('PM')) + '.'); }),
    G('b-cancels', function () { var p = rint(2, 8), q = rint(1, 6), r = rint(1, 7); if (p === r) r++; return nm(M(V('PM') + ' = ' + vec(r, q)) + ' and ' + M(V('PN') + ' = ' + vec(r + p, q)) + '. ' + M(V('MN') + ' = k\\mathbf{a}') + '. Find $k$.', p, M(V('MN') + ' = -' + V('PM') + ' + ' + V('PN') + ' = ' + p + '\\mathbf{a}') + '. The $\\mathbf{b}$ terms cancel.'); }),
    G('column-number', function () { var t = twoPts(), x = t[1][1] - t[0][1], y = t[1][2] - t[0][2], up = pick([true, false]); return nm(STEPS + M(V('PQ') + ' = m\\mathbf{a} + n\\mathbf{b}') + '. Find the number ' + M(up ? 'n' : 'm') + '.', up ? y : x, 'Count ' + (up ? 'up (down is negative).' : 'across (left is negative).'), gridPic(t)); }),
    S('reverse', mc('Which is the same as ' + M(V('MP')) + '?', M('-' + V('PM')), [M(V('PM')), M('-' + V('MP')), M('\\frac{1}{2}' + V('PM'))], 'Going backwards changes every sign.')),
    S('b-cancels', mc('A question says ' + M(V('MN')) + ' is parallel to $\\mathbf{a}$. What must your answer look like?', '$k\\mathbf{a}$, with no $\\mathbf{b}$ term', ['$k\\mathbf{b}$, with no $\\mathbf{a}$ term', '$k\\mathbf{a} + k\\mathbf{b}$', 'A single number with no letter'], 'Parallel to $\\mathbf{a}$ means it is a number times $\\mathbf{a}$.'))
  ] };

  /* ---------- transformation shapes ---------- */
  function move(pts, f) { return pts.map(function (q) { return f(q[0], q[1]); }); }
  function baseShape() { var x = rint(1, 3), y = rint(1, 2), w = rint(2, 3); return [[x, y], [x + w, y], [x, y + w + 1]]; }
  function plist(pts) { return pts.map(function (q) { return pt(q[0], q[1]); }).join(', '); }
  function sh(name, pts, col) { return { name: name, pts: pts, col: col || (name === 'A' ? NAVY : CORAL) }; }
  function fits(pts, L) { return pts.every(function (q) { return Math.abs(q[0]) <= L && Math.abs(q[1]) <= L; }); }

  /* ================= 5-2-T1 ================= */
  function tr() { return { x: nz(-7, 7), y: nz(-7, 7) }; }
  B['5-2-T1'] = { title: 'Carry out a translation', items: [
    G('image-point', function () { var a = nz(-6, 6), b = nz(-6, 6), v = tr(); return mc('Translate the point ' + pt(a, b) + ' by ' + cv(v.x, v.y) + '. Where does it go?', pt(a + v.x, b + v.y), [pt(a - v.x, b - v.y), pt(a + v.y, b + v.x), pt(a + v.x, b - v.y), pt(a - v.x, b + v.y)], M('x') + ': ' + M(a + ' + ' + br(v.x) + ' = ' + (a + v.x)) + '. ' + M('y') + ': ' + M(b + ' + ' + br(v.y) + ' = ' + (b + v.y)) + '.'); }),
    G('image-point', function () { var a = nz(-9, 9), v = tr(), isx = pick([true, false]); return nm('A point is at ' + pt(isx ? a : 3, isx ? 3 : a) + '. It is translated by ' + cv(v.x, v.y) + '. What is the new ' + M(isx ? 'x' : 'y') + ' coordinate?', a + (isx ? v.x : v.y), 'Add the ' + (isx ? 'top' : 'bottom') + ' number: ' + M(a + ' + ' + br(isx ? v.x : v.y) + ' = ' + (a + (isx ? v.x : v.y))) + '.'); }),
    G('meaning', function () { var a = rint(1, 7), b = rint(1, 7); if (a === b) b++; var sx = pick([1, -1]), sy = pick([1, -1]); function w(h, v, p, q) { return p + ' ' + (h > 0 ? 'right' : 'left') + ' and ' + q + ' ' + (v > 0 ? 'up' : 'down'); } return mc('What does the vector ' + cv(sx * a, sy * b) + ' tell you to do?', 'Move ' + w(sx, sy, a, b), ['Move ' + w(-sx, sy, a, b), 'Move ' + w(sx, -sy, a, b), 'Move ' + w(sx, sy, b, a)], 'The top number is across and the bottom number is up. Minus means left or down.'); }),
    G('on-grid', function () {
      var base = baseShape(), v = { x: pick([-6, -5, -4]), y: pick([-6, -5, -4, 1, 2]) };
      var img = move(base, function (x, y) { return [x + v.x, y + v.y]; });
      return mc('Shape $A$ is translated by ' + cv(v.x, v.y) + '. What are the new corners?', plist(img), [plist(move(base, function (x, y) { return [x + v.y, y + v.x]; })), plist(move(base, function (x, y) { return [x - v.x, y + v.y]; })), plist(move(base, function (x, y) { return [x + v.x, y - v.y]; })), plist(move(base, function (x, y) { return [x + v.x + 1, y + v.y]; }))], 'Add ' + M(String(v.x)) + ' to each $x$ and ' + M(String(v.y)) + ' to each $y$.', coords(8, [sh('A', base)]));
    }),
    G('reverse', function () { var v = tr(); return mc('A shape is translated by ' + cv(v.x, v.y) + '. Which vector moves it back to the start?', cv(-v.x, -v.y), [cv(v.x, v.y), cv(-v.x, v.y), cv(v.x, -v.y)], 'Change the sign of both numbers.'); }),
    G('combine', function () { var u = tr(), v = tr(); if (u.x + v.x === u.x - v.x) v.x++; return mc('A point is translated by ' + cv(u.x, u.y) + ' and then by ' + cv(v.x, v.y) + '. Which one vector does the same job?', cv(u.x + v.x, u.y + v.y), [cv(u.x - v.x, u.y - v.y), cv(u.x + u.y, v.x + v.y), cv(u.x + v.x, u.y - v.y), cv(u.x - v.x, u.y + v.y)], 'Add the top numbers, and add the bottom numbers.'); }),
    G('start-point', function () { var a = nz(-8, 8), v = tr(), isx = pick([true, false]), d = isx ? v.x : v.y; return nm('After a translation by ' + cv(v.x, v.y) + ', a point has ' + M((isx ? 'x' : 'y') + ' = ' + a) + '. What was its ' + M(isx ? 'x' : 'y') + ' coordinate before?', a - d, 'Undo the move: ' + M(a + ' - ' + br(d) + ' = ' + (a - d)) + '.'); }),
    S('facts', mc('What stays the same when you translate a shape?', 'Its size, its shape and which way it faces', ['Only its size', 'Its position on the grid', 'Nothing stays the same'], 'A translation is a slide. There is no turn and no flip.')),
    S('meaning', mc('In the vector ' + M('\\binom{3}{-6}') + ', what does $-6$ mean?', 'Move 6 down', ['Move 6 up', 'Move 6 left', 'Move 6 right'], 'The bottom number is up and down. Minus means down.')),
    G('image-point', function () { var a = nz(-5, 5), b = nz(-5, 5), k = rint(1, 9); return nm('The point ' + pt(a, b) + ' moves to ' + pt(a + k, b - 2) + '. The translation is ' + M('\\binom{p}{-2}') + '. Find $p$.', k, M('p = ' + (a + k) + ' - ' + br(a) + ' = ' + k) + '.'); })
  ] };

  /* ================= 5-2-T2 ================= */
  function refl(type, k) {
    if (type === 'x') return { eq: 'x = ' + k, f: function (x, y) { return [2 * k - x, y]; } };
    if (type === 'y') return { eq: 'y = ' + k, f: function (x, y) { return [x, 2 * k - y]; } };
    if (type === 'd') return { eq: 'y = x', f: function (x, y) { return [y, x]; } };
    return { eq: 'y = -x', f: function (x, y) { return [-y, -x]; } };
  }
  function reflPoint(type) {
    var k = type === 'x' || type === 'y' ? nz(-3, 3) : 0, r = refl(type, k), a, b, q;
    do { a = nz(-7, 7); b = nz(-7, 7); q = r.f(a, b); } while ((q[0] === a && q[1] === b) || Math.abs(a) === Math.abs(b));
    return mc('Reflect the point ' + pt(a, b) + ' in the line ' + M(r.eq) + '. Where does it go?', pt(q[0], q[1]), [pt(b, a), pt(-b, -a), pt(-a, b), pt(a, -b), pt(2 * k - a, b), pt(a, 2 * k - b), pt(q[0] + 1, q[1])],
      type === 'd' ? 'For ' + M('y = x') + ', swap the two numbers.' : type === 'n' ? 'For ' + M('y = -x') + ', swap the numbers and change both signs.' : 'The point and its image are the same distance from ' + M(r.eq) + ', on opposite sides.');
  }
  B['5-2-T2'] = { title: 'Carry out a reflection', items: [
    G('diagonal-line', function () { return reflPoint('d'); }),
    G('diagonal-line', function () { return reflPoint('n'); }),
    G('upright-line', function () { return reflPoint('x'); }),
    G('flat-line', function () { return reflPoint('y'); }),
    G('one-coordinate', function () { var k = nz(-4, 4), a = nz(-9, 9); if (a === k) a++; return nm('The point ' + pt(a, 2) + ' is reflected in ' + M('x = ' + k) + '. What is the new $x$ coordinate?', 2 * k - a, 'The point is ' + M(String(Math.abs(a - k))) + ' from the line. Go the same distance to the other side.'); }),
    G('one-coordinate', function () { var k = nz(-4, 4), a = nz(-9, 9); if (a === k) a++; return nm('The point ' + pt(3, a) + ' is reflected in ' + M('y = ' + k) + '. What is the new $y$ coordinate?', 2 * k - a, 'The point is ' + M(String(Math.abs(a - k))) + ' from the line. Go the same distance to the other side.'); }),
    G('on-grid', function () {
      var base = baseShape(), type = pick(['x', 'y', 'n']), k = type === 'n' ? 0 : pick([0, -1]), r = refl(type, k);
      var img = move(base, r.f);
      return mc('Shape $A$ is reflected in the line ' + M(r.eq) + '. What are the new corners?', plist(img), [plist(move(base, function (x, y) { return [-x, y]; })), plist(move(base, function (x, y) { return [x, -y]; })), plist(move(base, function (x, y) { return [y, x]; })), plist(move(base, function (x, y) { return [-y, -x]; })), plist(move(base, function (x, y) { return [-x, -y]; }))], 'Each corner goes the same distance to the other side of ' + M(r.eq) + '.', coords(8, [sh('A', base)]));
    }),
    S('line-type', mc('What does the line $x = 2$ look like on a grid?', 'An upright line crossing the $x$-axis at 2', ['A flat line crossing the $y$-axis at 2', 'A slanted line through $(0, 0)$', 'A single point at 2'], 'Every point on it has $x$ equal to 2.')),
    S('line-type', mc('Which line goes through $(0, 0)$ and slopes up to the right?', '$y = x$', ['$y = -x$', '$x = 0$', '$y = 1$'], 'On $y = x$ the two numbers are equal, like $(3, 3)$.')),
    S('facts', mc('A point is on the mirror line. What happens to it in the reflection?', 'It stays where it is', ['It moves 1 square across', 'It goes to $(0, 0)$', 'It moves to the other side'], 'Its distance from the line is zero.'))
  ] };

  /* ================= 5-2-T3 ================= */
  var ROT = { c: { name: '$90^\\circ$ clockwise', f: function (x, y) { return [y, -x]; } }, a: { name: '$90^\\circ$ anticlockwise', f: function (x, y) { return [-y, x]; } }, h: { name: '$180^\\circ$', f: function (x, y) { return [-x, -y]; } } };
  function about(f, c) { return function (x, y) { var q = f(x - c[0], y - c[1]); return [q[0] + c[0], q[1] + c[1]]; }; }
  function rotPoint(key, origin) {
    var c = origin ? [0, 0] : [nz(-3, 3), nz(-3, 3)], dx = nz(-5, 5), dy = nz(-5, 5);
    while (Math.abs(dx) === Math.abs(dy)) dy = nz(-5, 5);
    var a = c[0] + dx, b = c[1] + dy, q = about(ROT[key].f, c)(a, b);
    var w = ['c', 'a', 'h'].filter(function (k) { return k !== key; }).map(function (k) { var r = about(ROT[k].f, c)(a, b); return pt(r[0], r[1]); });
    var o = about(ROT[key].f, [0, 0])(a, b);
    return mc('Rotate the point ' + pt(a, b) + ' by ' + ROT[key].name + ' about ' + pt(c[0], c[1]) + '. Where does it go?', pt(q[0], q[1]), w.concat([pt(o[0], o[1]), pt(b, a), pt(q[0] + 1, q[1])]),
      'From the centre to the point is ' + cv(dx, dy) + '. After the turn it is ' + cv(q[0] - c[0], q[1] - c[1]) + '. Count this from the centre.');
  }
  B['5-2-T3'] = { title: 'Carry out a rotation', items: [
    G('half-turn', function () { return rotPoint('h', false); }),
    G('clockwise', function () { return rotPoint('c', false); }),
    G('anticlockwise', function () { return rotPoint('a', false); }),
    G('about-origin', function () { return rotPoint(pick(['c', 'a', 'h']), true); }),
    G('one-coordinate', function () { var c = nz(-4, 4), a = nz(-8, 8); if (a === c) a++; return nm('The point ' + pt(a, 5) + ' is turned $180^\\circ$ about ' + pt(c, 1) + '. What is the new $x$ coordinate?', 2 * c - a, 'Go the same distance through the centre: ' + M(c + ' - (' + a + ' - ' + br(c) + ') = ' + (2 * c - a)) + '.'); }),
    G('on-grid', function () {
      var base = baseShape(), key = pick(['c', 'a', 'h']), c = pick([[0, 0], [1, 0], [0, -1]]), img = move(base, about(ROT[key].f, c));
      var w = ['c', 'a', 'h'].filter(function (k) { return k !== key; }).map(function (k) { return plist(move(base, about(ROT[k].f, c))); });
      return mc('Shape $A$ is rotated ' + ROT[key].name + ' about ' + pt(c[0], c[1]) + '. What are the new corners?', plist(img), w.concat([plist(move(img, function (x, y) { return [x + 1, y]; })), plist(move(img, function (x, y) { return [x, y - 1]; }))]), 'Turn each corner about the centre ' + pt(c[0], c[1]) + '. Tracing paper helps.', coords(8, [sh('A', base)]));
    }),
    S('facts', mc('Which point does not move in a rotation?', 'The centre of rotation', ['The origin, every time', 'The first corner of the shape', 'Every point moves'], 'The shape turns around the centre, so the centre stays still.')),
    S('facts', mc('What happens to the size of a shape when you rotate it?', 'It stays the same', ['It doubles', 'It halves', 'It depends on the angle'], 'A rotation only turns the shape.')),
    S('direction', mc('A $90^\\circ$ clockwise turn about a point gives the same result as which turn?', '$270^\\circ$ anticlockwise', ['$90^\\circ$ anticlockwise', '$180^\\circ$', '$270^\\circ$ clockwise'], 'A full turn is $360^\\circ$, and $360 - 90 = 270$.')),
    S('direction', mc('Which way is clockwise?', 'The way clock hands turn: top, then right, then bottom', ['Top, then left, then bottom', 'Straight from left to right', 'Straight from bottom to top'], 'Picture a clock: 12, then 3, then 6.'))
  ] };

  /* ================= 5-2-T4 ================= */
  function trDesc(v) { return 'Translation by ' + cv(v.x, v.y); }
  function transGrid() {
    var base = baseShape(), v = { x: pick([-7, -6, -5, -4]), y: pick([-6, -5, -4, 1, 2]) };
    return { v: v, base: base, svg: coords(8, [sh('A', base), sh('B', move(base, function (x, y) { return [x + v.x, y + v.y]; }))]) };
  }
  function reflGrid() {
    var base = baseShape(), type = pick(['x', 'y', 'n']), k = type === 'n' ? 0 : pick([-1, 0]), r = refl(type, k);
    return { r: r, k: k, type: type, svg: coords(8, [sh('A', base), sh('B', move(base, r.f))]) };
  }
  var DESC = 'Describe fully the single transformation that maps shape $A$ onto shape $B$.';
  B['5-2-T4'] = { title: 'Describe a translation or reflection', items: [
    G('translation', function () { var t = transGrid(), v = t.v; return mc(DESC, trDesc(v), [trDesc({ x: -v.x, y: -v.y }), trDesc({ x: v.y, y: v.x }), trDesc({ x: v.x + 1, y: v.y }), trDesc({ x: v.x, y: v.y + 1 })], 'Count from a corner of $A$ to the matching corner of $B$.', t.svg); }),
    G('translation', function () { var t = transGrid(), up = pick([true, false]); return nm('$B$ is a translation of $A$ by ' + M('\\binom{p}{q}') + '. Find ' + M(up ? 'q' : 'p') + '.', up ? t.v.y : t.v.x, 'Count ' + (up ? 'up (down is negative)' : 'across (left is negative)') + ' between matching corners.', t.svg); }),
    G('mirror-line', function () { var t = reflGrid(); var all = [M('x = 0'), M('y = 0'), M('y = -x'), M('y = x'), M('x = -1'), M('y = -1')].map(function (s) { return 'Reflection in ' + s; }); var right = 'Reflection in ' + M(t.r.eq); return mc(DESC, right, shuffle(all.filter(function (s) { return s !== right; })), 'The mirror line is halfway between matching corners: ' + M(t.r.eq) + '.', t.svg); }),
    G('mirror-from-points', function () { var k = nz(-4, 4), a = rint(-9, 9); if (a === k) a += 2; var y = rint(1, 6); return nm('A reflection maps ' + pt(a, y) + ' to ' + pt(2 * k - a, y) + '. The mirror line is ' + M('x = k') + '. Find $k$.', k, 'Halfway: ' + M('(' + a + ' + ' + br(2 * k - a) + ') \\div 2 = ' + k) + '.'); }),
    G('mirror-from-points', function () { var k = nz(-4, 4), a = rint(-9, 9); if (a === k) a += 2; var x = rint(1, 6); return mc('A reflection maps ' + pt(x, a) + ' to ' + pt(x, 2 * k - a) + '. What is the mirror line?', M('y = ' + k), [M('x = ' + k), M('y = ' + (k + 1)), M('y = ' + (-k)), M('y = x')], 'Only $y$ changes, so the line is flat, halfway between: ' + M('y = ' + k) + '.'); }),
    G('translation-from-points', function () { var a = nz(-6, 6), b = nz(-6, 6), x = nz(-7, 7), y = nz(-7, 7); if (x === y) y = -y; return mc('A translation maps ' + pt(a, b) + ' to ' + pt(a + x, b + y) + '. Describe it fully.', trDesc({ x: x, y: y }), [trDesc({ x: -x, y: -y }), trDesc({ x: y, y: x }), trDesc({ x: x, y: -y }), trDesc({ x: -x, y: y })], 'Take the start from the end: ' + cv(x, y) + '.'); }),
    S('full-answer', mc('Which answer gets full marks for a translation?', 'Translation by $\\binom{4}{6}$', ['Moved 4 right and 6 up', 'Translation', 'Translation to $(4, 6)$'], 'Give the name and the column vector.')),
    S('full-answer', mc('Which answer gets full marks for a reflection?', 'Reflection in the line $x = 3$', ['Flipped over', 'Reflection', 'Reflection by $\\binom{3}{0}$'], 'Give the name and the equation of the mirror line.')),
    S('which-type', mc('Shape $B$ is the same size as $A$ but is a mirror image. What is the transformation?', 'Reflection', ['Translation', 'Enlargement', 'Rotation'], 'A mirror image means the shape has been flipped.')),
    S('which-type', mc('Shape $B$ is the same size as $A$ and faces the same way, but is in a new place. What is the transformation?', 'Translation', ['Reflection', 'Rotation', 'Enlargement'], 'A slide is a translation.'))
  ] };

  /* ================= 5-2-T5 ================= */
  function rotDesc(key, c) { return 'Rotation, ' + ROT[key].name + ', centre ' + pt(c[0], c[1]); }
  function rotGrid() {
    var base, key, c, img;
    do { base = baseShape(); key = pick(['c', 'a', 'h']); c = [rint(-1, 1), rint(-1, 1)]; img = move(base, about(ROT[key].f, c)); } while (!fits(img, 8));
    return { key: key, c: c, base: base, img: img, svg: coords(8, [sh('A', base), sh('B', img)]) };
  }
  function rotAll(t) {
    var other = t.key === 'h' ? 'c' : t.key === 'c' ? 'a' : 'c';
    return mc(DESC, rotDesc(t.key, t.c), [rotDesc(other, t.c), rotDesc(t.key, [t.c[0] + 1, t.c[1]]), rotDesc(t.key === 'h' ? 'a' : 'h', t.c), rotDesc(t.key, [t.c[0], t.c[1] + 1])], 'Compare one side to find the angle. The centre ' + pt(t.c[0], t.c[1]) + ' is the point that stays still.', t.svg);
  }
  B['5-2-T5'] = { title: 'Describe a rotation', items: [
    G('full', function () { return rotAll(rotGrid()); }),
    G('full', function () { return rotAll(rotGrid()); }),
    G('centre', function () { var t = rotGrid(), up = pick([true, false]); return nm('$B$ is a rotation of $A$ by ' + ROT[t.key].name + '. What is the ' + M(up ? 'y' : 'x') + ' coordinate of the centre?', t.c[up ? 1 : 0], 'The centre is ' + pt(t.c[0], t.c[1]) + '. Turning each corner about it gives $B$.', t.svg); }),
    G('angle', function () { var t = rotGrid(); return mc('$B$ is a rotation of $A$ about ' + pt(t.c[0], t.c[1]) + '. What is the angle and direction?', ROT[t.key].name, [ROT.c.name, ROT.a.name, ROT.h.name, '$360^\\circ$'], 'Compare the same side on $A$ and on $B$.', t.svg); }),
    G('centre-from-points', function () { var c = [nz(-4, 4), nz(-4, 4)], dx = nz(-5, 5), dy = nz(-5, 5), k = pick(['x', 'y']); return nm('A $180^\\circ$ rotation maps ' + pt(c[0] + dx, c[1] + dy) + ' to ' + pt(c[0] - dx, c[1] - dy) + '. What is the ' + M(k) + ' coordinate of the centre?', c[k === 'x' ? 0 : 1], 'For a half turn the centre is halfway between a point and its image: ' + pt(c[0], c[1]) + '.'); }),
    G('angle', function () {
      var dx = rint(1, 6), dy = rint(1, 6); if (dx === dy) dy++;
      var key = pick(['c', 'a', 'h']), q = ROT[key].f(dx, dy);
      return mc('A rotation about $(0, 0)$ maps ' + pt(dx, dy) + ' to ' + pt(q[0], q[1]) + '. What is the angle and direction?', ROT[key].name, [ROT.c.name, ROT.a.name, ROT.h.name, '$360^\\circ$'], 'Sketch both points and join each to $(0, 0)$.');
    }),
    S('full-answer', mc('Which three things must you give to describe a rotation?', 'The word rotation, the angle with direction, and the centre', ['The word rotation, the scale factor, and the centre', 'The word rotation, the mirror line, and the angle', 'The angle, the column vector, and the size'], 'Miss one and you lose a mark.')),
    S('full-answer', mc('Which answer gets full marks?', 'Rotation, $90^\\circ$ clockwise, centre $(-2, 3)$', ['Rotation, $90^\\circ$, centre $(-2, 3)$', 'Rotation $90^\\circ$ clockwise then translation', 'Turn of $90^\\circ$ clockwise'], 'Give one name, the angle, the direction and the centre.')),
    S('direction-needed', mc('For which angle do you NOT need to say clockwise or anticlockwise?', '$180^\\circ$', ['$90^\\circ$', '$270^\\circ$', '$45^\\circ$'], 'A half turn ends in the same place both ways.')),
    S('centre-form', mc('How should you write the centre of rotation?', 'As coordinates, like $(-2, 3)$', ['As a column vector, like $\\binom{-2}{3}$', 'As a line, like $x = -2$', 'As one number, like $3$'], 'The centre is a point.'))
  ] };

  /* ================= 5-2-T6 ================= */
  var SF = [[2, 1], [3, 1], [1, 2]];
  function sfText(s) { return fr(s[0], s[1]); }
  function enlDesc(s, c) { return 'Enlargement, scale factor ' + M(sfText(s)) + ', centre ' + pt(c[0], c[1]); }
  function enlGrid() {
    var s = pick(SF), c = [rint(-7, -5), rint(-7, -5)], u = rint(1, 2), v = rint(1, 2), small, big;
    var t = s[1] === 2 ? 2 : s[0];
    small = [[u, v], [u + 2, v], [u, v + 2]];
    big = move(small, function (x, y) { return [c[0] + t * x, c[1] + t * y]; });
    small = move(small, function (x, y) { return [c[0] + x, c[1] + y]; });
    var A = s[1] === 2 ? big : small, Bs = s[1] === 2 ? small : big;
    return { s: s, c: c, A: A, B: Bs, svg: coords(8, [sh('A', A), sh('B', Bs)]) };
  }
  function enlAll() {
    var t = enlGrid(), inv = [t.s[1], t.s[0]];
    return mc(DESC, enlDesc(t.s, t.c), [enlDesc(inv, t.c), enlDesc(t.s, [0, 0]), enlDesc(t.s, [t.c[0] + 1, t.c[1] + 1]), enlDesc(inv, [0, 0])], 'Scale factor is a side of $B$ divided by the matching side of $A$. Lines through matching corners meet at ' + pt(t.c[0], t.c[1]) + '.', t.svg);
  }
  B['5-2-T6'] = { title: 'Describe an enlargement', items: [
    G('full', enlAll),
    G('full', enlAll),
    G('centre', function () { var t = enlGrid(), up = pick([true, false]); return nm('$B$ is an enlargement of $A$. What is the ' + M(up ? 'y' : 'x') + ' coordinate of the centre?', t.c[up ? 1 : 0], 'Draw lines through matching corners. They meet at ' + pt(t.c[0], t.c[1]) + '.', t.svg); }),
    G('scale-factor', function () { var t = enlGrid(); return nm('$B$ is an enlargement of $A$. What is the scale factor? Give a number or a decimal.', t.s[0] / t.s[1], 'Side of $B$ divided by matching side of $A$.', t.svg); }),
    G('scale-factor', function () { var a = rint(2, 8), k = pick([2, 3, 4, 1.5, 2.5]); if (a * k % 1) a++; return nm('Triangle $B$ is an enlargement of triangle $A$. A side of $A$ is $' + a + '$ cm. The matching side of $B$ is $' + clean(a * k) + '$ cm. Find the scale factor.', k, M(clean(a * k) + ' \\div ' + a + ' = ' + k) + '.'); }),
    G('centre-from-points', function () { var c = [nz(-4, 4), nz(-4, 4)], d = [nz(-4, 4), nz(-4, 4)], k = rint(2, 4), axis = pick([0, 1]); return nm('An enlargement with scale factor $' + k + '$ maps ' + pt(c[0] + d[0], c[1] + d[1]) + ' to ' + pt(c[0] + k * d[0], c[1] + k * d[1]) + '. What is the ' + M(axis ? 'y' : 'x') + ' coordinate of the centre?', c[axis], 'The move from the point to its image is ' + M(String(k - 1)) + ' times the move from the centre to the point. So the centre is ' + pt(c[0], c[1]) + '.'); }),
    S('full-answer', mc('Which answer gets full marks?', 'Enlargement, scale factor 3, centre $(3, 0)$', ['Enlargement, scale factor 3', 'Enlargement, scale factor 3, centre $\\binom{3}{0}$', 'Enlargement by 3 then translation'], 'Give the name, the scale factor and the centre as coordinates.')),
    S('full-answer', mc('How do you find the centre of an enlargement?', 'Draw lines through matching corners and see where they cross', ['Find the middle of the big shape', 'Always use $(0, 0)$', 'Find the line halfway between the shapes'], 'Every line from a corner to its image goes through the centre.')),
    S('word', mc('Shape $B$ is half the size of shape $A$. What do you call the transformation?', 'Enlargement', ['Reduction', 'Rotation', 'Translation'], 'It is still called an enlargement, with a fraction scale factor.')),
    S('word', mc('Which transformation can change the size of a shape?', 'Enlargement', ['Translation', 'Rotation', 'Reflection'], 'The other three keep the size.'))
  ] };

  /* ================= 5-2-T7 ================= */
  function enlImg(c, k) { return function (x, y) { return [c[0] + k * (x - c[0]), c[1] + k * (y - c[1])]; }; }
  function enlPoint() {
    var c = [nz(-3, 3), nz(-3, 3)], d = [nz(-4, 4), nz(-4, 4)], k = rint(2, 4), a = c[0] + d[0], b = c[1] + d[1], q = enlImg(c, k)(a, b);
    return mc('Enlarge the point ' + pt(a, b) + ' with scale factor $' + k + '$ and centre ' + pt(c[0], c[1]) + '. Where does it go?', pt(q[0], q[1]), [pt(k * a, k * b), pt(a + k * d[0], b + k * d[1]), pt(c[0] + d[0] + k, c[1] + d[1] + k), pt(q[0] + 1, q[1]), pt(q[0], q[1] + 1)], 'From the centre count ' + cv(d[0], d[1]) + '. Multiply by ' + M(String(k)) + ' and count again from the centre.');
  }
  B['5-2-T7'] = { title: 'Carry out an enlargement', items: [
    G('image-point', enlPoint),
    G('image-point', enlPoint),
    G('one-coordinate', function () { var c = nz(-4, 4), a = c + nz(-5, 5), k = rint(2, 5), ax = pick(['x', 'y']); return nm('A shape is enlarged with scale factor $' + k + '$ and centre ' + pt(c, c) + '. A corner has ' + M(ax + ' = ' + a) + '. What is the new ' + M(ax) + ' coordinate?', c + k * (a - c), 'Distance from the centre is ' + M(a + ' - ' + br(c) + ' = ' + (a - c)) + '. Then ' + M(c + ' + ' + k + ' \\times ' + br(a - c) + ' = ' + (c + k * (a - c))) + '.'); }),
    G('on-grid', function () {
      var c = [-7, -7], base = [[-6, -6], [-3, -6], [-6, -4]], o = rint(0, 1);
      base = move(base, function (x, y) { return [x + o, y + o]; });
      var img = move(base, enlImg(c, 2));
      return mc('Shape $A$ is enlarged with scale factor $2$ and centre $(-7, -7)$. What are the new corners?', plist(img), [plist(move(base, function (x, y) { return [2 * x, 2 * y]; })), plist(move(base, enlImg(base[0], 2))), plist(move(img, function (x, y) { return [x + 1, y + 1]; })), plist(move(img, function (x, y) { return [x - 1, y]; }))], 'For each corner, double the count from the centre.', coords(8, [sh('A', base)]));
    }),
    G('length', function () { var a = rint(2, 12), k = rint(2, 6); return nm('A side of a shape is $' + a + '$ cm. The shape is enlarged with scale factor $' + k + '$. How long is the new side, in cm?', a * k, M(a + ' \\times ' + k + ' = ' + a * k) + '.'); }),
    G('distance', function () { var a = rint(2, 9), k = rint(2, 5); return nm('A corner is $' + a + '$ cm from the centre of enlargement. The scale factor is $' + k + '$. How far is the new corner from the old corner, in cm?', a * (k - 1), 'The new corner is ' + M(k + ' \\times ' + a + ' = ' + k * a) + ' cm from the centre, so ' + M(k * a + ' - ' + a + ' = ' + a * (k - 1)) + ' cm from the old one.'); }),
    G('translate', function () { var a = nz(-6, 6), b = nz(-6, 6), x = nz(-5, 5), y = nz(-5, 5); if (x === y) y = -y; return mc('Translate the corner ' + pt(a, b) + ' by ' + cv(x, y) + '. Where does it go?', pt(a + x, b + y), [pt(a - x, b - y), pt(a + y, b + x), pt(a + x, b - y), pt(a - x, b + y)], 'Add ' + M(String(x)) + ' to $x$ and ' + M(String(y)) + ' to $y$.'); }),
    G('half-turn', function () { return rotPoint('h', false); }),
    S('method', mc('To enlarge a shape, what do you multiply by the scale factor?', 'The count from the centre to each corner', ['The coordinates of each corner, every time', 'The count from each corner to the next grid line', 'Only the area'], 'Count from the centre, multiply, then count again from the centre.')),
    S('method', mc('A shape is enlarged with a positive scale factor. Which is true?', 'Its angles stay the same', ['Its angles are multiplied by the factor', 'It turns upside down', 'Its sides stay the same length'], 'An enlargement changes lengths, not angles.'))
  ] };

  /* ================= 5-2-T8 ================= */
  function nested() {
    var oa = rint(2, 6), k = pick([2, 3, 4, 1.5, 2.5]); if (oa * k % 1) oa++;
    return { oa: oa, k: k, OA: clean(oa * k), ap: clean(oa * k - oa) };
  }
  var NEST = 'Triangle $OPQ$ is an enlargement of triangle $OAB$ with centre $O$. $A$ is on $OP$ and $B$ is on $OQ$. ';
  B['5-2-T8'] = { title: 'Enlargement with a fractional scale factor', items: [
    G('whole-length', function () { var t = nested(); return nm(NEST + M('OA = ' + t.oa) + ' cm and ' + M('AP = ' + t.ap) + ' cm. Find the scale factor from the small triangle to the big one.', t.k, M('OP = ' + t.oa + ' + ' + t.ap + ' = ' + t.OA) + ', so ' + M(t.OA + ' \\div ' + t.oa + ' = ' + t.k) + '.'); }),
    G('big-length', function () { var t = nested(), ab = 2 * rint(2, 8); return nm(NEST + M('OA = ' + t.oa) + ' cm, ' + M('AP = ' + t.ap) + ' cm and ' + M('AB = ' + ab) + ' cm. Find $PQ$ in cm.', ab * t.k, 'Scale factor ' + M('= ' + t.OA + ' \\div ' + t.oa + ' = ' + t.k) + '. ' + M('PQ = ' + ab + ' \\times ' + t.k + ' = ' + ab * t.k) + '.'); }),
    G('small-length', function () { var t = nested(), ab = 2 * rint(2, 8); return nm(NEST + M('OA = ' + t.oa) + ' cm, ' + M('AP = ' + t.ap) + ' cm and ' + M('PQ = ' + clean(ab * t.k)) + ' cm. Find $AB$ in cm.', ab, 'Scale factor ' + M('= ' + t.k) + '. ' + M('AB = ' + clean(ab * t.k) + ' \\div ' + t.k + ' = ' + ab) + '.'); }),
    G('piece', function () { var t = nested(), ob = 2 * rint(2, 8); return nm(NEST + M('OA = ' + t.oa) + ' cm, ' + M('OP = ' + t.OA) + ' cm and ' + M('OB = ' + ob) + ' cm. Find $BQ$ in cm.', ob * t.k - ob, M('OQ = ' + ob + ' \\times ' + t.k + ' = ' + ob * t.k) + ', so ' + M('BQ = ' + ob * t.k + ' - ' + ob + ' = ' + (ob * t.k - ob)) + '.'); }),
    G('reverse-factor', function () { var m = pick([2, 3, 4, 5]), a = rint(2, 8); return mc('A side of shape $A$ is $' + a * m + '$ cm. The matching side of its image is $' + a + '$ cm. What is the scale factor?', M('\\frac{1}{' + m + '}'), [M(String(m)), M('\\frac{1}{' + (m + 1) + '}'), M(String(a * m - a)), M('\\frac{' + (m - 1) + '}{' + m + '}'), M('\\frac{1}{' + (m + 2) + '}')], 'New divided by old: ' + M(a + ' \\div ' + a * m + ' = \\frac{1}{' + m + '}') + '.'); }),
    G('image-point', function () {
      var c = [nz(-3, 3), nz(-3, 3)], d = [nz(-4, 4), nz(-4, 4)], m = pick([2, 3]), a = c[0] + m * d[0], b = c[1] + m * d[1];
      return mc('Enlarge the point ' + pt(a, b) + ' with scale factor ' + M('\\frac{1}{' + m + '}') + ' and centre ' + pt(c[0], c[1]) + '. Where does it go?', pt(c[0] + d[0], c[1] + d[1]), [pt(a / m === Math.round(a / m) ? a / m : clean(Math.round(a / m * 10) / 10), b / m === Math.round(b / m) ? b / m : clean(Math.round(b / m * 10) / 10)), pt(c[0] + m * m * d[0], c[1] + m * m * d[1]), pt(d[0], d[1]), pt(c[0] + d[0] + 1, c[1] + d[1])], 'From the centre count ' + cv(m * d[0], m * d[1]) + '. Divide by ' + M(String(m)) + ' and count again from the centre.');
    }),
    G('one-coordinate', function () { var c = nz(-4, 4), d = nz(-5, 5), ax = pick(['x', 'y']); return nm('A point has ' + M(ax + ' = ' + (c + 2 * d)) + '. It is enlarged with scale factor $\\frac{1}{2}$ and centre ' + pt(c, c) + '. What is the new ' + M(ax) + ' coordinate?', c + d, 'Halve the distance from the centre: ' + M(c + ' + ' + br(d) + ' = ' + (c + d)) + '.'); }),
    S('word', mc('A shape gets smaller with scale factor $\\frac{1}{2}$. What is the name of this transformation?', 'Enlargement', ['Reduction', 'Contraction', 'Reflection'], 'The name is still enlargement.')),
    S('effect', mc('A shape is enlarged with scale factor $\\frac{1}{3}$. What happens?', 'It gets smaller and moves closer to the centre', ['It gets bigger and moves away from the centre', 'It gets smaller and moves away from the centre', 'It stays the same size'], 'Every distance from the centre is divided by 3.')),
    S('effect', mc('The small shape maps to the big shape with scale factor $4$. What factor maps the big shape to the small one, with the same centre?', '$\\frac{1}{4}$', ['$-4$', '$4$', '$\\frac{3}{4}$'], 'Divide by 4 to go back.'))
  ] };

  /* ================= 6-1-T1 ================= */
  var THINGS = [['students', 'Sport'], ['people', 'Fruit'], ['cars', 'Colour']];
  function pie() { var one = rint(2, 6), ang; do { ang = 10 * rint(3, 15); } while (ang === 120 || ang === 90); return { one: one, ang: ang, n: ang / 10 * one, total: 36 * one, th: pick(THINGS)[0] }; }
  B['6-1-T1'] = { title: 'Pie chart', items: [
    G('find-amount', function () { var p = pie(), b = 10 * rint(2, 12); return nm('In a pie chart, a sector of $' + p.ang + '^\\circ$ stands for $' + p.n + '$ ' + p.th + '. How many ' + p.th + ' does a sector of $' + b + '^\\circ$ stand for?', b / 10 * p.one, '$10^\\circ$ stands for ' + M(String(p.one)) + ', so ' + M(b + ' \\div 10 \\times ' + p.one + ' = ' + b / 10 * p.one) + '.'); }),
    G('find-total', function () { var p = pie(); return nm('In a pie chart, a sector of $' + p.ang + '^\\circ$ stands for $' + p.n + '$ ' + p.th + '. How many ' + p.th + ' are in the whole chart?', p.total, M(p.n + ' \\div ' + p.ang + ' \\times 360 = ' + p.total) + '.'); }),
    G('find-angle', function () { var p = pie(); return nm('There are $' + p.total + '$ ' + p.th + ' in a pie chart. How big is the angle, in degrees, for $' + p.n + '$ of them?', p.ang, M('\\frac{' + p.n + '}{' + p.total + '} \\times 360 = ' + p.ang) + ' degrees.'); }),
    G('find-angle', function () { var total = pick([18, 24, 30, 45, 60, 72, 90, 120]), n = rint(2, Math.floor(total / 2)); return nm('$' + total + '$ students each choose one club. $' + n + '$ choose art. Find the angle of the art sector in degrees.', n * 360 / total, M('360 \\div ' + total + ' \\times ' + n + ' = ' + n * 360 / total) + '.'); }),
    G('equal-sectors', function () { var a = 10 * rint(5, 14), b = 10 * rint(4, 10), rest = (360 - a - b) / 2; return nm('A pie chart has four sectors. Two are $' + a + '^\\circ$ and $' + b + '^\\circ$. The other two are equal. Find the angle of one of them, in degrees.', rest, M('(360 - ' + a + ' - ' + b + ') \\div 2 = ' + rest) + '.'); }),
    G('equal-sectors', function () { var one = rint(2, 6), a = 20 * rint(3, 7), b = 20 * rint(2, 5), c = (360 - a - b) / 2; return nm('A pie chart has sectors of $' + a + '^\\circ$ and $' + b + '^\\circ$, and two equal sectors. The $' + a + '^\\circ$ sector is $' + a / 10 * one + '$ people. How many people are in one of the equal sectors?', c / 10 * one, 'Each equal sector is ' + M(c + '^\\circ') + '. $10^\\circ$ is ' + M(String(one)) + ' people, so ' + M(String(c / 10 * one)) + '.'); }),
    G('percentage', function () { var p = pick([5, 10, 15, 20, 25, 30, 35, 40, 45]); return nm('$' + p + '$ percent of a pie chart is for bus travel. What is the angle of this sector in degrees?', p * 3.6, M(p + ' \\div 100 \\times 360 = ' + clean(p * 3.6)) + '.'); }),
    G('fraction', function () { var a = 15 * rint(2, 11); return mc('What fraction of a pie chart is a sector of $' + a + '^\\circ$?', M(fr(a, 360)), [M(fr(a, 180)), M(fr(a, 100)), M(fr(a, 360 - a)), M(fr(360 - a, 360)), M(fr(a, 720))], M('\\frac{' + a + '}{360} = ' + fr(a, 360)) + '.'); }),
    S('facts', mc('What do all the angles in a pie chart add up to?', '$360^\\circ$', ['$100^\\circ$', '$180^\\circ$', '$90^\\circ$'], 'A pie chart is a full circle.')),
    S('facts', mc('A pie chart is not drawn accurately. How do you find an angle that is missing?', 'Take the printed angles away from $360^\\circ$', ['Measure it with a protractor', 'Guess from how wide it looks', 'Take the printed angles away from $100$'], 'Use the printed numbers only.'))
  ] };

  /* ================= 6-1-T2 ================= */
  function freqTable(n) { var f = [], i; for (i = 0; i < n; i++) f.push(rint(3, 20)); return f; }
  function cum(f) { var t = 0; return f.map(function (v) { t += v; return t; }); }
  function cls(a, b) { return M(a + ' \\lt t \\leqslant ' + b); }
  function fTable(f, start, w) { return table([['Time $t$ (minutes)', 'Frequency']].concat(f.map(function (v, i) { return [cls(start + i * w, start + (i + 1) * w), v]; }))); }
  function cTable(c, start, w) { return table([['Time $t$ (minutes)', 'Cumulative frequency']].concat(c.map(function (v, i) { return [cls(start, start + (i + 1) * w), v]; }))); }
  function ft() { var w = pick([5, 10, 20]), start = pick([0, 10, 20, 40]); return { w: w, start: start, f: freqTable(5) }; }
  B['6-1-T2'] = { title: 'Complete a cumulative frequency table', items: [
    G('running-total', function () { var t = ft(), i = rint(1, 3), c = cum(t.f); return nm(fTable(t.f, t.start, t.w) + 'Find the cumulative frequency for ' + cls(t.start, t.start + (i + 1) * t.w) + '.', c[i], M(t.f.slice(0, i + 1).join(' + ') + ' = ' + c[i]) + '.'); }),
    G('running-total', function () { var t = ft(), c = cum(t.f); return mc(fTable(t.f, t.start, t.w) + 'Which list is the cumulative frequency column?', c.join(', '), [t.f.join(', '), c.slice(0, 4).concat([t.f[4]]).join(', '), [t.f[0]].concat(t.f.slice(1).map(function (v, i) { return v + t.f[i]; })).join(', '), c.map(function (v) { return v + 1; }).join(', ')], 'Keep adding each frequency to the total before it.'); }),
    G('last-value', function () { var t = ft(), s = sum(t.f); return nm(fTable(t.f, t.start, t.w) + 'What must the last cumulative frequency be?', s, 'It is the total of all the frequencies: ' + M(String(s)) + '.'); }),
    G('one-group', function () { var t = ft(), c = cum(t.f), i = rint(1, 4); return nm(cTable(c, t.start, t.w) + 'How many are in the group ' + cls(t.start + i * t.w, t.start + (i + 1) * t.w) + '?', t.f[i], M(c[i] + ' - ' + c[i - 1] + ' = ' + t.f[i]) + '.'); }),
    G('more-than', function () { var t = ft(), c = cum(t.f), i = rint(0, 3); return nm(cTable(c, t.start, t.w) + 'How many took more than $' + (t.start + (i + 1) * t.w) + '$ minutes?', c[4] - c[i], 'Total take away the number up to that time: ' + M(c[4] + ' - ' + c[i] + ' = ' + (c[4] - c[i])) + '.'); }),
    G('between', function () { var t = ft(), c = cum(t.f), i = rint(0, 1), j = i + rint(2, 3); return nm(cTable(c, t.start, t.w) + 'How many took more than $' + (t.start + (i + 1) * t.w) + '$ minutes but no more than $' + (t.start + (j + 1) * t.w) + '$ minutes?', c[j] - c[i], M(c[j] + ' - ' + c[i] + ' = ' + (c[j] - c[i])) + '.'); }),
    G('plot-point', function () { var t = ft(), c = cum(t.f), i = rint(1, 4), lo = t.start + i * t.w, hi = lo + t.w; return mc(fTable(t.f, t.start, t.w) + 'Which point do you plot for the class ' + cls(lo, hi) + '?', pt(hi, c[i]), [pt(lo, c[i]), pt((lo + hi) / 2, c[i]), pt(hi, t.f[i]), pt((lo + hi) / 2, t.f[i])], 'Plot the running total at the top end of the class.'); }),
    S('meaning', mc('What does a cumulative frequency of $40$ next to ' + M('0 \\lt t \\leqslant 60') + ' mean?', '40 values are 60 or less', ['40 values are between 40 and 60', '40 values are exactly 60', '40 values are more than 60'], 'It counts everyone from the start up to the top end.')),
    S('check', mc('There are 80 people in total, but your last cumulative frequency is 76. What should you do?', 'Check the adding, because the last number must be 80', ['Change the total to 76', 'Add 4 to the last number only', 'Nothing, this is normal'], 'The last running total counts everyone.')),
    S('check', mc('Which list can NOT be a cumulative frequency column?', '$5, 12, 20, 18, 30$', ['$5, 12, 20, 28, 30$', '$2, 2, 9, 15, 21$', '$1, 10, 25, 40, 41$'], 'A running total never goes down.'))
  ] };

  /* ================= 6-1-T3 ================= */
  function medPos(n, k) { return ['\\frac{n}{4}', '\\frac{n}{2}', '\\frac{3n}{4}'][k]; }
  B['6-1-T3'] = { title: 'Draw a cumulative frequency graph', items: [
    G('plot-x', function () { var t = ft(), i = rint(0, 4), lo = t.start + i * t.w; return nm('You draw a cumulative frequency graph. At what time do you plot the running total for the class ' + cls(lo, lo + t.w) + '?', lo + t.w, 'Use the top end of the class: ' + M(String(lo + t.w)) + '.'); }),
    G('plot-y', function () { var t = ft(), i = rint(1, 4), c = cum(t.f); return nm(fTable(t.f, t.start, t.w) + 'What height do you plot at $t = ' + (t.start + (i + 1) * t.w) + '$?', c[i], 'The running total: ' + M(t.f.slice(0, i + 1).join(' + ') + ' = ' + c[i]) + '.'); }),
    G('which-points', function () { var w = 10, f = freqTable(4), c = cum(f); function pl(off, ys) { return ys.map(function (v, i) { return pt(i * w + off, v); }).join(', '); } return mc(fTable(f, 0, w) + 'Which points are correct for the cumulative frequency graph?', pl(10, c), [pl(5, c), pl(0, c), pl(10, f), pl(5, f)], 'Top end of each class, with the running total.'); }),
    G('read-position', function () { var n = 4 * rint(10, 50), k = rint(0, 2), name = ['lower quartile', 'median', 'upper quartile'][k]; return nm('A cumulative frequency graph shows $n = ' + n + '$ people. At which cumulative frequency do you draw the line across to find the ' + name + '?', n * (k + 1) / 4, M(medPos(n, k) + ' = ' + n * (k + 1) / 4) + '.'); }),
    G('spot-error', function () { var c = cum(freqTable(5)), i = rint(1, 3), bad = c.slice(); bad[i] = c[i - 1] - rint(1, 2); return mc('The points of a graph have these cumulative frequencies, in order: ' + M(bad.join(',\\ ')) + '. Which value must be wrong?', M(String(bad[i])), bad.filter(function (v, j) { return j !== i; }).map(function (v) { return M(String(v)); }), 'A cumulative frequency graph only climbs. ' + M(String(bad[i])) + ' is lower than the value before it.'); }),
    S('join', mc('How do you join the points on a cumulative frequency graph?', 'With a smooth curve or straight lines from point to point', ['With bars', 'With one straight line of best fit', 'Do not join them'], 'The graph is a line that only climbs.')),
    S('axis', mc('Which values go on the up-and-down axis?', 'Cumulative frequency', ['Frequency density', 'The middle of each class', 'The class width'], 'The running total goes up the side.')),
    S('reading', mc('You read the median from your graph. What should you do with the lines you drew?', 'Leave them on the graph', ['Rub them out', 'Make them into bars', 'Move them to the bottom axis'], 'The lines show your method and earn the mark.')),
    S('join', mc('A curve on a cumulative frequency graph comes down in one place. What does this mean?', 'A running total is wrong', ['The data got smaller', 'This is normal', 'The median is there'], 'A running total only climbs.')),
    G('start-point', function () { var t = ft(), lo = t.start, f0 = t.f[0]; return mc('The first class is ' + cls(lo, lo + t.w) + ' with frequency $' + f0 + '$. A curve may start at which point?', pt(lo, 0), [pt(lo, f0), pt(lo + t.w, 0), pt(lo + t.w / 2, 0), pt(0, f0)], 'No one is ' + M(String(lo)) + ' or less, so the total there is zero.'); })
  ] };

  /* ================= 6-1-T4 ================= */
  function ogive() {
    var w = pick([5, 10]), s = pick([0, 10, 20]), i = rint(1, 2), j = i + rint(1, 2), k = j + rint(1, 2), cf = [0], fixed = {}, idx, prev = 0;
    fixed[i] = 20; fixed[j] = 40; fixed[k] = 60; fixed[7] = 80;
    var keys = [0, i, j, k, 7];
    for (idx = 1; idx < keys.length; idx++) {
      var a = keys[idx - 1], b = keys[idx], lo = idx === 1 ? 0 : fixed[a], hi = fixed[b], gap = b - a, m;
      for (m = 1; m < gap; m++) cf.push(lo + Math.round((hi - lo) / 5 * m / gap) * 5);
      cf.push(hi);
    }
    var xs = cf.map(function (v, q) { return s + q * w; });
    return { x: xs, cf: cf, q1: xs[i], med: xs[j], q3: xs[k], svg: chart({ x0: s, x1: s + 7 * w, xs: w, y1: 80, ys: 10, xl: 'Time (minutes)', yl: 'Cumulative frequency', path: xs.map(function (x, q) { return [x, cf[q]]; }) }) };
  }
  var OG = 'The graph shows the times of $80$ people. ';
  B['6-1-T4'] = { title: 'Read the median and quartiles off a cumulative frequency graph', items: [
    G('median', function () { var g = ogive(); return nm(OG + 'Use the graph to find the median time.', g.med, 'Go across from $40$ to the curve, then down: ' + M(String(g.med)) + '.', g.svg); }),
    G('quartile', function () { var g = ogive(); return nm(OG + 'Find the lower quartile.', g.q1, 'Go across from ' + M('80 \\div 4 = 20') + ', then down.', g.svg); }),
    G('quartile', function () { var g = ogive(); return nm(OG + 'Find the upper quartile.', g.q3, 'Go across from ' + M('\\frac{3}{4} \\times 80 = 60') + ', then down.', g.svg); }),
    G('iqr', function () { var g = ogive(); return nm(OG + 'Find the interquartile range.', g.q3 - g.q1, M(g.q3 + ' - ' + g.q1 + ' = ' + (g.q3 - g.q1)) + '.', g.svg); }),
    G('more-than', function () { var g = ogive(), i = rint(2, 5); return nm(OG + 'How many people took more than $' + g.x[i] + '$ minutes?', 80 - g.cf[i], 'Go up to the curve and read ' + M(String(g.cf[i])) + '. Then ' + M('80 - ' + g.cf[i] + ' = ' + (80 - g.cf[i])) + '.', g.svg); }),
    G('between', function () { var g = ogive(), i = rint(1, 3), j = i + rint(2, 3); return nm(OG + 'How many people took between $' + g.x[i] + '$ and $' + g.x[j] + '$ minutes?', g.cf[j] - g.cf[i], M(g.cf[j] + ' - ' + g.cf[i] + ' = ' + (g.cf[j] - g.cf[i])) + '.', g.svg); }),
    G('less-than', function () { var g = ogive(), i = rint(2, 6); return nm(OG + 'How many people took $' + g.x[i] + '$ minutes or less?', g.cf[i], 'Go up from ' + M(String(g.x[i])) + ' to the curve, then across.', g.svg); }),
    S('method', mc('There are $n$ values. Where do you start to find the median on a cumulative frequency graph?', 'At $\\frac{n}{2}$ on the cumulative frequency axis', ['Halfway along the bottom axis', 'At $\\frac{n}{4}$ on the cumulative frequency axis', 'At the top of the curve'], 'The median is the middle person, so use half of the total.')),
    S('method', mc('What is the interquartile range?', 'Upper quartile take away lower quartile', ['Biggest value take away smallest value', 'Upper quartile add lower quartile', '$\\frac{3n}{4}$ take away $\\frac{n}{4}$'], 'Subtract the two readings from the bottom axis.')),
    G('percent', function () { var g = ogive(), i = rint(2, 5); return nm(OG + 'What percentage of the people took $' + g.x[i] + '$ minutes or less?', g.cf[i] / 80 * 100, M(g.cf[i] + ' \\div 80 \\times 100 = ' + clean(g.cf[i] / 80 * 100)) + '.', g.svg); })
  ] };

  /* ---------- histograms ---------- */
  function histo() {
    var w = shuffle([5, 5, 10, 15, 20]), fd = [], x = [0], f = [], i, v;
    for (i = 0; i < 5; i++) { do { v = 0.4 * rint(1, 10); } while (fd.indexOf(clean(v)) >= 0); fd.push(clean(v)); f.push(clean(v * w[i])); x.push(x[i] + w[i]); }
    return { w: w, fd: fd, f: f, x: x, total: sum(f) };
  }
  function hpic(h, opt) {
    opt = opt || {};
    var bars = h.fd.map(function (v, i) { return [h.x[i], h.x[i + 1], v]; });
    if (opt.hide !== undefined) bars.splice(opt.hide, 1);
    return chart({ x0: 0, x1: h.x[5], xs: 5, y1: 4.4, ys: 0.4, xl: 'Time t (minutes)', yl: 'Frequency density', bars: bars, noY: opt.noY });
  }
  function hcls(h, i) { return cls(h.x[i], h.x[i + 1]); }

  /* ================= 6-1-T5 ================= */
  B['6-1-T5'] = { title: 'Complete a frequency table from a histogram', items: [
    G('bar-to-frequency', function () { var h = histo(), i = rint(0, 4); return nm('Use the histogram to find the frequency for ' + hcls(h, i) + '.', h.f[i], 'Frequency ' + M('= ' + h.fd[i] + ' \\times ' + h.w[i] + ' = ' + h.f[i]) + '.', hpic(h)); }),
    G('height-width', function () { var w = pick([5, 10, 20]), d = rint(2, 12) / 2; if (w * d % 1) w = 10; return nm('A histogram bar covers ' + cls(20, 20 + w) + '. Its frequency density is $' + d + '$. Find the frequency.', w * d, M(d + ' \\times ' + w + ' = ' + w * d) + '.'); }),
    G('known-bar-scale', function () { var w = pick([5, 10, 20]), sq = rint(2, 8), per = pick([0.2, 0.4, 0.5]), f = clean(sq * per * w); return nm('A bar for a class of width $' + w + '$ has frequency $' + f + '$. The bar is $' + sq + '$ big squares tall. The frequency density axis has no numbers. What is one big square worth?', per, 'Frequency density ' + M('= ' + f + ' \\div ' + w + ' = ' + clean(sq * per)) + '. One square ' + M('= ' + clean(sq * per) + ' \\div ' + sq + ' = ' + per) + '.'); }),
    G('known-bar-use', function () { var h = histo(), i = rint(0, 4), j = (i + rint(1, 4)) % 5; return nm('The numbers on the axis are missing. The class ' + hcls(h, i) + ' has frequency $' + h.f[i] + '$. Find the frequency for ' + hcls(h, j) + '.', h.f[j], 'The known bar has density ' + M(h.f[i] + ' \\div ' + h.w[i] + ' = ' + h.fd[i]) + '. The new bar has density ' + M(String(h.fd[j])) + ', so ' + M(h.fd[j] + ' \\times ' + h.w[j] + ' = ' + h.f[j]) + '.', hpic(h, { noY: true })); }),
    G('missing-bar-height', function () { var w = pick([5, 10, 20]), d = 0.4 * rint(2, 10), f = clean(w * d); return nm('A class of width $' + w + '$ has frequency $' + f + '$. You must draw its bar. What height (frequency density) do you use?', clean(d), M(f + ' \\div ' + w + ' = ' + clean(d)) + '.'); }),
    G('total', function () { var h = histo(); return nm('Use the histogram to find the total frequency.', h.total, 'Height times width for each bar, then add: ' + M(h.f.join(' + ') + ' = ' + h.total) + '.', hpic(h)); }),
    G('missing-by-total', function () { var h = histo(), i = rint(0, 4); return nm('There are $' + h.total + '$ values in total. The bar for ' + hcls(h, i) + ' is not drawn yet. Find its frequency.', h.f[i], 'Add the frequencies of the four drawn bars, then take this from ' + M(String(h.total)) + '.', hpic(h, { hide: i })); }),
    S('meaning', mc('In a histogram, what gives the frequency of a bar?', 'Height times width', ['Height only', 'Width only', 'Height divided by width'], 'Frequency is frequency density times class width.')),
    S('meaning', mc('What is a known bar?', 'A drawn bar whose frequency is in the table', ['The tallest bar', 'The widest bar', 'A bar that is not drawn'], 'You use it to work out the scale of the axis.')),
    G('class-width', function () { var a = rint(1, 9) * 5, w = pick([5, 10, 15, 25, 30]); return nm('What is the class width of ' + cls(a, a + w) + '?', w, M((a + w) + ' - ' + a + ' = ' + w) + '.'); })
  ] };

  /* ================= 6-1-T6 ================= */
  B['6-1-T6'] = { title: 'Draw a histogram with unequal class widths', items: [
    G('density', function () { var w = pick([5, 10, 20, 30, 50]), d = pick([0.2, 0.4, 0.6, 1.2, 1.5, 2, 2.4, 3]); if (w * d % 1) w = 20; var f = clean(w * d); return nm('A class ' + cls(10, 10 + w) + ' has frequency $' + f + '$. Find its frequency density.', d, M(f + ' \\div ' + w + ' = ' + d) + '.'); }),
    G('density', function () { var h = histo(), i = rint(0, 4); return nm(table([['Time $t$', 'Frequency']].concat(h.f.map(function (v, k) { return [hcls(h, k), v]; }))) + 'What height is the bar for ' + hcls(h, i) + '?', h.fd[i], M(h.f[i] + ' \\div ' + h.w[i] + ' = ' + h.fd[i]) + '.'); }),
    G('all-heights', function () { var h = histo(); function l(a) { return a.map(function (v) { return clean(v); }).join(', '); } return mc(table([['Time $t$', 'Frequency']].concat(h.f.map(function (v, k) { return [hcls(h, k), v]; }))) + 'Which list gives the bar heights in order?', l(h.fd), [l(h.f), l(h.f.map(function (v, k) { return Math.round(v * h.w[k] * 100) / 100; })), l(h.f.map(function (v, k) { return Math.round(h.w[k] / v * 100) / 100; })), l(h.fd.map(function (v) { return v * 2; }))], 'Divide each frequency by its class width.'); }),
    G('tallest', function () { var h = histo(), m = h.fd.indexOf(Math.max.apply(null, h.fd)); return mc(table([['Time $t$', 'Frequency']].concat(h.f.map(function (v, k) { return [hcls(h, k), v]; }))) + 'Which class has the tallest bar?', hcls(h, m), shuffle([0, 1, 2, 3, 4].filter(function (k) { return k !== m; })).map(function (k) { return hcls(h, k); }), 'Work out frequency divided by width for each class. The biggest is ' + M(String(h.fd[m])) + '.'); }),
    G('width', function () { var a = rint(1, 20) * 10, w = pick([20, 30, 50, 200]); return nm('What is the class width of ' + M(a + ' \\lt m \\leqslant ' + (a + w)) + '?', w, M((a + w) + ' - ' + a + ' = ' + w) + '.'); }),
    G('squares', function () { var w = pick([10, 20]), d = pick([0.4, 0.8, 1.2, 1.6, 2, 2.4]); return nm('One small square up is $0.2$ of frequency density. A class of width $' + w + '$ has frequency $' + clean(w * d) + '$. How many small squares tall is its bar?', clean(d / 0.2), 'Density ' + M('= ' + d) + ', and ' + M(d + ' \\div 0.2 = ' + clean(d / 0.2)) + '.'); }),
    S('label', mc('What is the label on the up-and-down axis of a histogram with unequal classes?', 'Frequency density', ['Frequency', 'Cumulative frequency', 'Class width'], 'The height of a bar is the frequency density.')),
    S('shape', mc('How should the bars of a histogram be drawn?', 'Full class width, with no gaps', ['All the same width, with gaps', 'Thin lines at each midpoint', 'Joined by a curve'], 'Each bar goes from the bottom end to the top end of its class.')),
    S('shape', mc('Class $P$ has frequency 40 and width 10. Class $Q$ has frequency 40 and width 20. Which is true?', 'The bar for $P$ is twice as tall as the bar for $Q$', ['The bars have the same height', 'The bar for $Q$ is twice as tall', 'The bar for $P$ is twice as wide'], 'The densities are $4$ and $2$.')),
    S('label', mc('Why do we not use frequency as the height when widths are unequal?', 'Wide classes would look bigger than they are', ['Frequency is always too small', 'Frequency cannot be plotted', 'The bars would have gaps'], 'The area of a bar must show the frequency.'))
  ] };

  /* ================= 6-1-T7 ================= */
  function partQ(h) {
    var idx = [2, 3, 4].concat([0, 1]).filter(function (i) { return h.w[i] >= 10; }), i = pick(idx), cut = h.x[i] + 5;
    return { i: i, cut: cut, part: clean(h.fd[i] * (h.x[i + 1] - cut)) };
  }
  B['6-1-T7'] = { title: 'Read a number off a histogram', items: [
    G('one-bar', function () { var h = histo(), i = rint(0, 4); return nm('Estimate how many values are in ' + hcls(h, i) + '.', h.f[i], M(h.fd[i] + ' \\times ' + h.w[i] + ' = ' + h.f[i]) + '.', hpic(h)); }),
    G('several-bars', function () { var h = histo(), i = rint(0, 2), j = i + rint(2, 3); if (j > 5) j = 5; var s = sum(h.f.slice(i, j)); return nm('How many values are between $' + h.x[i] + '$ and $' + h.x[j] + '$ minutes?', s, 'Add the bars: ' + M(h.f.slice(i, j).join(' + ') + ' = ' + clean(s)) + '.', hpic(h)); }),
    G('part-bar', function () { var h = histo(), p = partQ(h), lo = h.x[p.i], n = clean(h.fd[p.i] * 5); return nm('Estimate how many values are between $' + lo + '$ and $' + p.cut + '$ minutes.', n, 'Use only width $5$ of the bar: ' + M(h.fd[p.i] + ' \\times 5 = ' + n) + '.', hpic(h)); }),
    G('more-than', function () { var h = histo(), p = partQ(h), s = clean(p.part + sum(h.f.slice(p.i + 1))); return nm('Estimate how many values are more than $' + p.cut + '$ minutes.', s, 'Part of the bar: ' + M(h.fd[p.i] + ' \\times ' + (h.x[p.i + 1] - p.cut) + ' = ' + p.part) + '. Add all the bars after it. Total ' + M(String(s)) + '.', hpic(h)); }),
    G('less-than', function () { var h = histo(), p = partQ(h), s = clean(sum(h.f.slice(0, p.i)) + h.fd[p.i] * 5); return nm('Estimate how many values are less than $' + p.cut + '$ minutes.', s, 'Add all the bars before, plus width $5$ of the next bar. Total ' + M(String(s)) + '.', hpic(h)); }),
    G('total', function () { var h = histo(); return nm('How many values are shown altogether?', h.total, M(h.f.join(' + ') + ' = ' + h.total) + '.', hpic(h)); }),
    G('height-width', function () { var d = 0.2 * rint(3, 20), w = pick([10, 20, 30]); d = clean(d); var pw = w / 2; return nm('A bar covers ' + cls(40, 40 + w) + ' with frequency density $' + d + '$. Estimate how many values are between $40$ and $' + (40 + pw) + '$.', d * pw, M(d + ' \\times ' + pw + ' = ' + clean(d * pw)) + '.'); }),
    S('meaning', mc('A histogram bar is 3 tall and 20 wide. How many values are in it?', '60', ['3', '23', '20'], 'Height times width: $3 \\times 20 = 60$.')),
    S('estimate', mc('Why is the answer only an estimate when you cut a bar in half?', 'We do not know where the values are inside the bar', ['The bar is drawn wrongly', 'The axis has no label', 'Frequencies are never exact'], 'We assume the values are spread evenly.')),
    S('proportion', mc('A question asks for the proportion of values in a range. What do you do after finding the number in the range?', 'Divide by the total frequency', ['Multiply by the class width', 'Divide by the number of bars', 'Stop there'], 'Proportion is part divided by total.'))
  ] };

  /* ================= 6-1-T8 ================= */
  function propQ(kind) {
    var h = histo(), p = partQ(h), more = clean(p.part + sum(h.f.slice(p.i + 1)));
    var n = kind === 'more' ? more : kind === 'less' ? clean(h.total - more) : h.f[p.i];
    return { h: h, p: p, n: n };
  }
  function ratioOpts(n, t) { var a = Math.round(n * 5), b = Math.round(t * 5); return { right: M(fr(a, b)), wrong: [M(fr(b - a, b)), M(fr(a, b + 25)), M(fr(a, b - 25 > a ? b - 25 : b + 50)), M(fr(a + 5, b)), M(fr(a, b * 2))] }; }
  function propMc(kind) {
    var q = propQ(kind), o = ratioOpts(q.n, q.h.total);
    var words = kind === 'more' ? 'more than $' + q.p.cut + '$ minutes' : kind === 'less' ? '$' + q.p.cut + '$ minutes or less' : 'in ' + hcls(q.h, q.p.i);
    return mc('Estimate the proportion of values that are ' + words + '.', o.right, o.wrong, 'Part ' + M('= ' + q.n) + ' and total ' + M('= ' + q.h.total) + ', so the proportion is ' + M('\\frac{' + q.n + '}{' + q.h.total + '}') + '.', hpic(q.h));
  }
  function propPct(kind) {
    var q = propQ(kind), v = R.roundDp(q.n / q.h.total * 100, 1);
    var words = kind === 'more' ? 'more than $' + q.p.cut + '$ minutes' : '$' + q.p.cut + '$ minutes or less';
    var o = nm('Estimate the percentage of values that are ' + words + '. Give your answer to 1 decimal place.', v, M('\\frac{' + q.n + '}{' + q.h.total + '} \\times 100 = ' + v) + ' (1 d.p.).', hpic(q.h));
    o.tol = 0.05; return o;
  }
  B['6-1-T8'] = { title: 'Estimate a proportion from a histogram', items: [
    G('fraction-more', function () { return propMc('more'); }),
    G('fraction-less', function () { return propMc('less'); }),
    G('fraction-class', function () { return propMc('class'); }),
    G('percent', function () { return propPct('more'); }),
    G('percent', function () { return propPct('less'); }),
    G('relative-height', function () { var a = rint(2, 8), b = rint(2, 8), c = rint(2, 8), t = a + 2 * b + c, ans = R.roundDp(c / t * 100, 1); var o = nm('A histogram has no numbers on the axis. Three bars have widths $10$, $20$, $10$ and heights of $' + a + '$, $' + b + '$, $' + c + '$ squares. Estimate the percentage of values in the last bar, to 1 decimal place.', ans, 'Areas are ' + M(10 * a + ',\\ ' + 20 * b + ',\\ ' + 10 * c) + '. ' + M('\\frac{' + 10 * c + '}{' + 10 * t + '} \\times 100 = ' + ans) + '.'); o.tol = 0.05; return o; }),
    G('part-of-bar', function () { var d = rint(2, 9), w = pick([10, 20, 30]); return nm('A bar covers ' + cls(50, 50 + w) + ' with frequency density $' + d + '$. Estimate how many values are more than $' + (50 + w - 5) + '$ in this bar.', 5 * d, 'Only width $5$ is past the cut: ' + M('5 \\times ' + d + ' = ' + 5 * d) + '.'); }),
    S('method', mc('How do you find the proportion from a histogram?', 'Area of the wanted part divided by total area', ['Height of the wanted bar divided by total height', 'Width of the wanted bar divided by total width', 'Number of wanted bars divided by number of bars'], 'Area (height times width) shows frequency.')),
    S('method', mc('The axis of a histogram has no numbers. Can you still find a proportion?', 'Yes, count heights in squares and use the same unit for every bar', ['No, never', 'Yes, but only using the widths', 'Yes, by using the number of bars'], 'The unit cancels in the fraction.')),
    S('convert', mc('A proportion is $\\frac{3}{20}$. What is this as a percentage?', '$15$ percent', ['$3$ percent', '$20$ percent', '$30$ percent'], '$\\frac{3}{20} \\times 100 = 15$.'))
  ] };

  /* ================= 6-1-T9 ================= */
  function scatter(dir) {
    var m = dir === 1 ? 1 : -1, c = dir === 1 ? rint(0, 2) * 5 : 90 + rint(0, 2) * 5, pts = [], i, x;
    for (i = 1; i <= 9; i++) { x = 10 * i - 5; pts.push([x, dir === 0 ? pick([15, 25, 40, 55, 70, 85]) : c + m * x + pick([-5, 0, 5])]); }
    if (dir === 0) pts = [15, 80, 35, 65, 20, 70, 45, 85, 25].map(function (y, k) { return [10 * k + 5, y + pick([-5, 0, 5])]; });
    return pts;
  }
  function spic(pts, line) { return chart({ x0: 0, x1: 100, xs: 10, y1: 110, ys: 10, xl: 'x', yl: 'y', dots: pts, path: line }); }
  var CORR = ['Positive correlation', 'Negative correlation', 'No correlation', 'Every point is on one straight line'];
  function lineQ() {
    var up = pick([true, false]), c = up ? 10 * rint(0, 2) : 10 * rint(8, 10), m = up ? pick([0.5, 1]) : pick([-0.5, -1]);
    if (!up && c + 90 * m < 5) c = 100;
    var pts = [1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return [10 * i, c + m * 10 * i + (i % 2 ? 4 : -4)]; });
    return { c: c, m: m, pts: pts, svg: spic(pts, [[0, c], [90, c + 90 * m]]) };
  }
  var PAIRS = [['the age of a car', 'its price', -1], ['the hours a student studies', 'the test mark', 1], ['the temperature', 'the number of hot drinks sold', -1], ['the height of a child', 'the shoe size', 1], ['the shoe size of an adult', 'the number of pets', 0], ['the temperature', 'the number of ice creams sold', 1]];
  B['6-1-T9'] = { title: 'Scatter graphs and correlation', items: [
    G('describe', function () { var d = pick([1, -1, 0]); return mc('What type of correlation does the scatter graph show?', CORR[d === 1 ? 0 : d === -1 ? 1 : 2], CORR, d === 1 ? 'As $x$ goes up, $y$ goes up.' : d === -1 ? 'As $x$ goes up, $y$ goes down.' : 'The crosses show no pattern.', spic(scatter(d))); }),
    G('context', function () { var p = pick(PAIRS); return mc('What correlation do you expect between ' + p[0] + ' and ' + p[1] + '?', CORR[p[2] === 1 ? 0 : p[2] === -1 ? 1 : 2], CORR, p[2] === 0 ? 'One does not change the other.' : p[2] === 1 ? 'When one goes up, the other goes up.' : 'When one goes up, the other goes down.'); }),
    G('estimate-y', function () { var g = lineQ(), x = 10 * rint(2, 7); var o = nm('Use the line of best fit to estimate $y$ when $x = ' + x + '$.', g.c + g.m * x, 'Go up from ' + M(String(x)) + ' to the line, then across.', g.svg); o.tol = 2; return o; }),
    G('estimate-x', function () { var g = lineQ(), x = 10 * rint(2, 7), y = g.c + g.m * x; var o = nm('Use the line of best fit to estimate $x$ when $y = ' + y + '$.', x, 'Go across from ' + M(String(y)) + ' to the line, then down.', g.svg); o.tol = 3; return o; }),
    G('outlier', function () { var pts = scatter(1), i = rint(1, 3), bad = [pts[i][0], pts[i][1] + 40]; pts[i] = bad; var others = pts.filter(function (q, k) { return k !== i; }); return mc('One cross does not fit the pattern. Which point is it?', pt(bad[0], bad[1]), shuffle(others).map(function (q) { return pt(q[0], q[1]); }), 'It is far above the other crosses.', spic(pts)); }),
    S('best-fit', mc('How do you draw a line of best fit?', 'One straight line through the middle of the crosses', ['Join the crosses dot to dot', 'A line from $(0, 0)$ to the last cross, every time', 'A curve through every cross'], 'About the same number of crosses should be on each side.')),
    S('causation', mc('Ice cream sales and sunburn cases have positive correlation. Which is true?', 'Both tend to be high together, but one does not have to cause the other', ['Ice cream causes sunburn', 'Sunburn causes ice cream sales', 'There is no link at all in the numbers'], 'Correlation does not prove cause. Hot weather can raise both.')),
    S('reliability', mc('Data goes from $x = 10$ to $x = 60$. Which estimate from the line of best fit is least reliable?', 'At $x = 150$', ['At $x = 20$', 'At $x = 35$', 'At $x = 55$'], 'It is far outside the data.')),
    S('describe', mc('As the distance goes up, the price goes down. What correlation is this?', 'Negative correlation', ['Positive correlation', 'No correlation', 'Zero distance'], 'One goes up while the other goes down.')),
    S('best-fit', mc('When should you NOT draw a line of best fit?', 'When there is no correlation', ['When the correlation is positive', 'When the correlation is negative', 'When there are 10 crosses'], 'With no pattern, a line tells you nothing.'))
  ] };

  /* ---------- lists ---------- */
  function list(a) { return M(a.join(',\\ ')); }
  function listWithMean(n, lo, hi) { var a, i; do { a = []; for (i = 0; i < n - 1; i++) a.push(rint(lo, hi)); var m = rint(lo + 2, hi - 2), last = m * n - sum(a); } while (last < lo || last > hi); a.push(last); return { a: shuffle(a), m: m }; }
  function modeList() { var v = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 11, 12]).slice(0, 6), a = [v[0], v[0], v[0], v[1], v[1], v[2], v[3], v[4], v[5]]; return { a: shuffle(a), mode: v[0] }; }
  function sortedList(n) { var a = [], v = rint(2, 9), i; for (i = 0; i < n; i++) { a.push(v); v += rint(0, 4); } return a; }
  function medianOf(a) { var s = asc(a), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }
  function quarts(s) { var n = s.length, p = (n + 1) / 4; function at(k) { return (s[Math.floor(k) - 1] + s[Math.ceil(k) - 1]) / 2; } return { q1: at(p), q3: at(3 * p) }; }

  /* ================= 6-2-T1 ================= */
  B['6-2-T1'] = { title: 'Mean, median, mode and range from a list', items: [
    G('mean', function () { var t = listWithMean(pick([5, 6, 8]), 2, 20); return nm('Find the mean of ' + list(t.a) + '.', t.m, 'Total ' + M('= ' + sum(t.a)) + ', and ' + M(sum(t.a) + ' \\div ' + t.a.length + ' = ' + t.m) + '.'); }),
    G('median', function () { var a = [], i; var len = pick([7, 9]); for (i = 0; i < len; i++) a.push(rint(1, 30)); var m = medianOf(a); return nm('Find the median of ' + list(a) + '.', m, 'In order: ' + list(asc(a)) + '. The middle number is ' + M(String(m)) + '.'); }),
    G('median', function () { var a = [], i; var len = pick([6, 8]); for (i = 0; i < len; i++) a.push(rint(1, 30)); var s = asc(a), n = s.length, m = medianOf(a); return nm('Find the median of ' + list(a) + '.', m, 'In order: ' + list(s) + '. Halfway between ' + M(String(s[n / 2 - 1])) + ' and ' + M(String(s[n / 2])) + ' is ' + M(String(m)) + '.'); }),
    G('mode', function () { var t = modeList(); return nm('Find the mode of ' + list(t.a) + '.', t.mode, M(String(t.mode)) + ' appears three times, more than any other number.'); }),
    G('range', function () { var a = [], i; for (i = 0; i < 7; i++) a.push(rint(-9, 25)); var s = asc(a); return nm('Find the range of ' + list(a) + '.', s[6] - s[0], M(s[6] + ' - ' + br(s[0]) + ' = ' + (s[6] - s[0])) + '.'); }),
    G('iqr', function () { var s = sortedList(pick([7, 11])), q = quarts(s); return nm('Find the interquartile range of ' + list(shuffle(s)) + '.', q.q3 - q.q1, 'In order: ' + list(s) + '. ' + M(q.q3 + ' - ' + q.q1 + ' = ' + (q.q3 - q.q1)) + '.'); }),
    G('mean', function () { var t = listWithMean(5, -8, 12); return nm('The temperatures on 5 days are ' + list(t.a) + ' degrees. Find the mean temperature.', t.m, 'Total ' + M('= ' + sum(t.a)) + ', and ' + M(sum(t.a) + ' \\div 5 = ' + t.m) + '.'); }),
    S('method', mc('What must you do before you find the median?', 'Put the numbers in order', ['Add all the numbers', 'Take the smallest from the biggest', 'Find the most common number'], 'The middle only means something in an ordered list.')),
    S('meaning', mc('Which one is the difference between the biggest and the smallest number?', 'Range', ['Mean', 'Median', 'Mode'], 'Range is biggest take away smallest.')),
    S('meaning', mc('Which average is the number that appears most often?', 'Mode', ['Mean', 'Median', 'Range'], 'Mode means most common.'))
  ] };

  /* ================= 6-2-T2 ================= */
  function miss(n, lo, hi) { var a, x, m, i; do { a = []; for (i = 0; i < n - 1; i++) a.push(rint(lo, hi)); m = rint(lo + 1, hi); x = m * n - sum(a); } while (x < lo || x > hi); return { a: a, x: x, m: m, n: n }; }
  function missQ(n, lo, hi) { var t = miss(n, lo, hi); return nm('The mean of these numbers is $' + t.m + '$: ' + list(t.a.concat(['x'])) + '. Find $x$.', t.x, 'Total ' + M('= ' + t.m + ' \\times ' + n + ' = ' + t.m * n) + '. ' + M('x = ' + t.m * n + ' - ' + br(sum(t.a)) + ' = ' + t.x) + '.'); }
  B['6-2-T2'] = { title: 'Find the missing number from a given mean', items: [
    G('missing', function () { return missQ(pick([4, 5]), 2, 20); }),
    G('missing', function () { return missQ(pick([6, 7]), 1, 30); }),
    G('negative', function () { return missQ(5, -9, 12); }),
    G('total', function () { var m = rint(4, 40), n = rint(4, 25); return nm('The mean of $' + n + '$ numbers is $' + m + '$. What is their total?', m * n, M(m + ' \\times ' + n + ' = ' + m * n) + '.'); }),
    G('how-many', function () { var m = rint(4, 30), n = rint(4, 20); return nm('The mean of some numbers is $' + m + '$. Their total is $' + m * n + '$. How many numbers are there?', n, M(m * n + ' \\div ' + m + ' = ' + n) + '.'); }),
    G('two-missing', function () { var m = rint(6, 15), x = rint(3, 12), a = rint(2, 15), b = m * 4 - 2 * x - a; if (b < 0) { m += 6; b += 24; } return nm('The mean of ' + list([a, b, 'x', 'x']) + ' is $' + m + '$. Find $x$.', x, M('2x = ' + 4 * m + ' - ' + a + ' - ' + b + ' = ' + 2 * x) + ', so ' + M('x = ' + x) + '.'); }),
    G('new-value', function () { var n = rint(4, 9), m = rint(10, 30), nmn = m + rint(1, 4), x = nmn * (n + 1) - m * n; return nm('The mean of $' + n + '$ numbers is $' + m + '$. One more number is added. The mean is now $' + nmn + '$. Find the new number.', x, M(nmn + ' \\times ' + (n + 1) + ' - ' + m + ' \\times ' + n + ' = ' + x) + '.'); }),
    G('decimal-mean', function () { var t; do { t = [rint(3, 15), rint(3, 15), rint(3, 15)]; var m = rint(8, 24) / 2, x = m * 4 - sum(t); } while (x < 1); return nm('The mean of four numbers is $' + m + '$. Three of them are ' + list(t) + '. Find the fourth.', x, M(m + ' \\times 4 = ' + m * 4) + ', and ' + M(m * 4 + ' - ' + sum(t) + ' = ' + x) + '.'); }),
    S('method', mc('The mean of 6 numbers is 10. Which gives their total?', '$10 \\times 6$', ['$10 \\div 6$', '$10 + 6$', '$10 - 6$'], 'Total is mean times how many.')),
    S('method', mc('You found the missing number. How can you check it?', 'Put it in the list and work out the mean again', ['Check that it is the biggest number', 'Check that it is equal to the mean', 'Find the range'], 'The mean must come back to the value in the question.'))
  ] };

  /* ================= 6-2-T3 ================= */
  function ftab() {
    var f, t, n, i, m;
    do { f = [rint(1, 9), rint(1, 9), rint(1, 9), rint(1, 9), 0]; var base = sum(f); f[4] = rint(1, 10); n = sum(f); t = 0; for (i = 0; i < 5; i++) t += i * f[i]; m = t / n; } while (t === n || Math.abs(m * 100 - Math.round(m * 100)) > 1e-9);
    return { f: f, n: n, t: t, m: clean(m), tab: table([['Goals'].concat([0, 1, 2, 3, 4]), ['Matches'].concat(f)]) };
  }
  function fmode() { var f = shuffle([rint(2, 3), rint(4, 5), rint(6, 7), rint(8, 9), rint(11, 14)]), m = f.indexOf(Math.max.apply(null, f)) + 1; return { f: f, mode: m, tab: table([['Pets'].concat([1, 2, 3, 4, 5]), ['Families'].concat(f)]) }; }
  B['6-2-T3'] = { title: 'Mean, median and mode from a frequency table', items: [
    G('mean', function () { var t = ftab(); return nm(t.tab + 'Find the mean number of goals.', t.m, 'Total goals ' + M('= ' + t.t) + ', matches ' + M('= ' + t.n) + ', so ' + M(t.t + ' \\div ' + t.n + ' = ' + t.m) + '.'); }),
    G('total', function () { var t = ftab(); return nm(t.tab + 'How many goals were scored altogether?', t.t, 'Multiply goals by matches in each column, then add: ' + M(String(t.t)) + '.'); }),
    G('count', function () { var t = ftab(); return nm(t.tab + 'How many matches are there?', t.n, M(t.f.join(' + ') + ' = ' + t.n) + '.'); }),
    G('median', function () {
      var f, c, n, mid;
      do { f = [rint(1, 8), rint(1, 8), rint(1, 8), rint(1, 8), rint(1, 8)]; n = sum(f); } while (n % 2 === 0);
      c = cum(f); mid = (n + 1) / 2; var i = 0; while (c[i] < mid) i++;
      return nm(table([['Goals', 0, 1, 2, 3, 4], ['Matches'].concat(f)]) + 'Find the median number of goals.', i, 'There are ' + M(String(n)) + ' matches, so the median is number ' + M(String(mid)) + '. The running totals are ' + list(c) + '. It is in the column for ' + M(String(i)) + ' goals.');
    }),
    G('mode', function () { var t = fmode(); return nm(t.tab + 'Find the mode of the number of pets.', t.mode, 'The biggest frequency is under ' + M(String(t.mode)) + ' pets.'); }),
    G('range', function () { var a = rint(1, 6), v = [a, a + 1, a + 2, a + 3, a + 4], f = [rint(2, 20), rint(2, 20), rint(2, 20), rint(2, 20), rint(2, 20)]; return nm(table([['Shoe size'].concat(v), ['People'].concat(f)]) + 'Find the range of the shoe sizes.', 4, 'Biggest size take away smallest size: ' + M((a + 4) + ' - ' + a + ' = 4') + '. Do not use the frequencies.'); }),
    G('which-working', function () { var t = ftab(); return mc(t.tab + 'Which calculation gives the mean?', M(t.t + ' \\div ' + t.n), [M(t.t + ' \\div 5'), M('10 \\div ' + t.n), M(t.n + ' \\div 5'), M(t.n + ' \\div ' + t.t), M(t.t + ' \\times ' + t.n)], 'Total goals divided by total matches.'); }),
    S('method', mc('To find the mean from a frequency table, what do you divide by?', 'The total of the frequencies', ['The number of rows', 'The biggest value', 'The total of the value column'], 'Divide by how many items there are.')),
    S('method', mc('What is the extra column you need for the mean?', 'Value times frequency', ['Value add frequency', 'Frequency divided by value', 'Value divided by frequency'], 'This gives the total for each row.')),
    S('mode-meaning', mc('In a frequency table, which is the mode?', 'The value with the biggest frequency', ['The biggest frequency itself', 'The biggest value', 'The middle row'], 'Give the value, not the count.'))
  ] };

  /* ================= 6-2-T4 ================= */
  function grouped() {
    var w = pick([2, 4, 10, 20]), f, n, t, i;
    do { f = [rint(1, 12), rint(1, 12), rint(1, 12), rint(1, 12)]; n = sum(f); t = 0; for (i = 0; i < 4; i++) t += f[i] * (w * i + w / 2); } while (Math.abs(t / n * 10 - Math.round(t / n * 10)) > 1e-9);
    var tab = table([['Distance $d$ (km)', 'Frequency']].concat(f.map(function (v, k) { return [M(k * w + ' \\lt d \\leqslant ' + (k + 1) * w), v]; })));
    return { w: w, f: f, n: n, t: t, mean: clean(t / n), tab: tab };
  }
  B['6-2-T4'] = { title: 'Estimate the mean from a grouped frequency table', items: [
    G('midpoint', function () { var a = 5 * rint(0, 20), w = pick([5, 10, 15, 20]); return nm('Find the midpoint of the class ' + M(a + ' \\lt s \\leqslant ' + (a + w)) + '.', a + w / 2, M('(' + a + ' + ' + (a + w) + ') \\div 2 = ' + clean(a + w / 2)) + '.'); }),
    G('total', function () { var g = grouped(); return nm(g.tab + 'Work out an estimate for the total distance, in km.', g.t, 'Midpoint times frequency for each group, then add: ' + M(String(g.t)) + '.'); }),
    G('mean', function () { var g = grouped(); return nm(g.tab + 'Work out an estimate for the mean distance, in km.', g.mean, 'Estimated total ' + M('= ' + g.t) + ', so ' + M(g.t + ' \\div ' + g.n + ' = ' + g.mean) + '.'); }),
    G('mean', function () { var g = grouped(); return mc(g.tab + 'Which calculation gives an estimate of the total distance?', M(g.f.map(function (v, k) { return clean(k * g.w + g.w / 2) + ' \\times ' + v; }).join(' + ')), [M(g.f.map(function (v, k) { return k * g.w + ' \\times ' + v; }).join(' + ')), M(g.f.map(function (v, k) { return (k + 1) * g.w + ' \\times ' + v; }).join(' + ')), M(g.f.map(function (v) { return g.w + ' \\times ' + v; }).join(' + '))], 'Use the midpoint of each group.'); }),
    G('modal-class', function () { var w = 10, f = shuffle([rint(2, 4), rint(5, 7), rint(8, 10), rint(12, 16)]), m = f.indexOf(Math.max.apply(null, f)); function c(k) { return M(k * w + ' \\lt d \\leqslant ' + (k + 1) * w); } return mc(table([['Distance $d$', 'Frequency']].concat(f.map(function (v, k) { return [c(k), v]; }))) + 'Which is the modal class?', c(m), [0, 1, 2, 3].filter(function (k) { return k !== m; }).map(c), 'It is the group with the biggest frequency.'); }),
    G('median-class', function () { var f, n; do { f = [rint(2, 12), rint(2, 12), rint(2, 12), rint(2, 12)]; n = sum(f); } while (n % 2 === 0); var c = cum(f), mid = (n + 1) / 2, i = 0; while (c[i] < mid) i++; function g(k) { return M(k * 10 + ' \\lt d \\leqslant ' + (k + 1) * 10); } return mc(table([['Distance $d$', 'Frequency']].concat(f.map(function (v, k) { return [g(k), v]; }))) + 'Which class has the median?', g(i), [0, 1, 2, 3].filter(function (k) { return k !== i; }).map(g), 'The median is value number ' + M(String(mid)) + '. The running totals are ' + list(c) + '.'); }),
    S('why-estimate', mc('Why is the mean from a grouped table only an estimate?', 'We do not know the exact values inside each group', ['We round the frequencies', 'The table is always wrong', 'We cannot add the frequencies'], 'We use the midpoint in place of each value.')),
    S('method', mc('Which value do you use for each group?', 'The midpoint', ['The lower end', 'The upper end', 'The class width'], 'The midpoint is halfway between the two ends.')),
    S('method', mc('After adding midpoint times frequency, what do you divide by?', 'The total frequency', ['The number of groups', 'The total of the midpoints', 'The class width'], 'Divide by how many items there are.')),
    G('two-groups-total', function () { var a = rint(2, 9), b = rint(2, 9); return nm('A class ' + M('0 \\lt t \\leqslant 10') + ' has frequency $' + a + '$ and a class ' + M('10 \\lt t \\leqslant 30') + ' has frequency $' + b + '$. Estimate the total of all the values.', 5 * a + 20 * b, M('5 \\times ' + a + ' + 20 \\times ' + b + ' = ' + (5 * a + 20 * b)) + '.'); })
  ] };

  /* ================= 6-2-T5 ================= */
  function iqrList(n) { var s = sortedList(n), q = quarts(s); return { s: s, q: q, n: n }; }
  B['6-2-T5'] = { title: 'Interquartile range', items: [
    G('lower', function () { var t = iqrList(pick([7, 11, 15])); return nm('Find the lower quartile of ' + list(t.s) + '.', t.q.q1, 'Position ' + M('(' + t.n + ' + 1) \\div 4 = ' + (t.n + 1) / 4) + '. That number is ' + M(String(t.q.q1)) + '.'); }),
    G('upper', function () { var t = iqrList(pick([7, 11, 15])); return nm('Find the upper quartile of ' + list(t.s) + '.', t.q.q3, 'Position ' + M('3 \\times (' + t.n + ' + 1) \\div 4 = ' + 3 * (t.n + 1) / 4) + '. That number is ' + M(String(t.q.q3)) + '.'); }),
    G('iqr', function () { var t = iqrList(pick([7, 11])); return nm('Find the interquartile range of ' + list(t.s) + '.', t.q.q3 - t.q.q1, M(t.q.q3 + ' - ' + t.q.q1 + ' = ' + (t.q.q3 - t.q.q1)) + '.'); }),
    G('iqr', function () { var t = iqrList(15); return nm('Find the IQR of ' + list(t.s) + '.', t.q.q3 - t.q.q1, 'Use the 4th and 12th numbers: ' + M(t.q.q3 + ' - ' + t.q.q1 + ' = ' + (t.q.q3 - t.q.q1)) + '.'); }),
    G('halfway', function () { var t = iqrList(9); return nm('Find the interquartile range of ' + list(t.s) + '.', t.q.q3 - t.q.q1, 'Positions $2.5$ and $7.5$ are halfway between two numbers: ' + M(t.q.q3 + ' - ' + t.q.q1 + ' = ' + (t.q.q3 - t.q.q1)) + '.'); }),
    G('unordered', function () { var t = iqrList(7); return nm('Find the interquartile range of ' + list(shuffle(t.s)) + '.', t.q.q3 - t.q.q1, 'First put them in order: ' + list(t.s) + '. Then ' + M(t.q.q3 + ' - ' + t.q.q1 + ' = ' + (t.q.q3 - t.q.q1)) + '.'); }),
    G('position', function () { var n = pick([11, 15, 19, 23, 27, 31]), up = pick([true, false]); return nm('A list has $' + n + '$ numbers in order. What is the position of the ' + (up ? 'upper' : 'lower') + ' quartile?', (up ? 3 : 1) * (n + 1) / 4, M((up ? '3 \\times ' : '') + '(' + n + ' + 1) \\div 4 = ' + (up ? 3 : 1) * (n + 1) / 4) + '.'); }),
    S('meaning', mc('What does the interquartile range measure?', 'The spread of the middle half of the data', ['The middle value', 'The most common value', 'The spread of all the data'], 'It goes from the lower quartile to the upper quartile.')),
    S('meaning', mc('Set $A$ has IQR $4$. Set $B$ has IQR $9$. Which is true?', 'The middle half of set $B$ is more spread out', ['Set $A$ is more spread out', 'Set $B$ has a bigger median', 'Set $B$ has more numbers'], 'A bigger IQR means more spread.')),
    S('position-trap', mc('The lower quartile position is $3$. What is the lower quartile?', 'The 3rd number in the ordered list', ['The number $3$', 'The 3rd number in the unordered list', 'The 3 smallest numbers added'], 'The position tells you where to count to.'))
  ] };

  /* ================= 6-2-T6 ================= */
  function join() { var n, m, k, x, t, nm2; do { n = rint(4, 20); m = rint(20, 60); k = rint(1, 6); nm2 = m + nz(-4, 4); t = nm2 * (n + k) - m * n; x = t / k; } while (x !== Math.round(x) || x < 10 || x > 90); return { n: n, m: m, k: k, x: x, nw: nm2 }; }
  function leave() { var n, m, k, x, nw; do { n = rint(8, 20); m = rint(20, 60); k = rint(1, 4); nw = m + nz(-4, 4); x = (m * n - nw * (n - k)) / k; } while (x !== Math.round(x) || x < 10 || x > 90); return { n: n, m: m, k: k, x: x, nw: nw }; }
  B['6-2-T6'] = { title: 'Mean changes when someone joins or leaves', items: [
    G('join-mean', function () { var t = join(); return nm('The mean mass of $' + t.n + '$ students is $' + t.m + '$ kg. $' + t.k + '$ more students join. Their mean mass is $' + t.x + '$ kg. Find the mean mass of all the students, in kg.', t.nw, M('(' + t.n * t.m + ' + ' + t.k * t.x + ') \\div ' + (t.n + t.k) + ' = ' + t.nw) + '.'); }),
    G('leave-mean', function () { var t = leave(); return nm('The mean mass of $' + t.n + '$ boxes is $' + t.m + '$ kg. $' + t.k + '$ boxes are taken away. Their mean mass is $' + t.x + '$ kg. Find the mean mass of the boxes left, in kg.', t.nw, M('(' + t.n * t.m + ' - ' + t.k * t.x + ') \\div ' + (t.n - t.k) + ' = ' + t.nw) + '.'); }),
    G('joiner-value', function () { var n = rint(4, 15), m = rint(10, 40), nw = m + nz(-2, 2), x = nw * (n + 1) - m * n; return nm('The mean age in a club of $' + n + '$ people is $' + m + '$ years. One person joins and the mean is now $' + nw + '$ years. How old is the new person?', x, M(nw + ' \\times ' + (n + 1) + ' - ' + m + ' \\times ' + n + ' = ' + x) + '.'); }),
    G('leaver-value', function () { var n = rint(5, 15), m = rint(20, 40), nw = m + nz(-2, 2), x = m * n - nw * (n - 1); return nm('The mean of $' + n + '$ numbers is $' + m + '$. One number is removed and the mean is now $' + nw + '$. Which number was removed?', x, M(m + ' \\times ' + n + ' - ' + nw + ' \\times ' + (n - 1) + ' = ' + x) + '.'); }),
    G('two-groups', function () { var a, b, p, q, r; do { a = rint(4, 20); b = rint(4, 20); p = rint(10, 50); q = rint(10, 50); r = (a * p + b * q) / (a + b); } while (p === q || Math.abs(r * 10 - Math.round(r * 10)) > 1e-9 || a === b); return nm('Class A has $' + a + '$ students with a mean mark of $' + p + '$. Class B has $' + b + '$ students with a mean mark of $' + q + '$. Find the mean mark of all the students.', r, M('(' + a * p + ' + ' + b * q + ') \\div ' + (a + b) + ' = ' + clean(r)) + '.'); }),
    G('group-total', function () { var n = rint(10, 30), m = rint(20, 60), k = rint(2, 6), x = rint(20, 60); return nm('$' + n + '$ people have a mean mass of $' + m + '$ kg. $' + k + '$ people with a mean mass of $' + x + '$ kg leave. What is the total mass of the people left, in kg?', n * m - k * x, M(n + ' \\times ' + m + ' - ' + k + ' \\times ' + x + ' = ' + (n * m - k * x)) + '.'); }),
    G('direction', function () { var m = rint(30, 60), up = pick([true, false]); return mc('A group has a mean mass of $' + m + '$ kg. Some people with a mean mass of $' + (up ? m - 5 : m + 5) + '$ kg leave. What happens to the mean?', up ? 'It goes up' : 'It goes down', [up ? 'It goes down' : 'It goes up', 'It stays the same', 'It becomes zero'], (up ? 'Lighter' : 'Heavier') + ' people left, so the mean ' + (up ? 'goes up.' : 'goes down.')); }),
    S('method', mc('Which values can you add or take away?', 'Totals', ['Means', 'A mean and a total', 'A mean and a number of people'], 'Turn each mean into a total first.')),
    S('method', mc('The mean of 10 people is 30. Two people leave. What do you divide the new total by?', '$8$', ['$10$', '$12$', '$2$'], 'There are $10 - 2 = 8$ people left.')),
    S('direction', mc('A new person joins with a value equal to the mean of the group. What happens to the mean?', 'It stays the same', ['It goes up', 'It goes down', 'It doubles'], 'Adding a value equal to the mean does not change the fair share.'))
  ] };
})();
