/* Stage 2, second half: lessons 2.5 to 2.9. Injection, diode current, depletion region, small signal, checkpoint. */
(function () {

  /* ======================= 2.5 Minority carrier injection ======================= */
  SSD.lesson({
    id: '2.5', title: 'Minority carrier injection', time: 40,
    src: 'Slides 2: 49 to 65 · Reader 3.2.4', tut: 'Tutorial 2: Q9, Q10',
    need: 'Lesson 2.4 (bias splits $E_F$ by $eV$)', rules: [5, 6, 7],
    goals: [
      'Name the four carrier densities of a diode: $p_p$, $n_{p0}$, $n_n$, $p_{n0}$',
      'Use $c = c_0\\,e^{eV/kT}$ to find the minority density at the edge',
      'Draw the minority carrier lines of a short diode in forward and reverse bias',
      'Find the stored excess charge from the area of a triangle'
    ],
    cards: [
      { t: 'see', title: 'Four densities, four names', fig: 's2b_names', src: 'Slides 2: 59',
        steps: [
          'p side: holes are the **majority carrier** (the carrier there is most of). $p_p = N_A$.',
          'p side: electrons are the **minority carrier**. Mass action gives $n_{p0} = n_i^2/N_A$. Tiny.',
          'n side: the same, swapped. $n_n = N_D$ and $p_{n0} = n_i^2/N_D$.',
          'Read a name like this: letter = carrier, subscript = side, 0 = no voltage.'
        ],
        note: 'The lightly doped side has **more** minority carriers.' },

      { t: 'eq', title: 'Minority carriers at equilibrium', given: false,
        tex: 'n_{p0} = \\dfrac{n_i^{2}}{N_A} \\qquad p_{n0} = \\dfrac{n_i^{2}}{N_D}',
        terms: [['n_{p0}', 'electrons on the p side, no bias (cm⁻³)'], ['p_{n0}', 'holes on the n side, no bias (cm⁻³)'], ['n_i', '$1.45\\times10^{10}\\ \\text{cm}^{-3}$'], ['N_A,\\ N_D', 'acceptor and donor doping (cm⁻³)']],
        use: 'you need the minority density far from the junction, or at a contact.' },

      { t: 'check', q: 'A diode has $N_A = 10^{15}\\ \\text{cm}^{-3}$ and $N_D = 10^{18}\\ \\text{cm}^{-3}$. Which is bigger at equilibrium?',
        options: ['$n_{p0}$, the electrons on the p side', '$p_{n0}$, the holes on the n side', 'They are equal'], correct: 0,
        why: '$n_{p0} = n_i^2/N_A = 2.1\\times10^{5}$ and $p_{n0} = n_i^2/N_D = 210\\ \\text{cm}^{-3}$. **Smaller doping, more minority carriers.**' },

      { t: 'see', title: 'Forward bias: majority carriers cross and become minority', fig: 's2b_inject', rules: [5, 6], src: 'Slides 2: 56 to 59',
        steps: [
          'Rule 5: forward bias. The p side (+) moves down by $eV$. The barrier shrinks to $e(V_0 - V)$.',
          'Rule 6: many more n-side electrons now get over. On the p side they are **minority** carriers.',
          'Holes from the p side get over the other way. On the n side they are minority carriers.',
          'This is **minority carrier injection**. The extra carriers pile up at the edge of the depletion region.'
        ] },

      { t: 'eq', title: 'The minority density at the edge', given: true, rules: [6],
        tex: 'c = c_0\\,\\exp\\!\\left(\\dfrac{eV}{kT}\\right)',
        terms: [['c', "minority density at the depletion edge under bias: $n'_p$ or $p'_n$"], ['c_0', 'the same density with no bias: $n_{p0}$ or $p_{n0}$'], ['V', 'applied voltage. Forward is +, reverse is −'], ['kT/e', '$0.026\\ \\text{V}$ at 300 K']],
        use: 'you need the edge value at a bias $V$. Forward: $p\'_n = p_{n0}\\,e^{eV/kT}$. Reverse: $p\'\'_n = p_{n0}\\,e^{-e|V|/kT}$.',
        note: 'The **excess** is the extra above equilibrium:\n\n$$\\Delta p_n = p\'_n - p_{n0} = p_{n0}\\left(e^{eV/kT}-1\\right)$$\n\nSame for electrons: $\\Delta n_p = n_{p0}\\left(e^{eV/kT}-1\\right)$.' },

      { t: 'see', title: 'Quasi-neutral regions and quasi Fermi levels', fig: 's2b_qfl', rules: [5], src: 'Slides 2: 53, 54',
        steps: [
          'Rule 5: the bias splits $E_F$ by $eV$. The + (p) side is lower.',
          'In the p region the electrons have their own **quasi Fermi level**. It is higher at the edge: more electrons there.',
          'In the n region the holes have theirs. It is lower at the edge: more holes there.'
        ],
        note: 'Outside the depletion region is the **quasi-neutral region**. The field there is about 0. The majority density stays at its doping value: $n_n \\approx N_D$, $p_p \\approx N_A$.' },

      { t: 'see', title: 'Recipe: the short diode minority lines', fig: 's2b_line', rules: [6, 7], src: 'Slides 2: 51, 55, 61',
        steps: [
          'Mark the edge values with $c = c_0\\,e^{eV/kT}$ (Rule 6).',
          'A **contact** keeps the equilibrium value: $n_{p0}$ at the left contact, $p_{n0}$ at the right.',
          '**Short diode** (region shorter than the diffusion length $L$): no recombination, so join them with a **straight line**. Field ≈ 0, so it is all diffusion (Rule 7).',
          'The shaded triangles are the **excess** carriers. Height $\\Delta$, base $L$.'
        ],
        note: 'Forward bias: the lines slope **down** from the edge to the contact.' },

      { t: 'see', title: 'Reverse bias: the edge drops to about zero', fig: 's2b_rev', rules: [5, 6], src: 'Slides 2: 60',
        steps: [
          'Reverse bias makes the barrier bigger. The field in the depletion region **sweeps** any minority carrier near the edge across.',
          '$c = c_0\\,e^{-e|V|/kT}$ is tiny. So $n\'\'_p \\approx 0$ and $p\'\'_n \\approx 0$ at the edges.',
          'The contacts still hold $n_{p0}$ and $p_{n0}$. So the lines slope the **opposite** way, but only by a tiny amount.'
        ] },

      { t: 'play', title: 'Slide the bias', widget: 's2b_bias', rules: [6, 7],
        intro: 'The Tutorial 2 Q9 diode: $N_A = 10^{15}$, $N_D = 10^{18}\\ \\text{cm}^{-3}$.',
        predict: { q: 'You go from 0 V to +0.5 V. What happens to the majority lines $p_p$ and $n_n$?',
          options: ['They rise by the same factor as the minority lines', 'They stay almost flat', 'They fall to zero'], correct: 1,
          why: 'Low injection: the extra carriers are tiny next to the doping. $10^{15} + 4.7\\times10^{13}$ is still about $10^{15}$.' },
        look: ['Each +0.06 V multiplies the edge values by about 10.', 'Only the **minority** lines move. The majority lines stay flat.', 'Reverse bias: the edges go to about 0, whatever the size of the voltage.'] },

      { t: 'tut', ref: 'Tutorial 2 · Q9 (numbers)',
        q: 'A short Si pn diode has $N_A = 10^{15}\\ \\text{cm}^{-3}$, $N_D = 10^{18}\\ \\text{cm}^{-3}$, $L_n = 5\\times10^{-3}\\ \\text{cm}$ and $L_p = 8\\times10^{-3}\\ \\text{cm}$, at room temperature. Find the carrier densities you need to sketch cases a (no bias), b (0.5 V forward) and c (1 V reverse).',
        steps: [
          { h: 'Majority carriers', b: '$$p_p = N_A = 10^{15}\\ \\text{cm}^{-3} \\qquad n_n = N_D = 10^{18}\\ \\text{cm}^{-3}$$' },
          { h: 'Minority carriers at equilibrium (case a)', b: '$$n_{p0} = \\dfrac{(1.45\\times10^{10})^2}{10^{15}} = 2.1\\times10^{5}\\ \\text{cm}^{-3}$$\n\n$$p_{n0} = \\dfrac{(1.45\\times10^{10})^2}{10^{18}} = 210\\ \\text{cm}^{-3}$$' },
          { h: 'Forward 0.5 V (case b): edge values', b: '$$e^{0.5/0.026} = 2.25\\times10^{8}$$\n\n$$n\'_p = 2.1\\times10^{5}\\times2.25\\times10^{8} = 4.7\\times10^{13}\\ \\text{cm}^{-3}$$\n\n$$p\'_n = 210\\times2.25\\times10^{8} = 4.7\\times10^{10}\\ \\text{cm}^{-3}$$' },
          { h: 'Reverse 1 V (case c): edge values', b: '$$e^{-1/0.026} = 1.98\\times10^{-17}$$\n\n$$n\'\'_p = 4.2\\times10^{-12}\\ \\text{cm}^{-3} \\qquad p\'\'_n = 4.2\\times10^{-15}\\ \\text{cm}^{-3}$$\n\nBoth are about 0.' }
        ],
        ans: 'a: $n_{p0} = 2.1\\times10^{5}$, $p_{n0} = 210\\ \\text{cm}^{-3}$. b: $n\'_p = 4.7\\times10^{13}$, $p\'_n = 4.7\\times10^{10}\\ \\text{cm}^{-3}$. c: both edges ≈ 0. The question sheet prints $L_p$ as "8 10 cm"; the official answer uses $8\\times10^{-3}\\ \\text{cm}$.' },

      { t: 'draw', ref: 'Tutorial 2 · Q9a', prompt: 'Sketch the minority and majority carrier concentrations against distance in the Q9 diode with **no bias**.',
        hint: 'Log scale. Four flat lines. The depletion region has no free carriers.',
        fig: { f: 's2b_q9', o: { V: 0 } },
        marks: ['p side: $p_p = 10^{15}$ high, $n_{p0} = 2.1\\times10^{5}$ low', 'n side: $n_n = 10^{18}$ high, $p_{n0} = 210$ low', 'All four lines **flat**: no excess carriers', 'Depletion region marked, with no free carriers', 'Contacts at the ends, lengths $L_n$ and $L_p$'],
        trap: 'Putting the minority carriers on the wrong side. $n_{p0}$ lives on the p side.' },

      { t: 'draw', ref: 'Tutorial 2 · Q9b', prompt: 'Now sketch the same diode under a **forward bias of 0.5 V**.',
        hint: 'Edge values from $c = c_0\\,e^{eV/kT}$, contact values stay at equilibrium.',
        fig: { f: 's2b_q9', o: { V: 0.5 } },
        marks: ["$n'_p = 4.7\\times10^{13}$ at the p-side edge", "$p'_n = 4.7\\times10^{10}$ at the n-side edge", 'Straight lines down to $n_{p0}$ and $p_{n0}$ at the contacts', 'Majority lines $p_p$ and $n_n$ still flat', 'Excess carriers far above the equilibrium minority values'],
        trap: 'Making the line fall to zero at the contact. A contact holds the **equilibrium** value.' },

      { t: 'draw', ref: 'Tutorial 2 · Q9c', prompt: 'Now sketch the same diode under a **reverse bias of 1 V**.',
        fig: { f: 's2b_q9', o: { V: -1 } },
        marks: ["Edge values $n''_p$ and $p''_n$ ≈ 0", 'Lines rise from about 0 at the edge to $n_{p0}$ and $p_{n0}$ at the contacts', 'Slope opposite to forward bias', 'Majority lines still flat'],
        trap: 'Drawing a negative concentration. It goes to about 0, never below.' },

      { t: 'see', title: 'Stored charge is the area of a triangle', fig: 's2b_charge', src: 'Tutorial 2: Q10',
        steps: [
          'The minority line runs straight from $p\'_n$ at the edge down to $p_{n0}$ at the contact.',
          'The excess holes fill a **triangle**: height $\\Delta p_n$, base $L_p$.',
          'Charge per area = $e$ × the triangle area.'
        ],
        note: '$$Q = \\tfrac{1}{2}\\,e\\,\\Delta p_n\\,L_p$$\n\nUnits: $\\text{C}\\times\\text{cm}^{-3}\\times\\text{cm} = \\text{C/cm}^2$.' },

      { t: 'tut', ref: 'Tutorial 2 · Q10', q: 'Calculate the excess minority charge per area in each region of the diode of question 9.',
        steps: [
          { h: 'Use the forward case', b: 'Excess charge needs excess carriers, so use 0.5 V forward. From Q9b: $p\'_n = 4.7\\times10^{10}$ and $n\'_p = 4.7\\times10^{13}\\ \\text{cm}^{-3}$.' },
          { h: 'n region (excess holes)', b: '$$Q_p = \\tfrac{1}{2}\\,e\\,(p\'_n - p_{n0})\\,L_p$$\n\n$$= \\tfrac{1}{2}\\times1.6\\times10^{-19}\\times(4.7\\times10^{10} - 210)\\times8\\times10^{-3}$$\n\n$$= 3.0\\times10^{-11}\\ \\text{C/cm}^2$$' },
          { h: 'p region (excess electrons)', b: '$$Q_n = \\tfrac{1}{2}\\,e\\,(n\'_p - n_{p0})\\,L_n$$\n\n$$= \\tfrac{1}{2}\\times1.6\\times10^{-19}\\times(4.7\\times10^{13} - 2.1\\times10^{5})\\times5\\times10^{-3}$$\n\n$$= 1.9\\times10^{-8}\\ \\text{C/cm}^2$$' }
        ],
        ans: 'n region: $3.0\\times10^{-11}\\ \\text{C/cm}^2$ of holes. p region: $1.9\\times10^{-8}\\ \\text{C/cm}^2$ of electrons. The lightly doped p side stores far more.' },

      { t: 'say', prompt: 'Explain what happens to the minority carriers on each side of a pn diode under forward bias.', rules: [5, 6],
        chain: ['Forward bias lowers the barrier from $eV_0$ to $e(V_0 - V)$.', 'Many more majority carriers can cross the junction.', 'On the other side they are minority carriers, so the minority density at the depletion edge rises: $c = c_0\\,e^{eV/kT}$.', 'The contacts hold the equilibrium value.', 'So a minority carrier gradient forms, and the carriers diffuse to the contact.'],
        model: 'In forward bias the potential barrier is lowered to $e(V_0 - V)$, so majority carriers are injected across the junction. They become minority carriers on the other side, which raises the minority carrier concentration at the depletion region edge to $c_0 e^{eV/kT}$. The ideal contacts keep the equilibrium concentration, so a minority carrier gradient forms and the carriers diffuse through the neutral region. The majority carrier concentration hardly changes.',
        keywords: ['barrier lowered', 'injection', 'minority carriers', 'depletion region edge', 'gradient', 'diffusion', 'contact equilibrium'] },

      { t: 'say', prompt: 'Why is the minority carrier profile a straight line in a short diode, and why do the majority carriers hardly change?', rules: [7],
        chain: ['In a short diode the region is shorter than the diffusion length.', 'So almost no carriers recombine on the way.', 'With no recombination the diffusion flux is the same everywhere: the gradient is constant.', 'A constant gradient is a straight line.', 'The injected density is far below the doping, so the majority density stays at $N_A$ or $N_D$.'],
        model: 'In a short diode the length of each region is shorter than the minority carrier diffusion length, so recombination can be neglected. In steady state $d^2\\delta p/dx^2 = 0$, so the excess carrier concentration varies linearly from the injected value at the depletion edge to the equilibrium value at the contact. Under low injection the excess is much smaller than the doping, so the majority carrier concentration stays about constant.',
        keywords: ['short diode', 'shorter than diffusion length', 'no recombination', 'linear', 'low injection', 'majority constant'] },

      { t: 'recap', points: [
        'Names: $p_p = N_A$, $n_{p0} = n_i^2/N_A$ on the p side. $n_n = N_D$, $p_{n0} = n_i^2/N_D$ on the n side.',
        'Edge value: $c = c_0\\,e^{eV/kT}$ (Rule 6). Forward: big. Reverse: about 0.',
        'Contacts hold the equilibrium value. Short diode: **straight line** between them (Rule 7).',
        'Majority lines stay flat (low injection).',
        'Stored charge = $e$ × triangle area = $\\tfrac{1}{2}e\\,\\Delta\\,L$.'
      ], next: 'The **slope** of these lines is the current. Next: the diode equation.' }
    ]
  });

  /* ======================= 2.6 The diode current ======================= */
  SSD.lesson({
    id: '2.6', title: 'The diode current', time: 35,
    src: 'Slides 2: 66 to 73 · Reader 3.2.4', tut: 'Tutorial 2: Q12, Q13',
    need: 'Lesson 2.5 (the minority carrier lines)', rules: [6, 7],
    goals: [
      'Find $J_n$ and $J_p$ from the slopes of the minority lines',
      'Write the diode equation and say what $I_0$ is',
      'Draw and label the I-V curve',
      'Say which carrier carries the current when the doping is unequal, and what a shorter region does'
    ],
    cards: [
      { t: 'see', title: 'Current is the slope of the minority line', fig: 's2b_slope', rules: [7], src: 'Slides 2: 64, 66',
        steps: [
          'Start from the forward-bias minority lines of lesson 2.5.',
          'p side: the electron line rises by $\\Delta n_p$ over $L_n$. Electrons diffuse **down** the slope, to the contact.',
          'n side: the hole line falls by $\\Delta p_n$ over $L_p$. Holes diffuse to their contact.',
          'Electrons going left and holes going right both give current from p to n. They **add**.'
        ],
        note: 'Rule 7: minority carriers diffuse. **Steeper line, more current.** Majority drift only re-supplies them, so the minority diffusion sets the current.' },

      { t: 'check', q: 'In the p region, minority electrons diffuse **left**, towards the p contact. Which way does the current they carry flow?',
        options: ['Left, with the electrons', 'Right, from p to n', 'No current: diffusion carries no charge'], correct: 1,
        why: 'Electrons are negative. Negative charge moving left is current flowing **right**. So the electron current adds to the hole current.' },

      { t: 'eq', title: 'Electron and hole current densities', given: true, rules: [7],
        tex: '\\begin{aligned} J_n &= \\dfrac{eD_n\\,n_{p0}}{L_n}\\left(e^{eV/kT}-1\\right) \\\\[6pt] J_p &= \\dfrac{eD_p\\,p_{n0}}{L_p}\\left(e^{eV/kT}-1\\right) \\end{aligned}',
        terms: [['J_n,\\ J_p', 'electron and hole current per area (A/cm²)'], ['D_n,\\ D_p', 'diffusion coefficients (cm²/s)'], ['n_{p0}\\,(e^{eV/kT}-1)', 'this is $\\Delta n_p$: the height of the line'], ['L_n,\\ L_p', 'in a **short diode**: the length of the neutral region, so the run of the line. The course sets it equal to the diffusion length.']],
        use: 'you need the current of one carrier type at a bias $V$.',
        note: 'It is $eD \\times$ slope, with slope $= \\Delta/L$.\n\nIn forward bias $n\'_p \\gg n_{p0}$, so the official answers use the shortcut:\n\n$$J_n \\approx \\dfrac{eD_n\\,n\'_p}{L_n}$$' },

      { t: 'eq', title: 'The diode equation', given: false,
        tex: 'I = I_0\\left(e^{eV/kT}-1\\right) \\qquad I_0 = eA\\left(\\dfrac{D_n\\,n_{p0}}{L_n}+\\dfrac{D_p\\,p_{n0}}{L_p}\\right)',
        terms: [['I', 'total current: $I_n + I_p$ (A)'], ['A', 'junction area (cm²)'], ['I_0', '**saturation current**: the reverse current. Set by the equilibrium minority carriers.']],
        use: 'you need the total current, or are asked what sets the reverse current.' },

      { t: 'see', title: 'The I-V curve', fig: 's2b_iv', rules: [6], src: 'Slides 2: 68, 73',
        steps: [
          'Forward bias: $e^{eV/kT}$ grows 10 times for each 0.06 V (Rule 6). Little current until about **0.7 V**, then it shoots up.',
          'Reverse bias: $e^{eV/kT} \\to 0$, so $I \\to -I_0$. It stays **flat**: more voltage gives no more current.',
          '$I_0$ is tiny because it is set by the few equilibrium minority carriers.'
        ] },

      { t: 'play', title: 'Move along the curve', widget: 's2b_iv', rules: [6, 7],
        intro: 'The Q9 diode again, with $D_n = 35$ and $D_p = 12.5\\ \\text{cm}^2/\\text{s}$.',
        predict: { q: 'You raise the bias from 0.4 V to 0.5 V. Roughly how much does $J$ grow?',
          options: ['About 1.25 times', 'About 10 times', 'About 50 times'], correct: 2,
          why: '$e^{0.1/0.026} \\approx 47$. Every 0.1 V multiplies the current by about 47.' },
        look: ['The dot hugs zero, then shoots up: that is the exponential.', 'Watch the edge values in the lower picture: bigger edge, steeper line, more current.', 'In reverse the readout stays at $-J_0$ whatever you do.'] },

      { t: 'see', title: 'Unequal doping: which carrier wins?', fig: 's2b_unequal', rules: [6, 7], src: 'Tutorial 2: Q12',
        steps: [
          'The edge value is $c_0\\,e^{eV/kT}$, and $c_0 = n_i^2/N$. The **lightly doped** side has the bigger $c_0$.',
          'Here the p side is light. So $n\'_p$ is 1000 times bigger than $p\'_n$.',
          'Steep electron line, almost flat hole line. So the **electron current wins**: $J_n \\gg J_p$.'
        ],
        note: 'Rule: the current is carried by the carrier injected **into the lightly doped side**.' },

      { t: 'tut', ref: 'Tutorial 2 · Q12', q: 'Calculate the hole and electron current for a bias of 0.5 V for the diode given in question 9. The length of each region is the minority carrier diffusion length. Use $D_n = 35\\ \\text{cm}^2/\\text{s}$, $D_p = 12.5\\ \\text{cm}^2/\\text{s}$. Why is the electron current larger than the hole current? Give the total current through the diode.',
        steps: [
          { h: 'Edge values from Q9b', b: '$n\'_p = 4.7\\times10^{13}\\ \\text{cm}^{-3}$ and $p\'_n = 4.7\\times10^{10}\\ \\text{cm}^{-3}$. Both are far above $n_{p0}$ and $p_{n0}$, so ignore those.' },
          { h: 'Electron current (slope on the p side)', b: '$$J_n \\approx \\dfrac{eD_n\\,n\'_p}{L_n} = \\dfrac{1.6\\times10^{-19}\\times35\\times4.7\\times10^{13}}{5\\times10^{-3}}$$\n\n$$J_n = 5.3\\times10^{-2}\\ \\text{A/cm}^2$$' },
          { h: 'Hole current (slope on the n side)', b: '$$J_p \\approx \\dfrac{eD_p\\,p\'_n}{L_p} = \\dfrac{1.6\\times10^{-19}\\times12.5\\times4.7\\times10^{10}}{8\\times10^{-3}}$$\n\n$$J_p = 1.2\\times10^{-5}\\ \\text{A/cm}^2$$' },
          { h: 'Why electrons win, and the total', b: '$N_A < N_D$, so $n\'_p > p\'_n$: the electron line is far steeper.\n\n$$J_{tot} = J_n + J_p \\approx J_n = 5.3\\times10^{-2}\\ \\text{A/cm}^2$$' }
        ],
        ans: '$J_n = 5.3\\times10^{-2}\\ \\text{A/cm}^2$, $J_p = 1.2\\times10^{-5}\\ \\text{A/cm}^2$, $J_{tot} \\approx 5.3\\times10^{-2}\\ \\text{A/cm}^2$. Electrons win because the p side is lightly doped, so $n\'_p \\gg p\'_n$.' },

      { t: 'say', ref: 'Tutorial 2 · Q12', prompt: 'Why is the electron current larger than the hole current in this diode ($N_A = 10^{15}$, $N_D = 10^{18}\\ \\text{cm}^{-3}$)?', rules: [6, 7],
        chain: ['The p side is more lightly doped: $N_A < N_D$.', 'So its equilibrium minority density $n_{p0} = n_i^2/N_A$ is bigger than $p_{n0}$.', 'Injection multiplies both by the same $e^{eV/kT}$, so $n\'_p > p\'_n$.', 'The electron line in the p region is much steeper.', 'Diffusion current follows the slope, so $J_n > J_p$.'],
        model: 'Because $N_A < N_D$, the equilibrium minority electron concentration in the p region is much larger than the minority hole concentration in the n region. Under forward bias both are raised by the same factor $e^{eV/kT}$, so $n\'_p > p\'_n$. The minority carrier gradient, and so the diffusion current, is much larger for electrons. The total current is approximately $J_n$.',
        keywords: ['N_A < N_D', 'minority carrier concentration', "n'_p > p'_n", 'gradient', 'diffusion current'] },

      { t: 'see', title: 'Shorter region, steeper line, more current', fig: 's2b_length', rules: [7], src: 'Slides 2: 71 to 73',
        steps: [
          'The edge value $p\'_n$ is set by the bias. The contact holds $p_{n0}$.',
          'Halve the length of the n region: same height, **half the run**.',
          'So the slope doubles, and $J_p$ doubles. $L$ in the formula is the length of the region.'
        ] },

      { t: 'tut', ref: 'Tutorial 2 · Q13', q: 'If the length of the n-region of the diode in question 12 is halved, what will happen to the total current?',
        steps: [
          { h: 'Which current lives in the n region?', b: 'The n region carries the **hole** diffusion current $J_p$.' },
          { h: 'Halve the length', b: 'Same edge value, half the length, so the gradient doubles.\n\n$$J_{p,new} = 2\\times1.2\\times10^{-5} = 2.4\\times10^{-5}\\ \\text{A/cm}^2$$' },
          { h: 'Total current', b: '$$J_{tot} = 5.3\\times10^{-2} + 2.4\\times10^{-5} \\approx 5.3\\times10^{-2}\\ \\text{A/cm}^2$$\n\n$J_n$ is 4500 times bigger, so the change is too small to see.' }
        ],
        ans: '$J_p$ doubles to $2.4\\times10^{-5}\\ \\text{A/cm}^2$. The total does **not really change**, because $J_{tot} \\approx J_n = 5.3\\times10^{-2}\\ \\text{A/cm}^2$.' },

      { t: 'draw', prompt: 'Draw the I-V characteristic of a pn diode. Label both bias regions.', fig: 's2b_iv', rules: [6],
        marks: ['Axes labelled $I$ and $V$', 'Forward: exponential rise, turning on near 0.7 V for Si', 'Reverse: flat line just below zero', 'Reverse current labelled $-I_0$ (saturation current)', 'Equation $I = I_0(e^{eV/kT}-1)$ written beside it'],
        trap: 'Drawing the reverse current growing with voltage. It stays at $-I_0$ (until breakdown).' },

      { t: 'draw', prompt: 'Draw the minority carrier lines of a short diode in forward bias. Mark where $J_n$ and $J_p$ come from, and the direction each carrier diffuses.', fig: 's2b_slope', rules: [7],
        marks: ['Lines from $n\'_p$ and $p\'_n$ at the edges down to $n_{p0}$ and $p_{n0}$ at the contacts', '$\\Delta n_p$ over $L_n$ marked as the electron slope', '$\\Delta p_n$ over $L_p$ marked as the hole slope', 'Electrons diffuse towards the p contact, holes towards the n contact', 'Total current from p to n'],
        trap: 'Using the majority carrier lines for the current. Only the **minority** slopes count.' },

      { t: 'say', prompt: 'Explain why the diode current grows exponentially in forward bias but is small and constant in reverse bias.', rules: [6, 7],
        chain: ['The current is minority carrier diffusion, set by the slope of the minority lines.', 'Forward: the barrier drops by $eV$ and the edge density rises as $e^{eV/kT}$.', 'So the slope, and the current, rise exponentially.', 'Reverse: the edge density falls to about 0, whatever the voltage.', 'The slope is then set only by the tiny equilibrium values $n_{p0}$ and $p_{n0}$, so $I \\approx -I_0$.'],
        model: 'The diode current is the diffusion current of minority carriers, which is proportional to the minority carrier gradient. In forward bias the barrier is lowered and the injected minority concentration at the depletion edge grows as $e^{eV/kT}$, so the current grows exponentially. In reverse bias the minority concentration at the edge drops to about zero for any voltage, so the gradient is fixed by the small equilibrium values $n_{p0}$ and $p_{n0}$. The current saturates at $-I_0$, which is small because there are few minority carriers.',
        keywords: ['minority carrier diffusion', 'gradient', 'barrier lowered', 'exponential', 'saturation current', 'few minority carriers'] },

      { t: 'recap', points: [
        'Current = $eD$ × slope of the **minority** line (Rule 7). Electrons and holes add.',
        '$J_n = eD_n n_{p0}(e^{eV/kT}-1)/L_n$, same shape for holes. $L$ = length of the region in a short diode.',
        '$I = I_0(e^{eV/kT}-1)$. Forward: exponential. Reverse: flat at $-I_0$.',
        'Unequal doping: the carrier injected into the **lightly doped** side carries the current.',
        'Shorter region: steeper slope, more current from that side.'
      ], next: 'Now look inside the gap you have been skipping: the **depletion region** itself.' }
    ]
  });

  /* ======================= 2.7 Inside the depletion region ======================= */
  SSD.lesson({
    id: '2.7', title: 'Inside the depletion region', time: 40,
    src: 'Slides 2: 74 to 87 · Reader 3.2.3', tut: 'Tutorial 2: Q11',
    need: 'Lesson 2.3 ($V_0$ of a pn junction)', rules: [3, 4, 5],
    goals: [
      'State the depletion approximation',
      'Draw the aligned stack: charge, field, potential and bands',
      'Use $N_A w_p = N_D w_n$ and the formulas for $w_n$ and $w_p$',
      'Find the charge and the maximum field, and say how bias changes the width'
    ],
    cards: [
      { t: 'see', title: 'The depletion approximation', fig: 's2b_approx', src: 'Slides 2: 86 · Reader 3.2.3',
        steps: [
          'Carriers diffused across and recombined. Near the junction only **fixed ions** are left: $-$ acceptors on the p side, $+$ donors on the n side.',
          'The real hole and electron densities fall off exponentially through this region.',
          'So treat them as zero there: the **depletion approximation**. Only the ions give charge.'
        ],
        note: 'Depletion region: no free carriers, only fixed ionised dopants. Outside it the material is neutral.' },

      { t: 'see', title: 'Recipe: the aligned stack', fig: 's2b_stack', rules: [3, 4], src: 'Slides 2: 79 to 87 · Reader fig. 17',
        steps: [
          'Draw the bar. Mark $-w_p$, $0$, $w_n$ and drop dashed guides down the page.',
          '**Charge** $\\rho(x)$: a box of $-eN_A$ from $-w_p$ to 0, a box of $+eN_D$ from 0 to $w_n$. Zero outside. The two **areas are equal**.',
          '**Field**: Poisson says slope of $\\mathcal{E}$ = $\\rho/\\varepsilon$. Constant charge gives straight lines: a triangle, biggest at $x = 0$, zero at both edges.',
          '**Potential**: $\\mathcal{E} = -dV/dx$. Integrate the triangle: two parabolas joining at 0. Total rise $= V_0$.',
          '**Bands**: $E_C$ and $E_V$ are $-eV(x)$, the same curve upside down. They bend only inside the depletion region (Rule 3).'
        ],
        note: 'Each graph is the **slope** of the one below it. Charge → field → potential → bands.' },

      { t: 'eq', title: 'Poisson equation in 1D', given: true,
        tex: '\\dfrac{d\\mathcal{E}}{dx} = \\dfrac{\\rho(x)}{\\varepsilon_0\\varepsilon_r}',
        terms: [['\\mathcal{E}', 'electric field (V/cm)'], ['\\rho(x)', 'charge per volume: $-eN_A$ on the p side, $+eN_D$ on the n side, 0 elsewhere (C/cm³)'], ['\\varepsilon_0\\varepsilon_r', 'permittivity of silicon. $\\varepsilon_0 = 8.85\\times10^{-14}$ F/cm']],
        use: 'you need the shape of the field from the charge. Constant $\\rho$ means a straight-line field.' },

      { t: 'check', q: 'On the n side of the depletion region $\\rho = +eN_D$, a constant. What shape is $\\mathcal{E}(x)$ there?',
        options: ['Flat', 'A straight sloping line', 'A parabola'], correct: 1,
        why: 'Poisson: the slope of $\\mathcal{E}$ is $\\rho/\\varepsilon$. A constant slope is a **straight line**. The parabola is $V(x)$, one step further.' },

      { t: 'eq', title: 'Charge neutrality', given: false,
        tex: 'N_A\\,w_p = N_D\\,w_n',
        terms: [['N_A w_p', 'negative charge per area on the p side (÷ e)'], ['N_D w_n', 'positive charge per area on the n side (÷ e)']],
        use: 'you know one width and need the other, or need to say which side is wider.',
        note: 'Heavier doping, **thinner** depletion on that side. The depletion region lives in the **lightly doped** side.' },

      { t: 'eq', title: 'Depletion widths', given: true,
        tex: '\\begin{aligned} w_n &= \\sqrt{\\dfrac{2\\varepsilon_0\\varepsilon_r(V_0 - V)}{e}\\cdot\\dfrac{N_A}{N_D(N_A+N_D)}} \\\\[6pt] w_p &= \\sqrt{\\dfrac{2\\varepsilon_0\\varepsilon_r(V_0 - V)}{e}\\cdot\\dfrac{N_D}{N_A(N_A+N_D)}} \\end{aligned}',
        terms: [['w_n,\\ w_p', 'depletion width into the n and p side (cm)'], ['V_0', 'built-in voltage (V)'], ['V', 'applied bias. Forward +, reverse −'], ['W = w_n + w_p', 'total depletion width']],
        use: 'a question asks for the depletion width at any bias.',
        note: 'Check: the ratio $w_n/w_p = N_A/N_D$, so charge neutrality holds.' },

      { t: 'eq', title: 'Maximum field (at the junction)', given: false,
        tex: '\\mathcal{E}_{max} = -\\dfrac{eN_D\\,w_n}{\\varepsilon_0\\varepsilon_r} = -\\dfrac{eN_A\\,w_p}{\\varepsilon_0\\varepsilon_r}',
        terms: [['\\mathcal{E}_{max}', 'field at $x = 0$, the tip of the triangle (V/cm). Negative: it points from n to p'], ['eN_D w_n', 'charge per area on one side']],
        use: 'you need the peak field. This is where breakdown starts.',
        note: 'Integrate Poisson from the edge, where $\\mathcal{E} = 0$, to $x = 0$. The question may call it the **minimum** field, because it is the most negative.' },

      { t: 'play', title: 'Change the doping and the bias', widget: 's2b_depl', rules: [3, 5],
        predict: { q: 'Set $N_A = 10^{19}$ and $N_D = 10^{16}$. Where will the depletion region be?',
          options: ['Equal on both sides', 'Almost all in the n side', 'Almost all in the p side'], correct: 1,
          why: '$w_n/w_p = N_A/N_D = 1000$. It spreads into the **lightly doped** side.' },
        look: ['The two charge boxes always have equal area.', 'Reverse bias: wider region, taller triangle, bigger bend.', 'Forward bias: thinner region, smaller bend.'] },

      { t: 'tut', ref: 'Tutorial 2 · Q11 a, b', q: 'Take a pn diode with a diameter of 100 µm. $N_A = 10^{19}\\ \\text{cm}^{-3}$ and $N_D = 10^{16}\\ \\text{cm}^{-3}$. At 300 K calculate (a) the built-in voltage $V_0$ and (b) the depletion width in the n and p doped material. Use $\\varepsilon_r = 11.9$.',
        steps: [
          { h: 'a. Built-in voltage', b: '$$V_0 = \\dfrac{kT}{e}\\ln\\dfrac{N_A N_D}{n_i^2} = 0.026\\,\\ln\\dfrac{10^{19}\\times10^{16}}{(1.45\\times10^{10})^2} = 0.88\\ \\text{V}$$' },
          { h: 'b. The common part ($V = 0$)', b: '$$\\dfrac{2\\varepsilon_0\\varepsilon_r V_0}{e} = \\dfrac{2\\times8.85\\times10^{-14}\\times11.9\\times0.88}{1.6\\times10^{-19}} = 1.16\\times10^{7}\\ \\text{cm}^{-1}$$' },
          { h: 'p side', b: '$$w_p = \\sqrt{1.16\\times10^{7}\\times\\dfrac{10^{16}}{10^{19}(10^{19}+10^{16})}} = \\sqrt{1.16\\times10^{-15}} = 3.4\\times10^{-8}\\ \\text{cm}$$' },
          { h: 'n side', b: '$$w_n = \\sqrt{1.16\\times10^{7}\\times\\dfrac{10^{19}}{10^{16}(10^{19}+10^{16})}} = \\sqrt{1.16\\times10^{-9}} = 3.4\\times10^{-5}\\ \\text{cm}$$\n\nShortcut when $N_A \\gg N_D$:\n\n$$w_n \\approx \\sqrt{\\dfrac{2\\varepsilon_0\\varepsilon_r V_0}{eN_D}}$$' }
        ],
        ans: '$V_0 = 0.88\\ \\text{V}$. $w_p = 3.4\\times10^{-8}\\ \\text{cm}$, $w_n = 3.4\\times10^{-5}\\ \\text{cm}$ (0.34 µm). The depletion region is almost all in the n side.' },

      { t: 'say', ref: 'Tutorial 2 · Q11c', prompt: 'Give a reason why the depletion width into the n side is larger than into the p side.',
        chain: ['The depletion region must be neutral overall.', 'So the charge per area of ionised acceptors on the p side equals that of ionised donors on the n side.', 'That means $N_A w_p = N_D w_n$.', 'Here $N_A \\gg N_D$, so $w_p \\ll w_n$.'],
        model: 'Charge neutrality across the depletion region requires that the charge per area of the ionised acceptor atoms in the p-side depletion region equals the charge per area of the ionised donor atoms in the n-side depletion region: $N_A w_p = N_D w_n$. Because $N_A \\gg N_D$, $w_p \\ll w_n$. The depletion width extends into the lowest doped region.',
        keywords: ['charge neutrality', 'ionised acceptors', 'ionised donors', 'N_A w_p = N_D w_n', 'lowest doped region'] },

      { t: 'tut', ref: 'Tutorial 2 · Q11d', q: 'The charge $Q$ in the depletion region at each side of the junction (same diode, diameter 100 µm).',
        steps: [
          { h: 'Area of the diode', b: '$$A = \\pi\\left(\\dfrac{d}{2}\\right)^2 = \\pi\\left(\\dfrac{10^{-2}\\ \\text{cm}}{2}\\right)^2 = 7.85\\times10^{-5}\\ \\text{cm}^2$$' },
          { h: 'n side: charge = e × ions per volume × volume', b: '$$Q_n = eN_D w_n A = 1.6\\times10^{-19}\\times10^{16}\\times3.4\\times10^{-5}\\times7.85\\times10^{-5}$$\n\n$$Q_n = 4.27\\times10^{-12}\\ \\text{C}$$' },
          { h: 'p side', b: 'Charge neutrality: same size, opposite sign.\n\n$$Q_p = -eN_A w_p A = -4.27\\times10^{-12}\\ \\text{C}$$' }
        ],
        ans: '$+4.27\\times10^{-12}\\ \\text{C}$ on the n side and $-4.27\\times10^{-12}\\ \\text{C}$ on the p side. The answer sheet writes only the size: $Q_p = Q_n = 4.27\\times10^{-12}\\ \\text{C}$.' },

      { t: 'tut', ref: 'Tutorial 2 · Q11e', q: 'The minimum electric field (same diode).',
        steps: [
          { h: 'Poisson in the n-side depletion region', b: '$$\\dfrac{d\\mathcal{E}}{dx} = \\dfrac{eN_D}{\\varepsilon_0\\varepsilon_r} \\quad \\text{for } 0 < x < w_n$$' },
          { h: 'Integrate from $x = 0$ to $w_n$, where the field is 0', b: '$$0 - \\mathcal{E}_0 = \\dfrac{eN_D w_n}{\\varepsilon_0\\varepsilon_r} \\quad\\Rightarrow\\quad \\mathcal{E}_0 = -\\dfrac{eN_D w_n}{\\varepsilon_0\\varepsilon_r}$$' },
          { h: 'Numbers', b: '$$\\mathcal{E}_0 = -\\dfrac{1.6\\times10^{-19}\\times10^{16}\\times3.4\\times10^{-5}}{8.85\\times10^{-14}\\times11.9} = -5.2\\times10^{4}\\ \\text{V/cm}$$' }
        ],
        ans: '$\\mathcal{E}_{min} = -5.2\\times10^{4}\\ \\text{V/cm}$ (about $-51\\,600$ V/cm), at the junction $x = 0$.' },

      { t: 'see', title: 'Bias changes the width', fig: 's2b_widths', rules: [5], src: 'Slides 2: 74 · Reader fig. 18',
        steps: [
          'No bias: width $W_0$, set by $V_0$.',
          '**Forward**: the barrier drops to $V_0 - V$. Fewer ions are needed, so the region gets **thinner**.',
          '**Reverse**: the barrier grows to $V_0 + |V|$. More ions are uncovered, so it gets **wider**.'
        ],
        note: 'In the formulas: $w \\propto (V_0 - V)^{1/2}$.' },

      { t: 'draw', prompt: 'Draw a pn bar at zero, forward and reverse bias. Show the depletion region and its fixed ions in each.', fig: 's2b_widths', rules: [5],
        marks: ['Three bars, depletion region shaded around the junction', 'Fixed − ions on the p side, + ions on the n side', 'Forward: narrower than $W_0$', 'Reverse: wider than $W_0$', 'Equal charge on both sides in every case'],
        trap: 'Drawing free electrons and holes inside the depletion region. It has only fixed ions.' },

      { t: 'draw', prompt: 'A $p^+n$ junction has $N_A \\gg N_D$. Draw the aligned stack at zero bias: bar, $\\rho(x)$, $\\mathcal{E}(x)$, $V(x)$ and the band diagram.', hint: 'Use the recipe. Start with dashed guides at $-w_p$, 0 and $w_n$, with $w_p$ tiny.',
        fig: { f: 's2b_depl', o: { NA: 1e19, ND: 1e16 } }, rules: [3, 4],
        marks: ['Depletion region almost all on the n side', '$\\rho$: tall thin box $-eN_A$, low wide box $+eN_D$, equal areas', '$\\mathcal{E}$: triangle, zero at the edges, peak at $x = 0$', '$V(x)$: parabolas rising by $V_0$', 'Bands: same curve upside down, $E_F$ flat (Rule 2)'],
        trap: 'Drawing the field peak in the middle of the depletion region. It is at the **junction**, $x = 0$.' },

      { t: 'say', prompt: 'Explain how the depletion region forms, and why the electric field is largest at the junction.', rules: [4],
        chain: ['Electrons diffuse from n to p and holes from p to n, and recombine.', 'They leave fixed ionised donors (+) and acceptors (−) behind: the depletion region.', 'These ions create a field that pushes back, until drift balances diffusion.', 'By Poisson the field grows through each charged layer.', 'So it is zero at the edges and biggest where the two layers meet, at $x = 0$.'],
        model: 'Mobile carriers diffuse across the junction and recombine, leaving behind fixed ionised doping atoms: negative acceptors on the p side and positive donors on the n side. This region is almost empty of mobile carriers and is called the depletion region. The fixed charge sets up an electric field that causes a drift current equal and opposite to the diffusion current. From the Poisson equation the field changes linearly through each charged layer, so it is zero at the depletion edges and has its largest magnitude at the junction.',
        keywords: ['diffusion', 'fixed ionised dopants', 'depletion region', 'electric field', 'drift balances diffusion', 'Poisson', 'maximum at junction'] },

      { t: 'recap', points: [
        'Depletion approximation: $n = p = 0$ inside, only fixed ions.',
        'Stack: $\\rho$ boxes → $\\mathcal{E}$ triangle → $V$ parabolas → bands upside down. Each is the slope of the next.',
        '$N_A w_p = N_D w_n$: the region lives in the **lightly doped** side.',
        '$\\mathcal{E}_{max} = -eN_D w_n/\\varepsilon$ at the junction.',
        'Forward: thinner. Reverse: wider. $w \\propto (V_0 - V)^{1/2}$.'
      ], next: 'A width that changes with voltage is a **capacitor**. Next: the small-signal model.' }
    ]
  });

  /* ======================= 2.8 Small-signal model and uses ======================= */
  SSD.lesson({
    id: '2.8', title: 'Small-signal model and uses', time: 30,
    src: 'Slides 2: 88 to 105 · Reader 3.3', tut: 'none',
    need: 'Lessons 2.6 and 2.7', rules: [4, 5, 6],
    goals: [
      'Explain the tangent at the bias point and find $r_d$',
      'Say where the depletion and diffusion capacitances come from',
      'Draw the small-signal equivalent circuit',
      'Explain an LED, a solar cell and rectification with band diagrams'
    ],
    cards: [
      { t: 'see', title: 'A small signal sees a straight line', fig: 's2b_tangent', src: 'Slides 2: 88 to 92',
        steps: [
          'A DC bias $V_D$ sets the **bias point** $(V_D, I_D)$ on the curve.',
          'Add a small AC signal $v_d$. The current wiggles by a small $i_d$.',
          'Over that small range the curve is almost straight: the **tangent**. A straight I-V line is a resistor, $r_d$.'
        ],
        note: 'The diode is not linear, so you cannot add DC and AC answers. Around one bias point, for small signals, you can.' },

      { t: 'eq', title: 'Small-signal resistance', given: false,
        tex: 'r_d = \\left(\\dfrac{dI}{dV}\\right)^{-1} = \\dfrac{kT}{eI_D} = \\dfrac{V_T}{I_D}',
        terms: [['r_d', 'small-signal (differential) resistance at the bias point (Ω)'], ['I_D', 'DC bias current (A)'], ['V_T', '$kT/e = 0.026$ V'], ['g_d', '$1/r_d$, the conductance']],
        use: 'the diode is forward biased and you need its resistance to a small AC signal.',
        note: 'From $I = I_0(e^{eV/kT}-1)$: the slope is $\\dfrac{e}{kT}I_0 e^{eV/kT} \\approx \\dfrac{eI_D}{kT}$ when $e^{eV/kT} \\gg 1$.' },

      { t: 'play', title: 'Slide the bias point', widget: 's2b_rd',
        predict: { q: 'You move the bias point up the curve, so $I_D$ doubles. What happens to $r_d$?',
          options: ['It doubles', 'It halves', 'It stays the same'], correct: 1,
          why: '$r_d = V_T/I_D$. Double $I_D$, half $r_d$. The tangent is steeper.' },
        look: ['Higher on the curve, the tangent is steeper.', 'Steeper tangent = more current per volt = smaller $r_d$.'] },

      { t: 'see', title: 'Depletion capacitance (reverse bias)', fig: 's2b_cdep', rules: [5], src: 'Slides 2: 94, 97, 98',
        steps: [
          'The depletion region has no free carriers: an insulator between two conducting regions. A **parallel plate capacitor**.',
          'Reverse bias widens it (lesson 2.7). Wider gap, **smaller** capacitance. So $C$ depends on $V$.'
        ] },

      { t: 'eq', title: 'Depletion (junction) capacitance', given: false,
        tex: 'C_{depl} = \\dfrac{\\varepsilon_0\\varepsilon_{Si}\\,A}{W(V)} \\qquad W(V) = w_n + w_p',
        terms: [['C_{depl}', 'depletion capacitance (F)'], ['A', 'junction area'], ['W(V)', 'total depletion width at bias $V$, from lesson 2.7']],
        use: 'the diode is reverse biased and you need its capacitance.' },

      { t: 'see', title: 'Diffusion capacitance (forward bias)', fig: 's2b_cdiff', src: 'Slides 2: 94 to 96',
        steps: [
          'Forward bias stores excess minority charge: the triangles $Q_n$ and $Q_p$.',
          'Raise $V$ a little. The edge values rise, so the triangles grow.',
          'A change of stored charge with voltage is a capacitance: $C = dQ/dV$. This is the **diffusion capacitance**.'
        ] },

      { t: 'eq', title: 'Diffusion capacitance', given: false,
        tex: 'C_{diff} = \\dfrac{dQ_p}{dV} = \\dfrac{eAL_p\\,p_{n0}\\,e^{V/V_T}}{2V_T} \\approx \\dfrac{L_p^{2}\\,I_{Fp}}{2D_pV_T}',
        terms: [['Q_p', '$\\tfrac{1}{2}eAL_p\\Delta p_n$, the stored hole charge'], ['I_{Fp}', 'forward hole current'], ['L_p,\\ D_p', 'length of the n region and hole diffusion coefficient']],
        use: 'the diode is forward biased and you need its capacitance. Here only holes are counted (a $p^+n$ diode).',
        note: 'It grows with the forward current, so it matters in **forward** bias.' },

      { t: 'check', q: 'Which capacitance matters most in **reverse** bias?',
        options: ['Diffusion capacitance', 'Depletion capacitance', 'Neither'], correct: 1,
        why: 'In reverse bias there is almost no stored minority charge, so $C_{diff} \\approx 0$. The wide depletion region still acts as a parallel plate: $C_{depl}$.' },

      { t: 'see', title: 'The small-signal equivalent circuit', fig: 's2b_circuit', src: 'Slides 2: 99 · Reader fig. 26',
        steps: [
          '$R_s$ in series: the contacts and neutral regions. Matters at high current.',
          '$r_d$: the tangent resistance.',
          '$C_{diff}$ in parallel: the stored minority charge. Forward bias.',
          '$C_{depl}$ in parallel too: the depletion region. Reverse bias.'
        ] },

      { t: 'draw', prompt: 'Draw the small-signal equivalent circuit of a pn diode. Label each part and say when it matters.', fig: 's2b_circuit',
        marks: ['$R_s$ in series with the rest', '$r_d$, $C_{diff}$ and $C_{depl}$ in parallel', '$r_d = kT/(eI_D)$ written', '$r_d$ and $C_{diff}$ marked as forward bias', '$C_{depl}$ marked as reverse bias'],
        trap: 'Putting the capacitors in series. All three inner parts are in **parallel**.' },

      { t: 'say', prompt: 'Explain where the two capacitances of a pn diode come from, and when each one matters.', rules: [5],
        chain: ['The depletion region has no free carriers, between two conducting regions.', 'So it is a parallel plate capacitor whose gap $W$ changes with $V$: depletion capacitance.', 'It matters in reverse bias, where the region is wide and no charge is stored.', 'In forward bias excess minority charge is stored in the neutral regions.', 'That charge changes with $V$, so $C = dQ/dV$: diffusion capacitance, important in forward bias.'],
        model: 'The depletion region contains no mobile carriers and sits between two conducting neutral regions, so it behaves as a parallel plate capacitor, $C_{depl} = \\varepsilon_0\\varepsilon_{Si}A/W(V)$. Its width changes with the applied voltage, so the capacitance does too. This depletion capacitance is most important in reverse bias. In forward bias excess minority carriers are stored in the neutral regions, and this stored charge changes with voltage, giving a diffusion capacitance $C_{diff} = dQ/dV$, most important in forward bias.',
        keywords: ['parallel plate', 'depletion width', 'reverse bias', 'stored minority charge', 'C = dQ/dV', 'forward bias'] },

      { t: 'see', title: 'LED: forward bias, recombination makes light', fig: 's2b_led', rules: [5, 6], src: 'Slides 2: 100',
        steps: [
          'Forward bias lowers the barrier. Electrons are **injected** into the p side.',
          'There they are minority carriers. They **recombine** with holes: they drop from $E_C$ to $E_V$.',
          'The energy comes out as light with $h\\nu \\approx E_G$. The bandgap sets the colour.'
        ] },

      { t: 'see', title: 'Solar cell: light makes pairs, the field separates them', fig: 's2b_solar', rules: [4], src: 'Slides 2: 101',
        steps: [
          'Light with $h\\nu > E_G$ shines on the junction.',
          'It breaks a bond in the depletion region: an electron-hole pair is **generated**.',
          'Rule 4: the field pulls them apart. The electron rolls down to n, the hole floats up to p. That is a current.'
        ],
        note: 'The slides say: LED = **forward** bias, recombination. Solar cell = **reverse** bias side of the curve, generation.' },

      { t: 'see', title: 'Rectification', fig: 's2b_rect', rules: [6], src: 'Slides 2: 102 to 105',
        steps: [
          'Put an AC voltage across a diode in series with a load.',
          'Forward halves: current flows. Reverse halves: only $-I_0$, about zero. The diode is a one-way valve.'
        ],
        note: 'Uses in the slides: rectifiers, protection diodes in an H-bridge, a boost converter, Schottky diode mixers.' },

      { t: 'draw', prompt: 'Draw the band diagram of an LED in forward bias. Show where the light comes from.', fig: 's2b_led', rules: [5, 6],
        marks: ['p side lower than at zero bias: $E_{Fp}$ below $E_{Fn}$ by $eV$', 'Smaller barrier at the junction', 'Electrons injected from n into p', 'An electron dropping from $E_C$ to a hole at $E_V$', 'Light labelled $h\\nu \\approx E_G$'],
        trap: 'Putting the recombination in the n region only. Injected electrons recombine on the **p** side (and injected holes on the n side).' },

      { t: 'say', prompt: 'Compare how an LED and a solar cell work, using the pn junction.', rules: [4, 6],
        chain: ['LED: forward bias lowers the barrier and injects minority carriers.', 'They recombine with majority carriers and give out light of energy about $E_G$.', 'Solar cell: light with $h\\nu > E_G$ generates electron-hole pairs near the depletion region.', 'The built-in field separates them: electrons to n, holes to p.', 'So an LED turns current into light, and a solar cell turns light into current.'],
        model: 'An LED is a pn diode in forward bias. The lowered barrier injects minority carriers, which recombine with majority carriers and emit photons with energy close to the bandgap. A solar cell uses the reverse side: light with energy above the bandgap generates electron-hole pairs around the depletion region, and the internal electric field separates them, electrons to the n side and holes to the p side, giving a current.',
        keywords: ['forward bias', 'injection', 'recombination', 'photon', 'bandgap', 'generation', 'electric field separates'] },

      { t: 'recap', points: [
        'Small signal: the tangent at the bias point. $r_d = kT/(eI_D)$.',
        '$C_{depl} = \\varepsilon A/W(V)$: the depletion region is a parallel plate. Reverse bias.',
        '$C_{diff} = dQ/dV$: stored minority charge. Forward bias.',
        'Circuit: $R_s$ in series with $r_d \\parallel C_{diff} \\parallel C_{depl}$.',
        'LED: forward, recombination. Solar cell: generation, field separates. Rectifier: one-way valve.'
      ], next: 'Next: the Stage 2 checkpoint. Mixed questions from all of Stage 2.' }
    ]
  });

  /* ======================= 2.9 Stage 2 checkpoint ======================= */
  SSD.lesson({
    id: '2.9', title: 'Stage 2 checkpoint', time: 30,
    src: 'Slides 2 · Reader chapter 3', tut: 'Mixed review, two exam-style questions',
    need: 'Lessons 2.1 to 2.8', rules: [1, 2, 3, 4, 5, 6, 7],
    goals: [
      'Check you can draw every Stage 2 band diagram from the rules',
      'Check the injection, current and depletion numbers',
      'Do two exam-style calculations from start to finish'
    ],
    cards: [
      { t: 'check', q: 'You must draw the band diagram of an n-p contact. What do you draw **first**?', fig: 's2b_ckSep', rules: [1, 2],
        options: ['The bent bands at the junction', 'Each material on its own, before contact, with its own $E_F$', 'The depletion region width'], correct: 1,
        why: 'Contact recipe: draw each side before contact (Rule 1 sets $E_F$). Then make $E_F$ one flat line (Rule 2) and bend the bands in between (Rule 3).' },

      { t: 'draw', prompt: 'Draw the band diagram of a pn junction at zero bias. Mark the built-in field and the barrier.', fig: 's2b_ckPn0', rules: [2, 3, 4],
        marks: ['$E_F$ one flat line through both sides', 'p side: $E_F$ near $E_V$. n side: $E_F$ near $E_C$', 'Bands bend only in the depletion region', 'Step of size $eV_0$ marked', 'Field $\\mathcal{E}_0$ points from n to p (uphill)'],
        trap: 'Drawing $E_F$ with a step at the junction. With no bias it is flat.' },

      { t: 'check', q: 'A pn junction has $N_A = N_D = 10^{17}\\ \\text{cm}^{-3}$ at 300 K. What is $V_0$?',
        options: ['0.41 V', '0.82 V', '1.12 V'], correct: 1,
        why: '$V_0 = 0.026\\,\\ln\\dfrac{10^{17}\\times10^{17}}{(1.45\\times10^{10})^2} = 0.026\\times31.5 = 0.82\\ \\text{V}$.' },

      { t: 'check', q: 'A metal with $\\phi_m > \\phi_{Si}$ is put on **p-type** silicon. What contact do you get?', fig: 's2b_ckMetal',
        options: ['Ohmic', 'Schottky (rectifying)', 'No contact forms'], correct: 0,
        why: 'Electrons move into the metal, so the p-Si bands bend up and **holes pile up** at the surface. More majority carriers: ohmic. The same metal on n-Si pushes electrons away: a barrier, so Schottky.' },

      { t: 'check', q: 'You apply a forward bias $V$. Which side\'s Fermi level moves down, and by how much?', fig: 'rule5', rules: [5],
        options: ['The n side, by $eV_0$', 'The p side (+), by $eV$', 'Both stay put; only the bands move'], correct: 1,
        why: 'Rule 5: the side joined to **+** moves **down** by $eV$. Forward bias puts + on p, so the barrier shrinks to $e(V_0 - V)$.' },

      { t: 'draw', prompt: 'Draw the band diagram of a pn junction under reverse bias. Label $E_{Fp}$, $E_{Fn}$ and the barrier.', fig: 's2b_ckRev', rules: [5],
        marks: ['$E_{Fp}$ on the p side is **higher** than $E_{Fn}$ on the n side, by $eV$', 'Barrier labelled $e(V_0 + |V|)$, bigger than at zero bias', 'Depletion region wider than at zero bias', 'Bands flat far from the junction'],
        trap: 'Moving the p side down in reverse bias. In reverse, + is on n, so the **n** side moves down.' },

      { t: 'check', q: 'The forward bias goes up by 0.12 V. By how much does the injected minority density at the edge grow?',
        options: ['About 1.1 times', 'About 10 times', 'About 100 times'], correct: 2, rules: [6],
        why: '$e^{0.12/0.026} = e^{4.6} \\approx 100$. Every 0.06 V is a factor of 10.' },

      { t: 'check', q: 'In a short forward-biased diode, what is the minority carrier density **at the contact**?',
        options: ['Zero', 'The equilibrium value, $n_{p0}$ or $p_{n0}$', 'The same as at the depletion edge'], correct: 1, rules: [7],
        why: 'An ideal contact keeps equilibrium values. The line runs straight from the injected edge value down to $n_{p0}$ or $p_{n0}$.' },

      { t: 'say', prompt: 'Explain why the current of a pn diode is set by minority carrier diffusion.', rules: [7],
        chain: ['In the neutral regions the field is almost zero.', 'Majority drift is easy, but minority drift is tiny because there are few of them.', 'The minority carriers move by diffusion down their gradient.', 'Current is continuous round the loop, so the smallest flux limits it.', 'So the minority diffusion currents set the diode current.'],
        model: 'In the quasi-neutral regions the electric field is very small, so drift of minority carriers is negligible and majority carrier diffusion is negligible because their gradient is tiny. The injected minority carriers diffuse down their concentration gradient to the contacts. Because current flows in a closed loop, the smallest carrier flux limits it, and this is the minority carrier diffusion flux. The pn diode is therefore a minority carrier device.',
        keywords: ['quasi-neutral', 'minority carriers', 'diffusion', 'gradient', 'limits the current', 'minority carrier device'] },

      { t: 'check', q: 'A diode has $N_A = 10^{18}$ and $N_D = 10^{15}\\ \\text{cm}^{-3}$. Where is most of the depletion region, and which current dominates?',
        options: ['p side; electron current', 'n side; hole current', 'n side; electron current'], correct: 1,
        why: 'Both follow the **lightly doped** n side. $N_A w_p = N_D w_n$ puts the depletion region there. $p_{n0} = n_i^2/N_D$ is the bigger minority density, so holes injected into n carry the current.' },

      { t: 'check', q: 'In the depletion region, where is the electric field largest?',
        options: ['At the edges $-w_p$ and $w_n$', 'At the junction, $x = 0$', 'The same everywhere'], correct: 1,
        why: 'The field is a triangle. It is zero at the edges and grows through each charged layer, so its peak is at $x = 0$: $\\mathcal{E}_{max} = -eN_D w_n/\\varepsilon$.' },

      { t: 'check', q: 'A diode is forward biased at $I_D = 2.6\\ \\text{mA}$. What is its small-signal resistance $r_d$?',
        options: ['10 Ω', '100 Ω', '0.1 Ω'], correct: 0,
        why: '$r_d = kT/(eI_D) = 0.026/0.0026 = 10\\ \\Omega$.' },

      { t: 'check', q: 'You make the reverse bias bigger. What happens to the depletion capacitance?',
        options: ['It goes up', 'It goes down', 'It does not change'], correct: 1, rules: [5],
        why: 'Reverse bias widens the depletion region. $C_{depl} = \\varepsilon A/W$, so a wider gap gives a **smaller** capacitance.' },

      { t: 'tut', ref: 'Exam-style · depletion', q: 'A silicon pn diode has $N_A = 10^{16}\\ \\text{cm}^{-3}$ and $N_D = 10^{17}\\ \\text{cm}^{-3}$ at 300 K. It is reverse biased at 5 V. Use $\\varepsilon_r = 11.9$. Find (a) $V_0$, (b) $w_p$ and $w_n$, (c) the peak field, (d) the depletion capacitance per cm².',
        steps: [
          { h: 'a. Built-in voltage', b: '$$V_0 = 0.026\\,\\ln\\dfrac{10^{16}\\times10^{17}}{(1.45\\times10^{10})^2} = 0.76\\ \\text{V}$$' },
          { h: 'b. Common part, with $V = -5$ V', b: '$$\\dfrac{2\\varepsilon_0\\varepsilon_r(V_0 - V)}{e} = \\dfrac{2\\times8.85\\times10^{-14}\\times11.9\\times5.76}{1.6\\times10^{-19}} = 7.58\\times10^{7}\\ \\text{cm}^{-1}$$' },
          { h: 'b. The two widths', b: '$$w_p = \\sqrt{7.58\\times10^{7}\\times\\dfrac{10^{17}}{10^{16}(1.1\\times10^{17})}} = 8.3\\times10^{-5}\\ \\text{cm}$$\n\n$$w_n = \\sqrt{7.58\\times10^{7}\\times\\dfrac{10^{16}}{10^{17}(1.1\\times10^{17})}} = 8.3\\times10^{-6}\\ \\text{cm}$$\n\nCheck: $N_A w_p = N_D w_n = 8.3\\times10^{11}\\ \\text{cm}^{-2}$.' },
          { h: 'c. Peak field at $x = 0$', b: '$$|\\mathcal{E}_{max}| = \\dfrac{eN_A w_p}{\\varepsilon_0\\varepsilon_r} = \\dfrac{1.6\\times10^{-19}\\times10^{16}\\times8.3\\times10^{-5}}{8.85\\times10^{-14}\\times11.9} = 1.26\\times10^{5}\\ \\text{V/cm}$$' },
          { h: 'd. Capacitance per area', b: '$$W = w_p + w_n = 9.1\\times10^{-5}\\ \\text{cm}$$\n\n$$\\dfrac{C_{depl}}{A} = \\dfrac{\\varepsilon_0\\varepsilon_r}{W} = \\dfrac{8.85\\times10^{-14}\\times11.9}{9.1\\times10^{-5}} = 1.15\\times10^{-8}\\ \\text{F/cm}^2$$' }
        ],
        ans: '$V_0 = 0.76$ V. $w_p = 8.3\\times10^{-5}$ cm (mostly in the lightly doped p side), $w_n = 8.3\\times10^{-6}$ cm. $|\\mathcal{E}_{max}| = 1.26\\times10^{5}$ V/cm. $C_{depl}/A = 1.15\\times10^{-8}$ F/cm² (11.5 nF/cm²).' },

      { t: 'tut', ref: 'Exam-style · diode current', q: 'A short Si diode has $N_A = 10^{17}\\ \\text{cm}^{-3}$, $N_D = 10^{16}\\ \\text{cm}^{-3}$, both neutral regions 10 µm long, $D_n = 30\\ \\text{cm}^2/\\text{s}$, $D_p = 12\\ \\text{cm}^2/\\text{s}$. At a forward bias of 0.6 V find the edge values, $J_n$, $J_p$ and the total current density. Which carrier dominates?',
        steps: [
          { h: 'Equilibrium minority densities', b: '$$n_{p0} = \\dfrac{(1.45\\times10^{10})^2}{10^{17}} = 2.1\\times10^{3} \\qquad p_{n0} = \\dfrac{(1.45\\times10^{10})^2}{10^{16}} = 2.1\\times10^{4}\\ \\text{cm}^{-3}$$' },
          { h: 'Edge values (Rule 6)', b: '$$e^{0.6/0.026} = 1.05\\times10^{10}$$\n\n$$n\'_p = 2.2\\times10^{13} \\qquad p\'_n = 2.2\\times10^{14}\\ \\text{cm}^{-3}$$\n\nBoth far below the doping: low injection holds.' },
          { h: 'Currents from the slopes, $L = 10\\ \\mu\\text{m} = 10^{-3}$ cm', b: '$$J_n \\approx \\dfrac{eD_n n\'_p}{L} = \\dfrac{1.6\\times10^{-19}\\times30\\times2.2\\times10^{13}}{10^{-3}} = 0.106\\ \\text{A/cm}^2$$\n\n$$J_p \\approx \\dfrac{eD_p p\'_n}{L} = \\dfrac{1.6\\times10^{-19}\\times12\\times2.2\\times10^{14}}{10^{-3}} = 0.425\\ \\text{A/cm}^2$$' },
          { h: 'Total and the winner', b: '$$J = J_n + J_p = 0.53\\ \\text{A/cm}^2$$\n\nHoles win (4 times bigger): the n side is lightly doped, so $p\'_n \\gg n\'_p$.' }
        ],
        ans: "$n'_p = 2.2\\times10^{13}$, $p'_n = 2.2\\times10^{14}\\ \\text{cm}^{-3}$. $J_n = 0.106$, $J_p = 0.425$, $J = 0.53\\ \\text{A/cm}^2$. The hole current dominates." },

      { t: 'recap', points: [
        'Draw: before contact → $E_F$ flat → bend in between (Rules 1 to 3).',
        'Bias: the + side moves down by $eV$. Barrier $e(V_0 - V)$ (Rule 5).',
        'Edge values $c_0 e^{eV/kT}$, straight lines to the contacts, current = $eD$ × slope (Rules 6 and 7).',
        'Depletion: boxes → triangle → parabolas. Lives in the lightly doped side.',
        'Small signal: $r_d = kT/(eI_D)$, $C_{depl}$ in reverse, $C_{diff}$ in forward.'
      ], next: 'Stage 3 uses the same rules again: the MOS capacitor and the MOSFET.' }
    ]
  });

})();
