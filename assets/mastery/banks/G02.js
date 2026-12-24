/* Group G02 mastery bank: 1.5 sets (T7-T10), 1.6 percentages, 1.7 ratio and proportion. Original questions, not copied from past papers. */
(function () {
  'use strict';
  var B = window.MASTERY_BANKS = window.MASTERY_BANKS || {};
  var R = window.Mastery;
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function rint(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rint(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function clean(x) { return R.roundDp(x, 6); }
  function commas(s) { var p = String(s).split('.'); if (p[0].length > 3) p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return p.join('.'); }
  function t(x) { return commas(clean(x)); }                                   /* plain text number */
  function m(x) { return t(x).replace(/,/g, '{,}'); }                          /* number inside maths */
  function cash(x) { x = R.roundDp(x, 2); return commas(x === Math.round(x) ? String(x) : x.toFixed(2)); }
  function gbp(x) { return '£' + cash(x); }
  function mcash(x) { return cash(x).replace(/,/g, '{,}'); }               /* money inside maths */
  function list(a) { return a.join(', '); }
  function set(a) { return '$\\{' + a.join(', ') + '\\}$'; }
  function range(lo, hi) { var a = []; for (var i = lo; i <= hi; i++) a.push(i); return a; }
  function frac(n, d) { var g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? '$' + n + '$' : '$\\frac{' + n + '}{' + d + '}$'; }

  function G(skill, fn) {
    return { skill: skill, gen: function () { var q = fn(); q.why = q.why.replace(/(^|[^\d.,}])1 parts/g, '$11 part'); return q; } };
  }
  function num(q, answer, why, extra) {
    var o = { kind: 'num', q: q, answer: clean(answer), tol: 1e-9, why: why }, k;
    for (k in (extra || {})) o[k] = extra[k];
    return o;
  }
  function money(q, answer, why) {
    answer = R.roundDp(answer, 2);
    return num(q, answer, why, { tol: 0.005, unit: 'pounds', display: '£' + (answer === Math.round(answer) ? String(answer) : answer.toFixed(2)) });
  }
  /* right answer first; wrong answers are candidates, the first three different ones are used */
  function mcq(q, right, wrongs, why) {
    var opts = [right], i;
    for (i = 0; i < wrongs.length && opts.length < 4; i++) if (opts.indexOf(wrongs[i]) < 0) opts.push(wrongs[i]);
    return { kind: 'mcq', q: q, options: opts, answer: 0, why: why };
  }
  /* probability options: all with different values */
  function prob(q, n, d, others, why) {
    var seen = [n / d], wrong = [], i, v;
    var cand = others.concat([[d - n, d], [n + 1, d], [n, d + n], [n + 2, d], [1, d], [d - 1, d]]);
    for (i = 0; i < cand.length && wrong.length < 3; i++) {
      if (cand[i][1] <= 0 || cand[i][0] <= 0) continue;
      v = cand[i][0] / cand[i][1];
      if (v > 1 || seen.some(function (s) { return Math.abs(s - v) < 1e-9; })) continue;
      seen.push(v); wrong.push(frac(cand[i][0], cand[i][1]));
    }
    return mcq(q, frac(n, d), wrong, why);
  }

  /* ---------------- 1.5 sets ---------------- */
  function venn() {
    var both = rint(3, 9), a = rint(5, 15), b = rint(4, 14), out = rint(2, 10);
    return { x: both, a: a, b: b, o: out, nA: a + both, nB: b + both, U: a + both + b, T: a + both + b + out };
  }
  B['1-5-T7'] = { title: 'Calculations with n(A)', items: [
    G('overlap', function () { var v = venn(); return num('$n(A) = ' + v.nA + '$, $n(B) = ' + v.nB + '$ and $n(A \\cup B) = ' + v.U + '$. Find $n(A \\cap B)$.', v.x, '$n(A \\cap B) = ' + v.nA + ' + ' + v.nB + ' - ' + v.U + ' = ' + v.x + '$.'); }),
    G('overlap', function () { var v = venn(); return num('$n(\\mathcal{E}) = ' + v.T + '$. $n(A) = ' + v.nA + '$. $n(B) = ' + v.nB + '$. There are ' + v.o + ' members in neither $A$ nor $B$. Find $n(A \\cap B)$.', v.x, 'The union is $' + v.T + ' - ' + v.o + ' = ' + v.U + '$. Then $' + v.nA + ' + ' + v.nB + ' - ' + v.U + ' = ' + v.x + '$.'); }),
    G('union', function () { var v = venn(); return num('$n(A) = ' + v.nA + '$, $n(B) = ' + v.nB + '$ and $n(A \\cap B) = ' + v.x + '$. Find $n(A \\cup B)$.', v.U, 'Count the overlap only once: $' + v.nA + ' + ' + v.nB + ' - ' + v.x + ' = ' + v.U + '$.'); }),
    G('only-region', function () { var v = venn(); return num('$n(A) = ' + v.nA + '$ and $n(A \\cap B) = ' + v.x + '$. How many members are in $A$ but not in $B$?', v.a, '$n(A)$ includes the overlap, so $A$ only is $' + v.nA + ' - ' + v.x + ' = ' + v.a + '$.'); }),
    G('only-region', function () { var v = venn(); return num('$n(A \\cup B) = ' + v.U + '$ and $n(A) = ' + v.nA + '$. How many members are in $B$ but not in $A$?', v.b, '$B$ only is the union take away all of $A$: $' + v.U + ' - ' + v.nA + ' = ' + v.b + '$.'); }),
    G('outside', function () { var v = venn(); return num('$n(\\mathcal{E}) = ' + v.T + '$, $n(A) = ' + v.nA + '$, $n(B) = ' + v.nB + '$ and $n(A \\cap B) = ' + v.x + '$. How many members are in neither $A$ nor $B$?', v.o, 'The union is $' + v.nA + ' + ' + v.nB + ' - ' + v.x + ' = ' + v.U + '$. Outside is $' + v.T + ' - ' + v.U + ' = ' + v.o + '$.'); }),
    G('complement', function () { var v = venn(); return num('$n(\\mathcal{E}) = ' + v.T + '$ and $n(B) = ' + v.nB + '$. Find $n(B\')$.', v.T - v.nB, '$B\'$ is everything not in $B$: $' + v.T + ' - ' + v.nB + ' = ' + (v.T - v.nB) + '$.'); }),
    G('complement', function () { var v = venn(); return num('$n(\\mathcal{E}) = ' + v.T + '$, $n(A) = ' + v.nA + '$, $n(B) = ' + v.nB + '$, $n(A \\cap B) = ' + v.x + '$. Find $n(A \\cap B\')$.', v.a, '$A \\cap B\'$ means in $A$ and not in $B$: $' + v.nA + ' - ' + v.x + ' = ' + v.a + '$.'); }),
    G('words', function () { var v = venn(); return num('In a class of ' + v.T + ' students, ' + v.nA + ' play football, ' + v.nB + ' play cricket and ' + v.o + ' play neither. How many play both?', v.x, '$' + v.T + ' - ' + v.o + ' = ' + v.U + '$ play at least one. Then $' + v.nA + ' + ' + v.nB + ' - ' + v.U + ' = ' + v.x + '$.'); }),
    G('probability', function () { var v = venn(); return prob('$n(\\mathcal{E}) = ' + v.T + '$, $n(A) = ' + v.nA + '$, $n(A \\cap B) = ' + v.x + '$. One member of $\\mathcal{E}$ is picked at random. Find the probability that it is in $A$ but not in $B$.', v.a, v.T, [[v.nA, v.T], [v.a, v.nA], [v.x, v.T]], '$A$ only has $' + v.nA + ' - ' + v.x + ' = ' + v.a + '$ members, out of ' + v.T + ' altogether.'); }),
    G('probability', function () { var v = venn(); return prob('$n(\\mathcal{E}) = ' + v.T + '$ and $n(B) = ' + v.nB + '$. One member of $\\mathcal{E}$ is picked at random. Find the probability that it is in $B\'$.', v.T - v.nB, v.T, [[v.nB, v.T], [v.T - v.nB, v.nB], [v.o, v.T]], '$B\'$ has $' + v.T + ' - ' + v.nB + ' = ' + (v.T - v.nB) + '$ members, out of ' + v.T + '.'); })
  ] };

  function ineq() {
    var N = pick([15, 18, 20]), a = rint(8, 11), b = rint(3, 5);
    var strictA = pick([true, false]), strictB = pick([true, false]);
    var U = range(1, N);
    var A = U.filter(function (x) { return strictA ? x < a : x <= a; });
    var Bs = U.filter(function (x) { return strictB ? x > b : x >= b; });
    return { N: N, a: a, b: b, U: U, A: A, B: Bs,
      uText: '$\\mathcal{E} = \\{$integers from $1$ to $' + N + '\\}$. ',
      aText: '$A = \\{x : x ' + (strictA ? '\\lt' : '\\leqslant') + ' ' + a + '\\}$',
      bText: '$B = \\{x : x ' + (strictB ? '\\gt' : '\\geqslant') + ' ' + b + '\\}$' };
  }
  function both(p) { return p.A.filter(function (x) { return p.B.indexOf(x) >= 0; }); }
  B['1-5-T8'] = { title: 'Sets defined by inequalities', items: [
    G('list', function () { var n = rint(5, 12), r = range(1, n - 1); return mcq('$A = \\{x : x$ is a positive integer and $x \\lt ' + n + '\\}$. Which is the list of members of $A$?', set(r), [set(range(1, n)), set(range(0, n - 1)), set(range(0, n))], '$\\lt$ leaves out ' + n + ', and positive integers start at 1.'); }),
    G('list', function () { var a = rint(2, 6), b = a + rint(3, 5); return mcq('$B = \\{x : x$ is an integer and $' + a + ' \\leqslant x \\lt ' + b + '\\}$. Which is the list of members of $B$?', set(range(a, b - 1)), [set(range(a + 1, b - 1)), set(range(a, b)), set(range(a + 1, b))], '$\\leqslant$ keeps ' + a + '. $\\lt$ leaves out ' + b + '.'); }),
    G('count', function () { var a = rint(-4, 2), b = a + rint(5, 10); return num('$C = \\{x : x$ is an integer and $' + a + ' \\lt x \\leqslant ' + b + '\\}$. Find $n(C)$.', b - a, 'The members run from ' + (a + 1) + ' to ' + b + '. That is ' + (b - a) + ' numbers.'); }),
    G('count', function () { var p = ineq(); return num(p.uText + p.aText + '. Find $n(A)$.', p.A.length, '$A = \\{' + list(p.A) + '\\}$, which has ' + p.A.length + ' members.'); }),
    G('intersection', function () { var p = ineq(), x = both(p); return mcq(p.uText + p.aText + ' and ' + p.bText + '. List $A \\cap B$.', set(x), [set(range(x[0] - 1, x[x.length - 1])), set(range(x[0], x[x.length - 1] + 1)), set(range(x[0] - 1, x[x.length - 1] + 1)), set(x.slice(1))], 'Keep only the numbers in both lists: $' + list(x) + '$.'); }),
    G('intersection', function () { var p = ineq(), x = both(p); return num(p.uText + p.aText + ' and ' + p.bText + '. Find $n(A \\cap B)$.', x.length, '$A \\cap B = \\{' + list(x) + '\\}$, so there are ' + x.length + '.'); }),
    G('complement', function () { var p = ineq(); return num(p.uText + p.aText + '. Find $n(A\')$.', p.N - p.A.length, '$A\'$ is everything in $\\mathcal{E}$ not in $A$: $' + p.N + ' - ' + p.A.length + ' = ' + (p.N - p.A.length) + '$.'); }),
    G('complement', function () { var p = ineq(), c = p.U.filter(function (x) { return p.B.indexOf(x) < 0; }), last = c[c.length - 1]; return mcq(p.uText + p.bText + '. List $B\'$.', set(c), [set(range(1, last + 1)), set(c.slice(0, -1)), set(range(0, last))], '$B\'$ is every number in $\\mathcal{E}$ that is not in $B$.'); }),
    G('subset', function () { var n = pick([12, 14, 16, 18]), k = 3; var good = shuf(range(1, (n - 2) / 2).map(function (i) { return 2 * i; })).slice(0, k).sort(function (a, b) { return a - b; }); return mcq('$A = \\{x : x$ is an integer and $1 \\leqslant x \\lt ' + n + '\\}$. $C \\subset A$, $n(C) = 3$ and every member of $C$ is even. Which could be $C$?', set(good), [set([good[0], good[1], n]), set([good[0], good[1], good[1] + 1]), set([good[0], good[1]]), set([good[0], good[1], n + 2])], 'All three members must be even, must be in $A$, and $A$ does not contain ' + n + ' or more.'); }),
    G('union', function () { var a = rint(3, 6), b = rint(12, 16), N = 20; var n = (a - 1) + (N - b + 1); return num('$\\mathcal{E} = \\{$integers from 1 to 20$\\}$. $P = \\{x : x \\lt ' + a + '\\}$ and $Q = \\{x : x \\geqslant ' + b + '\\}$. Find $n(P \\cup Q)$.', n, '$P$ has ' + (a - 1) + ' members and $Q$ has ' + (N - b + 1) + '. They do not overlap, so the total is ' + n + '.'); }),
    G('endpoint', function () { var n = rint(8, 20), s = pick([['\\lt', false], ['\\leqslant', true]]); return mcq('$A = \\{x : x ' + s[0] + ' ' + n + '\\}$ and $x$ is an integer. What is the largest member of $A$?', '$' + (s[1] ? n : n - 1) + '$', ['$' + (s[1] ? n - 1 : n) + '$', '$' + (n + 1) + '$', '$' + (n - 2) + '$'], s[1] ? '$\\leqslant$ keeps the end number.' : '$\\lt$ leaves the end number out.'); })
  ] };

  function justify(q, yes, right, wrongs, why) {
    var y = yes ? 'Yes' : 'No', n = yes ? 'No' : 'Yes';
    return mcq(q, y + ', because ' + right, [y + ', because ' + wrongs[0], n + ', because ' + wrongs[1], n + ', because ' + wrongs[2]], why);
  }
  B['1-5-T9'] = { title: 'Explain or justify a statement about sets', items: [
    G('universal', function () { var N = pick([15, 19, 25]), k = N + pick([1, 3, 5, 7]), e = k % 2 === 0 ? k : k + 1; return justify('$\\mathcal{E} = \\{$integers from 1 to ' + N + '$\\}$ and $A = \\{$even numbers$\\}$. Is it true that $' + e + ' \\in A$?', false, e + ' is not in $\\mathcal{E}$.', [e + ' is not even.', e + ' is even.', 'every even number is in $A$.'], 'A member of $A$ must first be in $\\mathcal{E}$, which stops at ' + N + '.'); }),
    G('universal', function () { var k = rint(11, 19); return mcq('$\\mathcal{E} = \\{$integers from 1 to 10$\\}$. Sara says $' + k + ' \\in B\'$, because ' + k + ' is not in $B$. Why is she wrong?', k + ' is not in $\\mathcal{E}$.', ['$B\'$ has no members.', k + ' is in $B$.', 'She must write $' + k + ' \\subset B\'$.'], '$B\'$ only contains members of $\\mathcal{E}$ that are not in $B$.'); }),
    G('member', function () { var k = rint(3, 7), a = k * rint(3, 6); return justify('$M = \\{$multiples of ' + k + '$\\}$. Is it true that $' + a + ' \\in M$?', true, '$' + a + ' = ' + k + ' \\times ' + (a / k) + '$.', [a + ' is bigger than ' + k + '.', a + ' is not in the list.', 'multiples must be smaller than ' + k + '.'], 'The reason is a fact about the member: ' + a + ' is in the ' + k + ' times table.'); }),
    G('member', function () { var k = rint(3, 7), a = k * rint(3, 6) + rint(1, k - 1); return justify('$M = \\{$multiples of ' + k + '$\\}$. Is it true that $' + a + ' \\in M$?', false, a + ' is not in the ' + k + ' times table.', [a + ' is too big to be in a set.', a + ' is in the ' + k + ' times table.', 'every number is in $M$.'], 'Dividing ' + a + ' by ' + k + ' leaves a remainder.'); }),
    G('disjoint', function () { var x = rint(5, 9); return justify('$P = \\{2, ' + x + ', 11\\}$ and $Q = \\{4, ' + x + ', 13\\}$. Is it true that $P \\cap Q = \\varnothing$?', false, x + ' is in both $P$ and $Q$.', ['the sets are different.', 'the sets have no common member.', 'both sets have three members.'], '$\\varnothing$ means empty. One shared member, ' + x + ', is enough to show the overlap is not empty.'); }),
    G('disjoint', function () { var N = rint(15, 30); return justify('$\\mathcal{E} = \\{$integers from 1 to ' + N + '$\\}$, $E = \\{$even numbers$\\}$, $O = \\{$odd numbers$\\}$. Is it true that $E \\cap O = \\varnothing$?', true, 'no number is both even and odd.', ['both sets are in $\\mathcal{E}$.', '2 is in both sets.', 'both sets have members.'], 'The intersection is empty because no member can be in both sets.'); }),
    G('subset', function () { var k = rint(2, 5); return justify('$A = \\{$multiples of ' + (2 * k) + '$\\}$ and $B = \\{$multiples of ' + k + '$\\}$. Is it true that $A \\subset B$?', true, 'every multiple of ' + (2 * k) + ' is also a multiple of ' + k + '.', [(2 * k) + ' is bigger than ' + k + '.', k + ' is not in $A$.', 'bigger numbers cannot be in $B$.'], '$A \\subset B$ means every member of $A$ is in $B$.'); }),
    G('subset', function () { var a = rint(2, 5); return justify('$C = \\{' + a + ', ' + (a + 3) + ', ' + (a + 5) + '\\}$ and $D = \\{' + a + ', ' + (a + 3) + ', ' + (a + 7) + '\\}$. Is it true that $C \\subset D$?', false, (a + 5) + ' is in $C$ but not in $D$.', ['$C$ and $D$ have three members.', (a + 7) + ' is in both sets.', a + ' is in both sets.'], 'One member of $C$ missing from $D$ is enough.'); }),
    G('reason', function () { var k = rint(21, 29); return mcq('$\\mathcal{E} = \\{$integers from 1 to 20$\\}$. The question says: explain why ' + k + ' is not in $A$. Which answer gets the mark?', k + ' is not in $\\mathcal{E}$, because $\\mathcal{E}$ stops at 20.', ['Because it is not.', 'No.', '$A$ is a set.'], 'The reason must name the number and the set that settles it.'); }),
    G('reason', function () { var p = pick([2, 3, 5, 7, 11, 13]); return mcq('$A = \\{$prime numbers$\\}$ and $B = \\{$multiples of ' + p + '$\\}$. Ali says $A \\cap B = \\varnothing$. Which reply is correct?', 'He is wrong, because ' + p + ' is in both sets.', ['He is right, because primes are never multiples.', 'He is right, because ' + p + ' is not prime.', 'He is wrong, because ' + (2 * p) + ' is prime.'], p + ' is prime and it is also $1 \\times ' + p + '$, a multiple of ' + p + '.'); }),
    G('member', function () { var a = rint(8, 15); return justify('$A = \\{x : x$ is an integer and $x \\lt ' + a + '\\}$. Is it true that $' + a + ' \\in A$?', false, '$\\lt$ means ' + a + ' is left out.', [a + ' is not an integer.', a + ' is the end number, so it is in.', 'all integers are in $A$.'], 'Strictly less than does not include the end number.'); })
  ] };

  function ctx(v) { return 'A Venn diagram has sets $A$ and $B$. It shows ' + v.a + ' items in $A$ only, ' + v.x + ' in the overlap, ' + v.b + ' in $B$ only and ' + v.o + ' outside both circles. One item is picked at random. '; }
  function vp(skill, words, f) {
    return G(skill, function () {
      var v = venn(), n = f(v);
      return prob(ctx(v) + 'Find the probability that it is ' + words + '.', n, v.T, [[n, v.U], [v.nA, v.T], [n, v.T - n], [v.a, v.T], [v.x, v.T]], 'The region has ' + n + ' items. The whole diagram has $' + v.a + ' + ' + v.x + ' + ' + v.b + ' + ' + v.o + ' = ' + v.T + '$.');
    });
  }
  B['1-5-T10'] = { title: 'Probability from a Venn diagram', items: [
    vp('overlap', 'in $A \\cap B$', function (v) { return v.x; }),
    vp('union', 'in $A \\cup B$', function (v) { return v.U; }),
    vp('only', 'in $A$ but not in $B$', function (v) { return v.a; }),
    vp('only', 'in $B$ but not in $A$', function (v) { return v.b; }),
    vp('complement', 'in $B\'$', function (v) { return v.a + v.o; }),
    vp('complement', 'in $A\'$', function (v) { return v.b + v.o; }),
    vp('neither', 'in neither $A$ nor $B$', function (v) { return v.o; }),
    vp('whole-set', 'in $A$', function (v) { return v.nA; }),
    G('total', function () { var v = venn(); return num(ctx(v) + 'What number goes on the bottom of any probability here, before cancelling?', v.T, 'Count every region, also the outside: ' + v.T + '.'); }),
    G('given-set', function () { var v = venn(); return prob(ctx(v).replace('One item is picked at random. ', 'One item is picked at random from set $A$ only. ') + 'Find the probability that it is also in $B$.', v.x, v.nA, [[v.x, v.T], [v.x, v.nB], [v.a, v.nA]], 'The pick is from $A$, so the bottom is $' + v.a + ' + ' + v.x + ' = ' + v.nA + '$.'); }),
    G('numbers', function () { var N = pick([12, 15, 20]), k = pick([3, 4]); var U = range(1, N), ev = U.filter(function (x) { return x % 2 === 0; }), mk = U.filter(function (x) { return x % k === 0; }); var only = ev.filter(function (x) { return x % k !== 0; }).length; return prob('$\\mathcal{E} = \\{$integers from 1 to ' + N + '$\\}$, $A = \\{$even numbers$\\}$, $B = \\{$multiples of ' + k + '$\\}$. A number is picked at random from $\\mathcal{E}$. Find the probability that it is in $A$ but not in $B$.', only, N, [[ev.length, N], [only, ev.length], [mk.length, N]], only + ' even numbers are not multiples of ' + k + ', out of ' + N + ' numbers.'); })
  ] };

  /* ---------------- 1.6 percentages ---------------- */
  function chg(skill, dir) {
    return G(skill, function () {
      var P = rint(3, 90) * 100, r = rint(3, 45), ans = P * (100 + dir * r) / 100;
      var thing = dir > 0 ? pick(['The number of visitors to a park was ', 'A school had a number of books: ', 'A town had a population of ']) : pick(['A shop sold a number of loaves last week: ', 'A tank held this many litres: ', 'A club had this many members: ']);
      return num(thing + t(P) + '. It ' + (dir > 0 ? 'increases' : 'decreases') + ' by ' + r + '%. Find the new number.', ans, 'Multiply by ' + t((100 + dir * r) / 100) + ': $' + m(P) + ' \\times ' + t((100 + dir * r) / 100) + ' = ' + m(ans) + '$.');
    });
  }
  B['1-6-T1'] = { title: 'Increase or decrease an amount by a percentage', items: [
    chg('increase', 1), chg('increase', 1), chg('decrease', -1), chg('decrease', -1),
    G('multiplier', function () { var r = pick([3, 4, 5, 6, 7, 8, 9]); return mcq('Which number do you multiply by to increase an amount by ' + r + '%?', '$1.0' + r + '$', ['$1.' + r + '$', '$0.0' + r + '$', '$0.9' + r + '$'], '$100 + ' + r + ' = ' + (100 + r) + '$, then divide by 100.'); }),
    G('multiplier', function () { var r = rint(11, 39); return mcq('Which number do you multiply by to decrease an amount by ' + r + '%?', '$' + t((100 - r) / 100) + '$', ['$' + t(r / 100) + '$', '$' + t((100 + r) / 100) + '$', '$' + t(1 - r / 1000) + '$'], '$100 - ' + r + ' = ' + (100 - r) + '$, then divide by 100.'); }),
    G('money', function () { var P = rint(200, 900), r = pick([4, 6, 12, 15, 18]), a = P * (100 + r) / 100; return money('A rent of ' + gbp(P) + ' goes up by ' + r + '%. Find the new rent.', a, '$' + P + ' \\times ' + t(1 + r / 100) + ' = ' + mcash(a) + '$.'); }),
    G('decimal-percent', function () { var P = rint(2, 40) * 1000, r = pick([2.5, 3.5, 4.2, 7.5, 1.8]), a = clean(P * (1 + r / 100)); return num('Increase ' + t(P) + ' by ' + r + '%.', a, '$' + m(P) + ' \\times ' + t(1 + r / 100) + ' = ' + m(a) + '$.'); }),
    G('more-less', function () { var P = rint(12, 60) * 100, r = pick([5, 7, 9, 11, 15]), more = pick([true, false]), a = P * (100 + (more ? r : -r)) / 100; return num('On Monday Hana walks ' + t(P) + ' steps. On Tuesday she walks ' + r + '% ' + (more ? 'more' : 'fewer') + ' steps. How many steps does she walk on Tuesday?', a, '$' + m(P) + ' \\times ' + t((100 + (more ? r : -r)) / 100) + ' = ' + m(a) + '$.'); }),
    G('spot-error', function () { var P = rint(2, 9) * 100, r = pick([10, 20, 30]), e = P * r / 100; return mcq('Increase ' + P + ' by ' + r + '%. Omar writes ' + e + '. What did he do wrong?', 'He found only the extra amount. He must add it to ' + P + '.', ['He should divide ' + P + ' by ' + r + '.', 'He should subtract ' + e + ' from ' + P + '.', 'Nothing is wrong.'], 'The new amount is $' + P + ' + ' + e + ' = ' + (P + e) + '$.'); })
  ] };

  function sale(skill, things) {
    return G(skill, function () {
      var P = rint(4, 150) * 10, r = pick([5, 10, 15, 20, 25, 30, 35, 40, 45]), a = P * (100 - r) / 100;
      return money('A ' + pick(things) + ' costs ' + gbp(P) + '. In a sale the price is reduced by ' + r + '%. Find the sale price.', a, '$' + P + ' \\times ' + t((100 - r) / 100) + ' = ' + mcash(a) + '$.');
    });
  }
  B['1-6-T2'] = { title: 'Sale price - reduce by a percentage', items: [
    sale('sale-price', ['coat', 'bicycle', 'table']), sale('sale-price', ['phone', 'camera', 'sofa']), sale('sale-price', ['watch', 'bag', 'desk']),
    G('saving', function () { var P = rint(4, 90) * 10, r = pick([15, 20, 35, 40]), a = P * r / 100; return money('A game costs ' + gbp(P) + '. It has ' + r + '% off. How much money do you save?', a, '$' + P + ' \\times ' + t(r / 100) + ' = ' + mcash(a) + '$.'); }),
    G('multiplier', function () { var r = pick([12, 15, 18, 24, 32, 35]); return mcq('A price is reduced by ' + r + '%. Which calculation gives the sale price of a ' + gbp(1200) + ' item?', '$1200 \\times ' + t((100 - r) / 100) + '$', ['$1200 \\times ' + t(r / 100) + '$', '$1200 \\times ' + t((100 + r) / 100) + '$', '$1200 - ' + r + '$'], 'You still pay $' + (100 - r) + '\\%$ of the price.'); }),
    G('multiple', function () { var P = rint(3, 12) * 5, r = pick([10, 20, 40]), k = rint(3, 6), a = k * P * (100 - r) / 100; return money('One shirt costs ' + gbp(P) + '. All shirts have ' + r + '% off. Find the total sale price of ' + k + ' shirts.', a, 'One shirt is $' + P + ' \\times ' + t((100 - r) / 100) + '$. Then multiply by ' + k + ' to get ' + cash(a) + '.'); }),
    G('pence', function () { var P = rint(20, 90) + 0.4, r = pick([5, 15, 25]), a = R.roundDp(P * (100 - r) / 100, 2); return money('A ticket costs ' + gbp(P) + '. It is reduced by ' + r + '%. Find the new price. Give it to 2 decimal places.', a, '$' + P.toFixed(2) + ' \\times ' + t((100 - r) / 100) + '$, rounded to ' + a.toFixed(2) + '.'); }),
    G('compare', function () { var P = rint(5, 30) * 20, r = pick([20, 30]), off = P * r / 100 + pick([-10, -5, 5, 10]); var pa = P * (100 - r) / 100, pb = P - off; return money('A TV costs ' + gbp(P) + '. Shop A takes ' + r + '% off. Shop B takes ' + gbp(off) + ' off. Find the lower sale price.', Math.min(pa, pb), 'Shop A: ' + gbp(pa) + '. Shop B: ' + gbp(pb) + '.'); }),
    G('spot-error', function () { var P = rint(3, 20) * 100, r = pick([15, 25, 35]), s = P * r / 100; return mcq('A ' + gbp(P) + ' item has ' + r + '% off. Lina writes that the sale price is ' + gbp(s) + '. What is wrong?', gbp(s) + ' is the saving. The sale price is ' + gbp(P - s) + '.', ['The sale price is ' + gbp(P + s) + '.', 'The sale price is ' + gbp(P - r) + '.', 'Nothing is wrong.'], 'Take the saving away from the normal price.'); }),
    G('sale-price', function () { var P = rint(21, 99) * 100, r = pick([3, 7, 12]), a = P * (100 - r) / 100; return money('The normal price of a car is ' + gbp(P) + '. The dealer gives a discount of ' + r + '%. What do you pay?', a, '$' + m(P) + ' \\times ' + t((100 - r) / 100) + ' = ' + m(a) + '$.'); })
  ] };

  function ci(skill, decimals) {
    return G(skill, function () {
      var P = rint(2, 80) * 500, r = decimals ? pick([1.5, 2.4, 3.2, 4.5, 1.8]) : rint(2, 8), n = rint(2, 6), a = R.roundDp(P * Math.pow(1 + r / 100, n), 0);
      return num(gbp(P) + ' is invested at ' + r + '% per year compound interest. Find the total amount after ' + n + ' years. Give your answer to the nearest pound.', a, '$' + m(P) + ' \\times ' + t(1 + r / 100) + '^{' + n + '} = ' + m(a) + '$ to the nearest pound.', { tol: 0.5, unit: 'pounds' });
    });
  }
  B['1-6-T3'] = { title: 'Compound interest - find the final amount', items: [
    ci('whole-rate', false), ci('whole-rate', false), ci('decimal-rate', true), ci('decimal-rate', true), ci('decimal-rate', true),
    G('multiplier', function () { var d = pick([4, 6, 8]); return mcq('The rate is $2.' + d + '\\%$ per year. What is the multiplier for one year?', '$1.02' + d + '$', ['$1.2' + d + '$', '$0.02' + d + '$', '$1.0' + d + '2$'], '$(100 + 2.' + d + ') \\div 100 = 1.02' + d + '$.'); }),
    G('expression', function () { var P = rint(2, 20) * 1000, r = rint(2, 9), n = rint(3, 6); return mcq(gbp(P) + ' earns ' + r + '% compound interest each year. Which gives the total after ' + n + ' years?', '$' + m(P) + ' \\times 1.0' + r + '^{' + n + '}$', ['$' + m(P) + ' \\times 1.0' + r + ' \\times ' + n + '$', '$' + m(P) + ' \\times 1.' + r + '^{' + n + '}$', '$' + m(P) + ' + ' + m(P * r / 100) + ' \\times ' + n + '$'], 'Multiply by $1.0' + r + '$ once for each year, so use the power ' + n + '.'); }),
    G('two-years', function () { var P = rint(2, 90) * 100, r = pick([5, 10, 20]), a = P * (100 + r) * (100 + r) / 10000; return money('Put ' + gbp(P) + ' in a bank at ' + r + '% compound interest per year. How much is there after 2 years?', a, '$' + m(P) + ' \\times ' + t(1 + r / 100) + '^2 = ' + m(a) + '$.'); }),
    G('two-rates', function () { var P = rint(2, 40) * 1000, a = rint(3, 6), b = rint(1, 2), v = P * (100 + a) * (100 + b) / 10000; return money(gbp(P) + ' is invested. The compound interest rate is ' + a + '% for the first year and ' + b + '% for the second year. Find the total after 2 years.', v, '$' + m(P) + ' \\times 1.0' + a + ' \\times 1.0' + b + ' = ' + m(v) + '$.'); }),
    G('spot-error', function () { var P = rint(2, 9) * 1000; return mcq(gbp(P) + ' is invested at 10% compound interest for 3 years. Ben works out $' + m(P) + ' + 3 \\times ' + m(P / 10) + '$. What is wrong?', 'This is simple interest. He should work out $' + m(P) + ' \\times 1.1^3$.', ['He should work out $' + m(P) + ' \\times 1.1 \\times 3$.', 'He should work out $' + m(P) + ' \\times 0.1^3$.', 'Nothing is wrong.'], 'Compound interest grows on the new amount each year.'); })
  ] };

  function dep(skill, things) {
    return G(skill, function () {
      var P = rint(8, 400) * 500, r = pick([4, 6, 8, 12, 15, 18]), n = rint(2, 5), a = R.roundDp(P * Math.pow(1 - r / 100, n), 0);
      return num('A ' + pick(things) + ' is bought for ' + gbp(P) + '. Its value depreciates by ' + r + '% each year. Find its value after ' + n + ' years, to the nearest pound.', a, '$' + m(P) + ' \\times ' + t((100 - r) / 100) + '^{' + n + '} = ' + m(a) + '$ to the nearest pound.', { tol: 0.5, unit: 'pounds' });
    });
  }
  B['1-6-T4'] = { title: 'Depreciation - find the final value', items: [
    dep('value', ['car', 'van']), dep('value', ['boat', 'tractor']), dep('value', ['machine', 'motorbike']),
    G('dates', function () { var y = rint(2015, 2020), n = rint(2, 4), P = rint(20, 90) * 1000, r = pick([5, 10, 20]), a = R.roundDp(P * Math.pow(1 - r / 100, n), 0); return num('On 1 January ' + y + ' a lorry was worth ' + gbp(P) + '. It depreciates by ' + r + '% each year. Find its value on 1 January ' + (y + n) + ', to the nearest pound.', a, 'There are ' + n + ' years: $' + m(P) + ' \\times ' + t(1 - r / 100) + '^{' + n + '} = ' + m(a) + '$.', { tol: 0.5, unit: 'pounds' }); }),
    G('dates', function () { var y = rint(2012, 2019), n = rint(2, 6); return num('A value falls each year. How many years of depreciation are there from 1 January ' + y + ' to 1 January ' + (y + n) + '?', n, '$' + (y + n) + ' - ' + y + ' = ' + n + '$.', { unit: 'years' }); }),
    G('multiplier', function () { var r = rint(3, 9); return mcq('A value falls by ' + r + '% each year. What is the multiplier for one year?', '$0.' + (100 - r) + '$', ['$1.0' + r + '$', '$0.0' + r + '$', '$0.' + (10 - r) + '$'], '$(100 - ' + r + ') \\div 100 = 0.' + (100 - r) + '$.'); }),
    G('expression', function () { var P = rint(5, 40) * 100, r = pick([12, 15, 25]), n = rint(3, 5); return mcq('A laptop costs ' + gbp(P) + '. It loses ' + r + '% of its value each year. Which gives its value after ' + n + ' years?', '$' + m(P) + ' \\times ' + t(1 - r / 100) + '^{' + n + '}$', ['$' + m(P) + ' \\times ' + t(1 - r / 100) + ' \\times ' + n + '$', '$' + m(P) + ' \\times ' + t(1 + r / 100) + '^{' + n + '}$', '$' + m(P) + ' \\times ' + t(r / 100) + '^{' + n + '}$'], 'Keep $' + (100 - r) + '\\%$ each year, ' + n + ' times.'); }),
    G('loss', function () { var P = rint(2, 40) * 1000, r = pick([10, 20, 30]), v = P * (100 - r) * (100 - r) / 10000; return money('A car costs ' + gbp(P) + '. It depreciates by ' + r + '% each year. How much value does it lose in 2 years?', P - v, 'Value after 2 years is ' + gbp(v) + '. The loss is ' + gbp(P - v) + '.'); }),
    G('value', function () { var P = rint(2, 60) * 1000, a = pick([20, 25, 30]), b = pick([10, 15]), v = P * (100 - a) * (100 - b) / 10000; return money('A car worth ' + gbp(P) + ' loses ' + a + '% in year 1 and ' + b + '% in year 2. Find its value after 2 years.', v, '$' + m(P) + ' \\times ' + t(1 - a / 100) + ' \\times ' + t(1 - b / 100) + ' = ' + m(v) + '$.'); }),
    G('years-needed', function () { var P = rint(2, 9) * 1000, r = pick([10, 15, 20, 25]), n = rint(3, 5), v = P, i, prev = P; for (i = 0; i < n; i++) { prev = v; v = v * (100 - r) / 100; } var lim = Math.floor((v + prev) / 2); return num('A bike is worth ' + gbp(P) + '. It depreciates by ' + r + '% each year. After how many whole years is it first worth less than ' + gbp(lim) + '?', n, 'After ' + (n - 1) + ' years it is ' + gbp(prev) + '. After ' + n + ' years it is ' + gbp(v) + '.', { unit: 'years' }); })
  ] };

  function gro(skill, things) {
    return G(skill, function () {
      var th = pick(things), P = rint(4, 90) * th[1], r = rint(3, 9), n = rint(2, 5), a = R.roundDp(P * Math.pow(1 + r / 100, n), 0);
      return num(th[0] + ' was worth ' + gbp(P) + '. Its value increased by ' + r + '% each year. Find its value after ' + n + ' years, to the nearest pound.', a, '$' + m(P) + ' \\times 1.0' + r + '^{' + n + '} = ' + m(a) + '$ to the nearest pound.', { tol: 0.5, unit: 'pounds' });
    });
  }
  B['1-6-T5'] = { title: 'Growth in value year on year', items: [
    gro('value', [['A painting', 100], ['A clock', 50]]), gro('value', [['A house', 5000], ['A flat', 2000]]), gro('value', [['A gold ring', 20], ['A stamp', 10]]),
    G('multiplier', function () { var r = rint(3, 9); return mcq('A value rises by ' + r + '% each year. What is the multiplier for one year?', '$1.0' + r + '$', ['$1.' + r + '$', '$0.9' + r + '$', '$' + r + '$'], '$(100 + ' + r + ') \\div 100 = 1.0' + r + '$.'); }),
    G('expression', function () { var P = rint(5, 40) * 100, r = rint(4, 9), n = rint(3, 6); return mcq('A vase worth ' + gbp(P) + ' gains ' + r + '% in value each year. Which gives its value after ' + n + ' years?', '$' + m(P) + ' \\times 1.0' + r + '^{' + n + '}$', ['$' + m(P) + ' \\times 1.0' + r + ' \\times ' + n + '$', '$' + m(P) + ' \\times ' + t(1 + r * n / 100) + '$', '$' + m(P) + ' \\times 1.' + r + '^{' + n + '}$'], 'Growth multiplies every year, so use the power ' + n + '.'); }),
    G('gain', function () { var P = rint(2, 90) * 1000, r = pick([5, 10, 20]), v = P * (100 + r) * (100 + r) / 10000; return money('Land worth ' + gbp(P) + ' goes up in value by ' + r + '% each year. By how many pounds does it rise in 2 years?', v - P, 'After 2 years it is ' + gbp(v) + '. The rise is ' + gbp(v - P) + '.'); }),
    G('population', function () { var P = rint(2, 90) * 1000, r = rint(2, 6), n = rint(3, 5), a = R.roundDp(P * Math.pow(1 + r / 100, n), 0); return num('A town has ' + t(P) + ' people. The number grows by ' + r + '% each year. Find the number after ' + n + ' years, to the nearest whole number.', a, '$' + m(P) + ' \\times 1.0' + r + '^{' + n + '} = ' + m(a) + '$ to the nearest whole number.', { tol: 0.5, unit: 'people' }); }),
    G('overall', function () { var r = pick([10, 20, 30]), a = r === 10 ? 33.1 : r === 20 ? 72.8 : 119.7; return num('A value grows by ' + r + '% each year for 3 years. Find the total percentage increase.', a, '$' + t(1 + r / 100) + '^3 = ' + t(Math.pow(1 + r / 100, 3)) + '$, so the increase is $' + a + '\\%$.', { unit: '%' }); }),
    G('spot-error', function () { var r = rint(3, 9), n = rint(3, 5); return mcq('A clock gains ' + r + '% in value each year for ' + n + ' years. Sam adds $' + (r * n) + '\\%$ once. Why is this wrong?', 'Each year the ' + r + '% is taken of a new, bigger value.', ['Each year the ' + r + '% is taken of a smaller value.', 'He should multiply by ' + n + ' again.', 'He should subtract the percentage.'], 'Use the multiplier to the power of the years.'); }),
    G('years-needed', function () { var P = rint(2, 9) * 1000, r = pick([10, 20]), n = rint(3, 5), v = P, i, prev = P; for (i = 0; i < n; i++) { prev = v; v = v * (100 + r) / 100; } var lim = Math.floor((v + prev) / 2); return num('A coin is worth ' + gbp(P) + '. It gains ' + r + '% each year. After how many whole years is it first worth more than ' + gbp(lim) + '?', n, 'After ' + (n - 1) + ' years it is ' + gbp(prev) + '. After ' + n + ' years it is ' + gbp(v) + '.', { unit: 'years' }); })
  ] };

  B['1-6-T6'] = { title: 'One number as a percentage of another, and percentage change', items: [
    G('as-percent', function () { var B0 = pick([20, 25, 40, 50, 80, 200, 400]), p = pick([5, 15, 20, 35, 45, 60, 65]), A = B0 * p / 100; while (A !== Math.round(A)) { p = pick([5, 15, 20, 35, 45, 60, 65]); A = B0 * p / 100; } return num('Write ' + A + ' as a percentage of ' + B0 + '.', p, '$\\frac{' + A + '}{' + B0 + '} \\times 100 = ' + p + '$.', { unit: '%' }); }),
    G('as-percent', function () { var T = rint(23, 89), s = rint(5, T - 4), p = R.roundSf(s / T * 100, 3); return num('Ali scored ' + s + ' marks out of ' + T + '. Write his score as a percentage. Give 3 significant figures.', p, '$\\frac{' + s + '}{' + T + '} \\times 100 = ' + p + '$ to 3 s.f.', { tol: 0.05, unit: '%' }); }),
    G('increase', function () { var old = rint(4, 90) * 20, p = pick([5, 10, 15, 25, 35, 40]), nw = old * (100 + p) / 100; return num('A price goes up from ' + gbp(old) + ' to ' + gbp(nw) + '. Find the percentage increase.', p, 'Change is ' + cash(nw - old) + '. $\\frac{' + (nw - old) + '}{' + old + '} \\times 100 = ' + p + '$.', { unit: '%' }); }),
    G('decrease', function () { var old = rint(4, 90) * 20, p = pick([5, 10, 15, 25, 35, 40]), nw = old * (100 - p) / 100; return num('The number of fish in a lake falls from ' + old + ' to ' + nw + '. Find the percentage decrease.', p, 'Change is ' + (old - nw) + '. $\\frac{' + (old - nw) + '}{' + old + '} \\times 100 = ' + p + '$.', { unit: '%' }); }),
    G('increase', function () { var old = rint(21000, 90000), nw = old + rint(1100, 9000), p = R.roundSf((nw - old) / old * 100, 3); return num('A town had ' + t(old) + ' people. Now it has ' + t(nw) + '. Find the percentage increase to 3 significant figures.', p, '$\\frac{' + m(nw - old) + '}{' + m(old) + '} \\times 100 = ' + p + '$ to 3 s.f.', { tol: p >= 10 ? 0.05 : 0.005, unit: '%' }); }),
    G('method', function () { var a = rint(40, 70), b = a + rint(5, 20); return mcq('A mass goes from ' + a + ' kg to ' + b + ' kg. Which gives the percentage increase?', '$\\frac{' + (b - a) + '}{' + a + '} \\times 100$', ['$\\frac{' + (b - a) + '}{' + b + '} \\times 100$', '$\\frac{' + b + '}{' + a + '} \\times 100$', '$\\frac{' + a + '}{' + b + '} \\times 100$'], 'Divide the change by the old value.'); }),
    G('reverse', function () { var old = rint(5, 90) * 100, p = pick([4, 7, 12, 15, 20]), nw = old * (100 + p) / 100; return num('A school has ' + t(nw) + ' students this year. This is ' + p + '% more than last year. How many students were there last year?', old, 'Divide by the multiplier: $' + m(nw) + ' \\div ' + t(1 + p / 100) + ' = ' + m(old) + '$.'); }),
    G('reverse', function () { var old = rint(5, 90) * 100, p = pick([4, 7, 12, 15, 30]), nw = old * (100 - p) / 100; return num('After a fall of ' + p + '%, a club has ' + t(nw) + ' members. How many members did it have before?', old, '$' + m(nw) + ' \\div ' + t(1 - p / 100) + ' = ' + m(old) + '$.'); }),
    G('profit', function () { var c = rint(4, 40) * 10, p = pick([10, 20, 30, 50]), s = c * (100 + p) / 100; return num('Zara buys a chair for ' + gbp(c) + ' and sells it for ' + gbp(s) + '. Find her percentage profit.', p, '$\\frac{' + (s - c) + '}{' + c + '} \\times 100 = ' + p + '$.', { unit: '%' }); }),
    G('over-100', function () { var B0 = pick([20, 40, 50, 80]), p = pick([120, 125, 150, 175, 250]); var A = B0 * p / 100; if (A !== Math.round(A)) { p = 150; A = B0 * 1.5; } return num('Write ' + A + ' as a percentage of ' + B0 + '.', p, '$\\frac{' + A + '}{' + B0 + '} \\times 100 = ' + p + '$. It is more than 100 because ' + A + ' is bigger than ' + B0 + '.', { unit: '%' }); })
  ] };

  function rev(skill, dir, what) {
    return G(skill, function () {
      var orig = rint(4, 200) * 20, r = pick([5, 10, 15, 20, 25, 30, 40]), after = orig * (100 + dir * r) / 100;
      return money(what(r, gbp(after)), orig, 'Original $= ' + m(after) + ' \\div ' + t((100 + dir * r) / 100) + ' = ' + m(orig) + '$.');
    });
  }
  B['1-6-T7'] = { title: 'Reverse percentage - find the original amount', items: [
    rev('after-cut', -1, function (r, a) { return 'In a sale all prices are cut by ' + r + '%. A coat costs ' + a + ' in the sale. Find the normal price.'; }),
    rev('after-cut', -1, function (r, a) { return 'A car lost ' + r + '% of its value. It is now worth ' + a + '. What was it worth before?'; }),
    rev('after-rise', 1, function (r, a) { return 'A price goes up by ' + r + '%. The new price is ' + a + '. Find the price before the rise.'; }),
    rev('after-rise', 1, function (r, a) { return 'After a ' + r + '% pay rise, Maya earns ' + a + ' a month. What did she earn before?'; }),
    rev('after-rise', 1, function (r, a) { return 'A bill of ' + a + ' includes a tax of ' + r + '%. Find the bill before the tax was added.'; }),
    G('non-money', function () { var orig = rint(5, 90) * 100, r = pick([6, 8, 12, 18]), after = orig * (100 - r) / 100; return num('A tank loses ' + r + '% of its water. There are ' + t(after) + ' litres left. How many litres were there at the start?', orig, '$' + m(after) + ' \\div ' + t(1 - r / 100) + ' = ' + m(orig) + '$.', { unit: 'litres' }); }),
    G('method', function () { var r = pick([15, 20, 30, 35]), a = rint(3, 9) * 100; return mcq('A sale price is ' + gbp(a) + ' after ' + r + '% off. Which gives the normal price?', '$' + a + ' \\div ' + t(1 - r / 100) + '$', ['$' + a + ' \\times ' + t(1 + r / 100) + '$', '$' + a + ' \\times ' + t(1 - r / 100) + '$', '$' + a + ' \\div ' + t(1 + r / 100) + '$'], 'Going backwards means divide by the multiplier.'); }),
    G('percent-meaning', function () { var r = rint(11, 45); return num('A price is reduced by ' + r + '%. The sale price is what percentage of the normal price?', 100 - r, '$100 - ' + r + ' = ' + (100 - r) + '$.', { unit: '%' }); }),
    G('percent-meaning', function () { var r = rint(3, 45); return num('A price is increased by ' + r + '%. The new price is what percentage of the old price?', 100 + r, '$100 + ' + r + ' = ' + (100 + r) + '$.', { unit: '%' }); }),
    G('change-amount', function () { var orig = rint(4, 90) * 20, r = pick([10, 20, 25, 40]), after = orig * (100 - r) / 100; return money('A bag has ' + r + '% off. It now costs ' + gbp(after) + '. How much money is saved?', orig - after, 'Normal price is $' + m(after) + ' \\div ' + t(1 - r / 100) + ' = ' + m(orig) + '$. The saving is ' + gbp(orig - after) + '.'); }),
    G('two-years', function () { var orig = rint(2, 40) * 1000, r = pick([5, 10, 20]), after = orig * (100 + r) * (100 + r) / 10000; return money('A value grew by ' + r + '% each year for 2 years. It is now ' + gbp(after) + '. What was it at the start?', orig, '$' + m(after) + ' \\div ' + t(1 + r / 100) + '^2 = ' + m(orig) + '$.'); })
  ] };

  function intr(skill, rates, what) {
    return G(skill, function () {
      var P = rint(2, 60) * 500, r = pick(rates), n = rint(2, 5), f = P * Math.pow(1 + r / 100, n), a = R.roundDp(f - P, 0);
      return num(what(gbp(P), r, n), a, 'Final amount is $' + m(P) + ' \\times ' + t(1 + r / 100) + '^{' + n + '} = ' + m(R.roundDp(f, 2)) + '$. Take away ' + t(P) + ' to get ' + t(a) + '.', { tol: 0.5, unit: 'pounds' });
    });
  }
  B['1-6-T8'] = { title: 'Total interest received, not the final amount', items: [
    intr('interest', [2, 3, 4, 5], function (p, r, n) { return p + ' is invested at ' + r + '% compound interest per year. Find the total interest after ' + n + ' years, to the nearest pound.'; }),
    intr('interest', [6, 7, 8], function (p, r, n) { return 'Noor saves ' + p + ' for ' + n + ' years at ' + r + '% compound interest. How much interest does she get? Give the nearest pound.'; }),
    intr('decimal-rate', [1.5, 2.5, 3.2], function (p, r, n) { return 'A bank pays ' + r + '% compound interest each year. How much interest does ' + p + ' earn in ' + n + ' years? Give the nearest pound.'; }),
    intr('decimal-rate', [1.2, 2.8, 4.5], function (p, r, n) { return 'Find the compound interest earned on ' + p + ' at ' + r + '% a year for ' + n + ' years, to the nearest pound.'; }),
    G('two-years', function () { var P = rint(2, 90) * 100, r = pick([5, 10, 20]), i = P * (100 + r) * (100 + r) / 10000 - P; return money(gbp(P) + ' earns ' + r + '% compound interest per year. Find the interest earned in 2 years.', i, 'Amount is ' + gbp(P + i) + '. Interest is amount take away start.'); }),
    G('subtract', function () { var P = rint(2, 20) * 1000, i = rint(150, 900); return money('Tom invests ' + gbp(P) + '. After 4 years he has ' + gbp(P + i) + '. How much interest did he get?', i, '$' + m(P + i) + ' - ' + m(P) + ' = ' + i + '$.'); }),
    G('method', function () { var P = rint(2, 9) * 1000, r = rint(2, 8), n = rint(3, 5); return mcq('Which gives the total interest on ' + gbp(P) + ' at ' + r + '% compound interest for ' + n + ' years?', '$' + m(P) + ' \\times 1.0' + r + '^{' + n + '} - ' + m(P) + '$', ['$' + m(P) + ' \\times 1.0' + r + '^{' + n + '}$', '$' + m(P) + ' \\times 0.0' + r + '^{' + n + '}$', '$' + m(P) + ' \\times 0.0' + r + ' \\times ' + n + '$'], 'Find the final amount, then take away the start.'); }),
    G('second-year', function () { var P = rint(2, 90) * 100, r = pick([5, 10, 20]), i = P * r * (100 + r) / 10000; return money(gbp(P) + ' earns ' + r + '% compound interest. How much interest is earned in the second year only?', i, 'After year 1 there is ' + gbp(P * (100 + r) / 100) + '. ' + r + '% of that is ' + gbp(i) + '.'); }),
    G('compare-simple', function () { var P = rint(2, 40) * 1000, r = pick([5, 10, 20]), d = P * r * r / 10000; return money('Invest ' + gbp(P) + ' at ' + r + '% for 2 years. How much more interest does compound interest give than simple interest?', d, 'Simple: ' + gbp(2 * P * r / 100) + '. Compound: ' + gbp(2 * P * r / 100 + d) + '.'); }),
    G('spot-error', function () { var P = rint(2, 9) * 1000, f = P * 121 / 100; return mcq(gbp(P) + ' is invested at 10% compound interest for 2 years. The question asks for the interest. Eva writes ' + gbp(f) + '. What should she write?', gbp(f - P), [gbp(f), gbp(f + P), gbp(P / 10)], gbp(f) + ' is all the money. The interest is that take away ' + gbp(P) + '.'); })
  ] };

  function pp(skill, things) {
    return G(skill, function () {
      var th = pick(things), k = pick([40, 50, 60, 80, 100]), c = rint(2, 9), n1 = k * pick([3, 4, 5]) / 10, p1 = c + rint(3, 6), p2 = c + rint(0, 2);
      var cost = k * c, inc = n1 * p1 + (k - n1) * p2, pr = R.roundSf((inc - cost) / cost * 100, 3);
      return num('A shop buys ' + k + ' ' + th + ' for ' + gbp(c) + ' each. It sells ' + n1 + ' of them for ' + gbp(p1) + ' each and the rest for ' + gbp(p2) + ' each. Find the percentage profit, to 3 significant figures.', pr, 'Cost ' + cost + ', income ' + inc + '. $\\frac{' + (inc - cost) + '}{' + cost + '} \\times 100 = ' + pr + '$.', { tol: pr >= 100 ? 0.5 : pr >= 10 ? 0.05 : 0.005, unit: '%' });
    });
  }
  B['1-6-T9'] = { title: 'Percentage profit', items: [
    pp('parts', ['mugs', 'hats']), pp('parts', ['books', 'toys']), pp('parts', ['pens', 'bags']),
    G('single', function () { var c = rint(4, 60) * 10, p = pick([10, 20, 30, 40, 60]), s = c * (100 + p) / 100; return num('Buy a radio for ' + gbp(c) + '. Sell it for ' + gbp(s) + '. Find the percentage profit.', p, '$\\frac{' + (s - c) + '}{' + c + '} \\times 100 = ' + p + '$.', { unit: '%' }); }),
    G('income', function () { var k = pick([30, 40, 50]), n = rint(10, 20), p1 = rint(6, 9), p2 = rint(2, 5); return money(k + ' cups are sold. ' + n + ' are sold for ' + gbp(p1) + ' each. The rest are sold for ' + gbp(p2) + ' each. Find the total income.', n * p1 + (k - n) * p2, '$' + n + ' \\times ' + p1 + ' + ' + (k - n) + ' \\times ' + p2 + ' = ' + (n * p1 + (k - n) * p2) + '$.'); }),
    G('profit-money', function () { var k = pick([20, 25, 40]), c = rint(3, 8), s = c + rint(2, 5); return money('Buy ' + k + ' kites for ' + gbp(c) + ' each. Sell them all for ' + gbp(s) + ' each. Find the total profit in pounds.', k * (s - c), 'Income ' + (k * s) + ' take away cost ' + (k * c) + '.'); }),
    G('method', function () { var c = rint(3, 9) * 100, pr = rint(3, 9) * 10; return mcq('Cost ' + gbp(c) + ', income ' + gbp(c + pr) + '. Which gives the percentage profit?', '$\\frac{' + pr + '}{' + c + '} \\times 100$', ['$\\frac{' + pr + '}{' + (c + pr) + '} \\times 100$', '$\\frac{' + (c + pr) + '}{' + c + '} \\times 100$', '$\\frac{' + c + '}{' + (c + pr) + '} \\times 100$'], 'Profit is divided by the cost.'); }),
    G('percent-parts', function () { var n = pick([100, 200, 400]), c = rint(4, 9), a = pick([60, 70, 80]), p1 = c + rint(3, 5), p2 = c - rint(1, 2); var cost = n * c, inc = n * a / 100 * p1 + n * (100 - a) / 100 * p2, pr = R.roundSf((inc - cost) / cost * 100, 3); return num(n + ' shirts cost ' + gbp(c) + ' each. ' + a + '% are sold for ' + gbp(p1) + ' each. The rest are sold for ' + gbp(p2) + ' each. Find the percentage profit, to 3 significant figures.', pr, 'Cost ' + t(cost) + ', income ' + t(inc) + '. Profit ' + t(inc - cost) + ' divided by cost, times 100.', { tol: pr >= 100 ? 0.5 : pr >= 10 ? 0.05 : 0.005, unit: '%' }); }),
    G('unsold', function () { var k = pick([50, 60, 80]), c = rint(2, 5), sold = k - pick([10, 20]), p = pick([10, 20, 25]), inc = sold * 2 * c, pr = R.roundSf((inc - k * c) / (k * c) * 100, 3); return num('Ria buys ' + k + ' plants for ' + gbp(c) + ' each. She sells ' + sold + ' of them for ' + gbp(2 * c) + ' each. The others die. Find her percentage profit, to 3 significant figures.', pr, 'Cost ' + (k * c) + ', income ' + inc + '. Profit over cost times 100 gives ' + pr + '.', { tol: pr >= 10 ? 0.05 : 0.005, unit: '%' }); }),
    G('box', function () { var k = pick([20, 24, 30]), s = rint(3, 6), c = k * pick([2]), inc = k * s, pr = R.roundSf((inc - c) / c * 100, 3); return num('A box of ' + k + ' drinks costs ' + gbp(c) + '. Each drink is sold for ' + gbp(s) + '. Find the percentage profit.', pr, 'Income ' + inc + ', profit ' + (inc - c) + '. Divide by ' + c + ' and times 100.', { unit: '%', tol: 0.05 }); })
  ] };

  function succ(skill, d1, d2) {
    return G(skill, function () {
      var a = pick([10, 20, 25, 30, 40]), b = pick([5, 10, 15, 20, 35]);
      var mult = (100 + d1 * a) * (100 + d2 * b) / 10000;
      while (Math.abs(mult - 1) < 1e-9) { b = pick([5, 10, 15, 35]); mult = (100 + d1 * a) * (100 + d2 * b) / 10000; }
      var ch = clean(Math.abs(mult - 1) * 100), w = function (d) { return d > 0 ? 'increased' : 'reduced'; };
      return num('A price is ' + w(d1) + ' by ' + a + '%. Then it is ' + w(d2) + ' by ' + b + '%. Find the overall percentage ' + (mult > 1 ? 'increase' : 'decrease') + '.', ch, '$' + t((100 + d1 * a) / 100) + ' \\times ' + t((100 + d2 * b) / 100) + ' = ' + t(mult) + '$, a change of $' + ch + '\\%$.', { unit: '%' });
    });
  }
  B['1-6-T10'] = { title: 'Repeated or successive percentage change', items: [
    succ('up-down', 1, -1), succ('up-down', 1, -1), succ('down-down', -1, -1), succ('up-up', 1, 1),
    G('area', function () { var a = pick([10, 20, 30, 50]), b = pick([10, 20, 40]), mult = (100 + a) * (100 - b) / 10000; if (Math.abs(mult - 1) < 1e-9) { b = 10; mult = (100 + a) * 90 / 10000; } var ch = clean(Math.abs(mult - 1) * 100); return num('The length of a rectangle goes up by ' + a + '%. The width goes down by ' + b + '%. Find the percentage ' + (mult > 1 ? 'increase' : 'decrease') + ' in the area.', ch, '$' + t(1 + a / 100) + ' \\times ' + t(1 - b / 100) + ' = ' + t(mult) + '$.', { unit: '%' }); }),
    G('area', function () { var a = pick([10, 20, 30, 40, 50]), ch = clean(((100 + a) * (100 + a) - 10000) / 100); return num('Every side of a square is made ' + a + '% longer. Find the percentage increase in the area.', ch, '$' + t(1 + a / 100) + '^2 = ' + t((100 + a) * (100 + a) / 10000) + '$.', { unit: '%' }); }),
    G('multiplier', function () { var a = pick([10, 20, 30]), b = pick([5, 15, 25]); return mcq('Up ' + a + '% and then down ' + b + '%. What is the single overall multiplier?', '$' + t((100 + a) * (100 - b) / 10000) + '$', ['$' + t((100 + a - b) / 100) + '$', '$' + t((100 + a) * (100 + b) / 10000) + '$', '$' + t((100 - a) * (100 - b) / 10000) + '$', '$' + t(a * b / 10000) + '$'], 'Multiply $' + t(1 + a / 100) + ' \\times ' + t(1 - b / 100) + '$.'); }),
    G('amount', function () { var P = rint(2, 60) * 100, a = pick([10, 20, 30]), b = pick([10, 25, 40]), v = P * (100 + a) * (100 - b) / 10000; return money('A sofa costs ' + gbp(P) + '. The price goes up ' + a + '%, then down ' + b + '%. Find the final price.', v, '$' + P + ' \\times ' + t(1 + a / 100) + ' \\times ' + t(1 - b / 100) + ' = ' + mcash(v) + '$.'); }),
    G('same-twice', function () { var a = pick([10, 20, 30, 40]), ch = clean(2 * a - a * a / 100); return mcq('A price is reduced by ' + a + '% and then by ' + a + '% again. What is the overall reduction?', '$' + ch + '\\%$', ['$' + (2 * a) + '\\%$', '$' + clean(100 - ch) + '\\%$', '$' + clean(2 * a + a * a / 100) + '\\%$'], '$' + t(1 - a / 100) + '^2 = ' + t(Math.pow(1 - a / 100, 2)) + '$, so the reduction is $' + ch + '\\%$.'); }),
    G('same-up-down', function () { var a = pick([10, 20, 30, 40, 50]); return mcq('A number goes up by ' + a + '% and then down by ' + a + '%. What happens overall?', 'It decreases by $' + clean(a * a / 100) + '\\%$.', ['It does not change.', 'It increases by $' + clean(a * a / 100) + '\\%$.', 'It decreases by $' + (2 * a) + '\\%$.'], '$' + t(1 + a / 100) + ' \\times ' + t(1 - a / 100) + ' = ' + t(1 - a * a / 10000) + '$.'); })
  ] };

  function rate(skill, dir, years) {
    return G(skill, function () {
      var P = rint(2, 40) * 1000, r = pick(dir > 0 ? [1.5, 2.1, 2.6, 3.4, 4.2, 5.5] : [6, 8.5, 12, 15, 4.5]), n = pick(years), f = R.roundDp(P * Math.pow(1 + dir * r / 100, n), 2);
      var q = dir > 0 ? gbp(P) + ' is invested at $x\\%$ compound interest per year. After ' + n + ' years it is worth ' + gbp(f) + '. Find $x$, to 1 decimal place.'
        : 'A machine cost ' + gbp(P) + '. It depreciates by $x\\%$ each year. After ' + n + ' years it is worth ' + gbp(f) + '. Find $x$, to 1 decimal place.';
      return num(q, r, 'Take the root: $\\left(\\frac{' + m(f) + '}{' + m(P) + '}\\right)^{\\frac{1}{' + n + '}} = ' + t(1 + dir * r / 100) + '$, so $x = ' + r + '$.', { tol: 0.05 });
    });
  }
  B['1-6-T11'] = { title: 'Find the unknown rate x%', items: [
    rate('find-rate', 1, [3, 4]), rate('find-rate', 1, [5, 6]), rate('find-rate', 1, [7, 8]), rate('fall-rate', -1, [3, 4]), rate('fall-rate', -1, [5, 6]),
    G('two-years', function () { var P = rint(2, 90) * 100, r = rint(2, 15), f = P * (100 + r) * (100 + r) / 10000; return num(gbp(P) + ' grows to ' + gbp(f) + ' in 2 years with compound interest. Find the yearly rate in percent.', r, '$\\sqrt{' + m(f) + ' \\div ' + m(P) + '} = ' + t(1 + r / 100) + '$, so the rate is ' + r + '%.', { unit: '%', tol: 0.01 }); }),
    G('method', function () { var P = rint(2, 9) * 1000, n = rint(3, 8), f = P + rint(3, 9) * 100; return mcq(gbp(P) + ' grows to ' + gbp(f) + ' in ' + n + ' years of compound interest. Which gives the yearly multiplier?', '$\\left(\\frac{' + m(f) + '}{' + m(P) + '}\\right)^{\\frac{1}{' + n + '}}$', ['$\\frac{' + m(f) + '}{' + m(P) + '} \\div ' + n + '$', '$\\left(\\frac{' + m(P) + '}{' + m(f) + '}\\right)^{\\frac{1}{' + n + '}}$', '$\\left(\\frac{' + m(f) + '}{' + m(P) + '}\\right)^{' + n + '}$'], 'A root undoes a power.'); }),
    G('from-multiplier', function () { var r = pick([1.4, 2.3, 3.7, 5.2, 0.8]); return num('The yearly multiplier is $m = ' + t(1 + r / 100) + '$. What is the rate as a percentage?', r, '$(' + t(1 + r / 100) + ' - 1) \\times 100 = ' + r + '$.', { unit: '%', tol: 0.001 }); }),
    G('from-multiplier', function () { var r = pick([3, 7, 12, 18, 2.5]); return num('A value is multiplied by $' + t(1 - r / 100) + '$ each year. By what percentage does it fall each year?', r, '$(1 - ' + t(1 - r / 100) + ') \\times 100 = ' + r + '$.', { unit: '%', tol: 0.001 }); }),
    G('power-equation', function () { var r = rint(2, 9), n = rint(3, 6), f = Math.pow(1 + r / 100, n); return num('$m^{' + n + '} = ' + f.toFixed(6) + '$ and $m$ is positive. Find $m$ to 2 decimal places.', 1 + r / 100, '$m = ' + f.toFixed(6) + '^{\\frac{1}{' + n + '}} = ' + t(1 + r / 100) + '$.', { tol: 0.001 }); })
  ] };

  B['1-6-T12'] = { title: 'Compare two investments or two offers', items: [
    G('difference', function () { var P = rint(2, 40) * 1000, r = pick([5, 10]), one = 2 * r + pick([2, 3]); var a = P * (100 + r) * (100 + r) / 10000, b = P * (100 + one) / 100; return money('Invest ' + gbp(P) + ' for 2 years. Bank A pays ' + r + '% compound interest each year. Bank B adds ' + one + '% once, after 2 years. Find the difference between the two final amounts.', Math.abs(a - b), 'A gives ' + gbp(a) + '. B gives ' + gbp(b) + '.'); }),
    G('difference', function () { var P = rint(2, 40) * 1000, r = pick([10, 20]), s = r + pick([1, 2]); var a = P * Math.pow(100 + r, 3) / 1000000, b = P * (100 + 3 * s) / 100; return money('For 3 years, Plan A pays ' + r + '% compound interest each year. Plan B pays ' + s + '% simple interest each year. You invest ' + gbp(P) + '. Find the difference between the final amounts.', Math.abs(a - b), 'A gives ' + gbp(a) + '. B gives ' + gbp(b) + '.'); }),
    G('which-better', function () { var r = pick([4, 5, 6]), one = 2 * r + pick([0, 1, 2]); var a = Math.pow(1 + r / 100, 2), b = 1 + one / 100, aw = a > b; var right = (aw ? 'A' : 'B') + ', multiplier $' + t(aw ? a : b) + '$', other = (aw ? 'B' : 'A') + ', multiplier $' + t(aw ? b : a) + '$'; return mcq('Account A: ' + r + '% compound interest each year for 2 years. Account B: ' + one + '% added once after 2 years. Which gives more money?', right, [other, 'They give the same.', 'You need to know the amount invested.'], 'A has multiplier $' + t(a) + '$ and B has $' + t(b) + '$.'); }),
    G('which-better', function () { var P = rint(2, 9) * 1000, r = pick([10, 20]), bonus = pick([-20, 20, 50]); var a = P * (100 + r) * (100 + r) / 10000, fixed = a - P + bonus, b = P + fixed; return money('You invest ' + gbp(P) + ' for 2 years. Offer A: ' + r + '% compound interest each year. Offer B: a single payment of ' + gbp(fixed) + ' interest. Find the final amount of the better offer.', Math.max(a, b), 'A gives ' + gbp(a) + '. B gives ' + gbp(b) + '.'); }),
    G('one-off', function () { var P = rint(2, 90) * 100, one = pick([2.9, 4.5, 6.2, 7.5]); var a = R.roundDp(P * (100 + one) / 100, 2); return money('A shop account adds ' + one + '% once, after two years. You put in ' + gbp(P) + '. How much is there after two years?', a, 'It happens once: $' + P + ' \\times ' + t(1 + one / 100) + ' = ' + mcash(a) + '$.'); }),
    G('read-offer', function () { var r = pick([2, 3, 4]), n = rint(3, 6); return mcq('An offer says "' + r + '% compound interest per year" for ' + n + ' years. Which multiplier gives the final amount?', '$1.0' + r + '^{' + n + '}$', ['$1.0' + r + '$', '$' + t(1 + r * n / 100) + '$', '$1.' + r + '^{' + n + '}$'], '"Per year" means the multiplier repeats each year.'); }),
    G('deals', function () { var P = rint(2, 30) * 100, a = pick([20, 30]), b1 = pick([10]), b2 = a - 10; var pa = P * (100 - a) / 100, pb = P * 90 * (100 - b2) / 10000; return money('A bed costs ' + gbp(P) + '. Shop A takes ' + a + '% off. Shop B takes ' + b1 + '% off and then another ' + b2 + '% off. How much cheaper is the cheaper shop?', Math.abs(pa - pb), 'A: ' + gbp(pa) + '. B: ' + gbp(pb) + '.'); }),
    G('deals', function () { var p = rint(2, 9), k = pick([3, 4]); var n = 2 * k * 3; var a = n * p * (k - 1) / k, pct = pick([20, 40]), b = n * p * (100 - pct) / 100; return money('One can costs ' + gbp(p) + '. Shop A: buy ' + (k - 1) + ', get 1 free. Shop B: ' + pct + '% off. You need ' + n + ' cans. Find the lower total price.', Math.min(a, b), 'A: ' + gbp(a) + '. B: ' + gbp(b) + '.'); }),
    G('equal-rate', function () { var r = rint(3, 12), ch = clean(((100 + r) * (100 + r) - 10000) / 100); return num('Bank A adds $' + ch + '\\%$ once, after 2 years. Bank B pays $x\\%$ compound interest each year. After 2 years both give the same amount. Find $x$.', r, '$\\sqrt{' + t(1 + ch / 100) + '} = ' + t(1 + r / 100) + '$, so $x = ' + r + '$.', { tol: 0.01 }); }),
    G('equal-rate', function () { var P = rint(2, 20) * 1000, r = rint(2, 9), f = R.roundDp(P * Math.pow(1 + r / 100, 3), 2); return num('Ana and Raj each invest ' + gbp(P) + ' for 3 years. Ana gets ' + gbp(f) + ' in total. Raj gets the same total from $x\\%$ compound interest each year. Find $x$, to 1 decimal place.', r, '$\\left(' + m(f) + ' \\div ' + m(P) + '\\right)^{\\frac{1}{3}} = ' + t(1 + r / 100) + '$.', { tol: 0.05 }); })
  ] };

  B['1-6-T13'] = { title: 'Percentage combined with ratio or fractions - multi-step', items: [
    G('rest', function () { var T = pick([60, 120, 180, 240]), d = pick([3, 4, 5]), p = pick([10, 20, 25, 30, 40]); var a = T / d, b = T * p / 100; return num('A farm has ' + T + ' animals. $\\frac{1}{' + d + '}$ are cows and ' + p + '% are goats. The rest are sheep. How many are sheep?', T - a - b, 'Cows ' + a + ', goats ' + b + ', so sheep $= ' + T + ' - ' + a + ' - ' + b + ' = ' + (T - a - b) + '$.'); }),
    G('rest', function () { var T = rint(2, 9) * 100, a = pick([15, 25, 35]), d = pick([4, 5]); var x = T * a / 100, y = T / d; return num('There are ' + T + ' tickets. ' + a + '% are red and $\\frac{1}{' + d + '}$ are blue. The rest are green. What percentage of the tickets are green?', 100 - a - 100 / d, 'Blue is ' + (100 / d) + '%. Green $= 100 - ' + a + ' - ' + (100 / d) + '$.', { unit: '%' }); }),
    G('income', function () { var T = pick([120, 200, 240]), p1 = rint(5, 8), p2 = rint(3, 4), p3 = rint(1, 2); var a = T / 4, b = T * 30 / 100, c = T - a - b, inc = a * p1 + b * p2 + c * p3; return money(T + ' cakes are baked. $\\frac{1}{4}$ are large and 30% are medium. The rest are small. Large cost ' + gbp(p1) + ', medium ' + gbp(p2) + ', small ' + gbp(p3) + '. All are sold. Find the total money.', inc, 'Sales are $' + a + ' \\times ' + p1 + ' + ' + b + ' \\times ' + p2 + ' + ' + c + ' \\times ' + p3 + ' = ' + inc + '$.'); }),
    G('profit', function () { var T = pick([100, 200, 300]), c = rint(3, 5), p1 = c + rint(3, 5), p2 = c + 1; var a = T * 3 / 5, b = T - a, inc = a * p1 + b * p2, pr = R.roundSf((inc - T * c) / (T * c) * 100, 3); return num(T + ' pots cost ' + gbp(c) + ' each. $\\frac{3}{5}$ are sold for ' + gbp(p1) + ' each. The rest are sold for ' + gbp(p2) + ' each. Find the percentage profit, to 3 significant figures.', pr, 'Cost ' + (T * c) + ', income ' + inc + '. Profit over cost times 100.', { tol: pr >= 100 ? 0.5 : 0.05, unit: '%' }); }),
    G('ratio-percent', function () { var u = rint(2, 9) * 20, a = rint(2, 4), b = rint(1, 3), p = pick([10, 20, 25, 30, 40]); var T = (a + b) * u; return num(T + ' people are adults and children in the ratio $' + a + ' : ' + b + '$. ' + p + '% of the adults wear glasses. How many adults wear glasses?', a * u * p / 100, 'Adults $= ' + T + ' \\div ' + (a + b) + ' \\times ' + a + ' = ' + (a * u) + '$, and ' + p + '% of that is ' + (a * u * p / 100) + '.'); }),
    G('ratio-percent', function () { var u = rint(2, 9) * 20, p = pick([20, 40, 60]), q = pick([10, 30, 50]); var x = 2 * u * p / 100, y = 3 * u * q / 100, pct = clean((x + y) / (5 * u) * 100); return num('A class of ' + (5 * u) + ' students has boys and girls in the ratio $2 : 3$. ' + p + '% of boys and ' + q + '% of girls walk to school. What percentage of all students walk?', pct, 'Boys walking ' + x + ', girls walking ' + y + '. $\\frac{' + (x + y) + '}{' + (5 * u) + '} \\times 100 = ' + pct + '$.', { unit: '%' }); }),
    G('fraction-of-rest', function () { var T = rint(3, 9) * 100, p = pick([20, 40, 60]); var rest = T * (100 - p) / 100; return num('Sam has ' + gbp(T) + '. He spends ' + p + '% on rent. Then he spends $\\frac{1}{4}$ of the rest on food. How much money is left?', rest * 3 / 4, 'After rent ' + gbp(rest) + '. He keeps $\\frac{3}{4}$ of it: ' + gbp(rest * 3 / 4) + '.', { unit: 'pounds' }); }),
    G('percent-of-total', function () { var u = rint(2, 9) * 5, a = rint(2, 3), b = a + 1, c = b + rint(1, 3); var s = a + b + c, p = R.roundSf(c / s * 100, 3); return num(gbp(s * u) + ' is shared in the ratio $' + a + ' : ' + b + ' : ' + c + '$. What percentage of the money is the largest share? Give 3 significant figures.', p, 'The largest share is ' + c + ' parts out of ' + s + '.', { tol: 0.05, unit: '%' }); }),
    G('method', function () { var T = rint(2, 9) * 60; return mcq('There are ' + T + ' plants. $\\frac{1}{3}$ are roses and 25% are lilies. The rest are tulips. Which gives the number of tulips?', '$' + T + ' - ' + (T / 3) + ' - ' + (T / 4) + '$', ['$' + T + ' - ' + (T / 3) + '$', '$' + (T * 2 / 3) + ' \\times 0.75$', '$' + T + ' - ' + (T / 3) + ' - 25$'], 'Both fractions are of the total. The rest is total take away the other parts.'); }),
    G('compare', function () { var T = pick([200, 300, 400]), p = pick([30, 35, 45]), a = T * p / 100, b = T * 2 / 5, c = T - a - b; return num('In a shop of ' + T + ' phones, ' + p + '% are black and $\\frac{2}{5}$ are white. The rest are blue. How many more white phones than blue phones are there?', b - c, 'Black ' + a + ', white ' + b + ', blue ' + c + '. $' + b + ' - ' + c + ' = ' + (b - c) + '$.'); })
  ] };

  /* ---------------- 1.7 ratio ---------------- */
  function coprime() { var a, b; do { a = rint(1, 9); b = rint(2, 9); } while (a === b || gcd(a, b) !== 1); return [a, b]; }
  function rat(a, b) { return '$' + a + ' : ' + b + '$'; }
  B['1-7-T1'] = { title: 'Write and simplify a ratio', items: [
    G('simplify', function () { var c = coprime(), k = rint(3, 12), a = c[0], b = c[1]; return mcq('Write $' + (a * k) + ' : ' + (b * k) + '$ in its simplest form.', rat(a, b), [rat(b, a), rat(a * k, b), rat(a, b * k), rat(a + 1, b)], 'Divide both sides by ' + k + '.'); }),
    G('simplify', function () { var c, k = rint(2, 9); do { c = [rint(2, 5), rint(3, 7), rint(4, 9)]; } while (gcd(gcd(c[0], c[1]), c[2]) !== 1 || c[0] === c[1] || c[1] === c[2] || c[0] === c[2]); return mcq('Write $' + (c[0] * k) + ' : ' + (c[1] * k) + ' : ' + (c[2] * k) + '$ in its simplest form.', '$' + c.join(' : ') + '$', ['$' + [c[2], c[1], c[0]].join(' : ') + '$', '$' + [c[0], c[1] * k, c[2] * k].join(' : ') + '$', '$' + [c[0] + 1, c[1] + 1, c[2] + 1].join(' : ') + '$'], 'Divide all three numbers by ' + k + '.'); }),
    G('order', function () { var c = coprime(), k = rint(2, 6), g = c[0] * k, b = c[1] * k; return mcq('A club has ' + b + ' boys and ' + g + ' girls. Write the ratio of girls to boys in its simplest form.', rat(c[0], c[1]), [rat(c[1], c[0]), rat(c[0], c[0] + c[1]), rat(c[1], c[0] + c[1])], 'Girls come first: $' + g + ' : ' + b + '$, then divide by ' + k + '.'); }),
    G('from-total', function () { var c = coprime(), k = rint(2, 6), r = c[0] * k, o = c[1] * k; return mcq('A bag has ' + (r + o) + ' balls. ' + r + ' are red and the rest are blue. Write the ratio red : blue in its simplest form.', rat(c[0], c[1]), [rat(c[0], c[0] + c[1]), rat(c[1], c[0]), rat(c[0] + c[1], c[1])], 'Blue $= ' + (r + o) + ' - ' + r + ' = ' + o + '$. Then divide both by ' + k + '.'); }),
    G('n-to-1', function () { var b = pick([4, 5, 8, 10, 20]), a = rint(b + 1, 3 * b); return num('Write $' + a + ' : ' + b + '$ in the form $n : 1$. What is $n$?', a / b, '$' + a + ' \\div ' + b + ' = ' + t(a / b) + '$.'); }),
    G('n-to-1', function () { var b = pick([12, 15, 18, 23]), a = rint(5, 40), n = R.roundSf(a / b, 3); return num('A shop has ' + a + ' apples and ' + b + ' pears. Write the ratio apples : pears in the form $n : 1$. Give $n$ to 3 significant figures.', n, '$' + a + ' \\div ' + b + ' = ' + n + '$ to 3 s.f.', { tol: n >= 1 ? 0.005 : 0.0005 }); }),
    G('one-to-n', function () { var a = pick([4, 5, 8, 20]), b = rint(a + 1, 5 * a); return num('Write $' + a + ' : ' + b + '$ in the form $1 : n$. What is $n$?', b / a, 'Divide both sides by ' + a + ': $n = ' + t(b / a) + '$.'); }),
    G('units', function () { var c = coprime(), k = pick([5, 10, 20]), a = c[0] * k, b = c[1] * k * 100; return mcq('Write the ratio ' + a + ' cm to ' + (b / 100) + ' m in its simplest form.', rat(a / gcd(a, b), b / gcd(a, b)), [rat(a / gcd(a, b / 100), (b / 100) / gcd(a, b / 100)), rat(b / gcd(a, b), a / gcd(a, b)), rat(c[0], c[1] * 10), rat(c[0], c[1] * 1000)], 'Change both to cm first: $' + a + ' : ' + m(b) + '$, then divide.'); }),
    G('units', function () { var c = coprime(), k = pick([5, 10, 15]), mins = c[0] * k, h = c[1] * k; var tot = h * 60, g = gcd(mins, tot); return mcq('Write the ratio ' + mins + ' minutes to ' + h + ' hours in its simplest form.', rat(mins / g, tot / g), [rat(c[0], c[1]), rat(tot / g, mins / g), rat(c[0], c[1] * 100), rat(c[0], c[1] * 6)], h + ' hours is ' + tot + ' minutes. Then simplify.'); }),
    G('fraction', function () { var c = coprime(), a = c[0], b = c[1]; return mcq('The ratio of cats to dogs is $' + a + ' : ' + b + '$. What fraction of these animals are cats?', frac(a, a + b), [frac(a, b), frac(b, a + b), frac(1, a + b), frac(1, a + 1), frac(a, a + b + 1), frac(a + 1, a + b)], 'There are $' + a + ' + ' + b + ' = ' + (a + b) + '$ parts, and cats take ' + a + '.'); })
  ] };

  function three() { var a = rint(2, 4), b = a + rint(1, 3), c = b + rint(1, 3); return shuf([a, b, c]); }
  var NAMES = ['Amir', 'Bela', 'Cara', 'Dan', 'Ema', 'Faris'];
  function share(skill, mode) {
    return G(skill, function () {
      var r = three(), nm = shuf(NAMES).slice(0, 3), u = rint(3, 40), s = r[0] + r[1] + r[2], i = rint(0, 2), j = (i + 1) % 3, q, a, why;
      var head = nm[0] + ', ' + nm[1] + ' and ' + nm[2] + ' share money in the ratio $' + r.join(' : ') + '$. ';
      if (mode === 'total') { q = head.replace('share money', 'share ' + gbp(s * u)) + 'How much does ' + nm[i] + ' get?'; a = r[i] * u; why = 'One part is $' + (s * u) + ' \\div ' + s + ' = ' + u + '$. Then $' + u + ' \\times ' + r[i] + ' = ' + a + '$.'; }
      else if (mode === 'one') { q = head + nm[i] + ' gets ' + gbp(r[i] * u) + '. How much does ' + nm[j] + ' get?'; a = r[j] * u; why = 'One part is $' + (r[i] * u) + ' \\div ' + r[i] + ' = ' + u + '$. Then $' + u + ' \\times ' + r[j] + ' = ' + a + '$.'; }
      else { q = head + nm[i] + ' and ' + nm[j] + ' get ' + gbp((r[i] + r[j]) * u) + ' altogether. How much does ' + nm[3 - i - j] + ' get?'; a = r[3 - i - j] * u; why = 'This money covers ' + (r[i] + r[j]) + ' parts, so one part is ' + u + '. Then $' + u + ' \\times ' + r[3 - i - j] + ' = ' + a + '$.'; }
      return money(q, a, why);
    });
  }
  B['1-7-T2'] = { title: 'Share an amount in a given ratio', items: [
    share('from-total', 'total'), share('from-total', 'total'), share('from-one', 'one'), share('from-one', 'one'), share('from-two', 'two'), share('from-two', 'two'),
    G('parts', function () { var r = three(); return num('Money is shared in the ratio $' + r.join(' : ') + '$. How many parts are there altogether?', r[0] + r[1] + r[2], '$' + r.join(' + ') + ' = ' + (r[0] + r[1] + r[2]) + '$.'); }),
    G('largest', function () { var r = three(), s = r[0] + r[1] + r[2], u = rint(5, 30), big = Math.max.apply(null, r); return money('Share ' + gbp(s * u) + ' in the ratio $' + r.join(' : ') + '$. Find the largest share.', big * u, 'One part is ' + u + '. The largest share has ' + big + ' parts.'); }),
    G('pence', function () { var c = coprime(), s = c[0] + c[1], u = rint(3, 30) + 0.5; return money('Share ' + gbp(s * u) + ' in the ratio $' + c[0] + ' : ' + c[1] + '$. How much is the first share?', c[0] * u, 'One part is $' + cash(s * u) + ' \\div ' + s + ' = ' + u.toFixed(2) + '$.'); }),
    G('method', function () { var r = three(), s = r[0] + r[1] + r[2], u = rint(5, 30); return mcq('Ali, Bo and Cy share money in the ratio $' + r.join(' : ') + '$. Ali gets ' + gbp(r[0] * u) + '. How do you find one part?', '$' + (r[0] * u) + ' \\div ' + r[0] + '$', ['$' + (r[0] * u) + ' \\div ' + s + '$', '$' + (r[0] * u) + ' \\times ' + r[0] + '$', '$' + (r[0] * u) + ' \\div ' + (r[1] + r[2]) + '$', '$' + (r[0] * u) + ' \\times ' + s + '$'], 'The money given is Ali\'s ' + r[0] + ' parts only.'); })
  ] };

  function recipe(skill, food, ing, unit, back) {
    return G(skill, function () {
      var p = pick([4, 6, 8]), per = pick([15, 25, 30, 40, 50, 75]), amt = p * per, q = pick([2, 3, 10, 12, 14, 15, 18, 20]);
      while (q === p) q = pick([10, 12, 14, 18]);
      var nw = q * per;
      if (back) return num('A recipe for ' + p + ' people uses ' + amt + ' ' + unit + ' of ' + ing + ' to make ' + food + '. You have ' + t(nw) + ' ' + unit + '. How many people can you feed?', q, 'Scale factor $= ' + m(nw) + ' \\div ' + amt + ' = \\frac{' + q + '}{' + p + '}$. Then $\\frac{' + q + '}{' + p + '} \\times ' + p + ' = ' + q + '$.', { unit: 'people', tol: 0.01 });
      return num('A recipe for ' + p + ' people uses ' + amt + ' ' + unit + ' of ' + ing + ' to make ' + food + '. How much ' + ing + ' is needed for ' + q + ' people?', nw, 'Scale factor $= ' + q + ' \\div ' + p + '$. So $' + amt + ' \\div ' + p + ' \\times ' + q + ' = ' + m(nw) + '$.', { unit: unit, tol: 0.01 });
    });
  }
  B['1-7-T3'] = { title: 'Recipe scaling', items: [
    recipe('scale-up', 'bread', 'flour', 'g'), recipe('scale-up', 'soup', 'water', 'ml'), recipe('scale-up', 'a pie', 'butter', 'g'), recipe('scale-up', 'rice pudding', 'milk', 'ml'),
    recipe('backwards', 'pancakes', 'milk', 'ml', true), recipe('backwards', 'biscuits', 'sugar', 'g', true), recipe('backwards', 'curry', 'rice', 'g', true),
    G('scale-factor', function () { var p = pick([4, 5, 8, 10]), q = p * pick([1.5, 2.5, 3, 0.5]); if (q !== Math.round(q)) q = p * 3; return num('A recipe is for ' + p + ' people. You cook for ' + q + ' people. What is the scale factor?', q / p, '$' + q + ' \\div ' + p + ' = ' + t(q / p) + '$.'); }),
    G('limiting', function () { var k = rint(3, 6), j = k + rint(1, 3), flip = pick([true, false]); var a = flip ? j : k, b = flip ? k : j; return num('For 4 people a cake uses 100 g of sugar and 3 eggs. You have ' + (100 * a) + ' g of sugar and ' + (3 * b) + ' eggs. What is the largest number of people you can feed?', 4 * k, 'The sugar feeds ' + (4 * a) + ' and the eggs feed ' + (4 * b) + '. Take the smaller one.', { unit: 'people' }); }),
    G('method', function () { var p = pick([4, 6]), q = pick([10, 15, 18]), a = rint(2, 9) * 60; return mcq('A recipe for ' + p + ' people needs ' + a + ' g of pasta. Which gives the amount for ' + q + ' people?', '$' + a + ' \\times \\frac{' + q + '}{' + p + '}$', ['$' + a + ' \\times \\frac{' + p + '}{' + q + '}$', '$' + a + ' + ' + (q - p) + '$', '$' + a + ' \\times ' + q + '$'], 'Multiply by new number divided by old number.'); })
  ] };

  function pair() { var r = shuf([rint(2, 3), rint(4, 6), rint(7, 10)]); return r; }
  function diffItem(skill, ask) {
    return G(skill, function () {
      var r = pair(), u = rint(3, 45), i = 0, j = 1; if (r[i] < r[j]) { i = 1; j = 0; }
      var nm = shuf(NAMES).slice(0, 3), d = (r[i] - r[j]) * u, s = r[0] + r[1] + r[2], k = 2;
      var head = nm[0] + ', ' + nm[1] + ' and ' + nm[2] + ' share sweets in the ratio $' + r.join(' : ') + '$. ' + nm[i] + ' gets ' + d + ' more sweets than ' + nm[j] + '. ';
      var q = ask === 'total' ? 'How many sweets are there altogether?' : ask === 'third' ? 'How many sweets does ' + nm[k] + ' get?' : 'How many sweets does ' + nm[i] + ' get?';
      var n = ask === 'total' ? s : ask === 'third' ? r[k] : r[i];
      return num(head + q, n * u, 'The difference is ' + (r[i] - r[j]) + ' parts, so one part is $' + d + ' \\div ' + (r[i] - r[j]) + ' = ' + u + '$. Then $' + u + ' \\times ' + n + ' = ' + (n * u) + '$.');
    });
  }
  B['1-7-T4'] = { title: 'Difference between two shares', items: [
    diffItem('find-total', 'total'), diffItem('find-total', 'total'), diffItem('find-share', 'share'), diffItem('find-share', 'share'), diffItem('find-third', 'third'), diffItem('find-third', 'third'),
    G('find-difference', function () { var c = coprime(), a = Math.max(c[0], c[1]), b = Math.min(c[0], c[1]), u = rint(4, 40); return money('Share ' + gbp((a + b) * u) + ' in the ratio $' + a + ' : ' + b + '$. How much more is the bigger share than the smaller share?', (a - b) * u, 'One part is ' + u + '. The difference is ' + (a - b) + ' parts.'); }),
    G('find-difference', function () { var r = [2, rint(3, 6), rint(7, 11)], s = r[0] + r[1] + r[2], u = rint(4, 40); return num('A rope of ' + (s * u) + ' cm is cut in the ratio $' + r.join(' : ') + '$. How much longer is the longest piece than the shortest?', (r[2] - 2) * u, 'One part is ' + u + ' cm. The difference is ' + (r[2] - 2) + ' parts.', { unit: 'cm' }); }),
    G('method', function () { var b = rint(2, 4), a = b + rint(2, 5), u = rint(5, 40), d = (a - b) * u; return mcq('Sand and stone are in the ratio $' + a + ' : ' + b + '$. There is ' + d + ' kg more sand than stone. How do you find one part?', '$' + d + ' \\div ' + (a - b) + '$', ['$' + d + ' \\div ' + (a + b) + '$', '$' + d + ' \\div ' + a + '$', '$' + d + ' \\div ' + b + '$', '$' + d + ' \\times ' + (a - b) + '$'], 'A difference matches the difference in parts.'); }),
    G('two-people', function () { var b = rint(2, 4), a = b + rint(1, 5), u = rint(3, 20), d = (a - b) * u; return num('The ages of Mo and Jo are in the ratio $' + a + ' : ' + b + '$. Mo is ' + d + ' years older. How old is Jo?', b * u, 'One part is $' + d + ' \\div ' + (a - b) + ' = ' + u + '$. Jo has ' + b + ' parts.', { unit: 'years' }); })
  ] };

  function tot(skill, f) { return G(skill, function () { var c = coprime(), u = rint(3, 25); while (c[0] < 2) c = coprime(); return f(c[0], c[1], u); }); }
  B['1-7-T5'] = { title: 'Find the total from one share', items: [
    tot('find-total', function (a, b, u) { return num('Red and blue beads are in the ratio $' + a + ' : ' + b + '$. There are ' + (a * u) + ' red beads. How many beads are there altogether?', (a + b) * u, 'One part is $' + (a * u) + ' \\div ' + a + ' = ' + u + '$. All ' + (a + b) + ' parts make ' + ((a + b) * u) + '.'); }),
    tot('find-total', function (a, b, u) { return money('Kim and Lee share money in the ratio $' + a + ' : ' + b + '$. Lee gets ' + gbp(b * u) + '. How much money do they share?', (a + b) * u, 'One part is ' + u + '. The total is $' + u + ' \\times ' + (a + b) + '$.'); }),
    tot('find-other', function (a, b, u) { return num('The ages of Mark and Sue are in the ratio $' + a + ' : ' + b + '$. Mark is ' + (a * u) + ' years old. How old is Sue?', b * u, 'One part is $' + (a * u) + ' \\div ' + a + ' = ' + u + '$. Sue has ' + b + ' parts.', { unit: 'years' }); }),
    tot('find-other', function (a, b, u) { return num('Sand and cement are in the ratio $' + a + ' : ' + b + '$. You use ' + (b * u) + ' kg of cement. How much sand do you need?', a * u, 'One part is ' + u + ' kg. Sand has ' + a + ' parts.', { unit: 'kg' }); }),
    tot('from-sum', function (a, b, u) { return num('Two numbers are in the ratio $' + a + ' : ' + b + '$. Their sum is ' + ((a + b) * u) + '. What is the bigger number?', Math.max(a, b) * u, 'The sum fills all ' + (a + b) + ' parts, so one part is ' + u + '.'); }),
    tot('from-sum', function (a, b, u) { return num('Teachers and students are in the ratio $' + a + ' : ' + b + '$. There are ' + ((a + b) * u) + ' people in total. How many are students?', b * u, 'One part is $' + ((a + b) * u) + ' \\div ' + (a + b) + ' = ' + u + '$.'); }),
    tot('method', function (a, b, u) { return mcq('Cats and dogs are in the ratio $' + a + ' : ' + b + '$. There are ' + (b * u) + ' dogs. How do you find one part?', '$' + (b * u) + ' \\div ' + b + '$', ['$' + (b * u) + ' \\div ' + a + '$', '$' + (b * u) + ' \\div ' + (a + b) + '$', '$' + (b * u) + ' \\times ' + b + '$'], 'The dogs fill the ' + b + ' parts only.'); }),
    tot('three-way', function (a, b, u) { var c = rint(2, 7); return num('Flour, sugar and oil are in the ratio $' + a + ' : ' + b + ' : ' + c + '$. There are ' + (c * u) + ' g of oil. Find the total mass.', (a + b + c) * u, 'One part is ' + u + ' g. There are ' + (a + b + c) + ' parts.', { unit: 'g' }); }),
    tot('three-way', function (a, b, u) { var c = rint(2, 7); return num('Gold, silver and copper are in the ratio $' + a + ' : ' + b + ' : ' + c + '$. There are ' + (a * u) + ' g of gold. How much copper is there?', c * u, 'One part is ' + u + ' g. Copper has ' + c + ' parts.', { unit: 'g' }); }),
    tot('find-total', function (a, b, u) { return num('For every ' + a + ' home fans there are ' + b + ' away fans. There are ' + (a * u * 100) + ' home fans. How many fans are there in total?', (a + b) * u * 100, 'One part is ' + (u * 100) + '. Multiply by ' + (a + b) + '.'); })
  ] };

  B['1-7-T6'] = { title: 'Map scales', items: [
    G('write-scale', function () { var k = pick([50, 100, 200, 250, 500]), n = k * 100; return num('On a map, 1 cm represents ' + k + ' m. The scale is $1 : n$. Find $n$.', n, k + ' m is $' + k + ' \\times 100 = ' + m(n) + '$ cm.'); }),
    G('write-scale', function () { var k = pick([2, 3, 4, 5, 8]), n = k * 100000; return num('On a map, 1 cm represents ' + k + ' km. The scale is $1 : n$. Find $n$.', n, '1 km is $100{,}000$ cm, so ' + k + ' km is $' + m(n) + '$ cm.'); }),
    G('write-scale', function () { var cm = pick([2, 4, 5]), per = pick([50, 100, 200, 500]), d = cm * per; return num('A length of ' + cm + ' cm on a map is ' + t(d) + ' m in real life. The scale is $1 : n$. Find $n$.', per * 100, '1 cm is ' + per + ' m, which is $' + m(per * 100) + '$ cm.'); }),
    G('real-distance', function () { var n = pick([25000, 50000, 100000, 200000]), d = rint(3, 18); return num('A map has scale $1 : ' + m(n) + '$. Two towns are ' + d + ' cm apart on the map. Find the real distance in km.', d * n / 100000, '$' + d + ' \\times ' + m(n) + ' = ' + m(d * n) + '$ cm, which is ' + t(d * n / 100000) + ' km.', { unit: 'km' }); }),
    G('real-distance', function () { var k = pick([20, 50, 200, 500]), d = rint(3, 25) + pick([0, 0.5]); return num('On a plan, 1 cm represents ' + k + ' m. A road is ' + d + ' cm on the plan. Find the real length in metres.', d * k, '$' + d + ' \\times ' + k + ' = ' + m(d * k) + '$.', { unit: 'm' }); }),
    G('map-distance', function () { var n = pick([25000, 50000, 200000]), d = rint(3, 18), km = d * n / 100000; return num('A map has scale $1 : ' + m(n) + '$. A real distance is ' + t(km) + ' km. Find the distance on the map in cm.', d, t(km) + ' km is $' + m(d * n) + '$ cm. Divide by ' + t(n) + '.', { unit: 'cm' }); }),
    G('map-distance', function () { var k = pick([2, 4, 5]), d = rint(3, 20) + pick([0, 0.5]); return num('1 cm on a map represents ' + k + ' km. Two villages are ' + t(d * k) + ' km apart. How far apart are they on the map?', d, '$' + t(d * k) + ' \\div ' + k + ' = ' + d + '$.', { unit: 'cm' }); }),
    G('units', function () { var k = rint(2, 9); return num('How many centimetres are there in ' + k + ' km?', k * 100000, '1 km $= 1000$ m $= 100{,}000$ cm.', { unit: 'cm' }); }),
    G('method', function () { var k = pick([200, 400, 500]); return mcq('1 cm on a map represents ' + k + ' m. Which is the scale?', '$1 : ' + m(k * 100) + '$', ['$1 : ' + m(k) + '$', '$1 : ' + m(k * 10) + '$', '$1 : ' + m(k * 1000) + '$'], 'Change ' + k + ' m into cm first.'); }),
    G('from-ratio', function () { var k = pick([2, 3, 5, 15]), n = k * 10000; return num('A map scale is $1 : ' + m(n) + '$. How many metres does 1 cm on the map represent?', k * 100, '$' + m(n) + '$ cm $\\div 100 = ' + (k * 100) + '$ m.', { unit: 'm' }); })
  ] };

  B['1-7-T7'] = { title: 'Scale models', items: [
    G('to-model', function () { var k = pick([20, 25, 50, 100, 200]), real = rint(3, 45), a = real * 100 / k; return num('A model has scale $1 : ' + k + '$. The real object is ' + real + ' m long. Find the length of the model in cm.', a, '$' + real + ' \\div ' + k + ' = ' + t(real / k) + '$ m $= ' + t(a) + '$ cm.', { unit: 'cm' }); }),
    G('to-model', function () { var k = pick([10, 20, 50]), a = rint(4, 60), real = a * k; return num('A plan uses scale $1 : ' + k + '$. A real table is ' + real + ' cm long. How long is it on the plan, in cm?', a, '$' + real + ' \\div ' + k + ' = ' + a + '$.', { unit: 'cm' }); }),
    G('to-real', function () { var k = pick([50, 100, 200, 400]), cm = rint(4, 60); return num('A model has scale $1 : ' + k + '$. The model is ' + cm + ' cm long. Find the real length in metres.', cm * k / 100, '$' + cm + ' \\times ' + k + ' = ' + m(cm * k) + '$ cm $= ' + t(cm * k / 100) + '$ m.', { unit: 'm' }); }),
    G('to-real', function () { var k = pick([12, 18, 24, 32, 72]), cm = rint(3, 20); return num('A toy car is made to a scale of $1 : ' + k + '$. The toy is ' + cm + ' cm long. Find the real length in cm.', cm * k, '$' + cm + ' \\times ' + k + ' = ' + (cm * k) + '$.', { unit: 'cm' }); }),
    G('find-scale', function () { var k = pick([20, 25, 40, 50, 200]), cm = rint(4, 30), real = cm * k / 100; return num('A model is ' + cm + ' cm long. The real object is ' + t(real) + ' m long. The scale is $1 : n$. Find $n$.', k, t(real) + ' m $= ' + m(cm * k) + '$ cm. Then $' + m(cm * k) + ' \\div ' + cm + ' = ' + k + '$.'); }),
    G('find-scale', function () { var k = pick([25, 50, 100, 150]), a = rint(3, 12), b = a + rint(2, 10); return num('A model tower is ' + a + ' cm tall and the real tower is ' + t(a * k / 100) + ' m tall. The model door is ' + b + ' mm tall. How tall is the real door, in mm?', b * k, 'The scale is $1 : ' + k + '$. So $' + b + ' \\times ' + k + ' = ' + m(b * k) + '$.', { unit: 'mm' }); }),
    G('two-lengths', function () { var k = pick([2, 3, 4, 5]), a = rint(5, 20), b = rint(21, 40); return num('A model bridge is ' + a + ' cm high and ' + b + ' cm long. The real bridge is ' + (a * k) + ' m high. How long is the real bridge, in metres?', b * k, 'Each 1 cm is ' + k + ' m. So $' + b + ' \\times ' + k + ' = ' + (b * k) + '$.', { unit: 'm' }); }),
    G('method', function () { var k = pick([72, 144, 200]), real = rint(20, 60); return mcq('A model plane has scale $1 : ' + k + '$. The real plane is ' + real + ' m long. Which gives the model length in cm?', '$' + real + ' \\div ' + k + ' \\times 100$', ['$' + real + ' \\times ' + k + ' \\times 100$', '$' + real + ' \\div ' + k + ' \\div 100$', '$' + real + ' \\times ' + k + ' \\div 100$'], 'A model is smaller, so divide. Then change m to cm.'); }),
    G('meaning', function () { var k = pick([30, 60, 150, 250]); return mcq('What does a model scale of $1 : ' + k + '$ mean?', '1 cm on the model is ' + k + ' cm on the real object.', ['1 cm on the model is ' + k + ' m on the real object.', 'The model is ' + k + ' times bigger than the real object.', '1 cm on the real object is ' + k + ' cm on the model.'], 'Both sides of a scale use the same unit.'); }),
    G('units', function () { var k = pick([100, 200, 500]), real = rint(2, 30) * k / 10; return num('A model has scale $1 : ' + k + '$. A real wall is ' + t(real) + ' m long. Find the model length in mm.', real * 1000 / k, '$' + t(real) + '$ m is $' + m(real * 1000) + '$ mm. Divide by ' + k + '.', { unit: 'mm' }); })
  ] };

  function move(skill, f) {
    return G(skill, function () {
      var c = coprime(), a = Math.max(c[0], c[1]), b = Math.min(c[0], c[1]), d = pick([3, 4, 5]), n = rint(1, d - 1), u = d * rint(2, 12);
      while (gcd(n, d) !== 1) n = rint(1, d - 1);
      var A = a * u, Bv = b * u, x = A * n / d;
      var head = 'Ann and Ben share ' + gbp(A + Bv) + ' in the ratio $' + a + ' : ' + b + '$. Ann then gives $\\frac{' + n + '}{' + d + '}$ of her share to Ben. ';
      return f(head, A, Bv, x, n, d);
    });
  }
  function ratioOpts(q, x, y, x0, y0, why) {
    var g = gcd(x, y), a = x / g, b = y / g, g0 = gcd(x0, y0);
    return mcq(q, rat(a, b), [rat(b, a), rat(x0 / g0, y0 / g0), rat(a + 1, b), rat(a, b + 1), rat(a + 2, b)], why);
  }
  B['1-7-T8'] = { title: 'The ratio changes after a transfer', items: [
    move('amount-moved', function (h, A, Bv, x, n, d) { return money(h + 'How much money does Ann give?', x, 'Ann has ' + A + '. $\\frac{' + n + '}{' + d + '}$ of ' + A + ' is ' + x + '.'); }),
    move('new-share', function (h, A, Bv, x) { return money(h + 'How much does Ben have now?', Bv + x, 'Ben had ' + Bv + ' and gets ' + x + '.'); }),
    move('new-share', function (h, A, Bv, x) { return money(h + 'How much does Ann have now?', A - x, 'Ann had ' + A + ' and gives away ' + x + '.'); }),
    move('new-ratio', function (h, A, Bv, x) { return ratioOpts(h + 'Find the new ratio Ann : Ben in its simplest form.', A - x, Bv + x, A, Bv, 'New shares are ' + (A - x) + ' and ' + (Bv + x) + '. Then simplify.'); }),
    move('new-ratio', function (h, A, Bv, x) { return ratioOpts(h + 'Find the new ratio Ben : Ann in its simplest form.', Bv + x, A - x, Bv, A, 'New shares are ' + (Bv + x) + ' and ' + (A - x) + '. Then simplify.'); }),
    G('fixed-move', function () { var a = rint(4, 8), b = rint(1, 3), u = rint(5, 30), x = rint(1, u - 1), A = a * u, Bv = b * u; return ratioOpts('Red and blue counters are in the ratio $' + a + ' : ' + b + '$. There are ' + (A + Bv) + ' counters. ' + x + ' red counters are painted blue. Find the new ratio red : blue.', A - x, Bv + x, A, Bv, 'Red $' + A + ' - ' + x + ' = ' + (A - x) + '$ and blue $' + Bv + ' + ' + x + ' = ' + (Bv + x) + '$.'); }),
    G('make-equal', function () { var a = rint(4, 9), b = rint(1, a - 2), u = 2 * rint(2, 20); return num('Tia and Uma share ' + ((a + b) * u) + ' stickers in the ratio $' + a + ' : ' + b + '$. How many must Tia give to Uma so that they have the same number?', (a - b) * u / 2, 'They have ' + (a * u) + ' and ' + (b * u) + '. Each needs ' + ((a + b) * u / 2) + '.'); }),
    G('added', function () { var a = rint(2, 5), b = a + rint(1, 4), u = rint(3, 15), x = rint(2, 12); return ratioOpts('Boys and girls are in the ratio $' + a + ' : ' + b + '$. There are ' + ((a + b) * u) + ' children. ' + x + ' more boys join. Find the new ratio boys : girls.', a * u + x, b * u, a * u, b * u, 'Now there are ' + (a * u + x) + ' boys and ' + (b * u) + ' girls.'); }),
    G('percent-move', function () { var a = rint(3, 7), b = rint(1, 2), u = rint(2, 20) * 10, p = pick([10, 20, 30]); var x = a * u * p / 100; return money('Vi and Wes share ' + gbp((a + b) * u) + ' in the ratio $' + a + ' : ' + b + '$. Vi gives ' + p + '% of her share to Wes. How much does Wes have now?', b * u + x, 'Vi had ' + (a * u) + ', so she gives ' + x + '. Wes has $' + (b * u) + ' + ' + x + '$.'); }),
    G('backwards', function () { var a = rint(5, 9), b = rint(1, 3), u = rint(3, 25), x = rint(1, u); return num('Xan and Yu have money in the ratio $' + a + ' : ' + b + '$. Xan gives ' + gbp(x) + ' to Yu. Now Xan has ' + gbp(a * u - x) + '. How much does Yu have now?', b * u + x, 'Xan first had ' + (a * u) + ', so one part is ' + u + '. Yu now has $' + (b * u) + ' + ' + x + '$.', { unit: 'pounds' }); })
  ] };

  function mixed(skill, f) {
    return G(skill, function () {
      var r = shuf([2, 3, 5]), u = 12 * rint(1, 5), a = r[0] * u, b = r[1] * u, c = r[2] * u;
      var T = a + b + c, sa = a * 3 / 4, sb = b * 2 / 3;
      var head = 'A baker makes ' + T + ' cakes: lemon, plum and coffee in the ratio $' + r.join(' : ') + '$. He sells $\\frac{3}{4}$ of the lemon cakes, $\\frac{2}{3}$ of the plum cakes and all of the coffee cakes. ';
      return f(head, a, b, c, sa, sb, T);
    });
  }
  B['1-7-T9'] = { title: 'Ratio combined with fractions or a second ratio', items: [
    mixed('group-size', function (h, a) { return num(h + 'How many lemon cakes did he make?', a, 'Share the total in the ratio. Lemon gets ' + a + '.'); }),
    mixed('fraction-of-group', function (h, a, b, c, sa) { return num(h + 'How many lemon cakes did he sell?', sa, '$\\frac{3}{4} \\times ' + a + ' = ' + sa + '$.'); }),
    mixed('total-sold', function (h, a, b, c, sa, sb) { return num(h + 'How many cakes did he sell altogether?', sa + sb + c, '$' + sa + ' + ' + sb + ' + ' + c + ' = ' + (sa + sb + c) + '$.'); }),
    mixed('total-sold', function (h, a, b, c, sa, sb, T) { return num(h + 'How many cakes were not sold?', T - sa - sb - c, 'Lemon left ' + (a - sa) + ', plum left ' + (b - sb) + ', coffee left 0.'); }),
    mixed('money', function (h, a, b, c, sa, sb) { var v = sa * 2 + sb * 3 + c * 4; return money(h + 'Lemon cakes cost £2, plum cakes £3 and coffee cakes £4. How much money does he take?', v, '$' + sa + ' \\times 2 + ' + sb + ' \\times 3 + ' + c + ' \\times 4 = ' + v + '$.'); }),
    G('join-ratios', function () { var a = rint(1, 3), b = rint(2, 4), c = b + rint(1, 3), d = rint(2, 7); var x = a * c, y = b * c, z = b * d, g = gcd(gcd(x, y), z); var right = '$' + [x / g, y / g, z / g].join(' : ') + '$'; return mcq('$P : Q = ' + a + ' : ' + b + '$ and $Q : R = ' + c + ' : ' + d + '$. Find $P : Q : R$.', right, ['$' + [a, b, d].join(' : ') + '$', '$' + [a, c, d].join(' : ') + '$', '$' + [z / g, y / g, x / g].join(' : ') + '$', '$' + [x / g + 1, y / g, z / g].join(' : ') + '$'], 'Make $Q$ the same in both: $' + x + ' : ' + y + '$ and $' + y + ' : ' + z + '$.'); }),
    G('join-ratios', function () { var a = pick([1, 3, 5]), c = 3, d = pick([4, 5, 7]), u = rint(2, 12); var x = a * c, y = 2 * c, z = 2 * d; return num('Red : green $= ' + a + ' : 2$ and green : yellow $= ' + c + ' : ' + d + '$. There are ' + (x * u) + ' red sweets. How many yellow sweets are there?', z * u, 'Joined ratio is $' + x + ' : ' + y + ' : ' + z + '$. One part is ' + u + '.'); }),
    G('second-ratio', function () { var u = 10 * rint(1, 6); return num((7 * u) + ' tickets are adult and child in the ratio $4 : 3$. The adult tickets are online and shop in the ratio $3 : 1$. How many adult tickets are sold online?', 3 * u, 'Adults $= ' + (4 * u) + '$. Then $\\frac{3}{4}$ of them are online.'); }),
    G('second-ratio', function () { var u = 12 * rint(1, 6); return prob('A box has red and blue pens in the ratio $1 : 2$. $\\frac{1}{4}$ of the red pens and $\\frac{1}{2}$ of the blue pens are new. What fraction of all the pens are new?', 5, 12, [[3, 8], [3, 4], [1, 4]], 'Out of 3 parts: new $= \\frac{1}{4} + 1 = \\frac{5}{4}$ parts, and $\\frac{5}{4} \\div 3 = \\frac{5}{12}$.'); }),
    G('money', function () { var u = 5 * rint(2, 12), p = rint(6, 9), q = rint(3, 5); var a = 2 * u, b = 3 * u, v = a * 4 / 5 * p + b * q; return money((5 * u) + ' tickets are adult and child in the ratio $2 : 3$. $\\frac{4}{5}$ of the adult tickets are sold at ' + gbp(p) + ' each. All the child tickets are sold at ' + gbp(q) + ' each. Find the total money.', v, 'Adults sold ' + (a * 4 / 5) + ', children ' + b + '. Multiply by the prices and add.'); })
  ] };
})();
