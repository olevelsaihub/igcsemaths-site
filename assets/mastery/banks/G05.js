/* Group G05 mastery bank: proportion, simultaneous equations, quadratic equations, inequalities. Original questions, not copied from past papers. */
(function () {
  'use strict';
  var B = window.MASTERY_BANKS = window.MASTERY_BANKS || {};
  var R = window.Mastery;   // R.roundDp(x, dp), R.roundSf(x, n): correct half-up rounding
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function rint(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
  function nz(lo, hi) { var v = 0; while (v === 0) v = rint(lo, hi); return v; }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rint(0, i); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function sn(v) { return String(Math.round(v * 1e6) / 1e6); }
  function br(v) { return v < 0 ? '(' + sn(v) + ')' : sn(v); }
  function sg(v) { return v < 0 ? '- ' + sn(-v) : '+ ' + sn(v); }
  // poly([[2,'x^{2}'],[-1,'x'],[5,'']]) -> "2x^{2} - x + 5"
  function poly(terms) {
    var s = '';
    terms.forEach(function (t) {
      var c = t[0], v = t[1];
      if (c === 0) return;
      var mag = (Math.abs(c) === 1 && v !== '') ? v : sn(Math.abs(c)) + v;
      s += s === '' ? (c < 0 ? '-' : '') + mag : (c < 0 ? ' - ' : ' + ') + mag;
    });
    return s || '0';
  }
  function quad(a, b, c) { return poly([[a, 'x^{2}'], [b, 'x'], [c, '']]); }
  function lin(m, c) { return poly([[m, 'x'], [c, '']]); }
  function two(a, b) { return poly([[a, 'x'], [b, 'y']]); }
  function fac(r) { return r === 0 ? 'x' : '(x ' + sg(-r) + ')'; }   // factor with root r
  function pt(x, y) { return '(' + sn(x) + ', ' + sn(y) + ')'; }
  function twoPts(x1, y1, x2, y2) { return '$' + pt(x1, y1) + '$ and $' + pt(x2, y2) + '$'; }
  function num(q, answer, why, extra) {
    var o = { kind: 'num', q: q, answer: answer, tol: 1e-9, display: '$' + sn(answer) + '$', why: why };
    for (var k in extra || {}) o[k] = extra[k];
    return o;
  }
  // right option first; keeps the first three different wrong options
  function mc(q, right, wrongs, why, extra) {
    var opts = [right];
    wrongs.forEach(function (w) { if (opts.length < 4 && opts.indexOf(w) < 0) opts.push(w); });
    var o = { kind: 'mcq', q: q, options: opts, answer: 0, why: why };
    for (var k in extra || {}) o[k] = extra[k];
    return o;
  }
  function G(skill, gen) { return { skill: skill, gen: gen }; }

  // ---------- figures ----------
  function grid(o) {
    var W = 300, H = 300, P = 30, xs = o.xs || 1, ys = o.ys || 1;
    function X(x) { return +(P + (x - o.x0) / (o.x1 - o.x0) * (W - 2 * P)).toFixed(1); }
    function Y(y) { return +(H - P - (y - o.y0) / (o.y1 - o.y0) * (H - 2 * P)).toFixed(1); }
    function line(a, b, c, d, col, w) { return '<line x1="' + a + '" y1="' + b + '" x2="' + c + '" y2="' + d + '" stroke="' + col + '" stroke-width="' + w + '"/>'; }
    function text(x, y, t, anchor, col) { return '<text x="' + x + '" y="' + y + '" font-size="10" text-anchor="' + anchor + '" fill="' + (col || '#222') + '">' + t + '</text>'; }
    var clip = 'g05c' + rint(0, 1e9);
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="300" height="300" role="img" aria-label="graph on a grid" style="max-width:100%;height:auto"><rect width="300" height="300" fill="#fff"/>';
    if (o.poly) s += '<polygon points="' + o.poly.map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' ') + '" fill="#E4464F" fill-opacity="0.25"/>';
    var x, y, ax = Math.min(Math.max(0, o.x0), o.x1), ay = Math.min(Math.max(0, o.y0), o.y1);
    for (x = o.x0; x <= o.x1 + 1e-9; x += xs) { s += line(X(x), Y(o.y0), X(x), Y(o.y1), '#ddd', 1); if (Math.abs(x) > 1e-9) s += text(X(x), Y(ay) + 11, sn(x), 'middle'); }
    for (y = o.y0; y <= o.y1 + 1e-9; y += ys) { s += line(X(o.x0), Y(y), X(o.x1), Y(y), '#ddd', 1); if (Math.abs(y) > 1e-9) s += text(X(ax) - 4, Y(y) + 3, sn(y), 'end'); }
    s += line(X(o.x0), Y(ay), X(o.x1), Y(ay), '#222', 1.5) + line(X(ax), Y(o.y0), X(ax), Y(o.y1), '#222', 1.5);
    s += text(X(o.x1) + 8, Y(ay) + 3, o.xn || 'x', 'start') + text(X(ax), Y(o.y1) - 8, o.yn || 'y', 'middle') + text(X(ax) - 4, Y(ay) + 11, '0', 'end');
    s += '<clipPath id="' + clip + '"><rect x="' + P + '" y="' + P + '" width="' + (W - 2 * P) + '" height="' + (H - 2 * P) + '"/></clipPath><g clip-path="url(#' + clip + ')">';
    (o.curves || []).forEach(function (c) {
      var a = c.from != null ? c.from : o.x0, b = o.x1, pts = [], i;
      for (i = 0; i <= 120; i++) { var u = a + (b - a) * i / 120; pts.push(X(u) + ',' + Y(c.f(u))); }
      s += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + (c.color || '#3B465A') + '" stroke-width="2"/>';
    });
    (o.vlines || []).forEach(function (v) { s += line(X(v), Y(o.y0), X(v), Y(o.y1), '#3B465A', 2); });
    s += '</g>';
    (o.dots || []).forEach(function (d) { s += '<circle cx="' + X(d[0]) + '" cy="' + Y(d[1]) + '" r="3.5" fill="#E4464F"/>'; });
    (o.labels || []).forEach(function (l) { s += text(X(l[0]), Y(l[1]), l[2], 'middle', '#E4464F'); });
    return s + '</svg>';
  }
  // number line from -8 to 8; with b == null an arrow goes right (dir 1) or left (dir -1)
  function numberLine(a, aFill, b, bFill, dir) {
    function X(v) { return 20 + (v + 8) * 20; }
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 60" width="360" height="60" role="img" aria-label="number line" style="max-width:100%;height:auto"><rect width="360" height="60" fill="#fff"/><line x1="10" y1="35" x2="350" y2="35" stroke="#222"/>';
    for (var v = -8; v <= 8; v++) s += '<line x1="' + X(v) + '" y1="31" x2="' + X(v) + '" y2="39" stroke="#222"/><text x="' + X(v) + '" y="52" font-size="10" text-anchor="middle" fill="#222">' + v + '</text>';
    var end = b != null ? X(b) - 5 : (dir > 0 ? 350 : 10);
    s += '<line x1="' + (X(a) + (dir < 0 ? -5 : 5)) + '" y1="18" x2="' + end + '" y2="18" stroke="#E4464F" stroke-width="3"/>';
    if (b == null) s += '<polygon points="' + (dir > 0 ? '356,18 346,12 346,24' : '4,18 14,12 14,24') + '" fill="#E4464F"/>';
    function dot(u, f) { return '<circle cx="' + X(u) + '" cy="18" r="5" fill="' + (f ? '#E4464F' : '#fff') + '" stroke="#E4464F" stroke-width="2"/>'; }
    s += dot(a, aFill);
    if (b != null) s += dot(b, bFill);
    return s + '</svg>';
  }

  // ================= 2.5 Proportion =================
  B['2-5-T3'] = { title: 'Inverse proportion - y proportional to one over x', items: [
    G('write-formula', function () {
      var x = rint(2, 9), y = rint(3, 12), k = x * y;
      return mc('$y$ is inversely proportional to $x$. When $x = ' + x + '$, $y = ' + y + '$. Which is the formula?',
        '$y = \\frac{' + k + '}{x}$', ['$y = ' + k + 'x$', '$y = \\frac{1}{x}$', '$y = \\frac{x}{' + k + '}$', '$y = \\frac{' + y + '}{x}$'],
        '$y = \\frac{k}{x}$, so $k = ' + y + ' \\times ' + x + ' = ' + k + '$.');
    }),
    G('find-y', function () {
      var x2 = pick([2, 4, 5, 8, 10]), y2 = rint(2, 15), k = x2 * y2, x1 = rint(2, 12);
      while (x1 === x2 || (k * 100) % x1 !== 0) x1 = rint(2, 20);
      return num('$y$ is inversely proportional to $x$. When $x = ' + x1 + '$, $y = ' + sn(k / x1) + '$. Find $y$ when $x = ' + x2 + '$.', y2,
        '$k = ' + sn(k / x1) + ' \\times ' + x1 + ' = ' + k + '$, then $y = ' + k + ' \\div ' + x2 + ' = ' + y2 + '$.');
    }),
    G('find-x', function () {
      var a = rint(2, 8), b = rint(3, 10), c = pick([2, 4, 5]), k = a * b * c;
      return num('$P$ is inversely proportional to $q$. When $q = ' + a * c + '$, $P = ' + b + '$. Find $q$ when $P = ' + a * c + '$.', b,
        '$k = ' + b + ' \\times ' + a * c + ' = ' + k + '$. Then $q = ' + k + ' \\div ' + a * c + ' = ' + b + '$.');
    }),
    G('root', function () {
      var r = rint(2, 6), y = rint(3, 12), k = r * y, s = r + rint(1, 4);
      while ((k * 1000) % s !== 0) s++;
      return num('$y$ is inversely proportional to $\\sqrt{x}$. When $x = ' + r * r + '$, $y = ' + y + '$. Find $y$ when $x = ' + s * s + '$.', k / s,
        '$y = \\frac{k}{\\sqrt{x}}$ gives $k = ' + y + ' \\times ' + r + ' = ' + k + '$. Then $y = ' + k + ' \\div ' + s + ' = ' + sn(k / s) + '$.');
    }),
    G('root', function () {
      var r = rint(2, 9), y = rint(2, 9), k = r * y;
      return mc('$y$ is inversely proportional to $\\sqrt{x}$. When $x = ' + r * r + '$, $y = ' + y + '$. Which is the formula?',
        '$y = \\frac{' + k + '}{\\sqrt{x}}$', ['$y = \\frac{1}{\\sqrt{x}}$', '$y = \\frac{' + r * r * y + '}{\\sqrt{x}}$', '$y = ' + k + '\\sqrt{x}$', '$y = \\frac{' + k + '}{x}$'],
        '$\\sqrt{' + r * r + '} = ' + r + '$, so $k = ' + y + ' \\times ' + r + ' = ' + k + '$.');
    }),
    G('behaviour', function () {
      var n = pick([2, 3, 4, 5, 10]), y = n * rint(2, 9);
      return num('$y$ is inversely proportional to $x$. At first $y = ' + y + '$. Then $x$ is multiplied by $' + n + '$. What is the new value of $y$?', y / n,
        'Inverse proportion: when $x$ is multiplied by $' + n + '$, $y$ is divided by $' + n + '$. $' + y + ' \\div ' + n + ' = ' + y / n + '$.');
    }),
    { skill: 'write-formula', kind: 'mcq', q: '$y$ is inversely proportional to $x$. $k$ is a constant. Which equation is correct?', options: ['$y = \\frac{k}{x}$', '$y = kx$', '$y = \\frac{x}{k}$', '$y = x + k$'], answer: 0, why: 'Inverse means $x$ goes under the line, and $k$ goes on top.' },
    { skill: 'behaviour', kind: 'mcq', q: '$y$ is inversely proportional to $x$, and both are positive. What happens to $y$ when $x$ gets bigger?', options: ['$y$ gets smaller', '$y$ gets bigger', '$y$ stays the same', '$y$ becomes negative'], answer: 0, why: '$y = \\frac{k}{x}$. Dividing by a bigger number gives a smaller answer.' },
    G('letters', function () {
      var m = pick([2, 3]), n = pick([3, 4, 5]);
      return mc('$y$ is inversely proportional to $x$. When $x = c^{' + m + '}$, $y = c^{' + n + '}$. Which is the formula?',
        '$y = \\frac{c^{' + (m + n) + '}}{x}$', ['$y = \\frac{c^{' + (m * n) + '}}{x}$', '$y = \\frac{1}{x}$', '$y = c^{' + (m + n) + '}x$', '$y = \\frac{c^{' + n + '}}{x}$'],
        '$k = yx = c^{' + n + '} \\times c^{' + m + '} = c^{' + (m + n) + '}$.');
    }),
    G('find-k', function () {
      var r = rint(2, 10), y = rint(2, 12);
      return num('$y = \\frac{k}{\\sqrt{x}}$. When $x = ' + r * r + '$, $y = ' + y + '$. Find $k$.', r * y, '$k = y \\times \\sqrt{x} = ' + y + ' \\times ' + r + ' = ' + r * y + '$.');
    })
  ] };

  B['2-5-T4'] = { title: 'Inverse proportion with a square or cube', items: [
    G('write-formula', function () {
      var x = rint(2, 6), y = rint(2, 12), k = y * x * x;
      return mc('$R$ is inversely proportional to the square of $c$. When $c = ' + x + '$, $R = ' + y + '$. Which is the formula?',
        '$R = \\frac{' + k + '}{c^{2}}$', ['$R = \\frac{' + y * x + '}{c^{2}}$', '$R = \\frac{1}{c^{2}}$', '$R = ' + k + 'c^{2}$', '$R = \\frac{' + k + '}{c}$'],
        'Square first: $k = ' + y + ' \\times ' + x + '^{2} = ' + k + '$.');
    }),
    G('find-k', function () {
      var x = rint(2, 5), y = rint(2, 12), p = pick([2, 3]), w = p === 2 ? 'square' : 'cube';
      return num('$y$ is inversely proportional to the ' + w + ' of $x$. When $x = ' + x + '$, $y = ' + y + '$. So $y = \\frac{k}{x^{' + p + '}}$. Find $k$.', y * Math.pow(x, p),
        '$k = ' + y + ' \\times ' + x + '^{' + p + '} = ' + y * Math.pow(x, p) + '$.');
    }),
    G('find-y', function () {
      var a = rint(1, 4), y2 = rint(2, 10), f = pick([2, 3]), x2 = a * f, k = y2 * x2 * x2, y1 = k / (a * a);
      return num('$y$ is inversely proportional to the square of $x$. When $x = ' + a + '$, $y = ' + y1 + '$. Find $y$ when $x = ' + x2 + '$.', y2,
        '$k = ' + y1 + ' \\times ' + a * a + ' = ' + k + '$, then $y = ' + k + ' \\div ' + x2 * x2 + ' = ' + y2 + '$.');
    }),
    G('find-y', function () {
      var x1 = pick([1, 2]), x2 = pick([4, 5]), y2 = pick([1, 2, 3, 4]), k = y2 * Math.pow(x2, 3), y1 = k / Math.pow(x1, 3);
      return num('$y$ is inversely proportional to the cube of $x$. When $x = ' + x1 + '$, $y = ' + sn(y1) + '$. Find $y$ when $x = ' + x2 + '$.', y2,
        '$k = ' + sn(y1) + ' \\times ' + Math.pow(x1, 3) + ' = ' + k + '$, then $y = ' + k + ' \\div ' + Math.pow(x2, 3) + ' = ' + y2 + '$.');
    }),
    G('undo-power', function () {
      var x = pick([0.5, 2, 4, 5, 10]), k = pick([100, 200, 400, 500]), y = k / (x * x);
      return num('$R = \\frac{' + k + '}{c^{2}}$ and $c$ is positive. Find $c$ when $R = ' + sn(y) + '$.', x,
        '$c^{2} = ' + k + ' \\div ' + sn(y) + ' = ' + sn(x * x) + '$, so $c = ' + sn(x) + '$.');
    }),
    G('undo-power', function () {
      var x = pick([2, 3, 4, 5]), m = rint(2, 8), k = m * Math.pow(x, 3);
      return num('$y = \\frac{' + k + '}{x^{3}}$. Find $x$ when $y = ' + m + '$.', x, '$x^{3} = ' + k + ' \\div ' + m + ' = ' + x * x * x + '$. The cube root is $' + x + '$.');
    }),
    G('change', function () {
      var f = pick([2, 3, 4, 5]), y = f * f * rint(2, 8);
      return num('$y$ is inversely proportional to the square of $x$. At first $y = ' + y + '$. Then $x$ is multiplied by $' + f + '$. Find the new $y$.', y / (f * f),
        'The bottom is squared, so $y$ is divided by $' + f + '^{2} = ' + f * f + '$.');
    }),
    { skill: 'write-formula', kind: 'mcq', q: '$F$ is inversely proportional to the cube of $d$. Which equation is correct?', options: ['$F = \\frac{k}{d^{3}}$', '$F = kd^{3}$', '$F = \\frac{k}{\\sqrt[3]{d}}$', '$F = \\frac{k}{3d}$'], answer: 0, why: 'Cube means $d^{3}$, and inverse puts it under the line.' },
    G('mistake', function () {
      var x = rint(3, 7), y = rint(2, 9);
      return mc('$y$ is inversely proportional to $x^{2}$, and $y = ' + y + '$ when $x = ' + x + '$. Which line finds $k$ correctly?',
        '$k = ' + y + ' \\times ' + x * x + '$', ['$k = ' + y + ' \\times ' + x + '$', '$k = ' + y + ' \\div ' + x * x + '$', '$k = ' + y + ' \\times ' + 2 * x + '$'],
        '$' + y + ' = \\frac{k}{' + x * x + '}$, so multiply both sides by $' + x * x + '$.');
    }),
    G('letters', function () {
      var a = pick([2, 3, 4]), b = pick([3, 5, 7]);
      return mc('$y$ is inversely proportional to $x^{2}$. When $x = ' + a + 'p$, $y = ' + b + '$. Which is the formula?',
        '$y = \\frac{' + b * a * a + 'p^{2}}{x^{2}}$', ['$y = \\frac{' + b * a + 'p}{x^{2}}$', '$y = \\frac{' + b * a + 'p^{2}}{x^{2}}$', '$y = \\frac{' + b * a * a + 'p}{x^{2}}$', '$y = \\frac{p^{2}}{x^{2}}$'],
        '$k = ' + b + ' \\times (' + a + 'p)^{2} = ' + b * a * a + 'p^{2}$.');
    })
  ] };

  function powerGraph(k, n) {   // R = k t^n with the marked point on a grid crossing
    var t = n === 2 ? pick([2, 3]) : 2;
    return { t: t, R: k * Math.pow(t, n), svg: grid({ x0: 0, x1: n === 2 ? 4 : 3, y0: 0, y1: (n === 2 ? 16 : 28) * k, ys: (n === 2 ? 1 : 4) * k, xn: 't', yn: 'R',
      curves: [{ f: function (u) { return k * Math.pow(u, n); } }], dots: [[t, k * Math.pow(t, n)]] }) };
  }
  B['2-5-T5'] = { title: 'Proportion from a graph', items: [
    G('read-point', function () {
      var k = rint(2, 5), g = powerGraph(k, 2);
      return num('The graph shows that $R$ is proportional to $t^{2}$. Use the marked point to find the value of $k$ in $R = kt^{2}$.', k,
        'The point is $(' + g.t + ', ' + g.R + ')$. So $' + g.R + ' = k \\times ' + g.t * g.t + '$ and $k = ' + k + '$.', { svg: g.svg });
    }),
    G('formula', function () {
      var k = rint(2, 5), g = powerGraph(k, 2);
      return mc('$R$ is proportional to $t^{2}$. Which formula fits the graph?', '$R = ' + k + 't^{2}$',
        ['$R = ' + k * g.t + 't$', '$R = ' + k * g.t + 't^{2}$', '$R = \\frac{' + g.R * g.t * g.t + '}{t^{2}}$', '$R = ' + g.R + 't^{2}$'],
        'At the point $(' + g.t + ', ' + g.R + ')$, $k = ' + g.R + ' \\div ' + g.t * g.t + ' = ' + k + '$.', { svg: g.svg });
    }),
    G('use-formula', function () {
      var k = rint(2, 5), g = powerGraph(k, 2), t = rint(5, 10);
      return num('$R$ is proportional to $t^{2}$. Use the graph to find a formula. Then find $R$ when $t = ' + t + '$.', k * t * t,
        'From $(' + g.t + ', ' + g.R + ')$, $k = ' + k + '$. So $R = ' + k + ' \\times ' + t + '^{2} = ' + k * t * t + '$.', { svg: g.svg });
    }),
    G('read-point', function () {
      var k = rint(2, 4), g = powerGraph(k, 3);
      return num('The graph shows that $R$ is proportional to $t^{3}$. Use the marked point to find $k$ in $R = kt^{3}$.', k,
        'The point is $(2, ' + g.R + ')$. So $' + g.R + ' = k \\times 8$ and $k = ' + k + '$.', { svg: g.svg });
    }),
    G('inverse-graph', function () {
      var k = pick([12, 24]), x = pick(k === 12 ? [2, 3, 4, 6] : [3, 4, 6]);
      return num('The graph shows that $y$ is inversely proportional to $x$. So $y = \\frac{k}{x}$. Use the marked point to find $k$.', k,
        'The point is $(' + x + ', ' + k / x + ')$, so $k = ' + x + ' \\times ' + k / x + ' = ' + k + '$.',
        { svg: grid({ x0: 0, x1: 12, y0: 0, y1: 12, curves: [{ f: function (u) { return k / Math.max(u, 0.1); }, from: k / 13 }], dots: [[x, k / x]] }) });
    }),
    G('root-graph', function () {
      var k = rint(2, 4), x = pick([4, 9]), r = Math.sqrt(x);
      return mc('The graph shows that $y$ is proportional to $\\sqrt{x}$. Which formula fits?', '$y = ' + k + '\\sqrt{x}$',
        ['$y = ' + k * r + '\\sqrt{x}$', '$y = ' + k + 'x$', '$y = ' + k + 'x^{2}$', '$y = \\frac{' + k + '}{\\sqrt{x}}$'],
        'The point is $(' + x + ', ' + k * r + ')$, so $k = ' + k * r + ' \\div ' + r + ' = ' + k + '$.',
        { svg: grid({ x0: 0, x1: 10, y0: 0, y1: 14, curves: [{ f: function (u) { return k * Math.sqrt(Math.max(u, 0)); } }], dots: [[x, k * r]] }) });
    }),
    G('use-formula', function () {
      var k = rint(2, 5), g = powerGraph(k, 2), t = rint(5, 9);
      return num('$R$ is proportional to $t^{2}$. Use the graph. Find the positive value of $t$ when $R = ' + k * t * t + '$.', t,
        '$k = ' + k + '$, so $t^{2} = ' + k * t * t + ' \\div ' + k + ' = ' + t * t + '$ and $t = ' + t + '$.', { svg: g.svg });
    }),
    { skill: 'shape', kind: 'mcq', q: '$y = kx^{2}$ and $k$ is positive. What does the graph look like for $x \\geqslant 0$?', options: ['A curve from the origin that gets steeper', 'A straight line from the origin', 'A curve that goes down as $x$ grows', 'A flat horizontal line'], answer: 0, why: 'Squaring makes $y$ grow faster and faster, and $x = 0$ gives $y = 0$.' },
    { skill: 'shape', kind: 'mcq', q: '$y$ is inversely proportional to $x$. What does the graph look like for positive $x$?', options: ['A curve that falls and never touches the axes', 'A straight line going down', 'A curve starting at the origin and rising', 'A straight line through the origin'], answer: 0, why: '$y = \\frac{k}{x}$ gets smaller as $x$ grows, but it is never $0$.' },
    G('formula', function () {
      var t = rint(3, 5), k = rint(2, 6), v = k * t * t;
      return mc('A curve shows that $R$ is proportional to $t^{2}$. It passes through $(' + t + ', ' + v + ')$. Which line finds $k$ correctly?',
        '$' + v + ' = k \\times ' + t * t + '$', ['$' + v + ' = k \\times ' + t + '$', '$' + t + ' = k \\times ' + v * v + '$', '$' + t * t + ' = k \\times ' + v + '$'],
        'Across is $t$ and up is $R$. Square $t$ first.');
    })
  ] };

  function tbl(xs, ys) {
    function row(h, a) { return '<tr><td style="border:1px solid #888;padding:3px 10px">' + h + '</td>' + a.map(function (v) { return '<td style="border:1px solid #888;padding:3px 10px">' + v + '</td>'; }).join('') + '</tr>'; }
    return '<table style="border-collapse:collapse;margin:6px 0">' + row('$x$', xs) + row('$y$', ys) + '</table>';
  }
  B['2-5-T6'] = { title: 'Proportion from a table', items: [
    G('direct-square', function () {
      var k = rint(2, 6), a = rint(2, 4), b = a + rint(1, 4);
      return num('$y$ is directly proportional to the square of $x$. Find the value of $w$.' + tbl([a, b], [k * a * a, '$w$']), k * b * b,
        '$k = ' + k * a * a + ' \\div ' + a * a + ' = ' + k + '$, so $w = ' + k + ' \\times ' + b * b + ' = ' + k * b * b + '$.');
    }),
    G('direct-square', function () {
      var k = rint(2, 6), a = rint(2, 4), b = a + rint(1, 5);
      return num('$y$ is directly proportional to the square of $x$, and $x$ is positive. Find $w$.' + tbl([a, '$w$'], [k * a * a, k * b * b]), b,
        '$k = ' + k + '$, so $w^{2} = ' + k * b * b + ' \\div ' + k + ' = ' + b * b + '$ and $w = ' + b + '$.');
    }),
    G('inverse-square', function () {
      var v = rint(1, 6), f = pick([2, 3]), a = rint(1, 3), b = a * f, k = v * b * b, ya = k / (a * a);
      return num('$y$ is inversely proportional to the square of $x$. Find the value of $w$.' + tbl([a, b], [ya, '$w$']), v,
        '$k = ' + ya + ' \\times ' + a * a + ' = ' + k + '$, so $w = ' + k + ' \\div ' + b * b + ' = ' + v + '$.');
    }),
    G('inverse-square', function () {
      var a = rint(1, 3), b = a * pick([2, 3]), v = rint(1, 6), k = v * b * b;
      return num('$y$ is inversely proportional to the square of $x$, and $x$ is positive. Find $w$.' + tbl([a, '$w$'], [k / (a * a), v]), b,
        '$k = ' + k + '$, so $w^{2} = ' + k + ' \\div ' + v + ' = ' + b * b + '$ and $w = ' + b + '$.');
    }),
    G('inverse', function () {
      var a = rint(2, 6), f = rint(2, 4), v = rint(2, 9), k = v * a * f;
      return num('$y$ is inversely proportional to $x$. Find the value of $w$.' + tbl([a, a * f], [v * f, '$w$']), v,
        '$k = ' + a + ' \\times ' + v * f + ' = ' + k + '$, so $w = ' + k + ' \\div ' + a * f + ' = ' + v + '$.');
    }),
    G('formula', function () {
      var a = rint(2, 4), k = a * a * rint(2, 6), b = a * 2;
      return mc('$y$ is inversely proportional to the square of $x$. Which formula fits the table?' + tbl([a, b], [k / (a * a), sn(k / (b * b))]),
        '$y = \\frac{' + k + '}{x^{2}}$', ['$y = \\frac{' + k / a + '}{x}$', '$y = \\frac{' + k / a + '}{x^{2}}$', '$y = ' + k / (a * a) + 'x^{2}$', '$y = ' + k + 'x^{2}$'],
        '$k = y \\times x^{2} = ' + k / (a * a) + ' \\times ' + a * a + ' = ' + k + '$.');
    }),
    G('formula', function () {
      var a = rint(2, 4), k = rint(2, 7), b = a + rint(1, 3);
      return mc('$y$ is directly proportional to the cube of $x$. Which formula fits the table?' + tbl([a, b], [k * a * a * a, k * b * b * b]),
        '$y = ' + k + 'x^{3}$', ['$y = ' + k * a * a + 'x$', '$y = ' + k * a + 'x^{2}$', '$y = \\frac{' + k * a * a * a * a * a * a + '}{x^{3}}$', '$y = ' + k * a + 'x^{3}$'],
        '$k = ' + k * a * a * a + ' \\div ' + a * a * a + ' = ' + k + '$.');
    }),
    G('which-column', function () {
      var k = rint(2, 6), a = rint(2, 5);
      return mc('$y$ is proportional to $x^{2}$. Which column of the table can you use to find $k$?' + tbl([a + 1, a, a + 2], ['?', k * a * a, '?']),
        'The column with $x = ' + a + '$', ['The column with $x = ' + (a + 1) + '$', 'The column with $x = ' + (a + 2) + '$', 'Any column'],
        'You need a column that has both numbers.');
    }),
    G('sign', function () {
      var k = rint(2, 6), b = rint(3, 9);
      return num('$y = ' + k + 'x^{2}$ and $x$ is negative. Find $x$ when $y = ' + k * b * b + '$.', -b, '$x^{2} = ' + b * b + '$. The question says $x$ is negative, so $x = -' + b + '$.');
    }),
    G('inverse', function () {
      var a = rint(2, 6), f = rint(2, 4), v = rint(2, 9);
      return num('$y$ is inversely proportional to $x$. Find the value of $w$.' + tbl([a, '$w$'], [v * f, v]), a * f,
        '$k = ' + a * v * f + '$, so $w = ' + a * v * f + ' \\div ' + v + ' = ' + a * f + '$.');
    })
  ] };

  B['2-5-T7'] = { title: 'Two proportion statements linked together', items: [
    G('chain', function () {
      var k = rint(2, 5), j = rint(2, 5), r = rint(4, 8);
      return num('$y$ is directly proportional to $u$, and $u$ is directly proportional to $x$. When $x = 2$, $u = ' + 2 * j + '$. When $u = 3$, $y = ' + 3 * k + '$. Find $y$ when $x = ' + r + '$.', k * j * r,
        '$u = ' + j + 'x$ and $y = ' + k + 'u$, so $y = ' + k * j + 'x = ' + k * j * r + '$.');
    }),
    G('chain', function () {
      var k = rint(2, 5), j = rint(2, 4);
      return mc('$y = ' + k + 'u^{2}$ and $u = ' + j + 'x$. Which formula links $y$ and $x$?', '$y = ' + k * j * j + 'x^{2}$',
        ['$y = ' + k * j + 'x^{2}$', '$y = ' + k * j + 'x$', '$y = ' + k * k * j * j + 'x^{2}$', '$y = ' + (k + j) + 'x^{2}$'],
        '$y = ' + k + '(' + j + 'x)^{2} = ' + k + ' \\times ' + j * j + 'x^{2}$.');
    }),
    G('inverse-chain', function () {
      var k = pick([24, 36, 48, 60]), j = pick([2, 3, 4]), x = pick([1, 2, 3]);
      while (k % (j * x) !== 0) x = pick([1, 2, 3, 4]);
      return num('$y = \\frac{' + k + '}{u}$ and $u = ' + j + 'x$. Find $y$ when $x = ' + x + '$.', k / (j * x),
        '$u = ' + j * x + '$, so $y = ' + k + ' \\div ' + j * x + ' = ' + k / (j * x) + '$.');
    }),
    G('powers', function () {
      var m = pick([[1, 1, 8, 4], [1, 1, 27, 9], [8, 4, 27, 9], [27, 9, 64, 16], [8, 4, 64, 16], [8, 4, 125, 25]]);   // [T1, r1, T2, r2] with r^3 = c T^2
      var c = Math.pow(m[1], 3) / (m[0] * m[0]);
      return num('$A$ is proportional to $T^{2}$. $A$ is also proportional to $r^{3}$. When $T = ' + m[0] + '$, $r = ' + m[1] + '$. Find the value of $r$ when $T = ' + m[2] + '$.', m[3],
        '$r^{3} = cT^{2}$ with $c = ' + Math.pow(m[1], 3) + ' \\div ' + m[0] * m[0] + ' = ' + sn(c) + '$. So $r^{3} = ' + Math.pow(m[3], 3) + '$ and $r = ' + m[3] + '$.');
    }),
    G('powers', function () {
      var k = pick([1, 2, 3]), T = rint(2, 5);
      return num('$P$ is proportional to $r^{3}$. $P$ is also proportional to $T^{3}$. When $T = 1$, $r = ' + k + '$. Find $r$ when $T = ' + T + '$.', k * T,
        '$r^{3} = cT^{3}$ with $c = ' + k * k * k + '$, so $r^{3} = ' + k * k * k + ' \\times ' + T * T * T + '$ and $r = ' + k * T + '$.');
    }),
    { skill: 'setup', kind: 'mcq', q: '$A$ is proportional to $T^{2}$ and $A$ is proportional to $r^{3}$. Which pair of equations is correct?', options: ['$A = KT^{2}$ and $A = kr^{3}$', '$A = KT^{2}$ and $A = Kr^{3}$', '$A = T^{2}$ and $A = r^{3}$', '$A = \\frac{K}{T^{2}}$ and $A = \\frac{k}{r^{3}}$'], answer: 0, why: 'Each statement needs its own constant.' },
    { skill: 'setup', kind: 'mcq', q: '$A = KT^{2}$ and $A = kr^{3}$. Which equation links $r$ and $T$, where $c$ is a constant?', options: ['$r^{3} = cT^{2}$', '$r^{3} = T^{2}$', '$r^{2} = cT^{3}$', '$r = cT$'], answer: 0, why: 'Set them equal: $kr^{3} = KT^{2}$, so $r^{3} = \\frac{K}{k}T^{2}$.' },
    G('inverse-chain', function () {
      var k = rint(2, 6), j = rint(2, 6);
      return mc('$y = \\frac{' + k * j + '}{u}$ and $u = ' + j + 'x^{2}$. Which formula links $y$ and $x$?', '$y = \\frac{' + k + '}{x^{2}}$',
        ['$y = \\frac{' + k * j * j + '}{x^{2}}$', '$y = ' + k + 'x^{2}$', '$y = \\frac{' + k + '}{x}$', '$y = \\frac{' + j + '}{x^{2}}$'],
        '$y = \\frac{' + k * j + '}{' + j + 'x^{2}} = \\frac{' + k + '}{x^{2}}$.');
    }),
    G('find-first', function () {
      var k = rint(2, 5), j = rint(2, 4), x = rint(2, 6);
      return num('$y = ' + k + 'u$ and $u = ' + j + 'x^{2}$. $x$ is positive. Find $x$ when $y = ' + k * j * x * x + '$.', x,
        '$y = ' + k * j + 'x^{2}$, so $x^{2} = ' + x * x + '$ and $x = ' + x + '$.');
    }),
    G('find-first', function () {
      var k = rint(2, 6), j = rint(2, 5), x = rint(3, 9);
      return num('$y = ' + k + 'u$ and $u = ' + j + 'x$. Find $x$ when $y = ' + k * j * x + '$.', x, '$y = ' + k * j + 'x$, so $x = ' + k * j * x + ' \\div ' + k * j + ' = ' + x + '$.');
    })
  ] };

  B['2-5-T8'] = { title: 'Proportion with letters instead of numbers', items: [
    G('direct', function () {
      var n = pick([2, 3, 4, 5]), j = pick([2, 3]);
      return mc('$P$ is directly proportional to $x$. When $x = ' + n + '$, $P = ' + j * n + 'a$. Which is the formula?', '$P = ' + j + 'ax$',
        ['$P = ' + j * n + 'ax$', '$P = ' + j * n * n + 'ax$', '$P = \\frac{' + j * n * n + 'a}{x}$', '$P = ' + j + 'x$'],
        '$k = \\frac{' + j * n + 'a}{' + n + '} = ' + j + 'a$.');
    }),
    G('direct', function () {
      var p = pick([2, 3, 4, 5]);
      return mc('$y$ is directly proportional to $x^{2}$. When $x = a$, $y = ' + p + 'a^{3}$. Which is the formula?', '$y = ' + p + 'ax^{2}$',
        ['$y = ' + p + 'a^{3}x^{2}$', '$y = ' + p + 'a^{2}x^{2}$', '$y = ' + p + 'ax$', '$y = ' + p + 'a^{5}x^{2}$'],
        '$k = \\frac{' + p + 'a^{3}}{a^{2}} = ' + p + 'a$.');
    }),
    G('inverse-square', function () {
      var n = pick([2, 3, 4, 5]);
      return mc('$P$ is inversely proportional to $y^{2}$. When $y = ' + n + '$, $P = a$. Which is the formula?', '$P = \\frac{' + n * n + 'a}{y^{2}}$',
        ['$P = \\frac{' + n + 'a}{y^{2}}$', '$P = \\frac{a}{' + n * n + 'y^{2}}$', '$P = \\frac{a}{y^{2}}$', '$P = ' + n * n + 'ay^{2}$'],
        '$k = a \\times ' + n + '^{2} = ' + n * n + 'a$.');
    }),
    G('evaluate', function () {
      var n = pick([2, 3]), f = pick([2, 3, 4]), c = rint(2, 6), top = c * f * f;
      return num('$P$ is inversely proportional to $y^{2}$. When $y = ' + n + '$, $P = ' + top + 'a$. When $y = ' + n * f + '$, $P = ma$. Find $m$.', c,
        '$y$ is multiplied by $' + f + '$, so $P$ is divided by $' + f * f + '$: $' + top + ' \\div ' + f * f + ' = ' + c + '$.');
    }),
    G('evaluate', function () {
      var n = pick([2, 3, 4]), f = pick([2, 3, 5]), c = rint(2, 6);
      return num('$y$ is directly proportional to $x^{2}$. When $x = ' + n + 'a$, $y = ' + c + 'b$. When $x = ' + n * f + 'a$, $y = mb$. Find $m$.', c * f * f,
        '$x$ is multiplied by $' + f + '$, so $y$ is multiplied by $' + f * f + '$: $' + c + ' \\times ' + f * f + ' = ' + c * f * f + '$.');
    }),
    G('root', function () {
      var r = pick([2, 3, 4, 5]), p = pick([2, 3, 4]);
      return mc('$y$ is proportional to $\\sqrt{x}$. When $x = ' + r * r + '$, $y = ' + p * r + 'c$. Which is the formula?', '$y = ' + p + 'c\\sqrt{x}$',
        ['$y = ' + p * r + 'c\\sqrt{x}$', '$y = ' + p + '\\sqrt{x}$', '$y = \\frac{' + p * r * r + 'c}{\\sqrt{x}}$', '$y = ' + p + 'cx$'],
        '$\\sqrt{' + r * r + '} = ' + r + '$, so $k = \\frac{' + p * r + 'c}{' + r + '} = ' + p + 'c$.');
    }),
    G('root', function () {
      var p = pick([3, 4, 5, 6]);
      return mc('$y = ' + p + 'c\\sqrt{x}$. What is $y^{2}$?', '$' + p * p + 'c^{2}x$', ['$' + p + 'c^{2}x$', '$' + p * p + 'cx$', '$' + p * p + 'c^{2}x^{2}$', '$' + 2 * p + 'c^{2}x$'],
        'Square every part: $' + p + '^{2} \\times c^{2} \\times x$.');
    }),
    { skill: 'constant', kind: 'mcq', q: '$y$ is proportional to $x$. When $x = a$, $y = 4a^{2}$. You want a letter for the constant. Which letter is a good choice?', options: ['$k$', '$a$', '$x$', '$y$'], answer: 0, why: '$a$, $x$ and $y$ are already used, so choose a new letter such as $k$.' },
    G('second-rule', function () {
      var j = pick([2, 3, 4, 5]);
      return mc('$y = ' + j + 'ax$. Also $w$ is inversely proportional to $y$. When $x = 1$, $w = a$. Which is the formula for $w$ in terms of $x$ and $a$?', '$w = \\frac{a}{x}$',
        ['$w = \\frac{' + j + 'a^{2}}{x}$', '$w = \\frac{a}{' + j + 'x}$', '$w = ax$', '$w = \\frac{' + j + 'a}{x}$'],
        'When $x = 1$, $y = ' + j + 'a$, so the new constant is $' + j + 'a^{2}$. Then $w = \\frac{' + j + 'a^{2}}{' + j + 'ax} = \\frac{a}{x}$.');
    }),
    G('second-rule', function () {
      var m = pick([2, 3, 4, 5]);
      return mc('$P$ is proportional to $x$, and $P = ' + m + 'a$ when $x = a$. Also $Q$ is proportional to $P$, and $Q = 1$ when $x = a$. Which is $Q$ in terms of $x$?', '$Q = \\frac{x}{a}$',
        ['$Q = ' + m + 'x$', '$Q = \\frac{x}{' + m + 'a}$', '$Q = ax$', '$Q = \\frac{' + m + 'x}{a}$'],
        '$P = ' + m + 'x$. Then $Q = jP$ with $1 = j \\times ' + m + 'a$, so $Q = \\frac{x}{a}$.');
    })
  ] };

  // ================= 2.6 Simultaneous equations =================
  function eqs(e1, e2) { return '$$' + e1 + '$$ $$' + e2 + '$$'; }
  function E(a, b, x, y) { return two(a, b) + ' = ' + sn(a * x + b * y); }
  function askXY(sys, x, y, why) {
    var want = pick(['x', 'y']);
    return num('Solve the simultaneous equations. ' + sys + ' Give the value of $' + want + '$.', want === 'x' ? x : y, why);
  }
  function pairMC(q, x, y, why, extra) {
    return mc(q, '$x = ' + sn(x) + '$, $y = ' + sn(y) + '$',
      ['$x = ' + sn(y) + '$, $y = ' + sn(x) + '$', '$x = ' + sn(x) + '$, $y = ' + sn(-y) + '$', '$x = ' + sn(-x) + '$, $y = ' + sn(y) + '$', '$x = ' + sn(x + 1) + '$, $y = ' + sn(y - 1) + '$'], why, extra);
  }
  function solveQ(sys) { return 'Solve the simultaneous equations. ' + sys; }
  function t1() {
    var x = nz(-6, 8), y = nz(-6, 8), a = rint(2, 7), d = rint(1, 9), b = pick([1, 2, 3, 5]), s = pick([1, -1]);
    while (d === a) d = rint(1, 9);
    var how = s === 1 ? 'Subtract: $' + poly([[a - d, 'x']]) + ' = ' + (a - d) * x + '$' : 'Add: $' + poly([[a + d, 'x']]) + ' = ' + (a + d) * x + '$';
    return { x: x, y: y, a: a, b: b, d: d, s: s, sys: eqs(E(a, b, x, y), E(d, s * b, x, y)), why: how + ', so $x = ' + x + '$. Then $y = ' + y + '$.' };
  }
  B['2-6-T1'] = { title: 'Both linear - add or subtract straight away', items: [
    G('solve', function () { var t = t1(); return askXY(t.sys, t.x, t.y, t.why); }),
    G('solve', function () { var t = t1(); return askXY(t.sys, t.x, t.y, t.why); }),
    G('solve', function () { var t = t1(); return pairMC(solveQ(t.sys), t.x, t.y, t.why); }),
    G('add-or-subtract', function () {
      var t = t1();
      return mc('You want to remove $y$. ' + t.sys + ' What should you do?', t.s === 1 ? 'Subtract, because the $y$ terms have the same sign' : 'Add, because the $y$ terms have different signs',
        [t.s === 1 ? 'Add, because the $y$ terms have the same sign' : 'Subtract, because the $y$ terms have different signs', 'Multiply the two equations together', 'Divide the first equation by the second'],
        'Same signs: subtract. Different signs: add.');
    }),
    G('combine', function () {
      var t = t1(), c1 = t.a * t.x + t.b * t.y, c2 = t.d * t.x + t.s * t.b * t.y, right = c1 - t.s * c2;
      return num((t.s === 1 ? 'Subtract the second equation from the first. ' : 'Add the two equations. ') + t.sys + ' The result is $' + poly([[t.a - t.s * t.d, 'x']]) + ' = n$. Find $n$.', right,
        'Do the number column too: $' + c1 + (t.s === 1 ? ' - ' : ' + ') + br(c2) + ' = ' + right + '$.');
    }),
    G('match-x', function () {
      var x = nz(-6, 8), y = nz(-6, 8), a = rint(2, 5), b = rint(1, 6), d = rint(1, 9);
      while (d === b) d = rint(1, 9);
      return askXY(eqs(E(a, b, x, y), E(a, d, x, y)), x, y, 'The $x$ terms match with the same sign, so subtract: $' + poly([[b - d, 'y']]) + ' = ' + (b - d) * y + '$, so $y = ' + y + '$ and $x = ' + x + '$.');
    }),
    G('match-x', function () {
      var x = nz(-5, 7), y = nz(-5, 7), a = rint(2, 5), b = rint(1, 6), d = rint(1, 6);
      while (d === b) d = rint(1, 9);
      return askXY(eqs(E(a, b, x, y), E(-a, d, x, y)), x, y, 'Add to remove $x$: $' + poly([[b + d, 'y']]) + ' = ' + (b + d) * y + '$, so $y = ' + y + '$ and $x = ' + x + '$.');
    }),
    G('second-letter', function () {
      var x = nz(-6, 8), y = nz(-6, 8), a = rint(2, 6), b = rint(2, 5);
      return num('You know that $x = ' + x + '$. Use $' + E(a, b, x, y) + '$ to find $y$.', y,
        '$' + a * x + ' + ' + b + 'y = ' + (a * x + b * y) + '$, so $' + b + 'y = ' + b * y + '$ and $y = ' + y + '$.');
    }),
    G('check', function () {
      var x = rint(2, 7), y = rint(1, 6);
      while (x === y) y = rint(1, 6);
      return mc('Which pair of values fits BOTH equations? ' + eqs('x + y = ' + (x + y), 'x - y = ' + (x - y)), '$x = ' + x + '$, $y = ' + y + '$',
        ['$x = ' + y + '$, $y = ' + x + '$', '$x = ' + (x + 1) + '$, $y = ' + (y - 1) + '$', '$x = ' + (x + 1) + '$, $y = ' + (y + 1) + '$', '$x = ' + (x - 1) + '$, $y = ' + (y + 1) + '$'],
        'Put the values into both equations. Only this pair works in both.');
    }),
    G('solve', function () {
      var x = rint(1, 9) + 0.5, y = rint(1, 9), a = 2 * rint(1, 3), b = rint(1, 4);
      return askXY(eqs(E(a, b, x, y), E(a + 2, b, x, y)), x, y, 'Subtract the first from the second: $2x = ' + sn(2 * x) + '$, so $x = ' + sn(x) + '$. Then $y = ' + y + '$.');
    })
  ] };

  function t2() {
    var x = nz(-5, 8), y = nz(-5, 8), a = rint(2, 5), m = rint(2, 4), b = nz(-5, 5), e = nz(-7, 7);
    while (Math.abs(e) === Math.abs(b) || e === m * b) e = nz(-9, 9);
    return { x: x, y: y, a: a, m: m, b: b, e: e, c: a * x + b * y, f: m * a * x + e * y, sys: eqs(E(a, b, x, y), E(m * a, e, x, y)),
      why: 'Multiply the first equation by $' + m + '$: $' + two(m * a, m * b) + ' = ' + m * (a * x + b * y) + '$. Subtract to remove $x$, giving $y = ' + y + '$, then $x = ' + x + '$.' };
  }
  B['2-6-T2'] = { title: 'Both linear - multiply one equation first', items: [
    G('solve', function () { var t = t2(); return askXY(t.sys, t.x, t.y, t.why); }),
    G('solve', function () { var t = t2(); return askXY(t.sys, t.x, t.y, t.why); }),
    G('solve', function () { var t = t2(); return pairMC(solveQ(t.sys), t.x, t.y, t.why); }),
    G('multiplier', function () {
      var t = t2();
      return num(t.sys + ' What positive number do you multiply the FIRST equation by, so that the $x$ terms match?', t.m, '$' + t.a + 'x \\times ' + t.m + ' = ' + t.m * t.a + 'x$.');
    }),
    G('multiply-all', function () {
      var t = t2(), c = t.c, m = t.m;
      return mc('Multiply every term of $' + two(t.a, t.b) + ' = ' + c + '$ by $' + m + '$. Which is correct?', '$' + two(m * t.a, m * t.b) + ' = ' + m * c + '$',
        ['$' + two(m * t.a, m * t.b) + ' = ' + c + '$', '$' + two(m * t.a, t.b) + ' = ' + m * c + '$', '$' + two(m * t.a, t.b) + ' = ' + c + '$', '$' + two(m * t.a, m * t.b) + ' = ' + (m * c + m) + '$', '$' + two(t.a, m * t.b) + ' = ' + (m * c + 1) + '$'],
        'Both letters AND the number on the right are multiplied by $' + m + '$.');
    }),
    G('subtract', function () {
      var t = t2(), k = t.m * t.b - t.e, n = t.m * t.c - t.f;
      return num('You have $' + two(t.m * t.a, t.m * t.b) + ' = ' + t.m * t.c + '$ and $' + two(t.m * t.a, t.e) + ' = ' + t.f + '$. Subtract the second from the first. You get $' + poly([[k, 'y']]) + ' = n$. Find $n$.', n,
        '$' + t.m * t.c + ' - ' + br(t.f) + ' = ' + n + '$.');
    }),
    G('second-letter', function () {
      var t = t2();
      return num('In these equations, $y = ' + t.y + '$. Find $x$. ' + t.sys, t.x, 'Use the first equation: $' + two(t.a, t.b) + ' = ' + t.c + '$ with $y = ' + t.y + '$ gives $' + t.a + 'x = ' + t.a * t.x + '$, so $x = ' + t.x + '$.');
    }),
    G('solve-decimal', function () {
      var x = rint(1, 9) / 10, y = rint(1, 9) / 10, a = rint(2, 4), b = rint(2, 5), e = b * 2 + pick([1, 3]);
      return askXY(eqs(E(a, b, x, y), E(2 * a, e, x, y)), x, y, 'Double the first equation, then subtract: this gives $y = ' + sn(y) + '$, so $x = ' + sn(x) + '$.');
    }),
    G('match-y', function () {
      var x = nz(-5, 8), y = nz(-5, 8), a = rint(2, 7), b = pick([1, 2, 3]), m = rint(2, 3), d = rint(1, 9);
      while (d === a || d === m * a) d = rint(1, 9);
      return askXY(eqs(E(a, b, x, y), E(d, -m * b, x, y)), x, y, 'Multiply the first equation by $' + m + '$, then add to remove $y$: $' + (m * a + d) + 'x = ' + (m * a + d) * x + '$, so $x = ' + x + '$ and $y = ' + y + '$.');
    }),
    { skill: 'multiplier', kind: 'mcq', q: 'Which pair needs only ONE equation to be multiplied before adding or subtracting?', options: ['$3x + 2y = 7$ and $6x + 5y = 16$', '$3x + 2y = 7$ and $4x + 5y = 14$', '$3x + 4y = 10$ and $5x + 3y = 13$', '$2x + 5y = 9$ and $7x + 3y = 13$'], answer: 0, why: '$3$ divides into $6$, so multiply only the first equation by $2$.' }
  ] };

  function t3() {
    var P = [[2, 3], [3, 4], [3, 5], [4, 5], [2, 5], [4, 6], [5, 6], [3, 7]];
    var x = nz(-5, 8), y = nz(-5, 8), p, q, a, b, c, d;
    do { p = shuf(pick(P)); q = shuf(pick(P)); a = p[0]; c = p[1]; b = q[0]; d = pick([1, -1]) * q[1]; } while (a * d - b * c === 0);
    return { x: x, y: y, a: a, b: b, c: c, d: d, sys: eqs(E(a, b, x, y), E(c, d, x, y)),
      why: 'Multiply the first by $' + c + '$ and the second by $' + a + '$ so that both have $' + a * c + 'x$. Subtract to get $y = ' + y + '$, then $x = ' + x + '$.' };
  }
  function lcm(p, q) { var a = p, b = q; while (b) { var r = a % b; a = b; b = r; } return p * q / a; }
  B['2-6-T3'] = { title: 'Both linear - multiply both equations', items: [
    G('solve', function () { var t = t3(); return askXY(t.sys, t.x, t.y, t.why); }),
    G('solve', function () { var t = t3(); return askXY(t.sys, t.x, t.y, t.why); }),
    G('solve', function () { var t = t3(); return pairMC(solveQ(t.sys), t.x, t.y, t.why); }),
    G('solve', function () { var t = t3(); return askXY(t.sys, t.x, t.y, t.why); }),
    G('multipliers', function () {
      var t = t3();
      return mc('You want to remove $x$. ' + t.sys + ' Which multipliers make the $x$ terms match?', 'First by $' + t.c + '$, second by $' + t.a + '$',
        ['First by $' + t.a + '$, second by $' + t.c + '$', 'Both by $' + t.a + '$', 'Both by $' + t.c + '$', 'First by $' + (t.c + 1) + '$, second by $' + t.a + '$'],
        'Use the other equation’s number: both become $' + t.a * t.c + 'x$.');
    }),
    G('matched-term', function () {
      var t = t3(), v = pick(['x', 'y']), p = Math.abs(v === 'x' ? t.a : t.b), q = Math.abs(v === 'x' ? t.c : t.d);
      return num(t.sys + ' You want the $' + v + '$ terms to match. What is the smallest number that can be in front of $' + v + '$ in both (ignore the sign)?', lcm(p, q),
        'It is the lowest common multiple of $' + p + '$ and $' + q + '$, which is $' + lcm(p, q) + '$.');
    }),
    G('multiply-all', function () {
      var a = rint(2, 6), b = rint(2, 6), m = pick([3, 4, 5]), c = rint(11, 40) / 10;
      return num('Multiply every term of $' + two(a, b) + ' = ' + sn(c) + '$ by $' + m + '$. What number is now on the right side?', R.roundDp(c * m, 1),
        '$' + sn(c) + ' \\times ' + m + ' = ' + sn(R.roundDp(c * m, 1)) + '$.');
    }),
    G('negative-step', function () {
      var p = rint(20, 60), q = p + rint(2, 20), k = rint(2, 9);
      return num('After multiplying you have $12x + ' + (k + 3) + 'y = ' + p + '$ and $12x + 3y = ' + q + '$. Subtract the second from the first. You get $' + k + 'y = n$. Find $n$.', p - q,
        '$' + p + ' - ' + q + ' = ' + (p - q) + '$. Keep the minus sign.');
    }),
    G('solve-decimal', function () {
      var x = rint(2, 9) / 2, y = rint(2, 9) / 2;
      return askXY(eqs(E(4, 3, x, y), E(6, 5, x, y)), x, y, 'Multiply by $3$ and by $2$ to get $12x$ in both. Subtract: $y = ' + sn(y) + '$, then $x = ' + sn(x) + '$.');
    }),
    { skill: 'multipliers', kind: 'mcq', q: 'To get the same number of $y$ in $4x + 3y = 9$ and $6x + 5y = 17$, what do you do?', options: ['Multiply the first by $5$ and the second by $3$', 'Multiply the first by $3$ and the second by $5$', 'Multiply both by $5$', 'Add $2y$ to the first equation'], answer: 0, why: '$3y \\times 5 = 15y$ and $5y \\times 3 = 15y$.' }
  ] };

  function shop() {
    var s = pick([['pens', 'books', 'pen', 'book'], ['apples', 'mangoes', 'apple', 'mango'], ['cups', 'plates', 'cup', 'plate'], ['juices', 'cakes', 'juice', 'cake']]);
    var p = rint(2, 6), q = p + rint(1, 6), a, b, c, d;
    do { a = rint(2, 5); b = rint(2, 5); c = rint(2, 5); d = rint(2, 5); } while (a * d - b * c === 0);
    var intro = 'Ali buys $' + a + '$ ' + s[0] + ' and $' + b + '$ ' + s[1] + ' for $' + (a * p + b * q) + '$ dollars. Sara buys $' + c + '$ ' + s[0] + ' and $' + d + '$ ' + s[1] + ' for $' + (c * p + d * q) + '$ dollars. ';
    return { s: s, p: p, q: q, a: a, b: b, c: c, d: d, intro: intro, why: 'Solve $' + poly([[a, 'p'], [b, 'q']]) + ' = ' + (a * p + b * q) + '$ and $' + poly([[c, 'p'], [d, 'q']]) + ' = ' + (c * p + d * q) + '$: $p = ' + p + '$ and $q = ' + q + '$.' };
  }
  function unit() { var t = shop(), i = pick([0, 1]); return num(t.intro + 'Find the cost of one ' + t.s[2 + i] + ' in dollars.', i ? t.q : t.p, t.why); }
  B['2-6-T4'] = { title: 'Set up a pair of equations from a word problem', items: [
    G('unit-price', unit),
    G('unit-price', unit),
    G('third-person', function () {
      var t = shop(), m = rint(2, 7), n = rint(2, 7);
      return num(t.intro + 'Omar buys $' + m + '$ ' + t.s[0] + ' and $' + n + '$ ' + t.s[1] + '. How many dollars does Omar pay?', m * t.p + n * t.q,
        t.why + ' Omar pays $' + m + ' \\times ' + t.p + ' + ' + n + ' \\times ' + t.q + ' = ' + (m * t.p + n * t.q) + '$.');
    }),
    G('write-equations', function () {
      var t = shop(), u = t.a * t.p + t.b * t.q, v = t.c * t.p + t.d * t.q;
      function pr(a, b, u1, c, d, v1) { return '$' + poly([[a, 'p'], [b, 'q']]) + ' = ' + u1 + '$ and $' + poly([[c, 'p'], [d, 'q']]) + ' = ' + v1 + '$'; }
      return mc(t.intro + 'Let $p$ be the cost of one ' + t.s[2] + ' and $q$ the cost of one ' + t.s[3] + '. Which equations are correct?', pr(t.a, t.b, u, t.c, t.d, v),
        [pr(t.a, t.b, v + 2, t.c, t.d, u + 2), pr(t.a, t.b, u + 1, t.c, t.d, v), pr(t.a, t.b, u, t.c, t.d, v + 1), pr(t.a + 1, t.b, u, t.c, t.d, v)], 'Write one equation for each person, with that person’s total.');
    }),
    G('tickets', function () {
      var a = rint(20, 80), c = rint(20, 80), pa = pick([8, 9, 10, 12]), pc = pick([4, 5, 6]), want = pick([0, 1]);
      return num('A show sold $' + (a + c) + '$ tickets. An adult ticket costs $' + pa + '$ dollars and a child ticket costs $' + pc + '$ dollars. The total money was $' + (a * pa + c * pc) + '$ dollars. How many ' + (want ? 'child' : 'adult') + ' tickets were sold?', want ? c : a,
        '$x + y = ' + (a + c) + '$ and $' + pa + 'x + ' + pc + 'y = ' + (a * pa + c * pc) + '$ give $x = ' + a + '$ adults and $y = ' + c + '$ children.');
    }),
    G('numbers', function () {
      var x = rint(12, 40), y = rint(2, 11);
      return num('Two numbers have a sum of $' + (x + y) + '$. Their difference is $' + (x - y) + '$. Find the bigger number.', x, '$x + y = ' + (x + y) + '$ and $x - y = ' + (x - y) + '$. Add: $2x = ' + 2 * x + '$.');
    }),
    G('numbers', function () {
      var h = rint(5, 20), d = rint(5, 20);
      return num('A farm has only hens and goats. There are $' + (h + d) + '$ animals and $' + (2 * h + 4 * d) + '$ legs. A hen has $2$ legs and a goat has $4$ legs. How many goats are there?', d,
        '$h + g = ' + (h + d) + '$ and $2h + 4g = ' + (2 * h + 4 * d) + '$. So $2g = ' + 2 * d + '$ and $g = ' + d + '$.');
    }),
    G('shapes', function () {
      var w = rint(3, 12), d = rint(2, 9), l = w + d;
      return num('A rectangle has a perimeter of $' + 2 * (l + w) + '$ cm. The length is $' + d + '$ cm more than the width. Find the width in cm.', w,
        '$l + w = ' + (l + w) + '$ and $l - w = ' + d + '$. Subtract: $2w = ' + 2 * w + '$.');
    }),
    G('write-equations', function () {
      var n = rint(20, 50), t = rint(30, 80) * 5 + 3 * 5;
      return mc('A box has $' + n + '$ coins. Some are $5$-cent coins ($f$ of them) and some are $10$-cent coins ($g$ of them). They are worth $' + t + '$ cents. Which equations are correct?',
        '$f + g = ' + n + '$ and $5f + 10g = ' + t + '$', ['$f + g = ' + t + '$ and $5f + 10g = ' + n + '$', '$5f + 10g = ' + n + '$ and $f - g = ' + t + '$', '$f + g = ' + n + '$ and $10f + 5g = ' + t + '$'],
        'One equation counts the coins. The other adds their value.');
    }),
    G('third-person', function () {
      var t = shop(), m = rint(2, 6), cost = m * (t.p + t.q);
      return num(t.intro + 'Zain buys $' + m + '$ ' + t.s[0] + ' and $' + m + '$ ' + t.s[1] + '. He pays with $100$ dollars. How many dollars change does he get?', 100 - cost,
        t.why + ' The change is $100 - ' + cost + ' = ' + (100 - cost) + '$.');
    })
  ] };

  function cross() {
    var x, y, m1, m2, c1, c2;
    do { x = nz(-4, 4); y = nz(-4, 4); m1 = nz(-2, 2); m2 = pick([-2, -1, 0, 1, 2]); c1 = y - m1 * x; c2 = y - m2 * x; } while (m1 === m2 || Math.abs(c1) > 6 || Math.abs(c2) > 6 || Math.abs(x) === Math.abs(y));
    return { x: x, y: y, m1: m1, c1: c1, eq: '$y = ' + lin(m1, c1) + '$ and $y = ' + lin(m2, c2) + '$',
      svg: grid({ x0: -6, x1: 6, y0: -6, y1: 6, curves: [{ f: function (u) { return m1 * u + c1; } }, { f: function (u) { return m2 * u + c2; }, color: '#E4464F' }] }),
      why: 'The lines cross at $' + pt(x, y) + '$, so $x = ' + x + '$ and $y = ' + y + '$.' };
  }
  B['2-6-T5'] = { title: 'Solve simultaneous equations from a graph', items: [
    G('read-x', function () { var t = cross(); return num('The graph shows ' + t.eq + '. Write down the $x$ value of the solution.', t.x, t.why, { svg: t.svg }); }),
    G('read-x', function () { var t = cross(); return num('The graph shows two lines. Where they cross, what is the value of $x$?', t.x, t.why, { svg: t.svg }); }),
    G('read-y', function () { var t = cross(); return num('The graph shows ' + t.eq + '. Write down the $y$ value of the solution.', t.y, t.why, { svg: t.svg }); }),
    G('read-y', function () { var t = cross(); return num('The graph shows two lines. Where they cross, what is the value of $y$?', t.y, t.why, { svg: t.svg }); }),
    G('read-pair', function () { var t = cross(); return pairMC('Use the graph to solve ' + t.eq + ' together.', t.x, t.y, t.why, { svg: t.svg }); }),
    G('read-pair', function () { var t = cross(); return pairMC('Use the graph to write down the solution of the two equations.', t.x, t.y, t.why, { svg: t.svg }); }),
    { skill: 'meaning', kind: 'mcq', q: 'Two straight lines are drawn. Where do you read the solution of the simultaneous equations?', options: ['Where the two lines cross', 'Where one line meets the $y$-axis', 'Where one line meets the $x$-axis', 'At the origin'], answer: 0, why: 'The crossing point is on both lines, so it fits both equations.' },
    G('meaning', function () {
      var x = rint(1, 5), y = rint(6, 9);
      return mc('Two lines cross at $' + pt(x, y) + '$. What is the solution of the two equations?', '$x = ' + x + '$, $y = ' + y + '$',
        ['$x = ' + y + '$, $y = ' + x + '$', '$x = ' + x + '$ only', '$x = 0$, $y = ' + y + '$'], 'The first number is $x$ (across) and the second is $y$ (up).');
    }),
    G('meaning', function () {
      var m = rint(2, 5), c = rint(1, 4);
      return mc('How many solutions do $y = ' + lin(m, c) + '$ and $y = ' + lin(m, c + rint(1, 4)) + '$ have together?', 'None, because the lines are parallel', ['One', 'Two', 'Very many, because they are the same line'], 'Both lines have gradient $' + m + '$ and different intercepts, so they never cross.');
    }),
    G('check-point', function () {
      var t = cross(), m = poly([[t.m1, '']]);
      function chk(inp, out) { return '$' + m + ' \\times ' + br(inp) + (t.c1 ? ' ' + sg(t.c1) : '') + ' = ' + out + '$'; }
      return mc('A graph gives the solution $x = ' + t.x + '$, $y = ' + t.y + '$. One equation is $y = ' + lin(t.m1, t.c1) + '$. Which check is correct?',
        chk(t.x, t.y), [chk(t.y, t.x), chk(t.x, t.x), chk(t.y, t.y)], 'Put the $x$ value in and you must get the $y$ value.');
    })
  ] };

  function lq() {
    var r1 = rint(-5, 5), r2 = rint(-5, 6), m = nz(-3, 3), c = rint(-6, 6);
    while (r2 === r1) r2 = rint(-5, 6);
    var p = m - (r1 + r2), q = c + r1 * r2, a = Math.min(r1, r2), b = Math.max(r1, r2);
    return { a: a, b: b, ya: m * a + c, yb: m * b + c, m: m, c: c, p: p, q: q, sys: eqs('y = ' + quad(1, p, q), 'y = ' + lin(m, c)),
      why: 'Set them equal: $' + quad(1, -(a + b), a * b) + ' = 0$, so $x = ' + a + '$ or $x = ' + b + '$. The line gives $y = ' + (m * a + c) + '$ and $y = ' + (m * b + c) + '$.' };
  }
  function pairsMC(q, a, ya, b, yb, why) {
    return mc(q, twoPts(a, ya, b, yb), [twoPts(a, yb, b, ya), twoPts(-a, ya, -b, yb), twoPts(a, -ya, b, -yb), twoPts(a, ya + 1, b, yb - 1)], why);
  }
  B['2-6-T6'] = { title: 'One linear, one quadratic - substitute y', items: [
    G('solve-pairs', function () { var t = lq(); return pairsMC('Solve. ' + t.sys + ' Which are the two solutions $(x, y)$?', t.a, t.ya, t.b, t.yb, t.why); }),
    G('solve-pairs', function () { var t = lq(), big = pick([true, false]); return num('Solve. ' + t.sys + ' Give the ' + (big ? 'larger' : 'smaller') + ' value of $x$.', big ? t.b : t.a, t.why); }),
    G('solve-pairs', function () { var t = lq(), big = pick([true, false]); return num('Solve. ' + t.sys + ' Find $y$ for the ' + (big ? 'larger' : 'smaller') + ' value of $x$.', big ? t.yb : t.ya, t.why); }),
    G('form-quadratic', function () {
      var t = lq(), s = -(t.a + t.b), pr = t.a * t.b;
      return mc('Put $y = ' + lin(t.m, t.c) + '$ into $y = ' + quad(1, t.p, t.q) + '$. Which equation do you get?', '$' + quad(1, s, pr) + ' = 0$',
        ['$' + quad(1, t.p + t.m, t.q + t.c) + ' = 0$', '$' + quad(1, s, t.q + t.c) + ' = 0$', '$' + quad(1, t.p + t.m, pr) + ' = 0$', '$' + quad(1, -s, pr) + ' = 0$', '$' + quad(1, s, pr + 1) + ' = 0$', '$' + quad(1, s, pr - 1) + ' = 0$', '$' + quad(1, s + 1, pr) + ' = 0$'],
        'Take $' + lin(t.m, t.c) + '$ away from both sides: $' + quad(1, s, pr) + ' = 0$.');
    }),
    G('expand-bracket', function () {
      var c = rint(3, 9), m = rint(2, 4);
      return mc('$y = ' + c + ' - ' + m + 'x$. What is $y^{2}$?', '$' + c * c + ' - ' + 2 * c * m + 'x + ' + m * m + 'x^{2}$',
        ['$' + c * c + ' + ' + m * m + 'x^{2}$', '$' + c * c + ' - ' + m * m + 'x^{2}$', '$' + c * c + ' - ' + c * m + 'x + ' + m * m + 'x^{2}$', '$' + c * c + ' - ' + 2 * c * m + 'x - ' + m * m + 'x^{2}$'],
        '$(' + c + ' - ' + m + 'x)(' + c + ' - ' + m + 'x)$ has a middle term $-' + 2 * c * m + 'x$.');
    }),
    G('find-y', function () {
      var m = nz(-4, 4), c = nz(-7, 7), x = nz(-6, 6);
      return num('$y = ' + lin(m, c) + '$. One solution of the pair has $x = ' + x + '$. Find the $y$ that goes with it.', m * x + c,
        'Use the line: $y = ' + m + ' \\times ' + br(x) + ' ' + sg(c) + ' = ' + (m * x + c) + '$.');
    }),
    G('y-squared', function () {
      var m = rint(1, 3), p = rint(1, 5), k = rint(1, 4), s = m * p + k, total = p * p + s * s;
      return num('Solve $x^{2} + y^{2} = ' + total + '$ with $y = ' + lin(m, k) + '$. One value of $x$ is negative. What is the positive value of $x$?', p,
        'Substituting gives $' + quad(1 + m * m, 2 * m * k, k * k - total) + ' = 0$. It has the positive root $x = ' + p + '$.');
    }),
    G('y-squared', function () {
      var r = rint(1, 7), s = -rint(1, 7);
      while (r + s === 0) s = -rint(1, 7);
      var m = r + s, c = -r * s;
      return num('Solve $y = x^{2}$ with $y = ' + lin(m, c) + '$. Find the positive value of $x$.', r,
        '$' + quad(1, -m, -c) + ' = 0$ gives $' + fac(r) + fac(s) + ' = 0$, so $x = ' + r + '$ is the positive one.');
    }),
    { skill: 'method', kind: 'mcq', q: 'You have found both values of $x$. Which equation is best for finding each $y$?', options: ['The linear equation', 'The quadratic equation', 'Add the two $x$ values', 'Either $x$ value gives the same $y$'], answer: 0, why: 'The line gives exactly one $y$ for each $x$.' },
    G('form-quadratic', function () {
      var m = rint(2, 5), c = rint(1, 9), k = rint(2, 9);
      return mc('Solve together $y = ' + lin(m, c) + '$ and $x^{2} + y = ' + (c + k) + '$. Which equation comes next?', '$' + quad(1, m, -k) + ' = 0$',
        ['$' + quad(1, -m, -k) + ' = 0$', '$' + quad(1, m, k) + ' = 0$', '$' + quad(1, m, -(2 * c + k)) + ' = 0$', '$' + quad(1, -m, k) + ' = 0$'],
        '$x^{2} + ' + lin(m, c) + ' = ' + (c + k) + '$, so $' + quad(1, m, -k) + ' = 0$.');
    })
  ] };

  function circ() {
    var a, b, kind = pick(['sum', 'diff']), p, q, line;
    do { a = nz(-7, 7); b = nz(-7, 7); } while (Math.abs(a) === Math.abs(b));
    if (kind === 'sum') { p = [a, b]; q = [b, a]; line = 'y = ' + (a + b) + ' - x'; }
    else { p = [a, b]; q = [-b, -a]; line = 'y = ' + lin(1, b - a); }
    if (q[0] < p[0]) { var t = p; p = q; q = t; }
    return { p: p, q: q, sys: eqs('x^{2} + y^{2} = ' + (a * a + b * b), line),
      why: 'Put $' + line + '$ into the circle and solve the quadratic: $x = ' + p[0] + '$ or $x = ' + q[0] + '$. The line gives $y = ' + p[1] + '$ and $y = ' + q[1] + '$.' };
  }
  B['2-6-T7'] = { title: 'One linear, one circle equation', items: [
    G('solve-pairs', function () { var t = circ(); return pairsMC('Solve. ' + t.sys + ' Which are the two solutions $(x, y)$?', t.p[0], t.p[1], t.q[0], t.q[1], t.why); }),
    G('solve-pairs', function () { var t = circ(), big = pick([true, false]); return num('Solve. ' + t.sys + ' Give the ' + (big ? 'larger' : 'smaller') + ' value of $x$.', big ? t.q[0] : t.p[0], t.why); }),
    G('solve-pairs', function () { var t = circ(), big = pick([true, false]); return num('Solve. ' + t.sys + ' Find $y$ for the ' + (big ? 'larger' : 'smaller') + ' value of $x$.', big ? t.q[1] : t.p[1], t.why); }),
    G('expand-bracket', function () {
      var c = rint(3, 9), m = rint(1, 3), mx = poly([[m, 'x']]), mm = poly([[m * m, 'x^{2}']]);
      return mc('Expand $(' + c + ' - ' + mx + ')^{2}$.', '$' + c * c + ' - ' + 2 * c * m + 'x + ' + mm + '$',
        ['$' + c * c + ' - ' + mm + '$', '$' + c * c + ' + ' + mm + '$', '$' + c * c + ' - ' + c * m + 'x + ' + mm + '$', '$' + c * c + ' + ' + 2 * c * m + 'x + ' + mm + '$'],
        'Three terms: $' + c * c + '$, then $-' + 2 * c * m + 'x$, then $+' + mm + '$.');
    }),
    G('form-quadratic', function () {
      var a = rint(1, 6), b = a + rint(1, 4), s = a + b, N = a * a + b * b;
      return mc('Put $y = ' + s + ' - x$ into $x^{2} + y^{2} = ' + N + '$. Which equation do you get?', '$' + quad(2, -2 * s, s * s - N) + ' = 0$',
        ['$' + quad(2, -s, s * s - N) + ' = 0$', '$' + quad(2, -2 * s, s * s + N) + ' = 0$', '$' + quad(2, 2 * s, s * s - N) + ' = 0$', '$' + quad(2, 0, s * s - N) + ' = 0$'],
        '$x^{2} + (' + s + ' - x)^{2} = ' + N + '$ gives $' + quad(2, -2 * s, s * s - N) + ' = 0$.');
    }),
    G('find-y', function () {
      var s = rint(1, 9), x = -rint(2, 7);
      return num('$y = ' + s + ' - x$. In one solution $x = ' + x + '$. Find the $y$ that goes with it.', s - x, '$y = ' + s + ' - (' + x + ') = ' + (s - x) + '$.');
    }),
    G('negative-square', function () {
      var x = -rint(2, 9), y = rint(1, 9);
      return num('Work out $x^{2} + y^{2}$ when $x = ' + x + '$ and $y = ' + y + '$.', x * x + y * y, '$(' + x + ')^{2} = ' + x * x + '$, so the total is $' + x * x + ' + ' + y * y + ' = ' + (x * x + y * y) + '$.');
    }),
    G('check-point', function () {
      var tr = pick([[3, 4, 25], [6, 8, 100], [5, 12, 169], [1, 7, 50], [2, 11, 125], [4, 7, 65]]), u = tr[0], v = tr[1];
      return mc('Which point is on the circle $x^{2} + y^{2} = ' + tr[2] + '$?', '$' + pt(-u, v) + '$', ['$' + pt(u, v + 1) + '$', '$' + pt(u + 1, v) + '$', '$' + pt(-u - 1, v + 1) + '$'],
        '$(-' + u + ')^{2} + ' + v + '^{2} = ' + u * u + ' + ' + v * v + ' = ' + tr[2] + '$.');
    }),
    { skill: 'method', kind: 'mcq', q: 'A straight line crosses a circle twice. How many pairs of answers do the equations have?', options: ['Two', 'One', 'Four', 'None'], answer: 0, why: 'Each crossing point gives one matched pair $(x, y)$.' },
    G('other-line', function () {
      var t = pick([[25, 2, -5, 4], [50, 2, -5, 5], [100, 2, -10, 8], [25, 3, -5, 3], [10, 2, 5, -1], [65, 3, -5, 4]]);
      var N = t[0], m = t[1], c = t[2], x = t[3], lead = 1 + m * m, B1 = 2 * m * c, big = Math.max(x, -B1 / lead - x);
      return num('Solve $x^{2} + y^{2} = ' + N + '$ with $y = ' + lin(m, c) + '$. Give the larger value of $x$.', big,
        'Substituting gives $' + quad(lead, B1, c * c - N) + ' = 0$. The larger root is $x = ' + sn(big) + '$.');
    })
  ] };

  function xyq() {
    // curve A x^2 + Bxy + C y^2 = N with line y = mx + c, two integer solutions
    var shape, m, c, lead, s, r1, r2, N;
    for (;;) {
      shape = pick([[0, 1, 0], [1, 1, 0], [1, -1, 1], [2, 1, 0], [1, 2, 0], [0, -1, 1], [1, 0, 2]]);
      m = pick([1, 2, -1, 3]); c = nz(-6, 6);
      lead = shape[0] + shape[1] * m + shape[2] * m * m;
      if (lead <= 0) continue;
      s = -(shape[1] * c + 2 * shape[2] * m * c) / lead;
      if (s % 1 !== 0) continue;
      r1 = rint(-5, 6); r2 = s - r1;
      if (r1 === r2 || Math.abs(r2) > 9) continue;
      N = shape[2] * c * c - lead * r1 * r2;
      if (N === 0) continue;
      break;
    }
    var a = Math.min(r1, r2), b = Math.max(r1, r2);
    return { a: a, b: b, ya: m * a + c, yb: m * b + c, sys: eqs(poly([[shape[0], 'x^{2}'], [shape[1], 'xy'], [shape[2], 'y^{2}']]) + ' = ' + N, 'y = ' + lin(m, c)),
      why: 'Put $y = ' + lin(m, c) + '$ into the first equation and solve: $x = ' + a + '$ or $x = ' + b + '$. The line gives $y = ' + (m * a + c) + '$ and $y = ' + (m * b + c) + '$.' };
  }
  function xyX() { var t = xyq(), big = pick([true, false]); return num('Solve. ' + t.sys + ' Give the ' + (big ? 'larger' : 'smaller') + ' value of $x$.', big ? t.b : t.a, t.why); }
  function xyY() { var t = xyq(), big = pick([true, false]); return num('Solve. ' + t.sys + ' Find $y$ for the ' + (big ? 'larger' : 'smaller') + ' value of $x$.', big ? t.yb : t.ya, t.why); }
  B['2-6-T8'] = { title: 'Harder pairs with an xy term', items: [
    G('solve-pairs', function () { var t = xyq(); return pairsMC('Solve. ' + t.sys + ' Which are the two solutions $(x, y)$?', t.a, t.ya, t.b, t.yb, t.why); }),
    G('solve-x', xyX),
    G('solve-x', xyX),
    G('solve-y', xyY),
    G('solve-y', xyY),
    G('expand-xy', function () {
      var p = rint(2, 5), q = rint(2, 7);
      return mc('Expand $-x(' + p + 'x - ' + q + ')$.', '$-' + p + 'x^{2} + ' + q + 'x$',
        ['$-' + p + 'x^{2} - ' + q + 'x$', '$' + p + 'x^{2} - ' + q + 'x$', '$-' + p + 'x - ' + q + 'x$', '$' + p + 'x^{2} + ' + q + 'x$'],
        'The minus goes to both terms: minus times minus gives plus.');
    }),
    G('expand-square', function () {
      var p = rint(2, 4), q = rint(1, 7);
      return mc('Expand $(' + p + 'x - ' + q + ')^{2}$.', '$' + quad(p * p, -2 * p * q, q * q) + '$',
        ['$' + quad(p * p, 0, -q * q) + '$', '$' + quad(p * p, 0, q * q) + '$', '$' + quad(p * p, -p * q, q * q) + '$', '$' + quad(p * p, -2 * p * q, -q * q) + '$'],
        '$(' + p + 'x - ' + q + ')(' + p + 'x - ' + q + ')$ gives three terms.');
    }),
    G('form-quadratic', function () {
      var c = nz(-7, 7), a = rint(2, 9);
      while (a + c === 0) a = rint(2, 9);
      var N = a * (a + c);
      return mc('Put $y = ' + lin(1, c) + '$ into $xy = ' + N + '$. Which equation do you get?', '$' + quad(1, c, -N) + ' = 0$',
        ['$' + quad(1, c, N) + ' = 0$', '$' + quad(1, 0, c - N) + ' = 0$', '$' + quad(1, -c, -N) + ' = 0$', '$' + quad(2, c, -N) + ' = 0$'],
        '$x(' + lin(1, c) + ') = ' + N + '$, so $' + quad(1, c, -N) + ' = 0$.');
    }),
    G('form-quadratic', function () {
      var m = rint(2, 4), c = rint(1, 6), N = rint(2, 30);
      return mc('Put $y = ' + lin(m, -c) + '$ into $x^{2} + xy = ' + N + '$. Which equation do you get?', '$' + quad(1 + m, -c, -N) + ' = 0$',
        ['$' + quad(1 + m, c, -N) + ' = 0$', '$' + quad(m, -c, -N) + ' = 0$', '$' + quad(1, m, -c - N) + ' = 0$', '$' + quad(1 + m, -c, N) + ' = 0$'],
        '$x^{2} + x(' + lin(m, -c) + ') = ' + N + '$ gives $' + quad(1 + m, -c, -N) + ' = 0$.');
    }),
    G('solve-x', function () {
      var p = rint(2, 8), q = rint(2, 8);
      while (p === q) q = rint(2, 8);
      return num('Solve $xy = ' + p * q + '$ with $y = x ' + sg(q - p) + '$. Find the positive value of $x$.', p,
        '$x(x ' + sg(q - p) + ') = ' + p * q + '$, so $' + quad(1, q - p, -p * q) + ' = 0$ and the positive root is $' + p + '$.');
    })
  ] };

  // ================= 2.7 Quadratic equations =================
  function roots() {
    var a = nz(-9, 9), b = nz(-9, 9);
    while (b === a || b === -a) b = nz(-9, 9);
    return { lo: Math.min(a, b), hi: Math.max(a, b), s: a + b, p: a * b };
  }
  function solPair(a, b) { return '$x = ' + sn(a) + '$ or $x = ' + sn(b) + '$'; }
  B['2-7-T1'] = { title: 'Solve by factorising', items: [
    G('solve', function () {
      var r = roots();
      return mc('Solve $' + quad(1, -r.s, r.p) + ' = 0$.', solPair(r.lo, r.hi), [solPair(-r.hi, -r.lo), solPair(r.lo, -r.hi), solPair(-r.lo, r.hi), solPair(r.lo + 1, r.hi - 1)],
        '$' + fac(r.lo) + fac(r.hi) + ' = 0$, so ' + solPair(r.lo, r.hi) + '.');
    }),
    G('solve', function () {
      var r = roots(), big = pick([true, false]);
      return num('Solve $' + quad(1, -r.s, r.p) + ' = 0$. Give the ' + (big ? 'larger' : 'smaller') + ' solution.', big ? r.hi : r.lo, '$' + fac(r.lo) + fac(r.hi) + ' = 0$.');
    }),
    G('factorise', function () {
      var r = roots();
      return mc('Factorise $' + quad(1, -r.s, r.p) + '$.', '$' + fac(r.lo) + fac(r.hi) + '$',
        ['$' + fac(-r.lo) + fac(-r.hi) + '$', '$' + fac(-r.lo) + fac(r.hi) + '$', '$' + fac(r.lo) + fac(-r.hi) + '$', '$' + fac(r.lo + 1) + fac(r.hi - 1) + '$'],
        'The numbers $' + (-r.lo) + '$ and $' + (-r.hi) + '$ multiply to $' + r.p + '$ and add to $' + (-r.s) + '$.');
    }),
    G('brackets-to-x', function () {
      var r = roots();
      return mc('Solve $' + fac(r.lo) + fac(r.hi) + ' = 0$.', solPair(r.lo, r.hi), [solPair(-r.hi, -r.lo), solPair(r.lo, -r.hi), solPair(-r.lo, r.hi)], 'Each bracket can be $0$, and the sign flips.');
    }),
    G('rearrange', function () {
      var r = roots(), big = pick([true, false]);
      return num('Solve $x^{2} = ' + poly([[r.s, 'x'], [-r.p, '']]) + '$. Give the ' + (big ? 'larger' : 'smaller') + ' solution.', big ? r.hi : r.lo,
        'First make it $' + quad(1, -r.s, r.p) + ' = 0$, then $' + fac(r.lo) + fac(r.hi) + ' = 0$.');
    }),
    G('common-factor', function () {
      var b = nz(-12, 12);
      return num('Solve $' + quad(1, -b, 0) + ' = 0$. One solution is $0$. What is the other?', b, '$x(x ' + sg(-b) + ') = 0$, so $x = 0$ or $x = ' + b + '$.');
    }),
    G('difference-squares', function () {
      var n = rint(2, 12);
      return mc('Solve $x^{2} - ' + n * n + ' = 0$.', solPair(-n, n), ['$x = ' + n + '$ only', solPair(0, n * n), solPair(-n * n, n * n), solPair(0, n)], '$(x - ' + n + ')(x + ' + n + ') = 0$.');
    }),
    G('a-not-1', function () {
      var a = pick([2, 3, 5]), r = nz(-7, 7), t = nz(-7, 7);
      while (t % a === 0) t = nz(-7, 7);
      return num('Solve $' + quad(a, -(a * r + t), r * t) + ' = 0$. Give the solution that is a whole number (it may be negative).', r,
        '$(' + lin(a, -t) + ')' + fac(r) + ' = 0$, so $x = ' + r + '$ or $x = \\frac{' + t + '}{' + a + '}$.');
    }),
    G('a-not-1', function () {
      var p = nz(-4, 4) * 2 + 1, r = nz(-7, 7);
      return num('Solve $' + quad(2, -(2 * r + p), r * p) + ' = 0$. One solution is $' + r + '$. Give the other solution as a decimal.', p / 2,
        '$(' + lin(2, -p) + ')' + fac(r) + ' = 0$, so the other solution is $x = ' + sn(p / 2) + '$.');
    }),
    { skill: 'rearrange', kind: 'mcq', q: 'You want to solve $x^{2} - 3x = 10$ by factorising. What do you do first?', options: ['Make one side equal to $0$', 'Factorise the left side as it is', 'Divide both sides by $x$', 'Take the square root of both sides'], answer: 0, why: 'The zero rule only works when one side is $0$.' }
  ] };

  function formula() {
    var a, b, c, D;
    do { a = pick([1, 2, 3, 4, 5]); b = nz(-9, 9); c = nz(-9, 9); D = b * b - 4 * a * c; } while (D <= 0 || Math.sqrt(D) % 1 === 0);
    return { a: a, b: b, c: c, D: D, r1: (-b - Math.sqrt(D)) / (2 * a), r2: (-b + Math.sqrt(D)) / (2 * a), eq: quad(a, b, c) + ' = 0' };
  }
  function sfQ(big) {
    var f = formula(), v = R.roundSf(big ? f.r2 : f.r1, 3), tol = 0.4 * Math.pow(10, Math.floor(Math.log10(Math.abs(v))) - 2);
    return num('Solve $' + f.eq + '$. Give the ' + (big ? 'larger' : 'smaller') + ' solution to 3 significant figures.', v,
      '$x = \\frac{' + (-f.b) + ' \\pm \\sqrt{' + f.D + '}}{' + 2 * f.a + '}$, so the ' + (big ? 'larger' : 'smaller') + ' value is $' + v.toPrecision(3) + '$.', { tol: tol, display: '$' + v.toPrecision(3) + '$' });
  }
  B['2-7-T2'] = { title: 'Solve with the quadratic formula', items: [
    G('solve-larger', function () { return sfQ(true); }),
    G('solve-larger', function () { return sfQ(true); }),
    G('solve-smaller', function () { return sfQ(false); }),
    G('solve-smaller', function () { return sfQ(false); }),
    G('discriminant', function () { var f = formula(); return num('For $' + f.eq + '$, work out $b^{2} - 4ac$.', f.D, '$' + br(f.b) + '^{2} - 4 \\times ' + f.a + ' \\times ' + br(f.c) + ' = ' + f.D + '$.'); }),
    G('discriminant', function () {
      var a = rint(2, 5), b = rint(2, 9), c = -rint(2, 9);
      return num('For $' + quad(a, b, c) + ' = 0$, work out $b^{2} - 4ac$.', b * b - 4 * a * c, '$' + b * b + ' - 4(' + a + ')(' + c + ') = ' + b * b + ' + ' + (-4 * a * c) + ' = ' + (b * b - 4 * a * c) + '$.');
    }),
    G('substitute', function () {
      var f = formula(), a = f.a, b = f.b, D = f.D;
      function x(top, d, bot) { return '$x = \\frac{' + top + ' \\pm \\sqrt{' + d + '}}{' + bot + '}$'; }
      return mc('Which is the formula filled in correctly for $' + f.eq + '$?', x(-b, D, 2 * a),
        [x(b, D, 2 * a), x(-b, b * b + 4 * a * f.c, 2 * a), x(-b, D, a), '$x = ' + (-b) + ' \\pm \\frac{\\sqrt{' + D + '}}{' + 2 * a + '}$'],
        'Use $-b$ on top, $b^{2} - 4ac = ' + D + '$ under the root, and $2a$ under the whole top.');
    }),
    G('abc', function () {
      var a = rint(2, 6), b = rint(2, 9), c = rint(2, 9);
      function t(x, y, z) { return '$a = ' + x + '$, $b = ' + y + '$, $c = ' + z + '$'; }
      return mc('Write $' + a + 'x^{2} = ' + b + 'x + ' + c + '$ as $ax^{2} + bx + c = 0$. What are $a$, $b$ and $c$?', t(a, -b, -c), [t(a, b, c), t(a, -b, c), t(a, b, -c), t(-a, -b, -c)],
        'Move everything left: $' + quad(a, -b, -c) + ' = 0$.');
    }),
    G('abc', function () {
      var b = rint(3, 12), c = rint(1, 9);
      return num('In $x^{2} - ' + b + 'x + ' + c + ' = 0$, what is the value of $b^{2}$?', b * b, '$b = -' + b + '$, and $(-' + b + ')^{2} = ' + b * b + '$, which is positive.');
    }),
    { skill: 'abc', kind: 'mcq', q: 'A question says: solve, and give your solutions to 3 significant figures. What does this usually tell you?', options: ['Use the quadratic formula', 'The brackets will have whole numbers', 'There is only one solution', 'Read the answer from a table'], answer: 0, why: 'Decimal answers mean it will not factorise nicely.' }
  ] };

  function para() {
    var r, s;
    do { r = rint(-4, 2); s = r + pick([2, 4, 6]); } while (s > 6);
    var b = -(r + s), c = r * s, h = (r + s) / 2;
    var f = function (u) { return u * u + b * u + c; };
    return { r: r, s: s, b: b, c: c, h: h, k: f(h), f: f, eq: 'y = ' + quad(1, b, c) };
  }
  function pgraph(p, extra) {
    var curves = [{ f: p.f }];
    if (extra) curves.push({ f: extra, color: '#E4464F' });
    return grid({ x0: -6, x1: 8, y0: -10, y1: 10, curves: curves });
  }
  B['2-7-T3'] = { title: 'Read solutions off a graph', items: [
    G('roots', function () {
      var p = para(), big = pick([true, false]);
      return num('The graph shows $' + p.eq + '$. Use the graph to solve $' + quad(1, p.b, p.c) + ' = 0$. Give the ' + (big ? 'larger' : 'smaller') + ' solution.', big ? p.s : p.r,
        'The curve crosses the $x$-axis at $x = ' + p.r + '$ and $x = ' + p.s + '$.', { svg: pgraph(p) });
    }),
    G('roots', function () {
      var p = para();
      return mc('Use the graph to solve $' + quad(1, p.b, p.c) + ' = 0$.', solPair(p.r, p.s), [solPair(-p.s, -p.r), solPair(0, p.c), solPair(p.r + 1, p.s - 1), solPair(p.r - 1, p.s + 1)],
        'Read $x$ where the curve crosses the $x$-axis.', { svg: pgraph(p) });
    }),
    G('horizontal-line', function () {
      var p = para(), d = rint(1, 2), a = p.k + d * d, big = pick([true, false]);
      return num('The graph shows $' + p.eq + '$ and the line $y = ' + a + '$. Use them to solve $' + quad(1, p.b, p.c) + ' = ' + a + '$. Give the ' + (big ? 'larger' : 'smaller') + ' solution.', big ? p.h + d : p.h - d,
        'The line $y = ' + a + '$ cuts the curve at $x = ' + (p.h - d) + '$ and $x = ' + (p.h + d) + '$.', { svg: pgraph(p, function () { return a; }) });
    }),
    G('horizontal-line', function () {
      var p = para(), a = p.k + pick([2, 3, 5, 6]);
      return mc('To solve $' + quad(1, p.b, p.c) + ' = ' + a + '$ with the graph of $' + p.eq + '$, which line do you draw?', '$y = ' + a + '$', ['$x = ' + a + '$', '$y = ' + lin(1, a) + '$', '$y = ' + (-a) + '$', '$x = ' + (-a) + '$'],
        'Draw the flat line $y = ' + a + '$ and read $x$ where it cuts the curve.');
    }),
    G('how-many', function () {
      var p = para(), t = pick([['Two', 4, 'above it, so it cuts twice.'], ['One', 0, 'at it, so it touches once.'], ['None', -1, 'below it, so it never meets the curve.']]), a = p.k + t[1];
      return mc('Use the graph of $' + p.eq + '$. How many solutions does $' + quad(1, p.b, p.c) + ' = ' + a + '$ have?', t[0], ['Two', 'One', 'None', 'Three'],
        'The lowest point has $y = ' + p.k + '$. The line $y = ' + a + '$ is ' + t[2], { svg: pgraph(p) });
    }),
    G('turning-point', function () {
      var p = para();
      return num('The graph shows $' + p.eq + '$. The equation $' + quad(1, p.b, p.c) + ' = n$ has exactly one solution. Find $n$.', p.k,
        'The line $y = n$ must touch the lowest point, where $y = ' + p.k + '$.', { svg: pgraph(p) });
    }),
    G('which-line', function () {
      var b = nz(-5, 5), c = rint(-5, 5), d = nz(-5, 5), e = rint(-5, 5);
      while (b === d) d = nz(-5, 5);
      var m = b - d, n = c - e;
      return mc('You have the graph of $y = ' + quad(1, b, c) + '$. Which line do you draw to solve $' + quad(1, d, e) + ' = 0$?', '$y = ' + lin(m, n) + '$',
        ['$y = ' + lin(-m, -n) + '$', '$y = ' + lin(d, e) + '$', '$y = ' + lin(b + d, c + e) + '$', '$y = ' + lin(m, -n) + '$', '$y = ' + lin(-m, n) + '$', '$y = ' + lin(m, n + 1) + '$', '$y = ' + lin(m, n - 1) + '$'],
        'Take the new expression away from the curve: $(' + quad(1, b, c) + ') - (' + quad(1, d, e) + ') = ' + lin(m, n) + '$.');
    }),
    G('line-and-curve', function () {
      var p, m, x1, x2, c2, list = [], u, v;
      while (!list.length) {
        p = para(); m = pick([1, -1, 2]);
        for (u = -5; u <= 7; u++) { v = m - p.b - u; if (v > u && v <= 7 && Math.abs(p.f(u)) <= 9 && Math.abs(p.f(v)) <= 9) list.push([u, v]); }
      }
      var pr = pick(list); x1 = pr[0]; x2 = pr[1]; c2 = p.f(x1) - m * x1;
      var big = pick([true, false]);
      return num('The graph shows $' + p.eq + '$ and the line $y = ' + lin(m, c2) + '$. Use the graph to solve $' + quad(1, p.b, p.c) + ' = ' + lin(m, c2) + '$. Give the ' + (big ? 'larger' : 'smaller') + ' solution.', big ? x2 : x1,
        'The line meets the curve at $x = ' + x1 + '$ and $x = ' + x2 + '$.', { svg: pgraph(p, function (w) { return m * w + c2; }) });
    }),
    { skill: 'turning-point', kind: 'mcq', q: 'A question says: use the graph of $y = f(x)$ to solve $f(x) = 0$. What do you write as the answers?', options: ['The $x$ values where the curve crosses the $x$-axis', 'The $y$ value where the curve crosses the $y$-axis', 'The coordinates of the turning point', 'The $y$ values at the two ends of the curve'], answer: 0, why: '$f(x) = 0$ means height $0$, and you read $x$ there.' },
    G('turning-point', function () {
      var p = para();
      return num('The graph shows $' + p.eq + '$. Write down the $x$ value of the turning point.', p.h, 'The curve turns round at $x = ' + p.h + '$, halfway between $' + p.r + '$ and $' + p.s + '$.', { svg: pgraph(p) });
    })
  ] };

  B['2-7-T4'] = { title: 'Simplify or expand a quadratic expression', items: [
    G('expand', function () {
      var a = rint(1, 4), b = nz(-6, 6), c = rint(1, 4), d = nz(-6, 6), A = a * c, Bm = a * d + b * c, C = b * d;
      return mc('Expand $(' + lin(a, b) + ')(' + lin(c, d) + ')$.', '$' + quad(A, Bm, C) + '$',
        ['$' + quad(A, 0, C) + '$', '$' + quad(A, a * d - b * c, C) + '$', '$' + quad(A, Bm, -C) + '$', '$' + quad(A, b + d, C) + '$', '$' + quad(A, -Bm, C) + '$', '$' + quad(A, Bm + 1, C) + '$', '$' + quad(A, Bm - 1, C) + '$'],
        'Write all four terms: $' + quad(A, 0, 0) + '$, $' + poly([[a * d, 'x']]) + '$, $' + poly([[b * c, 'x']]) + '$ and $' + C + '$. Then collect.');
    }),
    G('square-bracket', function () {
      var a = rint(1, 4), b = nz(-7, 7);
      return mc('Expand $(' + lin(a, b) + ')^{2}$.', '$' + quad(a * a, 2 * a * b, b * b) + '$',
        ['$' + quad(a * a, 0, b * b) + '$', '$' + quad(a * a, a * b, b * b) + '$', '$' + quad(a * a, 2 * a * b, -b * b) + '$', '$' + quad(a, 2 * a * b, b * b) + '$', '$' + quad(a * a, -2 * a * b, b * b) + '$'],
        'Write the bracket twice and multiply. The middle term is $' + poly([[2 * a * b, 'x']]) + '$.');
    }),
    G('subtract', function () {
      var a = rint(3, 5), b = nz(-6, 6), c = nz(-6, 6), d = rint(1, 2), e = nz(-5, 5), f = nz(-5, 5);
      var A = a - d, Bm = a * c + b - (d * f + e), C = b * c - e * f;
      var wB = a * c + b - d * f + e, wC = b * c + e * f;
      return mc('Simplify $(' + lin(a, b) + ')(' + lin(1, c) + ') - (' + lin(d, e) + ')(' + lin(1, f) + ')$.', '$' + quad(A, Bm, C) + '$',
        ['$' + quad(A, wB, wC) + '$', '$' + quad(a + d, a * c + b + d * f + e, wC) + '$', '$' + quad(A, Bm, wC) + '$', '$' + quad(A, wB, C) + '$', '$' + quad(A, Bm + 1, C) + '$'],
        'First pair: $' + quad(a, a * c + b, b * c) + '$. Second pair: $' + quad(d, d * f + e, e * f) + '$. Subtract every term.');
    }),
    G('subtract', function () {
      var p = nz(-9, 9), q = nz(-9, 9), r = nz(-9, 9), s = nz(-9, 9), want = pick(['b', 'c']);
      return num('Simplify $(' + quad(5, p, q) + ') - (' + quad(2, r, s) + ')$ to the form $ax^{2} + bx + c$. Find $' + want + '$.', want === 'b' ? p - r : q - s,
        'Flip every sign in the second bracket. The result is $' + quad(3, p - r, q - s) + '$.');
    }),
    G('coefficient', function () {
      var a = rint(2, 5), b = nz(-7, 7), c = rint(2, 5), d = nz(-7, 7);
      return num('Expand $(' + lin(a, b) + ')(' + lin(c, d) + ')$. What number is in front of $x$?', a * d + b * c, '$' + a + ' \\times ' + br(d) + ' + ' + br(b) + ' \\times ' + c + ' = ' + (a * d + b * c) + '$.');
    }),
    G('coefficient', function () {
      var b = nz(-8, 8), d = nz(-8, 8);
      return num('Expand $(' + lin(1, b) + ')(' + lin(1, d) + ')$. What is the number term (with no $x$)?', b * d, '$' + br(b) + ' \\times ' + br(d) + ' = ' + b * d + '$.');
    }),
    G('square-bracket', function () {
      var a = rint(2, 5), b = nz(-7, 7);
      return num('Expand $(' + lin(a, b) + ')^{2}$. What number is in front of $x$?', 2 * a * b, '$2 \\times ' + a + ' \\times ' + br(b) + ' = ' + 2 * a * b + '$.');
    }),
    G('flip-signs', function () {
      var b = rint(2, 9), c = rint(2, 15);
      return mc('Remove the brackets: $-(x^{2} - ' + b + 'x - ' + c + ')$.', '$-x^{2} + ' + b + 'x + ' + c + '$', ['$-x^{2} - ' + b + 'x - ' + c + '$', '$-x^{2} + ' + b + 'x - ' + c + '$', '$x^{2} + ' + b + 'x + ' + c + '$'],
        'Every sign inside the bracket flips.');
    }),
    G('expand', function () {
      var k = rint(2, 5), b = nz(-5, 5), d = nz(-5, 5);
      return mc('Expand and simplify $' + k + '(' + lin(1, b) + ')(' + lin(1, d) + ')$.', '$' + quad(k, k * (b + d), k * b * d) + '$',
        ['$' + quad(k, b + d, b * d) + '$', '$' + quad(k, k * (b + d), b * d) + '$', '$' + quad(1, b + d, b * d) + '$', '$' + quad(k * k, k * (b + d), b * d) + '$', '$' + quad(k, 0, k * b * d) + '$'],
        'Expand the brackets to get $' + quad(1, b + d, b * d) + '$, then multiply every term by $' + k + '$.');
    }),
    { skill: 'flip-signs', kind: 'mcq', q: 'A question says: write $(2x + 1)(x - 4)$ in the form $ax^{2} + bx + c$. What should you do?', options: ['Expand and collect like terms only', 'Set it equal to $0$ and solve it', 'Use the quadratic formula', 'Divide every term by $2$'], answer: 0, why: 'It is an expression, not an equation, so there is nothing to solve.' }
  ] };

  B['2-7-T5'] = { title: 'Form and solve a quadratic from a shape', items: [
    G('rectangle', function () {
      var x = rint(3, 12), p = rint(1, 7);
      return num('A rectangle has sides $x$ cm and $(x + ' + p + ')$ cm. Its area is $' + x * (x + p) + '$ cm$^{2}$. Find $x$.', x,
        '$' + quad(1, p, -x * (x + p)) + ' = 0$ gives $' + fac(x) + fac(-x - p) + ' = 0$. A length is positive, so $x = ' + x + '$.');
    }),
    G('rectangle', function () {
      var x = rint(4, 12), p = rint(1, 3), q = rint(1, 7), A = (x - p) * (x + q);
      return num('A rectangle has sides $(x - ' + p + ')$ cm and $(x + ' + q + ')$ cm. Its area is $' + A + '$ cm$^{2}$. Find the longer side in cm.', x + q,
        '$(x - ' + p + ')(x + ' + q + ') = ' + A + '$ has the positive solution $x = ' + x + '$, so the longer side is $' + (x + q) + '$ cm.');
    }),
    G('triangle', function () {
      var x = rint(2, 6) * 2, p = rint(1, 6), A = x * (x + p) / 2;
      return num('A right-angled triangle has base $x$ cm and height $(x + ' + p + ')$ cm. Its area is $' + A + '$ cm$^{2}$. Find $x$.', x,
        '$\\frac{1}{2}x(x + ' + p + ') = ' + A + '$, so $' + quad(1, p, -2 * A) + ' = 0$ and $x = ' + x + '$.');
    }),
    G('set-up', function () {
      var p = rint(2, 9), A = rint(10, 45) * 2;
      return mc('A triangle has base $(x + ' + p + ')$ cm and height $x$ cm. Its area is $' + A + '$ cm$^{2}$. Which equation is correct?', '$' + quad(1, p, -2 * A) + ' = 0$',
        ['$' + quad(1, p, -A) + ' = 0$', '$' + quad(1, p, 2 * A) + ' = 0$', '$' + quad(2, p, -A) + ' = 0$', '$' + quad(1, p, -A / 2) + ' = 0$'],
        '$\\frac{1}{2}x(x + ' + p + ') = ' + A + '$, so $x^{2} + ' + p + 'x = ' + 2 * A + '$.');
    }),
    G('set-up', function () {
      var p = rint(1, 6), q = rint(1, 6), A = rint(40, 90);
      return mc('A rectangle has sides $(x + ' + p + ')$ cm and $(x + ' + q + ')$ cm. Its area is $' + A + '$ cm$^{2}$. Which equation is correct?', '$' + quad(1, p + q, p * q - A) + ' = 0$',
        ['$' + quad(1, p + q, p * q + A) + ' = 0$', '$' + quad(1, 0, p * q - A) + ' = 0$', '$' + quad(2, p + q, -A) + ' = 0$', '$' + quad(1, p * q, p + q - A) + ' = 0$'],
        'Expand: $' + quad(1, p + q, p * q) + ' = ' + A + '$, then take $' + A + '$ from both sides.');
    }),
    G('pythagoras', function () {
      var t = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [20, 21, 29]]), x = t[0];
      return num('A right-angled triangle has sides $x$ cm and $(x + ' + (t[1] - t[0]) + ')$ cm next to the right angle. The longest side is $' + t[2] + '$ cm. Find $x$.', x,
        '$x^{2} + (x + ' + (t[1] - t[0]) + ')^{2} = ' + t[2] * t[2] + '$ has the positive solution $x = ' + x + '$.');
    }),
    G('cancel-squares', function () {
      var x = rint(3, 10), p = rint(2, 6), q = rint(1, p - 1), diff = (x + p) * (x + q) - x * x;
      return num('A rectangle has sides $(x + ' + p + ')$ cm and $(x + ' + q + ')$ cm. Its area is $' + diff + '$ cm$^{2}$ bigger than the area of a square of side $x$ cm. Find $x$.', x,
        '$' + quad(1, p + q, p * q) + ' - x^{2} = ' + diff + '$, so $' + (p + q) + 'x = ' + (diff - p * q) + '$ and $x = ' + x + '$.');
    }),
    { skill: 'reject', kind: 'mcq', q: 'You form a quadratic for a length $x$ cm and get $x = -9$ or $x = 5$. What is the length?', options: ['$5$ cm only', '$-9$ cm only', 'Both $-9$ cm and $5$ cm', '$14$ cm'], answer: 0, why: 'A length cannot be negative, so reject $-9$.' },
    G('use-x', function () {
      var x = rint(4, 11), p = rint(1, 6);
      return num('A rectangle has sides $x$ cm and $(x + ' + p + ')$ cm and area $' + x * (x + p) + '$ cm$^{2}$. Find its perimeter in cm.', 2 * (2 * x + p),
        '$x = ' + x + '$, so the sides are $' + x + '$ and $' + (x + p) + '$. The perimeter is $' + 2 * (2 * x + p) + '$ cm.');
    }),
    G('use-x', function () {
      var t = pick([[3, 8, 7, 60], [5, 8, 7, 60], [8, 15, 13, 60], [3, 5, 7, 120], [7, 8, 13, 120], [5, 16, 19, 120]]), k = rint(1, 4), x = t[0] * k, d = (t[1] - t[0]) * k, c = t[2] * k;
      return num('A triangle has sides $x$ cm and $(x + ' + d + ')$ cm with an angle of $' + t[3] + '$ degrees between them. You have found $x = ' + x + '$. Find the third side in cm.', c,
        'The sides are $' + x + '$ and $' + (x + d) + '$. By the cosine rule the third side squared is $' + c * c + '$, so it is $' + c + '$ cm.');
    })
  ] };

  B['2-7-T6'] = { title: 'Form and solve a quadratic from a word problem', items: [
    G('consecutive', function () {
      var n = rint(4, 15);
      return num('Two consecutive positive whole numbers multiply to make $' + n * (n + 1) + '$. Find the smaller number.', n,
        '$n(n + 1) = ' + n * (n + 1) + '$, so $(n - ' + n + ')(n + ' + (n + 1) + ') = 0$ and $n = ' + n + '$.');
    }),
    G('ages', function () {
      var x = rint(5, 14), d = rint(2, 8);
      return num('Sam is $x$ years old. His sister is $' + d + '$ years older. Their ages multiply to make $' + x * (x + d) + '$. How old is Sam?', x,
        '$x(x + ' + d + ') = ' + x * (x + d) + '$ has the positive solution $x = ' + x + '$.');
    }),
    G('profit', function () {
      var x = pick([10, 20, 30, 40, 50, 60, 80]), S = x + x * x / 100;
      return num('Mia buys a toy for $x$ dollars and sells it for $' + S + '$ dollars. Her percentage profit is $x$ percent. Find $x$.', x,
        '$\\frac{' + S + ' - x}{x} \\times 100 = x$ gives $' + quad(1, 100, -100 * S) + ' = 0$, so $x = ' + x + '$.');
    }),
    G('profit', function () {
      var x = pick([20, 30, 40, 50]), S = x + x * x / 100;
      return mc('A bag costs $x$ dollars and is sold for $' + S + '$ dollars. The percentage profit is $x$ percent. Which equation is correct?', '$\\frac{' + S + ' - x}{x} \\times 100 = x$',
        ['$\\frac{' + S + ' - x}{' + S + '} \\times 100 = x$', '$\\frac{x - ' + S + '}{x} \\times 100 = x$', '$\\frac{' + S + '}{x} \\times 100 = x$'], 'Percentage profit is profit divided by the cost, times $100$.');
    }),
    G('sharing', function () {
      var t = pick([[120, 4, 5], [120, 8, 10], [180, 9, 10], [240, 10, 12], [200, 8, 10], [360, 9, 12], [300, 10, 15], [144, 8, 9], [240, 8, 10]]), T = t[0], n = t[1], m = t[2];
      return num('$x$ friends share a bill of $' + T + '$ dollars equally. If there were $' + (m - n) + '$ more friends, each would pay $' + sn(T / n - T / m) + '$ dollars less. Find $x$.', n,
        '$\\frac{' + T + '}{x} - \\frac{' + T + '}{x + ' + (m - n) + '} = ' + sn(T / n - T / m) + '$ has the positive solution $x = ' + n + '$.');
    }),
    G('show-that', function () {
      var p = rint(2, 9), N = rint(30, 120);
      return mc('A number $n$ is multiplied by the number that is $' + p + '$ more than it. The answer is $' + N + '$. Which equation must $n$ satisfy?', '$n^{2} + ' + p + 'n - ' + N + ' = 0$',
        ['$n^{2} + ' + p + 'n + ' + N + ' = 0$', '$n^{2} + ' + p + ' - ' + N + ' = 0$', '$2n + ' + p + ' - ' + N + ' = 0$', '$n^{2} - ' + p + 'n - ' + N + ' = 0$'], '$n(n + ' + p + ') = ' + N + '$, then make one side $0$.');
    }),
    G('consecutive', function () {
      var n = rint(4, 15), k = n * n - n;
      return num('A positive number squared is $' + k + '$ more than the number. Find the number.', n, '$x^{2} - x - ' + k + ' = 0$, so $(x - ' + n + ')(x + ' + (n - 1) + ') = 0$.');
    }),
    G('ages', function () {
      var r = rint(6, 20), d = rint(2, 8);
      return num('A hall has $' + r * (r + d) + '$ chairs in rows. Each row has the same number of chairs. The number of chairs in a row is $' + d + '$ more than the number of rows. How many rows are there?', r,
        '$r(r + ' + d + ') = ' + r * (r + d) + '$ has the positive solution $r = ' + r + '$.');
    }),
    { skill: 'show-that', kind: 'mcq', q: 'A "show that" question prints the equation you must reach. Your working gives a different equation. What should you do?', options: ['Check your own working line by line', 'Change the printed equation', 'Write the printed equation as your last line anyway', 'Skip to solving your own equation'], answer: 0, why: 'You must reach the printed line with every step correct.' },
    G('reject', function () {
      var p = rint(2, 9), n = rint(10, 20);
      return mc('A price $x$ dollars satisfies $' + fac(n) + fac(-n - p) + ' = 0$. What is the price?', '$' + n + '$ dollars', ['$' + (n + p) + '$ dollars', '$-' + (n + p) + '$ dollars', '$' + (2 * n + p) + '$ dollars', '$' + p + '$ dollars'],
        'The solutions are $' + n + '$ and $-' + (n + p) + '$. A price cannot be negative.');
    })
  ] };

  function lc() {
    var x1, x2, m, c, D, lead, s, N;
    for (;;) {
      m = pick([1, -1, 2]); c = nz(-5, 5); D = pick([-4, -2, 0, 2, 4, 6]); lead = 1 + m * m;
      s = -(2 * m * c + D * m) / lead;
      if (s % 1 !== 0) continue;
      x1 = rint(-6, 6); x2 = s - x1;
      if (x2 <= x1 || x2 > 9) continue;
      N = c * c + D * c - lead * x1 * x2;
      if (N <= 0) continue;
      break;
    }
    var curve = poly([[1, 'x^{2}'], [1, 'y^{2}'], [D, 'y']]) + ' = ' + N, line = 'y = ' + lin(m, c), y1 = m * x1 + c, y2 = m * x2 + c;
    return { x1: x1, x2: x2, y1: y1, y2: y2, m: m, c: c, D: D, N: N, lead: lead, curve: curve, line: line,
      text: 'The line $' + line + '$ meets the curve $' + curve + '$ at two points. ',
      why: 'Substituting gives $' + quad(lead, 2 * m * c + D * m, c * c + D * c - N) + ' = 0$, so $x = ' + x1 + '$ or $x = ' + x2 + '$. The line gives $y = ' + y1 + '$ and $y = ' + y2 + '$.' };
  }
  B['2-7-T7'] = { title: 'Quadratic with a linear equation together', items: [
    G('coordinates', function () { var t = lc(); return pairsMC(t.text + 'What are the coordinates of the points?', t.x1, t.y1, t.x2, t.y2, t.why); }),
    G('x-values', function () { var t = lc(); return num(t.text + 'Find the larger $x$ coordinate.', t.x2, t.why); }),
    G('x-values', function () { var t = lc(); return num(t.text + 'Find the smaller $x$ coordinate.', t.x1, t.why); }),
    G('y-values', function () { var t = lc(); return num(t.text + 'Find the $y$ coordinate of the point with the larger $x$.', t.y2, t.why); }),
    G('form-quadratic', function () {
      var t = lc(), b = 2 * t.m * t.c + t.D * t.m, k = t.c * t.c + t.D * t.c - t.N;
      return mc('Put $' + t.line + '$ into $' + t.curve + '$. Which equation do you get?', '$' + quad(t.lead, b, k) + ' = 0$',
        ['$' + quad(t.lead, t.D * t.m, k) + ' = 0$', '$' + quad(t.lead, b, k + 2 * t.N) + ' = 0$', '$' + quad(t.lead, -b, k) + ' = 0$', '$' + quad(1, b, k) + ' = 0$', '$' + quad(t.lead, b + 1, k) + ' = 0$'],
        'Replace $y$ with $(' + lin(t.m, t.c) + ')$, expand every bracket and collect.');
    }),
    G('expand', function () {
      var c = nz(-9, 9);
      while (Math.abs(c) < 3) c = nz(-9, 9);
      return mc('Expand $(' + lin(1, c) + ')^{2}$.', '$' + quad(1, 2 * c, c * c) + '$', ['$' + quad(1, 0, c * c) + '$', '$' + quad(1, c, c * c) + '$', '$' + quad(1, 2 * c, -c * c) + '$', '$' + quad(1, -2 * c, c * c) + '$'],
        'The middle term is $' + poly([[2 * c, 'x']]) + '$.');
    }),
    G('expand', function () {
      var k = rint(2, 6), c = rint(2, 9);
      return mc('Expand $-' + k + '(x + ' + c + ')$.', '$-' + k + 'x - ' + k * c + '$', ['$-' + k + 'x + ' + k * c + '$', '$' + k + 'x - ' + k * c + '$', '$-' + k + 'x + ' + c + '$', '$-' + k + 'x - ' + c + '$'],
        'The $-' + k + '$ multiplies both terms.');
    }),
    G('form-quadratic', function () {
      var r = nz(-6, 6), s = nz(-6, 6), f = rint(2, 5);
      while (r + s === 0) s = nz(-6, 6);
      return mc('Divide every term of $' + quad(f, -f * (r + s), f * r * s) + ' = 0$ by $' + f + '$.', '$' + quad(1, -(r + s), r * s) + ' = 0$',
        ['$' + quad(1, -f * (r + s), f * r * s) + ' = 0$', '$' + quad(1, -(r + s), f * r * s) + ' = 0$', '$' + quad(1, r + s, r * s) + ' = 0$', '$' + quad(1, -(r + s), r * s + 1) + ' = 0$'],
        'Each term is divided by $' + f + '$.');
    }),
    G('y-values', function () {
      var m = nz(-4, 4), c = nz(-6, 6), x = -rint(2, 7);
      return num('A line $y = ' + lin(m, c) + '$ meets a curve at a point where $x = ' + x + '$. Find the $y$ coordinate.', m * x + c, '$y = ' + m + ' \\times ' + br(x) + ' ' + sg(c) + ' = ' + (m * x + c) + '$.');
    }),
    G('coordinates', function () {
      var r = rint(1, 6), s = -rint(1, 6);
      while (r + s === 0) s = -rint(1, 6);
      var m = r + s, c = -r * s;
      return mc('Where does the line $y = ' + lin(m, c) + '$ meet the curve $y = x^{2}$?', twoPts(s, s * s, r, r * r),
        [twoPts(-s, s * s, -r, r * r), twoPts(s, r * r, r, s * s), twoPts(s, -s * s, r, -r * r), twoPts(s, 2 * s, r, 2 * r)],
        '$' + quad(1, -m, -c) + ' = 0$ gives $x = ' + s + '$ or $x = ' + r + '$, and $y = x^{2}$.');
    })
  ] };

  // ================= 2.8 Inequalities =================
  var SIGN = { '<': '\\lt', '>': '\\gt', '<=': '\\leqslant', '>=': '\\geqslant' };
  var FLIP = { '<': '>', '>': '<', '<=': '>=', '>=': '<=' };
  var EQ = { '<': '<=', '>': '>=', '<=': '<', '>=': '>' };
  var OPS = ['<', '>', '<=', '>='];
  function iq(v, op, n) { return '$' + v + ' ' + SIGN[op] + ' ' + sn(n) + '$'; }
  function ineqMC(q, v, op, n, why) {
    return mc(q, iq(v, op, n), [iq(v, FLIP[op], n), iq(v, op, -n), '$' + v + ' = ' + sn(n) + '$', iq(v, FLIP[op], -n), iq(v, EQ[op], n)], why);
  }
  B['2-8-T1'] = { title: 'Solve a linear inequality', items: [
    G('solve', function () {
      var a = rint(2, 8), b = nz(-12, 12), n = nz(-9, 9), op = pick(OPS);
      return ineqMC('Solve $' + lin(a, b) + ' ' + SIGN[op] + ' ' + (a * n + b) + '$.', 'x', op, n, '$' + a + 'x ' + SIGN[op] + ' ' + a * n + '$, so ' + iq('x', op, n) + '.');
    }),
    G('negative-divide', function () {
      var a = rint(2, 8), b = rint(1, 12), n = nz(-9, 9), op = pick(OPS);
      return ineqMC('Solve $' + b + ' - ' + a + 'x ' + SIGN[op] + ' ' + (b - a * n) + '$.', 'x', FLIP[op], n,
        '$-' + a + 'x ' + SIGN[op] + ' ' + (-a * n) + '$. Dividing by a negative turns the sign round: ' + iq('x', FLIP[op], n) + '.');
    }),
    G('both-sides', function () {
      var a = rint(5, 9), c = rint(2, 4), n = nz(-8, 8), b = nz(-9, 9), op = pick(OPS), d = a * n + b - c * n;
      return ineqMC('Solve $' + lin(a, b) + ' ' + SIGN[op] + ' ' + lin(c, d) + '$.', 'x', op, n, '$' + poly([[a - c, 'x']]) + ' ' + SIGN[op] + ' ' + (d - b) + '$, so ' + iq('x', op, n) + '.');
    }),
    G('both-sides', function () {
      var a = rint(2, 4), c = rint(6, 9), n = nz(-8, 8), b = nz(-9, 9), op = pick(OPS), d = a * n + b - c * n;
      return ineqMC('Solve $' + lin(a, b) + ' ' + SIGN[op] + ' ' + lin(c, d) + '$.', 'x', FLIP[op], n,
        '$' + (a - c) + 'x ' + SIGN[op] + ' ' + (d - b) + '$. Divide by $' + (a - c) + '$ and turn the sign: ' + iq('x', FLIP[op], n) + '.');
    }),
    G('brackets', function () {
      var k = rint(2, 6), b = nz(-6, 6), n = nz(-8, 8), op = pick(OPS);
      return ineqMC('Solve $' + k + '(x ' + sg(b) + ') ' + SIGN[op] + ' ' + k * (n + b) + '$.', 'x', op, n, 'Divide by $' + k + '$: $x ' + sg(b) + ' ' + SIGN[op] + ' ' + (n + b) + '$, so ' + iq('x', op, n) + '.');
    }),
    G('fraction', function () {
      var d = rint(2, 6), b = rint(1, 9), m = nz(-6, 9), op = pick(OPS);
      while (m === b) m = nz(-6, 9);
      return ineqMC('Solve $\\frac{x}{' + d + '} + ' + b + ' ' + SIGN[op] + ' ' + m + '$.', 'x', op, d * (m - b), '$\\frac{x}{' + d + '} ' + SIGN[op] + ' ' + (m - b) + '$, then multiply by $' + d + '$.');
    }),
    G('integer-end', function () {
      var a = rint(2, 8), b = rint(1, 12), n = nz(-9, 9);
      return num('Find the smallest integer $x$ with $' + lin(a, b) + ' \\gt ' + (a * n + b) + '$.', n + 1, '$x \\gt ' + n + '$, so the smallest integer is $' + (n + 1) + '$.');
    }),
    G('integer-end', function () {
      var a = rint(2, 8), b = rint(1, 12), n = nz(-9, 9), extra = rint(1, a - 1);
      return num('Find the largest integer $x$ with $' + lin(a, -b) + ' \\lt ' + (a * n - b + extra) + '$.', n, '$x \\lt \\frac{' + (a * n + extra) + '}{' + a + '}$, so the largest integer is $' + n + '$.');
    }),
    { skill: 'negative-divide', kind: 'mcq', q: 'When must you turn the inequality sign round?', options: ['When you multiply or divide by a negative number', 'When you add a negative number', 'When you take away a number', 'When the answer is negative'], answer: 0, why: 'Only multiplying or dividing by a negative turns the sign round.' },
    G('solve', function () {
      var a = pick([2, 4, 6]), n = rint(0, 9) + 0.5, b = rint(1, 9);
      return num('Solve $' + lin(a, b) + ' \\leqslant ' + sn(a * n + b) + '$. The answer is $x \\leqslant k$. Find $k$.', n, '$' + a + 'x \\leqslant ' + sn(a * n) + '$, so $x \\leqslant ' + sn(n) + '$.');
    })
  ] };

  function chain(l, o1, mid, o2, r) { return '$' + sn(l) + ' ' + SIGN[o1] + ' ' + mid + ' ' + SIGN[o2] + ' ' + sn(r) + '$'; }
  function dbl() {
    var a = rint(2, 5), b = nz(-9, 9), lo = rint(-6, 2), hi = lo + rint(2, 6), o1 = pick(['<', '<=']), o2 = pick(['<', '<=']);
    return { a: a, b: b, lo: lo, hi: hi, o1: o1, o2: o2, q: chain(a * lo + b, o1, lin(a, b), o2, a * hi + b),
      why: (b > 0 ? 'Take $' + b + '$ from' : 'Add $' + (-b) + '$ to') + ' all three parts, then divide all three by $' + a + '$: ' + chain(lo, o1, 'x', o2, hi) + '.' };
  }
  B['2-8-T2'] = { title: 'Double-ended inequality', items: [
    G('solve', function () {
      var t = dbl();
      return mc('Solve ' + t.q + '.', chain(t.lo, t.o1, 'x', t.o2, t.hi),
        [chain(t.lo, EQ[t.o1], 'x', EQ[t.o2], t.hi), chain(t.a * t.lo, t.o1, 'x', t.o2, t.a * t.hi), chain(t.lo, t.o1, 'x', t.o2, t.a * t.hi + t.b), chain(t.lo - 1, t.o1, 'x', t.o2, t.hi + 1), chain(t.lo + 1, t.o1, 'x', t.o2, t.hi + 1)], t.why);
    }),
    G('left-end', function () { var t = dbl(); return num('Solve ' + t.q + '. The answer says that $x$ is between $p$ and $q$, with $p \\lt q$. Find $p$.', t.lo, t.why); }),
    G('right-end', function () { var t = dbl(); return num('Solve ' + t.q + '. The answer says that $x$ is between $p$ and $q$, with $p \\lt q$. Find $q$.', t.hi, t.why); }),
    G('solve', function () {
      var d = rint(2, 5), lo = rint(-4, -1), hi = rint(1, 5);
      return mc('Solve ' + chain(lo, '<', '\\frac{x}{' + d + '}', '<=', hi) + '.', chain(d * lo, '<', 'x', '<=', d * hi),
        [chain(d * lo, '<=', 'x', '<', d * hi), chain(lo, '<', 'x', '<=', d * hi), chain(lo - d, '<', 'x', '<=', hi - d), chain(d * lo, '<', 'x', '<=', hi)], 'Multiply all three parts by $' + d + '$.');
    }),
    G('negative', function () {
      var a = rint(2, 4), lo = rint(-5, -1), hi = lo + rint(2, 4), b = rint(1, 9);
      return mc('Solve ' + chain(b - a * hi, '<', b + ' - ' + a + 'x', '<=', b - a * lo) + '.', chain(lo, '<=', 'x', '<', hi),
        [chain(lo, '<', 'x', '<=', hi), chain(-hi, '<', 'x', '<=', -lo), chain(-hi - 1, '<=', 'x', '<', -lo), chain(lo, '<=', 'x', '<=', hi)],
        'Take $' + b + '$ from all parts, then divide by $-' + a + '$ and turn both signs round.');
    }),
    G('number-line', function () {
      var lo = rint(-6, 0), hi = lo + rint(2, 6), f1 = pick([true, false]), f2 = !f1;
      return mc('Which inequality does this number line show?', chain(lo, f1 ? '<=' : '<', 'x', f2 ? '<=' : '<', hi),
        [chain(lo, f2 ? '<=' : '<', 'x', f1 ? '<=' : '<', hi), chain(lo, '<', 'x', '<', hi), chain(lo, '<=', 'x', '<=', hi)], 'A filled circle means the end is in. An open circle means it is out.', { svg: numberLine(lo, f1, hi, f2) });
    }),
    G('one-step', function () {
      var b = rint(2, 9), l = rint(-9, 0), r = l + rint(3, 10);
      return mc('Take $' + b + '$ from all three parts of ' + chain(l, '<=', 'x + ' + b, '<', r) + '. What do you get?', chain(l - b, '<=', 'x', '<', r - b),
        [chain(l, '<=', 'x', '<', r - b), chain(l - b, '<=', 'x', '<', r), chain(l + b, '<=', 'x', '<', r + b), chain(l - b, '<', 'x', '<=', r - b)], 'All three parts change, and the signs stay the same.');
    }),
    G('check-value', function () {
      var t = dbl(), v = t.o2 === '<=' ? t.hi : t.hi - 1;
      return mc('Which value of $x$ satisfies ' + t.q + '?', '$' + v + '$', ['$' + (t.hi + 1) + '$', '$' + (t.lo - 1) + '$', '$' + (t.hi + 3) + '$'], 'The solution is ' + chain(t.lo, t.o1, 'x', t.o2, t.hi) + '.');
    }),
    { skill: 'negative', kind: 'mcq', q: 'You divide all three parts of a double inequality by a negative number. What happens to the signs?', options: ['Both signs turn round', 'Only the first sign turns round', 'Only the second sign turns round', 'Nothing changes'], answer: 0, why: 'Dividing by a negative turns every inequality sign round.' },
    G('left-end', function () {
      var a = pick([2, 4]), lo = rint(-9, 9) / 2, hi = lo + rint(2, 4);
      return num('Solve ' + chain(a * lo, '<=', a + 'x', '<', a * hi) + '. What is the smallest value that $x$ can take?', lo, 'Divide all three parts by $' + a + '$: ' + chain(lo, '<=', 'x', '<', hi) + '.');
    })
  ] };

  function range() {
    var lo = rint(-5, 1), hi = lo + rint(3, 6), o1 = pick(['<', '<=']), o2 = pick(['<', '<=']), list = [], n;
    for (n = lo; n <= hi; n++) if (!(n === lo && o1 === '<') && !(n === hi && o2 === '<')) list.push(n);
    return { lo: lo, hi: hi, list: list, q: chain(lo, o1, 'n', o2, hi), o1: o1, o2: o2 };
  }
  function L(a) { return '$' + a.join(', ') + '$'; }
  function seq(p, q) { var r = [], i; for (i = p; i <= q; i++) r.push(i); return r; }
  function scaled(t) { var a = rint(2, 4), b = nz(-7, 7); return chain(a * t.lo + b, t.o1, lin(a, b).replace('x', 'n'), t.o2, a * t.hi + b); }
  B['2-8-T3'] = { title: 'List the integer values that fit', items: [
    G('list', function () {
      var t = range(), a = t.lo, b = t.hi;
      return mc('$n$ is an integer and ' + t.q + '. Which list gives all the values of $n$?', L(t.list),
        [L(seq(a, b)), L(seq(a + 1, b - 1)), L(seq(a, b - 1)), L(seq(a + 1, b)), L(t.list.filter(function (v) { return v !== 0; }))],
        'Check each end: $\\leqslant$ keeps the number and $\\lt$ leaves it out.');
    }),
    G('count', function () { var t = range(); return num('$n$ is an integer and ' + t.q + '. How many values can $n$ take?', t.list.length, 'The values are ' + L(t.list) + '.'); }),
    G('ends', function () { var t = range(); return num('$n$ is an integer and ' + t.q + '. Find the smallest value of $n$.', t.list[0], 'The values are ' + L(t.list) + '.'); }),
    G('ends', function () { var t = range(); return num('$n$ is an integer and ' + t.q + '. Find the largest value of $n$.', t.list[t.list.length - 1], 'The values are ' + L(t.list) + '.'); }),
    G('solve-first', function () {
      var t = range();
      return num('$n$ is an integer and ' + scaled(t) + '. How many values can $n$ take?', t.list.length, 'Solve first: ' + t.q + '. The values are ' + L(t.list) + '.');
    }),
    G('solve-first', function () {
      var t = range();
      return num('$n$ is an integer and ' + scaled(t) + '. Find the sum of all the values of $n$.', t.list.reduce(function (s, v) { return s + v; }, 0),
        'Solve first: ' + t.q + '. The values are ' + L(t.list) + '.');
    }),
    G('decimal-end', function () {
      var lo = -rint(1, 5) - 0.5, hi = rint(1, 5) + 0.5, list = seq(Math.ceil(lo), Math.floor(hi));
      return num('$n$ is an integer and ' + chain(lo, '<', 'n', '<', hi) + '. How many values can $n$ take?', list.length, 'The values are ' + L(list) + '.');
    }),
    G('decimal-end', function () {
      var a = rint(2, 6), m = rint(2, 9), extra = rint(1, a - 1);
      return num('Find the largest integer $t$ with $' + a + 't \\leqslant ' + (a * m + extra) + '$.', m, '$t \\leqslant \\frac{' + (a * m + extra) + '}{' + a + '}$, so the largest integer is $' + m + '$.');
    }),
    G('count', function () {
      var k = rint(2, 6), N = k * k + rint(1, 2 * k);
      return num('$n$ is an integer and $n^{2} \\lt ' + N + '$. How many values can $n$ take?', 2 * k + 1, '$n$ can be any integer from $-' + k + '$ to $' + k + '$, including $0$.');
    }),
    { skill: 'list', kind: 'mcq', q: 'Which of these is NOT an integer?', options: ['$0.5$', '$0$', '$-3$', '$12$'], answer: 0, why: 'Integers are whole numbers, including zero and negative numbers.' }
  ] };

  function readOne(v, q) {
    var a = rint(-6, 6), op = pick(OPS), fill = op.length === 2, dir = op.charAt(0) === '>' ? 1 : -1;
    return mc(q, iq(v, op, a), [iq(v, EQ[op], a), iq(v, FLIP[op], a), iq(v, EQ[FLIP[op]], a)],
      (fill ? 'The circle is filled, so $' + a + '$ is included.' : 'The circle is empty, so $' + a + '$ is not included.') + ' The arrow points ' + (dir > 0 ? 'right (greater).' : 'left (less).'), { svg: numberLine(a, fill, null, false, dir) });
  }
  B['2-8-T4'] = { title: 'Show an inequality on a number line', items: [
    G('read-one', function () { return readOne('x', 'Which inequality does this number line show?'); }),
    G('read-one', function () { return readOne('y', 'Write down the inequality for $y$ shown on the number line.'); }),
    G('read-two', function () {
      var lo = rint(-7, 1), hi = lo + rint(2, 6), o1 = pick(['<', '<=']), o2 = pick(['<', '<=']);
      return mc('Which inequality does this number line show?', chain(lo, o1, 'x', o2, hi), [chain(lo, EQ[o1], 'x', o2, hi), chain(lo, o1, 'x', EQ[o2], hi), chain(lo, EQ[o1], 'x', EQ[o2], hi)],
        'Read each circle: filled means $\\leqslant$, empty means $\\lt$.', { svg: numberLine(lo, o1 === '<=', hi, o2 === '<=') });
    }),
    G('read-two', function () {
      var lo = rint(-7, 1), hi = lo + rint(3, 6), o1 = pick(['<', '<=']), o2 = pick(['<', '<=']);
      var count = hi - lo - 1 + (o1 === '<=' ? 1 : 0) + (o2 === '<=' ? 1 : 0);
      return num('The number line shows an inequality for an integer $n$. How many values can $n$ take?', count, 'The line shows ' + chain(lo, o1, 'n', o2, hi) + '.', { svg: numberLine(lo, o1 === '<=', hi, o2 === '<=') });
    }),
    G('draw', function () {
      var op = pick(OPS), a = rint(-6, 6), c = op.length === 2 ? 'A filled circle' : 'An empty circle', o = op.length === 2 ? 'An empty circle' : 'A filled circle';
      var d = op.charAt(0) === '>' ? 'right' : 'left', e = d === 'right' ? 'left' : 'right';
      return mc('How do you show ' + iq('x', op, a) + ' on a number line?', c + ' at $' + a + '$ and an arrow to the ' + d,
        [o + ' at $' + a + '$ and an arrow to the ' + d, c + ' at $' + a + '$ and an arrow to the ' + e, o + ' at $' + a + '$ and an arrow to the ' + e], '$\\leqslant$ and $\\geqslant$ need a filled circle. Greater goes right and less goes left.');
    }),
    G('draw', function () {
      var lo = rint(-6, 0), hi = lo + rint(2, 6), o1 = pick(['<', '<=']), o2 = o1 === '<' ? '<=' : '<';
      function d(a, b) { return (a ? 'Filled' : 'Empty') + ' circle at $' + lo + '$, ' + (b ? 'filled' : 'empty') + ' circle at $' + hi + '$, joined by a line'; }
      var f1 = o1 === '<=', f2 = o2 === '<=';
      return mc('How do you show ' + chain(lo, o1, 'x', o2, hi) + ' on a number line?', d(f1, f2), [d(f2, f1), d(true, true), d(false, false)], 'Use a filled circle for $\\leqslant$ and an empty circle for $\\lt$.');
    }),
    G('circle', function () {
      var op = pick(OPS), a = rint(-9, 9), fill = op.length === 2;
      return mc('What circle do you draw at $' + a + '$ for ' + iq('x', op, a) + '?', fill ? 'A filled circle' : 'An empty circle',
        [fill ? 'An empty circle' : 'A filled circle', 'No circle', 'Two circles'], fill ? '$' + a + '$ is included.' : '$' + a + '$ is not included.');
    }),
    { skill: 'circle', kind: 'multi', q: 'Which signs need a filled circle on a number line?', options: ['$\\leqslant$', '$\\geqslant$', '$\\lt$', '$\\gt$'], answers: [0, 1], why: 'Signs with a line underneath include the number.' },
    G('solve-then-draw', function () {
      var a = rint(2, 5), n = rint(-6, 6), b = rint(1, 9), op = pick(OPS);
      return num('You show the solution of $' + lin(a, b) + ' ' + SIGN[op] + ' ' + (a * n + b) + '$ on a number line. At what number do you draw the circle?', n, 'Solving gives ' + iq('x', op, n) + ', so the circle is at $' + n + '$.');
    }),
    G('read-two', function () {
      var lo = rint(-6, 0), hi = lo + rint(3, 6);
      return mc('Look at the number line. Which value is NOT included?', '$' + hi + '$', ['$' + lo + '$', '$' + (lo + 1) + '$', '$' + (hi - 1) + '$'], 'The circle at $' + hi + '$ is empty, so $' + hi + '$ is not included.', { svg: numberLine(lo, true, hi, false) });
    })
  ] };

  // region R: y >= b, x <= a, y <= x + c  (a triangle)
  function region() {
    var a, b, c;
    do { b = rint(1, 3); a = rint(5, 8); c = rint(0, 2); } while (a + c - b < 4 || a + c > 10 || b - c < 0);
    var line = c === 0 ? 'x' : 'x + ' + c;
    return { a: a, b: b, c: c, line: line, q: '$y \\geqslant ' + b + '$, $x \\leqslant ' + a + '$ and $y \\leqslant ' + line + '$',
      svg: grid({ x0: 0, x1: 10, y0: 0, y1: 10, curves: [{ f: function () { return b; } }, { f: function (u) { return u + c; } }], vlines: [a],
        poly: [[b - c, b], [a, b], [a, a + c]], labels: [[(2 * a + b - c) / 3, (2 * b + a + c) / 3, 'R']] }) };
  }
  B['2-8-T5'] = { title: 'Draw a line, then shade a region', items: [
    G('name-region', function () {
      var t = region(), g = '\\geqslant', l = '\\leqslant';
      function s(o1, o2, o3) { return '$y ' + o1 + ' ' + t.b + '$, $x ' + o2 + ' ' + t.a + '$, $y ' + o3 + ' ' + t.line + '$'; }
      return mc('Which three inequalities describe the shaded region R?', s(g, l, l), [s(g, l, g), s(l, l, l), s(g, g, l), s(l, g, g)], 'R is above $y = ' + t.b + '$, left of $x = ' + t.a + '$ and below $y = ' + t.line + '$.', { svg: t.svg });
    }),
    G('point-in-region', function () {
      var t = region(), x = t.a - 1, y = t.b + 1;
      return mc('R is given by ' + t.q + '. Which point is in R?', '$' + pt(x, y) + '$', ['$' + pt(t.a + 1, y) + '$', '$' + pt(x, t.b - 1) + '$', '$' + pt(x, x + t.c + 1) + '$'],
        '$' + pt(x, y) + '$ makes all three inequalities true.', { svg: t.svg });
    }),
    G('point-in-region', function () {
      var t = region(), good = pick([[t.a, t.b], [t.a - 1, t.b], [t.a, t.b + 2], [t.a - 1, t.b + 1]]);
      return mc('Which point satisfies all of ' + t.q + '?', '$' + pt(good[0], good[1]) + '$', ['$' + pt(t.b, t.a + 3) + '$', '$' + pt(t.a + 2, t.b + 1) + '$', '$' + pt(t.a - 1, t.b - 1) + '$'],
        'Test the point in each inequality. All three must be true.');
    }),
    G('count-points', function () {
      var b = rint(1, 3), a = b + rint(2, 4), count = 0, x, y;
      for (x = 0; x <= a; x++) for (y = b; y <= x; y++) count++;
      return num('$x$ and $y$ are integers. $y \\geqslant ' + b + '$, $x \\leqslant ' + a + '$ and $y \\leqslant x$. How many points $(x, y)$ fit?', count,
        'For $x$ from $' + b + '$ to $' + a + '$ there are $1, 2, \\ldots, ' + (a - b + 1) + '$ values of $y$, so the total is $' + count + '$.');
    }),
    G('corner-values', function () {
      var t = region();
      return num('R is the shaded region, with its edges included. Find the greatest value of $y$ in R.', t.a + t.c,
        'The top corner is where $x = ' + t.a + '$ meets $y = ' + t.line + '$, so $y = ' + (t.a + t.c) + '$.', { svg: t.svg });
    }),
    G('corner-values', function () {
      var t = region();
      return num('R is the shaded region, with its edges included. Find the smallest value of $x$ in R.', t.b - t.c,
        'The left corner is where $y = ' + t.b + '$ meets $y = ' + t.line + '$, so $x = ' + (t.b - t.c) + '$.', { svg: t.svg });
    }),
    G('draw-lines', function () {
      var a = rint(2, 9), v = pick(['x', 'y']), up = 'A line going straight up, through $' + pt(a, 0) + '$', flat = 'A flat line, through $' + pt(0, a) + '$';
      return mc('What does the line $' + v + ' = ' + a + '$ look like?', v === 'x' ? up : flat, [v === 'x' ? flat : up, 'A sloping line through the origin', 'A single point'], 'Every point on it has $' + v + ' = ' + a + '$.');
    }),
    G('draw-lines', function () {
      var m = pick([1, 2, 3]), c = nz(-4, 4), x = rint(2, 6);
      return num('To draw the boundary $y = ' + lin(m, c) + '$ you make a table. What is $y$ when $x = ' + x + '$?', m * x + c, '$y = ' + m + ' \\times ' + x + ' ' + sg(c) + ' = ' + (m * x + c) + '$.');
    }),
    G('which-side', function () {
      var c = rint(1, 3), x = rint(3, 6), y = rint(0, x);
      return mc('You want the region $y \\leqslant x + ' + c + '$. You test the point $' + pt(x, y) + '$. What do you learn?', 'It is on the side you want', ['It is on the wrong side', 'It is on the line $y = x + ' + c + '$', 'It is above the line'],
        '$' + y + ' \\leqslant ' + (x + c) + '$ is true, so this side fits.');
    }),
    { skill: 'which-side', kind: 'mcq', q: 'Which side of the line $y = 2$ fits $y \\geqslant 2$?', options: ['Above the line, including the line', 'Below the line, including the line', 'To the right of the line', 'To the left of the line'], answer: 0, why: '$y$ is the height, so bigger values of $y$ are higher up.' }
  ] };
})();
