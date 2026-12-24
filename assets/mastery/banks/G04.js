/* Group G04 mastery bank: algebraic manipulation, formulae, linear equations, direct proportion. Original questions, not copied from past papers. */
(function () {
  'use strict';
  var B = window.MASTERY_BANKS = window.MASTERY_BANKS || {};
  var R = window.Mastery;
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function rint(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
  function nz(lo, hi) { var n = 0; while (n === 0) n = rint(lo, hi); return n; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function M(s) { return '$' + s + '$'; }
  /* sum of terms: [[coefficient, letters], ...], e.g. [[1,'x^{2}'],[-3,'x'],[2,'']] */
  function S(list) {
    var out = '', i, c, v, body;
    for (i = 0; i < list.length; i++) {
      c = list[i][0]; v = list[i][1];
      if (c === 0) continue;
      body = (Math.abs(c) === 1 && v !== '') ? v : Math.abs(c) + v;
      if (out === '') out = (c < 0 ? '-' : '') + body;
      else out += (c < 0 ? ' - ' : ' + ') + body;
    }
    return out === '' ? '0' : out;
  }
  function L(a, b, v) { return S([[a, v || 'x'], [b, '']]); }
  function Q(a, b, c, v) { v = v || 'x'; return S([[a, v + '^{2}'], [b, v], [c, '']]); }
  function C(a, b, c, d) { return S([[a, 'x^{3}'], [b, 'x^{2}'], [c, 'x'], [d, '']]); }
  function P(a, b, v) { return '(' + L(a, b, v) + ')'; }
  function sg(n) { return n < 0 ? '- ' + (-n) : '+ ' + n; }
  function par(n) { return n < 0 ? '(' + n + ')' : '' + n; }
  function K(k) { return k === 1 ? '' : (k === -1 ? '-' : '' + k); }
  function pw(v, n) { return n === 0 ? '' : (n === 1 ? v : v + '^{' + n + '}'); }
  function fr(n, d) {
    var g = gcd(n, d); n /= g; d /= g;
    if (d < 0) { n = -n; d = -d; }
    if (d === 1) return '' + n;
    return (n < 0 ? '-' : '') + '\\frac{' + Math.abs(n) + '}{' + d + '}';
  }
  function F(a, b) { return '\\frac{' + a + '}{' + b + '}'; }
  function mc(q, right, wrongs, why) {
    var o = [right], i;
    for (i = 0; i < wrongs.length && o.length < 4; i++) if (o.indexOf(wrongs[i]) < 0) o.push(wrongs[i]);
    return { kind: 'mcq', q: q, options: o, answer: 0, why: why };
  }
  function nm(q, ans, why) { return { kind: 'num', q: q, answer: ans, tol: 1e-9, unit: '', display: M(String(ans)), why: why }; }
  function G(skill, fn) { return { skill: skill, gen: fn }; }
  function fix(skill, o) { o.skill = skill; return o; }

  /* ---------- shared generators ---------- */
  function idxPower() {
    var k = rint(2, 5), a = rint(2, 6), n = pick([2, 3]);
    var c = Math.pow(k, n);
    return mc('Simplify ' + M('(' + k + 'e^{' + a + '})^{' + n + '}'), M(c + 'e^{' + a * n + '}'),
      [M(k + 'e^{' + a * n + '}'), M(c + 'e^{' + (a + n) + '}'), M(k * n + 'e^{' + a * n + '}'), M(c + 'e^{' + a + '}'), M(c + 'e^{' + (a * n + n) + '}')],
      'Power the number and the letter: ' + M(k + '^{' + n + '} = ' + c) + ' and ' + M(a + ' \\times ' + n + ' = ' + a * n) + '.');
  }
  function twoBrackets() {
    var a = rint(3, 6), b = rint(1, 7), c = rint(2, a - 1), d = rint(2, 7), v = 'c';
    var x = a - c, y = -a * b + c * d;
    return mc('Expand and simplify ' + M(a + P(1, -b, v) + ' - ' + c + P(1, -d, v)), M(L(x, y, v)),
      [M(L(x, -a * b - c * d, v)), M(L(a + c, -a * b - c * d, v)), M(L(x, -b + d, v)), M(L(x, a * b - c * d, v))],
      'Expand: ' + M(S([[a, v], [-a * b, ''], [-c, v], [c * d, '']])) + '. The minus changes both signs. Then collect.');
  }
  function hcf() {
    var k = rint(2, 7), a = rint(2, 5), b = nz(-7, 7);
    while (gcd(a, b) !== 1) b = nz(-7, 7);
    return mc('Factorise fully ' + M(S([[k * a, 'y^{2}'], [k * b, 'y']])), M(k + 'y' + P(a, b, 'y')),
      [M(k + P(a, b, 'y')), M('y' + P(k * a, k * b, 'y')), M(k + 'y' + P(a, k * b, 'y')), M(k + 'y' + P(a, -b, 'y'))],
      'The largest shared factor is ' + M(k + 'y') + '. Expand your answer to check.');
  }
  function quadFactor() {
    var p = nz(-8, 8), q = nz(-8, 8);
    while (p + q === 0 || p === q) q = nz(-8, 8);
    function br(s, t) { return M(P(1, s) + P(1, t)); }
    return mc('Factorise ' + M(Q(1, p + q, p * q)), br(p, q), [br(-p, -q), br(p, -q), br(-p, q)],
      'The two numbers multiply to ' + M(p * q) + ' and add to ' + M(p + q) + ': they are ' + M(p) + ' and ' + M(q) + '.');
  }

  /* ---------- 2-2-T5 ---------- */
  B['2-2-T5'] = { title: 'Algebra warm-up - long (6 to 11 marks)', items: [
    G('index-laws', idxPower),
    G('index-laws', function () {
      var a = rint(2, 6), b = rint(2, 6), c = rint(2, a + b - 2);
      return nm('Simplify ' + M(F('m^{' + a + '} \\times m^{' + b + '}', 'm^{' + c + '}')) + ' to ' + M('m^{n}') + '. What is ' + M('n') + '?', a + b - c,
        'Add the powers when you multiply, take away when you divide: ' + M(a + ' + ' + b + ' - ' + c + ' = ' + (a + b - c)) + '.');
    }),
    G('expand', twoBrackets),
    G('expand', function () {
      var a = rint(1, 7), b = rint(1, 7);
      while (a === b) b = rint(1, 7);
      return mc('Expand and simplify ' + M(P(1, a) + P(1, -b)), M(Q(1, a - b, -a * b)),
        [M(Q(1, b - a, -a * b)), M(Q(1, a - b, a * b)), M(S([[1, 'x^{2}'], [-a * b, '']]))],
        'Four products: ' + M(S([[1, 'x^{2}'], [-b, 'x'], [a, 'x'], [-a * b, '']])) + '. Then collect.');
    }),
    G('factorise', hcf),
    G('factorise', quadFactor),
    G('solve', function () {
      var x = nz(-6, 9), a = rint(3, 7), b = nz(-6, 6), c = rint(1, a - 1), d = a * (x + b) - c * x;
      return nm('Solve ' + M(a + P(1, b) + ' = ' + L(c, d)) + '. Give the value of ' + M('x') + '.', x,
        'Expand: ' + M(L(a, a * b) + ' = ' + L(c, d)) + ', so ' + M(K(a - c) + 'x = ' + (d - a * b)) + ' and ' + M('x = ' + x) + '.');
    }),
    G('powers-zero', function () {
      var k = rint(3, 9), c = rint(2, 9);
      return nm('Work out ' + M('(' + k + 'p)^{0} + ' + c) + ' where ' + M('p') + ' is not zero.', 1 + c,
        'Anything (not zero) to the power 0 is 1, so the answer is ' + M('1 + ' + c + ' = ' + (1 + c)) + '.');
    }),
    fix('check', mc('You want to check that you factorised correctly. What is the best check?', 'Expand your answer and see if you get the question back',
      ['Factorise your answer again', 'Add the two brackets together', 'Make the letter equal to the marks'], 'Expanding undoes factorising.')),
    fix('sign-trap', mc('Which line is correct?', M('-2(c - 4) = -2c + 8'), [M('-2(c - 4) = -2c - 8'), M('-2(c - 4) = -2c - 4'), M('-2(c - 4) = 2c - 8')],
      'The ' + M('-2') + ' multiplies both terms, and ' + M('-2 \\times -4 = 8') + '.'))
  ] };

  /* ---------- 2-2-T6 ---------- */
  function three() {
    var a = nz(-5, 5), b = nz(-5, 5), c = nz(-4, 4);
    while (a + b === 0) b = nz(-5, 5);
    var p = a + b, q = a * b;
    return { a: a, b: b, c: c, p: p, q: q, c2: p + c, c1: q + p * c, c0: q * c, txt: M(P(1, a) + P(1, b) + P(1, c)) };
  }
  B['2-2-T6'] = { title: 'Expand and simplify three brackets', items: [
    G('full-expand', function () {
      var t = three();
      return mc('Expand and simplify ' + t.txt, M(C(1, t.c2, t.c1, t.c0)),
        [M(C(1, t.c2, t.c1, -t.c0)), M(C(1, -t.c2, t.c1, t.c0)), M(C(1, t.c2, t.q, t.c0)), M(C(1, t.c2, t.c1 + 2, t.c0))],
        'First ' + M(P(1, t.a) + P(1, t.b) + ' = ' + Q(1, t.p, t.q)) + '. Then multiply by ' + M(P(1, t.c)) + ' and collect.');
    }),
    G('first-pair', function () {
      var t = three();
      return mc('To expand ' + t.txt + ', first expand ' + M(P(1, t.a) + P(1, t.b)) + '. What do you get?', M(Q(1, t.p, t.q)),
        [M(Q(1, t.p, -t.q)), M(Q(1, -t.p, t.q)), M(Q(1, t.p + 1, t.q)), M(Q(1, t.q, t.p))],
        'Multiply every term by every term, then add the two ' + M('x') + ' terms.');
    }),
    G('coefficient', function () {
      var t = three();
      return nm('Expand ' + t.txt + '. What is the coefficient (number in front) of ' + M('x^{2}') + '?', t.c2,
        'The coefficient is the sum of the three numbers: ' + M(par(t.a) + ' + ' + par(t.b) + ' + ' + par(t.c) + ' = ' + t.c2) + '.');
    }),
    G('coefficient', function () {
      var t = three();
      return nm('Expand ' + t.txt + '. What is the coefficient of ' + M('x') + '?', t.c1,
        M(P(1, t.a) + P(1, t.b) + ' = ' + Q(1, t.p, t.q)) + '. The ' + M('x') + ' terms are ' + M(t.q === 1 ? 'x' : par(t.q) + 'x') + ' and ' + M((t.p === 1 ? 'x' : (t.p === 0 ? '0' : par(t.p) + 'x')) + ' \\times ' + par(t.c)) + ', giving ' + M(t.c1) + '.');
    }),
    G('constant', function () {
      var t = three();
      return nm('Expand ' + t.txt + '. What is the number term (with no ' + M('x') + ')?', t.c0,
        'Multiply the three numbers: ' + M(par(t.a) + ' \\times ' + par(t.b) + ' \\times ' + par(t.c) + ' = ' + t.c0) + '.');
    }),
    G('check', function () {
      var t = three();
      return nm('You check your expansion of ' + t.txt + ' by putting ' + M('x = 1') + '. What number should you get?', (1 + t.a) * (1 + t.b) * (1 + t.c),
        M(par(1 + t.a) + ' \\times ' + par(1 + t.b) + ' \\times ' + par(1 + t.c) + ' = ' + (1 + t.a) * (1 + t.b) * (1 + t.c)) + '.');
    }),
    G('squared-bracket', function () {
      var k = rint(2, 4), a = rint(2, 3), b = nz(-5, 5);
      var x3 = k * a * a, x2 = 2 * k * a * b, x1 = k * b * b;
      return mc('Expand and simplify ' + M(k + 'x' + P(a, b) + '^{2}'), M(C(x3, x2, x1, 0)),
        [M(C(x3, 0, x1, 0)), M(C(x3, x2 / 2, x1, 0)), M(C(x3, -x2, x1, 0)), M(C(k * a, x2, x1, 0))],
        M(P(a, b) + '^{2} = ' + Q(a * a, 2 * a * b, b * b)) + '. Then multiply each term by ' + M(k + 'x') + '.');
    }),
    G('front-term', function () {
      var k = rint(2, 5), a = nz(-6, 6), b = nz(-6, 6);
      while (a + b === 0) b = nz(-6, 6);
      return mc('Expand and simplify ' + M(k + 'x' + P(1, a) + P(1, b)), M(C(k, k * (a + b), k * a * b, 0)),
        [M(C(k, a + b, a * b, 0)), M(C(1, a + b, k * a * b, 0)), M(C(k, -k * (a + b), k * a * b, 0)), M(C(k, k * (a + b), -k * a * b, 0))],
        'Expand the brackets to ' + M(Q(1, a + b, a * b)) + ', then multiply every term by ' + M(k + 'x') + '.');
    }),
    fix('product-count', nm('You multiply ' + M('(x^{2} + 5x + 6)(x + 2)') + '. How many products must you write before you collect like terms?', 6,
      'Three terms times two terms gives ' + M('3 \\times 2 = 6') + ' products.')),
    fix('squared-bracket', mc('Which is the same as ' + M('(2x - 5)^{2}') + '?', M('4x^{2} - 20x + 25'), [M('4x^{2} + 25'), M('4x^{2} - 25'), M('4x^{2} - 10x + 25')],
      'Write two brackets: ' + M('(2x - 5)(2x - 5)') + '. The middle terms are ' + M('-10x - 10x') + '.'))
  ] };

  /* ---------- 2-2-T7 ---------- */
  B['2-2-T7'] = { title: 'Difference of two squares', items: [
    G('basic', function () {
      var n = rint(2, 12), v = pick(['a', 'x', 'y', 'm']);
      return mc('Factorise ' + M(v + '^{2} - ' + n * n), M('(' + v + ' + ' + n + ')(' + v + ' - ' + n + ')'),
        [M('(' + v + ' - ' + n + ')^{2}'), M('(' + v + ' + ' + n + ')^{2}'), M('(' + v + ' + ' + n * n + ')(' + v + ' - 1)')],
        'The square roots are ' + M(v) + ' and ' + M(n) + ': write one plus bracket and one minus bracket.');
    }),
    G('two-letters', function () {
      var a = rint(2, 7), b = rint(2, 9);
      while (gcd(a, b) !== 1) b = rint(2, 9);
      function br(x, y) { return M('(' + x + 'c + ' + y + 'd)(' + x + 'c - ' + y + 'd)'); }
      return mc('Factorise ' + M(a * a + 'c^{2} - ' + b * b + 'd^{2}'), br(a, b),
        [br(a * a, b * b), M('(' + a + 'c - ' + b + 'd)^{2}'), br(b, a)],
        'The square roots are ' + M(a + 'c') + ' and ' + M(b + 'd') + '.');
    }),
    G('common-factor', function () {
      var k = pick([2, 3, 5, 7]), n = rint(2, 9);
      return mc('Factorise fully ' + M(k + 'e^{2} - ' + k * n * n), M(k + '(e + ' + n + ')(e - ' + n + ')'),
        [M(k + '(e - ' + n + ')^{2}'), M('(e + ' + n + ')(e - ' + n + ')'), M(k + '(e^{2} - ' + k * n * n + ')'), M('(' + k + 'e + ' + n + ')(e - ' + n + ')')],
        'Take out ' + M(k) + ' first: ' + M(k + '(e^{2} - ' + n * n + ')') + '. Then use two squares.');
    }),
    G('even-power', function () {
      var a = rint(2, 9), p = pick([4, 6, 8]), h = p / 2;
      return mc('Factorise ' + M('x^{' + p + '} - ' + a * a), M('(x^{' + h + '} + ' + a + ')(x^{' + h + '} - ' + a + ')'),
        [M('(x^{' + h + '} - ' + a + ')^{2}'), M('(x^{' + (p - 2) + '} + ' + a + ')(x^{2} - ' + a + ')'), M('(x^{' + p + '} + ' + a + ')(x - ' + a + ')'), M('(x^{' + h + '} + ' + a * a + ')(x^{' + h + '} - 1)')],
        'The square root of ' + M('x^{' + p + '}') + ' is ' + M('x^{' + h + '}') + ': halve the power.');
    }),
    G('number-work', function () {
      var a = rint(51, 99), b = rint(1, 9);
      return nm('Use two squares to work out ' + M(a + '^{2} - ' + (a - b) + '^{2}') + '.', b * (2 * a - b),
        M('(' + a + ' + ' + (a - b) + ')(' + a + ' - ' + (a - b) + ') = ' + (2 * a - b) + ' \\times ' + b + ' = ' + b * (2 * a - b)) + '.');
    }),
    G('find-constant', function () {
      var a = rint(2, 9), b = rint(2, 12);
      return nm(M(a * a + 'x^{2} - ' + b * b + ' = (' + a + 'x + k)(' + a + 'x - k)') + '. Find the positive value of ' + M('k') + '.', b,
        M('k') + ' is the square root of ' + M(b * b) + ', which is ' + M(b) + '.');
    }),
    G('cancel', function () {
      var n = rint(2, 9);
      return mc('Simplify fully ' + M(F('x^{2} - ' + n * n, 'x + ' + n)), M('x - ' + n), [M('x + ' + n), M('x - ' + n * n), M(F('x - ' + n, 'x + ' + n))],
        'The top is ' + M('(x + ' + n + ')(x - ' + n + ')') + '. Cancel ' + M('(x + ' + n + ')') + '.');
    }),
    G('cancel', function () {
      var n = rint(2, 9), k = rint(2, 5);
      var mid = 1 - k * n;
      return mc('Simplify fully ' + M(F(Q(k, mid, -n), 'x^{2} - ' + n * n)), M(F(L(k, 1), 'x + ' + n)),
        [M(F(L(k, -1), 'x + ' + n)), M(F(L(k, 1), 'x - ' + n)), M(F(L(1, k), 'x + ' + n))],
        'Top: ' + M(P(k, 1) + P(1, -n)) + '. Bottom: ' + M(P(1, n) + P(1, -n)) + '. Cancel ' + M(P(1, -n)) + '.');
    }),
    fix('spot-shape', mc('Which one is a difference of two squares?', M('4y^{2} - 49'), [M('4y^{2} + 49'), M('4y^{2} - 48'), M('4y^{2} - 49y')],
      'You need two squares with a minus between them: ' + M('(2y)^{2} - 7^{2}') + '.')),
    fix('trap', mc('Which statement is true?', M('x^{2} - 25 = (x + 5)(x - 5)'), [M('x^{2} - 25 = (x - 5)^{2}'), M('x^{2} + 25 = (x + 5)(x - 5)'), M('x^{2} - 25 = (x - 25)(x + 1)')],
      'Expand ' + M('(x + 5)(x - 5)') + ': the middle terms cancel.'))
  ] };

  /* ---------- 2-2-T8 ---------- */
  B['2-2-T8'] = { title: 'Fractional, negative and zero indices', items: [
    G('zero', function () {
      var a = rint(2, 9), b = rint(2, 9);
      return nm('Work out ' + M('(' + a + 'x^{2} + ' + b + ')^{0}') + '.', 1, 'Anything (not zero) to the power 0 is 1.');
    }),
    G('negative-number', function () {
      var p = pick([[2, 1], [2, 2], [2, 3], [4, 1], [4, 2], [5, 1], [5, 2], [2, 4], [10, 2], [8, 1]]), v = Math.pow(p[0], p[1]);
      return nm('Work out ' + M(p[0] + '^{-' + p[1] + '}') + ' as a decimal.', 1 / v,
        M(p[0] + '^{-' + p[1] + '} = ' + F(1, v) + ' = ' + 1 / v) + '. A minus power means one over.');
    }),
    G('fraction-number', function () {
      var p = pick([[8, 3, 2], [27, 3, 2], [64, 3, 2], [16, 4, 3], [81, 4, 3], [32, 5, 2], [32, 5, 3], [125, 3, 2], [25, 2, 3], [49, 2, 3], [1000, 3, 2]]);
      var r = Math.round(Math.pow(p[0], 1 / p[1])), v = Math.pow(r, p[2]);
      return nm('Work out ' + M(p[0] + '^{' + F(p[2], p[1]) + '}') + '.', v,
        'Root first: the ' + (p[1] === 2 ? 'square root' : p[1] === 3 ? 'cube root' : 'root number ' + p[1]) + ' of ' + M(p[0]) + ' is ' + M(r) + '. Then ' + M(r + '^{' + p[2] + '} = ' + v) + '.');
    }),
    G('flip-fraction', function () {
      var a = rint(2, 5), b = rint(a + 1, 9), n = pick([2, 3]);
      while (gcd(a, b) !== 1) b = rint(a + 1, 9);
      var x = Math.pow(a, n), y = Math.pow(b, n);
      return mc('Work out ' + M('\\left(' + F(a, b) + '\\right)^{-' + n + '}'), M(F(y, x)), [M(F(x, y)), M('-' + F(x, y)), M('-' + F(y, x))],
        'A minus power flips the fraction: ' + M('\\left(' + F(b, a) + '\\right)^{' + n + '} = ' + F(y, x)) + '.');
    }),
    G('fraction-algebra', function () {
      var t = pick([[8, 3, 2], [27, 3, 2], [64, 3, 2], [125, 3, 2], [16, 4, 3], [81, 4, 3]]);
      var n = t[1], m = t[2], r = Math.round(Math.pow(t[0], 1 / n)), i = rint(2, 4), j = rint(1, 4), v = Math.pow(r, m);
      return mc('Simplify fully ' + M('(' + t[0] + 'p^{' + i * n + '}q^{' + j * n + '})^{' + F(m, n) + '}'), M(v + 'p^{' + i * m + '}q^{' + j * m + '}'),
        [M(t[0] + 'p^{' + i * m + '}q^{' + j * m + '}'), M(v + 'p^{' + i * n + '}q^{' + j * n + '}'), M(r + 'p^{' + i + '}' + pw('q', j)), M(v + 'p^{' + (i * n + m) + '}q^{' + (j * n + m) + '}')],
        'Root everything, then power ' + M(m) + ': the number is ' + M(r + '^{' + m + '} = ' + v) + ', and each index is times ' + M(F(m, n)) + '.');
    }),
    G('negative-fraction-algebra', function () {
      var t = pick([[16, 4], [81, 4], [256, 4], [8, 3], [27, 3], [64, 3]]), n = t[1], r = Math.round(Math.pow(t[0], 1 / n)), i = rint(2, 5);
      return mc('Simplify fully ' + M('(' + t[0] + 'x^{' + i * n + '})^{-' + F(1, n) + '}'), M(F(1, r + 'x^{' + i + '}')),
        [M('-' + r + 'x^{' + i + '}'), M(r + 'x^{' + i + '}'), M(F(1, t[0] + 'x^{' + i + '}')), M(F(r, 'x^{' + i + '}'))],
        'The root gives ' + M(r + 'x^{' + i + '}') + '. The minus power puts it under 1.');
    }),
    G('negative-fraction-number', function () {
      var p = pick([[16, 2, 4], [25, 2, 5], [4, 2, 2], [100, 2, 10], [8, 3, 2], [1000, 3, 10], [16, 4, 2], [625, 4, 5], [125, 3, 5]]);
      return nm('Work out ' + M(p[0] + '^{-' + F(1, p[1]) + '}') + ' as a decimal.', 1 / p[2],
        'The root of ' + M(p[0]) + ' is ' + M(p[2]) + '. The minus means one over: ' + M(1 / p[2]) + '.');
    }),
    G('find-index', function () {
      var b = pick([2, 3, 5]), k = rint(2, 3), v = Math.pow(b, k);
      return nm(M(F(1, v) + ' = ' + b + '^{n}') + '. Find ' + M('n') + '.', -k,
        M(v + ' = ' + b + '^{' + k + '}') + ', and one over it has a minus power: ' + M('n = -' + k) + '.');
    }),
    fix('meaning', mc('What does the bottom number ' + M('3') + ' in the power ' + M(F(2, 3)) + ' tell you to do?', 'Take the cube root', ['Divide by 3', 'Multiply by 3', 'Cube the number'],
      'The bottom of a fraction power is a root. The top is a power.')),
    fix('meaning', mc('Which statement is true?', 'A negative power means one over', ['A negative power makes the answer negative', M('7^{0} = 0'), M('9^{' + F(1, 2) + '} = 4.5')],
      'For example ' + M('5^{-2} = ' + F(1, 25)) + ', which is positive.'))
  ] };

  /* ---------- 2-2-T9 : (ax+b)^2 - (cx+d)^2 ---------- */
  function ds() {
    var a, b, c, d;
    do { a = rint(3, 8); c = rint(1, a - 1); b = nz(-7, 7); d = nz(-7, 7); } while (b === d || b === -d);
    return { a: a, b: b, c: c, d: d, q: M(P(a, b) + '^{2} - ' + P(c, d) + '^{2}'), A: P(a, b), BB: P(c, d) };
  }
  function prod(a, b, c, d) {
    var g = gcd(a, b), h = gcd(c, d), k = g * h;
    return M(K(k) + P(a / g, b / g) + P(c / h, d / h));
  }
  B['2-2-T9'] = { title: 'Difference of two squares inside brackets', items: [
    G('full', function () {
      var t = ds(), a = t.a, b = t.b, c = t.c, d = t.d;
      return mc('Factorise fully ' + t.q, prod(a + c, b + d, a - c, b - d),
        [prod(a + c, b + d, a - c, b + d), prod(a + c, b - d, a - c, b - d), M(P(a - c, b - d) + '^{2}'), prod(a + c, b + d, a + c, b - d)],
        'Use ' + M('(A + B)(A - B)') + ': ' + M(P(a + c, b + d) + P(a - c, b - d)) + ', then take out number factors.');
    }),
    G('minus-bracket', function () {
      var t = ds();
      return mc('In ' + t.q + ', what is ' + M('A - B') + ' when ' + M('A = ' + L(t.a, t.b)) + ' and ' + M('B = ' + L(t.c, t.d)) + '?', M(L(t.a - t.c, t.b - t.d)),
        [M(L(t.a - t.c, t.b + t.d)), M(L(t.a + t.c, t.b + t.d)), M(L(t.a + t.c, t.b - t.d))],
        'Subtract the whole bracket, so both signs in ' + M('B') + ' change.');
    }),
    G('plus-bracket', function () {
      var t = ds();
      return mc('In ' + t.q + ', what is ' + M('A + B') + '?', M(L(t.a + t.c, t.b + t.d)),
        [M(L(t.a + t.c, t.b - t.d)), M(L(t.a - t.c, t.b - t.d)), M(L(t.a * t.c, t.b * t.d))],
        'Add the letter terms and add the numbers.');
    }),
    G('coefficient', function () {
      var t = ds();
      return nm(t.q + ' is written as ' + M('(px + q)(rx + s)') + ' using ' + M('(A + B)(A - B)') + ' with ' + M('A = ' + L(t.a, t.b)) + '. What is ' + M('p \\times r') + '?', t.a * t.a - t.c * t.c,
        M('p = ' + (t.a + t.c)) + ' and ' + M('r = ' + (t.a - t.c)) + ', so ' + M('pr = ' + (t.a * t.a - t.c * t.c)) + '.');
    }),
    G('number-factor', function () {
      var g = rint(2, 6), h = rint(2, 6), a = rint(2, 3), c = rint(2, 5);
      while (gcd(a, 1) !== 1) a = rint(2, 3);
      return nm('You have ' + M(P(g * a, -g) + P(h * c, h)) + '. Take out the biggest number factor from each bracket. What single number goes at the front?', g * h,
        'The factors are ' + M(g) + ' and ' + M(h) + '. Multiply them: ' + M(g * h) + '.');
    }),
    G('simple', function () {
      var n = rint(1, 9);
      return mc('Factorise fully ' + M('(x + ' + n + ')^{2} - x^{2}'), M(K(n) + P(2, n)), [M(K(n * n)), M('(2x + ' + n + ')^{2}'), M('2x' + P(1, n))],
        M('(x + ' + n + ' + x)(x + ' + n + ' - x) = ' + P(2, n) + ' \\times ' + n) + '.');
    }),
    G('evaluate', function () {
      var t = ds(), x = rint(2, 5), v = Math.pow(t.a * x + t.b, 2) - Math.pow(t.c * x + t.d, 2);
      return nm('Find the value of ' + t.q + ' when ' + M('x = ' + x) + '.', v,
        M('A = ' + (t.a * x + t.b)) + ' and ' + M('B = ' + (t.c * x + t.d)) + ', so ' + M('(A + B)(A - B) = ' + v) + '.');
    }),
    fix('method', mc('What is the quickest first step for ' + M('(5x + 1)^{2} - (2x - 3)^{2}') + '?', 'Use ' + M('(A + B)(A - B)') + ' with the whole brackets',
      ['Cancel the two squares', 'Subtract inside first and then square', 'Take the square root of each part and stop'], 'Each bracket is one square.')),
    fix('minus-bracket', mc('Simplify ' + M('(10a - b) - (2a - 5b)'), M('8a + 4b'), [M('8a - 6b'), M('12a - 6b'), M('8a + 6b')],
      M('10a - b - 2a + 5b = 8a + 4b') + '.')),
    fix('number-factor', mc('Factorise fully ' + M('(12a - 6b)(8a + 4b)'), M('24(2a - b)(2a + b)'), [M('10(2a - b)(2a + b)'), M('6(2a - b)(8a + 4b)'), M('24(2a + b)^{2}')],
      'Take out ' + M('6') + ' and ' + M('4') + ': ' + M('6 \\times 4 = 24') + '.'))
  ] };

  /* ---------- 2-2-T10 ---------- */
  B['2-2-T10'] = { title: 'Simplify an algebraic fraction by factorising', items: [
    G('quadratic-squares', function () {
      var a = rint(2, 9), b = nz(-9, 9);
      while (Math.abs(b) === a) b = nz(-9, 9);
      return mc('Simplify fully ' + M(F(Q(1, a + b, a * b), 'x^{2} - ' + a * a)), M(F(L(1, b), L(1, -a))),
        [M(F(L(1, b), L(1, a))), M(F(L(1, -b), L(1, -a))), M(F(L(1, a), L(1, -a)))],
        'Top: ' + M(P(1, a) + P(1, b)) + '. Bottom: ' + M(P(1, a) + P(1, -a)) + '. Cancel ' + M(P(1, a)) + '.');
    }),
    G('two-quadratics', function () {
      var a = nz(-7, 7), b = nz(-7, 7), c = nz(-7, 7);
      while (b === a || a + b === 0) b = nz(-7, 7);
      while (c === a || c === b || a + c === 0) c = nz(-7, 7);
      return mc('Simplify fully ' + M(F(Q(1, a + b, a * b), Q(1, a + c, a * c))), M(F(L(1, b), L(1, c))),
        [M(F(L(1, c), L(1, b))), M(F(L(1, -b), L(1, -c))), M(F(L(1, b), L(1, a))), M(F(L(1, a + b), L(1, a + c)))],
        'Both contain ' + M(P(1, a)) + '. Cancel that whole bracket.');
    }),
    G('cubic-top', function () {
      var a = rint(2, 9), b = nz(-9, 9);
      while (Math.abs(b) === a) b = nz(-9, 9);
      return mc('Simplify fully ' + M(F(C(1, a + b, a * b, 0), 'x^{2} - ' + a * a)), M(F('x' + P(1, b), L(1, -a))),
        [M(F(L(1, b), L(1, -a))), M(F('x' + P(1, b), L(1, a))), M(F('x' + P(1, -b), L(1, -a)))],
        'Take out ' + M('x') + ' first: ' + M('x' + P(1, a) + P(1, b)) + '. Then cancel ' + M(P(1, a)) + '.');
    }),
    G('common-factor', function () {
      var k = rint(2, 6), a = nz(-7, 7), m = rint(2, 5);
      return mc('Simplify fully ' + M(F(L(k * m, k * m * a), Q(k, k * a, 0))), M(F(m, 'x')),
        [M(F(m, L(1, a))), M(F(k * m, 'x')), M(F(m * a, 'x')), M(String(m))],
        'Top: ' + M(k * m + P(1, a)) + '. Bottom: ' + M(k + 'x' + P(1, a)) + '.');
    }),
    G('evaluate', function () {
      var a = rint(2, 9), m = pick([2, 4, 5]), x = a * m;
      return nm('Simplify ' + M(F('x^{2} - ' + a * a, Q(1, -a, 0))) + ' first. Then find its value when ' + M('x = ' + x) + '.', (m + 1) / m,
        'It simplifies to ' + M(F('x + ' + a, 'x')) + '. So ' + M(F(x + a, x) + ' = ' + (m + 1) / m) + '.');
    }),
    G('squares-over-linear', function () {
      var k = rint(2, 5), n = rint(1, 9);
      while (gcd(k, n) !== 1) n = rint(1, 9);
      return mc('Simplify fully ' + M(F(k * k + 'x^{2} - ' + n * n, L(k * 2, n * 2))), M(F(L(k, -n), 2)),
        [M(F(L(k, n), 2)), M(F(L(k, -n), 4)), M(L(k, -n))],
        'Top: ' + M(P(k, n) + P(k, -n)) + '. Bottom: ' + M('2' + P(k, n)) + '.');
    }),
    G('factorise-top', quadFactor),
    G('factorise-bottom', hcf),
    fix('cancel-rule', mc('When can you cancel something in a fraction?', 'When the same whole bracket multiplies all of the top and all of the bottom',
      ['When the same letter is on the top and the bottom', 'When the same term is added on the top and the bottom', 'When the top and bottom both have ' + M('x^{2}')],
      'Only factors cancel, not terms of a sum.')),
    fix('cancel-rule', mc('Simplify fully ' + M(F('4x^{2} - 25', '2x + 5')), M('2x - 5'), [M('2x + 5'), M('2x - 20'), M('4x - 5')],
      M('4x^{2} - 25 = (2x + 5)(2x - 5)') + '.'))
  ] };

  /* ---------- 2-2-T11 ---------- */
  B['2-2-T11'] = { title: 'Add or subtract algebraic fractions', items: [
    G('number-bottoms', function () {
      var p = rint(2, 5), q = rint(2, 7);
      while (gcd(p, q) !== 1) q = rint(2, 7);
      var a = nz(-6, 6), b = nz(-6, 6);
      var x = q + p, c = q * a + p * b;
      return mc('Write as a single fraction ' + M(F(L(1, a), p) + ' + ' + F(L(1, b), q)), M(F(L(x, c), p * q)),
        [M(F(L(2, a + b), p + q)), M(F(L(x, a + b), p * q)), M(F(L(2, a + b), p * q)), M(F(L(x, c), p + q))],
        'Common bottom ' + M(p * q) + ': ' + M(F(q + P(1, a) + ' + ' + p + P(1, b), p * q)) + '.');
    }),
    G('subtract-sign', function () {
      var p = rint(2, 5), q = rint(2, 7);
      while (gcd(p, q) !== 1 || p === q) q = rint(2, 7);
      var a = nz(-6, 6), b = nz(-6, 6);
      var x = q - p, c = q * a - p * b;
      return mc('Write as a single fraction ' + M(F(L(1, a), p) + ' - ' + F(L(1, b), q)), M(F(L(x, c), p * q)),
        [M(F(L(x, q * a + p * b), p * q)), M(F(L(x, a - b), p * q)), M(F(L(q + p, c), p * q)), M(F(L(x, c), p + q))],
        'Top: ' + M(q + P(1, a) + ' - ' + p + P(1, b) + ' = ' + L(x, c)) + '. The minus changes both signs.');
    }),
    G('common-denominator', function () {
      var k = rint(2, 7), m = rint(2, 9);
      return mc('What is the lowest common denominator of ' + M(F(1, k)) + ' and ' + M(F(1, m + 'x')) + '?', M((k * m / gcd(k, m)) + 'x'),
        [M((k + m) + 'x'), M(String(k * m / gcd(k, m))), M((k * m * 2) + 'x'), M((k * m / gcd(k, m)) + 'x^{2}'), M(String(k + m))],
        'It is the smallest expression that both ' + M(k) + ' and ' + M(m + 'x') + ' go into.');
    }),
    G('letter-bottoms', function () {
      var a = nz(-6, 6), b = nz(-6, 6), m = rint(2, 6), n = rint(2, 6);
      while (b === a) b = nz(-6, 6);
      var x = m + n, c = m * b + n * a, den = P(1, a) + P(1, b);
      return mc('Write as a single fraction ' + M(F(m, L(1, a)) + ' + ' + F(n, L(1, b))), M(F(L(x, c), den)),
        [M(F(m + n, L(2, a + b))), M(F(L(x, m * a + n * b), den)), M(F(m + n, den)), M(F(L(x, -c), den)), M(F(L(x, c), L(2, a + b)))],
        'Top: ' + M(m + P(1, b) + ' + ' + n + P(1, a) + ' = ' + L(x, c)) + '.');
    }),
    G('letter-subtract', function () {
      var a = nz(-6, 6), b = nz(-6, 6), m = rint(2, 7), n = rint(1, 6);
      while (b === a || m === n || m * b - n * a === 0) { b = nz(-6, 6); m = rint(2, 7); }
      var x = m - n, c = m * b - n * a, den = P(1, a) + P(1, b);
      return mc('Write as a single fraction ' + M(F(m, L(1, a)) + ' - ' + F(n, L(1, b))), M(F(L(x, c), den)),
        [M(F(L(x, m * b + n * a), den)), M(F(m - n, den)), M(F(L(x, m * a - n * b), den)), M(F(L(m + n, c), den))],
        'Top: ' + M(m + P(1, b) + ' - ' + (n === 1 ? '' : n) + P(1, a) + ' = ' + L(x, c)) + '.');
    }),
    G('top-only', function () {
      var p = rint(2, 6), q = rint(2, 6), a = rint(1, 6), b = rint(1, 6);
      var ans = p * a - q * b;
      return nm('Expand and simplify the top: ' + M(p + P(1, a) + ' - ' + q + P(1, b)) + '. What is the number term?', ans,
        M(p + ' \\times ' + a + ' - ' + q + ' \\times ' + b + ' = ' + ans) + '.');
    }),
    G('solve-after', function () {
      var k = rint(2, 6), x = k * (k + 1) * rint(1, 4), v = x / k + x / (k + 1);
      return nm(M(F('x', k) + ' + ' + F('x', k + 1) + ' = ' + v) + '. Find ' + M('x') + '.', x,
        'As one fraction: ' + M(F((2 * k + 1) + 'x', k * (k + 1)) + ' = ' + v) + ', so ' + M('x = ' + x) + '.');
    }),
    G('same-bottom', function () {
      var a = rint(2, 9), b = rint(1, 9), c = rint(1, 9);
      return mc('Write as a single fraction ' + M(F(a + 'x', 'x + 2') + ' + ' + F(L(b, c), 'x + 2')), M(F(L(a + b, c), 'x + 2')),
        [M(F(L(a + b, c), '2x + 4')), M(F(L(a + b + c, 0), 'x + 2')), M(F(L(a + b, c), '(x + 2)^{2}'))],
        'The bottoms match, so add the tops only.');
    }),
    fix('rule', mc('What is ' + M(F('10x - 3(x + 2)', '6x')) + ' after you open the bracket?', M(F('7x - 6', '6x')), [M(F('7x + 6', '6x')), M(F('7x + 2', '6x')), M(F('13x - 6', '6x'))],
      M('-3(x + 2) = -3x - 6') + '.')),
    fix('rule', mc('You change ' + M(F(5, 'x')) + ' to have bottom ' + M('x(x + 1)') + '. What is the new fraction?', M(F('5(x + 1)', 'x(x + 1)')), [M(F(5, 'x(x + 1)')), M(F('5x', 'x(x + 1)')), M(F('x + 6', 'x(x + 1)'))],
      'The bottom was multiplied by ' + M('(x + 1)') + ', so multiply the top by it too.'))
  ] };

  /* ---------- 2-2-T12 : a = (m b + n)/(b + k), b = (r y + s)/(t y + u) ---------- */
  function form() {
    var m, n, k, r, s, t, u, A, BB, Cc, D, g;
    do { m = rint(2, 6); n = nz(-6, 6); k = rint(1, 5); r = rint(1, 6); s = nz(-6, 6); t = rint(2, 5); u = nz(-6, 6);
      A = m * r + n * t; BB = m * s + n * u; Cc = r + k * t; D = s + k * u;
      g = gcd(gcd(A, BB), gcd(Cc, D));
    } while (!A || !BB || !Cc || !D || A * D === BB * Cc || gcd(t, u) !== 1 || g !== 1);
    return { m: m, n: n, k: k, r: r, s: s, t: t, u: u, A: A, B: BB, C: Cc, D: D,
      given: M('a = ' + F(L(m, n, 'b'), L(1, k, 'b'))) + ' and ' + M('b = ' + F(L(r, s, 'y'), L(t, u, 'y'))) };
  }
  B['2-2-T12'] = { title: 'Express in a required algebraic form', items: [
    G('full', function () {
      var f = form();
      return mc(f.given + '. Express ' + M('a') + ' in terms of ' + M('y') + ' as one simple fraction.', M(F(L(f.A, f.B, 'y'), L(f.C, f.D, 'y'))),
        [M(F(L(f.m * f.r + f.n, f.m * f.s, 'y'), L(f.r + f.k, f.s, 'y'))), M(F(L(f.m * f.r, f.m * f.s + f.n, 'y'), L(f.r, f.s + f.k, 'y'))), M(F(L(f.A, f.B, 'y'), L(f.r, f.s + f.k, 'y'))), M(F(L(f.C, f.D, 'y'), L(f.A, f.B, 'y')))],
        'Substitute, then multiply top and bottom by ' + M(P(f.t, f.u, 'y')) + ' and collect.');
    }),
    G('top', function () {
      var f = form();
      return mc(f.given + '. After you multiply top and bottom by ' + M(P(f.t, f.u, 'y')) + ', what is the new top?', M(L(f.A, f.B, 'y')),
        [M(L(f.m * f.r + f.n, f.m * f.s, 'y')), M(L(f.m * f.r, f.m * f.s + f.n, 'y')), M(L(f.A, f.m * f.s - f.n * f.u, 'y'))],
        'Top: ' + M(f.m + P(f.r, f.s, 'y') + ' ' + sg(f.n) + P(f.t, f.u, 'y')) + '.');
    }),
    G('bottom', function () {
      var f = form();
      return mc(f.given + '. After you multiply top and bottom by ' + M(P(f.t, f.u, 'y')) + ', what is the new bottom?', M(L(f.C, f.D, 'y')),
        [M(L(f.r + f.k, f.s, 'y')), M(L(f.r, f.s + f.k, 'y')), M(L(f.C, f.s - f.k * f.u, 'y'))],
        'Bottom: ' + M(P(f.r, f.s, 'y') + ' + ' + (f.k === 1 ? '' : f.k) + P(f.t, f.u, 'y')) + '.');
    }),
    G('constant', function () {
      var f = form();
      return nm(f.given + '. Then ' + M('a = ' + F('py + q', L(f.C, f.D, 'y'))) + '. Find ' + M('p') + '.', f.A,
        M('p = ' + f.m + ' \\times ' + f.r + ' + ' + par(f.n) + ' \\times ' + f.t + ' = ' + f.A) + '.');
    }),
    G('constant', function () {
      var f = form();
      return nm(f.given + '. Then ' + M('a = ' + F(L(f.A, f.B, 'y'), 'ry + s')) + '. Find ' + M('s') + '.', f.D,
        M('s = ' + par(f.s) + ' + ' + f.k + ' \\times ' + par(f.u) + ' = ' + f.D) + '.');
    }),
    G('evaluate', function () {
      var p = pick([2, 4, 5]), q = rint(1, 9), y = 2, b = p * y + q;
      return nm(M('a = ' + F('2b', 'b - ' + q)) + ' and ' + M('b = ' + L(p, q, 'y')) + '. Find ' + M('a') + ' when ' + M('y = 2') + ', as a decimal.', (2 * (2 * p + q)) / (2 * p),
        M('b = ' + (2 * p + q)) + ', so ' + M('a = ' + F(2 * (2 * p + q), 2 * p) + ' = ' + (2 * p + q) / p) + '.');
    }),
    G('simplify-factor', function () {
      var g = rint(2, 9), a = rint(2, 7), b = rint(1, 7), c = rint(1, 7), d = rint(2, 7);
      while (gcd(gcd(a, b), gcd(c, d)) !== 1) d = rint(2, 9);
      return nm('What is the biggest number you can divide the top and bottom of ' + M(F(L(g * a, -g * b, 'y'), L(g * c, -g * d, 'y'))) + ' by?', g,
        'All four numbers share the factor ' + M(g) + '.');
    }),
    G('minus-expand', function () {
      var k = rint(2, 9), p = rint(2, 6), q = rint(1, 9), c = rint(10, 30);
      return mc('Simplify ' + M(c + 'y - ' + k + P(p, -q, 'y')), M(L(c - k * p, k * q, 'y')),
        [M(L(c - k * p, -k * q, 'y')), M(L(c + k * p, -k * q, 'y')), M(L(c - p, q, 'y'))],
        M('-' + k + ' \\times -' + q + ' = +' + k * q) + '.');
    }),
    fix('method', mc(M('a = ' + F('3b', 'b + 2')) + ' and ' + M('b = ' + F(5, '4y - 3')) + '. How do you clear the small fraction?', 'Multiply the whole top and the whole bottom by ' + M('(4y - 3)'),
      ['Multiply only the top by ' + M('(4y - 3)'), 'Add ' + M('(4y - 3)') + ' to the top and bottom', 'Cross out ' + M('4y - 3')], 'Do the same to the top and the bottom.')),
    fix('meaning', mc('The answer must be ' + M(F('py + q', 'ry + s')) + ' where ' + M('p, q, r, s') + ' are integers. Which answer has this form?', M(F('4y - 3', '3 - 2y')),
      [M(F('4y - 3', '3 - 2y') + ' + 1'), M(F('0.5y - 3', '3 - 2y')), M(F('4y^{2} - 3', '3 - 2y'))], 'One fraction, linear top and bottom, whole numbers only.'))
  ] };

  /* ---------- 2-2-T13 ---------- */
  function ab() { var a = rint(2, 8), b = nz(-8, 8); while (Math.abs(b) === a) b = nz(-8, 8); return [a, b]; }
  B['2-2-T13'] = { title: 'Multiply or divide algebraic fractions', items: [
    G('multiply', function () {
      var t = ab(), a = t[0], b = t[1], k = rint(2, 6);
      return mc('Simplify fully ' + M(F('x^{2} - ' + a * a, L(1, b)) + ' \\times ' + F(L(k, k * b), L(1, -a))), M(K(k) + P(1, a)),
        [M(K(k) + P(1, -a)), M(P(1, a)), M(F(K(k) + P(1, a), L(1, b))), M(K(k) + P(1, b))],
        'Factorise, then cancel ' + M(P(1, -a)) + ' and ' + M(P(1, b)) + '.');
    }),
    G('divide', function () {
      var t = ab(), a = t[0], b = t[1], k = rint(2, 6);
      return mc('Simplify fully ' + M(F(L(k, k * a), L(1, b)) + ' \\div ' + F('x^{2} - ' + a * a, L(1, b))), M(F(k, L(1, -a))),
        [M(F(k, L(1, a))), M(F(L(1, -a), k)), M(K(k) + P(1, -a)), M(F(k, L(1, b)))],
        'Flip the second fraction and multiply. Then cancel ' + M(P(1, a)) + ' and ' + M(P(1, b)) + '.');
    }),
    G('flip', function () {
      var t = ab(), a = t[0], b = t[1];
      return mc('Change ' + M(F('x', L(1, a)) + ' \\div ' + F(L(1, b), 'x^{2}')) + ' into a multiplication.', M(F('x', L(1, a)) + ' \\times ' + F('x^{2}', L(1, b))),
        [M(F(L(1, a), 'x') + ' \\times ' + F(L(1, b), 'x^{2}')), M(F('x', L(1, a)) + ' \\times ' + F(L(1, b), 'x^{2}')), M(F(L(1, a), 'x') + ' \\times ' + F('x^{2}', L(1, b)))],
        'Keep the first fraction. Turn only the second one upside down.');
    }),
    G('cancel-numbers', function () {
      var m = rint(2, 6), k = rint(2, 6), a = rint(1, 9);
      return mc('Simplify fully ' + M(F(m * k + 'x^{2}', L(1, a)) + ' \\times ' + F(L(2, 2 * a), k + 'x')), M(2 * m + 'x'),
        [M(m + 'x'), M(2 * m + 'x^{2}'), M(F(2 * m + 'x', L(1, a))), M(2 * m * k + 'x')],
        'Cancel ' + M(P(1, a)) + ', ' + M(k) + ' and one ' + M('x') + '.');
    }),
    G('evaluate', function () {
      var a = rint(1, 5), k = rint(2, 5), x = rint(a + 1, a + 9);
      return nm('Simplify ' + M(F('x^{2} - ' + a * a, k) + ' \\div ' + F(L(1, -a), k * k)) + '. Then find its value when ' + M('x = ' + x) + '.', k * (x + a),
        'It simplifies to ' + M(k + P(1, a)) + ', so ' + M(k + ' \\times ' + (x + a) + ' = ' + k * (x + a)) + '.');
    }),
    G('combined', function () {
      var t = ab(), a = t[0], b = t[1], n = rint(2, 6), c = rint(2, 6);
      while (gcd(a, c) !== 1 || gcd(c, n) !== 1) { c = rint(2, 7); n = rint(1, 7); }
      return mc('Write as a single fraction ' + M(F('x^{2} - ' + a * a, L(1, b)) + ' \\times ' + F(L(1, b), L(c, -c * a)) + ' + ' + F(n, 'x')),
        M(F(Q(1, a, c * n), c + 'x')),
        [M(F(L(1, a + n), c + 'x')), M(F(L(1, a + n), L(1, c))), M(F(Q(1, a, n), c + 'x')), M(F(Q(1, -a, c * n), c + 'x'))],
        'The product is ' + M(F(L(1, a), c)) + '. Common bottom ' + M(c + 'x') + ': ' + M(F('x' + P(1, a) + ' + ' + c * n, c + 'x')) + '.');
    }),
    G('combined-subtract', function () {
      var m = rint(2, 8), n = rint(3, 8), a = rint(1, 7);
      var d = n * a;
      return mc('Write as a single fraction ' + M(F(m + 'x', L(1, a)) + ' \\div ' + F(m + 'x', 2) + ' - ' + F(n, 'x')), M(F(L(2 - n, -d), 'x' + P(1, a))),
        [M(F(L(2 - n, d), 'x' + P(1, a))), M(F(2 - n, 'x' + P(1, a))), M(F(L(2 + n, d), 'x' + P(1, a))), M(F(2 - n, L(1, a)))],
        'The division gives ' + M(F(2, L(1, a))) + '. Then ' + M(F('2x - ' + n + P(1, a), 'x' + P(1, a))) + '.');
    }),
    G('factorise-first', quadFactor),
    fix('method', mc('What must you do before you cancel?', 'Factorise every top and bottom', ['Expand every bracket', 'Add the tops together', 'Find a common denominator'],
      'You can only cancel whole factors.')),
    fix('sign', mc('Expand ' + M('-7(x - 5)'), M('-7x + 35'), [M('-7x - 35'), M('-7x - 5'), M('7x - 35')], M('-7 \\times -5 = 35') + '.'))
  ] };

  /* ---------- 2-2-T14 ---------- */
  function sq(p, q) { return '(' + L(1, p) + ')^{2}' + (q ? ' ' + sg(q) : ''); }
  function asq(a, p, q) { return K(a) + '(' + L(1, p) + ')^{2}' + (q ? ' ' + sg(q) : ''); }
  B['2-2-T14'] = { title: 'Complete the square', items: [
    G('monic', function () {
      var p = nz(-7, 7), c = nz(-9, 12);
      while (c === p * p || c === 2 * p * p) c = nz(-9, 12);
      return mc('Write ' + M(Q(1, 2 * p, c)) + ' in the form ' + M('(x + p)^{2} + q') + '.', M(sq(p, c - p * p)),
        [M(sq(p, c)), M(sq(p, c + p * p)), M(sq(2 * p, c - 4 * p * p)), M(sq(-p, c - p * p))],
        'Half of ' + M(2 * p) + ' is ' + M(p) + '. Then take away ' + M(p * p) + ': ' + M('q = ' + (c - p * p)) + '.');
    }),
    G('find-q', function () {
      var p = nz(-9, 9), c = nz(-12, 20);
      return nm(M(Q(1, 2 * p, c) + ' = (x + p)^{2} + q') + '. Find ' + M('q') + '.', c - p * p,
        M('p = ' + p) + ', so ' + M('q = ' + c + ' - ' + p * p + ' = ' + (c - p * p)) + '.');
    }),
    G('find-p', function () {
      var p = nz(-9, 9), c = nz(-12, 20);
      return nm(M(Q(1, 2 * p, c) + ' = (x + p)^{2} + q') + '. Find ' + M('p') + '.', p, 'Halve the number in front of ' + M('x') + ': ' + M(p) + '.');
    }),
    G('with-a', function () {
      var a = rint(2, 5), p = nz(-4, 4), c = rint(-6, 12);
      while (c === a * p * p) c = rint(-6, 12);
      return mc('Write ' + M(Q(a, 2 * a * p, c)) + ' in the form ' + M('a(x + b)^{2} + c') + '.', M(asq(a, p, c - a * p * p)),
        [M(asq(a, p, c - p * p)), M(asq(a, p, c)), M(asq(a, 2 * p, c - 4 * a * p * p)), M(asq(a, -p, c - a * p * p))],
        M(a + '(' + sq(p, -p * p) + ')' + (c ? ' ' + sg(c) : '')) + ', and ' + M(a + ' \\times ' + (-p * p) + ' = ' + (-a * p * p)) + '.');
    }),
    G('with-a-number', function () {
      var a = rint(2, 6), p = nz(-5, 5), c = rint(-9, 20);
      return nm(M(Q(a, 2 * a * p, c) + ' = ' + a + '(x + b)^{2} + c') + '. Find ' + M('c') + '.', c - a * p * p,
        M('b = ' + p) + ', so ' + M('c = ' + c + ' - ' + a + ' \\times ' + p * p + ' = ' + (c - a * p * p)) + '.');
    }),
    G('minimum', function () {
      var p = nz(-9, 9), q = nz(-12, 12);
      return nm('Find the smallest value of ' + M(Q(1, 2 * p, p * p + q)) + '.', q,
        'It is ' + M(sq(p, q)) + '. A square is never less than 0, so the minimum is ' + M(q) + '.');
    }),
    G('turning-x', function () {
      var p = nz(-9, 9), q = nz(-12, 12);
      return nm('For which value of ' + M('x') + ' is ' + M(sq(p, q)) + ' smallest?', -p,
        'The square is 0 when ' + M(L(1, p) + ' = 0') + ', so ' + M('x = ' + (-p)) + '.');
    }),
    G('negative-a', function () {
      var p = nz(-5, 5), c = rint(1, 15);
      return mc('Write ' + M(Q(-1, -2 * p, c)) + ' in the form ' + M('q - (x + p)^{2}') + '.', M((c + p * p) + ' - (' + L(1, p) + ')^{2}'),
        [M((c - p * p) + ' - (' + L(1, p) + ')^{2}'), M((c + p * p) + ' - (' + L(1, -p) + ')^{2}'), M(c + ' - (' + L(1, p) + ')^{2}')],
        M('-(' + Q(1, 2 * p, 0) + ') + ' + c + ' = -[' + sq(p, -p * p) + '] + ' + c) + '.');
    }),
    G('solve-hence', function () {
      var p = nz(-6, 6), r = rint(1, 9);
      return nm('Solve ' + M(sq(p, -r * r) + ' = 0') + '. Give the larger value of ' + M('x') + '.', -p + r,
        M(L(1, p) + ' = \\pm ' + r) + ', so the larger is ' + M('x = ' + (-p + r)) + '.');
    }),
    fix('sign-read', mc(M('3(x - 1)^{2} + 2') + ' is in the form ' + M('a(x + b)^{2} + c') + '. What is ' + M('b') + '?', M('-1'), [M('1'), M('3'), M('2')],
      M('(x - 1)') + ' is ' + M('(x + (-1))') + '.'))
  ] };

  /* ---------- 2-2-T15 ---------- */
  B['2-2-T15'] = { title: 'Algebraic proof', items: [
    fix('write-numbers', mc('Which gives three consecutive whole numbers?', M('n, n + 1, n + 2'), [M('n, 2n, 3n'), M('2n, 2n + 2, 2n + 4'), M('n, n + 2, n + 4')],
      'Consecutive numbers go up by 1 each time.')),
    fix('method', mc('Why is testing 1, 2, 3 not a proof?', 'It does not show it is true for every number', ['The numbers are too small', 'You must test 10 numbers', 'You must use only even numbers'],
      'Only letters show that it is always true.')),
    G('expand-step', function () {
      var k = rint(1, 7);
      return mc('Expand and simplify ' + M('(n + ' + k + ')^{2} - n^{2}'), M(L(2 * k, k * k, 'n')),
        [M(String(k * k)), M(L(k, k * k, 'n')), M(L(2 * k, k, 'n')), M(Q(2, 2 * k, k * k, 'n'))],
        M('n^{2} + ' + 2 * k + 'n + ' + k * k + ' - n^{2}') + '.');
    }),
    G('multiple', function () {
      var k = rint(2, 8);
      var v = 4 * k;
      return mc('Which is the best way to show that ' + M('(n + ' + k + ')^{2} - (n - ' + k + ')^{2}') + ' is a multiple of ' + M(v) + '?', M('= ' + v + 'n'),
        [M('= ' + 2 * k + 'n'), M('= 2n^{2} + ' + 2 * k * k), M('= ' + 2 * k * k)],
        'The squares cancel and the middle terms give ' + M(v + 'n') + ', which is ' + M(v) + ' times a whole number.');
    }),
    G('consecutive-sum', function () {
      var c = pick([3, 5, 7]), m = (c - 1) / 2;
      return nm('The sum of ' + c + ' consecutive whole numbers starting at ' + M('n') + ' is ' + M(c + '(n + k)') + '. Find ' + M('k') + '.', m,
        'The sum is ' + M(c + 'n + ' + c * m) + ', which is ' + M(c + '(n + ' + m + ')') + '.');
    }),
    G('factor-out', function () {
      var k = rint(2, 8), a = rint(2, 9), b = rint(1, 9);
      while (gcd(a, b) !== 1) b = rint(1, 9);
      return mc('Which shows that ' + M(S([[k * a, 'n'], [k * b, '']])) + ' is a multiple of ' + M(k) + ' when ' + M('n') + ' is a whole number?', M(k + P(a, b, 'n')),
        [M(k * a + P(1, b, 'n')), M(a + P(k, b, 'n')), M(k + 'n' + P(a, b, 'n')), M(k + P(a, k * b, 'n'))],
        'Take out ' + M(k) + '. What is left is a whole number.');
    }),
    G('remainder', function () {
      var k = pick([4, 6, 8]), r = rint(1, 3);
      return nm('A proof ends with ' + M(k + '(n^{2} + n) + ' + r) + ', where ' + M('n') + ' is a whole number. What is the remainder when you divide by ' + M(k) + '?', r,
        'The first part divides by ' + M(k) + ' exactly, so ' + M(r) + ' is left.');
    }),
    fix('odd-square', mc('Which proves that the square of an odd number is odd?', M('(2n + 1)^{2} = 2(2n^{2} + 2n) + 1'),
      [M('(2n + 1)^{2} = 4n^{2} + 1'), M('(2n)^{2} = 2(2n^{2})'), M('3^{2} = 9 \\text{ and } 5^{2} = 25')],
      'The answer is 2 times a whole number, plus 1, so it is odd.')),
    fix('two-numbers', mc('Which are any two odd numbers, which may be different?', M('2n + 1, 2m + 1'), [M('2n + 1, 2n + 1'), M('2n + 1, 2n + 3'), M('n, m')],
      'Use two different letters so the numbers need not be linked.')),
    fix('conclusion', mc('You show that ' + M('(n + 1)^{2} - n^{2} = 2n + 1') + '. What is the best last sentence?', M('2n + 1') + ' is odd, so the difference is always odd',
      ['It works when ' + M('n = 1'), 'So ' + M('n = 0'), 'So the difference is always even'], 'Finish by saying what you have proved.'))
  ] };

  /* ---------- 2-3-T1 ---------- */
  B['2-3-T1'] = { title: 'Substitute numbers into a formula', items: [
    G('square-negative', function () {
      var x = -rint(2, 9), k = rint(2, 7), c = rint(1, 30);
      return nm(M('A = x^{2} - ' + k + 'x + ' + c) + '. Work out ' + M('A') + ' when ' + M('x = ' + x) + '.', x * x - k * x + c,
        M('(' + x + ')^{2} - ' + k + '(' + x + ') + ' + c + ' = ' + (x * x) + ' + ' + (-k * x) + ' + ' + c + ' = ' + (x * x - k * x + c)) + '.');
    }),
    G('multiply', function () {
      var u = nz(-9, 9), a = nz(-6, 6), t = rint(2, 9);
      return nm(M('v = u + at') + '. Work out ' + M('v') + ' when ' + M('u = ' + u) + ', ' + M('a = ' + a) + ' and ' + M('t = ' + t) + '.', u + a * t,
        M('v = ' + u + ' + (' + a + ')(' + t + ') = ' + (u + a * t)) + '.');
    }),
    G('square-formula', function () {
      var u = rint(1, 9), a = 2 * rint(1, 5), t = rint(2, 6), v = u * t + a * t * t / 2;
      return nm(M('s = ut + ' + F(1, 2) + 'at^{2}') + '. Work out ' + M('s') + ' when ' + M('u = ' + u) + ', ' + M('a = ' + a) + ' and ' + M('t = ' + t) + '.', v,
        M('s = ' + u * t + ' + ' + F(1, 2) + '(' + a + ')(' + t * t + ') = ' + v) + '.');
    }),
    G('negative-square', function () {
      var p = -rint(2, 9), k = rint(2, 5), q = rint(20, 90);
      return nm(M('W = ' + q + ' - ' + k + 'p^{2}') + '. Work out ' + M('W') + ' when ' + M('p = ' + p) + '.', q - k * p * p,
        M('(' + p + ')^{2} = ' + p * p) + ', so ' + M('W = ' + q + ' - ' + k * p * p + ' = ' + (q - k * p * p)) + '.');
    }),
    G('find-hidden', function () {
      var p = rint(2, 9), k = rint(2, 9), q = nz(-9, 9), A = k * q + p * p;
      return nm(M('A = ' + k + 'q + p^{2}') + '. Work out ' + M('q') + ' when ' + M('A = ' + A) + ' and ' + M('p = ' + p) + '.', q,
        M(A + ' = ' + k + 'q + ' + p * p) + ', so ' + M(k + 'q = ' + (k * q)) + ' and ' + M('q = ' + q) + '.');
    }),
    G('find-hidden', function () {
      var m = rint(2, 9), x = rint(2, 12), c = nz(-12, 12), y = m * x + c;
      return nm(M('y = mx + c') + '. Work out ' + M('x') + ' when ' + M('y = ' + y) + ', ' + M('m = ' + m) + ' and ' + M('c = ' + c) + '.', x,
        M(y + ' = ' + m + 'x ' + sg(c)) + ', so ' + M(m + 'x = ' + (m * x)) + ' and ' + M('x = ' + x) + '.');
    }),
    G('fraction', function () {
      var b = rint(2, 9), h = 2 * rint(2, 8), a = b + rint(1, 7);
      return nm(M('A = ' + F('(a + b)h', 2)) + '. Work out ' + M('A') + ' when ' + M('a = ' + a) + ', ' + M('b = ' + b) + ' and ' + M('h = ' + h) + '.', (a + b) * h / 2,
        M(F((a + b) + ' \\times ' + h, 2) + ' = ' + (a + b) * h / 2) + '.');
    }),
    G('root', function () {
      var t = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [20, 21, 29]]);
      return nm(M('c = \\sqrt{a^{2} + b^{2}}') + '. Work out ' + M('c') + ' when ' + M('a = -' + t[0]) + ' and ' + M('b = ' + t[1]) + '.', t[2],
        M('\\sqrt{' + t[0] * t[0] + ' + ' + t[1] * t[1] + '} = ' + t[2]) + '.');
    }),
    fix('calculator', mc('Which should you type to work out the square of ' + M('-7') + '?', M('(-7)^{2}'), [M('-7^{2}'), M('-7 \\times 2'), M('-(7^{2})')],
      'Brackets keep the minus inside, so the answer is 49.')),
    fix('meaning', mc(M('y = 7k') + '. What is ' + M('y') + ' when ' + M('k = 5') + '?', M('35'), [M('75'), M('12'), M('2')], M('7k') + ' means ' + M('7 \\times k') + '.'))
  ] };

  /* ---------- 2-3-T2 ---------- */
  B['2-3-T2'] = { title: 'Write an expression from words', items: [
    G('one-piece', function () {
      var k = rint(3, 12);
      return mc('Ali has ' + M('x') + ' pens. Sara has ' + k + ' fewer pens than Ali. How many pens does Sara have?', M('x - ' + k), [M(k + ' - x'), M('x + ' + k), M(k + 'x')], '"Fewer" means take away from Ali\'s number.');
    }),
    G('one-piece', function () {
      var k = rint(3, 9), m = rint(2, 9);
      while (m === k) m = rint(2, 9);
      return mc('A box has ' + M('x') + ' eggs. A tray has ' + k + ' times as many, and then ' + m + ' more. How many eggs are in the tray?', M(L(k, m)), [M(k + P(1, m)), M(L(m, k)), M('x + ' + (k + m))],
        'First ' + M(k + 'x') + ', then add ' + M(m) + '.');
    }),
    G('total-expression', function () {
      var k = rint(2, 6), m = rint(2, 12);
      return mc('Tin A has ' + M('x') + ' sweets. Tin B has ' + k + ' times as many as A. Tin C has ' + m + ' fewer than A. Write the total.', M(L(k + 2, -m)), [M(L(k + 1, -m)), M(L(k + 2, m)), M(L(2 * k + 1, -k * m))],
        M('x + ' + k + 'x + (x - ' + m + ') = ' + L(k + 2, -m)) + '.');
    }),
    G('solve-total', function () {
      var k = rint(2, 6), m = rint(2, 12), x = rint(13, 30), T = (k + 2) * x - m;
      return nm('Tin A has ' + M('x') + ' sweets. Tin B has ' + k + ' times as many as A. Tin C has ' + m + ' fewer than A. The total is ' + T + '. How many sweets are in tin C?', x - m,
        M(L(k + 2, -m) + ' = ' + T) + ', so ' + M('x = ' + x) + ' and C has ' + M(x + ' - ' + m + ' = ' + (x - m)) + '.');
    }),
    G('solve-total', function () {
      var k = rint(2, 5), m = rint(2, 9), x = rint(5, 20), T = x + k * x + k * x + m;
      return nm('Amy has ' + M('x') + ' cards. Ben has ' + k + ' times as many as Amy. Cal has ' + m + ' more than Ben. Together they have ' + T + ' cards. How many does Cal have?', k * x + m,
        M(L(2 * k + 1, m) + ' = ' + T) + ', so ' + M('x = ' + x) + ' and Cal has ' + M(k * x + m) + '.');
    }),
    G('cost', function () {
      var p = rint(2, 9), q = rint(2, 9);
      while (p === q) q = rint(2, 9);
      return mc('A cake costs ' + p + ' dollars. A drink costs ' + q + ' dollars. Write the total cost of ' + M('c') + ' cakes and ' + M('d') + ' drinks.', M(p + 'c + ' + q + 'd'), [M(q + 'c + ' + p + 'd'), M((p + q) + 'cd'), M((p + q) + '(c + d)')],
        'Multiply each price by how many, then add.');
    }),
    G('perimeter', function () {
      var k = rint(1, 9);
      return mc('A rectangle has width ' + M('w') + ' cm. Its length is ' + k + ' cm more than its width. Write the perimeter in cm.', M(L(4, 2 * k, 'w')), [M(L(2, k, 'w')), M('w' + P(1, k, 'w')), M(L(4, k, 'w'))],
        M('2w + 2(w + ' + k + ') = ' + L(4, 2 * k, 'w')) + '.');
    }),
    G('age', function () {
      var k = rint(2, 5), x = rint(4, 12), m = rint(2, 9), T = x + k * x + m;
      return nm('Zara is ' + M('x') + ' years old. Her mum is ' + m + ' years more than ' + k + ' times Zara\'s age. Their ages add to ' + T + '. How old is mum?', k * x + m,
        M(L(k + 1, m) + ' = ' + T) + ', so ' + M('x = ' + x) + ' and mum is ' + M(k * x + m) + '.');
    }),
    fix('meaning', mc('Which of these is an expression, not an equation?', M('4x + 7'), [M('4x + 7 = 19'), M('x = 3'), M('2x = x + 5')], 'An expression has no equals sign.')),
    fix('meaning', mc(M('n') + ' is a number. Which means "4 less than half of ' + M('n') + '"?', M(F('n', 2) + ' - 4'), [M('4 - ' + F('n', 2)), M(F('n - 4', 2)), M('2n - 4')],
      'Halve first, then take away 4.'))
  ] };

  /* ---------- 2-3-T3 ---------- */
  function L2() { var v = ['a', 'd', 'g', 'h', 'm', 'p', 'r', 't', 'w', 'y'], o = []; while (o.length < 4) { var c = pick(v); if (o.indexOf(c) < 0) o.push(c); } return o; }
  function subj(q, v, right, wrongs, why) { return mc('Make ' + M(v) + ' the subject of ' + M(q) + '.', M(v + ' = ' + right), wrongs.map(function (w) { return M(v + ' = ' + w); }), why); }
  B['2-3-T3'] = { title: 'Change the subject - one step', items: [
    G('two-step', function () {
      var x = L2(), k = rint(2, 9), d = x[0], g = x[1], a = x[2];
      return subj(d + ' = ' + g + ' + ' + k + a, a, F(d + ' - ' + g, k), [F(d + ' + ' + g, k), d + ' - ' + F(g, k), k + '(' + d + ' - ' + g + ')'],
        'Take away ' + M(g) + ', then divide all of the side by ' + M(k) + '.');
    }),
    G('letter-coefficient', function () {
      var x = L2(), k = rint(2, 9), d = x[0], g = x[1], a = x[2], c = x[3];
      return subj(d + ' = ' + g + ' + ' + k + a + c, a, F(d + ' - ' + g, k + c), [d + ' - ' + F(g, k + c), F(d + ' + ' + g, k + c), d + ' - ' + g + ' - ' + k + c],
        'Undo ' + M('+ ' + g) + ' first, then divide by ' + M(k + c) + '.');
    }),
    G('minus', function () {
      var x = L2(), k = rint(2, 9), y = x[0], t = x[1];
      var m = rint(2, 12);
      return subj(y + ' = ' + k + t + ' - ' + m, t, F(y + ' + ' + m, k), [F(y + ' - ' + m, k), y + ' + ' + F(m, k), k + '(' + y + ' + ' + m + ')'],
        'Add ' + M(m) + ', then divide by ' + M(k) + '.');
    }),
    G('divide', function () {
      var x = L2(), k = rint(2, 9), y = x[0], t = x[1], m = rint(2, 12);
      return subj(y + ' = ' + F(t, k) + ' + ' + m, t, k + '(' + y + ' - ' + m + ')', [k + y + ' - ' + m, F(y + ' - ' + m, k), k + '(' + y + ' + ' + m + ')'],
        'Take away ' + M(m) + ', then multiply the whole side by ' + M(k) + '.');
    }),
    G('subtract-letter', function () {
      var x = L2(), k = rint(2, 9), y = x[0], t = x[1], m = rint(10, 30);
      return subj(y + ' = ' + m + ' - ' + k + t, t, F(m + ' - ' + y, k), [F(y + ' - ' + m, k), F(y + ' + ' + m, k), m + ' - ' + F(y, k)],
        'Add ' + M(k + t) + ' to both sides, take away ' + M(y) + ', then divide by ' + M(k) + '.');
    }),
    G('bracket', function () {
      var x = L2(), k = rint(2, 9), y = x[0], t = x[1], m = rint(2, 12);
      return subj(y + ' = ' + k + '(' + t + ' + ' + m + ')', t, F(y, k) + ' - ' + m, [F(y, k) + ' + ' + m, F(y + ' - ' + m, k), k + y + ' - ' + m],
        'Divide by ' + M(k) + ', then take away ' + M(m) + '.');
    }),
    G('check-value', function () {
      var k = rint(2, 9), m = rint(2, 12), t = rint(2, 15), y = k * t + m;
      return nm(M('y = ' + k + 't + ' + m) + '. Make ' + M('t') + ' the subject, then find ' + M('t') + ' when ' + M('y = ' + y) + '.', t,
        M('t = ' + F('y - ' + m, k) + ' = ' + F(y - m, k) + ' = ' + t) + '.');
    }),
    G('last-operation', function () {
      var k = rint(2, 9), m = rint(2, 12);
      return mc('In ' + M('y = ' + k + 't + ' + m) + ', you want ' + M('t') + ' alone. What do you do first?', 'Take ' + m + ' from both sides',
        ['Add ' + m + ' to both sides', 'Multiply both sides by ' + k, 'Take ' + k + ' from both sides', 'Divide both sides by t'], 'Undo the last thing that was done to ' + M('t') + ' first.');
    }),
    fix('whole-side', mc('Make ' + M('a') + ' the subject of ' + M('d = g + 2ac') + '.', M('a = ' + F('d - g', '2c')), [M('a = d - ' + F('g', '2c')), M('a = ' + F('d + g', '2c')), M('a = 2c(d - g)')],
      'The whole of ' + M('d - g') + ' goes over ' + M('2c') + '.')),
    fix('meaning', mc('Which formula has ' + M('v') + ' as its subject?', M('v = u + at'), [M('u = v - at'), M('v - u = at'), M('2v = u + w')], 'The subject is alone on one side.'))
  ] };

  /* ---------- 2-3-T4 ---------- */
  B['2-3-T4'] = { title: 'Change the subject - the subject appears twice', items: [
    G('both-sides', function () {
      var a = rint(6, 9), c = rint(2, 4), p = rint(2, 12);
      return mc('Make ' + M('t') + ' the subject of ' + M(a + 't + w = ' + c + 't + ' + p + 'y') + '.', M('t = ' + F(p === 1 ? 'y - w' : p + 'y - w', a - c)),
        [M('t = ' + F((p === 1 ? '' : p) + 'y + w', a - c)), M('t = ' + F((p === 1 ? '' : p) + 'y - w', a + c)), M('t = ' + F((p === 1 ? '' : p) + 'y - w - ' + c + 't', a))],
        'Collect: ' + M((a - c) + 't = ' + (p === 1 ? '' : p) + 'y - w') + ', then divide.');
    }),
    G('factorise', function () {
      var p = pick(['a', 'b', 'k', 'm']), k = rint(2, 9);
      return mc('Make ' + M('x') + ' the subject of ' + M(p + 'x + ' + k + ' = cx + d') + '.', M('x = ' + F('d - ' + k, p + ' - c')),
        [M('x = ' + F('d - ' + k, p + ' + c')), M('x = ' + F('d + ' + k, p + ' - c')), M('x = ' + F('cx + d - ' + k, p))],
        M('x(' + p + ' - c) = d - ' + k) + '.');
    }),
    G('fraction-formula', function () {
      var a = rint(1, 9), b = rint(1, 9);
      while (a === b) b = rint(1, 9);
      return mc('Make ' + M('x') + ' the subject of ' + M('y = ' + F('x + ' + a, 'x - ' + b)) + '.', M('x = ' + F((b === 1 ? '' : b) + 'y + ' + a, 'y - 1')),
        [M('x = ' + F((b === 1 ? '' : b) + 'y + ' + a, 'y + 1')), M('x = ' + F((b === 1 ? '' : b) + 'y - ' + a, 'y - 1')), M('x = ' + F(a + ' - ' + (b === 1 ? '' : b) + 'y', 'y - 1'))],
        M('y(x - ' + b + ') = x + ' + a) + ', so ' + M('x(y - 1) = ' + (b === 1 ? '' : b) + 'y + ' + a) + '.');
    }),
    G('bracket', function () {
      var k = rint(2, 9), a = rint(1, 9);
      return mc('Make ' + M('t') + ' the subject of ' + M(k + '(t - ' + a + ') = mt') + '.', M('t = ' + F(k * a, k + ' - m')),
        [M('t = ' + F(k * a, k + ' + m')), M('t = ' + F(a, k + ' - m')), M('t = ' + F('mt + ' + k * a, k))],
        M(k + 't - mt = ' + k * a) + ', so ' + M('t(' + k + ' - m) = ' + k * a) + '.');
    }),
    G('expand-first', function () {
      var k = rint(2, 9), a = nz(-9, 9);
      return mc('Expand ' + M(k + '(t ' + sg(a) + ')') + ' as the first step in making ' + M('t') + ' the subject.', M(L(k, k * a, 't')),
        [M(L(k, a, 't')), M(L(1, k * a, 't')), M(L(k, -k * a, 't'))], 'Multiply every term inside the bracket.');
    }),
    G('number-case', function () {
      var a = rint(6, 9), c = rint(2, 4), t = rint(2, 9), w = rint(1, 20), y = (a - c) * t + w;
      return nm(M(a + 't + w = ' + c + 't + y') + '. Find ' + M('t') + ' when ' + M('y = ' + y) + ' and ' + M('w = ' + w) + '.', t,
        M('t = ' + F('y - w', a - c) + ' = ' + F(y - w, a - c) + ' = ' + t) + '.');
    }),
    G('fraction-clear', function () {
      var k = rint(2, 9);
      return mc('Make ' + M('x') + ' the subject of ' + M(F('x + a', k) + ' = x - b') + '.', M('x = ' + F('a + ' + k + 'b', k - 1)),
        [M('x = ' + F('a + b', k - 1)), M('x = ' + F('a - ' + k + 'b', k - 1)), M('x = ' + F('a + ' + k + 'b', k + 1))],
        M('x + a = ' + k + 'x - ' + k + 'b') + ', so ' + M(K(k - 1) + 'x = a + ' + k + 'b') + '.');
    }),
    fix('method', mc('The subject ' + M('t') + ' is in two terms: ' + M('5t - kt = y') + '. What is the next step?', M('t(5 - k) = y'), [M('t = y - 5 + k'), M('t = ' + F('y + kt', 5)), M('t(5k) = y')],
      'Take ' + M('t') + ' out as a common factor.')),
    fix('rule', mc('Which answer is not finished when you want ' + M('t') + ' as the subject?', M('t = ' + F('y + 2t', 5)), [M('t = ' + F('y', 3)), M('t = ' + F('y - w', 'k - 2')), M('t = ' + F('p', 'q + 1'))],
      'The subject must not appear on the right side.')),
    fix('sign-move', mc('Move all ' + M('t') + ' terms to the left: ' + M('pt - a = b - qt') + '.', M('pt + qt = b + a'), [M('pt - qt = b + a'), M('pt + qt = b - a'), M('pt - qt = b - a')],
      'A term that crosses the equals sign changes its sign.'))
  ] };

  /* ---------- 2-3-T5 ---------- */
  B['2-3-T5'] = { title: 'Change the subject with a square or a root', items: [
    G('square', function () {
      var k = rint(2, 9);
      return subj('A = ' + k + 'r^{2}', 'r', '\\sqrt{' + F('A', k) + '}', [F('\\sqrt{A}', k), F('A^{2}', k), '\\sqrt{A - ' + k + '}'],
        'Divide by ' + M(k) + ', then square root the whole side. ' + M('r') + ' is positive.');
    }),
    G('square-plus', function () {
      var k = rint(2, 9), m = rint(2, 12);
      return mc('Make ' + M('r') + ' the subject of ' + M('y = ' + k + 'r^{2} + ' + m) + ', where ' + M('r') + ' is positive.', M('r = \\sqrt{' + F('y - ' + m, k) + '}'),
        [M('r = \\sqrt{' + F('y + ' + m, k) + '}'), M('r = ' + F('\\sqrt{y - ' + m + '}', k)), M('r = \\sqrt{' + F('y', k) + '} - ' + m)],
        'Take away ' + M(m) + ', divide by ' + M(k) + ', square root last.');
    }),
    G('root', function () {
      var m = rint(2, 12);
      return subj('y = \\sqrt{r + ' + m + '}', 'r', 'y^{2} - ' + m, ['(y - ' + m + ')^{2}', 'y^{2} + ' + m, '\\sqrt{y} - ' + m],
        'Square both sides first, then take away ' + M(m) + '.');
    }),
    G('root-coefficient', function () {
      var k = rint(2, 9);
      return subj('T = ' + k + '\\sqrt{L}', 'L', '\\left(' + F('T', k) + '\\right)^{2}', [F('T^{2}', k), '(T - ' + k + ')^{2}', '\\sqrt{' + F('T', k) + '}'],
        'Divide by ' + M(k) + ', then square the whole side.');
    }),
    G('root-inside', function () {
      var k = rint(2, 9), m = rint(2, 9);
      return subj('v = \\sqrt{' + k + 'h - ' + m + '}', 'h', F('v^{2} + ' + m, k), [F('v^{2} - ' + m, k), F('(v + ' + m + ')^{2}', k), F('\\sqrt{v} + ' + m, k)],
        'Square: ' + M('v^{2} = ' + k + 'h - ' + m) + '. Then add ' + M(m) + ' and divide by ' + M(k) + '.');
    }),
    G('value', function () {
      var k = rint(2, 9), r = rint(2, 12);
      return nm(M('A = ' + k + 'r^{2}') + ' and ' + M('r') + ' is positive. Find ' + M('r') + ' when ' + M('A = ' + k * r * r) + '.', r,
        M('r^{2} = ' + r * r) + ', so ' + M('r = ' + r) + '.');
    }),
    G('value', function () {
      var m = rint(1, 20), y = rint(5, 12);
      return nm(M('y = \\sqrt{x + ' + m + '}') + '. Find ' + M('x') + ' when ' + M('y = ' + y) + '.', y * y - m,
        M('x = y^{2} - ' + m + ' = ' + (y * y - m)) + '.');
    }),
    fix('two-squares', mc('Make ' + M('r') + ' the subject of ' + M('y = ar^{2} + br^{2}') + ', where ' + M('r') + ' is positive.', M('r = \\sqrt{' + F('y', 'a + b') + '}'),
      [M('r = ' + F('\\sqrt{y}', 'a + b')), M('r = \\sqrt{y - a - b}'), M('r = \\sqrt{' + F('y', 'ab') + '}')], 'Factorise: ' + M('r^{2}(a + b) = y') + '.')),
    fix('plus-minus', mc(M('x^{2} = k') + ' and nothing says ' + M('x') + ' is positive. What is ' + M('x') + '?', M('x = \\pm\\sqrt{k}'), [M('x = \\sqrt{k}'), M('x = k^{2}'), M('x = ' + F('k', 2))],
      'A negative number squared is also positive.')),
    fix('order', mc('Make ' + M('r') + ' the subject of ' + M('y = ' + F('r^{2}', 3) + ' - 1') + '. When do you square root?', 'Last, after ' + M('r^{2}') + ' is alone',
      ['First, before anything else', 'After you add 1 but before you multiply by 3', 'Never'], 'Clear everything round ' + M('r^{2}') + ' first.'))
  ] };

  /* ---------- 2-3-T6 : (ax+b)/p - (cx+d)/q = v ---------- */
  function fe(sign) {
    var p, q, a, b, c, d, x, top, l;
    do { p = rint(3, 6); q = rint(2, 5); a = rint(2, 9); c = rint(1, 5); x = nz(-6, 9); b = nz(-9, 9); d = nz(-9, 9);
      l = p * q / gcd(p, q); top = (l / p) * (a * x + b) + sign * (l / q) * (c * x + d);
    } while (p === q || (l / p) * a + sign * (l / q) * c === 0 || (top * 100) % l !== 0 || top === 0);
    return { p: p, q: q, a: a, b: b, c: c, d: d, x: x, l: l, v: top / l, m: l / p, n: l / q,
      eq: M(F(L(a, b), p) + (sign < 0 ? ' - ' : ' + ') + F(L(c, d), q) + ' = ' + (top / l)) };
  }
  function solveFe(sign) {
    var e = fe(sign);
    return nm('Solve ' + e.eq + '. Give the value of ' + M('x') + '.', e.x,
      'Multiply by ' + M(e.l) + ': ' + M((e.m === 1 ? '' : e.m) + P(e.a, e.b) + (sign < 0 ? ' - ' : ' + ') + (e.n === 1 ? '' : e.n) + P(e.c, e.d) + ' = ' + R.roundDp(e.v * e.l, 0)) + ', giving ' + M('x = ' + e.x) + '.');
  }
  B['2-3-T6'] = { title: 'Solve an equation with fractions', items: [
    G('solve-minus', function () { return solveFe(-1); }),
    G('solve-minus', function () { return solveFe(-1); }),
    G('solve-plus', function () { return solveFe(1); }),
    G('solve-plus', function () { return solveFe(1); }),
    G('lcm', function () {
      var p = rint(3, 9), q = rint(2, 8);
      while (p === q) q = rint(2, 8);
      return nm('What is the smallest number you can multiply by to clear both fractions in ' + M(F('x', p) + ' - ' + F('x', q) + ' = 1') + '?', p * q / gcd(p, q),
        'It is the lowest common multiple of ' + M(p) + ' and ' + M(q) + '.');
    }),
    G('multiply-through', function () {
      var e = fe(-1);
      var rhs = R.roundDp(e.v * e.l, 0);
      return mc('Clear the fractions in ' + e.eq + ' by multiplying by ' + M(e.l) + '.', M((e.m === 1 ? '' : e.m) + P(e.a, e.b) + ' - ' + (e.n === 1 ? '' : e.n) + P(e.c, e.d) + ' = ' + rhs),
        [M((e.n === 1 ? '' : e.n) + P(e.a, e.b) + ' - ' + (e.m === 1 ? '' : e.m) + P(e.c, e.d) + ' = ' + rhs), M((e.m === 1 ? '' : e.m) + P(e.a, e.b) + ' - ' + (e.n === 1 ? '' : e.n) + P(e.c, e.d) + ' = ' + e.v), M(P(e.a, e.b) + ' - ' + P(e.c, e.d) + ' = ' + rhs), M(P(e.a, e.b) + ' - ' + P(e.c, e.d) + ' = ' + e.v)],
        'Every term is multiplied by ' + M(e.l) + ', also the number on the right.');
    }),
    G('expand-minus', twoBrackets),
    G('simple', function () {
      var p = rint(2, 6), x = nz(-9, 9), b = nz(-9, 9), a = rint(2, 7);
      while ((a * x + b) % p !== 0) { x = nz(-9, 9); b = nz(-9, 9); }
      return nm('Solve ' + M(F(L(a, b), p) + ' = ' + (a * x + b) / p) + '.', x,
        'Multiply by ' + M(p) + ': ' + M(L(a, b) + ' = ' + (a * x + b)) + ', so ' + M('x = ' + x) + '.');
    }),
    fix('rule', mc('Multiply ' + M(F('x', 4) + ' + ' + F('x', 5) + ' = 3') + ' by 20. What do you get?', M('5x + 4x = 60'), [M('5x + 4x = 3'), M('4x + 5x = 23'), M('x + x = 60')],
      'Multiply every term, including the 3.')),
    fix('rule', mc('What is ' + M('-5(3a - 7)') + '?', M('-15a + 35'), [M('-15a - 35'), M('-15a - 7'), M('15a - 35')], 'The minus changes every sign inside.'))
  ] };

  /* ---------- 2-3-T7 ---------- */
  B['2-3-T7'] = { title: 'Express one variable in terms of others', items: [
    G('total-parts', function () {
      var n = rint(2, 9);
      return mc('A shelf of length ' + M('D') + ' cm holds ' + n + ' equal boxes of width ' + M('w') + ' cm and a gap of ' + M('x') + ' cm. They fill the shelf. Express ' + M('w') + ' in terms of ' + M('D') + ' and ' + M('x') + '.', M('w = ' + F('D - x', n)),
        [M('w = ' + F('D + x', n)), M('w = D - ' + F('x', n)), M('w = ' + n + '(D - x)')],
        M('D = ' + n + 'w + x') + ', so ' + M('w = ' + F('D - x', n)) + '.');
    }),
    G('two-borders', function () {
      var n = rint(2, 6);
      return mc('A frame is ' + M('D') + ' cm wide. It has a border of ' + M('x') + ' cm on the left and on the right. Inside are ' + n + ' equal photos, side by side with no gaps, each ' + M('h') + ' cm wide. Express ' + M('h') + '.', M('h = ' + F('D - 2x', n)),
        [M('h = ' + F('D - x', n)), M('h = ' + F('D + 2x', n)), M('h = D - ' + F('2x', n))],
        M('D = ' + n + 'h + 2x') + '.');
    }),
    G('half', function () {
      var k = rint(2, 9);
      return mc('A rod of length ' + M('L') + ' is cut into two equal halves. One half is then made ' + k + ' cm shorter. Its new length is ' + M('s') + '. Express ' + M('L') + ' in terms of ' + M('s') + '.', M('L = 2(s + ' + k + ')'),
        [M('L = 2s + ' + k), M('L = 2(s - ' + k + ')'), M('L = ' + F('s + ' + k, 2))],
        M('s = ' + F('L', 2) + ' - ' + k) + ', so ' + M('L = 2(s + ' + k + ')') + '.');
    }),
    G('shared-letter', function () {
      var k = rint(2, 6), m = rint(2, 6);
      return mc(M('P = ' + k + 'a') + ' and ' + M('Q = a + ' + m) + '. Express ' + M('P') + ' in terms of ' + M('Q') + '.', M('P = ' + k + '(Q - ' + m + ')'),
        [M('P = ' + k + 'Q - ' + m), M('P = ' + k + '(Q + ' + m + ')'), M('P = ' + F('Q - ' + m, k))],
        M('a = Q - ' + m) + ', then put this into ' + M('P') + '.');
    }),
    G('perimeter', function () {
      var k = rint(2, 6);
      return mc('A rectangle has width ' + M('w') + ' and length ' + M(k + 'w') + '. Its perimeter is ' + M('P') + '. Express ' + M('w') + ' in terms of ' + M('P') + '.', M('w = ' + F('P', 2 * (k + 1))),
        [M('w = ' + F('P', k + 1)), M('w = ' + F('P', 2 * k)), M('w = ' + 2 * (k + 1) + 'P')],
        M('P = 2(w + ' + k + 'w) = ' + 2 * (k + 1) + 'w') + '.');
    }),
    G('value', function () {
      var n = rint(2, 5), h = rint(3, 12), x = rint(2, 9), D = n * h + 2 * x;
      return nm(M('D = ' + n + 'h + 2x') + '. Find ' + M('h') + ' when ' + M('D = ' + D) + ' and ' + M('x = ' + x) + '.', h,
        M('h = ' + F('D - 2x', n) + ' = ' + F(D - 2 * x, n) + ' = ' + h) + '.');
    }),
    G('value', function () {
      var a = rint(3, 12), k = rint(2, 6), b = rint(1, 9);
      return nm(M('x = ' + F('y', k)) + ' and ' + M('z = x + ' + b) + '. Find ' + M('y') + ' when ' + M('z = ' + (a + b)) + '.', a * k,
        M('x = ' + a) + ', so ' + M('y = ' + k + ' \\times ' + a + ' = ' + a * k) + '.');
    }),
    fix('square-picture', mc('A square has side ' + M('s') + '. A smaller square of side ' + M('t') + ' is cut out. Express the area ' + M('A') + ' that is left.', M('A = s^{2} - t^{2}'),
      [M('A = (s - t)^{2}'), M('A = 4s - 4t'), M('A = s^{2} + t^{2}')], 'Big area take away small area.')),
    fix('link', mc('A circle of radius ' + M('r') + ' just fits inside a square of side ' + M('D') + '. Express ' + M('r') + ' in terms of ' + M('D') + '.', M('r = ' + F('D', 2)),
      [M('r = D'), M('r = 2D'), M('r = ' + F('D', 4))], 'The side of the square equals the diameter, which is ' + M('2r') + '.')),
    fix('meaning', mc('"Express ' + M('h') + ' in terms of ' + M('D') + ' and ' + M('x') + '". What should the answer be?', 'A formula ' + M('h = \\dots') + ' using only ' + M('D') + ', ' + M('x') + ' and numbers',
      ['A single number', 'A formula with ' + M('D') + ' as the subject', 'A formula with ' + M('h') + ' on both sides'], M('h') + ' is alone on the left.'))
  ] };

  /* ---------- 2-4 ---------- */
  function brEq() {
    var x = nz(-8, 9), a = rint(2, 6), b = nz(-7, 7), c = rint(2, 6), d = nz(-7, 7);
    while (a * c === d) d = nz(-7, 7);
    var e = a * (b + c * x) - d * x;
    return { x: x, a: a, b: b, c: c, d: d, e: e, eq: M(a + '(' + S([[b, ''], [c, 'x']]) + ') = ' + S([[e, ''], [d, 'x']])) };
  }
  B['2-4-T1'] = { title: 'Solve an equation with brackets', items: [
    G('solve', function () { var t = brEq(); return nm('Solve ' + t.eq + '.', t.x, 'Open: ' + M(a0(t)) + '. Collect to get ' + M('x = ' + t.x) + '.'); }),
    G('solve', function () {
      var x = nz(-8, 9), a = rint(2, 9), b = nz(-9, 9);
      return nm('Solve ' + M(a + P(1, b) + ' = ' + a * (x + b)) + '.', x, 'Divide by ' + M(a) + ': ' + M(L(1, b) + ' = ' + (x + b)) + ', so ' + M('x = ' + x) + '.');
    }),
    G('two-brackets', function () {
      var x = nz(-6, 9), a = rint(4, 8), c = rint(2, 3), b = nz(-6, 6), d = 0;
      var num = a * (x + b) - c * x;
      while (num % c !== 0 || num === 0) { x = nz(-6, 9); num = a * (x + b) - c * x; }
      d = num / c;
      return nm('Solve ' + M(a + P(1, b) + ' = ' + c + P(1, d)) + '.', x, M(L(a, a * b) + ' = ' + L(c, c * d)) + ', so ' + M(K(a - c) + 'x = ' + (c * d - a * b)) + '.');
    }),
    G('decimal-answer', function () {
      var k = rint(2, 9) * 2 + 1, a = 4, b = rint(1, 6), x = k / 4;
      return nm('Solve ' + M(a + P(1, b) + ' = ' + (k + a * b)) + '. Give a decimal.', x, M('4x = ' + k) + ', so ' + M('x = ' + x) + '.');
    }),
    G('expand', function () {
      var a = rint(3, 9), b = rint(1, 9), c = rint(3, 9);
      return mc('Open the bracket: ' + M(a + '(' + b + ' - ' + c + 'x)'), M(a * b + ' - ' + a * c + 'x'), [M(a * b + ' - ' + c + 'x'), M(a * b + ' + ' + a * c + 'x'), M((a + b) + ' - ' + a * c + 'x'), M(a * b + ' - ' + (a + c) + 'x')],
        'Multiply both terms inside by ' + M(a) + '.');
    }),
    G('check', function () {
      var a = rint(2, 9), b = nz(-9, 9), x = nz(-6, 6);
      return nm('Check an answer: put ' + M('x = ' + x) + ' into ' + M(a + '(2x ' + sg(b) + ')') + '. What is the value?', a * (2 * x + b), M(a + ' \\times ' + par(2 * x + b) + ' = ' + a * (2 * x + b)) + '.');
    }),
    G('collect', function () {
      var a = rint(2, 5), c = rint(7, 12), p = rint(1, 20), q = rint(1, 20);
      return mc('You have ' + M(a + 'x + ' + p + ' = ' + c + 'x - ' + q) + '. Which line comes next?', M((p + q) + ' = ' + (c - a) + 'x'),
        [M((p - q) + ' = ' + (c - a) + 'x'), M((p + q) + ' = ' + (c + a) + 'x'), M((p - q) + ' = ' + (c + a) + 'x')],
        'Move ' + M(a + 'x') + ' right and ' + M('-' + q) + ' left, changing signs.');
    }),
    fix('method', mc('What is the first step to solve ' + M('3(2 - 4x) = 5 - 8x') + '?', 'Multiply out the bracket', ['Divide 5 by 8', 'Add 4x to the left side only', 'Take away 3 from both sides'], 'Open brackets first.')),
    G('solve', function () {
      var x = nz(-8, 9), k = rint(2, 6), b = nz(-9, 9), m = rint(2, 9);
      return nm('Solve ' + M(k + P(1, b) + ' + ' + m + 'x = ' + (k * (x + b) + m * x)) + '.', x, M((k + m) + 'x = ' + ((k + m) * x)) + ', so ' + M('x = ' + x) + '.');
    }),
    fix('expand', mc('What is ' + M('3(2 - 4x)') + '?', M('6 - 12x'), [M('6 - 4x'), M('6 + 12x'), M('5 - 12x')], M('3 \\times 2 = 6') + ' and ' + M('3 \\times -4x = -12x') + '.'))
  ] };
  function a0(t) { return S([[t.a * t.b, ''], [t.a * t.c, 'x']]) + ' = ' + S([[t.e, ''], [t.d, 'x']]); }

  function bothSides(withDecimal) {
    var a = rint(2, 12), c = rint(2, 12), x = nz(-9, 9), b = nz(-20, 20);
    while (a === c) c = rint(2, 12);
    var d = (a - c) * x + b;
    return { a: a, b: b, c: c, d: d, x: x, eq: M(L(a, b) + ' = ' + S([[d, ''], [c, 'x']])) };
  }
  function solveBoth() { var t = bothSides(); return nm('Solve ' + t.eq + '.', t.x, M(S([[t.a - t.c, 'x']]) + ' = ' + (t.d - t.b)) + ', so ' + M('x = ' + t.x) + '.'); }
  B['2-4-T2'] = { title: 'Unknown on both sides', items: [
    G('solve', solveBoth),
    G('solve', solveBoth),
    G('solve-minus', function () {
      var a = rint(2, 9), c = rint(2, 9), x = nz(-8, 8), d = rint(1, 30), b = d - (a + c) * x;
      return nm('Solve ' + M(L(a, b) + ' = ' + d + ' - ' + c + 'x') + '.', x, M((a + c) + 'x = ' + (d - b)) + ', so ' + M('x = ' + x) + '.');
    }),
    G('decimal', function () {
      var c = rint(2, 6), a = c + 4, x = (rint(1, 15) * 2 + 1) / 4, b = rint(1, 9), d = 4 * x + b;
      return nm('Solve ' + M(L(a, b) + ' = ' + L(c, d)) + '. Give a decimal.', x, M('4x = ' + (d - b)) + ', so ' + M('x = ' + x) + '.');
    }),
    G('collect-line', function () {
      var t = bothSides();
      return mc('Collect the ' + M('x') + ' terms on the left and numbers on the right: ' + t.eq, M(S([[t.a - t.c, 'x']]) + ' = ' + (t.d - t.b)),
        [M(S([[t.a + t.c, 'x']]) + ' = ' + (t.d - t.b)), M(S([[t.a - t.c, 'x']]) + ' = ' + (t.d + t.b)), M(S([[t.a + t.c, 'x']]) + ' = ' + (t.d + t.b))],
        'A term that crosses the equals sign changes its sign.');
    }),
    G('choose-side', function () {
      var a = rint(2, 5), c = rint(6, 12);
      return mc('In ' + M(a + 'x - 3 = 7 + ' + c + 'x') + ', which side keeps the ' + M('x') + ' term positive?', 'The right side', ['The left side', 'Neither side can', 'Put them on the line in the middle'],
        M(c + 'x') + ' is bigger than ' + M(a + 'x') + ', so take ' + M(a + 'x') + ' from both sides.');
    }),
    G('check', function () {
      var t = bothSides();
      return nm(t.eq + ' has the answer ' + M('x = ' + t.x) + '. What value does each side have then?', t.a * t.x + t.b,
        M(t.a + ' \\times ' + par(t.x) + ' ' + sg(t.b) + ' = ' + (t.a * t.x + t.b)) + '.');
    }),
    G('word', function () {
      var a = rint(5, 9), c = rint(2, 4), x = rint(2, 12), d = rint(1, 9), b = (c - a) * x + d * 7;
      while (b === 0) { d = rint(1, 9); b = (c - a) * x + d * 7; }
      return nm('I think of a number. ' + a + ' times the number ' + (b < 0 ? 'take away ' + (-b) : 'plus ' + b) + ' equals ' + c + ' times the number plus ' + d * 7 + '. Find the number.', x,
        M(L(a, b) + ' = ' + L(c, d * 7)) + ', so ' + M('x = ' + x) + '.');
    }),
    fix('method', mc('Solve ' + M('4x - 13 = 17 + 8x') + '. Which is correct?', M('x = -7.5'), [M('x = 7.5'), M('x = -1'), M('x = 2.5')], M('-30 = 4x') + ', so ' + M('x = -7.5') + '.')),
    fix('sign', mc('You move ' + M('+8x') + ' to the other side of the equals sign. What does it become?', M('-8x'), [M('+8x'), M(F(1, '8x')), M(F('x', 8))], 'Its sign changes.'))
  ] };

  function fracEq(sign) {
    var p, q, a, b, x, m, t, l, v;
    do { p = rint(2, 6); q = rint(3, 8); a = nz(-9, 9); b = rint(2, 15); x = nz(-9, 15); m = 0;
      l = p * q / gcd(p, q); t = (l / p) * (x + a) + sign * (l / q) * (b - x); v = t / l;
    } while (p === q || l / p + -sign * (l / q) === 0 || (t * 10) % l !== 0 || t === 0);
    return { p: p, q: q, a: a, b: b, x: x, l: l, v: v, m: l / p, n: l / q, t: t,
      eq: M(F(L(1, a), p) + (sign < 0 ? ' - ' : ' + ') + F(b + ' - x', q) + ' = ' + v) };
  }
  function solveFrac(sign) {
    var e = fracEq(sign);
    return nm('Solve ' + e.eq + '.', e.x, 'Multiply by ' + M(e.l) + ': ' + M((e.m === 1 ? '' : e.m) + P(1, e.a) + (sign < 0 ? ' - ' : ' + ') + (e.n === 1 ? '' : e.n) + '(' + e.b + ' - x) = ' + e.t) + ', so ' + M('x = ' + e.x) + '.');
  }
  B['2-4-T3'] = { title: 'Solve an equation with fractions', items: [
    G('two-minus', function () { return solveFrac(-1); }),
    G('two-minus', function () { return solveFrac(-1); }),
    G('two-plus', function () { return solveFrac(1); }),
    G('one-fraction', function () {
      var p = rint(2, 9), x = nz(-10, 10), k = nz(-9, 9), a = rint(2, 6);
      while ((a * x + k) % p !== 0) { x = nz(-10, 10); k = nz(-9, 9); }
      var v = (a * x + k) / p;
      return nm('Solve ' + M(F(L(a, k), p) + ' = ' + v) + '.', x, M(L(a, k) + ' = ' + v * p) + ', so ' + M('x = ' + x) + '.');
    }),
    G('equal-fractions', function () {
      var p = rint(2, 6), x = nz(-8, 12), a = nz(-9, 9), q = p + rint(1, 4);
      var k = rint(1, 3);
      var b = k * q - x, c = k * p - x;
      return nm('Solve ' + M(F(L(1, b), q) + ' = ' + F(L(1, c), p)) + '.', x, 'Multiply across: ' + M(p + P(1, b) + ' = ' + q + P(1, c)) + ', so ' + M('x = ' + x) + '.');
    }),
    G('multiplier', function () {
      var p = rint(2, 9), q = rint(2, 9);
      while (p === q) q = rint(2, 9);
      return nm('What is the smallest multiplier that clears both fractions in ' + M(F('x + 3', p) + ' - ' + F('7 - x', q) + ' = 2') + '?', p * q / gcd(p, q), 'Use the lowest common multiple of ' + M(p) + ' and ' + M(q) + '.');
    }),
    G('subtract-bracket', function () {
      var n = rint(2, 9), b = rint(2, 9);
      return mc('Open the bracket: ' + M('-' + n + '(' + b + ' - x)'), M('-' + n * b + ' + ' + n + 'x'), [M('-' + n * b + ' - ' + n + 'x'), M('-' + n * b + ' - x'), M(n * b + ' - ' + n + 'x')],
        'A minus in front changes every sign inside.');
    }),
    G('with-x', function () {
      var p = rint(2, 5), q = p + rint(1, 3), l = p * q / gcd(p, q), x = l * nz(-4, 5);
      var v = x / p - x / q;
      return nm('Solve ' + M(F('x', p) + ' - ' + F('x', q) + ' = ' + v) + '.', x, 'Multiply by ' + M(l) + ': ' + M(K(l / p - l / q) + 'x = ' + v * l) + '.');
    }),
    fix('rule', mc('Multiply ' + M(F('x + 3', 4) + ' - ' + F('7 - x', 5) + ' = 4.3') + ' by 20.', M('5(x + 3) - 4(7 - x) = 86'), [M('5(x + 3) - 4(7 - x) = 4.3'), M('4(x + 3) - 5(7 - x) = 86'), M('5x + 3 - 28 - x = 86')],
      M('20 \\times 4.3 = 86') + ' and keep the brackets.')),
    fix('check', mc('How can you check your answer to an equation?', 'Put it into the original equation and see if both sides agree', ['Solve it again with the same steps only', 'Multiply the answer by the bottom numbers', 'See if the answer is a whole number'],
      'A correct answer makes both sides equal.'))
  ] };

  B['2-4-T4'] = { title: 'Solve an equation with an index', items: [
    G('positive', function () {
      var t = pick([[2, 3], [2, 5], [2, 6], [3, 3], [3, 4], [5, 3], [2, 7], [4, 3], [10, 4]]), m = nz(-4, 4);
      return nm('Solve ' + M(t[0] + '^{x ' + sg(m) + '} = ' + Math.pow(t[0], t[1])) + '.', t[1] - m,
        M(Math.pow(t[0], t[1]) + ' = ' + t[0] + '^{' + t[1] + '}') + ', so ' + M('x ' + sg(m) + ' = ' + t[1]) + '.');
    }),
    G('negative-power', function () {
      var t = pick([[2, 5, 4], [2, 6, 4], [3, 4, 2], [5, 2, 4], [2, 7, 4], [3, 3, 4], [2, 3, 2], [2, 5, 2], [3, 2, 4]]);
      var v = Math.pow(t[0], t[1]), x = -t[1] / t[2];
      return nm('Solve ' + M(t[0] + '^{-' + t[2] + 'x} = ' + v) + '. Give a decimal.', x, M(v + ' = ' + t[0] + '^{' + t[1] + '}') + ', so ' + M('-' + t[2] + 'x = ' + t[1]) + ' and ' + M('x = ' + x) + '.');
    }),
    G('one-over', function () {
      var t = pick([[2, 3], [2, 4], [3, 2], [3, 3], [5, 2], [7, 2], [2, 5]]);
      return nm('Solve ' + M(t[0] + '^{x} = ' + F(1, Math.pow(t[0], t[1]))) + '.', -t[1], 'One over gives a minus power: ' + M('x = -' + t[1]) + '.');
    }),
    G('change-base', function () {
      var t = pick([[4, 2, 2], [8, 2, 3], [9, 3, 2], [27, 3, 3], [25, 5, 2], [16, 2, 4]]), n = rint(2, 9);
      while ((n / t[2] * 100) % 1 !== 0) n = rint(2, 9);
      return nm('Solve ' + M(t[0] + '^{x} = ' + t[1] + '^{' + n + '}') + '. Give a decimal or whole number.', n / t[2],
        M(t[0] + ' = ' + t[1] + '^{' + t[2] + '}') + ', so ' + M(t[2] + 'x = ' + n) + '.');
    }),
    G('root', function () {
      var t = pick([[2, 2, 0.5], [3, 2, 0.5], [2, 4, 0.25], [5, 2, 0.5]]), k = rint(1, 3);
      var word = t[1] === 2 ? '\\sqrt{' + t[0] + '}' : '\\sqrt[4]{' + t[0] + '}';
      return nm('Solve ' + M(t[0] + '^{x} = ' + (k === 1 ? '' : t[0] + '^{' + k + '} \\times ') + word) + '. Give a decimal.', k === 1 ? t[2] : k + t[2],
        M(word + ' = ' + t[0] + '^{' + t[2] + '}') + (k === 1 ? '' : ', then add the powers') + ': ' + M('x = ' + (k === 1 ? t[2] : k + t[2])) + '.');
    }),
    G('linear-index', function () {
      var b = pick([2, 3, 5]), m = rint(2, 4), x = nz(-3, 4), e = rint(2, 4), c = e - m * x;
      return nm('Solve ' + M(b + '^{' + L(m, c) + '} = ' + Math.pow(b, e)) + '.', x, M(L(m, c) + ' = ' + e) + ', so ' + M('x = ' + x) + '.');
    }),
    G('write-power', function () {
      var t = pick([[2, 5], [2, 6], [3, 4], [5, 3], [2, 7], [3, 5], [4, 4]]);
      return nm(M(Math.pow(t[0], t[1]) + ' = ' + t[0] + '^{n}') + '. Find ' + M('n') + '.', t[1], 'Multiply ' + M(t[0]) + ' by itself ' + M(t[1]) + ' times.');
    }),
    fix('method', mc(M('3^{2x} = 3^{8}') + '. What does this tell you?', M('2x = 8'), [M('2x = ' + F(8, 3)), M('x = 8'), M('6x = 24^{2}')], 'Same base, so the powers are equal.')),
    fix('zero', nm('Solve ' + M('7^{x - 4} = 1') + '.', 4, M('1 = 7^{0}') + ', so ' + M('x - 4 = 0') + '.')),
    fix('method', mc('What is the best first step to solve ' + M('2^{-4x} = 32') + '?', 'Write 32 as a power of 2', ['Divide 32 by 2', 'Divide 32 by ' + M('-4'), 'Take the square root of 32'],
      M('32 = 2^{5}') + ', so the bases match.'))
  ] };

  /* ---------- 2-4-T5 : sqrt(n)(x - k sqrt(n)) = x + c sqrt(n) ---------- */
  function surd() {
    var n = pick([2, 3, 5, 6, 7]), k = rint(1, 4), c = rint(1, 5);
    /* x(sqrt n - 1) = kn + c sqrt n ; multiply by (sqrt n + 1) */
    var A = k * n + c * n, BB = k * n + c, D = n - 1;
    return { n: n, k: k, c: c, A: A, B: BB, D: D, r: '\\sqrt{' + n + '}',
      eq: M('\\sqrt{' + n + '}(x - ' + K(k) + '\\sqrt{' + n + '}) = x + ' + K(c) + '\\sqrt{' + n + '}') };
  }
  function sform(a, b, d, r) {
    var g = gcd(gcd(a, b), d); a /= g; b /= g; d /= g;
    var top = S([[a, ''], [b, r]]);
    return d === 1 ? top : F(top, d);
  }
  B['2-4-T5'] = { title: 'Set up an equation from a situation', items: [
    G('full-surd', function () {
      var t = surd();
      return mc('Solve ' + t.eq + '.', M('x = ' + sform(t.A, t.B, t.D, t.r)),
        [M('x = ' + sform(t.A, -t.B, t.D, t.r)), M('x = ' + sform(t.k * t.n, t.c, t.D, t.r)), M('x = ' + sform(t.B, t.A, t.D, t.r)), M('x = ' + sform(t.A, t.B, t.n + 1, t.r))],
        M('x(' + t.r + ' - 1) = ' + t.k * t.n + ' + ' + K(t.c) + t.r) + ', then multiply top and bottom by ' + M(t.r + ' + 1') + '.');
    }),
    G('expand-surd', function () {
      var t = surd();
      return nm('Expand ' + M(t.r + ' \\times ' + K(t.k) + t.r) + '. What number do you get?', t.k * t.n, M(t.r + ' \\times ' + t.r + ' = ' + t.n) + ', then times ' + M(t.k) + '.');
    }),
    G('collect-surd', function () {
      var t = surd();
      return mc('Collect the ' + M('x') + ' terms in ' + t.eq + '.', M('x(' + t.r + ' - 1) = ' + t.k * t.n + ' + ' + K(t.c) + t.r),
        [M('x(' + t.r + ' + 1) = ' + t.k * t.n + ' + ' + K(t.c) + t.r), M('x(' + t.r + ' - 1) = ' + K(t.c) + t.r + ' - ' + t.k * t.n), M('x(' + t.r + ' - 1) = ' + (t.k + t.c) + t.r)],
        'Open the bracket, then move ' + M('x') + ' left and ' + M('-' + t.k * t.n) + ' right.');
    }),
    G('rationalise', function () {
      var n = pick([2, 3, 5, 7, 11]), a = rint(1, 3);
      var r = '\\sqrt{' + n + '}';
      return mc('What do you multiply top and bottom by to remove the surd from the bottom of ' + M(F(5, r + ' - ' + a)) + '?', M(r + ' + ' + a), [M(r + ' - ' + a), M(r), M(a + ' - ' + r)],
        'Change the middle sign.');
    }),
    G('rationalise-value', function () {
      var n = pick([2, 3, 5, 6, 7, 11, 13]), a = rint(1, 3);
      while (n - a * a === 0) a = rint(1, 3);
      return nm('Work out ' + M('(\\sqrt{' + n + '} - ' + a + ')(\\sqrt{' + n + '} + ' + a + ')') + '.', n - a * a, M(n + ' - ' + a * a + ' = ' + (n - a * a)) + '.');
    }),
    G('word-equation', function () {
      var x = rint(3, 15), k = rint(2, 6), m = rint(1, 20);
      return nm('A pen costs ' + M('x') + ' dollars. A bag costs ' + m + ' dollars more than a pen. ' + k + ' pens and 1 bag cost ' + (k * x + x + m) + ' dollars. Find the cost of the bag in dollars.', x + m,
        M(k + 'x + (x + ' + m + ') = ' + (k * x + x + m)) + ', so ' + M('x = ' + x) + ' and the bag is ' + M(x + m) + '.');
    }),
    G('geometry-equation', function () {
      var w = rint(3, 20), m = rint(2, 12);
      return nm('A rectangle is ' + m + ' cm longer than it is wide. Its perimeter is ' + (4 * w + 2 * m) + ' cm. Find its width in cm.', w, M('4w + ' + 2 * m + ' = ' + (4 * w + 2 * m)) + ', so ' + M('w = ' + w) + '.');
    }),
    G('set-up', function () {
      var k = rint(2, 9), m = rint(1, 9), T = rint(20, 60);
      return mc('I multiply a number ' + M('n') + ' by ' + k + ' and then take away ' + m + '. The result is ' + T + '. Which equation is right?', M(k + 'n - ' + m + ' = ' + T),
        [M(k + '(n - ' + m + ') = ' + T), M(m + ' - ' + k + 'n = ' + T), M(k + 'n = ' + T + ' - ' + m)], 'Multiply first, then take away.');
    }),
    fix('expand-surd', mc('What is ' + M('\\sqrt{3}(x - 2\\sqrt{3})') + '?', M('\\sqrt{3}x - 6'), [M('\\sqrt{3}x - 2\\sqrt{3}'), M('\\sqrt{3}x - 2'), M('3x - 6')], M('\\sqrt{3} \\times 2\\sqrt{3} = 6') + '.')),
    fix('form', mc('In the form ' + M('a + b\\sqrt{3}') + ', what is ' + M(F('12 + 4\\sqrt{3}', 2)) + '?', M('6 + 2\\sqrt{3}'), [M('6 + 4\\sqrt{3}'), M('12 + 2\\sqrt{3}'), M('8\\sqrt{3}')], 'Divide both terms by 2.'))
  ] };

  function sim() {
    var x = nz(-6, 9), y = nz(-6, 9), a = rint(2, 6), b = rint(1, 5), k = rint(2, 3), c = rint(2, 9), s = pick([1, -1]);
    var d = s * k * b;
    while (a * d - b * c === 0) c = rint(2, 11);
    return { x: x, y: y, a: a, b: b, c: c, d: d, k: k, e: a * x + b * y, f: c * x + d * y,
      eq: M(S([[a, 'x'], [b, 'y']]) + ' = ' + (a * x + b * y)) + ' and ' + M(S([[c, 'x'], [d, 'y']]) + ' = ' + (c * x + d * y)) };
  }
  function simAns(v) {
    var t = sim();
    return nm('Solve ' + t.eq + '. Give the value of ' + M(v) + '.', t[v],
      'Multiply the first equation by ' + M(t.k) + ', then ' + (t.d > 0 ? 'subtract' : 'add') + ' to remove ' + M('y') + '. This gives ' + M('x = ' + t.x + ', y = ' + t.y) + '.');
  }
  B['2-4-T6'] = { title: 'Solve a pair of equations by elimination', items: [
    G('solve-x', function () { return simAns('x'); }),
    G('solve-x', function () { return simAns('x'); }),
    G('solve-y', function () { return simAns('y'); }),
    G('solve-y', function () { return simAns('y'); }),
    G('multiply', function () {
      var t = sim();
      return mc('Multiply ' + M(S([[t.a, 'x'], [t.b, 'y']]) + ' = ' + t.e) + ' by ' + M(t.k) + '.', M(S([[t.k * t.a, 'x'], [t.k * t.b, 'y']]) + ' = ' + t.k * t.e),
        [M(S([[t.k * t.a, 'x'], [t.k * t.b, 'y']]) + ' = ' + (t.e === 0 ? t.k : t.e)), M(S([[t.a, 'x'], [t.k * t.b, 'y']]) + ' = ' + t.k * t.e), M(S([[t.k * t.a, 'x'], [t.b, 'y']]) + ' = ' + (t.k + t.e + 1))],
        'Multiply every term, also the number on the right.');
    }),
    G('second-letter', function () {
      var x = nz(-6, 9), y = nz(-6, 9), a = rint(2, 7), b = rint(2, 6), e = a * x + b * y;
      return nm('In ' + M(S([[a, 'x'], [b, 'y']]) + ' = ' + e) + ', you know ' + M('x = ' + x) + '. Find ' + M('y') + '.', y, M(b + 'y = ' + (e - a * x)) + ', so ' + M('y = ' + y) + '.');
    }),
    G('add', function () {
      var x = nz(-8, 9), y = nz(-8, 9), a = rint(2, 7), c = rint(2, 7), b = rint(2, 6);
      return nm('Add the equations ' + M(S([[a, 'x'], [b, 'y']]) + ' = ' + (a * x + b * y)) + ' and ' + M(S([[c, 'x'], [-b, 'y']]) + ' = ' + (c * x - b * y)) + '. Find ' + M('x') + '.', x,
        M((a + c) + 'x = ' + (a + c) * x) + ', so ' + M('x = ' + x) + '.');
    }),
    fix('sign-rule', mc('The ' + M('y') + ' terms are ' + M('+4y') + ' and ' + M('-4y') + '. What do you do to remove ' + M('y') + '?', 'Add the equations', ['Subtract the equations', 'Multiply the equations together', 'Divide one by the other'],
      M('+4y + (-4y) = 0') + '.')),
    fix('sign-rule', mc('The ' + M('x') + ' terms in both equations are ' + M('5x') + '. What do you do to remove ' + M('x') + '?', 'Subtract the equations', ['Add the equations', 'Multiply by 5', 'Divide both by ' + M('x')],
      M('5x - 5x = 0') + '.')),
    fix('choose', mc('For ' + M('3x + 2y = 15') + ' and ' + M('10x - 4y = 2') + ', what is the easiest step?', 'Multiply the first equation by 2', ['Multiply the first equation by 10', 'Multiply the second equation by 3', 'Add the equations now'],
      'Then ' + M('4y') + ' and ' + M('-4y') + ' cancel when you add.'))
  ] };

  /* ---------- 2-5 ---------- */
  function dp() { var k = rint(2, 12), x = rint(2, 10), x2 = rint(2, 15); while (x2 === x) x2 = rint(2, 15); return { k: k, x: x, x2: x2 }; }
  B['2-5-T1'] = { title: 'Direct proportion - y proportional to x', items: [
    G('find-k', function () {
      var t = dp();
      return nm(M('y') + ' is directly proportional to ' + M('x') + '. ' + M('y = ' + t.k * t.x) + ' when ' + M('x = ' + t.x) + '. Find the constant ' + M('k') + ' in ' + M('y = kx') + '.', t.k,
        M('k = ' + t.k * t.x + ' \\div ' + t.x + ' = ' + t.k) + '.');
    }),
    G('formula', function () {
      var t = dp(), y = t.k * t.x;
      return mc(M('y') + ' is directly proportional to ' + M('x') + '. ' + M('y = ' + y) + ' when ' + M('x = ' + t.x) + '. Find a formula for ' + M('y') + '.', M('y = ' + t.k + 'x'),
        [M('y = ' + F(y * t.x, 'x')), M('y = x + ' + (y - t.x)), M('y = ' + y + 'x'), M('y = ' + (t.k + 1) + 'x')], M('k = ' + t.k) + '.');
    }),
    G('new-value', function () {
      var t = dp();
      return nm(M('y') + ' is directly proportional to ' + M('x') + '. ' + M('y = ' + t.k * t.x) + ' when ' + M('x = ' + t.x) + '. Find ' + M('y') + ' when ' + M('x = ' + t.x2) + '.', t.k * t.x2,
        M('y = ' + t.k + 'x = ' + t.k * t.x2) + '.');
    }),
    G('backwards', function () {
      var t = dp();
      return nm(M('P') + ' is directly proportional to ' + M('q') + '. ' + M('P = ' + t.k * t.x) + ' when ' + M('q = ' + t.x) + '. Find ' + M('q') + ' when ' + M('P = ' + t.k * t.x2) + '.', t.x2,
        M('P = ' + t.k + 'q') + ', so ' + M('q = ' + t.k * t.x2 + ' \\div ' + t.k + ' = ' + t.x2) + '.');
    }),
    G('root-find-k', function () {
      var k = rint(2, 12), r = rint(2, 12);
      return nm(M('T') + ' is directly proportional to ' + M('\\sqrt{x}') + '. ' + M('T = ' + k * r) + ' when ' + M('x = ' + r * r) + '. Find ' + M('k') + ' in ' + M('T = k\\sqrt{x}') + '.', k,
        M(k * r + ' = ' + r + 'k') + ', so ' + M('k = ' + k) + '.');
    }),
    G('root-value', function () {
      var k = rint(2, 12), r = rint(2, 9), s = rint(2, 12);
      while (r === s) s = rint(2, 12);
      return nm(M('T') + ' is directly proportional to ' + M('\\sqrt{x}') + '. ' + M('T = ' + k * r) + ' when ' + M('x = ' + r * r) + '. Find ' + M('T') + ' when ' + M('x = ' + s * s) + '.', k * s,
        M('T = ' + k + '\\sqrt{x} = ' + k + ' \\times ' + s + ' = ' + k * s) + '.');
    }),
    G('root-backwards', function () {
      var k = rint(2, 12), r = rint(2, 9), s = rint(2, 12);
      while (r === s) s = rint(2, 12);
      return nm(M('T = k\\sqrt{x}') + '. ' + M('T = ' + k * r) + ' when ' + M('x = ' + r * r) + '. Find ' + M('x') + ' when ' + M('T = ' + k * s) + '.', s * s,
        M('\\sqrt{x} = ' + s) + ', so ' + M('x = ' + s * s) + '.');
    }),
    G('double', function () {
      var m = rint(2, 6);
      return nm(M('y') + ' is directly proportional to ' + M('x') + '. ' + M('x') + ' is multiplied by ' + M(m) + '. What number is ' + M('y') + ' multiplied by?', m, 'In direct proportion, both change by the same factor.');
    }),
    fix('statement', mc(M('T') + ' is directly proportional to ' + M('\\sqrt{x}') + '. Which formula is right?', M('T = k\\sqrt{x}'), [M('T = kx'), M('T = ' + F('k', '\\sqrt{x}')), M('T = \\sqrt{x} + k')],
      'Change the proportional sign into ' + M('= k \\times') + '.')),
    fix('statement', mc('Which table shows ' + M('y') + ' directly proportional to ' + M('x') + '?', M('(x, y) = (2, 6), (5, 15)'), [M('(x, y) = (2, 6), (5, 9)'), M('(x, y) = (2, 6), (6, 2)'), M('(x, y) = (2, 4), (5, 25)')],
      M('y \\div x') + ' is 3 for both pairs.'))
  ] };

  function dpw() {
    var k = pick([0.5, 2, 3, 4, 5, 0.25]), n = pick([2, 3]), a = pick([2, 4]), b = rint(3, 8);
    while (b === a) b = rint(3, 8);
    return { k: k, n: n, a: a, b: b, ya: k * Math.pow(a, n), yb: k * Math.pow(b, n), word: n === 2 ? 'square' : 'cube' };
  }
  function said(t) { return M('D') + ' is directly proportional to the ' + t.word + ' of ' + M('t') + '. ' + M('D = ' + t.ya) + ' when ' + M('t = ' + t.a) + '. '; }
  B['2-5-T2'] = { title: 'Direct proportion with a square or cube', items: [
    G('find-k', function () {
      var t = dpw();
      return nm(said(t) + 'Find ' + M('k') + ' in ' + M('D = kt^{' + t.n + '}') + '.', t.k, M(t.ya + ' = k \\times ' + Math.pow(t.a, t.n)) + ', so ' + M('k = ' + t.k) + '.');
    }),
    G('formula', function () {
      var t = dpw();
      return mc(said(t) + 'Find a formula for ' + M('D') + '.', M('D = ' + t.k + 't^{' + t.n + '}'),
        [M('D = ' + K(t.ya / t.a) + 't'), M('D = ' + t.k + 't^{' + (5 - t.n) + '}'), M('D = (' + t.k + 't)^{' + t.n + '}'), M('D = ' + (t.k + 1) + 't^{' + t.n + '}')],
        M('k = ' + t.ya + ' \\div ' + Math.pow(t.a, t.n) + ' = ' + t.k) + '.');
    }),
    G('new-value', function () {
      var t = dpw();
      return nm(said(t) + 'Find ' + M('D') + ' when ' + M('t = ' + t.b) + '.', t.yb, M('D = ' + t.k + ' \\times ' + t.b + '^{' + t.n + '} = ' + t.yb) + '.');
    }),
    G('new-value', function () {
      var t = dpw();
      return nm(said(t) + 'Find ' + M('D') + ' when ' + M('t = 10') + '.', t.k * Math.pow(10, t.n), M('D = ' + t.k + ' \\times 10^{' + t.n + '} = ' + t.k * Math.pow(10, t.n)) + '.');
    }),
    G('backwards', function () {
      var t = dpw();
      return nm(said(t) + 'Find the positive value of ' + M('t') + ' when ' + M('D = ' + t.yb) + '.', t.b,
        M('t^{' + t.n + '} = ' + Math.pow(t.b, t.n)) + ', so ' + M('t = ' + t.b) + '.');
    }),
    G('backwards', function () {
      var k = rint(2, 9), r = rint(3, 12);
      return nm(M('y = ' + k + 'x^{2}') + ' and ' + M('x') + ' is positive. Find ' + M('x') + ' when ' + M('y = ' + k * r * r) + '.', r, M('x^{2} = ' + r * r) + ', so ' + M('x = ' + r) + '.');
    }),
    G('scale-factor', function () {
      var m = rint(2, 5), n = pick([2, 3]);
      return nm(M('y') + ' is directly proportional to the ' + (n === 2 ? 'square' : 'cube') + ' of ' + M('x') + '. ' + M('x') + ' is multiplied by ' + M(m) + '. What number is ' + M('y') + ' multiplied by?', Math.pow(m, n),
        M(m + '^{' + n + '} = ' + Math.pow(m, n)) + '.');
    }),
    fix('statement', mc(M('D') + ' varies directly as ' + M('t^{2}') + '. Which formula is right?', M('D = kt^{2}'), [M('D = k^{2}t^{2}'), M('D = 2kt'), M('D = ' + F('k', 't^{2}'))], 'The power stays on ' + M('t') + ', not on ' + M('k') + '.')),
    fix('statement', mc(M('V') + ' is directly proportional to the cube of ' + M('r') + '. Which is right?', M('V = kr^{3}'), [M('V = 3kr'), M('V = k\\sqrt[3]{r}'), M('V = kr^{2}')], 'Cube means power 3.')),
    fix('order', mc('To find ' + M('t') + ' from ' + M('50 = ' + F(1, 2) + 't^{2}') + ', which is correct?', M('t^{2} = 100') + ', so ' + M('t = 10'), [M('t^{2} = 25') + ', so ' + M('t = 5'), M('t = 100'), M('t = \\sqrt{50}')],
      'Get ' + M('t^{2}') + ' alone first, then square root.'))
  ] };
})();
