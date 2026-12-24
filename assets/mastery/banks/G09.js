/* Group G09 mastery bank: circle theorems, Pythagoras and trigonometry, mensuration of 2D shapes. Original questions, not copied from past papers. */
(function () {
  'use strict';
  var B = window.MASTERY_BANKS = window.MASTERY_BANKS || {};
  var R = window.Mastery;
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function rint(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
  function even(lo, hi) { return 2 * rint(Math.ceil(lo / 2), Math.floor(hi / 2)); }
  function clean(x) { return Math.round(x * 1e6) / 1e6; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function fr(n, d) { var g = gcd(n, d); n /= g; d /= g; if (d < 0) { n = -n; d = -d; } if (d === 1) return String(n); return (n < 0 ? '-' : '') + '\\frac{' + Math.abs(n) + '}{' + d + '}'; }
  function sg(n) { n = clean(n); return n > 0 ? ' + ' + n : n < 0 ? ' - ' + (-n) : ''; }
  function lin(a, b) { if (a === 0) return String(b); return (a === 1 ? 'x' : a === -1 ? '-x' : a + 'x') + sg(b); }
  function M(s) { return '$' + s + '$'; }
  function dg(a) { return M(a + '^\\circ'); }
  function rad(d) { return d * Math.PI / 180; }
  function sin(d) { return Math.sin(rad(d)); }
  function cos(d) { return Math.cos(rad(d)); }
  function tan(d) { return Math.tan(rad(d)); }
  function asin(x) { return Math.asin(x) * 180 / Math.PI; }
  function acos(x) { return Math.acos(x) * 180 / Math.PI; }
  function atan(x) { return Math.atan(x) * 180 / Math.PI; }
  var PI = Math.PI;
  var TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]];
  function triple() { var t = pick(TRIPLES.slice(0, 4)), k = t[2] < 20 ? rint(1, 3) : 1; return [t[0] * k, t[1] * k, t[2] * k]; }

  function S(skill, o) { o.skill = skill; return o; }
  function G(skill, fn) { return { skill: skill, gen: fn }; }
  function mc(q, right, wrongs, why) {
    var opts = [right];
    wrongs.forEach(function (w) { if (opts.length < 4 && opts.indexOf(w) < 0) opts.push(w); });
    return { kind: 'mcq', q: q, options: opts, answer: 0, why: why };
  }
  /* exact number answer */
  function nm(q, ans, why, unit) {
    ans = clean(ans);
    return { kind: 'num', q: q, answer: ans, tol: 1e-9, unit: unit || '', display: M(String(ans)), why: why };
  }
  /* 3 significant figures */
  function s3(q, v, why, unit) {
    var a = R.roundSf(v, 3), tol = 0.5 * Math.pow(10, Math.floor(Math.log(Math.abs(a)) / Math.LN10) - 2);
    return { kind: 'num', q: q + ' Give your answer to 3 significant figures.', answer: a, tol: tol, unit: unit || '', display: M(R.fmtSf(a, 3)), why: why + ' Answer: ' + M(R.fmtSf(a, 3)) + '.' };
  }
  /* 1 decimal place */
  function d1(q, v, why, unit) {
    var a = R.roundDp(v, 1);
    return { kind: 'num', q: q + ' Give your answer to 1 decimal place.', answer: a, tol: 0.05, unit: unit === undefined ? 'degrees' : unit, display: M(a.toFixed(1)), why: why + ' Answer: ' + M(a.toFixed(1)) + '.' };
  }

  /* ================= 4-6-T5 tangent and radius ================= */
  var TAN = '$PT$ is a tangent to a circle with centre $O$. It touches the circle at $T$. ';
  B['4-6-T5'] = { title: 'Tangent and radius meet at a right angle', items: [
    G('find-angle', function () { var a = rint(25, 70); return nm(TAN + 'Angle $TOP$ is ' + dg(a) + '. Work out angle $TPO$.', 90 - a, 'Angle $OTP$ is $90^\\circ$ (tangent meets radius). ' + M('180 - 90 - ' + a + ' = ' + (90 - a)) + '.', 'degrees'); }),
    G('find-angle', function () { var a = rint(20, 65); return nm(TAN + 'Angle $TPO$ is ' + dg(a) + '. Work out angle $TOP$.', 90 - a, 'Angle $OTP = 90^\\circ$. ' + M('180 - 90 - ' + a + ' = ' + (90 - a)) + '.', 'degrees'); }),
    G('chord', function () { var a = rint(15, 70); return nm(TAN + '$A$ is another point on the circle. Angle $OTA$ is ' + dg(a) + '. Angle $OTA$ is inside angle $OTP$. Work out angle $ATP$.', 90 - a, 'Angle $OTP = 90^\\circ$, so angle $ATP = ' + '90 - ' + a + ' = ' + (90 - a) + '$.', 'degrees'); }),
    G('chord', function () { var d = rint(20, 75); return nm(TAN + '$A$ is another point on the circle. The acute angle between the chord $TA$ and the tangent is ' + dg(d) + '. Work out angle $TOA$.', 2 * d, 'Angle $OTA = 90 - ' + d + ' = ' + (90 - d) + '$. $OT = OA$, so angle $TOA = 180 - 2 \\times ' + (90 - d) + ' = ' + 2 * d + '$.', 'degrees'); }),
    G('two-tangents', function () { var a = rint(100, 150); return nm('$PA$ and $PB$ are tangents to a circle with centre $O$, touching at $A$ and $B$. Angle $AOB$ is ' + dg(a) + '. Work out angle $APB$.', 180 - a, 'The angles at $A$ and $B$ are $90^\\circ$. In the quadrilateral ' + M('360 - 90 - 90 - ' + a + ' = ' + (180 - a)) + '.', 'degrees'); }),
    G('two-tangents', function () { var p = even(30, 80); return nm('$PA$ and $PB$ are tangents to a circle with centre $O$, touching at $A$ and $B$. Angle $APB$ is ' + dg(p) + '. Work out angle $OAB$.', p / 2, '$PA = PB$, so angle $PAB = ' + (180 - p) / 2 + '$. Then angle $OAB = 90 - ' + (180 - p) / 2 + ' = ' + p / 2 + '$.', 'degrees'); }),
    G('mixed', function () { var p = even(20, 60); return nm(TAN + 'The straight line $PO$ cuts the circle at $A$, then goes through $O$ and meets the circle again at $B$. Angle $TPO$ is ' + dg(p) + '. Work out angle $TBA$.', (90 - p) / 2, 'Angle $TOA = 90 - ' + p + ' = ' + (90 - p) + '$. The angle at the centre is twice the angle at the circumference, so halve it.', 'degrees'); }),
    G('length', function () { var t = triple(); return nm(TAN + 'The radius is $' + t[0] + '$ cm and $OP = ' + t[2] + '$ cm. Work out the length $PT$.', t[1], 'Angle $OTP = 90^\\circ$, so ' + M('PT^2 = ' + t[2] + '^2 - ' + t[0] + '^2') + '.', 'cm'); }),
    G('length', function () { var t = triple(); return nm(TAN + '$PT = ' + t[1] + '$ cm and the radius is $' + t[0] + '$ cm. Work out the length $OP$.', t[2], '$OP$ is the hypotenuse: ' + M('OP^2 = ' + t[0] + '^2 + ' + t[1] + '^2') + '.', 'cm'); }),
    S('where-90', mc(TAN + 'Where is the right angle?', 'Between $PT$ and the radius $OT$', ['Between $PT$ and any chord from $T$', 'Between $OP$ and the radius $OT$', 'At the centre $O$'], 'The tangent meets the radius at $90^\\circ$ at the touching point.')),
    S('where-90', mc(TAN + '$A$ is another point on the circle. Why is triangle $OTA$ isosceles?', '$OT$ and $OA$ are both radii', ['The tangent makes it isosceles', '$TA$ and $PT$ are equal', 'Angle $OTA$ is $90^\\circ$'], 'All radii of one circle are equal.'))
  ] };

  /* ================= 4-6-T6 alternate segment ================= */
  var ALT = '$PTQ$ is a straight line. It is a tangent to a circle at $T$. $A$ and $B$ are points on the circle. $A$ is on the same side as $P$, and $B$ is on the same side as $Q$. ';
  var AS = 'Alternate segment theorem';
  B['4-6-T6'] = { title: 'Alternate segment theorem', items: [
    G('direct', function () { var x = rint(28, 80); return nm(ALT + 'Angle $QTB$ is ' + dg(x) + '. Work out angle $TAB$.', x, AS + ': angle $TAB$ = angle $QTB = ' + x + '^\\circ$.', 'degrees'); }),
    G('direct', function () { var x = rint(28, 80); return nm(ALT + 'Angle $TBA$ is ' + dg(x) + '. Work out angle $PTA$.', x, AS + ': angle $PTA$ = angle $TBA = ' + x + '^\\circ$.', 'degrees'); }),
    G('triangle', function () { var x = rint(30, 70), y = rint(35, 75); return nm(ALT + 'Angle $QTB$ is ' + dg(x) + ' and angle $ATB$ is ' + dg(y) + '. Work out angle $TBA$.', 180 - x - y, 'Angle $TAB = ' + x + '$ (alternate segment). ' + M('180 - ' + x + ' - ' + y + ' = ' + (180 - x - y)) + '.', 'degrees'); }),
    G('triangle', function () { var a = rint(30, 70), b = rint(30, 70); return nm(ALT + 'Angle $PTA$ is ' + dg(a) + ' and angle $QTB$ is ' + dg(b) + '. Work out angle $ATB$.', 180 - a - b, 'Angles on a straight line: ' + M('180 - ' + a + ' - ' + b + ' = ' + (180 - a - b)) + '.', 'degrees'); }),
    G('isosceles', function () { var x = rint(35, 75); return nm(ALT + '$TA = TB$. Angle $QTB$ is ' + dg(x) + '. Work out angle $ATB$.', 180 - 2 * x, 'Angle $TAB = ' + x + '$ (alternate segment). $TA = TB$, so angle $TBA = ' + x + '$ too. ' + M('180 - 2 \\times ' + x + ' = ' + (180 - 2 * x)) + '.', 'degrees'); }),
    G('diameter', function () { var x = rint(25, 70); return nm(ALT + '$TA$ is a diameter. Angle $QTB$ is ' + dg(x) + '. Work out angle $ATB$.', 90 - x, 'Angle $TBA = 90^\\circ$ (angle in a semicircle) and angle $TAB = ' + x + '$ (alternate segment). So angle $ATB = 90 - ' + x + ' = ' + (90 - x) + '$.', 'degrees'); }),
    G('two-tangents', function () { var p = even(30, 90); return nm('$PA$ and $PB$ are tangents to a circle, touching at $A$ and $B$. $C$ is a point on the longer arc $AB$. Angle $APB$ is ' + dg(p) + '. Work out angle $ACB$.', (180 - p) / 2, '$PA = PB$, so angle $PAB = ' + (180 - p) / 2 + '$. By the alternate segment theorem, angle $ACB$ is the same.', 'degrees'); }),
    G('centre', function () { var x = rint(30, 75); return nm(ALT + 'The centre of the circle is $O$. Angle $QTB$ is ' + dg(x) + '. Work out angle $TOB$.', 2 * x, 'Angle $TAB = ' + x + '$ (alternate segment). The angle at the centre is twice this: $' + 2 * x + '$.', 'degrees'); }),
    S('which', mc(ALT + 'Which angle is equal to angle $QTB$?', 'Angle $TAB$', ['Angle $TBA$', 'Angle $ATB$', 'Angle $PTA$'], 'Use the angle at the circumference on the other side of chord $TB$.')),
    S('which', mc(ALT + 'Which angle is equal to angle $PTA$?', 'Angle $TBA$', ['Angle $TAB$', 'Angle $ATB$', 'Angle $QTB$'], 'The chord is $TA$. The angle on the far side of $TA$ is angle $TBA$.')),
    S('reason', mc('The angle between a tangent and a chord equals the angle in the other segment. What is the name of this rule?', AS, ['Angle in a semicircle', 'Angles in the same segment', 'Opposite angles of a cyclic quadrilateral'], 'Write these words as your reason.'))
  ] };

  /* ================= 4-6-T7 intersecting chords ================= */
  var CH = 'Two chords $AB$ and $CD$ of a circle cross at $P$. ';
  function four() { var m, n, p, q; do { m = rint(2, 4); n = rint(2, 4); p = rint(2, 5); q = rint(2, 5); } while (m === q || n === p); return { a: m * n, b: p * q, c: m * p, d: n * q }; }
  var RULE = 'Rule: $AP \\times PB = CP \\times PD$. ';
  B['4-6-T7'] = { title: 'Intersecting chords inside the circle', items: [
    G('find-piece', function () { var f = four(); return nm(CH + '$AP = ' + f.a + '$ cm, $PB = ' + f.b + '$ cm and $CP = ' + f.c + '$ cm. Work out $PD$.', f.d, RULE + M(f.a + ' \\times ' + f.b + ' \\div ' + f.c + ' = ' + f.d) + '.', 'cm'); }),
    G('find-piece', function () { var f = four(); return nm(CH + '$CP = ' + f.c + '$ cm, $PD = ' + f.d + '$ cm and $PB = ' + f.b + '$ cm. Work out $AP$.', f.a, RULE + M(f.c + ' \\times ' + f.d + ' \\div ' + f.b + ' = ' + f.a) + '.', 'cm'); }),
    G('whole-chord', function () { var f = four(); return nm(CH + '$AP = ' + f.a + '$ cm, $PB = ' + f.b + '$ cm and $CP = ' + f.c + '$ cm. Work out the length of $CD$.', f.c + f.d, RULE + '$PD = ' + f.d + '$, so $CD = ' + f.c + ' + ' + f.d + '$.', 'cm'); }),
    G('whole-chord', function () { var f = four(); return nm(CH + '$AB = ' + (f.a + f.b) + '$ cm, $AP = ' + f.a + '$ cm and $CP = ' + f.c + '$ cm. Work out $PD$.', f.d, '$PB = ' + (f.a + f.b) + ' - ' + f.a + ' = ' + f.b + '$. ' + RULE + 'So $PD = ' + f.d + '$.', 'cm'); }),
    G('radius', function () { var a = pick([2, 4, 8]), k = rint(2, 4), h = a * k / (a === 2 ? 1 : 2); var b = h * h / a; return nm('$AB$ is a diameter of a circle. It crosses the chord $CD$ at $P$. $P$ is the middle of $CD$. $CD = ' + 2 * h + '$ cm and $AP = ' + a + '$ cm. Work out the radius.', (a + b) / 2, '$' + a + ' \\times PB = ' + h + ' \\times ' + h + '$, so $PB = ' + clean(b) + '$. Radius is half of $' + a + ' + ' + clean(b) + '$.', 'cm'); }),
    G('radius', function () { var c = rint(3, 6), k = rint(2, 3), a = c, b = k * k * c, d = k * c; var cp = k * c; return nm('$AB$ is a diameter of a circle. It crosses a chord $CD$ at $P$. $AP = ' + a + '$ cm, $CP = ' + cp + '$ cm and $PD = ' + d + '$ cm. Work out the radius.', (a + b) / 2, '$PB = ' + cp + ' \\times ' + d + ' \\div ' + a + ' = ' + b + '$. Diameter $= ' + (a + b) + '$, then halve it.', 'cm'); }),
    G('algebra', function () { var x = rint(3, 9), k = pick([2, 3, 4]), prod = k * x * x, cs = [], c, d, i; for (i = 2; i <= 30; i++) if (prod % i === 0 && i !== x && i !== k * x && prod / i <= 60) cs.push(i); c = cs.length ? pick(cs) : 1; d = prod / c; return nm(CH + '$AP = x$ cm, $PB = ' + k + 'x$ cm, $CP = ' + c + '$ cm and $PD = ' + d + '$ cm. Work out $x$.', x, '$x \\times ' + k + 'x = ' + c + ' \\times ' + d + ' = ' + c * d + '$, so $x^2 = ' + x * x + '$.', 'cm'); }),
    G('algebra', function () { var x = rint(2, 6), k = rint(1, 5), a = x, b = x + k, prod = a * b; var c = x * 1, d = b; if (x > 1) { c = 1; d = prod; for (var i = 2; i * i <= prod; i++) if (prod % i === 0 && i !== x && i !== b) { c = i; d = prod / i; } } return nm(CH + '$AP = x$ cm, $PB = (x + ' + k + ')$ cm, $CP = ' + c + '$ cm and $PD = ' + d + '$ cm. Work out $x$.', x, '$x(x + ' + k + ') = ' + prod + '$, so $x^2 + ' + lin(k, -prod) + ' = 0$. The positive answer is $x = ' + x + '$.', 'cm'); }),
    S('rule', mc(CH + 'Which equation is correct?', '$AP \\times PB = CP \\times PD$', ['$AP + PB = CP + PD$', '$AP \\times CP = PB \\times PD$', '$AP \\times AB = CP \\times CD$'], 'Multiply the two pieces of one chord. It equals the product for the other chord.')),
    G('rule', function () { var f = four(); return mc(CH + '$AP = ' + f.a + '$, $PB = x$, $CP = ' + f.c + '$ and $PD = ' + f.d + '$. Which equation is correct?', M(f.a + 'x = ' + f.c + ' \\times ' + f.d), [M(f.a + ' + x = ' + f.c + ' + ' + f.d), M(f.c + 'x = ' + f.a + ' \\times ' + f.d), M(f.d + 'x = ' + f.a + ' \\times ' + f.c), M('x = ' + f.a + ' \\times ' + f.c + ' \\times ' + f.d)], 'Keep each chord together.'); })
  ] };

  /* ================= 4-6-T8 lines meeting outside ================= */
  var OUT = '$PAB$ and $PCD$ are straight lines from a point $P$ outside a circle. $A$, $B$, $C$ and $D$ are on the circle. ';
  function sec() { var m, n, p, q; do { m = rint(2, 4); n = rint(2, 4); p = rint(2, 6); q = rint(2, 6); } while (!(p * q > m * n && n * q > m * p) || p === n || m === q); return { pa: m * n, pb: p * q, pc: m * p, pd: n * q }; }
  var SR = 'Rule: $PA \\times PB = PC \\times PD$. ';
  B['4-6-T8'] = { title: 'Lines meeting outside the circle', items: [
    G('whole-line', function () { var s = sec(); return nm(OUT + '$PA = ' + s.pa + '$ cm, $PB = ' + s.pb + '$ cm and $PC = ' + s.pc + '$ cm. Work out $PD$.', s.pd, SR + M(s.pa + ' \\times ' + s.pb + ' \\div ' + s.pc + ' = ' + s.pd) + '.', 'cm'); }),
    G('whole-line', function () { var s = sec(); return nm(OUT + '$PA = ' + s.pa + '$ cm, $AB = ' + (s.pb - s.pa) + '$ cm and $PC = ' + s.pc + '$ cm. Work out $PD$.', s.pd, '$PB = ' + s.pb + '$. ' + SR + 'So $PD = ' + s.pd + '$.', 'cm'); }),
    G('inside-part', function () { var s = sec(); return nm(OUT + '$PA = ' + s.pa + '$ cm, $PB = ' + s.pb + '$ cm and $PC = ' + s.pc + '$ cm. Work out $CD$.', s.pd - s.pc, SR + '$PD = ' + s.pd + '$, so $CD = ' + s.pd + ' - ' + s.pc + '$.', 'cm'); }),
    G('inside-part', function () { var s = sec(); return nm(OUT + '$PC = ' + s.pc + '$ cm, $PD = ' + s.pd + '$ cm and $PB = ' + s.pb + '$ cm. Work out $AB$.', s.pb - s.pa, SR + '$PA = ' + s.pa + '$, so $AB = ' + s.pb + ' - ' + s.pa + '$.', 'cm'); }),
    G('outside-part', function () { var s = sec(); return nm(OUT + '$PD = ' + s.pd + '$ cm, $PC = ' + s.pc + '$ cm and $PB = ' + s.pb + '$ cm. Work out $PA$.', s.pa, SR + M('PA = ' + s.pc + ' \\times ' + s.pd + ' \\div ' + s.pb + ' = ' + s.pa) + '.', 'cm'); }),
    G('algebra', function () { var x = rint(2, 8), k = rint(2, 7), prod = x * (x + k), c = 1, d = prod, i; for (i = 2; i * i <= prod; i++) if (prod % i === 0 && i !== x && i !== x + k) { c = i; d = prod / i; } return nm(OUT + '$PA = x$ cm, $AB = ' + k + '$ cm, $PC = ' + c + '$ cm and $PD = ' + d + '$ cm. Work out $x$.', x, '$x(x + ' + k + ') = ' + prod + '$. The positive answer is $x = ' + x + '$.', 'cm'); }),
    G('equation', function () { var a = rint(2, 6), c = a + rint(1, 3), k = rint(2, 8); return mc(OUT + '$PA = ' + a + '$, $AB = x$, $PC = ' + c + '$ and $CD = ' + k + '$. Which equation is correct?', M(a + '(' + a + ' + x) = ' + c + '(' + c + ' + ' + k + ')'), [M(a + 'x = ' + c + ' \\times ' + k), M('x(' + a + ' + x) = ' + k + '(' + c + ' + ' + k + ')'), M(a + ' + ' + a + ' + x = ' + c + ' + ' + c + ' + ' + k)], 'Use the outside piece times the whole line.'); }),
    G('surd', function () { var n = pick([2, 3, 5, 6, 7]), k = rint(1, 4), t = k * (n - 1); return mc('A length rule for two lines from an outside point gives $x(\\sqrt{' + n + '} - 1) = ' + t + '$. Which is $x$?', M((k === 1 ? '' : k) + '\\sqrt{' + n + '} + ' + k), [M((k === 1 ? '' : k) + '\\sqrt{' + n + '} - ' + k), M(t + '\\sqrt{' + n + '} + ' + t), M((k === 1 ? '' : k) + '\\sqrt{' + n + '} + ' + t + ' + 1'), M((k + 1) + '\\sqrt{' + n + '} + ' + (k + 1))], 'Divide, then multiply top and bottom by $\\sqrt{' + n + '} + 1$. The bottom becomes $' + (n - 1) + '$.'); }),
    S('rule', mc(OUT + 'Which equation is correct?', '$PA \\times PB = PC \\times PD$', ['$PA \\times AB = PC \\times CD$', '$PA \\times PC = PB \\times PD$', '$PA + PB = PC + PD$'], 'Outside piece times whole line, for both lines.')),
    S('rule', mc(OUT + 'What is the "whole line" for the line $PCD$?', '$PD$', ['$CD$', '$PC$', '$PC - CD$'], 'The whole line goes from the outside point $P$ to the far point $D$.'))
  ] };

  /* ================= 4-6-T9 several theorems ================= */
  var EF = '$ABCD$ is a cyclic quadrilateral. The lines $AB$ and $DC$ are made longer and meet at $E$. The lines $AD$ and $BC$ are made longer and meet at $F$. Angle $DAB = x$. ';
  B['4-6-T9'] = { title: 'Several circle theorems in one question, with reasons', items: [
    G('solve-x', function () { var e = even(20, 56), f = even(20, 56); return nm(EF + 'Angle $E$ is ' + dg(e) + ' and angle $F$ is ' + dg(f) + '. Work out $x$.', 90 - (e + f) / 2, 'Triangles give angle $D = 180 - x - ' + e + '$ and angle $B = 180 - x - ' + f + '$. $B + D = 180$, so $x = ' + (90 - (e + f) / 2) + '$.', 'degrees'); }),
    S('in-terms', mc(EF + 'What is angle $BCD$ in terms of $x$?', '$180 - x$', ['$x$', '$2x$', '$90 - x$'], 'Opposite angles of a cyclic quadrilateral add up to $180^\\circ$.')),
    S('in-terms', mc(EF + 'What is angle $BCE$ in terms of $x$?', '$x$', ['$180 - x$', '$90 - x$', '$2x$'], 'Angle $BCD = 180 - x$. Angles on a straight line give $x$.')),
    G('in-terms', function () { var f = even(20, 56); return mc(EF + 'Angle $F$ is ' + dg(f) + '. What is angle $ABC$ in terms of $x$?', M((180 - f) + ' - x'), [M('x + ' + f), M('180 - x'), M((180 + f) + ' - x')], 'Use triangle $ABF$: $180 - x - ' + f + '$.'); }),
    G('centre-cyclic', function () { var a = even(100, 160); return nm('$A$, $B$, $C$, $D$ are points in order on a circle with centre $O$. Angle $AOC$ (on the same side as $B$) is ' + dg(a) + '. Work out angle $ABC$.', 180 - a / 2, 'Angle $ADC = ' + a / 2 + '$ (angle at the centre). Angle $ABC = 180 - ' + a / 2 + '$ (cyclic quadrilateral).', 'degrees'); }),
    G('semicircle', function () { var a = rint(20, 65); return nm('$AB$ is a diameter of a circle. $C$ and $D$ are on the circle. $D$ and $B$ are on the same side of the chord $AC$. Angle $BAC$ is ' + dg(a) + '. Work out angle $ADC$.', 90 - a, 'Angle $ACB = 90$, so angle $ABC = 90 - ' + a + '$. Angle $ADC$ is equal to it (same segment).', 'degrees'); }),
    G('centre-isosceles', function () { var c = rint(30, 75); return nm('$A$, $B$, $C$ are on a circle with centre $O$. $C$ is on the longer arc $AB$. Angle $ACB$ is ' + dg(c) + '. Work out angle $OAB$.', 90 - c, 'Angle $AOB = ' + 2 * c + '$. $OA = OB$, so angle $OAB = (180 - ' + 2 * c + ') \\div 2$.', 'degrees'); }),
    G('exterior', function () { var x = rint(65, 120); return nm('$ABCD$ is a cyclic quadrilateral. The line $AB$ is made longer to a point $E$ past $B$. Angle $ADC$ is ' + dg(x) + '. Work out angle $CBE$.', x, 'Angle $ABC = 180 - ' + x + '$ (cyclic quadrilateral). Angles on a straight line give $' + x + '$.', 'degrees'); }),
    S('reason', mc('$A$, $B$, $C$, $D$ are on a circle. $C$ and $D$ are on the same side of the chord $AB$. Why is angle $ACB$ = angle $ADB$?', 'Angles in the same segment are equal', ['Alternate segment theorem', 'Opposite angles of a cyclic quadrilateral', 'Angle at the centre is twice the angle at the circumference'], 'Both angles stand on the same chord from the same side.')),
    S('reason', mc('Which four points must be on the circle to use "opposite angles add to $180^\\circ$" for quadrilateral $ABCD$?', 'All of $A$, $B$, $C$ and $D$', ['Only $A$ and $C$', 'Any three of them, with the fourth at the centre', 'None of them'], 'A cyclic quadrilateral has all four corners on the circle.'))
  ] };

  /* ================= 4-6-T10 circle with algebra ================= */
  function coord() { var h = rint(-3, 4), k = rint(-3, 4), dx, dy; do { dx = pick([-4, -3, -2, -1, 1, 2, 3, 4]); dy = pick([-4, -3, -2, -1, 1, 2, 3, 4]); } while (Math.abs(dx) === Math.abs(dy)); return { h: h, k: k, dx: dx, dy: dy, ax: h - dx, ay: k - dy, px: h + dx, py: k + dy }; }
  function CO(c) { return 'A circle has centre $C(' + c.h + ', ' + c.k + ')$. $AP$ is a diameter and $A$ is the point $(' + c.ax + ', ' + c.ay + ')$. '; }
  function eqn(m_n, m_d, x, y) { var n = y * m_d - m_n * x, t = fr(m_n, m_d), s = t === '1' ? 'x' : t === '-1' ? '-x' : t + 'x', c = fr(n, m_d); if (c !== '0') s += c.charAt(0) === '-' ? ' - ' + c.slice(1) : ' + ' + c; return M('y = ' + s); }
  B['4-6-T10'] = { title: 'Circle properties with algebra', items: [
    G('angle-equation', function () { var x = rint(12, 30), c = rint(2, 3), d = rint(1, 9), a = 2 * c + pick([1, 2]), b = 2 * (c * x + d) - a * x; return nm('The angle at the centre is $(' + lin(a, b) + ')^\\circ$. The angle at the circumference on the same arc is $(' + lin(c, d) + ')^\\circ$. Work out $x$.', x, 'Centre $= 2 \\times$ circumference: $' + lin(a, b) + ' = ' + lin(2 * c, 2 * d) + '$, so $x = ' + x + '$.'); }),
    G('angle-equation', function () { var x = rint(12, 30), a = rint(2, 4), c = rint(1, 3), b = rint(-9, 9), d = 180 - a * x - b - c * x; return nm('Two opposite angles of a cyclic quadrilateral are $(' + lin(a, b) + ')^\\circ$ and $(' + lin(c, d) + ')^\\circ$. Work out $x$.', x, 'They add up to $180$: $' + lin(a + c, b + d) + ' = 180$, so $x = ' + x + '$.'); }),
    G('angle-equation', function () { var x = rint(8, 20), a = rint(3, 5), c = a - rint(1, 2), b = rint(1, 9), d = a * x + b - c * x; return nm('Two angles in the same segment are $(' + lin(a, b) + ')^\\circ$ and $(' + lin(c, d) + ')^\\circ$. Work out $x$.', x, 'They are equal: $' + lin(a, b) + ' = ' + lin(c, d) + '$, so $x = ' + x + '$.'); }),
    G('angle-equation', function () { var x = rint(8, 18), a = rint(1, 3), c = rint(1, 2), b = rint(2, 9), d = 90 - a * x - b - c * x; return nm('$AB$ is a diameter and $C$ is on the circle. Angle $CAB = (' + lin(a, b) + ')^\\circ$ and angle $CBA = (' + lin(c, d) + ')^\\circ$. Work out $x$.', x, 'Angle $ACB = 90^\\circ$, so the other two add to $90$: $' + lin(a + c, b + d) + ' = 90$.'); }),
    G('other-end', function () { var c = coord(), ax = pick([true, false]); return nm(CO(c) + 'Work out the $' + (ax ? 'x' : 'y') + '$-coordinate of $P$.', ax ? c.px : c.py, 'Go from $A$ to $C$, then the same step again: $P = (' + c.px + ', ' + c.py + ')$.'); }),
    G('gradient', function () { var c = coord(); return mc(CO(c) + 'What is the gradient of the tangent to the circle at $P$?', M(fr(-c.dx, c.dy)), [M(fr(c.dy, c.dx)), M(fr(c.dx, c.dy)), M(fr(-c.dy, c.dx))], 'Gradient of the diameter is $' + fr(c.dy, c.dx) + '$. Flip it and change the sign.'); }),
    G('equation', function () { var c = coord(); return mc(CO(c) + 'Which is the equation of the tangent to the circle at $P$?', eqn(-c.dx, c.dy, c.px, c.py), [eqn(-c.dx, c.dy, c.ax, c.ay), eqn(c.dy, c.dx, c.px, c.py), eqn(c.dx, c.dy, c.px, c.py), eqn(-c.dy, c.dx, c.px, c.py)], '$P = (' + c.px + ', ' + c.py + ')$ and the tangent gradient is $' + fr(-c.dx, c.dy) + '$.'); }),
    G('gradient', function () { var c = coord(); return mc(CO(c) + 'What is the gradient of the diameter $AP$?', M(fr(c.dy, c.dx)), [M(fr(c.dx, c.dy)), M(fr(-c.dx, c.dy)), M(fr(-c.dy, c.dx))], 'Change in $y$ over change in $x$ from $A$ to $C$.'); }),
    G('angle-equation', function () { var x = rint(10, 25), a = rint(2, 3), b = 90 - a * x; return nm('$PT$ is a tangent at $T$ and $O$ is the centre. Angle $OTP = (' + lin(a, b) + ')^\\circ$. Work out $x$.', x, 'The tangent meets the radius at $90^\\circ$: $' + lin(a, b) + ' = 90$.'); }),
    G('chord-equation', function () { var f = four(), x = rint(3, 9), a = rint(1, 3), b = f.b - a * x; return nm('Chords $AB$ and $CD$ of a circle cross at $P$. $AP = ' + f.a + '$, $PB = (' + lin(a, b) + ')$, $CP = ' + f.c + '$ and $PD = ' + f.d + '$. Work out $x$.', x, '$' + f.a + '(' + lin(a, b) + ') = ' + f.c + ' \\times ' + f.d + '$, so $' + lin(a, b) + ' = ' + f.b + '$.'); })
  ] };

  /* ================= 4-8-T1 Pythagoras ================= */
  var RT = 'A triangle has a right angle. ';
  B['4-8-T1'] = { title: 'Pythagoras - find a missing side', items: [
    G('hypotenuse', function () { var t = triple(); return nm(RT + 'The two shorter sides are $' + t[0] + '$ cm and $' + t[1] + '$ cm. Work out the hypotenuse.', t[2], '$' + t[0] + '^2 + ' + t[1] + '^2 = ' + t[2] * t[2] + '$, then square root.', 'cm'); }),
    G('hypotenuse', function () { var a = rint(3, 20), b = rint(3, 20); return s3(RT + 'The two shorter sides are $' + a + '$ cm and $' + b + '$ cm. Work out the hypotenuse.', Math.sqrt(a * a + b * b), '$\\sqrt{' + a + '^2 + ' + b + '^2}$.', 'cm'); }),
    G('shorter', function () { var t = triple(); return nm(RT + 'The hypotenuse is $' + t[2] + '$ cm and one side is $' + t[1] + '$ cm. Work out the other side.', t[0], 'Take away: $' + t[2] + '^2 - ' + t[1] + '^2 = ' + t[0] * t[0] + '$, then square root.', 'cm'); }),
    G('shorter', function () { var a = rint(3, 15), c = a + rint(2, 10); return s3(RT + 'The hypotenuse is $' + c + '$ cm and one side is $' + a + '$ cm. Work out the other side.', Math.sqrt(c * c - a * a), '$\\sqrt{' + c + '^2 - ' + a + '^2}$.', 'cm'); }),
    G('context', function () { var h = rint(3, 6), L = h + rint(1, 4); return s3('A ladder is $' + L + '$ m long. Its top rests on a wall $' + h + '$ m above flat ground. How far is the foot of the ladder from the wall?', Math.sqrt(L * L - h * h), 'The ladder is the hypotenuse: $\\sqrt{' + L + '^2 - ' + h + '^2}$.', 'm'); }),
    G('context', function () { var a = rint(5, 20), b = rint(4, 15); return s3('A rectangle is $' + a + '$ cm long and $' + b + '$ cm wide. Work out the length of its diagonal.', Math.sqrt(a * a + b * b), '$\\sqrt{' + a + '^2 + ' + b + '^2}$.', 'cm'); }),
    G('context', function () { var t = triple(); return nm('An isosceles triangle has two sides of $' + t[2] + '$ cm and a base of $' + 2 * t[0] + '$ cm. Work out its height.', t[1], 'Half the base is $' + t[0] + '$. Height $= \\sqrt{' + t[2] + '^2 - ' + t[0] + '^2}$.', 'cm'); }),
    G('coordinates', function () { var t = triple(), x = rint(-5, 5), y = rint(-5, 5); return nm('Work out the distance between $(' + x + ', ' + y + ')$ and $(' + (x + t[0]) + ', ' + (y + t[1]) + ')$.', t[2], 'Across $' + t[0] + '$, up $' + t[1] + '$. Then $\\sqrt{' + t[0] + '^2 + ' + t[1] + '^2}$.'); }),
    G('which-rule', function () { var t = triple(); return mc(RT + 'The hypotenuse is $' + t[2] + '$, one side is $' + t[0] + '$ and the other side is $x$. Which is correct?', M('x^2 = ' + t[2] + '^2 - ' + t[0] + '^2'), [M('x^2 = ' + t[2] + '^2 + ' + t[0] + '^2'), M('x = ' + t[2] + ' - ' + t[0]), M('x^2 = ' + t[0] + '^2 - ' + t[2] + '^2')], 'For a shorter side, take away from the hypotenuse squared.'); }),
    S('which-rule', mc('Which side of a right-angled triangle is the hypotenuse?', 'The side facing the right angle', ['The shortest side', 'A side touching the right angle', 'The side at the bottom'], 'It is the longest side and faces the $90^\\circ$ angle.'))
  ] };

  /* ================= 4-8-T2 find a side ================= */
  var SIDE = {
    'H': 'the hypotenuse', 'O': 'the side opposite this angle', 'A': 'the side next to (adjacent to) this angle'
  };
  function sideQ(know, want) {
    var th = rint(22, 68), L = rint(5, 30), v, why;
    if (know === 'H' && want === 'O') { v = L * sin(th); why = M(L + ' \\sin ' + th + '^\\circ'); }
    if (know === 'H' && want === 'A') { v = L * cos(th); why = M(L + ' \\cos ' + th + '^\\circ'); }
    if (know === 'A' && want === 'O') { v = L * tan(th); why = M(L + ' \\tan ' + th + '^\\circ'); }
    if (know === 'O' && want === 'H') { v = L / sin(th); why = M(L + ' \\div \\sin ' + th + '^\\circ'); }
    if (know === 'A' && want === 'H') { v = L / cos(th); why = M(L + ' \\div \\cos ' + th + '^\\circ'); }
    if (know === 'O' && want === 'A') { v = L / tan(th); why = M(L + ' \\div \\tan ' + th + '^\\circ'); }
    return s3(RT + 'One other angle is ' + dg(th) + '. ' + SIDE[know].charAt(0).toUpperCase() + SIDE[know].slice(1) + ' is $' + L + '$ cm. Work out ' + SIDE[want] + '.', v, why + '.', 'cm');
  }
  B['4-8-T2'] = { title: 'Find a side with sine, cosine or tangent', items: [
    G('sine', function () { return sideQ('H', 'O'); }),
    G('cosine', function () { return sideQ('H', 'A'); }),
    G('tangent', function () { return sideQ('A', 'O'); }),
    G('divide', function () { return sideQ('O', 'H'); }),
    G('divide', function () { return sideQ('A', 'H'); }),
    G('divide', function () { return sideQ('O', 'A'); }),
    G('ratio', function () { var p = pick([['O', 'H', '\\sin'], ['A', 'H', '\\cos'], ['O', 'A', '\\tan']]); return mc('You know ' + SIDE[p[1]] + ' and you want ' + SIDE[p[0]] + '. Which ratio do you use?', M(p[2]), ['$\\sin$', '$\\cos$', '$\\tan$', 'Pythagoras'], 'SOH CAH TOA: these two sides are ' + p[0] + ' and ' + p[1] + '.'); }),
    G('equation', function () { var th = rint(22, 68), L = rint(5, 30); return mc(RT + 'One angle is ' + dg(th) + '. The opposite side is $' + L + '$ and the hypotenuse is $x$. Which is correct?', M('x = \\frac{' + L + '}{\\sin ' + th + '^\\circ}'), [M('x = ' + L + ' \\sin ' + th + '^\\circ'), M('x = \\frac{\\sin ' + th + '^\\circ}{' + L + '}'), M('x = \\frac{' + L + '}{\\cos ' + th + '^\\circ}')], '$\\sin = \\frac{O}{H}$. The unknown is underneath, so divide.'); }),
    G('equation', function () { var th = rint(22, 68), L = rint(5, 30); return mc(RT + 'One angle is ' + dg(th) + '. The hypotenuse is $' + L + '$ and the adjacent side is $x$. Which is correct?', M('x = ' + L + ' \\cos ' + th + '^\\circ'), [M('x = ' + L + ' \\sin ' + th + '^\\circ'), M('x = \\frac{' + L + '}{\\cos ' + th + '^\\circ}'), M('x = ' + L + ' \\tan ' + th + '^\\circ')], '$\\cos = \\frac{A}{H}$, so $x = H \\cos$.'); }),
    G('context', function () { var th = rint(55, 75), L = rint(3, 9); return s3('A ladder of length $' + L + '$ m leans on a wall. It makes ' + dg(th) + ' with the ground. How high up the wall does it reach?', L * sin(th), M(L + ' \\sin ' + th + '^\\circ') + '.', 'm'); })
  ] };

  /* ================= 4-8-T3 find an angle ================= */
  function angQ(type) {
    var a, b, v, q, why;
    if (type === 'tan') { a = rint(3, 20); b = rint(3, 20); v = atan(a / b); q = 'The side opposite angle $x$ is $' + a + '$ cm. The adjacent side is $' + b + '$ cm.'; why = M('x = \\tan^{-1}(' + a + ' \\div ' + b + ')') + '.'; }
    else { b = rint(8, 25); a = rint(3, b - 2); v = type === 'sin' ? asin(a / b) : acos(a / b); q = (type === 'sin' ? 'The side opposite angle $x$ is $' : 'The side adjacent to angle $x$ is $') + a + '$ cm. The hypotenuse is $' + b + '$ cm.'; why = M('x = \\' + type + '^{-1}(' + a + ' \\div ' + b + ')') + '.'; }
    return d1(RT + q + ' Work out angle $x$.', v, why);
  }
  B['4-8-T3'] = { title: 'Find an angle with sine, cosine or tangent', items: [
    G('tangent', function () { return angQ('tan'); }),
    G('sine', function () { return angQ('sin'); }),
    G('cosine', function () { return angQ('cos'); }),
    G('tangent', function () { return angQ('tan'); }),
    G('context', function () { var L = rint(5, 10), d = rint(1, L - 2); return d1('A ladder of length $' + L + '$ m leans on a wall. Its foot is $' + d + '$ m from the wall. Work out the angle between the ladder and the ground.', acos(d / L), M('\\cos^{-1}(' + d + ' \\div ' + L + ')') + '.'); }),
    G('context', function () { var h = rint(2, 9), d = rint(10, 30); return d1('A ramp goes up $' + h + '$ m over a flat distance of $' + d + '$ m. Work out the angle between the ramp and the ground.', atan(h / d), M('\\tan^{-1}(' + h + ' \\div ' + d + ')') + '.'); }),
    G('expression', function () { var a = rint(3, 9), b = a + rint(2, 8); return mc(RT + 'The side opposite angle $x$ is $' + a + '$. The hypotenuse is $' + b + '$. Which gives $x$?', M('\\sin^{-1}\\left(\\frac{' + a + '}{' + b + '}\\right)'), [M('\\cos^{-1}\\left(\\frac{' + a + '}{' + b + '}\\right)'), M('\\tan^{-1}\\left(\\frac{' + a + '}{' + b + '}\\right)'), M('\\sin^{-1}\\left(\\frac{' + b + '}{' + a + '}\\right)')], 'Opposite and hypotenuse give sine. O goes on top.'); }),
    G('expression', function () { var a = rint(3, 9), b = a + rint(2, 8); return mc(RT + 'The side opposite angle $x$ is $' + b + '$. The adjacent side is $' + a + '$. Which gives $x$?', M('\\tan^{-1}\\left(\\frac{' + b + '}{' + a + '}\\right)'), [M('\\tan^{-1}\\left(\\frac{' + a + '}{' + b + '}\\right)'), M('\\sin^{-1}\\left(\\frac{' + a + '}{' + b + '}\\right)'), M('\\cos^{-1}\\left(\\frac{' + a + '}{' + b + '}\\right)')], '$\\tan = \\frac{O}{A}$.'); }),
    S('expression', mc('You know $\\cos x = 0.4$. Which key gives $x$?', '$\\cos^{-1}$', ['$\\cos$', '$\\sin^{-1}$', '$\\tan^{-1}$'], 'The inverse key turns a ratio back into an angle.')),
    G('coordinates', function () { var a = rint(1, 9), b = rint(2, 12); return d1('A straight line goes from $(0, 0)$ to $(' + b + ', ' + a + ')$. Work out the angle between the line and the $x$-axis.', atan(a / b), M('\\tan^{-1}(' + a + ' \\div ' + b + ')') + '.'); })
  ] };

  /* ================= 4-8-T4 two triangles ================= */
  var ADC = '$ABC$ is a triangle. $AD$ is at right angles to $BC$, and $D$ is on $BC$. ';
  B['4-8-T4'] = { title: 'Two right-angled triangles joined together', items: [
    G('trig-trig', function () { var c = rint(8, 20), b = rint(40, 70), g = rint(30, 60), h = c * sin(b); return s3(ADC + '$AB = ' + c + '$ cm, angle $ABD = ' + b + '^\\circ$ and angle $ACD = ' + g + '^\\circ$. Work out $AC$.', h / sin(g), '$AD = ' + c + ' \\sin ' + b + '^\\circ$. Then $AC = AD \\div \\sin ' + g + '^\\circ$.', 'cm'); }),
    G('trig-trig', function () { var c = rint(8, 20), b = rint(40, 70), g = rint(30, 60), h = c * sin(b); return s3(ADC + '$AB = ' + c + '$ cm, angle $ABD = ' + b + '^\\circ$ and angle $ACD = ' + g + '^\\circ$. Work out $DC$.', h / tan(g), '$AD = ' + c + ' \\sin ' + b + '^\\circ$. Then $DC = AD \\div \\tan ' + g + '^\\circ$.', 'cm'); }),
    G('pyth-trig', function () { var t = triple(), g = rint(30, 60); return s3(ADC + '$AB = ' + t[2] + '$ cm, $BD = ' + t[0] + '$ cm and angle $ACD = ' + g + '^\\circ$. Work out $AC$.', t[1] / sin(g), 'Pythagoras gives $AD = ' + t[1] + '$. Then $AC = ' + t[1] + ' \\div \\sin ' + g + '^\\circ$.', 'cm'); }),
    G('trig-pyth', function () { var c = rint(8, 20), b = rint(35, 70), d = rint(4, 14), h = c * sin(b); return s3(ADC + '$AB = ' + c + '$ cm, angle $ABD = ' + b + '^\\circ$ and $DC = ' + d + '$ cm. Work out $AC$.', Math.sqrt(h * h + d * d), '$AD = ' + c + ' \\sin ' + b + '^\\circ$. Then Pythagoras: $AC^2 = AD^2 + ' + d + '^2$.', 'cm'); }),
    G('joined', function () { var a = rint(5, 12), b = rint(5, 12), g = rint(25, 60), h = Math.sqrt(a * a + b * b); return s3('In triangle $ABC$ there is a right angle at $B$, with $AB = ' + a + '$ cm and $BC = ' + b + '$ cm. Triangle $ACD$ has a right angle at $C$, and angle $CAD = ' + g + '^\\circ$. Work out $CD$.', h * tan(g), '$AC = \\sqrt{' + (a * a + b * b) + '}$. Then $CD = AC \\tan ' + g + '^\\circ$.', 'cm'); }),
    G('joined', function () { var a = rint(5, 15), th = rint(30, 60), h = a / cos(th), d = Math.ceil(h) + rint(2, 10); return d1('In triangle $ABC$ there is a right angle at $B$, with $AB = ' + a + '$ cm and angle $BAC = ' + th + '^\\circ$. Triangle $ACD$ has a right angle at $C$, and $AD = ' + d + '$ cm. Work out angle $CAD$.', acos(h / d), '$AC = ' + a + ' \\div \\cos ' + th + '^\\circ$. Then angle $CAD = \\cos^{-1}(AC \\div ' + d + ')$.'); }),
    S('bridge', mc(ADC + 'You know $AB$ and angle $B$, and angle $C$. You want $AC$. Which side do you find first?', '$AD$', ['$BC$', '$AC$', '$DC$'], '$AD$ is in both triangles. It is the bridge.')),
    S('bridge', mc(ADC + 'You know $AC$ and angle $C$, and $BD$. You want $AB$. Which side do you find first?', '$AD$', ['$AB$', '$BC$', 'The area'], '$AD$ belongs to both right-angled triangles.')),
    S('rounding', mc('You find the shared side of two triangles. Its value is $9.19253\\ldots$ cm. What should you do next?', 'Use the full calculator value', ['Round it to $9$ first', 'Round it to $9.2$ first', 'Round it to $10$ first'], 'Round only the final answer.')),
    G('pyth-pyth', function () { var t = pick([[3, 4, 12, 13], [6, 8, 24, 26], [9, 12, 8, 17], [8, 15, 144, 145], [5, 12, 84, 85]]); var c = Math.sqrt(t[0] * t[0] + t[1] * t[1]); return nm('Triangle $ABC$ has a right angle at $B$, with $AB = ' + t[0] + '$ and $BC = ' + t[1] + '$. Triangle $ACD$ has a right angle at $C$, with $CD = ' + t[2] + '$. Work out $AD$.', Math.sqrt(c * c + t[2] * t[2]), '$AC = ' + c + '$. Then $AD = \\sqrt{' + c + '^2 + ' + t[2] + '^2}$.', 'cm'); })
  ] };

  /* ================= 4-8-T5 sine rule ================= */
  var TR = 'Triangle $ABC$ has no right angle. $a = BC$, $b = AC$ and $c = AB$. ';
  B['4-8-T5'] = { title: 'Sine rule', items: [
    G('side', function () { var A = rint(40, 80), Bb = rint(30, 75), b = rint(6, 20); return s3(TR + 'Angle $A = ' + A + '^\\circ$, angle $B = ' + Bb + '^\\circ$ and $b = ' + b + '$ cm. Work out $a$.', b * sin(A) / sin(Bb), M('a = \\frac{' + b + ' \\sin ' + A + '^\\circ}{\\sin ' + Bb + '^\\circ}') + '.', 'cm'); }),
    G('side', function () { var A = rint(100, 130), Bb = rint(20, 40), a = rint(10, 30); return s3(TR + 'Angle $A = ' + A + '^\\circ$, angle $B = ' + Bb + '^\\circ$ and $a = ' + a + '$ cm. Work out $b$.', a * sin(Bb) / sin(A), M('b = \\frac{' + a + ' \\sin ' + Bb + '^\\circ}{\\sin ' + A + '^\\circ}') + '.', 'cm'); }),
    G('third-angle', function () { var A = rint(40, 75), Bb = rint(35, 70), a = rint(6, 20), C = 180 - A - Bb; return s3(TR + 'Angle $A = ' + A + '^\\circ$, angle $B = ' + Bb + '^\\circ$ and $a = ' + a + '$ cm. Work out $c$.', a * sin(C) / sin(A), 'First angle $C = ' + C + '^\\circ$. Then $c = \\frac{' + a + ' \\sin ' + C + '^\\circ}{\\sin ' + A + '^\\circ}$.', 'cm'); }),
    G('angle', function () { var A = rint(50, 85), a = rint(12, 25), b = rint(6, a - 2); return d1(TR + 'Angle $A = ' + A + '^\\circ$, $a = ' + a + '$ cm and $b = ' + b + '$ cm. Work out angle $B$.', asin(b * sin(A) / a), M('\\sin B = \\frac{' + b + ' \\sin ' + A + '^\\circ}{' + a + '}') + '.'); }),
    G('angle', function () { var A = rint(95, 130), a = rint(15, 30), b = rint(6, a - 4); return d1(TR + 'Angle $A = ' + A + '^\\circ$, $a = ' + a + '$ cm and $b = ' + b + '$ cm. Work out angle $B$.', asin(b * sin(A) / a), M('B = \\sin^{-1}\\left(\\frac{' + b + ' \\sin ' + A + '^\\circ}{' + a + '}\\right)') + '.'); }),
    G('angle', function () { var A = rint(55, 80), a = rint(12, 25), b = rint(8, a - 2), Bv = asin(b * sin(A) / a); return d1(TR + 'Angle $A = ' + A + '^\\circ$, $a = ' + a + '$ cm and $b = ' + b + '$ cm. Work out angle $C$.', 180 - A - Bv, 'Find $B$ with the sine rule, then $C = 180 - ' + A + ' - B$.'); }),
    G('setup', function () { var A = rint(40, 75), Bb = rint(30, 70), b = rint(6, 20); if (A === Bb) Bb += 3; return mc(TR + 'Angle $A = ' + A + '^\\circ$, angle $B = ' + Bb + '^\\circ$, $b = ' + b + '$ and $a = x$. Which is correct?', M('\\frac{x}{\\sin ' + A + '^\\circ} = \\frac{' + b + '}{\\sin ' + Bb + '^\\circ}'), [M('\\frac{x}{\\sin ' + Bb + '^\\circ} = \\frac{' + b + '}{\\sin ' + A + '^\\circ}'), M('x \\sin ' + A + '^\\circ = ' + b + ' \\sin ' + Bb + '^\\circ'), M('\\frac{x}{' + A + '} = \\frac{' + b + '}{' + Bb + '}')], 'Each side goes over the sine of the angle facing it.'); }),
    S('when', mc('When can you use the sine rule?', 'You know a side and the angle facing it', ['You know all three sides only', 'You know two sides and the angle between them only', 'You know all three angles only'], 'You need one complete pair.')),
    S('when', mc(TR + 'You know $b$, $c$ and angle $A$. Which rule finds $a$?', 'Cosine rule', ['Sine rule', '$a^2 = b^2 + c^2$', '$a = b \\sin A$'], 'No side has its facing angle known, so use the cosine rule.')),
    G('check', function () { var A = rint(100, 130); return mc(TR + 'Angle $A = ' + A + '^\\circ$. Which side is the longest?', '$a$', ['$b$', '$c$', 'You cannot tell'], 'The longest side faces the biggest angle.'); })
  ] };

  /* ================= 4-8-T6 cosine rule side ================= */
  function cosSide(lo, hi) { var b = rint(5, 18), c = rint(5, 18), A = rint(lo, hi); var sq = b * b + c * c - 2 * b * c * cos(A); return { b: b, c: c, A: A, a: Math.sqrt(sq), sq: sq }; }
  function CQ(t) { return 'In triangle $ABC$, $AC = ' + t.b + '$ cm, $AB = ' + t.c + '$ cm and angle $BAC = ' + t.A + '^\\circ$. '; }
  function CW(t) { return M('BC^2 = ' + t.b + '^2 + ' + t.c + '^2 - 2 \\times ' + t.b + ' \\times ' + t.c + ' \\cos ' + t.A + '^\\circ') + ', then square root.'; }
  B['4-8-T6'] = { title: 'Cosine rule - find a side', items: [
    G('acute', function () { var t = cosSide(30, 85); return s3(CQ(t) + 'Work out $BC$.', t.a, CW(t), 'cm'); }),
    G('obtuse', function () { var t = cosSide(95, 150); return s3(CQ(t) + 'Work out $BC$.', t.a, CW(t), 'cm'); }),
    G('squared', function () { var t = cosSide(40, 140); return s3(CQ(t) + 'Work out the value of $BC^2$.', t.sq, M(t.b + '^2 + ' + t.c + '^2 - 2 \\times ' + t.b + ' \\times ' + t.c + ' \\cos ' + t.A + '^\\circ') + '.'); }),
    G('exact', function () { var t = pick([[3, 8, 60, 7], [5, 8, 60, 7], [7, 15, 60, 13], [8, 15, 60, 13], [3, 5, 120, 7], [7, 8, 120, 13]]), k = rint(1, 3); return nm('Two sides of a triangle are $' + t[0] * k + '$ cm and $' + t[1] * k + '$ cm. The angle between them is ' + dg(t[2]) + '. Work out the third side.', t[3] * k, '$a^2 = ' + t[0] * k + '^2 + ' + t[1] * k + '^2 ' + (t[2] === 60 ? '- ' : '+ ') + t[0] * k + ' \\times ' + t[1] * k + ' = ' + t[3] * t[3] * k * k + '$.', 'cm'); }),
    G('then-angle', function () { var t = cosSide(40, 80); var other = Math.min(t.b, t.c); var x = asin(other * sin(t.A) / t.a); return d1(CQ(t) + 'Work out the angle that faces the side of length $' + other + '$ cm.', x, 'Find $BC$ with the cosine rule. Then $\\sin x = \\frac{' + other + ' \\sin ' + t.A + '^\\circ}{BC}$.'); }),
    G('context', function () { var t = cosSide(35, 130); return s3('Two paths start at the same point. One is $' + t.b + '$ km long and the other is $' + t.c + '$ km long. The angle between them is ' + dg(t.A) + '. How far apart are their ends?', t.a, 'Use the cosine rule with the angle between the two paths.', 'km'); }),
    G('formula', function () { var t = cosSide(40, 140); return mc(CQ(t) + 'Which is correct for $x = BC$?', M('x^2 = ' + t.b + '^2 + ' + t.c + '^2 - 2 \\times ' + t.b + ' \\times ' + t.c + ' \\cos ' + t.A + '^\\circ'), [M('x^2 = ' + t.b + '^2 + ' + t.c + '^2 + 2 \\times ' + t.b + ' \\times ' + t.c + ' \\cos ' + t.A + '^\\circ'), M('x = ' + t.b + '^2 + ' + t.c + '^2 - 2 \\times ' + t.b + ' \\times ' + t.c + ' \\cos ' + t.A + '^\\circ'), M('x^2 = ' + t.b + '^2 + ' + t.c + '^2 - ' + t.b + ' \\times ' + t.c + ' \\cos ' + t.A + '^\\circ')], 'Copy $a^2 = b^2 + c^2 - 2bc \\cos A$.'); }),
    S('sign', mc('The angle $A$ is obtuse, so $\\cos A$ is negative. What happens to $-2bc\\cos A$?', 'It becomes a positive amount, so it adds', ['It stays negative, so it takes away', 'It becomes zero', 'You must use $\\cos(180 - A)$ and take away'], 'Minus times a negative gives a plus.')),
    S('when', mc('When do you use the cosine rule to find a side?', 'You know two sides and the angle between them', ['You know two angles and one side', 'You know a side and its facing angle, plus one angle', 'The triangle has a right angle and you know one side only'], 'The known angle sits between the two known sides.')),
    S('sign', mc('A student works out $a^2 = 144$ and writes $a = 144$. What is the mistake?', 'They did not square root', ['They should double it', 'They should halve it', 'There is no mistake'], '$a = \\sqrt{144} = 12$.'))
  ] };

  /* ================= 4-8-T7 cosine rule angle ================= */
  function sides() { var a, b, c; do { a = rint(4, 18); b = rint(4, 18); c = rint(4, 18); } while (!(a + b > c + 1 && a + c > b + 1 && b + c > a + 1)); return [a, b, c]; }
  function ang(a, b, c) { return acos((b * b + c * c - a * a) / (2 * b * c)); }
  function angW(a, b, c) { return M('\\cos x = \\frac{' + b + '^2 + ' + c + '^2 - ' + a + '^2}{2 \\times ' + b + ' \\times ' + c + '}') + '.'; }
  function TS(s) { return 'A triangle has sides $' + s[0] + '$ cm, $' + s[1] + '$ cm and $' + s[2] + '$ cm. '; }
  B['4-8-T7'] = { title: 'Cosine rule - find an angle', items: [
    G('any-angle', function () { var s = sides(); return d1(TS(s) + 'Work out the angle facing the side of length $' + s[0] + '$ cm.', ang(s[0], s[1], s[2]), angW(s[0], s[1], s[2])); }),
    G('any-angle', function () { var s = sides(); return d1('In triangle $ABC$, $BC = ' + s[0] + '$ cm, $AC = ' + s[1] + '$ cm and $AB = ' + s[2] + '$ cm. Work out angle $ABC$.', ang(s[1], s[0], s[2]), angW(s[1], s[0], s[2])); }),
    G('largest', function () { var s = sides().sort(function (x, y) { return y - x; }); return d1(TS(s) + 'Work out the largest angle.', ang(s[0], s[1], s[2]), 'The largest angle faces $' + s[0] + '$. ' + angW(s[0], s[1], s[2])); }),
    G('smallest', function () { var s = sides().sort(function (x, y) { return x - y; }); return d1(TS(s) + 'Work out the smallest angle.', ang(s[0], s[1], s[2]), 'The smallest angle faces $' + s[0] + '$. ' + angW(s[0], s[1], s[2])); }),
    G('exact', function () { var t = pick([[7, 3, 8, 60], [7, 5, 8, 60], [13, 7, 15, 60], [7, 3, 5, 120], [13, 7, 8, 120]]), k = rint(1, 3); return nm(TS([t[0] * k, t[1] * k, t[2] * k]) + 'Work out the angle facing the side of length $' + t[0] * k + '$ cm.', t[3], '$\\cos x = ' + (t[3] === 60 ? '0.5' : '-0.5') + '$, so $x = ' + t[3] + '^\\circ$.', 'degrees'); }),
    G('formula', function () { var s = sides(); while (s[0] === s[1] || s[0] === s[2]) s = sides(); var a = s[0], b = s[1], c = s[2]; return mc(TS(s) + '$x$ is the angle facing the side $' + a + '$. Which is correct?', M('\\cos x = \\frac{' + b + '^2 + ' + c + '^2 - ' + a + '^2}{2 \\times ' + b + ' \\times ' + c + '}'), [M('\\cos x = \\frac{' + a + '^2 + ' + c + '^2 - ' + b + '^2}{2 \\times ' + a + ' \\times ' + c + '}'), M('\\cos x = \\frac{' + b + '^2 + ' + c + '^2 + ' + a + '^2}{2 \\times ' + b + ' \\times ' + c + '}'), M('\\cos x = \\frac{' + b + '^2 + ' + c + '^2 - ' + a + '^2}{' + b + ' \\times ' + c + '}')], 'Take away the side facing your angle, and divide by $2bc$.'); }),
    G('cos-value', function () { var s, v; do { s = sides(); v = (s[1] * s[1] + s[2] * s[2] - s[0] * s[0]) / (2 * s[1] * s[2]); } while (Math.abs(v) < 0.05); return s3(TS(s) + '$x$ is the angle facing the side of length $' + s[0] + '$ cm. Work out $\\cos x$ as a decimal.', v, angW(s[0], s[1], s[2])); }),
    S('negative', mc('You work out $\\cos x = -0.3$. What does this tell you?', 'Angle $x$ is bigger than $90^\\circ$', ['You made a mistake', 'Angle $x$ is smaller than $90^\\circ$', 'Angle $x$ is exactly $90^\\circ$'], 'A negative cosine means an obtuse angle.')),
    G('which-largest', function () { var s = sides(); while (s[0] === s[1] || s[0] === s[2] || s[1] === s[2]) s = sides(); var m = Math.max(s[0], s[1], s[2]); return mc(TS(s) + 'The largest angle is facing which side?', M(m + '') + ' cm', s.map(function (v) { return M(v + '') + ' cm'; }).concat(['All three sides']), 'The largest angle faces the longest side.'); }),
    S('negative', mc('$\\cos x = 0$ in a triangle. What is $x$?', '$90^\\circ$', ['$0^\\circ$', '$45^\\circ$', '$180^\\circ$'], '$\\cos^{-1}(0) = 90^\\circ$.'))
  ] };

  /* ================= 4-8-T8 bearings, elevation, depression ================= */
  function b3(n) { return ('00' + n).slice(-3) + '^\\circ'; }
  B['4-8-T8'] = { title: 'Bearings, elevation and depression', items: [
    G('elevation', function () { var d = rint(15, 60), th = rint(20, 55); return s3('A tower stands on flat ground. From a point $' + d + '$ m from its base, the angle of elevation of the top is ' + dg(th) + '. Work out the height of the tower.', d * tan(th), M(d + ' \\tan ' + th + '^\\circ') + '.', 'm'); }),
    G('elevation', function () { var d = rint(15, 40), th = rint(25, 55), e = pick([1.2, 1.4, 1.5, 1.6]); return s3('A girl stands $' + d + '$ m from a tree. Her eyes are $' + e + '$ m above the ground. The angle of elevation of the top of the tree is ' + dg(th) + '. Work out the height of the tree.', d * tan(th) + e, M(d + ' \\tan ' + th + '^\\circ + ' + e) + '.', 'm'); }),
    G('depression', function () { var h = rint(20, 80), th = rint(15, 50); return s3('From the top of a cliff $' + h + '$ m high, the angle of depression of a boat is ' + dg(th) + '. How far is the boat from the foot of the cliff?', h / tan(th), 'The angle at the boat is also ' + dg(th) + '. Distance $= ' + h + ' \\div \\tan ' + th + '^\\circ$.', 'm'); }),
    G('two-posts', function () { var a = rint(2, 6), d = rint(10, 25), th = rint(15, 40); return s3('Two posts stand on flat ground, $' + d + '$ m apart. The shorter post is $' + a + '$ m high. From its top, the angle of elevation of the top of the other post is ' + dg(th) + '. Work out the height of the taller post.', a + d * tan(th), M(a + ' + ' + d + ' \\tan ' + th + '^\\circ') + '.', 'm'); }),
    G('back-bearing', function () { var b = rint(20, 340); if (b === 180) b = 181; var back = (b + 180) % 360; return nm('The bearing of $B$ from $A$ is $' + b3(b) + '$. Work out the bearing of $A$ from $B$.', back, (b < 180 ? 'Add' : 'Take away') + ' $180$.', 'degrees'); }),
    G('find-bearing', function () { var e = rint(3, 15), n = rint(3, 15), q = rint(0, 3); var base = atan(e / n); var v = [base, 180 - base, 180 + base, 360 - base][q]; var ns = q === 0 || q === 3 ? 'north' : 'south', ew = q < 2 ? 'east' : 'west'; return d1('To get from $A$ to $B$, a ship goes $' + n + '$ km ' + ns + ' and $' + e + '$ km ' + ew + '. Work out the bearing of $B$ from $A$ (as a number of degrees).', v, 'The angle from the ' + ns + ' line is $\\tan^{-1}(' + e + ' \\div ' + n + ')$. Then measure clockwise from North.'); }),
    G('components', function () { var d = rint(8, 50), b = rint(20, 70), east = pick([true, false]); return s3('A ship sails $' + d + '$ km on a bearing of $' + b3(b) + '$. How far ' + (east ? 'east' : 'north') + ' of its start is it?', d * (east ? sin(b) : cos(b)), M(d + (east ? ' \\sin ' : ' \\cos ') + b + '^\\circ') + '.', 'km'); }),
    G('two-legs', function () { var p = rint(5, 20), q = rint(5, 20), b1 = rint(30, 80), turn = rint(40, 110), b2 = b1 + turn; return s3('A ship sails $' + p + '$ km on a bearing of $' + b3(b1) + '$. Then it sails $' + q + '$ km on a bearing of $' + b3(b2) + '$. How far is it from its start?', Math.sqrt(p * p + q * q - 2 * p * q * cos(180 - turn)), 'The angle at the turning point is $180 - ' + turn + ' = ' + (180 - turn) + '^\\circ$. Use the cosine rule.', 'km'); }),
    G('three-figure', function () { var b = rint(12, 89); return mc('A direction is ' + dg(b) + ' clockwise from North. How do you write the bearing?', M(b3(b)), [M(b + '^\\circ'), M(b3(360 - b)), M(b3(90 - b === b ? b + 90 : 90 - b)), M(b3(b + 180))], 'A bearing has three figures.'); }),
    S('three-figure', mc('How is a bearing measured?', 'Clockwise from North', ['Anticlockwise from North', 'Clockwise from East', 'Anticlockwise from East'], 'Always start at the North line and turn clockwise.')),
    S('depression', mc('From where is an angle of depression measured?', 'Down from the flat (horizontal) line', ['Down from the upright line', 'Up from the ground at the bottom object', 'Clockwise from North'], 'Elevation is up from the flat line. Depression is down from it.'))
  ] };

  /* ================= 4-8-T9 3D ================= */
  function box() { return [rint(5, 14), rint(3, 10), rint(2, 9)]; }
  function BX(b) { return 'A cuboid is $' + b[0] + '$ cm long, $' + b[1] + '$ cm wide and $' + b[2] + '$ cm high. '; }
  B['4-8-T9'] = { title: 'Pythagoras and trigonometry in 3D', items: [
    G('base-diagonal', function () { var b = box(); return s3(BX(b) + 'Work out the length of a diagonal of the base.', Math.sqrt(b[0] * b[0] + b[1] * b[1]), '$\\sqrt{' + b[0] + '^2 + ' + b[1] + '^2}$.', 'cm'); }),
    G('space-diagonal', function () { var b = box(); return s3(BX(b) + 'Work out the length of the longest diagonal (corner to opposite corner).', Math.sqrt(b[0] * b[0] + b[1] * b[1] + b[2] * b[2]), '$\\sqrt{' + b[0] + '^2 + ' + b[1] + '^2 + ' + b[2] + '^2}$.', 'cm'); }),
    G('space-diagonal', function () { var t = pick([[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [3, 4, 12, 13]]), k = rint(1, 3); return nm(BX([t[2] * k, t[1] * k, t[0] * k]) + 'Work out the length of the longest diagonal.', t[3] * k, '$\\sqrt{' + t[2] * k + '^2 + ' + t[1] * k + '^2 + ' + t[0] * k + '^2} = ' + t[3] * k + '$.', 'cm'); }),
    G('angle', function () { var b = box(), s = Math.sqrt(b[0] * b[0] + b[1] * b[1]); return d1(BX(b) + 'Work out the angle between the longest diagonal and the base.', atan(b[2] / s), 'The shadow on the base is $\\sqrt{' + (b[0] * b[0] + b[1] * b[1]) + '}$. Angle $= \\tan^{-1}(' + b[2] + ' \\div$ shadow$)$.'); }),
    G('pyramid', function () { var s = even(6, 16), h = rint(5, 15), half = s / Math.sqrt(2); return d1('A pyramid has a square base of side $' + s + '$ cm. The top is $' + h + '$ cm straight above the centre of the base. Work out the angle between a sloping edge and the base.', atan(h / half), 'The shadow is half the base diagonal: $\\frac{\\sqrt{' + 2 * s * s + '}}{2}$. Angle $= \\tan^{-1}(' + h + ' \\div$ shadow$)$.'); }),
    G('pyramid', function () { var s = even(6, 14), e = rint(12, 20); return s3('A pyramid has a square base of side $' + s + '$ cm. Each sloping edge is $' + e + '$ cm. The top is above the centre of the base. Work out the height of the pyramid.', Math.sqrt(e * e - s * s / 2), 'Half the base diagonal squared is $' + s * s / 2 + '$. Height $= \\sqrt{' + e + '^2 - ' + s * s / 2 + '}$.', 'cm'); }),
    G('prism', function () { var a = rint(6, 15), h = rint(3, 8), L = rint(8, 20), s = Math.sqrt(a * a + L * L); return d1('A ramp is a triangular prism. Its flat base is a rectangle $' + a + '$ m deep and $' + L + '$ m wide. The back wall is upright and $' + h + '$ m high. A line goes from a front corner of the base to the opposite top corner at the back. Work out the angle between this line and the base.', atan(h / s), 'Shadow $= \\sqrt{' + a + '^2 + ' + L + '^2}$. Angle $= \\tan^{-1}(' + h + ' \\div$ shadow$)$.'); }),
    S('which-angle', mc('$ABCDEFGH$ is a cuboid. $ABCD$ is the base and $G$ is straight above $C$. Which angle is between the line $AG$ and the base?', 'Angle $GAC$', ['Angle $GAB$', 'Angle $AGC$', 'Angle $GAD$'], 'The shadow of $AG$ on the base is $AC$.')),
    S('which-angle', mc('A line leans above a flat plane. How do you find the angle between the line and the plane?', 'Use the angle between the line and its shadow on the plane', ['Use the angle between the line and any edge', 'Use the angle between the line and the upright', 'Use the biggest angle you can see'], 'The shadow is directly below the line.')),
    G('which-angle', function () { var b = box(); return mc(BX(b) + 'Which gives $\\tan$ of the angle between the longest diagonal and the base?', M('\\frac{' + b[2] + '}{\\sqrt{' + (b[0] * b[0] + b[1] * b[1]) + '}}'), [M('\\frac{' + b[2] + '}{' + b[0] + '}'), M('\\frac{\\sqrt{' + (b[0] * b[0] + b[1] * b[1]) + '}}{' + b[2] + '}'), M('\\frac{' + b[2] + '}{' + (b[0] + b[1]) + '}')], 'Height over the base diagonal.'); })
  ] };

  /* ================= 4-8-T10 trig inside shapes ================= */
  B['4-8-T10'] = { title: 'Trigonometry inside another shape', items: [
    G('semicircle', function () { var t = triple(); return s3('Triangle $ABC$ has a right angle at $B$, with $AB = ' + t[0] + '$ cm and $BC = ' + t[1] + '$ cm. A semicircle is drawn outside the triangle with $AC$ as its diameter. Work out the area of the semicircle.', PI * t[2] * t[2] / 8, '$AC = ' + t[2] + '$, radius $= ' + t[2] / 2 + '$. Area $= \\frac{1}{2}\\pi r^2$.', 'cm²'); }),
    G('semicircle', function () { var a = rint(4, 12), b = rint(4, 12), h = Math.sqrt(a * a + b * b); return s3('Triangle $ABC$ has a right angle at $B$, with $AB = ' + a + '$ cm and $BC = ' + b + '$ cm. A semicircle is drawn outside the triangle on $AC$ as diameter. Work out the perimeter of the whole shape.', a + b + PI * h / 2, '$AC = \\sqrt{' + (a * a + b * b) + '}$. Perimeter $= ' + a + ' + ' + b + ' + \\frac{1}{2}\\pi \\times AC$.', 'cm'); }),
    G('in-circle', function () { var t = triple(); return s3('A rectangle $' + t[0] + '$ cm by $' + t[1] + '$ cm fits inside a circle, with all four corners on the circle. Work out the area of the circle.', PI * t[2] * t[2] / 4, 'The diagonal is the diameter: $' + t[2] + '$. Area $= \\pi \\times ' + t[2] / 2 + '^2$.', 'cm²'); }),
    G('in-circle', function () { var r = rint(5, 15), th = rint(60, 150); return s3('$A$ and $B$ are on a circle with centre $O$ and radius $' + r + '$ cm. Angle $AOB = ' + th + '^\\circ$. Work out the length of the chord $AB$.', 2 * r * sin(th / 2), 'Cut the triangle in half: $AB = 2 \\times ' + r + ' \\sin ' + th / 2 + '^\\circ$.', 'cm'); }),
    G('polygon', function () { var n = pick([5, 6, 8, 9, 10]), r = rint(5, 15); return s3('A regular polygon with $' + n + '$ sides has its corners on a circle of radius $' + r + '$ cm. Work out the area of the polygon.', n * r * r * sin(360 / n) / 2, '$' + n + '$ triangles, each $\\frac{1}{2} \\times ' + r + '^2 \\times \\sin ' + 360 / n + '^\\circ$.', 'cm²'); }),
    G('polygon', function () { var n = pick([5, 8, 9, 10, 12]), r = rint(5, 15); return s3('A regular polygon with $' + n + '$ sides has its corners on a circle of radius $' + r + '$ cm. Work out the perimeter of the polygon.', 2 * n * r * sin(180 / n), 'One side is $2 \\times ' + r + ' \\sin ' + 180 / n + '^\\circ$. Then times $' + n + '$.', 'cm'); }),
    G('compound', function () { var w = rint(6, 14), h = rint(3, 9), th = rint(30, 55); return s3('A rectangle is $' + w + '$ cm wide and $' + h + '$ cm high. On top is an isosceles triangle. Its base is the top of the rectangle and its two base angles are each ' + dg(th) + '. Work out the area of the whole shape.', w * h + w * (w / 2) * tan(th) / 2, 'Triangle height $= ' + w / 2 + ' \\tan ' + th + '^\\circ$. Add the rectangle and the triangle.', 'cm²'); }),
    G('sector', function () { var r = rint(5, 15), th = rint(40, 130); return s3('A sector has radius $' + r + '$ cm and angle ' + dg(th) + '. A straight chord joins the two ends of the arc. Work out the perimeter of the region between the chord and the arc.', th / 360 * 2 * PI * r + 2 * r * sin(th / 2), 'Arc $= \\frac{' + th + '}{360} \\times 2\\pi \\times ' + r + '$. Chord $= 2 \\times ' + r + ' \\sin ' + th / 2 + '^\\circ$.', 'cm'); }),
    G('method', function () { var t = triple(); return mc('A triangle has a right angle, with shorter sides $' + t[0] + '$ cm and $' + t[1] + '$ cm. A semicircle is drawn on the longest side. What is the radius of the semicircle?', M(clean(t[2] / 2) + '') + ' cm', [M(t[2] + '') + ' cm', M(clean((t[0] + t[1]) / 2) + '') + ' cm', M(clean(t[0] / 2) + '') + ' cm', M(clean(t[1] / 2) + '') + ' cm'], 'Longest side $= ' + t[2] + '$. The radius is half.'); }),
    S('method', mc('A square has all its corners on a circle. What is the diameter of the circle?', 'The diagonal of the square', ['The side of the square', 'Half the side of the square', 'The perimeter of the square'], 'Opposite corners are joined through the centre.'))
  ] };

  /* ================= 4-8-T11 algebra and area ================= */
  B['4-8-T11'] = { title: 'Trigonometry with algebra or area', items: [
    G('twice', function () { var x = rint(2, 9), l = rint(1, 5), w = rint(2, 6), h = x + 2 * l; return nm('A triangle has base $' + 2 * w + '$ cm and height $(x + ' + h + ')$ cm. A rectangle is $' + w + '$ cm wide and $(x + ' + l + ')$ cm long. The area of the triangle is twice the area of the rectangle. Work out $x$.', x, '$' + w + '(x + ' + h + ') = 2 \\times ' + w + '(x + ' + l + ')$, so $x = ' + x + '$.'); }),
    G('twice', function () { var x = rint(2, 9), l = rint(1, 5), w = rint(2, 6), h = x + 2 * l; return nm('A triangle has base $' + 2 * w + '$ cm and height $(x + ' + h + ')$ cm. A rectangle is $' + w + '$ cm wide and $(x + ' + l + ')$ cm long. The area of the triangle is twice the area of the rectangle. Work out the area of the triangle.', w * (x + h), 'First $x = ' + x + '$. Then area $= ' + w + ' \\times (' + x + ' + ' + h + ')$.', 'cm²'); }),
    G('equal', function () { var x = rint(2, 9), w = rint(2, 6), l = rint(1, 6), h = x + 2 * l; return nm('A rectangle is $' + w + '$ cm by $(x + ' + l + ')$ cm. A triangle has base $' + w + '$ cm and height $(x + ' + h + ')$ cm. Their areas are equal. Work out $x$.', x, '$' + w + '(x + ' + l + ') = \\frac{1}{2} \\times ' + w + '(x + ' + h + ')$, so $2x + ' + 2 * l + ' = x + ' + h + '$.'); }),
    G('sine-area', function () { var x = rint(3, 10), k = rint(1, 6); return nm('A triangle has sides $x$ cm and $(x + ' + k + ')$ cm with an angle of $30^\\circ$ between them. Its area is $' + clean(x * (x + k) / 4) + '$ cm². Work out $x$.', x, '$\\frac{1}{4}x(x + ' + k + ') = ' + clean(x * (x + k) / 4) + '$, so $x(x + ' + k + ') = ' + x * (x + k) + '$.', 'cm'); }),
    G('sine-area', function () { var th = pick([40, 55, 65, 110, 125]), k = rint(2, 4), A = rint(20, 90); return s3('A triangle has sides $x$ cm and $' + k + 'x$ cm with an angle of ' + dg(th) + ' between them. Its area is $' + A + '$ cm². Work out $x$.', Math.sqrt(2 * A / (k * sin(th))), '$\\frac{1}{2} \\times x \\times ' + k + 'x \\times \\sin ' + th + '^\\circ = ' + A + '$.', 'cm'); }),
    G('trig-algebra', function () { var x = rint(2, 9), a = rint(1, 6), H = 2 * (x + a), k = H - 3 * x; return nm('A right-angled triangle has an angle of $30^\\circ$. The side opposite it is $(x + ' + a + ')$ cm. The hypotenuse is $(' + lin(3, k) + ')$ cm. Work out $x$.', x, '$\\sin 30^\\circ = 0.5$, so $' + lin(3, k) + ' = 2(x + ' + a + ')$.', 'cm'); }),
    G('pyth-algebra', function () { var k = rint(1, 9); return nm('A right-angled triangle has sides $x$, $(x + ' + k + ')$ and $(x + ' + 2 * k + ')$ cm. The longest is the hypotenuse. Work out $x$.', 3 * k, '$x^2 + (x + ' + k + ')^2 = (x + ' + 2 * k + ')^2$ gives $x^2 - ' + lin(2 * k, 0) + ' - ' + 3 * k * k + ' = 0$, so $x = ' + 3 * k + '$.', 'cm'); }),
    G('form', function () { var w = rint(2, 6), h = rint(7, 12), l = rint(1, 6); return mc('A triangle has base $' + 2 * w + '$ and height $(x + ' + h + ')$. A rectangle is $' + w + '$ by $(x + ' + l + ')$. The triangle is twice the rectangle. Which equation is correct?', M(w + '(x + ' + h + ') = 2 \\times ' + w + '(x + ' + l + ')'), [M('2 \\times ' + w + '(x + ' + h + ') = ' + w + '(x + ' + l + ')'), M(2 * w + '(x + ' + h + ') = 2 \\times ' + w + '(x + ' + l + ')'), M(w + '(x + ' + h + ') = ' + w + '(x + ' + l + ')')], 'Triangle area needs $\\frac{1}{2}$. Put the 2 on the smaller area (the rectangle).'); }),
    G('form', function () { var a = rint(2, 9), th = pick([40, 50, 70]), A = rint(15, 60); return mc('Two sides of a triangle are $x$ and $(x + ' + a + ')$. The angle between them is ' + dg(th) + '. The area is $' + A + '$. Which equation is correct?', M('\\frac{1}{2}x(x + ' + a + ')\\sin ' + th + '^\\circ = ' + A), [M('x(x + ' + a + ')\\sin ' + th + '^\\circ = ' + A), M('\\frac{1}{2}x(x + ' + a + ')\\cos ' + th + '^\\circ = ' + A), M('\\frac{1}{2}(2x + ' + a + ')\\sin ' + th + '^\\circ = ' + A)], 'Area $= \\frac{1}{2}ab\\sin C$.'); }),
    S('answer', mc('A question says "work out the area of the triangle". You solve your equation and get $x = 4$. What next?', 'Put $x = 4$ into the area formula', ['Write $4$ as the answer', 'Double $4$', 'Square $4$'], 'Answer the question that was asked.'))
  ] };

  /* ================= 4-9-T1 circle ================= */
  function cr(what, given) { var n = rint(3, 25), r = given === 'r' ? n : n / 2; return s3('A circle has ' + (given === 'r' ? 'radius' : 'diameter') + ' $' + n + '$ cm. Work out its ' + what + '.', what === 'area' ? PI * r * r : 2 * PI * r, what === 'area' ? M('\\pi \\times ' + r + '^2') + '.' : M('\\pi \\times ' + 2 * r) + '.', what === 'area' ? 'cm²' : 'cm'); }
  B['4-9-T1'] = { title: 'Circle - circumference and area', items: [
    G('circumference', function () { return cr('circumference', 'r'); }),
    G('circumference', function () { return cr('circumference', 'd'); }),
    G('area', function () { return cr('area', 'r'); }),
    G('area', function () { return cr('area', 'd'); }),
    G('reverse', function () { var C = rint(20, 150); return s3('A circle has circumference $' + C + '$ cm. Work out its radius.', C / (2 * PI), M(C + ' \\div 2\\pi') + '.', 'cm'); }),
    G('reverse', function () { var A = rint(30, 500); return s3('A circle has area $' + A + '$ cm². Work out its radius.', Math.sqrt(A / PI), M('\\sqrt{' + A + ' \\div \\pi}') + '.', 'cm'); }),
    G('context', function () { var d = pick([40, 50, 60, 70]), m = rint(100, 500); return nm('A wheel has diameter $' + d + '$ cm. How many full turns does it make in $' + m + '$ m?', Math.floor(m * 100 / (PI * d)), 'One turn is $\\pi \\times ' + d + '$ cm. Divide $' + m * 100 + '$ cm by this and round down.'); }),
    G('pi-form', function () { var r = rint(3, 12); return mc('A circle has diameter $' + 2 * r + '$ cm. Which is its area in cm²?', M(r * r + '\\pi'), [M(4 * r * r + '\\pi'), M(2 * r + '\\pi'), M(2 * r * r + '\\pi')], 'Halve first: radius $' + r + '$. Area $= \\pi r^2$.'); }),
    G('pi-form', function () { var r = rint(3, 12); return mc('A circle has radius $' + r + '$ cm. Which is its circumference in cm?', M(2 * r + '\\pi'), [M(r + '\\pi'), M(r * r + '\\pi'), M(4 * r + '\\pi'), M(8 * r + '\\pi')], '$C = 2\\pi r$.'); }),
    S('formula', mc('Which formula gives the area of a circle?', '$\\pi r^2$', ['$\\pi d$', '$2\\pi r$', '$\\pi d^2$'], 'Area uses the radius squared.'))
  ] };

  /* ================= 4-9-T2 compound shapes ================= */
  function L() { var W = rint(9, 20), H = rint(8, 16), a = rint(2, W - 4), b = rint(2, H - 3); return { W: W, H: H, a: a, b: b }; }
  function LQ(s) { return 'An L-shape is made like this. Start with a rectangle $' + s.W + '$ cm wide and $' + s.H + '$ cm high. Cut out a small rectangle, $' + s.a + '$ cm wide and $' + s.b + '$ cm high, from one corner. '; }
  B['4-9-T2'] = { title: 'Area of a compound shape - rectangles and triangles', items: [
    G('l-shape', function () { var s = L(); return nm(LQ(s) + 'Work out the area of the L-shape.', s.W * s.H - s.a * s.b, M(s.W + ' \\times ' + s.H + ' - ' + s.a + ' \\times ' + s.b) + '.', 'cm²'); }),
    G('hidden-length', function () { var s = L(); return nm(LQ(s) + 'One side of the L-shape goes along the top from the cut to the far corner. How long is it?', s.W - s.a, M(s.W + ' - ' + s.a) + '.', 'cm'); }),
    G('house', function () { var w = even(6, 16), h = rint(4, 10), t = rint(2, 7); return nm('A shape is a rectangle $' + w + '$ cm wide and $' + h + '$ cm high, with a triangle on top. The triangle has base $' + w + '$ cm and height $' + t + '$ cm. Work out the total area.', w * h + w * t / 2, M(w + ' \\times ' + h + ' + \\frac{1}{2} \\times ' + w + ' \\times ' + t) + '.', 'cm²'); }),
    G('house', function () { var w = even(6, 16), a = rint(4, 10), t = rint(2, 7); return nm('A shape is a rectangle $' + w + '$ cm wide with a triangle on top. The rectangle is $' + a + '$ cm high. The top point of the triangle is $' + (a + t) + '$ cm above the bottom of the shape. Work out the total area.', w * a + w * t / 2, 'Triangle height $= ' + (a + t) + ' - ' + a + ' = ' + t + '$. Then add both areas.', 'cm²'); }),
    G('slant', function () { var W = rint(10, 18), r = rint(4, W - 4), h = rint(4, 9), e = even(2, 8); return nm('A shape has a flat bottom $' + W + '$ cm long. It is a rectangle $' + r + '$ cm wide and $' + h + '$ cm high, joined to a right-angled triangle on its side. The triangle has height $' + h + '$ cm and its base is the rest of the bottom. Work out the total area.', r * h + (W - r) * h / 2, 'Triangle base $= ' + (W - r) + '$. Area $= ' + r + ' \\times ' + h + ' + \\frac{1}{2} \\times ' + (W - r) + ' \\times ' + h + '$.', 'cm²'); }),
    G('cut-triangle', function () { var w = rint(8, 16), h = rint(6, 12), a = even(2, 6), b = rint(2, 5); return nm('A rectangle is $' + w + '$ cm by $' + h + '$ cm. A right-angled triangle with shorter sides $' + a + '$ cm and $' + b + '$ cm is cut off one corner. Work out the area left.', w * h - a * b / 2, M(w + ' \\times ' + h + ' - \\frac{1}{2} \\times ' + a + ' \\times ' + b) + '.', 'cm²'); }),
    G('reverse', function () { var w = rint(5, 12), h = rint(4, 9), t = even(2, 8); return nm('A shape is a rectangle $' + w + '$ cm wide and $' + h + '$ cm high, with a triangle of base $' + w + '$ cm on top. The total area is $' + (w * h + w * t / 2) + '$ cm². Work out the height of the triangle.', t, 'Triangle area $= ' + w * t / 2 + '$. Height $= 2 \\times$ area $\\div$ base.', 'cm'); }),
    G('method', function () { var s = L(); return mc(LQ(s) + 'Which gives the area of the L-shape?', M(s.W + ' \\times ' + s.H + ' - ' + s.a + ' \\times ' + s.b), [M(s.W + ' \\times ' + s.H + ' + ' + s.a + ' \\times ' + s.b), M('2 \\times ' + s.W + ' + 2 \\times ' + s.H), M(s.W + ' \\times ' + s.H)], 'Whole rectangle take away the cut part.'); }),
    S('method', mc('Which is the area of a triangle?', '$\\frac{1}{2} \\times$ base $\\times$ height', ['base $\\times$ height', 'base $+$ height', '$2 \\times$ base $\\times$ height'], 'A triangle is half of a rectangle.')),
    G('two-rect', function () { var a = rint(3, 8), b = rint(7, 14), c = rint(3, 8), d = rint(2, 5); return nm('A T-shape is made of two rectangles that do not overlap. The top one is $' + b + '$ cm by $' + d + '$ cm. The stem is $' + a + '$ cm by $' + c + '$ cm. Work out the total area.', b * d + a * c, M(b + ' \\times ' + d + ' + ' + a + ' \\times ' + c) + '.', 'cm²'); })
  ] };

  /* ================= 4-9-T3 shaded ================= */
  B['4-9-T3'] = { title: 'Shaded region - take the circle out of the shape', items: [
    G('rect-circle', function () { var r = rint(2, 7), w = 2 * r + rint(0, 5), l = w + rint(2, 8); return s3('A rectangle is $' + l + '$ cm by $' + w + '$ cm. A circle of radius $' + r + '$ cm inside it is not shaded. Work out the shaded area.', l * w - PI * r * r, M(l + ' \\times ' + w + ' - \\pi \\times ' + r + '^2') + '.', 'cm²'); }),
    G('square-circle', function () { var s = rint(4, 20); return s3('A circle just fits inside a square of side $' + s + '$ cm. It touches all four sides. The part outside the circle is shaded. Work out the shaded area.', s * s - PI * s * s / 4, 'Radius $= ' + s / 2 + '$. Area $= ' + s + '^2 - \\pi \\times ' + s / 2 + '^2$.', 'cm²'); }),
    G('semicircle', function () { var d = even(4, 14), l = d + rint(1, 8), h = d / 2 + rint(1, 6); return s3('A rectangle is $' + l + '$ cm by $' + h + '$ cm. A semicircle of diameter $' + d + '$ cm is cut out of it. Work out the area left.', l * h - PI * d * d / 8, 'Radius $= ' + d / 2 + '$. Area $= ' + l * h + ' - \\frac{1}{2}\\pi \\times ' + d / 2 + '^2$.', 'cm²'); }),
    G('two-circles', function () { var r = rint(2, 6), w = 2 * r + rint(0, 3), l = 4 * r + rint(0, 4); return s3('A rectangle is $' + l + '$ cm by $' + w + '$ cm. Two circles of radius $' + r + '$ cm are cut out of it. They do not overlap. Work out the area left.', l * w - 2 * PI * r * r, M(l * w + ' - 2 \\times \\pi \\times ' + r + '^2') + '.', 'cm²'); }),
    G('quarters', function () { var r = rint(2, 9); return s3('A square has side $' + 2 * r + '$ cm. A quarter circle of radius $' + r + '$ cm is drawn inside at each of the four corners. The part outside the quarter circles is shaded. Work out the shaded area.', 4 * r * r - PI * r * r, 'Four quarters make one circle: $' + 4 * r * r + ' - \\pi \\times ' + r + '^2$.', 'cm²'); }),
    G('quarter', function () { var s = rint(4, 16); return s3('A square has side $' + s + '$ cm. A quarter circle of radius $' + s + '$ cm, centred at one corner, is not shaded. Work out the shaded area.', s * s - PI * s * s / 4, M(s + '^2 - \\frac{1}{4}\\pi \\times ' + s + '^2') + '.', 'cm²'); }),
    G('ring', function () { var r = rint(2, 9), Rr = r + rint(1, 6); return s3('Two circles have the same centre. Their radii are $' + Rr + '$ cm and $' + r + '$ cm. Work out the area between them.', PI * (Rr * Rr - r * r), M('\\pi \\times ' + Rr + '^2 - \\pi \\times ' + r + '^2') + '.', 'cm²'); }),
    G('expression', function () { var r = rint(2, 6), l = 2 * r + rint(3, 8), w = 2 * r + rint(0, 2); return mc('A circle of diameter $' + 2 * r + '$ cm is cut from a rectangle $' + l + '$ cm by $' + w + '$ cm. Which is the area left, in cm²?', M(l * w + ' - ' + r * r + '\\pi'), [M(l * w + ' - ' + 4 * r * r + '\\pi'), M(l * w + ' - ' + 2 * r + '\\pi'), M(l * w + ' + ' + r * r + '\\pi'), M(l * w + ' - ' + 2 * r * r + '\\pi')], 'Radius $= ' + r + '$. Take $\\pi r^2$ away.'); }),
    S('method', mc('What should you do with the circle area before you take it away?', 'Keep the full value on the calculator', ['Round it to the nearest whole number', 'Round it to 1 significant figure', 'Double it'], 'Round only the final answer.')),
    S('method', mc('A semicircle has radius $r$. Which is its area?', '$\\frac{1}{2}\\pi r^2$', ['$\\pi r^2$', '$\\pi r$', '$\\frac{1}{4}\\pi r^2$'], 'A semicircle is half a circle.'))
  ] };

  /* ================= 4-9-T4 half ab sin C ================= */
  function abC(lo, hi) { return { a: rint(5, 30), b: rint(5, 30), C: rint(lo, hi) }; }
  function areaQ(t) { return s3('Two sides of a triangle are $' + t.a + '$ cm and $' + t.b + '$ cm. The angle between them is ' + dg(t.C) + '. Work out the area of the triangle.', t.a * t.b * sin(t.C) / 2, M('\\frac{1}{2} \\times ' + t.a + ' \\times ' + t.b + ' \\times \\sin ' + t.C + '^\\circ') + '.', 'cm²'); }
  B['4-9-T4'] = { title: 'Area of a triangle with one-half ab sin C', items: [
    G('area', function () { return areaQ(abC(25, 85)); }),
    G('area', function () { return areaQ(abC(95, 150)); }),
    G('third-angle', function () { var b = rint(6, 20), A = rint(40, 75), Bb = rint(35, 70), C = 180 - A - Bb, a = R.roundDp(b * sin(A) / sin(Bb), 1); return s3('In triangle $ABC$, $BC = ' + a + '$ cm, $AC = ' + b + '$ cm, angle $A = ' + A + '^\\circ$ and angle $B = ' + Bb + '^\\circ$. Work out the area of the triangle.', a * b * sin(C) / 2, 'Angle $C = ' + C + '^\\circ$. Then $\\frac{1}{2} \\times ' + a + ' \\times ' + b + ' \\times \\sin ' + C + '^\\circ$.', 'cm²'); }),
    G('sine-first', function () { var a = rint(14, 25), b = rint(8, a - 3), A = rint(55, 85), Bv = asin(b * sin(A) / a), C = 180 - A - Bv; return s3('In triangle $ABC$, $BC = ' + a + '$ cm, $AC = ' + b + '$ cm and angle $A = ' + A + '^\\circ$. Work out the area of the triangle.', a * b * sin(C) / 2, 'Sine rule gives angle $B$. Then $C = 180 - ' + A + ' - B$, and area $= \\frac{1}{2} \\times ' + a + ' \\times ' + b + ' \\sin C$.', 'cm²'); }),
    G('find-side', function () { var a = rint(6, 18), C = rint(30, 80), A = rint(30, 90); return s3('A triangle has one side of $' + a + '$ cm and another side of $x$ cm. The angle between them is ' + dg(C) + '. The area is $' + A + '$ cm². Work out $x$.', 2 * A / (a * sin(C)), M('x = \\frac{2 \\times ' + A + '}{' + a + ' \\sin ' + C + '^\\circ}') + '.', 'cm'); }),
    G('find-angle', function () { var a = rint(8, 16), b = rint(8, 16), k = rint(3, 9) / 10, A = Math.floor(a * b * k / 2); return d1('A triangle has sides $' + a + '$ cm and $' + b + '$ cm with an acute angle $x$ between them. The area is $' + A + '$ cm². Work out $x$.', asin(2 * A / (a * b)), M('\\sin x = \\frac{2 \\times ' + A + '}{' + a + ' \\times ' + b + '}') + '.'); }),
    G('formula', function () { var t = abC(30, 80); while (t.a === t.b) t = abC(30, 80); return mc('Two sides of a triangle are $' + t.a + '$ and $' + t.b + '$. The angle between them is ' + dg(t.C) + '. Which gives the area?', M('\\frac{1}{2} \\times ' + t.a + ' \\times ' + t.b + ' \\sin ' + t.C + '^\\circ'), [M(t.a + ' \\times ' + t.b + ' \\sin ' + t.C + '^\\circ'), M('\\frac{1}{2} \\times ' + t.a + ' \\times ' + t.b + ' \\cos ' + t.C + '^\\circ'), M('\\frac{1}{2} \\times ' + t.a + ' \\times ' + t.b)], 'Area $= \\frac{1}{2}ab\\sin C$.'); }),
    S('which-angle', mc('In $\\frac{1}{2}ab\\sin C$, which angle is $C$?', 'The angle between sides $a$ and $b$', ['Any angle of the triangle', 'The biggest angle', 'The angle facing side $a$'], 'The two sides must hold the angle.')),
    S('which-angle', mc('In triangle $PQR$ you know $PQ$ and $QR$. Which angle do you need for the area?', 'Angle $PQR$', ['Angle $QPR$', 'Angle $PRQ$', 'No angle is needed'], '$Q$ is where the two sides meet.')),
    G('exact', function () { var a = even(4, 20), b = even(4, 20), C = pick([30, 90, 150]); return nm('Two sides of a triangle are $' + a + '$ cm and $' + b + '$ cm with ' + dg(C) + ' between them. Work out the area.', C === 90 ? a * b / 2 : a * b / 4, '$\\sin ' + C + '^\\circ = ' + (C === 90 ? 1 : 0.5) + '$.', 'cm²'); })
  ] };

  /* ================= 4-9-T5 parallelogram and kite ================= */
  function PQ(t) { return 'A parallelogram has sides $' + t.a + '$ cm and $' + t.b + '$ cm. The angle between them is ' + dg(t.C) + '. '; }
  function parQ(t) { return s3(PQ(t) + 'Work out its area.', t.a * t.b * sin(t.C), M(t.a + ' \\times ' + t.b + ' \\times \\sin ' + t.C + '^\\circ') + '.', 'cm²'); }
  B['4-9-T5'] = { title: 'Area of a parallelogram or kite using trigonometry', items: [
    G('parallelogram', function () { return parQ(abC(25, 85)); }),
    G('parallelogram', function () { return parQ(abC(95, 150)); }),
    G('rhombus', function () { var a = rint(5, 20), C = rint(30, 80); return s3('A rhombus has sides of $' + a + '$ cm. One angle is ' + dg(C) + '. Work out its area.', a * a * sin(C), M(a + '^2 \\sin ' + C + '^\\circ') + '.', 'cm²'); }),
    G('kite', function () { var a = rint(5, 12), C = rint(70, 140), A = rint(40, 100); return s3('A kite $ABCD$ has $AB = AD = ' + a + '$ cm and $CB = CD = x$ cm. Angle $ABC = ' + C + '^\\circ$. The area of the kite is $' + A + '$ cm². Work out $x$.', A / (a * sin(C)), 'Area $= 2 \\times \\frac{1}{2} \\times ' + a + ' \\times x \\times \\sin ' + C + '^\\circ$, so $x = ' + A + ' \\div (' + a + ' \\sin ' + C + '^\\circ)$.', 'cm'); }),
    G('kite', function () { var a = rint(4, 12), b = a + rint(3, 8), C = rint(75, 130); return s3('A kite $ABCD$ has $AB = AD = ' + a + '$ cm and $CB = CD = ' + b + '$ cm. Angle $ABC = ' + C + '^\\circ$. Work out the area of the kite.', a * b * sin(C), 'Diagonal $AC$ makes two equal triangles. Area $= 2 \\times \\frac{1}{2} \\times ' + a + ' \\times ' + b + ' \\sin ' + C + '^\\circ$.', 'cm²'); }),
    G('find-side', function () { var a = rint(5, 15), C = rint(35, 80), A = rint(40, 150); return s3('A parallelogram has one side $' + a + '$ cm and another side $x$ cm, with ' + dg(C) + ' between them. Its area is $' + A + '$ cm². Work out $x$.', A / (a * sin(C)), M('x = \\frac{' + A + '}{' + a + ' \\sin ' + C + '^\\circ}') + '.', 'cm'); }),
    G('find-angle', function () { var a = rint(6, 14), b = rint(6, 14), A = Math.floor(a * b * rint(3, 9) / 10); return d1('A parallelogram has sides $' + a + '$ cm and $' + b + '$ cm. Its area is $' + A + '$ cm². Work out the acute angle between the sides.', asin(A / (a * b)), M('\\sin x = \\frac{' + A + '}{' + a + ' \\times ' + b + '}') + '.'); }),
    G('formula', function () { var t = abC(30, 80); return mc(PQ(t) + 'Which gives the area?', M(t.a + ' \\times ' + t.b + ' \\sin ' + t.C + '^\\circ'), [M('\\frac{1}{2} \\times ' + t.a + ' \\times ' + t.b + ' \\sin ' + t.C + '^\\circ'), M(t.a + ' \\times ' + t.b), M(t.a + ' \\times ' + t.b + ' \\cos ' + t.C + '^\\circ')], 'Two equal triangles: $2 \\times \\frac{1}{2}ab\\sin C$.'); }),
    S('halves', mc('A diagonal cuts a parallelogram into two triangles. One triangle has area $28.7$ cm². What is the area of the parallelogram?', '$57.4$ cm²', ['$28.7$ cm²', '$14.35$ cm²', '$86.1$ cm²'], 'The two triangles are equal, so double it.')),
    S('halves', mc('A kite is split into two triangles with areas $12$ cm² and $30$ cm². What is the area of the kite?', '$42$ cm²', ['$84$ cm²', '$18$ cm²', '$21$ cm²'], 'Add the two triangles.'))
  ] };

  /* ================= 4-9-T6 trapezium ================= */
  function trap() { var t = triple(), top = rint(4, 15); return { o: t[0], h: t[1], s: t[2], top: top, bot: top + t[0] }; }
  function RTQ(t) { return 'A trapezium has parallel sides of $' + t.top + '$ cm and $' + t.bot + '$ cm. One other side is at right angles to them. The slanted side is $' + t.s + '$ cm. '; }
  B['4-9-T6'] = { title: 'Trapezium - area and perimeter', items: [
    G('area', function () { var a = rint(3, 15), b = a + rint(2, 10), h = even(4, 12); return nm('A trapezium has parallel sides of $' + a + '$ cm and $' + b + '$ cm. The height is $' + h + '$ cm. Work out its area.', (a + b) * h / 2, M('\\frac{1}{2}(' + a + ' + ' + b + ') \\times ' + h) + '.', 'cm²'); }),
    G('find-height', function () { var a = rint(3, 15), b = a + rint(2, 10), h = even(4, 12); return nm('A trapezium has parallel sides of $' + a + '$ cm and $' + b + '$ cm. Its area is $' + (a + b) * h / 2 + '$ cm². Work out its height.', h, '$' + (a + b) * h / 2 + ' = \\frac{1}{2} \\times ' + (a + b) + ' \\times h$.', 'cm'); }),
    G('find-side', function () { var a = rint(3, 15), b = a + rint(2, 10), h = even(4, 12); return nm('A trapezium has one parallel side of $' + a + '$ cm and height $' + h + '$ cm. Its area is $' + (a + b) * h / 2 + '$ cm². Work out the other parallel side.', b, '$(' + a + ' + b) \\times ' + h / 2 + ' = ' + (a + b) * h / 2 + '$, so $b = ' + b + '$.', 'cm'); }),
    G('pythagoras', function () { var t = trap(); return nm(RTQ(t) + 'Work out the height.', t.h, 'Overhang $= ' + t.bot + ' - ' + t.top + ' = ' + t.o + '$. Height $= \\sqrt{' + t.s + '^2 - ' + t.o + '^2}$.', 'cm'); }),
    G('pythagoras', function () { var t = trap(); return nm(RTQ(t) + 'Work out the area.', (t.top + t.bot) * t.h / 2, 'Height $= ' + t.h + '$. Area $= \\frac{1}{2}(' + t.top + ' + ' + t.bot + ') \\times ' + t.h + '$.', 'cm²'); }),
    G('perimeter', function () { var t = trap(); return nm(RTQ(t) + 'Work out the perimeter.', t.top + t.bot + t.s + t.h, 'Height $= ' + t.h + '$. Perimeter $= ' + t.top + ' + ' + t.bot + ' + ' + t.s + ' + ' + t.h + '$.', 'cm'); }),
    G('perimeter', function () { var t = triple(), top = rint(4, 15), bot = top + 2 * t[0]; return nm('A trapezium has parallel sides of $' + top + '$ cm and $' + bot + '$ cm. The other two sides are equal. The height is $' + t[1] + '$ cm. Work out the perimeter.', top + bot + 2 * t[2], 'Each overhang is $' + t[0] + '$, so each slant side is $\\sqrt{' + t[0] + '^2 + ' + t[1] + '^2} = ' + t[2] + '$.', 'cm'); }),
    G('trig', function () { var a = rint(4, 12), s = rint(4, 12), th = rint(35, 70), o = s * cos(th), h = s * sin(th); return s3('A trapezium has a short parallel side of $' + a + '$ cm. Each slanted side is $' + s + '$ cm and makes ' + dg(th) + ' with the long parallel side. The two slanted sides lean outwards. Work out its area.', (a + o) * h, 'Height $= ' + s + ' \\sin ' + th + '^\\circ$. Each overhang $= ' + s + ' \\cos ' + th + '^\\circ$. Area $= (' + a + ' + $ overhang$) \\times$ height.', 'cm²'); }),
    S('height', mc('Which length is the height of a trapezium?', 'The distance between the parallel sides, at right angles', ['The slanted side', 'The longer parallel side', 'The sum of the slanted sides'], 'Height is measured at $90^\\circ$ to the parallel sides.')),
    G('height', function () { var a = rint(3, 9), b = a + rint(2, 8), h = rint(3, 8), s = h + rint(1, 3); return mc('A trapezium has parallel sides $' + a + '$ and $' + b + '$, height $' + h + '$ and a slanted side $' + s + '$. Which gives the area?', M('\\frac{1}{2}(' + a + ' + ' + b + ') \\times ' + h), [M('\\frac{1}{2}(' + a + ' + ' + b + ') \\times ' + s), M('(' + a + ' + ' + b + ') \\times ' + h), M('\\frac{1}{2} \\times ' + a + ' \\times ' + b + ' \\times ' + h)], 'Half the sum of the parallel sides, times the height.'); })
  ] };

  /* ================= 4-9-T7 sector ================= */
  function pim(n) { n = clean(n); return (n === 1 ? '' : n) + '\\pi'; }
  function sec7() { return { r: rint(4, 20), t: rint(30, 320) }; }
  function SQ(s) { return 'A sector has radius $' + s.r + '$ cm and angle ' + dg(s.t) + '. '; }
  B['4-9-T7'] = { title: 'Sector - arc length and area', items: [
    G('arc', function () { var s = sec7(); return s3(SQ(s) + 'Work out the arc length.', s.t / 360 * 2 * PI * s.r, M('\\frac{' + s.t + '}{360} \\times 2\\pi \\times ' + s.r) + '.', 'cm'); }),
    G('area', function () { var s = sec7(); return s3(SQ(s) + 'Work out the area of the sector.', s.t / 360 * PI * s.r * s.r, M('\\frac{' + s.t + '}{360} \\times \\pi \\times ' + s.r + '^2') + '.', 'cm²'); }),
    G('perimeter', function () { var s = sec7(); return s3(SQ(s) + 'Work out the perimeter of the sector.', s.t / 360 * 2 * PI * s.r + 2 * s.r, 'Arc $+ 2 \\times ' + s.r + '$.', 'cm'); }),
    G('find-angle', function () { var r = rint(5, 15), L = rint(4, 25); return d1('A sector has radius $' + r + '$ cm and arc length $' + L + '$ cm. Work out the angle at the centre.', L / (2 * PI * r) * 360, M('\\theta = \\frac{' + L + '}{2\\pi \\times ' + r + '} \\times 360') + '.'); }),
    G('find-angle', function () { var r = rint(6, 15), A = rint(20, 100); return d1('A sector has radius $' + r + '$ cm and area $' + A + '$ cm². Work out the angle at the centre.', A / (PI * r * r) * 360, M('\\theta = \\frac{' + A + '}{\\pi \\times ' + r + '^2} \\times 360') + '.'); }),
    G('find-radius', function () { var t = rint(40, 250), A = rint(30, 300); return s3('A sector has angle ' + dg(t) + ' and area $' + A + '$ cm². Work out the radius.', Math.sqrt(A * 360 / (t * PI)), M('r^2 = \\frac{' + A + ' \\times 360}{' + t + ' \\pi}') + '.', 'cm'); }),
    G('pi-form', function () { var r = pick([6, 12, 18]), t = pick([30, 60, 120]), k = t / 360 * 2 * r; return mc(SQ({ r: r, t: t }) + 'Which is the arc length in cm?', M(pim(k)), [M(pim(t / 360 * r * r)), M(pim(2 * r)), M(pim(k) + ' + ' + 2 * r), M(pim(2 * k))], 'Fraction $\\times 2\\pi r$.'); }),
    G('pi-form', function () { var r = pick([6, 12, 18]), t = pick([30, 60, 120]), k = t / 360 * r * r; return mc(SQ({ r: r, t: t }) + 'Which is the area in cm²?', M(pim(k)), [M(pim(t / 360 * 2 * r)), M(pim(r * r)), M(pim(2 * k)), M(pim(3 * k))], 'Fraction $\\times \\pi r^2$.'); }),
    G('fraction', function () { var t = pick([45, 60, 72, 90, 120, 135, 150, 210, 270]); return mc('A sector has angle ' + dg(t) + '. What fraction of the circle is it?', M(fr(t, 360)), [M(fr(t, 180)), M(fr(360 - t, 360) === fr(t, 360) ? fr(1, 7) : fr(360 - t, 360)), M(fr(t, 100)), M(fr(t, 720))], 'Angle over $360$.'); }),
    S('fraction', mc('What is the perimeter of a sector?', 'Arc length plus two radii', ['Arc length only', 'Arc length plus one radius', 'The circumference of the circle'], 'The two straight sides are radii.'))
  ] };

  /* ================= 4-9-T8 perimeter with arc ================= */
  B['4-9-T8'] = { title: 'Perimeter of a shape that includes an arc', items: [
    G('perimeter', function () { var d = rint(5, 30); return s3('A semicircle has diameter $' + d + '$ cm. Work out its perimeter.', PI * d / 2 + d, M('\\frac{1}{2}\\pi \\times ' + d + ' + ' + d) + '.', 'cm'); }),
    G('perimeter', function () { var r = rint(3, 20); return s3('A quarter circle has radius $' + r + '$ cm. Work out its perimeter.', PI * r / 2 + 2 * r, M('\\frac{1}{4} \\times 2\\pi \\times ' + r + ' + 2 \\times ' + r) + '.', 'cm'); }),
    G('perimeter', function () { var d = rint(4, 14), l = rint(6, 20); return s3('A shape is a rectangle $' + l + '$ cm long and $' + d + '$ cm wide. A semicircle is added on one short end, with diameter $' + d + '$ cm. Work out the perimeter of the whole shape.', 2 * l + d + PI * d / 2, '$' + l + ' + ' + l + ' + ' + d + ' + \\frac{1}{2}\\pi \\times ' + d + '$.', 'cm'); }),
    G('perimeter', function () { var r = rint(4, 15), t = rint(50, 150); return s3('A shape is a sector of radius $' + r + '$ cm and angle ' + dg(t) + '. Work out its perimeter.', t / 360 * 2 * PI * r + 2 * r, 'Arc $+$ two radii.', 'cm'); }),
    G('segment', function () { var r = rint(5, 20), t = rint(60, 150); return s3('A segment is cut from a circle of radius $' + r + '$ cm by a chord. The angle at the centre is ' + dg(t) + '. Work out the area of the smaller segment.', t / 360 * PI * r * r - r * r * sin(t) / 2, 'Sector $-$ triangle: $\\frac{' + t + '}{360}\\pi \\times ' + r + '^2 - \\frac{1}{2} \\times ' + r + '^2 \\sin ' + t + '^\\circ$.', 'cm²'); }),
    G('flow', function () { var a = rint(12, 60), v = rint(5, 30), s = rint(2, 9) * 10; return nm('Water flows along a pipe. The water has a cross-section of $' + a + '$ cm². It moves at $' + v + '$ cm per second. What volume of water passes in $' + s + '$ seconds?', a * v * s, 'Length $= ' + v + ' \\times ' + s + '$. Volume $= ' + a + ' \\times ' + v * s + '$.', 'cm³'); }),
    G('flow', function () { var r = rint(4, 10), t = rint(70, 140), v = rint(5, 20), m = rint(2, 6), seg = t / 360 * PI * r * r - r * r * sin(t) / 2; return s3('Water in a pipe fills a segment. The radius is $' + r + '$ cm and the angle at the centre is ' + dg(t) + '. The water moves at $' + v + '$ cm per second. Work out the volume of water that passes in $' + m + '$ minutes, in cm³.', seg * v * m * 60, 'Segment area $=$ sector $-$ triangle. Length $= ' + v + ' \\times ' + m * 60 + '$. Multiply.', 'cm³'); }),
    G('units', function () { var v = rint(3, 20), m = rint(2, 9); return nm('Water moves at $' + v + '$ cm per second. How many cm does it move in $' + m + '$ minutes?', v * m * 60, '$' + m + '$ minutes $= ' + m * 60 + '$ seconds. Then $\\times ' + v + '$.', 'cm'); }),
    G('method', function () { var d = even(6, 20); return mc('A semicircle has diameter $' + d + '$ cm. Which is its perimeter in cm?', M(d / 2 + '\\pi + ' + d), [M(d / 2 + '\\pi'), M(d + '\\pi + ' + d), M(d / 2 + '\\pi + ' + d / 2)], 'Half the circumference, plus the straight diameter.'); }),
    S('method', mc('How do you find the area of a segment?', 'Sector area take away triangle area', ['Triangle area take away sector area', 'Sector area plus triangle area', 'Arc length take away chord length'], 'The segment is what is left when the triangle is removed.'))
  ] };

  /* ================= 4-9-T9 segment ================= */
  function segA(r, t) { return t / 360 * PI * r * r - r * r * sin(t) / 2; }
  function sgQ(r, t) { return s3('$A$ and $B$ are on a circle with centre $O$ and radius $' + r + '$ cm. Angle $AOB = ' + t + '^\\circ$. Work out the area between the chord $AB$ and the shorter arc $AB$.', segA(r, t), M('\\frac{' + t + '}{360}\\pi \\times ' + r + '^2 - \\frac{1}{2} \\times ' + r + '^2 \\sin ' + t + '^\\circ') + '.', 'cm²'); }
  B['4-9-T9'] = { title: 'Segment - sector take away triangle', items: [
    G('segment', function () { return sgQ(rint(5, 20), rint(40, 89)); }),
    G('segment', function () { return sgQ(rint(5, 20), rint(95, 160)); }),
    G('segment', function () { return sgQ(rint(5, 20), 90); }),
    G('from-chord', function () { var t = triple(), r = t[2], c = 2 * t[0], th = 2 * asin(t[0] / r); return s3('A circle has radius $' + r + '$ cm. A chord is $' + c + '$ cm long. Work out the area of the smaller segment cut off by the chord.', th / 360 * PI * r * r - t[0] * t[1], 'Half angle $= \\sin^{-1}(' + t[0] + ' \\div ' + r + ')$. Sector take away triangle of base $' + c + '$ and height $' + t[1] + '$.', 'cm²'); }),
    G('circle-triangle', function () { var t = triple(); return s3('A right-angled triangle has shorter sides $' + t[0] + '$ cm and $' + t[1] + '$ cm. All its corners are on a circle. Work out the area inside the circle but outside the triangle.', PI * t[2] * t[2] / 4 - t[0] * t[1] / 2, 'The hypotenuse $' + t[2] + '$ is the diameter. Circle take away triangle.', 'cm²'); }),
    G('circle-triangle', function () { var r = rint(4, 15); return s3('An equilateral triangle has all its corners on a circle of radius $' + r + '$ cm. Work out the area inside the circle but outside the triangle.', PI * r * r - 1.5 * r * r * sin(120), 'Triangle $= 3 \\times \\frac{1}{2} \\times ' + r + '^2 \\sin 120^\\circ$. Take it from $\\pi \\times ' + r + '^2$.', 'cm²'); }),
    G('major', function () { var r = rint(5, 15), t = rint(60, 150); return s3('A chord of a circle of radius $' + r + '$ cm makes an angle of ' + dg(t) + ' at the centre. Work out the area of the larger segment.', PI * r * r - segA(r, t), 'Smaller segment $=$ sector $-$ triangle. Then $\\pi \\times ' + r + '^2$ take away the smaller segment.', 'cm²'); }),
    G('triangle-part', function () { var r = rint(5, 20), t = rint(40, 150); return s3('$O$ is the centre of a circle of radius $' + r + '$ cm and angle $AOB = ' + t + '^\\circ$. Work out the area of triangle $AOB$.', r * r * sin(t) / 2, M('\\frac{1}{2} \\times ' + r + '^2 \\sin ' + t + '^\\circ') + '.', 'cm²'); }),
    G('expression', function () { var r = even(4, 14); return mc('A circle has radius $' + r + '$ cm and angle $AOB = 90^\\circ$ at the centre $O$. Which is the area of the smaller segment on $AB$, in cm²?', M(r * r / 4 + '\\pi - ' + r * r / 2), [M(r * r / 4 + '\\pi + ' + r * r / 2), M(r * r + '\\pi - ' + r * r / 2), M(r * r / 2 + '\\pi - ' + r * r / 4)], 'Quarter circle $= ' + r * r / 4 + '\\pi$. Triangle $= ' + r * r / 2 + '$.'); }),
    S('method', mc('A circle has diameter $17$ cm. What number goes in $\\pi r^2$ for $r$?', '$8.5$', ['$17$', '$34$', '$4.25$'], 'The radius is half the diameter.'))
  ] };
})();
