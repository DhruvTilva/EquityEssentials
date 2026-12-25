/* © Friendly Penny. All rights reserved. Copying or rebuilding this website, by hand or with an AI tool, is not allowed without written permission: https://dhruvtilva.github.io/EquityEssentials/terms/#copying */
/* Pay, home and pension maths for the countries other than India. No DOM access, so Node can test it.
   Sources: US: IRS Topic 751, SSA, and each state's 2026 and 2027 rules. Canada: CRA T4127 for 2026 and 2027, provincial land title pages.
   UK: GOV.UK, Scottish Budget 2026-27, gov.wales. Australia: ATO 2026-27 and each state revenue office. */
(function (root) {
  const C = typeof module !== 'undefined' ? require('./calc.js') : root.Calc;
  const W = typeof module !== 'undefined' ? require('./world-calc.js') : root.World, { WORLD, bandTax, usBands, put } = W, X = Infinity, pct = (n) => n / 100;
  // '100:1 200:2 :3' means 1% up to 100, 2% up to 200 and 3% on the rest.
  const B = (s) => s.split(' ').map((p) => p.split(':')).map(([top, r]) => [top ? +top : X, +r]);
  const wide = (b, n) => b.map(([t, r]) => [t * n, r]);

  /* ---------- US states, 2026 ---------- */
  // [name, single bands, couple bands (a number multiplies the single ones), head of household bands, amount taken off income, credit taken off tax, special rule]
  const none = (n) => [n, ':0'], FED = 'fed', S = {
    AL: ['Alabama', '500:2 3000:4 :5', 2, 1, [4500, 11500, 8200], 0, 'al'], AK: none('Alaska'), AZ: ['Arizona', ':2.5', 1, 1, FED],
    AR: ['Arkansas', '5600:0 11200:2 16000:3 26400:3.4 :3.7', 1, 1, [2470, 4940, 2470], [29, 58, 29], 'ar'],
    CA: ['California', '11456:1 27157:2 42861:4 59498:6 75197:8 384109:9.3 460927:10.3 768213:11.3 :12.3', 2, '22927:1 54316:2 70018:4 86654:6 102356:8 522385:9.3 626864:10.3 1044771:11.3 :12.3', [5900, 11800, 11800], [158, 316, 158], 'ca'],
    CO: ['Colorado', ':4.4', 1, 1, FED], CT: ['Connecticut', '10000:2 50000:4.5 100000:5.5 200000:6 250000:6.5 500000:6.9 :6.99', 2, '16000:2 80000:4.5 160000:5.5 320000:6 400000:6.5 800000:6.9 :6.99', 0, 0, 'ct'],
    DE: ['Delaware', '2000:0 5000:2.2 10000:3.9 20000:4.8 25000:5.2 60000:5.55 :6.6', 1, 1, [3250, 6500, 3250], [110, 220, 110]],
    DC: ['District of Columbia', '10000:4 40000:6 60000:6.5 250000:8.5 500000:9.25 1000000:9.75 :10.75', 1, 1, [15000, 30000, 22500]], FL: none('Florida'), GA: ['Georgia', ':4.99', 1, 1, [15000, 30000, 15000]],
    HI: ['Hawaii', '9600:1.4 14400:3.2 19200:5.5 24000:6.4 36000:6.8 48000:7.2 125000:7.6 175000:7.9 225000:8.25 275000:9 325000:10 :11', 2, 1.5, [9144, 18288, 13144]], ID: ['Idaho', '4811:0 :5.3', 2, 2, FED],
    IL: ['Illinois', ':4.95', 1, 1, [2850, 5700, 2850]], IN: ['Indiana', ':2.95', 1, 1, [1000, 2000, 1000], 0, 'local'], IA: ['Iowa', ':3.8', 1, 1, FED, [40, 80, 80]], KS: ['Kansas', '23000:5.2 :5.58', 2, 1, [12765, 26560, 17590]],
    KY: ['Kentucky', ':3.5', 1, 1, [3360, 3360, 3360], 0, 'local'], LA: ['Louisiana', ':3', 1, 1, [12838, 25676, 25676]], ME: ['Maine', '27400:5.8 64850:6.75 :7.15', '54850:5.8 129750:6.75 :7.15', '41100:5.8 97300:6.75 :7.15', [20850, 41700, 28700]],
    MD: ['Maryland', '1000:2 2000:3 3000:4 100000:4.75 125000:5 150000:5.25 250000:5.5 500000:5.75 1000000:6.25 :6.5', '1000:2 2000:3 3000:4 150000:4.75 175000:5 225000:5.25 300000:5.5 600000:5.75 1200000:6.25 :6.5', 'j', [6550, 13100, 9900], 0, 'local'],
    MA: ['Massachusetts', '1107750:5 :9', 1, 1, [6400, 10800, 8800]], MI: ['Michigan', ':4.25', 1, 1, [5900, 11800, 5900], 0, 'local'], MN: ['Minnesota', '33310:5.35 109430:6.8 203150:7.85 :9.85', '48700:5.35 193480:6.8 337930:7.85 :9.85', '41010:5.35 164800:6.8 270060:7.85 :9.85', [15300, 30600, 23000]],
    MS: ['Mississippi', '10000:0 :4', 1, 1, [8300, 16600, 11400]], MO: ['Missouri', '1348:0 2696:2 4044:2.5 5392:3 6740:3.5 8088:4 9436:4.5 :4.7', 1, 1, FED, 0, 'mo'], MT: ['Montana', '47500:4.7 :5.65', 2, 1.5, FED],
    NE: ['Nebraska', '4130:2.46 24760:3.51 :4.55', '8250:2.46 49530:3.51 :4.55', '7700:2.46 39620:3.51 :4.55', [8850, 17700, 12950], [176, 352, 176]], NV: none('Nevada'), NH: none('New Hampshire'),
    NJ: ['New Jersey', '20000:1.4 35000:1.75 40000:3.5 75000:5.525 500000:6.37 1000000:8.97 :10.75', '20000:1.4 50000:1.75 70000:2.45 80000:3.5 150000:5.525 500000:6.37 1000000:8.97 :10.75', 'j', [1000, 2000, 1000]],
    NM: ['New Mexico', '5500:1.5 16500:3.2 33500:4.3 66500:4.7 210000:4.9 :5.9', '8000:1.5 25000:3.2 50000:4.3 100000:4.7 315000:4.9 :5.9', 'j', FED],
    NY: ['New York', '8500:3.9 11700:4.4 13900:5.15 80650:5.4 215400:5.9 1077550:6.85 5000000:9.65 25000000:10.3 :10.9', '17150:3.9 23600:4.4 27900:5.15 161550:5.4 323200:5.9 2155350:6.85 5000000:9.65 25000000:10.3 :10.9', '12800:3.9 17650:4.4 20900:5.15 107650:5.4 269300:5.9 1616450:6.85 5000000:9.65 25000000:10.3 :10.9', [8000, 16050, 11200], 0, 'city'],
    NC: ['North Carolina', ':3.99', 1, 1, [12750, 25500, 19125]], ND: ['North Dakota', '49575:0 250400:1.95 :2.5', '82800:0 304850:1.95 :2.5', '66400:0 277600:1.95 :2.5', FED], OH: ['Ohio', ':2.75', 1, 1, 0, 0, 'oh'],
    OK: ['Oklahoma', '3750:0 4900:2.5 7200:3.5 :4.5', '7500:0 9800:2.5 14400:3.5 :4.5', 'j', [7350, 14700, 10350]], OR: ['Oregon', '4550:4.75 11400:6.75 125000:8.75 :9.9', '9100:4.75 22800:6.75 250000:8.75 :9.9', 'j', [2910, 5820, 4680], 0, 'or'],
    PA: ['Pennsylvania', ':3.07', 1, 1, 0, 0, 'local'], RI: ['Rhode Island', '82050:3.75 186450:4.75 :5.99', 1, 1, [16450, 32900, 22050], 0, 'ri'], SC: ['South Carolina', '30000:1.99 :5.21', 1, 1, 0, 0, 'sc'], SD: none('South Dakota'), TN: none('Tennessee'), TX: none('Texas'),
    UT: ['Utah', ':4.45', 1, 1, 0, 0, 'ut'], VT: ['Vermont', '50750:3.35 122850:6.6 256300:7.6 :8.75', '84700:3.35 204750:6.6 312050:7.6 :8.75', '68000:3.35 175500:6.6 284150:7.6 :8.75', [12950, 25900, 16750]], VA: ['Virginia', '3000:2 5000:3 17000:5 :5.75', 1, 1, [9680, 19360, 9680]],
    WA: none('Washington'), WV: ['West Virginia', '10000:2.11 25000:2.81 40000:3.16 60000:4.22 :4.58', 1, 1, [2000, 4000, 2000]], WI: ['Wisconsin', '15110:3.5 51950:4.4 332720:5.3 :7.65', '20150:3.5 69260:4.4 443630:5.3 :7.65', 1, 0, 0, 'wi'], WY: none('Wyoming'),
  };
  const states = Object.fromEntries(Object.entries(S).map(([k, [n, s, j = 1, h = 1, off = 0, credit = 0, rule = '']]) => {
    const single = B(s), of = (x, joint) => (typeof x === 'number' ? wide(single, x) : x === 'j' ? joint : B(x)), joint = of(j);
    return [k, { n, single, joint, head: of(h, joint), off, credit, rule }];
  }));

  // Laws that start on 1 January 2027, checked in December 2026. The older rules stay for the 2026 tax year.
  {
    const next = (code, single, joint, head) => { const s = states[code]; s.before = { single: s.single, joint: s.joint, head: s.head }; s.single = B(single); s.joint = B(joint || single); s.head = B(head || single); };
    const rates = (code, change) => { const s = states[code]; s.before = { single: s.single, joint: s.joint, head: s.head }; for (const k of ['single', 'joint', 'head']) s[k] = s[k].map(([t, r], i, all) => [t, change(r, i, all.length)]); };
    next('CO', '25000:3.7 100000:4.2 500000:4.4 750000:7.4 1000000:7.9 :8.4'); next('IN', ':2.9'); next('MS', '10000:0 :3.75'); next('NC', ':3.49');
    next('MT', '65000:4.7 :5.4', '130000:4.7 :5.4', '97500:4.7 :5.4'); rates('NE', (r, i, n) => (i === n - 1 ? 3.99 : r)); rates('NY', (r, i) => (i < 5 ? Math.round((r - 0.1) * 100) / 100 : r));
    next('RI', '82050:3.75 186450:4.75 1000000:5.99 :6.99');
    const hi = (k) => [14400, 19200, 24000, 36000, 48000, 125000, 175000, 225000, 275000, 325000, 500000].map((t, i) => `${t * k}:${[1.4, 2.5, 5, 6.4, 6.8, 7.2, 7.6, 8.25, 9, 10, 11][i]}`).join(' ') + ' :13'; next('HI', hi(1), hi(2), hi(1.5));
  }

  // Taken from workers' pay by state law: [what for, percent, pay limit for the year]. 'ss' is the Social Security limit and 0 means no limit.
  // Where the employer may pay a part, this is the most a worker can be asked to pay. A year that is not listed uses the last one before it.
  const INSURE = {
    AK: { 2026: [['job insurance', 0.5, 54200]], 2027: [['job insurance', 0.5, 56900]] }, CA: { 2026: [['disability and family leave insurance', 1.3, 0]], 2027: [['disability and family leave insurance', 1.4, 0]] },
    CO: { 2026: [['paid family leave', 0.44, 'ss']], 2027: [['paid family leave', 0.43, 'ss']] }, CT: { 2026: [['paid family leave', 0.5, 'ss']] }, DE: { 2026: [['paid family leave', 0.4, 'ss']] }, HI: { 2026: [['disability insurance', 0.5, 78011]], 2027: [['disability insurance', 0.5, 81337]] },
    ME: { 2026: [['paid family leave', 0.5, 'ss']] }, MD: { 2027: [['paid family leave', 0.45, 'ss']] }, MA: { 2026: [['paid family and medical leave', 0.46, 'ss']] }, MN: { 2026: [['paid family leave', 0.44, 'ss']] },
    NJ: { 2026: [['job insurance', 0.425, 44800], ['disability insurance', 0.19, 171100], ['family leave', 0.23, 171100]], 2027: [['job insurance', 0.425, 46400], ['disability insurance', 0.24, 177100], ['family leave', 0.24, 177100]] },
    NY: { 2026: [['paid family leave', 0.432, 95349], ['disability insurance', 0.5, 6240]], 2027: [['paid family leave', 0.452, 99958], ['disability insurance', 0.5, 6240]] }, OR: { 2026: [['paid family leave', 0.6, 'ss'], ['public transport', 0.1, 0]] },
    PA: { 2026: [['job insurance', 0.07, 0]] }, RI: { 2026: [['disability insurance', 1.1, 100000]], 2027: [['disability insurance', 1.2, 100000]] }, VT: { 2026: [['child care', 0.11, 0]] }, WA: { 2026: [['paid family leave', 0.807, 'ss'], ['long-term care', 0.58, 0]], 2027: [['paid family leave', 0.848, 'ss'], ['long-term care', 0.58, 0]] },
  };
  const insurance = (code, year) => { const l = WORLD.us.insure[code] || {}, y = Object.keys(l).filter((x) => +x <= +year).sort().at(-1); return y ? l[y] : []; };

  /* ---------- Canada ---------- */
  const PROV = {
    ab: ['Alberta', 22769, '61200:8 154259:10 185111:12 246813:13 370220:14 :15', 23225, '62424:8 157344:10 188813:12 251750:13 377625:14 :15'],
    bc: ['British Columbia', 13216, '50363:5.6 100728:7.7 115648:10.5 140430:12.29 190405:14.7 265545:16.8 :20.5', 13216], mb: ['Manitoba', 15780, '47000:10.8 100000:12.75 :17.4', 15780],
    nb: ['New Brunswick', 13664, '52333:9.4 104666:14 193861:16 :19.5', 14019, '53693:9.4 107388:14 198902:16 :19.5'],
    nl: ['Newfoundland and Labrador', 13094, '44678:8.7 89354:14.5 159528:15.8 223340:17.8 285319:19.8 570638:20.8 1141275:21.3 :21.8', 15495, '46152:8.7 92303:14.5 164792:15.8 230710:17.8 294734:19.8 589469:20.8 1178938:21.3 :21.8'],
    ns: ['Nova Scotia', 11932, '30995:8.79 61991:14.95 97417:16.67 157124:17.5 :21', 12350, '32080:8.79 64160:14.95 100827:16.67 162624:17.5 :21'], nt: ['Northwest Territories', 18198, '53003:5.9 106009:8.6 172346:12.2 :14.05', 18672, '54381:5.9 108765:8.6 176827:12.2 :14.05'],
    nu: ['Nunavut', 19659, '55801:4 111602:7 181439:9 :11.5', 20170, '57252:4 114503:7 186156:9 :11.5'], on: ['Ontario', 12989, '53891:5.05 107785:9.15 150000:11.16 220000:12.16 :13.16', 13261, '55023:5.05 110049:9.15 150000:11.16 220000:12.16 :13.16'],
    pe: ['Prince Edward Island', 15000, '33928:9.5 65820:13.47 106890:16.6 142520:17.62 200000:19 :20', 15000], qc: ['Quebec', 18952, '54345:14 108680:19 132245:24 :25.75', 19549, '56055:14 112105:19 136410:24 :25.75'], sk: ['Saskatchewan', 20381, '54532:10.5 155805:12.5 :14.5', 21411, '55950:10.5 159856:12.5 :14.5'],
    yt: ['Yukon', 0, '58523:6.4 117045:9 181440:10.9 500000:12.8 :15', 0, '60044:6.4 120088:9 186157:10.9 500000:12.8 :15'],
  };
  const provinces = (i) => Object.fromEntries(Object.entries(PROV).map(([k, p]) => [k, { free: p[1 + i], bands: B(p[2 + i] || p[2]) }]));

  const MORE = {
    us: {
      rule: { seBase: 92.35, estimated: 1000, early: 10, homeOne: 250000, homeTwo: 500000, sipc: 500000, remit: 1, aid529: 5.64, ssTax: 85, pmiAsk: 80, pmiEnd: 78, missed: 25 },
      // Rules of single states. A list of three is for single, married and head of household. from: income where it starts to shrink. fall: how fast.
      special: {
        al: { most: [500, 3500, 2700], from: 25500, each: 500, step: [25, 175, 135] }, ar: { from: 94700, low: 4700, rate: 2 }, ca: { from: 1000000, rate: 1 }, ct: { most: [15000, 24000, 19000] },
        mo: { most: 5000, share: B('25000:35 50000:25 100000:15 125000:5 :0') }, oh: { to: [40000, 80000, 500000], off: [2400, 2150, 1900], free: 26050, base: 332 },
        or: { most: 8750, from: 125000, width: 20000, credit: 256, creditTo: 100000 }, ri: { from: 261000, width: 29800 }, sc: { most: [15000, 30000, 22500], from: [40000, 80000, 60000], width: [55000, 110000, 82500] },
        ut: { share: 6, from: [18696, 37392, 28045], fall: 1.3 }, wi: { most: [13960, 25840, 18030], from: [20120, 29040, 20120], fall: [12, 19.778, 22.515], person: 700 },
      },
      states, insure: INSURE, wageBase: { 2026: 184500, 2027: 192300 }, fica: { ss: 6.2, medicare: 1.45, extra: 0.9 }, qbi: 20, qbiWidth: { one: 75000, joint: 150000 }, selfFrom: 400 },
    ca: {
      rule: { gstFrom: 30000, over: 1, apr: 35, report: 10000, vacation: 4, house: 39, debts: 44, cppEarly: 36, cppLate: 42 },
      rrif: [5.28, 5.4, 5.53, 5.67, 5.82, 5.98, 6.17, 6.36, 6.58, 6.82, 7.08, 7.38, 7.71, 8.08, 8.51, 8.99, 9.55, 10.21, 10.99, 11.92, 13.06, 14.49, 16.34, 18.79, 20], // from age 71 to 95
      child: { under: 8157, over: 6883, from: 38237, to: 82847, low: [7, 13.5, 19, 23], high: [3.2, 5.7, 8, 9.5] }, // low and high: percent lost for 1, 2, 3 and 4 or more children
      // Extras of single provinces. health: Ontario health premium, by income. cut: percent off the federal tax. work: deduction for workers.
      extra: { on: { surtax: [20, 36], health: { from: [20000, 36000, 48000, 72000, 200000], rate: [6, 6, 25, 25, 25], most: [300, 450, 600, 750, 900] } }, qc: { cut: 16.5, work: 1450, workShare: 6, own: 1.777 }, bc: { cut: 690, from: 25570, fall: 3.56 }, mb: { from: 200000, width: 200000 } }, deed: { ab: 50, nl: 98 },
      names: Object.fromEntries(Object.entries(PROV).map(([k, p]) => [k, p[0]])),
      pay: {
        2026: { free: [16452, 14829], job: 1501, cpp: [5.95, 74600, 85000], qpp: 6.3, ei: [1.63, 68900], eiQc: 1.3, qpip: [0.43, 103000], surtax: [5818, 7446], cut: 300, prov: provinces(0) },
        2027: { free: [16879, 15214], job: 1540, cpp: [5.75, 76700, 87400], qpp: 6.3, ei: [1.64, 70800], eiQc: 1.29, qpip: [0.43, 106000], surtax: [5940, 7603], cut: 306, prov: provinces(2) },
      },
      sales: { ab: 5, bc: 12, mb: 12, nb: 15, nl: 15, ns: 14, nt: 5, nu: 5, on: 13, pe: 15, qc: 14.975, sk: 11, yt: 5 },
      land: { toronto: B('55000:0.5 250000:1 400000:1.5 2000000:2 3000000:2.5 4000000:4.4 5000000:5.45 10000000:6.5 20000000:7.55 :8.6'), on: B('55000:0.5 250000:1 400000:1.5 2000000:2 :2.5'), bc: B('200000:1 2000000:2 3000000:3 :5'), mb: B('30000:0 90000:0.5 150000:1 200000:1.5 :2'), qc: B('64400:0.5 322600:1 :1.5'), montreal: B('64400:0.5 322600:1 552300:1.5 1104700:2 2136500:2.5 3113000:3.5 :4'), nb: B(':1'), ns: B(':1.5'), pe: B(':1'), nl: B(':0.4'), sk: B(':0.4'), ab: B(':0.1') },
      eiPay: { share: 55, long: 33 }, resp: { share: 20, year: 500, life: 7200, most: 50000, low: 58523, high: 117045 },
      stress: { floor: 5.25, add: 2 }, cppRule: { free: 3500, second: 4, more: 1 }, down: { low: 500000, high: 1500000, first: 5, next: 10, full: 20, long: 0.2, years: 30 },
      first: { on: 4000, toronto: 4475, bc: 8000, bcFrom: 835000, bcTo: 860000, newFrom: 1100000, newTo: 1150000 }, premium: [[80, 0], [85, 2.8], [90, 3.1], [95, 4]],
    },
    uk: {
      rule: { trade: 1000, onAccount: 1000, levyFrom: 10000, bondLeast: 25, bondMost: 50000, abroad: 2, charity: 36 },
      home: { england: B('125000:0 250000:2 925000:5 1500000:10 :12'), first: B('300000:0 500000:5'), more: 5, moreFrom: 40000, scotland: B('145000:0 250000:2 325000:5 750000:10 :12'), scotFirst: 175000, scotMore: 8, wales: B('225000:0 400000:6 750000:7.5 1500000:10 :12'), walesMore: B('180000:5 250000:8.5 400000:10 750000:12.5 1500000:15 :17') },
      child: { first: 27.05, next: 17.9, from: 60000, to: 80000 }, estate: { free: 325000, home: 175000, rate: 40, taper: 2000000 },
      leave: { week: 751, years: 20, old: 41, mid: 22, weeks: [1.5, 1, 0.5] }, self: [6, 2], baby: { week: 194.32, least: 129, share: 90, allowance: 30, high: 6, weeks: 39 }, statePension: { week: 241.3, years: 35, least: 10, buy: 18.4 }, vat: { main: 20, low: 5 },
    },
    au: {
      rule: { gstFrom: 75000, casual: 25, firstBuy: 500, listed: 150, superHigh: 250000, superIn: 15, drawYoung: 4, draw65: 5 },
      small: { share: 16, max: 1000 }, helpGrow: 2.8, help: { from: 69528, mid: 129717, top: 186050 }, offset: { max: 700, from: 37500, mid: 45000, fall: [5, 1.5] }, helpRate: [15, 17, 10], gst: 10, buffer: 3, first: { nsw: [800000, 1000000], vic: [600000, 750000], qld: [700000, 800000], qldOff: 17350, wa: [600000, 800000], waRate: 16.15 }, leave: { base: 13598, year: 6801, weeks: [4, 6, 7, 8, 10, 11, 13, 14, 16, 12] }, // weeks: redundancy pay after 1 to 9 years, then 10 or more
      // Duty that does not follow plain bands. nt: rate for the whole price up to each limit, and a formula below `formula`.
      dutyRule: { nt: { formula: 525000, a: 0.06571441, b: 15, rates: B('3000000:4.95 5000000:5.75 :5.95') }, vic: { from: 960000, to: 2000000, rate: 5.5, base: 110000, home: 550000 }, tas: { least: 50, less: 2.5 }, act: { from: 1455000, rate: 4.54 } },
      duty: {
        nsw: B('18000:1.25 38000:1.5 103000:1.75 387000:3.5 1290000:4.5 3870000:5.5 :7'), vic: B('25000:1.4 130000:2.4 960000:6 :6.5'), vicHome: B('25000:1.4 130000:2.4 440000:5 :6'),
        qld: B('5000:0 75000:1.5 540000:3.5 1000000:4.5 :5.75'), qldHome: B('350000:1 540000:3.5 1000000:4.5 :5.75'), wa: B('120000:1.9 150000:2.85 360000:3.8 725000:4.75 :5.15'),
        sa: B('12000:1 30000:2 50000:3 100000:3.5 200000:4 250000:4.25 300000:4.75 500000:5 :5.5'), tas: B('25000:1.75 75000:2.25 200000:3.5 375000:4 725000:4.25 :4.5'),
        act: B('200000:1.2 300000:2.2 500000:3.4 750000:4.32 1000000:5.9 :6.4'), actHome: B('260000:0.28 300000:2.2 500000:3.4 750000:4.32 1000000:5.9 :6.4'),
      },
    },
  };
  // Values from the form and from the updater win over the ones above.
  const live = { uk: { ...W.live.ukHome, ...W.live.ukFamily }, us: W.live.usPay };
  for (const [c, all] of Object.entries(MORE)) for (const [k, v] of Object.entries(all)) { const set = WORLD[c][k]; WORLD[c][k] = v; if (set) put(v, set); if (live[c]?.[k]) put(v, live[c][k]); }
  // A new year starts with last year's figures until its own are entered.
  { const p = WORLD.ca.pay; Object.keys(p).forEach((y, i, all) => { if (i) { const old = p[all[i - 1]]; p[y] = { ...old, ...p[y], prov: { ...old.prov, ...p[y].prov } }; } }); }

  /* ---------- United States ---------- */
  function stateTax(code, status, income, fed, year) {
    const now = WORLD.us.states[code], s = +year < 2027 && now.before ? { ...now, ...now.before } : now, i = { single: 0, joint: 1, head: 2 }[status], Z = WORLD.us.special[s.rule], std = WORLD.us.years[year].deduction[status], at = (o) => (o === FED ? std : o ? o[i] : 0), two = i === 1 ? 2 : 1;
    let off = at(s.off), credit = at(s.credit), bands = s[status];
    const fade = (from, width) => 1 - Math.min(1, Math.max(0, (income - from) / width));
    if (s.rule === 'al') off += fed - Math.min(Z.most[i], Math.max(0, Math.ceil((income - Z.from) / Z.each)) * Z.step[i]);
    if (s.rule === 'ar' && income - off > Z.from) bands = [[Z.low, Z.rate], bands.at(-1)];
    if (s.rule === 'ct') { const max = Z.most[i]; off = Math.max(0, max - Math.max(0, income - max * 2)); }
    if (s.rule === 'mo') off += Math.min(Z.most * two, fed * pct(Z.share.find(([to]) => income <= to)[1]));
    if (s.rule === 'or') { off += Math.min(fed, Z.most * fade(Z.from * (i ? 2 : 1), Z.width * (i ? 2 : 1))); credit = income > Z.creditTo * (i ? 2 : 1) ? 0 : Z.credit * two; }
    if (s.rule === 'ri') off *= fade(Z.from, Z.width);
    if (s.rule === 'sc') off = Z.most[i] * fade(Z.from[i], Z.width[i]);
    if (s.rule === 'ut') credit = Math.max(0, std * pct(Z.share) - Math.max(0, income - Z.from[i]) * pct(Z.fall));
    if (s.rule === 'wi') { const of = (k) => Math.max(0, Z.most[k] - Math.max(0, income - Z.from[k]) * pct(Z.fall[k])); off = Z.person * two + (i === 2 ? Math.max(of(0), of(2)) : of(i)); }
    if (s.rule === 'oh') { const t = income - two * (Z.off[Z.to.findIndex((to) => income <= to)] || 0); return t <= Z.free ? 0 : Z.base + (t - Z.free) * pct(bands[0][1]); }
    const taxed = Math.max(0, income - off);
    return Math.max(0, bandTax(bands, taxed) - credit) + (s.rule === 'ca' ? Math.max(0, taxed - Z.from) * pct(Z.rate) : 0);
  }
  function usPay({ year, status, salary, give = 0, health = 0, state, local = 0, roth = false }) {
    const U = WORLD.us, base = U.wageBase[year] || Math.max(...Object.values(U.wageBase)), put401 = Math.min(salary * pct(give), W.k401Limit(year, 30)), care = Math.min(health * 12, salary - put401), wages = salary - care, income = wages - (roth ? 0 : put401); // Roth money is taxed first
    const fed = bandTax(usBands(year, status), Math.max(0, income - U.years[year].deduction[status]));
    const ss = Math.min(wages, base) * pct(U.fica.ss), medicare = wages * pct(U.fica.medicare) + Math.max(0, wages - U.niit[status]) * pct(U.fica.extra);
    // Pennsylvania also taxes the money that goes into a 401(k).
    const st = stateTax(state, status, state === 'PA' ? wages : income, fed, year), city = income * pct(local);
    const insure = insurance(state, year).reduce((sum, [, rate, cap]) => sum + Math.min(wages, cap === 'ss' ? base : cap || X) * pct(rate), 0);
    return { fed, ss, medicare, state: st, city, insure, put401, care, net: wages - put401 - fed - ss - medicare - st - city - insure };
  }
  // Part of the full monthly amount for each age, for people born in 1960 or later.
  const ssShare = (age) => (age < 67 ? 100 - Math.min(36, (67 - age) * 12) * (5 / 9) - Math.max(0, (67 - age) * 12 - 36) * (5 / 12) : 100 + Math.min(3, age - 67) * 8);
  const cppShare = (age) => (age < 65 ? 100 - (65 - age) * 12 * (WORLD.ca.rule.cppEarly / 60) : 100 + Math.min(5, age - 65) * 12 * (WORLD.ca.rule.cppLate / 60));
  // Total received by a certain age, for every starting age. In today's money.
  function claim(full, share, from, to, live) {
    const list = []; for (let a = from; a <= to; a++) { const month = full * pct(share(a)); list.push({ age: a, month, total: Math.max(0, live - a) * 12 * month }); }
    return { list, best: list.reduce((x, y) => (y.total > x.total + 0.5 ? y : x)) };
  }
  // The age at which starting later has paid the same in total.
  const evenAge = (a, b) => (b.month * b.age - a.month * a.age) / (b.month - a.month);
  const monthly = (loan, rate, months) => { const i = rate / 1200; return i ? (loan * i) / (1 - (1 + i) ** -months) : loan / months; };
  function refinance({ balance, rate, left, newRate, newYears, cost }) {
    const now = monthly(balance, rate, left * 12), next = monthly(balance, newRate, newYears * 12), save = now - next;
    return { now, next, save, even: save > 0 ? cost / save : X, total: now * left * 12 - next * newYears * 12 - cost };
  }

  /* ---------- Canada ---------- */
  // own: self-employed, so both halves of CPP are due, half of it is deducted, and there is no EI.
  function caPay({ year, salary, prov, give = 0, own = false }) {
    const P = WORLD.ca.pay[year], E = WORLD.ca.extra, Q = prov === 'qc', F = WORLD.ca.income[year], rrsp = Math.min(salary * pct(give), WORLD.ca.rrsp[year]);
    const [rate, first, second] = P.cpp, all = Q ? P.qpp : rate, earn = Math.max(0, Math.min(salary, first) - WORLD.ca.cppRule.free), extra2 = Math.max(0, Math.min(salary, second) - first) * pct(WORLD.ca.cppRule.second);
    const cpp = earn * pct(all) + extra2, add1 = WORLD.ca.cppRule.more, core = earn * pct(all - add1), more = earn * pct(add1) + extra2;
    const ei = own ? 0 : Math.min(salary, P.ei[1]) * pct(Q ? P.eiQc : P.ei[0]), parent = Q ? Math.min(salary, P.qpip[1]) * pct(P.qpip[0]) * (own ? E.qc.own : 1) : 0, job = own ? 0 : P.job;
    const income = Math.max(0, salary - rrsp - more - (own ? core + more : 0)), slide = Math.min(1, Math.max(0, (income - F[2][0]) / (F[3][0] - F[2][0]))), free = P.free[0] - (P.free[0] - P.free[1]) * slide;
    let fed = Math.max(0, bandTax(F, income) - pct(F[0][1]) * (free + core + ei + parent + Math.min(job, salary)));
    if (Q) fed *= 1 - pct(E.qc.cut);
    const R = P.prov[prov], low = pct(R.bands[0][1]);
    let off = prov === 'yt' ? free + job : prov === 'mb' ? R.free * (1 - Math.min(1, Math.max(0, (income - E.mb.from) / E.mb.width))) : R.free;
    let tax = Math.max(0, bandTax(R.bands, Q ? Math.max(0, income - Math.min(E.qc.work, salary * pct(E.qc.workShare))) : income) - low * (off + (Q ? 0 : core + ei)));
    if (prov === 'on') {
      tax += Math.max(0, tax - P.surtax[0]) * pct(E.on.surtax[0]) + Math.max(0, tax - P.surtax[1]) * pct(E.on.surtax[1]);
      tax -= Math.min(tax, Math.max(0, P.cut * 2 - tax));
      const H = E.on.health, n = H.from.findLastIndex((from) => income > from);
      if (n >= 0) tax += Math.min(H.most[n], (H.most[n - 1] || 0) + (income - H.from[n]) * pct(H.rate[n]));
    }
    if (prov === 'bc') tax -= Math.min(tax, Math.max(0, E.bc.cut - Math.max(0, income - E.bc.from) * pct(E.bc.fall)));
    return { fed, prov: tax, cpp: cpp * (own ? 2 : 1), ei: ei + parent, rrsp, net: salary - rrsp - fed - tax - cpp * (own ? 2 : 1) - ei - parent };
  }
  function landTax({ place, price, first, fresh }) {
    const L = WORLD.ca.land, H = WORLD.ca.first, on = place === 'toronto' ? 'on' : place, tax = bandTax(L[on], price); let city = 0, off = 0;
    if (place === 'toronto') city = bandTax(L.toronto, price);
    if (first && on === 'on') off = Math.min(tax, H.on) + (city ? Math.min(city, H.toronto) : 0);
    if (first && place === 'pe') off = tax;
    if (place === 'bc') { const fade = (from, to) => Math.min(1, Math.max(0, (to - price) / (to - from))); off = Math.max(first ? Math.min(tax, H.bc) * fade(H.bcFrom, H.bcTo) : 0, fresh ? tax * fade(H.newFrom, H.newTo) : 0); }
    const fee = WORLD.ca.deed[place] || 0;
    return { tax: tax + fee, city, off, total: tax + fee + city - off };
  }
  // CMHC premium. A mortgage longer than 25 years costs 0.2% more.
  const caFee = (share, years) => { const f = WORLD.ca.premium.find(([top]) => share <= top + 1e-9)?.[1] ?? 99; return f ? f + (years > 25 ? WORLD.ca.down.long : 0) : 0; };
  const caMinDown = (price) => { const D = WORLD.ca.down; return price >= D.high ? price * pct(D.full) : Math.min(price, D.low) * pct(D.first) + Math.max(0, price - D.low) * pct(D.next); };
  const highest = (ok, top = 1e8) => { let a = 0, b = top; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (ok(m)) a = m; else b = m; } return a; };
  function caAfford({ income, debts, home, down, rate, years }) {
    const C = WORLD.ca, room = Math.max(0, Math.min((income / 12) * pct(C.rule.house) - home, (income / 12) * pct(C.rule.debts) - home - debts)), test = Math.max(C.stress.floor, rate + C.stress.add);
    const loan = (p) => { const l = Math.max(0, p - down), share = (l / p) * 100; return l * (1 + pct(caFee(share, years))); };
    const price = highest((p) => down >= caMinDown(p) - 0.01 && (p < C.down.high || down >= p * pct(C.down.full)) && monthly(loan(p), W.canadaRate(test), years * 12) <= room);
    return { price, loan: loan(price || 1), fee: loan(price || 1) - Math.max(0, price - down), pay: monthly(loan(price || 1), W.canadaRate(rate), years * 12), test, room, held: price > 0 && down < caMinDown(price * 1.002) };
  }

  /* ---------- United Kingdom ---------- */
  function homeTax({ place, buyer, price }) {
    const H = WORLD.uk.home, add = (b, n) => b.map(([t, r]) => [t, r + n]), more = buyer === 'more' && price >= H.moreFrom;
    if (place === 'scotland') return bandTax(buyer === 'first' ? [[H.scotFirst, 0], ...H.scotland.slice(1)] : H.scotland, price) + (more ? price * pct(H.scotMore) : 0);
    if (place === 'wales') return bandTax(more ? H.walesMore : H.wales, price);
    if (buyer === 'first' && price <= H.first[1][0]) return bandTax(H.first, price);
    return bandTax(more ? add(H.england, H.more) : H.england, price);
  }
  function redundancy({ age, years, week }) {
    const L = WORLD.uk.leave, n = Math.min(L.years, years), pay = Math.min(week, L.week); let weeks = 0;
    // Counts back from today. Each full year is worth more at a higher age.
    for (let i = 0; i < n; i++) { const start = age - i - 1; weeks += L.weeks[start >= L.old ? 0 : start >= L.mid ? 1 : 2]; }
    return { weeks, pay, total: weeks * pay, counted: n };
  }

  /* ---------- Australia ---------- */
  function auPay({ salary, inside, debt }) {
    const A = WORLD.au, pay = inside ? salary / (1 + pct(A.sg)) : salary, O = A.offset, back = pay <= O.from ? O.max : pay <= O.mid ? O.max - (pay - O.from) * pct(O.fall[0]) : Math.max(0, O.max - (O.mid - O.from) * pct(O.fall[0]) - (pay - O.mid) * pct(O.fall[1]));
    const medicare = Math.min(pay * pct(A.medicare), Math.max(0, pay - A.medicareFrom) * pct(A.medicareStep)), tax = Math.max(0, bandTax(A.income, pay) - back), K = A.help, [low, high, cap] = A.helpRate;
    const loan = !debt || pay <= K.from ? 0 : pay > K.top ? pay * pct(cap) : Math.min(pay * pct(cap), bandTax([[K.from, 0], [K.mid, low], [X, high]], pay));
    return { pay, tax, medicare, loan, super: pay * pct(A.sg), net: pay - tax - medicare - loan };
  }
  function auDuty({ state, buyer, price, fresh }) {
    const D = WORLD.au.duty, Z = WORLD.au.dutyRule, E = WORLD.au.first, p = state === 'nt' || state === 'vic' ? price : Math.ceil(price / 100) * 100, own = buyer !== 'invest', first = buyer === 'first', cut = (v, from, to) => (price <= from ? 0 : price < to ? v : null);
    let full, tax;
    if (state === 'nt') { const v = p / 1000; full = p <= Z.nt.formula ? Z.nt.a * v * v + Z.nt.b * v : p * pct(Z.nt.rates.find(([to]) => p < to)[1]); tax = full; }
    if (state === 'nsw') { full = bandTax(D.nsw, p); tax = first ? cut((bandTax(D.nsw, E.nsw[1]) * (price - E.nsw[0])) / (E.nsw[1] - E.nsw[0]), ...E.nsw) ?? full : full; }
    if (state === 'vic') { full = p > Z.vic.from && p <= Z.vic.to ? p * pct(Z.vic.rate) : p > Z.vic.to ? Z.vic.base + (p - Z.vic.to) * pct(D.vic[3][1]) : bandTax(D.vic, p); tax = own && p <= Z.vic.home ? bandTax(D.vicHome, p) : full; if (first) tax = cut((full * (price - E.vic[0])) / (E.vic[1] - E.vic[0]), ...E.vic) ?? full; }
    if (state === 'qld') { full = bandTax(D.qld, p); const home = bandTax(D.qldHome, p); tax = !own ? full : !first ? home : fresh ? 0 : Math.max(0, home - (price < E.qld[1] ? E.qldOff * (1 - Math.max(0, Math.floor((price - E.qld[0]) / 10000)) * (10000 / (E.qld[1] - E.qld[0]))) : 0)); }
    if (state === 'wa') { full = bandTax(D.wa, p); tax = first ? cut((p - E.wa[0]) * pct(E.waRate), ...E.wa) ?? full : full; }
    if (state === 'sa') { full = bandTax(D.sa, p); tax = first && fresh ? 0 : full; }
    if (state === 'tas') { full = Math.max(Z.tas.least, bandTax(D.tas, p) - Z.tas.less); tax = full; }
    if (state === 'act') { const flat = p * pct(Z.act.rate); full = p > Z.act.from ? flat : bandTax(D.act, p); tax = !own ? full : first ? 0 : p > Z.act.from ? flat : bandTax(D.actHome, p); }
    return { tax, full, saved: full - tax };
  }
  function auAfford({ income, spend, debts, down, rate, years }) {
    const A = WORLD.au, room = Math.max(0, auPay({ salary: income }).net / 12 - spend - debts), test = rate + A.buffer, byPay = room * (1 / monthly(1, test, years * 12)), loan = Math.min(byPay, income * 6);
    return { loan, price: loan + down, test, pay: monthly(loan, rate, years * 12), capped: byPay > income * 6, room };
  }

  /* ---------- every country ---------- */
  function usAfford({ income, debts, down, rate, years, extra }) {
    const room = Math.max(0, Math.min((income / 12) * 0.28, (income / 12) * 0.36 - debts)), one = monthly(1, rate, years * 12), side = pct(extra) / 12;
    const price = Math.max(room / side < down ? room / side : (room + one * down) / (one + side), 0), loan = Math.max(0, price - down);
    return { price, loan, pay: loan * one, side: price * side, room, byDebt: (income / 12) * 0.36 - debts < (income / 12) * 0.28 };
  }
  const { cardPayoff } = C, rentOrBuy = (v) => C.rentOrBuy({ ...v, rate: v.canada ? W.canadaRate(v.rate) : v.rate });
  const payRate = (amount, per, hours, weeks) => { const year = amount * { hour: hours * weeks, day: (weeks * 5), week: weeks, month: 12, year: 1 }[per]; return { year, month: year / 12, week: year / weeks, day: year / weeks / 5, hour: year / (hours * weeks) }; };
  const salesTax = (amount, rate, how) => { const before = how === 'add' ? amount : amount / (1 + pct(rate)); return { before, tax: before * pct(rate), after: before * (1 + pct(rate)) }; };

  /* ---------- family, retirement and job loss ---------- */
  const childUk = (kids, income) => { const K = WORLD.uk.child, year = (K.first + K.next * (kids - 1)) * 52, step = (K.to - K.from) / 100, share = Math.min(100, Math.max(0, Math.floor((income - K.from) / step))), back = Math.floor(year * pct(share)); return { year, share, back, net: year - back }; };
  function childCa(under, over, income) {
    const K = WORLD.ca.child, n = Math.min(4, under + over) - 1, most = under * K.under + over * K.over, low = K.low[n], high = K.high[n];
    const cut = income <= K.from ? 0 : income <= K.to ? (income - K.from) * pct(low) : Math.round((K.to - K.from) * pct(low)) + (income - K.to) * pct(high);
    return { most, cut: Math.min(most, cut), year: Math.max(0, most - cut) };
  }
  function estateTax({ estate, home, gift, two }) {
    const K = WORLD.uk.estate, k = two ? 2 : 1, extra = Math.min(home, Math.max(0, K.home * k - Math.max(0, estate - K.taper) / 2)), free = K.free * k + extra, taxed = Math.max(0, estate - gift - free);
    return { free, extra, taxed, tax: taxed * pct(K.rate) };
  }
  // IRS Uniform Lifetime Table, ages 72 to 120.
  const LIFE = [27.4, 26.5, 25.5, 24.6, 23.7, 22.9, 22, 21.1, 20.2, 19.4, 18.5, 17.7, 16.8, 16, 15.2, 14.4, 13.7, 12.9, 12.2, 11.5, 10.8, 10.1, 9.5, 8.9, 8.4, 7.8, 7.3, 6.8, 6.4, 6, 5.6, 5.2, 4.9, 4.6, 4.3, 4.1, 3.9, 3.7, 3.5, 3.4, 3.3, 3.1, 3, 2.9, 2.8, 2.7, 2.5, 2.3, 2];
  function rmd(age, balance, grow, years = 10) {
    const list = []; let left = balance;
    for (let a = age; a < age + years && a <= 120; a++) { const life = LIFE[a - 72], take = left / life; left = (left - take) * (1 + pct(grow)); list.push({ age: a, life, take, left }); }
    return list;
  }
  function auRedundancy(years, week) { const K = WORLD.au.leave, weeks = years < 1 ? 0 : K.weeks[Math.min(10, Math.floor(years)) - 1], total = weeks * week, free = years < 1 ? 0 : K.base + K.year * years; return { weeks, total, free, taxed: Math.max(0, total - free) }; }

  // A home loan, payment by payment. The rate can change once, as after a fixed deal. half: pay half the monthly amount every 2 weeks.
  // half: half of the monthly payment every 2 weeks (accelerated). reg: 12 monthly payments spread over 26 (regular).
  function homeLoan({ loan, rate, years, extra = 0, half = false, reg = false, offset = 0, fixed = 0, later = 0 }) {
    const P = half || reg ? 26 : 12, per = (r) => (1 + r / 1200) ** (12 / P) - 1, change = fixed && fixed < years ? fixed * P : Infinity; let bal = loan, i = per(rate), base = monthly(loan, rate, years * 12), next = 0, interest = 0, k = 0, atChange = null;
    const list = [], points = [{ year: 0, left: loan, interest: 0 }];
    while (bal > 0.005 && k < years * P + P) {
      if (k === change) { atChange = { left: bal, interest }; next = base = monthly(bal, later, (years - fixed) * 12); i = per(later); }
      const add = Math.max(0, bal - offset) * i, pay = Math.min(bal + add, (half ? base / 2 : reg ? (base * 12) / 26 : base) + (extra * 12) / P); interest += add; bal += add - pay; k++; list.push(bal);
      if (k % P === 0 || bal <= 0.005) points.push({ year: Math.ceil(k / P), left: Math.max(0, bal), interest });
    }
    return { pay: monthly(loan, rate, years * 12), next, interest, atChange, months: Math.ceil((k / P) * 12 - 1e-9), points, monthAt: (target) => (list.findIndex((b) => b <= target) + 1) * (12 / P) };
  }

  /* ---------- working for yourself ---------- */
  function usSelf({ year, status, profit, state }) {
    const U = WORLD.us, Y = U.years[year], base = profit * pct(U.rule.seBase), wage = U.wageBase[year] || Math.max(...Object.values(U.wageBase)), on = base >= U.selfFrom ? 1 : 0;
    const ss = on * Math.min(base, wage) * pct(U.fica.ss * 2), care = on * base * pct(U.fica.medicare * 2), half = (ss + care) / 2, extra = Math.max(0, base - U.niit[status]) * pct(U.fica.extra);
    // The 20% business deduction shrinks above the limit where the 32% band starts.
    const income = profit - half, left = Math.max(0, income - Y.deduction[status]), top = Y.income[status][3], qbi = pct(U.qbi) * Math.min(income, left) * (1 - Math.min(1, Math.max(0, (left - top) / (status === 'joint' ? U.qbiWidth.joint : U.qbiWidth.one))));
    const fed = bandTax(usBands(year, status), left - qbi), st = stateTax(state, status, income, fed, year), self = ss + care + extra;
    return { self, fed, state: st, qbi, tax: self + fed + st, net: profit - self - fed - st };
  }
  function ukSelf({ profit, loan, pg, scot }) {
    const K = WORLD.uk.work.ni, S = WORLD.uk.self, t = W.takeHome({ salary: profit, pension: 0, how: 'net', loan, pg, scot }), ni = Math.max(0, Math.min(profit, K[1]) - K[0]) * pct(S[0]) + Math.max(0, profit - K[1]) * pct(S[1]);
    return { tax: t.tax, ni, loan: t.loan, all: t.tax + ni + t.loan, net: profit - t.tax - ni - t.loan };
  }
  function auSelf({ profit, debt }) {
    const A = WORLD.au, t = auPay({ salary: profit, inside: false, debt }), off = Math.min(t.tax, A.small.max, bandTax(A.income, profit) * pct(A.small.share)), tax = t.tax - off;
    return { tax, off, medicare: t.medicare, loan: t.loan, all: tax + t.medicare + t.loan, net: profit - tax - t.medicare - t.loan };
  }

  /* ---------- family and later life ---------- */
  function babyPay({ pay, how }) {
    const B = WORLD.uk.baby, week = pay / 52, most = week * pct(B.share), flat = Math.min(B.week, most);
    return { week, first: how === 'smp' ? most : flat, flat, total: how === 'smp' ? B.high * most + (B.weeks - B.high) * flat : B.weeks * flat, usual: week * 52 };
  }
  function statePension({ have, more }) {
    const S = WORLD.uk.statePension, at = (n) => (n < S.least ? 0 : (S.week * Math.min(n, S.years)) / S.years), all = have + more;
    return { week: at(all), now: at(have), years: Math.min(all, S.years), gap: Math.max(0, S.years - all), each: S.week / S.years };
  }
  function eiBenefit({ pay, year, kind, weeks }) {
    const P = WORLD.ca.pay[year], E = WORLD.ca.eiPay, r = kind === 'long' ? E.long : E.share, week = (Math.min(pay, P.ei[1]) * pct(r)) / 52, first = (Math.min(pay, P.ei[1]) * pct(E.share)) / 52;
    // Fifteen weeks for the mother at the usual rate, then the parent's weeks for one parent.
    const parts = kind === 'baby' ? [[50, first]] : kind === 'long' ? [[15, first], [61, week]] : [[kind === 'sick' ? 26 : weeks, week]];
    return { week: parts.at(-1)[1], first, weeks: parts.reduce((a, [n]) => a + n, 0), total: parts.reduce((a, [n, w]) => a + n * w, 0), most: (P.ei[1] * pct(r)) / 52, capped: pay > P.ei[1] };
  }
  // Grants for each calendar year up to the one in which the child turns 17. Unused grant room is carried forward, one extra year at a time.
  function resp({ age, month, saved, rate, extra }) {
    const G = WORLD.ca.resp, i = pct(rate) / 12; let put = saved, got = Math.min(saved * pct(G.share), G.year * age), room = G.year * age - got, bal = saved + got; got = Math.min(got, G.life);
    const points = [{ year: age, value: bal, invested: put }], start = got;
    for (let y = age; y < 18; y++) {
      room += G.year; const add = Math.min(month * 12, G.most - put), grant = Math.min(add * pct(G.share), G.year * 2, room, G.life - got), low = Math.min(Math.min(add, 500) * pct(extra), G.life - got - grant);
      room -= grant; got += grant + low; put += add;
      for (let m = 0; m < 12; m++) bal = bal * (1 + i) + (add + grant + low) / 12;
      points.push({ year: y + 1, value: bal, invested: put });
    }
    return { value: bal, put, got, coming: got - start, points };
  }
  const rrifShare = (age) => (age < 71 ? 100 / (90 - age) : WORLD.ca.rrif[Math.min(age, 95) - 71]);
  function rrif({ balance, age, rate }) {
    const rows = []; let bal = balance;
    for (let a = age; a <= Math.max(age + 9, 95); a++) { const out = bal * pct(rrifShare(a)); rows.push({ age: a, share: rrifShare(a), start: bal, out }); bal = (bal - out) * (1 + pct(rate)); }
    return { out: rows[0].out, share: rows[0].share, rows };
  }

  /* ---------- Australia: rental home and study loan ---------- */
  function auRental({ rent, empty, loan, rate, costs, paper, salary }) {
    const got = rent * (52 - empty), interest = loan * pct(rate), cash = got - interest - costs, result = cash - paper, due = (x) => { const t = auPay({ salary: Math.max(0, x), inside: false, debt: false }); return t.tax + t.medicare; };
    const tax = due(salary + result) - due(salary);
    return { got, interest, cash, result, tax, after: cash - tax, later: result < 0 ? cash : cash - tax };
  }
  // Each year the debt grows with prices on 1 June, and then the year's repayment is taken off. Pay limits rise by the same rate as pay.
  function helpDebt({ debt, salary, raise, grow, extra }) {
    let bal = debt, paid = 0, grown = 0, y = 0; const points = [{ year: 0, bal }], first = auPay({ salary, inside: false, debt: true }).loan;
    while (bal > 0.5 && y < 50) {
      const add = bal * pct(grow), due = auPay({ salary, inside: false, debt: true }).loan * (1 + pct(raise)) ** y, p = Math.min(bal + add, due + extra);
      grown += add; bal += add - p; paid += p; y++; points.push({ year: y, bal: Math.max(0, bal) });
    }
    return { years: bal > 0.5 ? null : y, paid, grown, first, points };
  }

  const api = { usSelf, ukSelf, auSelf, babyPay, statePension, eiBenefit, resp, rrif, auRental, helpDebt, homeLoan, caFee, childUk, childCa, estateTax, rmd, auRedundancy, stateTax, usPay, insurance, ssShare, cppShare, claim, evenAge, monthly, refinance, caPay, landTax, caMinDown, caAfford, homeTax, redundancy, auPay, auDuty, auAfford, usAfford, cardPayoff, rentOrBuy, payRate, salesTax };
  if (typeof module !== 'undefined') module.exports = { ...W, ...api }; else root.More = api;
})(this);
