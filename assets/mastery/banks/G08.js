/* Group G08 mastery bank: polygon angles, symmetry, measures, bearings, construction, circle angles. Original questions, not copied from past papers. */
(function () {
  'use strict';
  var B = window.MASTERY_BANKS = window.MASTERY_BANKS || {};
  var R = window.Mastery;
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function rint(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
  function clean(x) { return Math.round(x * 1e6) / 1e6; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function M(s) { return '$' + s + '$'; }
  function D(x) { return '$' + x + '^\\circ$'; }
  function N(x) { x = clean(x); var p = String(x).split('.'); if (Math.abs(x) >= 10000) p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\\,'); return p.join('.'); }
  function sg(n) { n = clean(n); return n > 0 ? ' + ' + n : n < 0 ? ' - ' + (-n) : ''; }
  function tm(a, v) { return a === 1 ? v : a === -1 ? '-' + v : a + v; }
  function sind(a) { return Math.sin(a * Math.PI / 180); }
  function cosd(a) { return Math.cos(a * Math.PI / 180); }
  function mc(q, right, wrongs, why, extra) {
    var opts = [right], o, k;
    wrongs.forEach(function (w) { if (opts.length < 4 && opts.indexOf(w) < 0) opts.push(w); });
    if (opts.length < 4) throw new Error('fewer than 4 options: ' + q);
    o = { kind: 'mcq', q: q, options: opts, answer: 0, why: why };
    for (k in extra) o[k] = extra[k];
    return o;
  }
  function nm(q, ans, why, extra) {
    ans = clean(ans);
    var o = { kind: 'num', q: q, answer: ans, tol: 1e-9, unit: '', display: M(String(ans)), why: why }, k;
    for (k in extra) o[k] = extra[k];
    return o;
  }
  /* answer to 3 significant figures */
  function n3(q, x, why, extra) {
    var v = R.roundSf(x, 3), o = nm(q + ' Give your answer to 3 significant figures.', v, why, extra);
    o.display = M(R.fmtSf(x, 3));
    o.tol = 0.6 * Math.pow(10, Math.floor(Math.log(Math.abs(v)) / Math.LN10 + 1e-9) - 2);
    return o;
  }
  function S(skill, o) { o.skill = skill; return o; }
  function G(skill, fn) { return { skill: skill, gen: fn }; }
  function T(skill, q, right, wrongs, why) { return S(skill, mc(q, right, wrongs, why)); }
  function interior(n) { return clean(180 - 360 / n); }
  var NAME = { 3: 'equilateral triangle', 4: 'square', 5: 'regular pentagon', 6: 'regular hexagon', 8: 'regular octagon', 9: 'regular 9-sided polygon', 10: 'regular 10-sided polygon', 12: 'regular 12-sided polygon' };
  function art(n, a) { return n === 3 ? a + 'n ' : a + ' '; }

  /* ================= 4-2-T5 ================= */
  function acute() { return rint(38, 82); }
  B['4-2-T5'] = { title: 'Parallelogram, rhombus and kite angles', items: [
    G('opposite', function () { var a = rint(40, 140); return nm('$ABCD$ is a parallelogram. Angle $A$ is ' + D(a) + '. Find angle $C$ in degrees.', a, 'Opposite angles of a parallelogram are equal, so angle $C = ' + a + '^\\circ$.'); }),
    G('neighbour', function () { var a = rint(40, 140); return nm('$ABCD$ is a parallelogram. Angle $A$ is ' + D(a) + '. Find angle $B$ in degrees.', 180 - a, 'Neighbour angles add to $180^\\circ$: $180 - ' + a + ' = ' + (180 - a) + '$.'); }),
    G('rhombus', function () { var a = 2 * rint(25, 70); return nm('$ABCD$ is a rhombus. Angle $ABC$ is ' + D(a) + '. Triangle $ABC$ has $AB = BC$. Find angle $BAC$ in degrees.', (180 - a) / 2, 'The triangle is isosceles: $(180 - ' + a + ') \\div 2 = ' + (180 - a) / 2 + '$.'); }),
    G('rhombus', function () { var a = rint(20, 65); return nm('$ABCD$ is a rhombus. The diagonal $AC$ makes angle $BAC = ' + a + '^\\circ$. Find angle $ABC$ in degrees.', 180 - 2 * a, '$AB = BC$, so angle $BCA = ' + a + '^\\circ$. Then $180 - 2 \\times ' + a + ' = ' + (180 - 2 * a) + '$.'); }),
    G('kite', function () { var a = 2 * rint(20, 60), c = 2 * rint(20, 40), x = (360 - a - c) / 2; return nm('$ABCD$ is a kite with $AB = AD$ and $CB = CD$. Angle $A = ' + a + '^\\circ$ and angle $C = ' + c + '^\\circ$. Find angle $B$ in degrees.', x, 'In this kite angle $B$ = angle $D$. So $(360 - ' + a + ' - ' + c + ') \\div 2 = ' + x + '$.'); }),
    G('kite', function () { var b = rint(95, 125), a = rint(40, 90), c = 360 - 2 * b - a; return nm('$ABCD$ is a kite with $AB = AD$ and $CB = CD$. Angle $B = ' + b + '^\\circ$ and angle $A = ' + a + '^\\circ$. Find angle $C$ in degrees.', c, 'Angle $D$ = angle $B = ' + b + '^\\circ$. Then $360 - ' + a + ' - 2 \\times ' + b + ' = ' + c + '$.'); }),
    G('chain', function () { var a = acute(); return nm('$ABCD$ is a parallelogram with angle $DAB = ' + a + '^\\circ$. The side $DC$ is extended past $C$ to the point $E$. Find angle $BCE$ in degrees.', 180 - a, 'Angle $BCD = ' + a + '^\\circ$ (opposite angles). On the straight line $DCE$, angle $BCE = 180 - ' + a + ' = ' + (180 - a) + '$.'); }),
    G('chain', function () { var b = 2 * rint(48, 70); return nm('$ABCD$ is a parallelogram with angle $ABC = ' + b + '^\\circ$. $E$ is a point on $AB$ with $AD = AE$. Find angle $ADE$ in degrees.', b / 2, 'Angle $DAB = 180 - ' + b + ' = ' + (180 - b) + '$. Triangle $ADE$ is isosceles: $(180 - ' + (180 - b) + ') \\div 2 = ' + b / 2 + '$.'); }),
    T('property', 'Which is true for every parallelogram?', 'Opposite angles are equal', ['All angles are equal', 'Neighbour angles are equal', 'Opposite angles add to $180^\\circ$'], 'Opposite angles are equal. Neighbour angles add to $180^\\circ$.'),
    T('property', 'Which shape must have all four sides equal?', 'Rhombus', ['Parallelogram', 'Kite', 'Trapezium'], 'A rhombus is a parallelogram with four equal sides.'),
    T('reason', '$ABCD$ is a parallelogram. You write: angle $A$ + angle $B = 180^\\circ$. What is the correct reason?', 'Co-interior angles between parallel lines add to $180^\\circ$', ['Opposite angles are equal', 'Vertically opposite angles are equal', 'Base angles of an isosceles triangle are equal'], '$AD$ and $BC$ are parallel, so $A$ and $B$ are co-interior angles.'),
    G('algebra', function () { var x = rint(20, 40), k = rint(2, 3), c = 180 - x * (k + 1); return nm('Two neighbour angles of a parallelogram are $x^\\circ$ and $(' + k + 'x' + sg(c) + ')^\\circ$. Find $x$.', x, 'Neighbours add to $180$: $' + (k + 1) + 'x' + sg(c) + ' = 180$, so $x = ' + x + '$.'); })
  ] };
  /* ================= 4-2-T6 ================= */
  function two() { var a = pick([4, 5, 6, 8]), b; do { b = pick([3, 4, 5, 6, 8]); } while (b === a); return [a, b]; }
  B['4-2-T6'] = { title: 'Angles in a shape made of several polygons', items: [
    G('interior', function () { var n = pick([5, 6, 8, 9, 10, 12]); return nm('Find the size of one interior angle of a ' + NAME[n] + ', in degrees.', interior(n), '$(' + n + ' - 2) \\times 180 \\div ' + n + ' = ' + interior(n) + '$.'); }),
    G('point', function () { var t = two(), x = 360 - interior(t[0]) - interior(t[1]); return nm(art(t[0], 'A') + NAME[t[0]] + ' and ' + art(t[1], 'a') + NAME[t[1]] + ' meet at a point $P$. They do not overlap. $x$ is the rest of the angle round $P$. Find $x$ in degrees.', x, 'Angles round a point add to $360$: $360 - ' + interior(t[0]) + ' - ' + interior(t[1]) + ' = ' + x + '$.'); }),
    G('line', function () { var n = pick([5, 6, 8, 9, 10, 12]); return nm('One side of a ' + NAME[n] + ' is extended to make a straight line. Find the angle $x$ between this line and the next side, outside the shape.', 180 - interior(n), 'Angles on a straight line add to $180$: $180 - ' + interior(n) + ' = ' + (180 - interior(n)) + '$.'); }),
    G('line', function () { var n = pick([3, 4, 5]), x = 180 - interior(n) - 60; return nm(art(n, 'A') + NAME[n] + ' and an equilateral triangle stand on a straight line, on the same side. They touch only at a point $P$ on the line. Each has one side along the line, going away from $P$. Find the angle between the two shapes at $P$, in degrees.', x, 'Angles on a straight line add to $180$: $180 - ' + interior(n) + ' - 60 = ' + x + '$.'); }),
    G('quadrilateral', function () { var n = pick([5, 6, 8, 9, 10]), a = rint(50, 80), b = rint(60, 90), c = interior(n), x = clean(360 - a - b - c); return nm('A quadrilateral has angles ' + D(a) + ', ' + D(b) + ', $x^\\circ$ and an angle equal to the interior angle of a ' + NAME[n] + '. Find $x$.', x, 'The polygon angle is $' + c + '^\\circ$. Then $x = 360 - ' + a + ' - ' + b + ' - ' + c + ' = ' + x + '$.'); }),
    G('triangle', function () { var t = pick([[4, 5], [4, 6], [4, 8], [5, 6], [5, 8], [6, 8], [5, 5], [6, 6], [8, 8]]), x = clean(360 - interior(t[0]) - interior(t[1])), h = (180 - x) / 2; return nm(art(t[0], 'A') + NAME[t[0]] + ' and ' + art(t[1], 'a') + NAME[t[1]] + ' share a side $PQ$ and do not overlap. $PA$ is the other side of the first shape at $P$. $PB$ is the other side of the second shape at $P$. All sides are the same length. $A$ is joined to $B$. Find angle $PAB$ in degrees.', h, 'Angle $APB = 360 - ' + interior(t[0]) + ' - ' + interior(t[1]) + ' = ' + x + '$. $PA = PB$, so angle $PAB = (180 - ' + x + ') \\div 2 = ' + h + '$.'); }),
    G('shared-side', function () { var t = two(), x = clean(interior(t[0]) + interior(t[1])); return nm(art(t[0], 'A') + NAME[t[0]] + ' and ' + art(t[1], 'a') + NAME[t[1]] + ' are joined along one side, on opposite sides of it. Find the total angle at one end of the shared side that is inside the two shapes, in degrees.', x, '$' + interior(t[0]) + ' + ' + interior(t[1]) + ' = ' + x + '$.'); }),
    G('inside', function () { var t = pick([[5, 3], [6, 3], [6, 4], [8, 4], [8, 3], [5, 4]]), x = clean(interior(t[0]) - interior(t[1])); return nm(art(t[1], 'A') + NAME[t[1]] + ' is drawn inside a ' + NAME[t[0]] + '. They share one side $PQ$. Find the angle at $P$ between the other side of the large shape and the other side of the small shape, in degrees.', x, 'Take the small angle from the large angle: $' + interior(t[0]) + ' - ' + interior(t[1]) + ' = ' + x + '$.'); }),
    T('which-fact', 'Three shapes meet at one point and fill the space round it. What must their angles at that point add to?', '$360^\\circ$', ['$180^\\circ$', '$540^\\circ$', '$90^\\circ$'], 'A full turn is $360^\\circ$.'),
    T('which-fact', 'What is the angle sum of a pentagon?', '$540^\\circ$', ['$360^\\circ$', '$720^\\circ$', '$900^\\circ$'], '$(5 - 2) \\times 180 = 540$.'),
    T('which-fact', 'A diagram shows a pentagon that is not said to be regular. What can you use?', 'Its angles add to $540^\\circ$', ['Every angle is $108^\\circ$', 'Every side is equal', 'Its angles add to $360^\\circ$'], 'Only use $108^\\circ$ when the pentagon is regular.')
  ] };
  /* ================= 4-2-T7 ================= */
  var NS = [5, 6, 8, 9, 10, 12, 15, 18, 20];
  B['4-2-T7'] = { title: 'Congruent shapes inside a diagram', items: [
    G('apex', function () { var b = rint(20, 75); return nm('An isosceles triangle has two base angles of ' + D(b) + '. Find the angle at the apex, in degrees.', 180 - 2 * b, '$180 - 2 \\times ' + b + ' = ' + (180 - 2 * b) + '$.'); }),
    G('polygon-angle', function () { var n = pick(NS), a = 720 / n; return nm('Two identical regular polygons share a side. $B$ is one end of that side. The gap between the two polygons at $B$ is ' + D(a) + '. Find one interior angle of a polygon, in degrees.', interior(n), '$(360 - ' + a + ') \\div 2 = ' + interior(n) + '$.'); }),
    G('find-n', function () { var n = pick(NS), a = 720 / n; return nm('Two identical regular $n$-sided polygons share a side. An isosceles triangle with apex angle ' + D(a) + ' fits exactly in the gap at one end of the shared side. Find $n$.', n, 'Interior $= (360 - ' + a + ') \\div 2 = ' + interior(n) + '$. Exterior $= ' + clean(360 / n) + '$, so $n = 360 \\div ' + clean(360 / n) + ' = ' + n + '$.'); }),
    G('find-n', function () { var n = pick(NS), a = 720 / n, b = (180 - a) / 2; return nm('Two identical regular $n$-sided polygons share a side. An isosceles triangle with base angles ' + D(b) + ' fits in the gap, with its apex at one end of the shared side. Find $n$.', n, 'Apex $= 180 - 2 \\times ' + b + ' = ' + a + '$. Interior $= (360 - ' + a + ') \\div 2 = ' + interior(n) + '$, so $n = ' + n + '$.'); }),
    G('two-copies', function () { var n = pick([6, 8, 9, 10, 12, 15, 18, 20]), a = clean(360 / n); return nm('At one point, two interior angles of identical regular $n$-sided polygons meet the apex angles of two congruent isosceles triangles. Each apex angle is ' + D(a) + '. These four angles fill the full turn. Find $n$.', n, 'Interior $= (360 - 2 \\times ' + a + ') \\div 2 = ' + interior(n) + '$. Exterior $= ' + a + '$, so $n = ' + n + '$.'); }),
    G('exterior', function () { var n = pick(NS); return nm('A regular polygon has an interior angle of ' + D(interior(n)) + '. How many sides does it have?', n, 'Exterior $= 180 - ' + interior(n) + ' = ' + clean(360 / n) + '$. Then $360 \\div ' + clean(360 / n) + ' = ' + n + '$.'); }),
    G('match', function () { var a = rint(35, 80), b = rint(35, 80); return nm('Triangle $ABC$ is congruent to triangle $PQR$ ($A$ matches $P$, $B$ matches $Q$). Angle $A = ' + a + '^\\circ$ and angle $B = ' + b + '^\\circ$. Find angle $R$ in degrees.', 180 - a - b, 'Angle $R$ matches angle $C = 180 - ' + a + ' - ' + b + ' = ' + (180 - a - b) + '$.'); }),
    G('match', function () { var p = rint(4, 9), q = p + rint(1, 4), r = q + rint(1, 2); return nm('Triangle $ABC$ is congruent to triangle $DEF$, with letters matching in order. $AB = ' + p + '$ cm, $BC = ' + q + '$ cm and $CA = ' + r + '$ cm. Find the length of $EF$ in cm.', q, '$EF$ matches $BC$, so $EF = ' + q + '$ cm.'); }),
    T('meaning', 'What does congruent mean?', 'Same shape and same size', ['Same shape, any size', 'Same area, any shape', 'Same number of sides only'], 'Congruent shapes are exact copies.'),
    T('method', 'You know the interior angle of a regular polygon. How do you find the number of sides?', 'Divide $360$ by $180$ minus the interior angle', ['Divide $360$ by the interior angle', 'Divide $180$ by the interior angle', 'Multiply the interior angle by $2$'], 'Find the exterior angle first, then divide $360$ by it.'),
    T('method', 'Two identical polygon angles $p$ and a $50^\\circ$ angle fill a full turn. Which is right?', '$p = (360 - 50) \\div 2$', ['$p = 360 - 50$', '$p = (180 - 50) \\div 2$', '$p = 360 - 2 \\times 50$'], 'Take away $50$, then share between the two equal angles.')
  ] };

  /* ================= 4-2-T8 ================= */
  function tri() { var p, q, A, d; p = rint(5, 12); q = rint(5, 12); A = rint(50, 115); d = Math.sqrt(p * p + q * q - 2 * p * q * cosd(A)); return { p: p, q: q, A: A, d: d }; }
  B['4-2-T8'] = { title: 'Quadrilateral needing the sine or cosine rule', items: [
    G('diagonal-cos', function () { var t = tri(); return n3('In quadrilateral $ABCD$, $AB = ' + t.p + '$ cm, $AD = ' + t.q + '$ cm and angle $BAD = ' + t.A + '^\\circ$. Find the diagonal $BD$ in cm.', t.d, 'Cosine rule: $BD^2 = ' + t.p + '^2 + ' + t.q + '^2 - 2 \\times ' + t.p + ' \\times ' + t.q + ' \\cos ' + t.A + '^\\circ$, so $BD = ' + R.roundSf(t.d, 3) + '$.'); }),
    G('diagonal-sin', function () { var A = rint(60, 100), x = rint(30, 60), s = rint(5, 12), d = s * sind(A) / sind(x); return n3('In quadrilateral $ABCD$, $AD = ' + s + '$ cm, angle $BAD = ' + A + '^\\circ$ and angle $ABD = ' + x + '^\\circ$. Find the diagonal $BD$ in cm.', d, 'Sine rule: $BD = ' + s + ' \\sin ' + A + '^\\circ \\div \\sin ' + x + '^\\circ = ' + R.fmtSf(d, 3) + '$.'); }),
    G('area-one', function () { var p = rint(5, 14), q = rint(5, 14), A = rint(35, 140), v = 0.5 * p * q * sind(A); return n3('Triangle $BCD$ is one half of a quadrilateral. $BC = ' + p + '$ cm, $CD = ' + q + '$ cm and angle $BCD = ' + A + '^\\circ$. Find its area in cm$^2$.', v, '$\\frac{1}{2} \\times ' + p + ' \\times ' + q + ' \\times \\sin ' + A + '^\\circ = ' + R.fmtSf(v, 3) + '$.'); }),
    G('area-total', function () { var a = rint(5, 10), b = rint(5, 10), A = rint(50, 120), c = rint(5, 10), C = rint(25, 70), d = Math.sqrt(a * a + b * b - 2 * a * b * cosd(A)), v = 0.5 * a * b * sind(A) + 0.5 * c * d * sind(C); return n3('In quadrilateral $ABCD$: $AB = ' + a + '$ cm, $AD = ' + b + '$ cm, angle $BAD = ' + A + '^\\circ$, $BC = ' + c + '$ cm and angle $CBD = ' + C + '^\\circ$. Find the area of $ABCD$ in cm$^2$.', v, 'Cosine rule gives $BD = ' + R.roundSf(d, 4) + '$. Area $= \\frac{1}{2}(' + a + ')(' + b + ')\\sin ' + A + '^\\circ + \\frac{1}{2}(' + c + ')(BD)\\sin ' + C + '^\\circ = ' + R.fmtSf(v, 3) + '$.'); }),
    G('angle', function () { var a = rint(7, 10), b = rint(7, 10), c = rint(6, 11), x = (a * a + b * b - c * c) / (2 * a * b), v = Math.acos(x) * 180 / Math.PI; return n3('The diagonal $BD$ of a quadrilateral is $' + c + '$ cm. In triangle $BCD$, $BC = ' + a + '$ cm and $CD = ' + b + '$ cm. Find angle $BCD$ in degrees.', v, 'Cosine rule: $\\cos C = \\frac{' + a + '^2 + ' + b + '^2 - ' + c + '^2}{2 \\times ' + a + ' \\times ' + b + '}$, so $C = ' + R.roundSf(v, 3) + '^\\circ$.'); }),
    G('missing-angle', function () { var a = rint(35, 80), b = rint(35, 80); return nm('In triangle $ABD$, angle $A = ' + a + '^\\circ$ and angle $ABD = ' + b + '^\\circ$. Find angle $ADB$ in degrees, so you can use it for the area.', 180 - a - b, 'Angles in a triangle: $180 - ' + a + ' - ' + b + ' = ' + (180 - a - b) + '$.'); }),
    T('choose-rule', 'You know two sides of a triangle and the angle between them. Which do you use to find the third side?', 'Cosine rule', ['Sine rule', 'Pythagoras only', 'Area formula'], 'Two sides and the included angle: cosine rule.'),
    T('choose-rule', 'You know two angles and one side of a triangle. Which do you use to find another side?', 'Sine rule', ['Cosine rule', 'Pythagoras only', 'Area formula'], 'A side and its opposite angle are known, so use the sine rule.'),
    T('area-angle', 'For the area $\\frac{1}{2}ab \\sin C$, which angle is $C$?', 'The angle between sides $a$ and $b$', ['The angle opposite side $a$', 'The angle opposite side $b$', 'The biggest angle in the triangle'], 'It must be the included angle.'),
    T('plan', 'The sides and angle of triangle $ABD$ are known. Triangle $BCD$ has only two known angles. What is the best first step?', 'Find the diagonal $BD$ from triangle $ABD$', ['Find the area of triangle $BCD$', 'Add the two known angles to $360^\\circ$', 'Use Pythagoras on triangle $BCD$'], 'The shared diagonal carries the information across.'),
    T('plan', 'When should you round the diagonal?', 'Only at the end; keep all calculator digits', ['Straight away to 1 significant figure', 'Straight away to the nearest whole number', 'Before using the cosine rule'], 'Early rounding changes the final answer.')
  ] };

  /* ================= 4-2-T9 ================= */
  function polyQ(n, coeffs) {
    var S0 = (n - 2) * 180, k = coeffs.reduce(function (s, c) { return s + c; }, 0), m = n - coeffs.length, mean = S0 / n, x = Math.round(mean / (k / coeffs.length) * (0.85 + Math.random() * 0.2)), rest = S0 - k * x, nums = [], i, v, left = rest;
    for (i = 0; i < m; i++) { v = i === m - 1 ? left : Math.round(left / (m - i)) + rint(-8, 8); nums.push(v); left -= v; }
    var ok = nums.every(function (a) { return a > 40 && a < 175; }) && coeffs.every(function (c) { return c * x > 40 && c * x < 175; });
    return ok ? { x: x, S: S0, k: k, nums: nums, tot: rest } : polyQ(n, coeffs);
  }
  var PN = { 3: 'triangle', 4: 'quadrilateral', 5: 'pentagon', 6: 'hexagon' };
  function so(n, coeffs) {
    var p = polyQ(n, coeffs), list = coeffs.map(function (a) { return D(tm(a, 'x')); }).concat(p.nums.map(function (a) { return D(a); }));
    return { p: p, text: 'The angles of a ' + PN[n] + ' are ' + list.join(', ') + '.', why: 'The sum is $' + p.S + '$: $' + p.k + 'x + ' + p.tot + ' = ' + p.S + '$, so $x = ' + p.x + '$.' };
  }
  B['4-2-T9'] = { title: 'Polygon angles with algebra', items: [
    G('solve-quad', function () { var s = so(4, pick([[1, 1], [1, 2], [2, 1]])); return nm(s.text + ' Find $x$.', s.p.x, s.why); }),
    G('solve-pent', function () { var s = so(5, pick([[1, 1], [1, 2], [1, 1, 1]])); return nm(s.text + ' Find $x$.', s.p.x, s.why); }),
    G('solve-hex', function () { var s = so(6, pick([[1, 1], [1, 1, 1], [1, 1, 2]])); return nm(s.text + ' Find $x$.', s.p.x, s.why); }),
    G('put-back', function () { var s = so(5, [1, 2]); var big = Math.max.apply(null, s.p.nums.concat([2 * s.p.x])); return nm(s.text + ' Find the size of the largest angle, in degrees.', big, s.why + ' The angles are then compared; the largest is $' + big + '$.'); }),
    G('put-back', function () { var s = so(4, [1, 2]); return nm(s.text + ' Find the size of the angle $2x$, in degrees.', 2 * s.p.x, s.why + ' Then $2x = ' + 2 * s.p.x + '$.'); }),
    G('equation', function () { var s = so(5, pick([[1, 2], [1, 3]])), k = s.p.k, t = s.p.tot; return mc(s.text + ' Which equation is right?', M(k + 'x + ' + t + ' = 540'), [M(k + 'x + ' + t + ' = 360'), M((k - 1) + 'x + ' + t + ' = 540'), M(k + 'x + ' + t + ' = 720'), M(k + 'x = 540')], 'A pentagon adds to $540$. Collect the $x$ terms: $' + k + 'x$.'); }),
    G('brackets', function () { var x = rint(50, 90), c = rint(5, 25), a = rint(70, 110), d = 360 - a - x - (x + c); if (d < 30 || d > 170) { d = 80; a = 360 - d - 2 * x - c; } return nm('The angles of a quadrilateral are $x^\\circ$, $(x + ' + c + ')^\\circ$, ' + D(a) + ' and ' + D(d) + '. Find $x$.', x, '$2x + ' + (c + a + d) + ' = 360$, so $x = ' + x + '$.'); }),
    G('sum', function () { var n = rint(5, 12); return nm('What is the sum of the interior angles of a polygon with $' + n + '$ sides, in degrees?', (n - 2) * 180, '$(' + n + ' - 2) \\times 180 = ' + (n - 2) * 180 + '$.'); }),
    T('collect', 'Simplify $3x + x + 2x$.', '$6x$', ['$5x$', '$6x^3$', '$3x$'], '$x$ means one $x$, so $3 + 1 + 2 = 6$ lots of $x$.'),
    T('collect', 'A hexagon has angles $x, x, 2x, 2x, 3x, 3x$ (in degrees). Which equation is right?', '$12x = 720$', ['$12x = 360$', '$6x = 720$', '$12x = 540$'], 'A hexagon adds to $720$ and there are $12$ lots of $x$.'),
    G('ratio', function () { var r = pick([[1, 2, 3, 4], [2, 3, 3, 4], [3, 4, 5, 6], [1, 1, 2, 2], [2, 2, 3, 5], [1, 3, 4, 4], [2, 4, 5, 7]]), k = r[0] + r[1] + r[2] + r[3], x = 360 / k, big = r[3] * x; return nm('The angles of a quadrilateral are ' + r.map(function (a) { return D(tm(a, 'x')); }).join(', ') + '. Find the largest angle in degrees.', big, '$' + k + 'x = 360$, so $x = ' + x + '$ and the largest angle is $' + r[3] + ' \\times ' + x + ' = ' + big + '$.'); })
  ] };
  /* ================= 4-3-T1 ================= */
  B['4-3-T1'] = { title: 'Use a line of symmetry to find an angle or length', items: [
    G('isosceles', function () { var a = 2 * rint(15, 65); return nm('Triangle $ABC$ has a line of symmetry through $A$. Angle $A = ' + a + '^\\circ$. Find angle $B$ in degrees.', (180 - a) / 2, 'Angles $B$ and $C$ match: $(180 - ' + a + ') \\div 2 = ' + (180 - a) / 2 + '$.'); }),
    G('quadrilateral', function () { var a = 2 * rint(30, 55), c = 2 * rint(20, 40); return nm('A kite $ABCD$ has its line of symmetry along $AC$. Angle $A = ' + a + '^\\circ$ and angle $C = ' + c + '^\\circ$. Find angle $B$ in degrees.', (360 - a - c) / 2, '$B = D$, so $(360 - ' + a + ' - ' + c + ') \\div 2 = ' + (360 - a - c) / 2 + '$.'); }),
    G('quadrilateral', function () { var a = rint(55, 85); return nm('A trapezium $ABCD$ with $AB$ parallel to $DC$ has one line of symmetry. Angle $A = ' + a + '^\\circ$. Find angle $D$ in degrees.', 180 - a, 'Angles $A$ and $D$ are between parallel lines, so $D = 180 - ' + a + ' = ' + (180 - a) + '$.'); }),
    G('pentagon', function () { var a = 2 * rint(45, 65), b = rint(95, 120), c = (540 - a - 2 * b) / 2; return nm('Pentagon $ABCDE$ has one line of symmetry, through $A$. Angle $A = ' + a + '^\\circ$ and angle $B = ' + b + '^\\circ$. Find angle $C$ in degrees.', c, '$E = B$ and $D = C$. So $(540 - ' + a + ' - 2 \\times ' + b + ') \\div 2 = ' + c + '$.'); }),
    G('pentagon', function () { var b = rint(105, 125), c = rint(85, 110); return nm('Pentagon $ABCDE$ has one line of symmetry, through $A$. Angle $B = ' + b + '^\\circ$ and angle $C = ' + c + '^\\circ$. Find angle $A$ in degrees.', 540 - 2 * b - 2 * c, '$540 - 2 \\times ' + b + ' - 2 \\times ' + c + ' = ' + (540 - 2 * b - 2 * c) + '$.'); }),
    G('length', function () { var h = rint(3, 12); return nm('Triangle $ABC$ has a line of symmetry $AM$, where $M$ is on $BC$. $BC = ' + 2 * h + '$ cm. Find $BM$ in cm.', h, 'The mirror line cuts the base in half: $' + 2 * h + ' \\div 2 = ' + h + '$.'); }),
    G('length', function () { var s = rint(6, 14), b = rint(3, 9); return nm('An isosceles triangle has one line of symmetry. Its base is $' + b + '$ cm and its perimeter is $' + (b + 2 * s) + '$ cm. Find the length of one of the two equal sides in cm.', s, '$(' + (b + 2 * s) + ' - ' + b + ') \\div 2 = ' + s + '$.'); }),
    G('regular', function () { var n = pick([6, 8, 10, 12]), a = interior(n) / 2; return nm('A line of symmetry of a ' + NAME[n] + ' goes through a corner $P$. Find the angle between this line and one side at $P$, in degrees.', a, 'The line cuts the interior angle in half: $' + interior(n) + ' \\div 2 = ' + a + '$.'); }),
    T('meaning', 'A shape has a line of symmetry. What is true about the two halves?', 'They match exactly when folded on the line', ['They have the same area but may be different shapes', 'One half is always bigger', 'They only have the same perimeter'], 'Matching sides and angles are equal.'),
    T('regular', 'How many lines of symmetry does a regular pentagon have?', '$5$', ['$1$', '$10$', '$0$'], 'A regular polygon with $n$ sides has $n$ lines of symmetry.'),
    T('assume', 'A pentagon has exactly one line of symmetry. What can you say?', 'Two pairs of angles are equal', ['All five angles are $108^\\circ$', 'All five sides are equal', 'All five angles are different'], 'The mirror matches two corners on each side. The pentagon need not be regular.')
  ] };

  /* ================= 4-3-T2 ================= */
  var TRI = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [9, 12, 15]];
  function house() { var t = pick(TRI), a = t[0], h = t[1], s = t[2], r = rint(3, 10), w = 2 * a; return { a: a, h: h, s: s, r: r, w: w, area: w * r + a * h, txt: 'A wall has exactly one line of symmetry. It is a rectangle $' + w + '$ m wide and $' + r + '$ m high, with an isosceles triangle on top. Each sloping side of the triangle is $' + s + '$ m.' }; }
  B['4-3-T2'] = { title: 'Symmetry in a shape made of several parts', items: [
    G('half-base', function () { var h = house(); return nm(h.txt + ' The line of symmetry cuts the base. How long is half the base, in m?', h.a, '$' + h.w + ' \\div 2 = ' + h.a + '$.'); }),
    G('height', function () { var h = house(); return nm(h.txt + ' Find the height of the triangle in m.', h.h, 'Pythagoras: $\\sqrt{' + h.s + '^2 - ' + h.a + '^2} = ' + h.h + '$.'); }),
    G('triangle-area', function () { var h = house(); return nm(h.txt + ' Find the area of the triangle in m$^2$.', h.a * h.h, 'Height $= ' + h.h + '$, so area $= \\frac{1}{2} \\times ' + h.w + ' \\times ' + h.h + ' = ' + h.a * h.h + '$.'); }),
    G('total-area', function () { var h = house(); return nm(h.txt + ' Find the total area of the wall in m$^2$.', h.area, '$' + h.w + ' \\times ' + h.r + ' + \\frac{1}{2} \\times ' + h.w + ' \\times ' + h.h + ' = ' + h.area + '$.'); }),
    G('tins', function () { var h = house(), c = pick([7, 9, 11, 13]), n = Math.ceil(h.area / c); return nm(h.txt + ' One tin of paint covers $' + c + '$ m$^2$. How many tins must you buy to paint the wall once?', n, 'Area $= ' + h.area + '$ m$^2$ and $' + h.area + ' \\div ' + c + ' = ' + R.roundSf(h.area / c, 3) + '$. Round up to $' + n + '$.'); }),
    G('cost', function () { var h = house(), c = pick([7, 9, 11]), p = rint(6, 15), n = Math.ceil(h.area / c); return nm(h.txt + ' One tin covers $' + c + '$ m$^2$ and costs ' + p + ' dollars. Find the cost, in dollars, of the tins needed to paint the wall once.', n * p, 'Area $= ' + h.area + '$, tins $= ' + n + '$ (round up), cost $= ' + n + ' \\times ' + p + ' = ' + n * p + '$.'); }),
    G('perimeter', function () { var h = house(), p = h.w + 2 * h.r + 2 * h.s; return nm(h.txt + ' Find the perimeter of the whole shape in m.', p, 'Base $' + h.w + '$, two sides of $' + h.r + '$ and two slopes of $' + h.s + '$ give $' + p + '$.'); }),
    T('method', 'Which length is needed as the height in $\\frac{1}{2} \\times$ base $\\times$ height for the roof triangle?', 'The vertical height on the line of symmetry', ['The sloping side', 'The whole base', 'The height of the rectangle'], 'The height must be at a right angle to the base.'),
    T('method', 'An isosceles triangle has base $10$ and sloping sides $13$. Which gives its height?', '$\\sqrt{13^2 - 5^2}$', ['$\\sqrt{13^2 - 10^2}$', '$\\sqrt{13^2 + 5^2}$', '$13 - 5$'], 'Use half the base, and subtract the squares.'),
    T('rounding', 'You need $6.2$ tins of paint. How many tins do you buy?', '$7$', ['$6$', '$6.2$', '$8$'], 'Round up, or the paint runs out.'),
    T('rounding', 'When should you round a height found with Pythagoras?', 'Only at the end', ['At once, to a whole number', 'At once, to 1 significant figure', 'Before you square root'], 'Keep the calculator digits until the final answer.')
  ] };

  /* ================= 4-3-T3 ================= */
  function eq(a, b, c) { var g = gcd(gcd(a, b), c); a /= g; b /= g; c /= g; if (a < 0 || (a === 0 && b < 0)) { a = -a; b = -b; c = -c; } return M(tm(a, 'x') + (b > 0 ? ' + ' : ' - ') + tm(Math.abs(b), 'y') + ' = ' + c); }
  function yl(m, c) { return M('y = ' + tm(m, 'x') + sg(c)); }
  function nz9() { return pick([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]); }
  B['4-3-T3'] = { title: 'Symmetry with coordinates', items: [
    G('midpoint', function () { var x = rint(-5, 5), y = rint(-5, 5), dx = rint(1, 5), dy = rint(-4, 4); return mc('An isosceles triangle has base from $(' + (x - dx) + ', ' + (y - dy) + ')$ to $(' + (x + dx) + ', ' + (y + dy) + ')$. The line of symmetry crosses the base at which point?', M('(' + x + ', ' + y + ')'), [M('(' + (x + 1) + ', ' + y + ')'), M('(' + dx + ', ' + dy + ')'), M('(' + 2 * x + ', ' + 2 * y + ')'), M('(' + x + ', ' + (y + 1) + ')'), M('(' + (x - 1) + ', ' + y + ')'), M('(' + x + ', ' + (y - 1) + ')')], 'It goes through the midpoint: average the $x$ values and the $y$ values.'); }),
    G('reflect', function () { var x = rint(-4, 4), y = rint(-4, 4), d = rint(1, 6); return nm('A kite is symmetrical about the line $x = ' + x + '$. One corner is $(' + (x - d) + ', ' + y + ')$. Find the $x$ coordinate of the matching corner.', x + d, 'It is the same distance, $' + d + '$, on the other side: $' + x + ' + ' + d + ' = ' + (x + d) + '$.'); }),
    G('reflect', function () { var x = rint(-4, 4), y = rint(-4, 4), dx = rint(1, 5), dy = rint(1, 5); return mc('The midpoint of the base of an isosceles triangle is $(' + x + ', ' + y + ')$. One end of the base is $(' + (x - dx) + ', ' + (y - dy) + ')$. Find the other end.', M('(' + (x + dx) + ', ' + (y + dy) + ')'), [M('(' + (x + dx) + ', ' + (y - dy) + ')'), M('(' + (x - dx) + ', ' + (y + dy) + ')'), M('(' + (x - 2 * dx) + ', ' + (y - 2 * dy) + ')'), M('(' + dx + ', ' + dy + ')')], 'Make the same step again from the midpoint.'); }),
    G('gradient', function () { var m = pick([-5, -4, -3, -2, 2, 3, 4, 5]), c = nz9(); return mc('The base of an isosceles triangle lies on the line ' + yl(m, c) + '. What is the gradient of its line of symmetry?', M((m > 0 ? '-' : '') + '\\frac{1}{' + Math.abs(m) + '}'), [M((m > 0 ? '' : '-') + '\\frac{1}{' + Math.abs(m) + '}'), M(String(m)), M(String(-m))], 'The line of symmetry is perpendicular: flip the gradient and change the sign.'); }),
    G('gradient', function () { var m = pick([-5, -4, -3, -2, 2, 3, 4, 5]); return nm('The base of an isosceles triangle has gradient $' + (m < 0 ? '' : '-') + '\\frac{1}{' + Math.abs(m) + '}$. Find the gradient of the line of symmetry.', m < 0 ? -m : m, 'Flip and change the sign to get $' + Math.abs(m) + '$.'); }),
    G('equation', function () { var m = pick([-4, -3, -2, 2, 3, 4]), p = rint(-5, 5), q = rint(-5, 5), c = nz9(); return mc('An isosceles triangle has apex $(' + p + ', ' + q + ')$. Its base lies on ' + yl(m, c) + '. Find the equation of its line of symmetry.', eq(1, m, p + m * q), [eq(m, -1, m * p - q), eq(1, -m, p - m * q), eq(m, 1, m * p + q), eq(1, m, p + m * q + 1)], 'Gradient is $-1$ divided by $' + m + '$. Through the apex: $y - (' + q + ') = -\\frac{1}{' + m + '}(x - (' + p + '))$, then clear the fraction.'); }),
    G('constant', function () { var m = pick([-3, -2, 2, 3]), k = rint(-5, 5), p = m * rint(-2, 3), q = rint(-4, 6), c = q + p / m; return nm('The line of symmetry has gradient $' + (m > 0 ? '-' : '') + '\\frac{1}{' + Math.abs(m) + '}$ and passes through the apex $(' + p + ', ' + q + ')$. Written as $y = mx + c$, find $c$.', c, 'Put the apex in: $' + q + ' = ' + (-p / m) + ' + c$, so $c = ' + c + '$.'); }),
    G('vertical', function () { var a = rint(-6, 4), d = 2 * rint(1, 5), y = rint(-4, 4), h = rint(2, 6); return mc('An isosceles triangle has base corners $(' + a + ', ' + y + ')$ and $(' + (a + d) + ', ' + y + ')$, with apex above. What is the equation of its line of symmetry?', M('x = ' + (a + d / 2)), [M('y = ' + (a + d / 2)), M('x = ' + d / 2 + ''), M('x = ' + (a + d)), M('y = ' + (y + h)), M('x = ' + (a + d / 2 + 1)), M('x = ' + (a + d / 2 - 1)), M('y = ' + y)], 'The base is flat, so the mirror is the vertical line through the midpoint.'); }),
    T('fact', 'Which point of an isosceles triangle must the line of symmetry pass through, as well as the middle of the base?', 'The apex', ['One end of the base', 'The origin', 'The $y$-intercept of the base'], 'The apex is where the two equal sides meet.'),
    T('fact', 'How does the line of symmetry meet the base of an isosceles triangle?', 'At a right angle, at the midpoint', ['At $45^\\circ$, at the midpoint', 'At a right angle, at one end', 'It is parallel to the base'], 'It is the perpendicular bisector of the base.'),
    T('form', 'Which is $y = -\\frac{1}{2}x + 3$ written with whole numbers?', '$x + 2y = 6$', ['$x + 2y = 3$', '$x - 2y = 6$', '$2x + y = 6$'], 'Multiply every term by $2$, then move $x$ to the left.')
  ] };

  /* ================= 4-4-T1 ================= */
  function mins(h, m) { return '$' + h + '$ hours $' + m + '$ minutes'; }
  B['4-4-T1'] = { title: 'Speed, distance and time', items: [
    G('speed', function () { var v = 10 * rint(4, 90), t = rint(2, 9); return nm('A journey of $' + v * t + '$ km takes $' + t + '$ hours. Find the average speed in km/h.', v, 'Speed $=$ distance $\\div$ time $= ' + v * t + ' \\div ' + t + ' = ' + v + '$.'); }),
    G('speed-minutes', function () { var v = 12 * rint(4, 70), h = rint(1, 9), m = pick([15, 30, 45]), t = h + m / 60; return nm('A plane flies $' + v * t + '$ km in ' + mins(h, m) + '. Find its average speed in km/h.', v, 'Time $= ' + t + '$ hours. $' + v * t + ' \\div ' + t + ' = ' + v + '$.'); }),
    G('distance', function () { var v = 4 * rint(10, 200), h = rint(1, 8), m = pick([15, 30, 45]), t = h + m / 60; return nm('A train travels at $' + v + '$ km/h for ' + mins(h, m) + '. How far does it go, in km?', v * t, 'Distance $=$ speed $\\times$ time $= ' + v + ' \\times ' + t + ' = ' + v * t + '$.'); }),
    G('time', function () { var v = 10 * rint(4, 20), t = pick([1.5, 2.5, 3.5, 4.5, 2, 3, 5]); return nm('A car travels $' + v * t + '$ km at $' + v + '$ km/h. How many hours does it take?', t, 'Time $=$ distance $\\div$ speed $= ' + v * t + ' \\div ' + v + ' = ' + t + '$.'); }),
    G('time-convert', function () { var h = rint(1, 9), m = pick([6, 12, 18, 24, 36, 42, 48, 15, 45]); return nm('Write ' + mins(h, m) + ' in hours, as a decimal.', h + m / 60, '$' + m + ' \\div 60 = ' + clean(m / 60) + '$, then add $' + h + '$.'); }),
    G('time-of-day', function () { var v = 20 * rint(3, 6), t = rint(2, 5), s = rint(6, 10); return nm('A bus leaves at $' + s + '$:00 and arrives at $' + (s + t) + '$:30. It travels $' + v * (t + 0.5) + '$ km. Find its average speed in km/h.', v, 'Time $= ' + (t + 0.5) + '$ hours, so $' + v * (t + 0.5) + ' \\div ' + (t + 0.5) + ' = ' + v + '$.'); }),
    G('two-parts', function () { var v1 = 10 * rint(4, 9), v2 = 10 * rint(4, 9), t1 = rint(1, 3), t2 = rint(1, 3), d = v1 * t1 + v2 * t2; return n3('A car goes $' + v1 * t1 + '$ km in $' + t1 + '$ hours, then $' + v2 * t2 + '$ km in $' + t2 + '$ hours. Find the average speed for the whole journey in km/h.', d / (t1 + t2), 'Total distance $\\div$ total time $= ' + d + ' \\div ' + (t1 + t2) + '$.'); }),
    T('formula', 'Which formula is correct?', 'speed $=$ distance $\\div$ time', ['speed $=$ distance $\\times$ time', 'speed $=$ time $\\div$ distance', 'speed $=$ distance $+$ time'], 'Speed is how far you go in one unit of time.'),
    T('formula', 'You know the speed and the time. How do you find the distance?', 'speed $\\times$ time', ['speed $\\div$ time', 'time $\\div$ speed', 'speed $+$ time'], 'Distance $=$ speed $\\times$ time.'),
    T('units', 'A distance is in km and a time is in hours. What is the unit of speed?', 'km/h', ['m/s', 'h/km', 'km'], 'Divide kilometres by hours.'),
    T('minutes', 'Which calculation gives $13$ hours $15$ minutes as a number of hours?', '$13 + 15 \\div 60$', ['$13.15$', '$13 + 15 \\div 100$', '$13 \\times 60 + 15$'], 'There are $60$ minutes in an hour.')
  ] };

  /* ================= 4-4-T2 ================= */
  var MN = [6, 12, 18, 24, 36, 42, 48, 54, 15, 30, 45];
  B['4-4-T2'] = { title: 'Time in hours and minutes', items: [
    G('to-decimal', function () { var h = rint(1, 12), m = pick(MN); return nm('Write ' + mins(h, m) + ' as a decimal number of hours.', h + m / 60, '$' + h + ' + ' + m + ' \\div 60 = ' + clean(h + m / 60) + '$.'); }),
    G('to-decimal', function () { var m = pick(MN); return nm('Write $' + m + '$ minutes as a decimal part of an hour.', m / 60, '$' + m + ' \\div 60 = ' + clean(m / 60) + '$.'); }),
    G('to-minutes', function () { var h = rint(1, 9), m = pick(MN), t = clean(h + m / 60); return nm('A time is $' + t + '$ hours. How many minutes are there after the $' + h + '$ whole hours?', m, '$' + clean(m / 60) + ' \\times 60 = ' + m + '$.'); }),
    G('distance', function () { var v = 4 * rint(100, 230), h = rint(2, 11), t = h + 0.75; return nm('A plane flies at $' + v + '$ km/h for ' + mins(h, 45) + '. Find the distance in km.', v * t, '$45$ minutes $= 0.75$ hours. $' + v + ' \\times ' + t + ' = ' + v * t + '$.'); }),
    G('speed', function () { var v = 10 * rint(5, 90), h = rint(1, 8), m = pick([12, 24, 36, 48]), t = clean(h + m / 60); return nm('A journey of $' + clean(v * t) + '$ km takes ' + mins(h, m) + '. Find the average speed in km/h.', v, 'Time $= ' + t + '$ hours. $' + clean(v * t) + ' \\div ' + t + ' = ' + v + '$.'); }),
    G('time-back', function () { var v = 20 * rint(3, 12), h = rint(1, 6), m = pick([15, 30, 45]), t = h + m / 60; return mc('A car travels $' + v * t + '$ km at $' + v + '$ km/h. How long does it take?', h + ' h ' + m + ' min', [h + ' h ' + Math.round(m / 60 * 100) + ' min', (h + 1) + ' h ' + m + ' min', h + ' h ' + (m === 30 ? 45 : 30) + ' min', (h + 1) + ' h ' + (m === 30 ? 15 : 30) + ' min'], 'Time $= ' + t + '$ hours, and $' + clean(m / 60) + ' \\times 60 = ' + m + '$ minutes.'); }),
    T('mistake', 'What is $10$ hours $45$ minutes in hours?', '$10.75$', ['$10.45$', '$10.075$', '$11.45$'], '$45 \\div 60 = 0.75$.'),
    T('mistake', 'What is $30$ minutes in hours?', '$0.5$', ['$0.3$', '$0.03$', '$3$'], '$30 \\div 60 = 0.5$.'),
    T('sense', 'A plane flies for nearly $11$ hours at $852$ km/h. Which distance is sensible?', 'About $9000$ km', ['About $900$ km', 'About $90\\,000$ km', 'About $80$ km'], '$850 \\times 11$ is a bit more than $9000$.'),
    T('sense', 'You must divide a distance by $2$ hours $20$ minutes. What should you type for the time?', '$2 + 20 \\div 60$', ['$2.20$', '$2 + 20 \\div 100$', '$220$'], 'Minutes are sixtieths of an hour.'),
    G('duration', function () { var s = rint(6, 11), sm = pick([10, 20, 40, 50]), d = rint(2, 8), e = pick([15, 30, 45]), tot = s * 60 + sm + d * 60 + e; return nm('A train leaves at $' + s + '$:' + sm + ' and arrives at $' + Math.floor(tot / 60) + '$:' + (tot % 60 < 10 ? '0' : '') + tot % 60 + '. How long is the journey in hours, as a decimal?', d + e / 60, 'The journey is ' + mins(d, e) + ', which is $' + clean(d + e / 60) + '$ hours.'); })
  ] };

  /* ================= 4-4-T3 ================= */
  B['4-4-T3'] = { title: 'Change speed units', items: [
    G('to-ms', function () { var v = rint(2, 45); return nm('Change $' + 18 * v / 5 + '$ km/h to m/s.', v, '$' + clean(18 * v / 5) + ' \\times 1000 \\div 3600 = ' + v + '$.'); }),
    G('to-kmh', function () { var v = rint(3, 60); return nm('Change $' + v + '$ m/s to km/h.', v * 3.6, '$' + v + ' \\times 3600 \\div 1000 = ' + clean(v * 3.6) + '$.'); }),
    G('round', function () { var v = rint(20, 200); return n3('Change $' + v + '$ km/h to m/s.', v / 3.6, '$' + v + ' \\times 1000 \\div 3600 = ' + R.roundSf(v / 3.6, 3) + '$.'); }),
    G('step-metres', function () { var v = 9 * rint(2, 30); return nm('A speed is $' + v + '$ km/h. How many metres is this in $1$ hour?', v * 1000, '$' + v + ' \\times 1000 = ' + v * 1000 + '$ m.'); }),
    G('compare', function () { var a = rint(10, 30), d = rint(1, 8) * pick([-1, 1]), k = clean(3.6 * a + d); return mc('Which is faster: $' + a + '$ m/s or $' + k + '$ km/h?', d > 0 ? M(k + '') + ' km/h' : M(a + '') + ' m/s', [d > 0 ? M(a + '') + ' m/s' : M(k + '') + ' km/h', 'They are the same', 'You cannot compare them'], '$' + a + '$ m/s $= ' + clean(3.6 * a) + '$ km/h.'); }),
    G('km-per-min', function () { var v = rint(2, 20); return nm('Change $' + v + '$ km per minute to km/h.', v * 60, 'There are $60$ minutes in an hour: $' + v + ' \\times 60 = ' + v * 60 + '$.'); }),
    T('method', 'How do you change km/h to m/s?', 'Multiply by $1000$, then divide by $3600$', ['Multiply by $1000$, then multiply by $3600$', 'Divide by $1000$, then multiply by $3600$', 'Divide by $60$'], 'Kilometres become metres, and an hour is $3600$ seconds.'),
    T('method', 'How do you change m/s to km/h in one step?', 'Multiply by $3.6$', ['Divide by $3.6$', 'Multiply by $60$', 'Divide by $1000$'], '$3600 \\div 1000 = 3.6$.'),
    T('seconds', 'How many seconds are there in $1$ hour?', '$3600$', ['$60$', '$360$', '$1440$'], '$60 \\times 60 = 3600$.'),
    T('units', 'What does $72$ km/h mean?', '$72$ km in $1$ hour', ['$72$ hours for $1$ km', '$72$ m in $1$ second', '$72$ km in $1$ minute'], 'km/h means kilometres for each hour.'),
    T('working', 'Which line correctly changes $90$ km/h to m/s?', '$90 \\times 1000 \\div 3600 = 25$', ['$90 \\times 1000 \\div 60 = 1500$', '$90 \\times 3600 \\div 1000 = 324$', '$90 \\div 60 = 1.5$'], 'Multiply the distance, divide by the time.')
  ] };

  /* ================= 4-4-T4 ================= */
  function cub() { var l = rint(2, 12), w = rint(2, 10), h = rint(2, 8); return { l: l, w: w, h: h, v: l * w * h, t: 'A cuboid is $' + l + '$ cm by $' + w + '$ cm by $' + h + '$ cm.' }; }
  B['4-4-T4'] = { title: 'Density', items: [
    G('density', function () { var d = rint(3, 19) / 2, v = 2 * rint(10, 200); return nm('A solid has mass $' + clean(d * v) + '$ g and volume $' + v + '$ cm$^3$. Find its density in g/cm$^3$.', d, 'Density $=$ mass $\\div$ volume $= ' + clean(d * v) + ' \\div ' + v + ' = ' + d + '$.'); }),
    G('mass', function () { var d = rint(5, 110) / 10, v = 10 * rint(3, 60); return nm('A metal has density $' + d + '$ g/cm$^3$. Find the mass, in g, of $' + v + '$ cm$^3$ of it.', d * v, 'Mass $=$ density $\\times$ volume $= ' + d + ' \\times ' + v + ' = ' + clean(d * v) + '$.'); }),
    G('volume', function () { var d = pick([2, 4, 5, 8, 2.5, 0.8]), v = 5 * rint(5, 100); return nm('A block has mass $' + clean(d * v) + '$ g and density $' + d + '$ g/cm$^3$. Find its volume in cm$^3$.', v, 'Volume $=$ mass $\\div$ density $= ' + clean(d * v) + ' \\div ' + d + ' = ' + v + '$.'); }),
    G('cuboid', function () { var c = cub(), d = rint(3, 12) / 2; return nm(c.t + ' Its mass is $' + clean(c.v * d) + '$ g. Find its density in g/cm$^3$.', d, 'Volume $= ' + c.v + '$. Density $= ' + clean(c.v * d) + ' \\div ' + c.v + ' = ' + d + '$.'); }),
    G('cuboid', function () { var c = cub(), d = rint(2, 90) / 10; return nm(c.t + ' Its density is $' + d + '$ g/cm$^3$. Find its mass in g.', c.v * d, 'Volume $= ' + c.v + '$. Mass $= ' + d + ' \\times ' + c.v + ' = ' + clean(c.v * d) + '$.'); }),
    G('kg', function () { var d = pick([2, 4, 5, 8]), v = 100 * rint(3, 40), kg = clean(d * v / 1000); return nm('A block has mass $' + kg + '$ kg and density $' + d + '$ g/cm$^3$. Find its volume in cm$^3$.', v, '$' + kg + '$ kg $= ' + d * v + '$ g. Then $' + d * v + ' \\div ' + d + ' = ' + v + '$.'); }),
    G('cylinder', function () { var r = rint(2, 8), h = rint(4, 15), d = rint(2, 9), m = d * Math.PI * r * r * h; return n3('A cylinder has radius $' + r + '$ cm, height $' + h + '$ cm and density $' + d + '$ g/cm$^3$. Find its mass in g.', m, 'Mass $= ' + d + ' \\times \\pi \\times ' + r + '^2 \\times ' + h + ' = ' + R.fmtSf(m, 3) + '$.'); }),
    T('formula', 'Which formula is correct?', 'density $=$ mass $\\div$ volume', ['density $=$ mass $\\times$ volume', 'density $=$ volume $\\div$ mass', 'density $=$ mass $\\div$ area'], 'Density is the mass in each unit of volume.'),
    T('formula', 'How do you find mass from density and volume?', 'density $\\times$ volume', ['density $\\div$ volume', 'volume $\\div$ density', 'density $+$ volume'], 'Mass $=$ density $\\times$ volume.'),
    T('units', 'The density is in g/cm$^3$ and the mass is $5.73$ kg. What must you do first?', 'Change the mass to $5730$ g', ['Change the mass to $0.00573$ g', 'Change the density to kg', 'Nothing'], 'The units must agree: $1$ kg $= 1000$ g.'),
    T('units', 'Which is a unit of density?', 'g/cm$^3$', ['g/cm$^2$', 'cm$^3$', 'g'], 'Grams for each cubic centimetre.')
  ] };

  /* ================= 4-4-T5 ================= */
  B['4-4-T5'] = { title: 'Pressure', items: [
    G('pressure', function () { var p = rint(2, 40), a = 5 * rint(2, 60); return nm('A force of $' + p * a + '$ N acts on an area of $' + a + '$ cm$^2$. Find the pressure in N/cm$^2$.', p, 'Pressure $=$ force $\\div$ area $= ' + p * a + ' \\div ' + a + ' = ' + p + '$.'); }),
    G('force', function () { var p = rint(2, 90) / 2, a = 2 * rint(3, 80); return nm('The pressure is $' + p + '$ N/cm$^2$ on an area of $' + a + '$ cm$^2$. Find the force in newtons.', p * a, 'Force $=$ pressure $\\times$ area $= ' + p + ' \\times ' + a + ' = ' + clean(p * a) + '$.'); }),
    G('area', function () { var p = rint(2, 20), a = 10 * rint(2, 50); return nm('A force of $' + p * a + '$ N makes a pressure of $' + p + '$ N/cm$^2$. Find the area in cm$^2$.', a, 'Area $=$ force $\\div$ pressure $= ' + p * a + ' \\div ' + p + ' = ' + a + '$.'); }),
    G('face', function () { var l = rint(4, 12), w = rint(2, 8), h = rint(2, 8), p = rint(2, 9); return nm('A box is $' + l + '$ cm long, $' + w + '$ cm wide and $' + h + '$ cm high. It stands on its $' + l + '$ cm by $' + w + '$ cm face. It pushes down with $' + p * l * w + '$ N. Find the pressure in N/cm$^2$.', p, 'Area $= ' + l + ' \\times ' + w + ' = ' + l * w + '$. Pressure $= ' + p * l * w + ' \\div ' + l * w + ' = ' + p + '$.'); }),
    G('cube-side', function () { var s = rint(4, 25), p = rint(2, 9); return nm('A cube on a table pushes down with $' + p * s * s + '$ N. The pressure is $' + p + '$ N/cm$^2$. Find the length of one side of the cube in cm.', s, 'Area $= ' + p * s * s + ' \\div ' + p + ' = ' + s * s + '$, so side $= \\sqrt{' + s * s + '} = ' + s + '$.'); }),
    G('cube-volume', function () { var s = rint(3, 20), p = rint(2, 6); return nm('A cube on a table pushes down with $' + p * s * s + '$ N. The pressure is $' + p + '$ N/cm$^2$. Find the volume of the cube in cm$^3$.', s * s * s, 'Area $= ' + s * s + '$, side $= ' + s + '$, volume $= ' + s + '^3 = ' + s * s * s + '$.'); }),
    T('formula', 'Which formula is correct?', 'pressure $=$ force $\\div$ area', ['pressure $=$ force $\\times$ area', 'pressure $=$ area $\\div$ force', 'pressure $=$ force $\\div$ volume'], 'Pressure is the push on each unit of area.'),
    T('formula', 'How do you find area from force and pressure?', 'force $\\div$ pressure', ['pressure $\\div$ force', 'force $\\times$ pressure', 'force $-$ pressure'], 'Rearrange pressure $=$ force $\\div$ area.'),
    T('face', 'A box stands on a table. Which area do you use for the pressure on the table?', 'Only the face touching the table', ['All six faces', 'The biggest face, even if not touching', 'The volume of the box'], 'Only the touching face pushes on the table.'),
    T('units', 'Force is in newtons and area is in m$^2$. What is the unit of pressure?', 'N/m$^2$', ['N m$^2$', 'm$^2$/N', 'N/m$^3$'], 'Newtons divided by square metres.'),
    T('compare', 'The same box is turned so that a smaller face touches the table. What happens to the pressure?', 'It gets bigger', ['It gets smaller', 'It stays the same', 'It becomes zero'], 'Same force, smaller area, so more pressure.')
  ] };

  /* ================= 4-4-T6 ================= */
  function graph(pts, ymax, xmax) {
    var W = 340, H = 220, L = 45, Btm = 185, i, y, s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" style="max-width:100%;height:auto;background:#fff" role="img" aria-label="Distance-time graph">';
    function X(t) { return clean(L + t * (270 / xmax)); }
    function Y(d) { return clean(Btm - d * (165 / ymax)); }
    for (i = 0; i <= xmax; i++) s += '<line x1="' + X(i) + '" y1="' + Y(0) + '" x2="' + X(i) + '" y2="' + Y(ymax) + '" stroke="#d8dbe2"/><text x="' + X(i) + '" y="200" font-size="11" text-anchor="middle" fill="#3B465A">' + i + '</text>';
    for (y = 0; y <= ymax; y += 10) s += '<line x1="' + L + '" y1="' + Y(y) + '" x2="' + X(xmax) + '" y2="' + Y(y) + '" stroke="#d8dbe2"/><text x="' + (L - 6) + '" y="' + (Y(y) + 4) + '" font-size="11" text-anchor="end" fill="#3B465A">' + y + '</text>';
    s += '<polyline points="' + pts.map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' ') + '" fill="none" stroke="#E4464F" stroke-width="2.5"/>';
    return s + '<text x="180" y="215" font-size="11" text-anchor="middle" fill="#3B465A">time (hours)</text><text x="45" y="12" font-size="11" fill="#3B465A">distance (km)</text></svg>';
  }
  function trip() {
    var d, t1 = rint(1, 2), s = 1, t2, v1;
    do { d = 10 * rint(2, 6); t2 = rint(1, 3); v1 = d / t1; } while (v1 === d / t2);
    return { d: d, t1: t1, s: s, t2: t2, v1: v1, v2: d / t2, svg: graph([[0, 0], [t1, d], [t1 + s, d], [t1 + s + t2, 0]], d, t1 + s + t2), txt: 'The graph shows a bike ride from home and back. ' };
  }
  B['4-4-T6'] = { title: 'Distance-time graphs', items: [
    G('read', function () { var t = trip(); return nm(t.txt + 'How long did the rider stop, in hours?', t.s, 'The flat line lasts $' + t.s + '$ hour.', { svg: t.svg }); }),
    G('speed-out', function () { var t = trip(); return n3(t.txt + 'Find the speed on the way out, in km/h.', t.v1, 'Gradient $=$ distance $\\div$ time $= ' + t.d + ' \\div ' + t.t1 + '$.', { svg: t.svg }); }),
    G('speed-back', function () { var t = trip(); return n3(t.txt + 'Find the speed on the way home, in km/h.', t.v2, '$' + t.d + ' \\div ' + t.t2 + '$.', { svg: t.svg }); }),
    G('total', function () { var t = trip(); return nm(t.txt + 'Find the total distance travelled, in km.', 2 * t.d, '$' + t.d + '$ km out and $' + t.d + '$ km back.', { svg: t.svg }); }),
    G('average', function () { var t = trip(); return n3(t.txt + 'Find the average speed, in km/h, not counting the time when the rider stopped.', 2 * t.d / (t.t1 + t.t2), 'Total distance $\\div$ moving time $= ' + 2 * t.d + ' \\div ' + (t.t1 + t.t2) + '$.', { svg: t.svg }); }),
    G('compare', function () { var t = trip(), out = t.v1 > t.v2; return mc(t.txt + 'Which part was faster?', out ? 'The way out' : 'The way home', [out ? 'The way home' : 'The way out', 'Both were the same speed', 'The stop'], 'The steeper line is the faster part.', { svg: t.svg }); }),
    G('return-time', function () { var v = pick([10, 15, 20, 30]), t = pick([1.5, 2, 2.5, 3]), s = rint(1, 4); return nm('A walker is $' + v * t + '$ km from home at $' + s + '$ hours on a graph. She goes home at a steady $' + v + '$ km/h. At what time, in hours on the graph, does the line reach distance $0$?', s + t, 'Time $= ' + v * t + ' \\div ' + v + ' = ' + t + '$ hours, so $' + s + ' + ' + t + ' = ' + (s + t) + '$.'); }),
    T('meaning', 'What does a flat line on a distance-time graph mean?', 'The person has stopped', ['The person moves at a steady speed', 'The person is going home', 'The person is speeding up'], 'The distance does not change.'),
    T('meaning', 'What does the gradient of a distance-time graph give?', 'Speed', ['Distance', 'Time', 'Area'], 'Gradient $=$ distance $\\div$ time.'),
    T('meaning', 'A line on a distance-from-home graph goes down. What does this mean?', 'The person is getting closer to home', ['The person has stopped', 'The person is going downhill', 'Time is going backwards'], 'The distance from home gets smaller.'),
    T('draw', 'You add a $30$ minute stop to a graph. What do you draw?', 'A flat line $0.5$ hours long', ['A flat line $0.3$ hours long', 'A vertical line', 'A line going down to zero'], '$30$ minutes is $0.5$ hours, and the distance stays the same.')
  ] };

  /* ================= 4-4-T7 ================= */
  function f3(b) { return (b < 10 ? '00' : b < 100 ? '0' : '') + b; }
  function br3(b) { return '$' + f3(b) + '^\\circ$'; }
  var BT = ' Type the number only.';
  B['4-4-T7'] = { title: 'Bearings from a diagram', items: [
    G('back', function () { var b = rint(20, 160); return nm('The bearing of $B$ from $A$ is ' + br3(b) + '. Find the bearing of $A$ from $B$.' + BT, b + 180, 'A back bearing differs by $180$: $' + b + ' + 180 = ' + (b + 180) + '$.'); }),
    G('back', function () { var b = rint(195, 350); return nm('The bearing of $Q$ from $P$ is ' + br3(b) + '. Find the bearing of $P$ from $Q$.' + BT, b - 180, '$' + b + ' - 180 = ' + (b - 180) + '$.'); }),
    G('inside-angle', function () { var a = rint(10, 150), c = a + rint(30, 170); return nm('From $A$, the bearing of $B$ is ' + br3(a) + ' and the bearing of $C$ is ' + br3(c) + '. Find angle $BAC$ in degrees.', c - a, '$' + c + ' - ' + a + ' = ' + (c - a) + '$.'); }),
    G('isosceles', function () { var t = 2 * rint(25, 75), x = (180 - t) / 2; return nm('$B$ is due north of $A$. The bearing of $C$ from $A$ is ' + br3(t) + ' and $AB = AC$. Find the bearing of $C$ from $B$.' + BT, 180 - x, 'Angle $BAC = ' + t + '$, so angle $ABC = ' + x + '$. The bearing is $180 - ' + x + ' = ' + (180 - x) + '$.'); }),
    G('cosine', function () { var b = rint(5, 12), c = rint(5, 12), t = rint(50, 130), a = Math.sqrt(b * b + c * c - 2 * b * c * cosd(t)); return n3('$B$ is due north of $A$ and $AB = ' + c + '$ km. $C$ is $' + b + '$ km from $A$ on a bearing of ' + br3(t) + '. Find the distance $BC$ in km.', a, 'Angle $BAC = ' + t + '^\\circ$. Cosine rule gives $BC = ' + R.fmtSf(a, 3) + '$.'); }),
    G('cosine-bearing', function () { var b = rint(5, 12), c = rint(5, 12), t = rint(50, 130), a = Math.sqrt(b * b + c * c - 2 * b * c * cosd(t)), ang = Math.acos((a * a + c * c - b * b) / (2 * a * c)) * 180 / Math.PI; return n3('$B$ is due north of $A$ and $AB = ' + c + '$ km. $C$ is $' + b + '$ km from $A$ on a bearing of ' + br3(t) + '. Find the bearing of $C$ from $B$.', 180 - ang, '$BC = ' + R.roundSf(a, 4) + '$ and angle $ABC = ' + R.roundSf(ang, 4) + '^\\circ$. The bearing is $180 - $ angle $ABC$.'); }),
    G('right-angle', function () { var p = rint(4, 12), q = rint(4, 12), a = Math.atan(p / q) * 180 / Math.PI; return n3('A boat sails $' + p + '$ km due east, then $' + q + '$ km due north. Find the bearing of its finish from its start.', a, '$\\tan \\theta = \\frac{' + p + '}{' + q + '}$ measured from north, so the bearing is $' + R.fmtSf(a, 3) + '$.'); }),
    T('form', 'How do you write a bearing of $90$ degrees correctly?', '$090^\\circ$', ['$90^\\circ$', '$009^\\circ$', '$900^\\circ$'], 'Bearings use three figures.'),
    T('rule', 'Which way is a bearing measured?', 'Clockwise from north', ['Anticlockwise from north', 'Clockwise from east', 'Anticlockwise from south'], 'Start at the north line and turn clockwise.'),
    T('rule', 'For the bearing of $C$ from $B$, where do you draw the north line?', 'At $B$', ['At $C$', 'Halfway between $B$ and $C$', 'At any point'], 'You measure at the point named after "from".'),
    T('compass', 'What is the bearing of due west?', '$270^\\circ$', ['$090^\\circ$', '$180^\\circ$', '$315^\\circ$'], 'West is three quarter turns clockwise from north.')
  ] };

  /* ================= 4-4-T8 ================= */
  B['4-4-T8'] = { title: 'Bearings with a scale drawing', items: [
    G('to-drawing', function () { var s = pick([10, 20, 25, 50]), d = rint(4, 24) / 2; return nm('A scale is $1$ cm to $' + s + '$ m. How long, in cm, do you draw a distance of $' + clean(s * d) + '$ m?', d, '$' + clean(s * d) + ' \\div ' + s + ' = ' + d + '$ cm.'); }),
    G('to-real', function () { var s = pick([10, 20, 25, 50, 100]), d = rint(12, 130) / 10; return nm('A scale is $1$ cm to $' + s + '$ m. Two points are $' + d + '$ cm apart on the drawing. Find the real distance in m.', s * d, '$' + d + ' \\times ' + s + ' = ' + clean(s * d) + '$ m.'); }),
    G('ratio-scale', function () { var s = pick([50000, 25000, 100000, 200000]), d = rint(2, 12); return nm('A map has scale $1 : ' + N(s) + '$. A length on the map is $' + d + '$ cm. Find the real length in km.', d * s / 100000, '$' + d + ' \\times ' + N(s) + ' = ' + N(d * s) + '$ cm, and $100\\,000$ cm $= 1$ km.'); }),
    G('find-scale', function () { var s = pick([5, 10, 20, 25, 40]), d = rint(3, 12); return nm('On a drawing, $' + d + '$ cm stands for $' + s * d + '$ m. How many metres does $1$ cm stand for?', s, '$' + s * d + ' \\div ' + d + ' = ' + s + '$.'); }),
    G('anticlockwise', function () { var b = rint(190, 350); return nm('You need a bearing of $' + b + '^\\circ$ but your protractor goes only to $180^\\circ$. What angle do you measure anticlockwise from north?', 360 - b, '$360 - ' + b + ' = ' + (360 - b) + '$.'); }),
    G('back', function () { var b = rint(10, 170); return nm('On a drawing, the bearing of $P$ from the school is ' + br3(b) + '. Find the bearing of the school from $P$.' + BT, b + 180, '$' + b + ' + 180 = ' + (b + 180) + '$.'); }),
    T('method', 'Where do you put the centre of the protractor to show $P$ on a bearing of $220^\\circ$ from the library?', 'On the library', ['On the point $P$', 'On the top of the page', 'Halfway to $P$'], 'Start at the point after "from".'),
    T('method', 'Which way do you turn from the north line to measure a bearing?', 'Clockwise', ['Anticlockwise', 'Either way', 'Only to the east'], 'Bearings are always clockwise.'),
    T('method', 'The scale is $1$ cm to $20$ m. You need $140$ m. Which length do you draw?', '$7$ cm', ['$140$ cm', '$14$ cm', '$2800$ cm'], '$140 \\div 20 = 7$.'),
    T('tool', 'Which tool measures the angle for a bearing?', 'Protractor', ['Ruler', 'Compasses', 'Set of scales'], 'A protractor measures angles.'),
    T('method', 'You measure $6$ cm between two points and the scale is $1$ cm to $50$ m. What is the real distance?', '$300$ m', ['$6$ m', '$56$ m', '$300$ cm'], '$6 \\times 50 = 300$ m.')
  ] };

  /* ================= 4-4-T9 ================= */
  function conv(from, to, k, mul, lo, hi) {
    var x = rint(lo, hi) / 10, ans = mul ? clean(x * k) : x, given = mul ? x : clean(x * k);
    return nm('Change $' + N(given) + '$ ' + from + ' into ' + to + '.', ans, '$' + N(given) + (mul ? ' \\times ' : ' \\div ') + N(k) + ' = ' + N(ans) + '$.');
  }
  var M2 = 'm$^2$', M3 = 'm$^3$', C2 = 'cm$^2$', C3 = 'cm$^3$';
  B['4-4-T9'] = { title: 'Change area and volume units', items: [
    G('area-down', function () { return conv(M2, C2, 10000, true, 3, 500); }),
    G('area-up', function () { return conv(C2, M2, 10000, false, 3, 500); }),
    G('volume-down', function () { return conv(M3, C3, 1000000, true, 3, 500); }),
    G('volume-up', function () { return conv(C3, M3, 1000000, false, 3, 500); }),
    G('mm', function () { return pick([true, false]) ? conv(C2, 'mm$^2$', 100, true, 3, 900) : conv(C3, 'mm$^3$', 1000, true, 3, 900); }),
    G('litres', function () { var x = rint(2, 90) / 10; return nm('Change $' + x + '$ m$^3$ into litres. ($1$ litre $= 1000$ cm$^3$.)', x * 1000, '$' + x + '$ m$^3 = ' + N(x * 1000000) + '$ cm$^3$, and $\\div 1000$ gives $' + N(x * 1000) + '$.'); }),
    T('factor', 'How many cm$^2$ are in $1$ m$^2$?', '$10\\,000$', ['$100$', '$1000$', '$1\\,000\\,000$'], '$100 \\times 100 = 10\\,000$.'),
    T('factor', 'How many cm$^3$ are in $1$ m$^3$?', '$1\\,000\\,000$', ['$100$', '$300$', '$10\\,000$'], '$100 \\times 100 \\times 100 = 1\\,000\\,000$.'),
    T('direction', 'You change m$^2$ into cm$^2$. What do you do?', 'Multiply by $100^2$', ['Divide by $100^2$', 'Multiply by $100$', 'Multiply by $100^3$'], 'Small units need a bigger number, and area uses the factor twice.'),
    T('direction', 'You change cm$^3$ into m$^3$. What do you do?', 'Divide by $100^3$', ['Multiply by $100^3$', 'Divide by $100$', 'Divide by $100^2$'], 'Going to the bigger unit, divide. Volume uses the factor three times.'),
    T('standard-form', 'Which is $32.4$ m$^3$ in cm$^3$?', '$3.24 \\times 10^{7}$', ['$3.24 \\times 10^{3}$', '$3.24 \\times 10^{5}$', '$3.24 \\times 10^{-5}$'], '$32.4 \\times 10^6 = 3.24 \\times 10^7$.')
  ] };

  /* ================= 4-4-T10 ================= */
  function frx(n, d, v) { var g = gcd(n, d); n /= g; d /= g; var top = tm(n, v); return d === 1 ? M(top) : M('\\frac{' + top + '}{' + d + '}'); }
  B['4-4-T10'] = { title: 'Compound measures with algebra', items: [
    G('kmh-ms', function () { var k = pick([1, 2, 3, 4, 5, 7, 9, 18, 36]), v = pick(['x', 'y', 'v']), n = 5 * k; return mc('Change a speed of $' + tm(k, v) + '$ km/h into m/s. Simplify.', frx(n, 18, v), [frx(18 * k, 5, v), frx(50 * k, 3, v), frx(1000 * k, 60, v), frx(n, 36, v)], '$\\times 1000$ then $\\div 3600$ is the same as $\\times \\frac{5}{18}$.'); }),
    G('ms-kmh', function () { var k = pick([1, 2, 3, 5, 10, 15]), v = pick(['x', 'y', 'v']); return mc('Change a speed of $' + tm(k, v) + '$ m/s into km/h. Simplify.', frx(18 * k, 5, v), [frx(5 * k, 18, v), frx(3600 * k, 1, v), frx(3 * k, 50, v), frx(6 * k, 100, v)], '$\\times 3600$ then $\\div 1000$ is $\\times \\frac{18}{5}$.'); }),
    G('speed-letters', function () { var h = rint(2, 9), v = pick(['d', 'x', 'y']); return mc('A car travels $' + v + '$ km in $' + h + '$ hours. Write its speed in km/h.', M('\\frac{' + v + '}{' + h + '}'), [M(h + v), M('\\frac{' + h + '}{' + v + '}'), M(v + ' - ' + h)], 'Speed $=$ distance $\\div$ time.'); }),
    G('time-letters', function () { var s = 10 * rint(3, 9), v = pick(['x', 'y', 'k']); return mc('A train travels $' + s + '$ km at $' + v + '$ km/h. Write the time in minutes.', M('\\frac{' + 60 * s + '}{' + v + '}'), [M('\\frac{' + s + '}{' + v + '}'), M('\\frac{' + v + '}{' + 60 * s + '}'), M(60 * s + v)], 'Time $= \\frac{' + s + '}{' + v + '}$ hours, then $\\times 60$.'); }),
    G('density-letters', function () { var k = rint(2, 9), v = pick(['m', 'x', 'p']); return mc('A block has mass $' + k + v + '$ g and volume $' + 2 * k + '$ cm$^3$. Write its density in g/cm$^3$. Simplify.', M('\\frac{' + v + '}{2}'), [M('2' + v), M('\\frac{' + v + '}{' + 2 * k + '}'), M('\\frac{2}{' + v + '}'), M(v)], '$\\frac{' + k + v + '}{' + 2 * k + '} = \\frac{' + v + '}{2}$.'); }),
    G('check-value', function () { var k = rint(2, 12); return nm('The speed $x$ km/h is $\\frac{5x}{18}$ m/s. Find the speed in m/s when $x = ' + 18 * k + '$.', 5 * k, '$5 \\times ' + 18 * k + ' \\div 18 = ' + 5 * k + '$.'); }),
    G('price', function () { var a = rint(2, 9), v = pick(['x', 'y']); return mc('A pipe fills $' + v + '$ litres each second. How many litres does it fill in $' + a + '$ minutes?', M(60 * a + v), [M(a + v), M('\\frac{' + v + '}{' + 60 * a + '}'), M('\\frac{' + 60 * a + '}{' + v + '}')], '$' + a + '$ minutes $= ' + 60 * a + '$ seconds.'); }),
    T('method', 'To change $x$ km/h to m/s, which is right?', '$\\frac{1000x}{3600}$', ['$\\frac{3600x}{1000}$', '$1000 \\times 3600x$', '$\\frac{1000x}{60}$'], 'Multiply by $1000$ and divide by $3600$.'),
    T('simplify', 'Simplify $\\frac{1000x}{3600}$.', '$\\frac{5x}{18}$', ['$\\frac{18x}{5}$', '$\\frac{10x}{18}$', '$\\frac{5x}{36}$'], 'Divide the top and bottom by $200$.'),
    T('density-units', 'A density is $x$ g/cm$^3$. What is it in kg/m$^3$?', '$1000x$', ['$\\frac{x}{1000}$', '$100x$', '$1\\,000\\,000x$'], '$\\times 1\\,000\\,000$ for the volume, then $\\div 1000$ for the mass.'),
    T('pressure', 'A force of $12w$ N acts on $3$ m$^2$. What is the pressure in N/m$^2$?', '$4w$', ['$36w$', '$\\frac{w}{4}$', '$9w$'], '$12w \\div 3 = 4w$.')
  ] };

  /* ================= 4-5-T1 ================= */
  B['4-5-T1'] = { title: 'Bisect an angle', items: [
    G('half', function () { var a = 2 * rint(12, 85); return nm('Angle $ABC$ is ' + D(a) + '. The line $BR$ bisects it. Find angle $ABR$ in degrees.', a / 2, 'Bisect means cut in half: $' + a + ' \\div 2 = ' + a / 2 + '$.'); }),
    G('double', function () { var h = rint(14, 84); return nm('$BR$ bisects angle $ABC$. Angle $RBC$ is ' + D(h) + '. Find angle $ABC$ in degrees.', 2 * h, '$2 \\times ' + h + ' = ' + 2 * h + '$.'); }),
    G('two-bisects', function () { var a = 4 * rint(8, 42); return nm('An angle of ' + D(a) + ' is bisected. Then one half is bisected again. How big is each of the smallest angles, in degrees?', a / 4, '$' + a + ' \\div 2 \\div 2 = ' + a / 4 + '$.'); }),
    G('straight', function () { var a = 2 * rint(20, 80); return nm('Angles $ABC = ' + a + '^\\circ$ and $CBD$ lie on a straight line $ABD$. Find the angle between the bisectors of these two angles, in degrees.', 90, 'The halves are $' + a / 2 + '$ and $' + (180 - a) / 2 + '$. They add to $90$.'); }),
    G('triangle', function () { var a = 2 * rint(25, 45), b = rint(30, 70); return nm('In triangle $ABC$, angle $A = ' + a + '^\\circ$ and angle $B = ' + b + '^\\circ$. The bisector of angle $A$ meets $BC$ at $D$. Find angle $ADB$ in degrees.', 180 - a / 2 - b, 'Angle $BAD = ' + a / 2 + '$, so $180 - ' + a / 2 + ' - ' + b + ' = ' + (180 - a / 2 - b) + '$.'); }),
    G('same-distance', function () { var d = rint(2, 9); return nm('$R$ is on the bisector of angle $ABC$. The shortest distance from $R$ to line $BA$ is $' + d + '$ cm. Find the shortest distance from $R$ to line $BC$, in cm.', d, 'Every point on the bisector is the same distance from both arms.'); }),
    T('first-step', 'What is the first step to bisect angle $ABC$ with compasses?', 'Draw an arc with centre $B$ that cuts both arms', ['Draw an arc with centre $A$ only', 'Measure the angle with a protractor', 'Join $A$ to $C$'], 'Start at the corner.'),
    T('second-step', 'You have cuts $P$ and $Q$ on the two arms. What do you do next?', 'Draw equal arcs from $P$ and from $Q$ so they cross', ['Join $P$ to $Q$ and stop', 'Draw arcs from $P$ and $Q$ with different openings', 'Rub out the first arc'], 'Same opening from both points gives a point the same distance from each arm.'),
    T('marks', 'What should you do with your construction arcs?', 'Leave them on the page', ['Rub them out', 'Colour them in', 'Draw them again with a ruler'], 'The arcs show your method and earn marks.'),
    T('finish', 'The arcs cross at $R$. Which line is the bisector?', 'The line from $B$ through $R$', ['The line from $P$ to $Q$', 'The line from $A$ through $R$', 'The line from $P$ through $R$'], 'The bisector starts at the corner.'),
    T('tools', 'A question says: use ruler and compasses only. Which tool must you not use to find the middle of the angle?', 'Protractor', ['Compasses', 'Ruler', 'Pencil'], 'Only ruler and compasses are allowed.')
  ] };

  /* ================= 4-5-T2 ================= */
  B['4-5-T2'] = { title: 'Perpendicular bisector of a line', items: [
    G('midpoint', function () { var a = rint(8, 30) / 2; return nm('$AB = ' + 2 * a + '$ cm. Its perpendicular bisector crosses $AB$ at $M$. Find $AM$ in cm.', a, 'It cuts the line in half: $' + 2 * a + ' \\div 2 = ' + a + '$.'); }),
    G('equidistant', function () { var d = rint(3, 15); return nm('$P$ is on the perpendicular bisector of $AB$. $PA = ' + d + '$ cm. Find $PB$ in cm.', d, 'Every point on it is the same distance from $A$ and $B$.'); }),
    G('opening', function () { var L = rint(6, 14), h = L / 2; return mc('$AB = ' + L + '$ cm. Which compass opening will make the arcs cross in two places?', M((Math.floor(h) + 2) + '') + ' cm', [M((Math.floor(h) - 1) + '') + ' cm', M((Math.floor(h) - 2) + '') + ' cm', M('1') + ' cm'].concat([M('0.5') + ' cm']), 'The opening must be more than half of $AB$, which is $' + h + '$ cm.'); }),
    G('pythagoras', function () { var t = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]); return nm('$AB = ' + 2 * t[0] + '$ cm. $P$ is on the perpendicular bisector, $' + t[1] + '$ cm from the midpoint of $AB$. Find $PA$ in cm.', t[2], 'Right angle at the midpoint: $\\sqrt{' + t[0] + '^2 + ' + t[1] + '^2} = ' + t[2] + '$.'); }),
    G('angle', function () { var a = rint(25, 70); return nm('$P$ is on the perpendicular bisector of $AB$ and angle $PAB = ' + a + '^\\circ$. Find angle $APB$ in degrees.', 180 - 2 * a, '$PA = PB$, so angle $PBA = ' + a + '$ and $180 - 2 \\times ' + a + ' = ' + (180 - 2 * a) + '$.'); }),
    T('meaning', 'What angle does a perpendicular bisector make with the line?', '$90^\\circ$', ['$45^\\circ$', '$60^\\circ$', '$180^\\circ$'], 'Perpendicular means at a right angle.'),
    T('method', 'Where do you put the compass point to draw the arcs?', 'On $A$, then on $B$', ['On the middle of $AB$ only', 'On $A$ only', 'Above the line'], 'Arcs come from both ends.'),
    T('method', 'What must you keep the same when you move from $A$ to $B$?', 'The compass opening', ['The ruler position', 'The side of the page', 'Nothing needs to stay the same'], 'Equal arcs give points the same distance from both ends.'),
    T('finish', 'How do you finish the construction?', 'Rule a line through the two crossing points', ['Join $A$ to one crossing point', 'Rub out the arcs', 'Join $B$ to both crossing points'], 'The line through both crossings is the perpendicular bisector.'),
    T('locus', 'Which points are the same distance from $A$ and from $B$?', 'All points on the perpendicular bisector of $AB$', ['Only the midpoint of $AB$', 'All points on a circle with centre $A$', 'All points on the line $AB$'], 'This is what the perpendicular bisector means.'),
    T('marks', 'How many crossing points of arcs do you need?', '$2$', ['$0$', '$1$', '$4$'], 'You need two points to rule the line.')
  ] };

  /* ================= 4-5-T3 ================= */
  B['4-5-T3'] = { title: 'Scale drawings and accurate construction', items: [
    G('to-drawing', function () { var s = pick([5, 10, 20, 50, 100]), d = rint(6, 30) / 2; return nm('A scale is $1$ cm to $' + s + '$ m. Find the drawing length, in cm, for $' + clean(s * d) + '$ m.', d, '$' + clean(s * d) + ' \\div ' + s + ' = ' + d + '$.'); }),
    G('to-real', function () { var s = pick([5, 20, 50, 200]), d = rint(15, 120) / 10; return nm('A scale is $1$ cm to $' + s + '$ m. A line on the drawing is $' + d + '$ cm. Find the real length in m.', s * d, '$' + d + ' \\times ' + s + ' = ' + clean(s * d) + '$.'); }),
    G('ratio', function () { var s = pick([50, 100, 200, 500]), d = rint(3, 15); return nm('A plan uses the scale $1 : ' + s + '$. A wall is $' + d * s / 100 + '$ m long. How long is it on the plan, in cm?', d, '$' + clean(d * s / 100) + '$ m $= ' + d * s + '$ cm, and $' + d * s + ' \\div ' + s + ' = ' + d + '$.'); }),
    G('km', function () { var s = pick([2, 4, 5, 10]), d = rint(5, 24) / 2; return nm('A map uses $1$ cm to $' + s + '$ km. A town is $' + clean(s * d) + '$ km away. How far is it on the map, in cm?', d, '$' + clean(s * d) + ' \\div ' + s + ' = ' + d + '$.'); }),
    G('bearing', function () { var b = rint(195, 345); return nm('To draw a bearing of $' + b + '^\\circ$ with a half-circle protractor, what angle do you measure anticlockwise from north?', 360 - b, '$360 - ' + b + ' = ' + (360 - b) + '$.'); }),
    T('method', 'A point is $300$ m from a tower. The scale is $1$ cm to $50$ m. What do you draw from the tower?', 'An arc of radius $6$ cm', ['An arc of radius $300$ cm', 'An arc of radius $50$ cm', 'An arc of radius $15$ cm'], '$300 \\div 50 = 6$.'),
    T('method', 'A point is on a bearing from $A$ and also $6$ cm from $B$ on the drawing. Where is it?', 'Where the bearing line from $A$ meets the arc from $B$', ['Halfway between $A$ and $B$', 'At the end of the north line', 'Where the north lines meet'], 'Both facts must be true at the same point.'),
    T('method', 'What does $1$ cm to $50$ m mean?', '$1$ cm on paper is $50$ m in real life', ['$50$ cm on paper is $1$ m in real life', '$1$ m on paper is $50$ cm in real life', '$1$ cm on paper is $50$ cm in real life'], 'The scale links paper length to real length.'),
    T('method', 'From which point do you measure the bearing of $P$ from $A$?', '$A$', ['$P$', 'The middle of $AP$', 'Any point'], 'Start at the point after "from".'),
    T('tools', 'Which tool do you use to draw all points $5$ cm from a point?', 'Compasses', ['Protractor', 'Set square', 'Ruler only'], 'Compasses draw points at a fixed distance.'),
    T('marks', 'What should you do with the construction lines and arcs?', 'Leave them showing', ['Rub them out', 'Cover them with a thick line', 'Draw them in pen only'], 'They show how you found the point.')
  ] };

  /* ================= 4-5-T4 ================= */
  function pq() { var mx = rint(-5, 5), my = rint(-5, 5), a = pick([1, 2, 3, 4]), b = pick([-4, -3, -2, -1, 1, 2, 3, 4]); return { mx: mx, my: my, a: a, b: b, P: '(' + (mx - a) + ', ' + (my - b) + ')', Q: '(' + (mx + a) + ', ' + (my + b) + ')' }; }
  function fr(n, d) { var g = gcd(n, d); n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return d === 1 ? String(n) : (n < 0 ? '-' : '') + '\\frac{' + Math.abs(n) + '}{' + d + '}'; }
  function e0(a, b, c) { var g = gcd(gcd(a, b), c); a /= g; b /= g; c /= g; if (a < 0) { a = -a; b = -b; c = -c; } return M(tm(a, 'x') + (b > 0 ? ' + ' : ' - ') + tm(Math.abs(b), 'y') + sg(c) + ' = 0'); }
  B['4-5-T4'] = { title: 'Construction linked to coordinates', items: [
    G('midpoint', function () { var p = pq(); return mc('Find the midpoint of $P' + p.P + '$ and $Q' + p.Q + '$.', M('(' + p.mx + ', ' + p.my + ')'), [M('(' + p.a + ', ' + p.b + ')'), M('(' + 2 * p.mx + ', ' + 2 * p.my + ')'), M('(' + (p.mx + 1) + ', ' + p.my + ')'), M('(' + p.mx + ', ' + (p.my + 1) + ')'), M('(' + (p.mx - 1) + ', ' + p.my + ')'), M('(' + p.mx + ', ' + (p.my - 1) + ')'), M('(' + (p.mx - 1) + ', ' + (p.my - 1) + ')')], 'Average the $x$ values and average the $y$ values.'); }),
    G('gradient', function () { var p = pq(); return mc('Find the gradient of the line from $P' + p.P + '$ to $Q' + p.Q + '$.', M(fr(p.b, p.a)), [M(fr(-p.b, p.a)), M(fr(p.a, p.b)), M(fr(-p.a, p.b)), M(fr(2 * p.b, p.a)), M(fr(p.b, 2 * p.a)), M(fr(p.b + p.a, p.a)), M(fr(p.b - p.a, p.a)), M(fr(p.b + 2 * p.a, p.a))], 'Change in $y$ over change in $x$: $\\frac{' + 2 * p.b + '}{' + 2 * p.a + '}$.'); }),
    G('perp-gradient', function () { var p = pq(); return mc('$P$ is $' + p.P + '$ and $Q$ is $' + p.Q + '$. Find the gradient of the perpendicular bisector of $PQ$.', M(fr(-p.a, p.b)), [M(fr(p.a, p.b)), M(fr(p.b, p.a)), M(fr(-p.b, p.a)), M(fr(-2 * p.a, p.b)), M(fr(-p.a, 2 * p.b)), M(fr(p.b - p.a, p.b)), M(fr(-p.a - p.b, p.b)), M(fr(p.b - 2 * p.a, p.b))], 'Gradient of $PQ$ is $' + fr(p.b, p.a) + '$. Flip it and change the sign.'); }),
    G('equation', function () { var p = pq(), c = -(p.a * p.mx + p.b * p.my); return mc('$P$ is $' + p.P + '$ and $Q$ is $' + p.Q + '$. Find the equation of the perpendicular bisector of $PQ$.', e0(p.a, p.b, c), [e0(p.a, p.b, c + 1), e0(p.a, -p.b, -(p.a * p.mx - p.b * p.my) + 2), e0(p.b, -p.a, -(p.b * p.mx - p.a * p.my)), e0(p.a, p.b, -(p.a * (p.mx - p.a) + p.b * (p.my - p.b))), e0(p.a, p.b, c - 1)], 'Midpoint $(' + p.mx + ', ' + p.my + ')$, gradient $' + fr(-p.a, p.b) + '$. Put them into the line and clear fractions.'); }),
    G('find-c', function () { var m = pick([-3, -2, 2, 3]), x = rint(-4, 4), y = rint(-6, 6); return nm('A perpendicular bisector has gradient $' + m + '$ and passes through the midpoint $(' + x + ', ' + y + ')$. In $y = mx + c$, find $c$.', y - m * x, '$c = ' + y + ' - (' + m + ')(' + x + ') = ' + (y - m * x) + '$.'); }),
    G('distance', function () { var t = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), x = rint(-4, 4), y = rint(-4, 4); return nm('A point $R$ on the perpendicular bisector of $PQ$ is at $(' + x + ', ' + y + ')$. $P$ is at $(' + (x + t[0]) + ', ' + (y + t[1]) + ')$. Find the distance $RQ$.', t[2], '$RQ = RP = \\sqrt{' + t[0] + '^2 + ' + t[1] + '^2} = ' + t[2] + '$.'); }),
    T('which-point', 'Which point must the perpendicular bisector of $PQ$ pass through?', 'The midpoint of $PQ$', ['The point $P$', 'The point $Q$', 'The origin'], 'Bisect means it cuts $PQ$ in half.'),
    T('meaning', 'What is special about every point on the perpendicular bisector of $PQ$?', 'It is the same distance from $P$ and $Q$', ['It is halfway from the origin to $P$', 'It is the same distance from both axes', 'It lies on the line $PQ$'], 'That is the link between the construction and coordinates.'),
    T('rule', 'The gradient of $PQ$ is $\\frac{2}{3}$. What is the perpendicular gradient?', '$-\\frac{3}{2}$', ['$\\frac{3}{2}$', '$-\\frac{2}{3}$', '$\\frac{2}{3}$'], 'Flip and change the sign.'),
    T('form', 'Which is $y = \\frac{1}{3}x + 2$ in the form $ax + by + c = 0$ with whole numbers?', '$x - 3y + 6 = 0$', ['$x - 3y + 2 = 0$', '$x + 3y + 6 = 0$', '$3x - y + 6 = 0$'], 'Multiply by $3$: $3y = x + 6$, then move $3y$.')
  ] };

  /* ================= 4-6-T1 ================= */
  var AB = '$A$, $B$ and $C$ are points on a circle with centre $O$. ';
  B['4-6-T1'] = { title: 'Angle at the centre is twice the angle at the circumference', items: [
    G('double', function () { var x = rint(21, 79); return nm(AB + '$C$ is on the major arc. Angle $ACB = ' + x + '^\\circ$. Find angle $AOB$ in degrees.', 2 * x, 'The angle at the centre is twice the angle at the circumference: $2 \\times ' + x + ' = ' + 2 * x + '$.'); }),
    G('halve', function () { var x = rint(21, 79); return nm(AB + '$C$ is on the major arc. Angle $AOB = ' + 2 * x + '^\\circ$. Find angle $ACB$ in degrees.', x, '$' + 2 * x + ' \\div 2 = ' + x + '$ (centre is twice circumference).'); }),
    G('radii', function () { var x = rint(25, 75); return nm(AB + '$C$ is on the major arc. Angle $ACB = ' + x + '^\\circ$. Find angle $OAB$ in degrees.', 90 - x, 'Angle $AOB = ' + 2 * x + '$. $OA = OB$, so angle $OAB = (180 - ' + 2 * x + ') \\div 2 = ' + (90 - x) + '$.'); }),
    G('radii', function () { var y = rint(15, 65); return nm(AB + '$C$ is on the major arc. Angle $OAB = ' + y + '^\\circ$. Find angle $ACB$ in degrees.', 90 - y, 'Angle $AOB = 180 - 2 \\times ' + y + ' = ' + (180 - 2 * y) + '$. Half of it is $' + (90 - y) + '$.'); }),
    G('reflex', function () { var x = rint(100, 150); return nm(AB + '$C$ is on the minor arc $AB$. Angle $ACB = ' + x + '^\\circ$. Find the reflex angle $AOB$ in degrees.', 2 * x, 'The reflex angle at the centre is twice angle $ACB$: $2 \\times ' + x + ' = ' + 2 * x + '$.'); }),
    G('reflex', function () { var o = 2 * rint(40, 80); return nm(AB + '$C$ is on the minor arc $AB$. The obtuse angle $AOB$ is ' + D(o) + '. Find angle $ACB$ in degrees.', (360 - o) / 2, 'Reflex $AOB = 360 - ' + o + ' = ' + (360 - o) + '$. Half of it is $' + (360 - o) / 2 + '$.'); }),
    G('algebra', function () { var k = rint(15, 28); return nm(AB + '$C$ is on the major arc. Angle $ACB = (x + ' + k + ')^\\circ$ and angle $AOB = 3x^\\circ$. Find $x$.', 2 * k, 'Centre is twice circumference: $3x = 2(x + ' + k + ')$, so $x = ' + 2 * k + '$.'); }),
    T('reason', 'Which reason is written correctly?', 'The angle at the centre is twice the angle at the circumference', ['The angle at the centre is half the angle at the circumference', 'Angles in a circle are double', 'The middle angle is bigger'], 'Use the words centre, twice and circumference.'),
    T('which-angle', 'Which angle is at the circumference?', 'An angle with its corner on the edge of the circle', ['An angle with its corner at the centre', 'An angle with its corner outside the circle', 'Any angle smaller than $90^\\circ$'], 'The circumference is the edge.'),
    T('isosceles', 'Why is triangle $AOB$ isosceles when $O$ is the centre and $A$, $B$ are on the circle?', '$OA$ and $OB$ are both radii', ['$AB$ is a diameter', 'All angles are equal', '$AB$ is a tangent'], 'Two radii are equal in length.'),
    T('mistake', 'Angle $ACB = 38^\\circ$ at the circumference. What is angle $AOB$?', '$76^\\circ$', ['$19^\\circ$', '$38^\\circ$', '$142^\\circ$'], 'Double it: the centre angle is the bigger one.')
  ] };
  /* ================= 4-6-T2 ================= */
  var DI = '$AB$ is a diameter of a circle. $C$ is another point on the circle. ';
  var PT = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 12, 15]];
  B['4-6-T2'] = { title: 'Angle in a semicircle is a right angle', items: [
    G('angle', function () { var a = rint(15, 75); return nm(DI + 'Angle $CAB = ' + a + '^\\circ$. Find angle $CBA$ in degrees.', 90 - a, 'Angle $ACB = 90$, so $180 - 90 - ' + a + ' = ' + (90 - a) + '$.'); }),
    G('angle', function () { var k = pick([2, 3, 4, 5]), x = 90 / (k + 1); return nm(DI + 'Angle $CAB = x^\\circ$ and angle $CBA = ' + k + 'x^\\circ$. Find $x$.', x, '$x + ' + k + 'x = 90$, so $x = ' + x + '$.'); }),
    G('radius', function () { var a = rint(20, 70); return nm(DI + '$O$ is the centre. Angle $CAB = ' + a + '^\\circ$. Find angle $OCB$ in degrees.', 90 - a, '$OA = OC$, so angle $OCA = ' + a + '$. Angle $ACB = 90$, so angle $OCB = 90 - ' + a + '$.'); }),
    G('length-hyp', function () { var t = pick(PT); return nm(DI + '$AC = ' + t[0] + '$ cm and $BC = ' + t[1] + '$ cm. Find the length of the diameter $AB$ in cm.', t[2], 'Right angle at $C$: $\\sqrt{' + t[0] + '^2 + ' + t[1] + '^2} = ' + t[2] + '$.'); }),
    G('length-side', function () { var t = pick(PT); return nm(DI + 'The radius is $' + t[2] / 2 + '$ cm and $AC = ' + t[0] + '$ cm. Find $BC$ in cm.', t[1], '$AB = ' + t[2] + '$. Then $\\sqrt{' + t[2] + '^2 - ' + t[0] + '^2} = ' + t[1] + '$.'); }),
    G('trig', function () { var r = rint(4, 12), a = rint(25, 65), v = 2 * r * cosd(a); return n3(DI + 'The radius is $' + r + '$ cm and angle $CAB = ' + a + '^\\circ$. Find $AC$ in cm.', v, '$AB = ' + 2 * r + '$ and angle $C = 90^\\circ$, so $AC = ' + 2 * r + ' \\cos ' + a + '^\\circ$.'); }),
    T('where', '$AB$ is a diameter and $C$ is on the circle. Which angle is $90^\\circ$?', 'Angle $ACB$', ['Angle $CAB$', 'Angle $CBA$', 'No angle'], 'The right angle is at the point on the circle, opposite the diameter.'),
    T('reason', 'Which reason is correct for a $90^\\circ$ angle here?', 'The angle in a semicircle is $90^\\circ$', ['Angles in the same segment are equal', 'Opposite angles of a cyclic quadrilateral add to $180^\\circ$', 'The angle at the centre is twice the angle at the circumference and $O$ is on the edge'], 'Say: angle in a semicircle.'),
    T('diameter', 'What is a diameter?', 'A line from edge to edge through the centre', ['A line from the centre to the edge', 'Any line from edge to edge', 'A line that touches the circle once'], 'It passes through $O$.'),
    T('check', 'The diameter is $10$ cm. Which length is impossible for a chord $AC$ from one end of it?', '$12$ cm', ['$6$ cm', '$8$ cm', '$9.5$ cm'], 'A chord cannot be longer than the diameter.'),
    T('radius', '$OQ = 3$ cm and $OT = 1$ cm, where $T$ is on the radius $OQ$. $QS$ is a diameter through $O$. What is $ST$?', '$4$ cm', ['$2$ cm', '$3$ cm', '$6$ cm'], '$ST = SO + OT = 3 + 1 = 4$.')
  ] };

  /* ================= 4-6-T3 ================= */
  var SG = '$P$, $Q$, $R$ and $S$ are points on a circle. $R$ and $S$ are on the same side of the chord $PQ$. ';
  var X4 = '$A$, $B$, $C$ and $D$ are points in order round a circle. The chords $AC$ and $BD$ cross at $T$. ';
  B['4-6-T3'] = { title: 'Angles in the same segment are equal', items: [
    G('equal', function () { var a = rint(22, 85); return nm(SG + 'Angle $PRQ = ' + a + '^\\circ$. Find angle $PSQ$ in degrees.', a, 'Angles in the same segment are equal, so it is $' + a + '$.'); }),
    G('bow-tie', function () { var x = rint(25, 65); return nm(X4 + 'Angle $ABD = ' + x + '^\\circ$. Find angle $ACD$ in degrees.', x, 'Both look at $A$ and $D$, so they are equal.'); }),
    G('crossing', function () { var x = rint(30, 65), y = rint(30, 65); return nm(X4 + 'Angle $ABD = ' + x + '^\\circ$ and angle $BDC = ' + y + '^\\circ$. Find angle $ATB$ in degrees.', 180 - x - y, 'Angle $BAC = ' + y + '$ (same segment). In triangle $ATB$: $180 - ' + x + ' - ' + y + ' = ' + (180 - x - y) + '$.'); }),
    G('crossing', function () { var x = rint(30, 65), y = rint(30, 65); return nm(X4 + 'Angle $ACD = ' + x + '^\\circ$ and angle $BAC = ' + y + '^\\circ$. Find angle $ATD$ in degrees.', x + y, 'Angle $ABD = ' + x + '$ (same segment). Angle $ATB = ' + (180 - x - y) + '$, so on the straight line angle $ATD = ' + (x + y) + '$.'); }),
    G('algebra', function () { var x = rint(12, 30), c = rint(4, 25); return nm(SG + 'Angle $PRQ = (2x + ' + c + ')^\\circ$ and angle $PSQ = (3x' + sg(c - x) + ')^\\circ$. Find $x$.', x, 'The angles are equal: $2x + ' + c + ' = 3x' + sg(c - x) + '$, so $x = ' + x + '$.'); }),
    G('centre-link', function () { var a = rint(22, 80); return nm(SG + '$O$ is the centre, on the same side of $PQ$ as $R$. Angle $POQ = ' + 2 * a + '^\\circ$. Find angle $PSQ$ in degrees.', a, 'Angle at the circumference is half the angle at the centre: $' + a + '$.'); }),
    T('which', X4 + 'Which angle must be equal to angle $DAC$?', 'Angle $DBC$', ['Angle $ADB$', 'Angle $BAC$', 'Angle $ACB$'], 'Angle $DAC$ and angle $DBC$ both look at $D$ and $C$.'),
    T('reason', 'Which reason is correct for two equal angles at the edge standing on the same chord?', 'Angles in the same segment are equal', ['Alternate angles are equal', 'Vertically opposite angles are equal', 'The angle in a semicircle is $90^\\circ$'], 'Write the circle reason.'),
    T('check', 'How do you check that two angles at the edge are equal?', 'Both arms of each angle end at the same two points', ['They look the same size in the picture', 'They are both near the top', 'They share one arm only'], 'Trace both arms to the edge.'),
    T('centre', 'Chords cross at $T$. The angle at $T$ is $75^\\circ$ and the edge angle on the same arc is $41^\\circ$. Is $T$ the centre?', 'No, because $75$ is not $2 \\times 41$', ['Yes, because $75$ is bigger than $41$', 'Yes, because the chords cross', 'No, because $75$ is less than $90$'], 'At the centre the angle would be $82^\\circ$.'),
    G('triangles', function () { var x = rint(30, 60), t = rint(70, 100); return nm(X4 + 'Angle $ATB = ' + t + '^\\circ$ and angle $ACD = ' + x + '^\\circ$. Find angle $BAC$ in degrees.', 180 - t - x, 'Angle $ABD = ' + x + '$ (same segment). Then $180 - ' + t + ' - ' + x + ' = ' + (180 - t - x) + '$.'); })
  ] };

  /* ================= 4-6-T4 ================= */
  var CQ = '$ABCD$ is a quadrilateral with all four corners on a circle. ';
  B['4-6-T4'] = { title: 'Cyclic quadrilateral - opposite angles add to 180', items: [
    G('opposite', function () { var a = rint(55, 130); return nm(CQ + 'Angle $BCD = ' + a + '^\\circ$. Find angle $BAD$ in degrees.', 180 - a, 'Opposite angles add to $180$: $180 - ' + a + ' = ' + (180 - a) + '$.'); }),
    G('opposite', function () { var a = rint(55, 130); return nm(CQ + 'Angle $ABC = ' + a + '^\\circ$. Find angle $ADC$ in degrees.', 180 - a, '$180 - ' + a + ' = ' + (180 - a) + '$.'); }),
    G('exterior', function () { var a = rint(55, 130); return nm(CQ + '$AB$ is extended past $B$ to $E$. Angle $ADC = ' + a + '^\\circ$. Find angle $CBE$ in degrees.', a, 'Angle $ABC = ' + (180 - a) + '$, so angle $CBE = 180 - ' + (180 - a) + ' = ' + a + '$.'); }),
    G('centre', function () { var c = rint(95, 140), a = 180 - c; return nm(CQ + '$O$ is the centre and angle $BCD = ' + c + '^\\circ$. Find the obtuse angle $BOD$ in degrees.', 2 * a, 'Angle $BAD = ' + a + '$. Angle $BOD = 2 \\times ' + a + ' = ' + 2 * a + '$.'); }),
    G('centre', function () { var a = rint(40, 80); return nm(CQ + '$O$ is the centre and the obtuse angle $BOD = ' + 2 * a + '^\\circ$. $A$ is on the major arc. Find angle $BCD$ in degrees.', 180 - a, 'Angle $BAD = ' + a + '$, so angle $BCD = 180 - ' + a + ' = ' + (180 - a) + '$.'); }),
    G('algebra', function () { var x = rint(25, 45), k = rint(2, 3), c = 180 - (k + 1) * x; return nm(CQ + 'Angle $A = x^\\circ$ and angle $C = (' + k + 'x' + sg(c) + ')^\\circ$. Find $x$.', x, '$x + ' + k + 'x' + sg(c) + ' = 180$, so $x = ' + x + '$.'); }),
    T('which', CQ + 'Which pair of angles adds to $180^\\circ$?', '$A$ and $C$', ['$A$ and $B$ always', '$A$ and the angle $BOD$', 'All four angles'], '$A$ and $C$ face each other.'),
    T('cyclic', 'When is a quadrilateral cyclic?', 'When all four corners are on the circle', ['When one corner is at the centre', 'When all four sides touch the circle once', 'When it has two parallel sides'], 'All four corners must be on the edge.'),
    T('not-cyclic', '$O$ is the centre and $A$, $B$, $D$ are on the circle. Can you use the $180^\\circ$ rule in quadrilateral $AOBD$?', 'No, because $O$ is not on the circle', ['Yes, because it has four sides', 'Yes, because $OA = OB$', 'No, because it has four angles'], 'All four corners must be on the circle.'),
    T('reason', 'Which reason is written correctly?', 'Opposite angles of a cyclic quadrilateral add up to $180^\\circ$', ['Angles in a quadrilateral add up to $180^\\circ$', 'Next-door angles in a circle add up to $180^\\circ$', 'Opposite angles in a circle are equal'], 'Say cyclic quadrilateral and opposite.'),
    G('all-four', function () { var a = rint(60, 85), b = rint(92, 120); return mc(CQ + 'Angle $A = ' + a + '^\\circ$ and angle $B = ' + b + '^\\circ$. What are angles $C$ and $D$?', M('C = ' + (180 - a) + '^\\circ, D = ' + (180 - b) + '^\\circ'), [M('C = ' + (180 - b) + '^\\circ, D = ' + (180 - a) + '^\\circ'), M('C = ' + (180 - a) + '^\\circ, D = ' + b + '^\\circ'), M('C = ' + a + '^\\circ, D = ' + (180 - b) + '^\\circ'), M('C = ' + a + '^\\circ, D = ' + b + '^\\circ'), M('C = ' + (360 - a - b) / 2 + '^\\circ, D = ' + (360 - a - b) / 2 + '^\\circ')], '$C$ is opposite $A$ and $D$ is opposite $B$.'); })
  ] };
})();
