/* Stage 4, second half: lessons 4.5 to 4.9. BJT currents, gain, curves, small-signal model, checkpoint. */
(function () {

  SSD.lesson({
    id: '4.5', title: 'The three currents', time: 35,
    src: 'Slides 4: 10 to 14 · Reader 5.2.1 to 5.2.3', tut: 'Tutorial 4: Q2, Q6, Q7, Q8',
    goals: [
      'Read $I_C$, $I_E$ and $I_B$ off the slopes of the minority carrier lines',
      'Draw the three numbered carrier fluxes and say where the base current comes from',
      'Write the short-base equations for $I_C$, $I_E$ and $I_B$',
      'Calculate $I_C$ and the charge stored in the base'
    ],
    need: 'Lesson 4.4 (minority carrier profiles in the four modes)', rules: [5, 6, 7],
    cards: [
      { t: 'see', title: 'Start from the forward active profile', fig: 's4b_profile', rules: [5, 7], src: 'Slide 4: 10 · Reader Fig. 6',
        steps: [
          'A pnp transistor: $p^+$ emitter, n base, p collector. Dashed: the **equilibrium** minority levels. The emitter one is lowest: it is the most heavily doped.',
          'The E-B junction is **forward** biased (Rule 5). Both edges jump up by $e^{eV_{EB}/kT}$: $p\'_n$ in the base, $n\'_p$ in the emitter.',
          'The B-C junction is **reverse** biased. Both edges drop to about zero: $p\'\'_n$ and $n\'\'_p$.',
          'Every region is short, so each line is **straight**. The far ends sit on the equilibrium level, held there by the contacts.'
        ],
        note: 'This is the picture from lesson 4.4. Every current in this lesson is read off it.' },

      { t: 'see', title: 'Each current is a slope', fig: 's4b_slopes', rules: [7], src: 'Slides 4: 11, 13',
        steps: [
          'Rule 7: **current = slope of the minority line**. The steep hole line in the base carries the main current. It reaches the collector: that is $I_C$.',
          'The electron line in the emitter has a small slope. These electrons left the base. Replacing them is $I_B$.',
          'The collector line has a tiny slope the other way. That is the leakage of the reverse biased B-C junction, $I_{CB0}$. Ignore it in active mode.',
          'Draw a box round the E-B junction. Everything crossing it is $I_E$: **both slopes** at that junction added.'
        ],
        note: '$I_E$ = slopes at the E-B junction. $I_C$ = slopes at the B-C junction. $I_B = I_E - I_C$.' },

      { t: 'say', ref: 'Tutorial 4 · Q2', rules: [7], prompt: 'The collector current in a bipolar transistor, in forward active mode, can be deduced from carrier concentration variations. In which region of the bipolar transistor is the collector current calculated?',
        chain: ['$I_C$ is a diffusion current of minority carriers.', 'The carriers that reach the collector are the ones injected into the base by the emitter.', 'They diffuse across the base, down the straight minority line.', 'So $I_C$ is set by the slope of the minority carrier line **in the base**.'],
        model: 'In the base. The collector current is the diffusion current of the minority carriers injected by the emitter, which diffuse across the base and are collected by the reverse biased base-collector junction. It is calculated from the gradient of the minority carrier concentration in the base, $(p\'_n - p\'\'_n)/W_B$.',
        keywords: ['base', 'minority carrier', 'gradient', 'diffusion', 'collected'] },

      { t: 'eq', title: 'Collector current (short base)', given: false, fig: { f: 's4b_slope', o: { which: 'C' } }, src: 'Slide 4: 14 · Reader eq. 4',
        tex: 'I_C \\approx eAD_p\\,\\dfrac{p\'_n}{W_B} = \\dfrac{eAD_p\\,p_{n0}}{W_B}\\,\\exp\\!\\left(\\dfrac{eV_{EB}}{kT}\\right)',
        terms: [['A', 'area of the transistor, cm²'], ['D_p', 'diffusion constant of holes in the base. $D_p = (kT/e)\\,\\mu_p$'], ['p_{n0}', 'equilibrium holes in the n base: $n_i^2/N_D$'], ['W_B', 'base width'], ['V_{EB}', 'forward bias on the E-B junction']],
        use: 'you need $I_C$ of a pnp in forward active mode. For an npn swap to $D_n$, $n_{p0}$ and $V_{BE}$.',
        note: 'Pattern: **diffusion constant × rise ÷ run**. The rise is $p\'_n$ because $p\'\'_n \\approx 0$.' },

      { t: 'tut', ref: 'Tutorial 4 · Q8', q: 'A $p^+np$ Si bipolar transistor has a uniform area of $2\\times10^{-4}\\ \\text{cm}^2$ and base width of 1 µm. The emitter doping is $10^{18}\\ \\text{cm}^{-3}$ and the base doping $10^{16}\\ \\text{cm}^{-3}$. The mobility $\\mu_p = 400\\ \\text{cm}^2/\\text{Vs}$, T = 300 K. Calculate $I_C$ with $V_{EB}$ = 0.6 V.',
        steps: [
          { h: 'Which carrier?', b: '$p^+np$: holes are injected into the n base. So $I_C$ is the hole current across the base:\n\n$$I_C = \\dfrac{eAD_p\\,p_{n0}}{W_B}\\,\\exp\\!\\left(\\dfrac{eV_{EB}}{kT}\\right)$$' },
          { h: 'Diffusion constant (Einstein)', b: '$$D_p = \\dfrac{kT}{e}\\,\\mu_p = 0.026 \\times 400 = 10.4\\ \\text{cm}^2/\\text{s}$$' },
          { h: 'Equilibrium holes in the base', b: '$$p_{n0} = \\dfrac{n_i^2}{N_D} = \\dfrac{(1.45\\times10^{10})^2}{10^{16}} = 2.1\\times10^{4}\\ \\text{cm}^{-3}$$' },
          { h: 'The bias factor', b: '$$\\exp\\!\\left(\\dfrac{0.6}{0.026}\\right) = 1.05\\times10^{10}$$' },
          { h: 'Put it together', b: '$W_B = 1\\ \\mu\\text{m} = 10^{-4}\\ \\text{cm}$.\n\n$$I_C = \\dfrac{1.6\\times10^{-19} \\times 2\\times10^{-4} \\times 10.4 \\times 2.1\\times10^{4}}{10^{-4}} \\times 1.05\\times10^{10}$$\n\n$$I_C = 7.4\\times10^{-4}\\ \\text{A}$$\n\nThe emitter doping is not needed for $I_C$. It only matters for $I_B$.' }
        ],
        ans: '$I_C \\approx 0.74\\ \\text{mA}$' },

      { t: 'see', title: 'Three fluxes, and why there is a base current', fig: 's4b_flux', rules: [6, 7], src: 'Slide 4: 12 · Reader Fig. 10',
        steps: [
          'Flux 1: the forward bias lowers the E-B barrier (Rule 6). The $p^+$ emitter pours **holes** into the base. They diffuse across and the collector field sweeps them out.',
          'Flux 2: the same lower barrier lets **electrons** leave the base into the emitter. Far fewer, because the base is lightly doped.',
          'Flux 3: a few electrons made by heat in the collector roll into the base. This is the leakage $I_{CB0}$. Tiny.',
          'Flux 2 takes electrons out of the base, flux 3 brings a few back. The base has a **net loss** of its majority carriers. To stay neutral it must be **resupplied** through the base contact.',
          'That resupply is the **base current**. The black arrows are conventional current: $I_E$ in, $I_C$ and $I_B$ out, $I_E = I_B + I_C$.'
        ],
        note: '$I_B$ = electrons lost into the emitter − electrons gained from the collector = $I\'_B - I_{CB0}$.' },

      { t: 'say', prompt: 'Explain where the base current of a pnp BJT in forward active mode comes from.',
        chain: ['The E-B junction is forward biased, so its barrier is lower.', 'Electrons, the majority carriers of the n base, are injected from the base into the emitter.', 'A few electrons come back from the collector as leakage, but fewer than are lost.', 'So the base loses electrons and would become charged.', 'The lost electrons must be resupplied through the base contact to keep the base neutral: that is $I_B$.'],
        model: 'The forward biased emitter-base junction injects electrons from the n base into the emitter. A small number of thermally generated electrons enter the base from the reverse biased collector junction ($I_{CB0}$), but there is a net loss of electrons from the base. These majority carriers must be resupplied through the base contact to keep the base charge neutral. This resupply is the base current, $I_B = I\'_B - I_{CB0}$.',
        keywords: ['majority carriers', 'injected into the emitter', 'net loss', 'resupplied', 'charge neutrality', 'base contact'] },

      { t: 'eq', title: 'Emitter current', given: false, fig: { f: 's4b_slope', o: { which: 'E' } }, src: 'Slide 4: 14 · Reader eq. 3',
        tex: 'I_E = I_{pEB} + I_{nEB} = eA\\left[\\dfrac{D_p\\,p_{n0}}{W_B} + \\dfrac{D_n\\,n_{p0}}{x_E}\\right]\\exp\\!\\left(\\dfrac{eV_{EB}}{kT}\\right)',
        terms: [['I_{pEB}', 'holes into the base: the slope in the base'], ['I_{nEB}', 'electrons into the emitter: the slope in the emitter'], ['D_n', 'diffusion constant of electrons in the emitter'], ['n_{p0}', 'equilibrium electrons in the $p^+$ emitter: $n_i^2/N_A$'], ['x_E', 'emitter width (slide 14 writes $L_E$)']],
        use: 'you need the total current across the E-B junction. It is the short diode current of Stage 2, with both sides short.',
        note: 'Both terms have the **same** $e^{eV_{EB}/kT}$. Only the rise ÷ run differs.' },

      { t: 'eq', title: 'Base current', given: false, fig: { f: 's4b_slope', o: { which: 'B' } }, src: 'Slide 4: 11, 14 · Reader eq. 5',
        tex: 'I_B = I_E - I_C \\approx I_{nEB} = \\dfrac{eAD_n\\,n_{p0}}{x_E}\\,\\exp\\!\\left(\\dfrac{eV_{EB}}{kT}\\right)',
        terms: [['I_E - I_C', 'nodal analysis at the base: no current is lost'], ['I_{nEB}', 'the electron slope in the emitter']],
        use: 'you need $I_B$. In a short base nothing recombines, so all of $I_{pEB}$ reaches the collector and $I_B$ is only the emitter slope.',
        note: 'Pattern: $I_E$ = both slopes, $I_C$ = base slope, $I_B$ = emitter slope.' },

      { t: 'play', title: 'Bias and base width set the currents', widget: 's4b_currents',
        intro: 'The pnp of Tutorial 4 Q8. For $I_B$ the emitter is taken as 1 µm wide with $D_n = 2D_p$.',
        predict: { q: 'You make the base twice as wide. What happens?',
          options: ['$I_C$ halves, $I_B$ stays the same', '$I_C$ and $I_B$ both halve', '$I_C$ stays the same, $I_B$ doubles'], correct: 0,
          why: 'The base line still rises to the same $p\'_n$, but over twice the run, so its slope halves. The emitter line does not change, so $I_B$ does not change.' },
        look: ['Raise $V_{EB}$ by 0.018 V: every current doubles. All three share $e^{eV_{EB}/kT}$.', 'The $I_B$ bar stays tiny next to $I_C$. That ratio is the gain of lesson 4.6.'] },

      { t: 'draw', prompt: 'Draw the minority carrier profile of a pnp BJT in forward active mode. Mark the slope that gives $I_C$, the slope that gives $I_B$, and where $I_E$ is found.',
        hint: 'Equilibrium levels first, emitter lowest. Then lift the E-B edges, drop the B-C edges, join with straight lines.',
        fig: { f: 's4b_slopes', o: { steps: false } },
        marks: ['Three regions labelled $p^+$, n, p with E, B, C', 'Straight lines in every region, ends on the equilibrium levels at the contacts', '$p\'_n$ high at the E-B edge, $p\'\'_n \\approx 0$ at the B-C edge', 'Steep base slope labelled $I_C$', 'Emitter slope labelled $I_B$', '$I_E$ = both slopes at the E-B junction'],
        trap: 'Drawing the emitter line as tall as the base line. The emitter is heavily doped, so its minority level and its slope are far smaller.' },

      { t: 'check', fig: 's4b_swap', q: 'In an npn BJT, which slope sets $I_C$?',
        options: ['The hole line in the emitter', 'The electron line in the base', 'The hole line in the collector'], correct: 1,
        why: 'Swap every letter. The $n^+$ emitter injects **electrons** into the p base. They diffuse across the base to the collector, so the electron slope in the base sets $I_C$.' },

      { t: 'text', title: 'One more name: emitter efficiency', src: 'Slide 4: 15',
        body: 'Only part of $I_E$ is useful: the part injected into the base, which reaches the collector.\n\nThe **emitter injection efficiency** $\\gamma$ is that useful part divided by all of $I_E$:\n\n$$\\gamma = \\dfrac{\\text{base slope}}{\\text{both slopes}} = \\dfrac{I_C}{I_E}$$',
        after: 'A good BJT has $\\gamma$ close to 1. Lesson 4.6 does this properly.' },

      { t: 'tut', ref: 'Tutorial 4 · Q6', fig: { f: 's4b_slopes', o: { type: 'npn', steps: false } },
        q: 'For the above BJT (an $n^+pn$ BJT, emitter and collector as wide as the diffusion length, base narrower than the diffusion lengths), derive the expression for the emitter, base and collector current and determine the expression for emitter efficiency $\\gamma$.',
        steps: [
          { h: 'Nodal analysis', b: '$$I_E = I_B + I_C$$\n\nUse the active mode profile in the figure: electrons in the base, holes in the emitter.' },
          { h: '$I_C$: electron slope in the base', b: '$$I_C = eAD_n\\,\\dfrac{n\'_p - n\'\'_p}{W_B} \\approx eAD_n\\,\\dfrac{n\'_p}{W_B} = \\dfrac{eAD_n\\,n_{p0}}{W_B}\\,e^{eV_{BE}/kT}$$\n\n$n\'\'_p \\ll n\'_p$. The official answer carries a minus sign: the electron current flows against the electron flux.' },
          { h: '$I_B$: hole slope in the emitter', b: 'Holes are lost from the base into the emitter, so this current is calculated **in the emitter**, width $x_E$:\n\n$$I_B = eAD_p\\,\\dfrac{p\'_n - p_{n0}}{x_E} \\approx \\dfrac{eAD_p\\,p_{n0}}{x_E}\\,e^{eV_{BE}/kT}$$' },
          { h: '$I_E$: add them', b: '$$I_E = eA\\left[\\dfrac{D_n\\,n_{p0}}{W_B} + \\dfrac{D_p\\,p_{n0}}{x_E}\\right]e^{eV_{BE}/kT}$$' },
          { h: 'Emitter efficiency', b: '$\\gamma$ = the part of $I_E$ that reaches the collector:\n\n$$\\gamma = \\dfrac{I_n}{I_n + I_p} = \\dfrac{\\dfrac{D_n n_{p0}}{W_B}}{\\dfrac{D_n n_{p0}}{W_B} + \\dfrac{D_p p_{n0}}{x_E}} = \\dfrac{D_n\\,n_{p0}}{D_n\\,n_{p0} + \\dfrac{W_B}{x_E}D_p\\,p_{n0}}$$\n\n$eA$ and $e^{eV_{BE}/kT}$ cancel.' }
        ],
        ans: '$I_C = \\dfrac{eAD_n n_{p0}}{W_B}\\,e^{eV_{BE}/kT}$\n\n$I_B = \\dfrac{eAD_p p_{n0}}{x_E}\\,e^{eV_{BE}/kT}$\n\n$I_E = I_B + I_C$\n\n$\\gamma = \\dfrac{D_n n_{p0}}{D_n n_{p0} + (W_B/x_E)\\,D_p p_{n0}}$' },

      { t: 'see', title: 'Charge stored in the base = area of a triangle', fig: 's4b_area', src: 'Tutorial 4 answers Q7',
        steps: [
          'The **excess** electrons in the base are everything above the equilibrium level $n_{p0}$. On the graph that is a triangle.',
          'Height $n\'_p - n_{p0}$, base $W_B$. Area = ½ × height × base: **excess carriers per cm²**.',
          'The line dips a little below $n_{p0}$ near the collector. That missing bit is tiny. Ignore it.'
        ],
        note: 'Charge per area: $Q = -e \\times \\tfrac{1}{2}(n\'_p - n_{p0})W_B$. Minus, because electrons are negative.' },

      { t: 'tut', ref: 'Tutorial 4 · Q7', q: 'Calculate the excess minority carrier charge per unit area in the base of an npn BJT at 300 K and negligible depletion into the base region. The base width is 1 µm, the base doping is $10^{16}\\ \\text{cm}^{-3}$, $V_{BE}$ = 0.6 V, $V_{BC}$ = −1 V.',
        steps: [
          { h: 'Equilibrium electrons in the p base', b: '$$n_{p0} = \\dfrac{n_i^2}{N_A} = \\dfrac{(1.45\\times10^{10})^2}{10^{16}} = 2.1\\times10^{4}\\ \\text{cm}^{-3}$$' },
          { h: 'E-B edge (forward 0.6 V)', b: '$$n\'_p = n_{p0}\\,e^{0.6/0.026} = 2.1\\times10^{4} \\times 1.05\\times10^{10} = 2.2\\times10^{14}\\ \\text{cm}^{-3}$$' },
          { h: 'B-C edge (reverse 1 V)', b: '$$n\'\'_p = n_{p0}\\,e^{-1/0.026} \\approx 4\\times10^{-13}\\ \\text{cm}^{-3} \\approx 0$$' },
          { h: 'Area of the triangle', b: '$W_B = 10^{-4}$ cm.\n\n$$Q_n = -e\\,\\dfrac{(n\'_p - n_{p0})\\,W_B}{2} = -1.6\\times10^{-19} \\times \\dfrac{2.2\\times10^{14} \\times 10^{-4}}{2}$$\n\n$$Q_n = -1.77\\times10^{-9}\\ \\text{C/cm}^2$$' }
        ],
        ans: '$Q_n \\approx -1.77\\times10^{-9}\\ \\text{C/cm}^2$ (electrons, so negative)' },

      { t: 'draw', prompt: 'Draw a pnp BJT in forward active mode. Show and number the three carrier fluxes, the base resupply, and the three conventional currents.',
        hint: 'Main hole flux 1 all the way across. Flux 2 and 3 are electrons, both small.',
        fig: { f: 's4b_flux', o: { steps: false } },
        marks: ['$p^+$, n, p regions with E-B marked forward and B-C marked reverse', 'Flux 1: big hole arrow from emitter to collector', 'Flux 2: electrons from base into emitter', 'Flux 3: small electron leakage from collector into base', 'Electrons resupplied through the base contact', '$I_E = I_B + I_C$ with the right directions'],
        trap: 'Making flux 2 as big as flux 1. The emitter is far more heavily doped than the base, so flux 2 is small.' },

      { t: 'recap', points: [
        'Every current is a **slope** of a minority line (Rule 7).',
        '$I_C$ = slope in the **base**. $I_B$ = slope in the **emitter**. $I_E$ = both.',
        'All three share $e^{eV_{EB}/kT}$: the E-B diode controls everything.',
        '$I_B$ resupplies majority carriers lost into the emitter, minus the leakage $I_{CB0}$.',
        'Stored charge in the base = area of the triangle.'
      ], next: 'The gain $\\beta = I_C/I_B$ is a ratio of two slopes. Lesson 4.6 makes it big.' }
    ]
  });

  SSD.lesson({
    id: '4.6', title: 'Gain and emitter efficiency', time: 30,
    src: 'Slides 4: 15, 16 · Reader 5.3', tut: 'Tutorial 4: Q3, Q4',
    goals: [
      'Say $\\beta$ as a ratio of two slopes and write its formula',
      'Define the emitter efficiency $\\gamma$ and link it to $\\beta$',
      'Say how to raise the gain, and the cost of each choice',
      'Explain why reverse active mode is worse'
    ],
    need: 'Lesson 4.5', rules: [7],
    cards: [
      { t: 'see', title: 'Gain is a ratio of two slopes', fig: 's4b_beta', rules: [7], src: 'Slide 4: 15 · Reader 5.3',
        steps: [
          'The base slope carries $I_C$. Its rise is set by $p_{n0} = n_i^2/N_{DB}$, its run is $W_B$.',
          'The emitter slope carries $I_B$. Its rise is set by $n_{p0} = n_i^2/N_{AE}$, its run is $x_E$.',
          'The **current gain** $\\beta$ is the output current over the control current: $I_C/I_B$. So $\\beta$ = **big slope ÷ small slope**.'
        ],
        note: 'Big $\\beta$ needs a tall, short base line and a low, long emitter line.' },

      { t: 'eq', title: 'Current gain $\\beta$', given: false, src: 'Slide 4: 15 · Reader eq. 6',
        tex: '\\beta = \\dfrac{I_C}{I_B} = \\dfrac{I_p}{I_n} \\approx \\dfrac{D_p\\,N_{AE}\\,x_E}{D_n\\,N_{DB}\\,W_B}',
        terms: [['I_p', 'holes injected into the base (pnp): becomes $I_C$'], ['I_n', 'electrons injected into the emitter: becomes $I_B$'], ['N_{AE}', 'emitter doping'], ['N_{DB}', 'base doping'], ['x_E,\\ W_B', 'emitter width, base width']],
        use: 'you need the gain of a short-base BJT. Divide the $I_C$ and $I_B$ equations of lesson 4.5: $eA$ and $e^{eV/kT}$ cancel, and $n_i^2$ cancels.',
        note: 'npn: swap $D_p \\leftrightarrow D_n$, and use $N_{DE}$, $N_{AB}$.\n\n**Pattern:** emitter doping on top, base doping and base width underneath.' },

      { t: 'eq', title: 'Emitter injection efficiency $\\gamma$', given: false, src: 'Slide 4: 15 · Reader 5.3',
        tex: '\\gamma = \\dfrac{I_p}{I_E} = \\dfrac{I_p}{I_n + I_p} = \\dfrac{1}{1 + \\dfrac{I_n}{I_p}} = \\dfrac{1}{1 + \\dfrac{1}{\\beta}}',
        terms: [['I_p', 'the useful part of $I_E$: it reaches the collector'], ['I_n + I_p', 'all of $I_E$'], ['\\beta', 'current gain, $I_p/I_n$']],
        use: 'a question asks what fraction of the emitter current is useful, or links $\\beta$ and $\\gamma$.',
        note: 'Good BJT: $\\beta$ large and $\\gamma$ close to 1. $\\gamma = 0.99$ means $\\beta = 99$.' },

      { t: 'tut', ref: 'Tutorial 4 · Q3', q: 'For an npn BJT with a narrow base, derive the relationship between the current gain $\\beta$ and the emitter efficiency $\\gamma$. You can neglect the reverse bias leakage across the B-C junction. Explain each step in your derivation.',
        steps: [
          { h: 'Write both definitions', b: '$$\\beta = \\dfrac{I_C}{I_B} \\qquad \\gamma = \\dfrac{I_{En}}{I_{En} + I_{Ep}} = \\dfrac{1}{1 + \\dfrac{I_{Ep}}{I_{En}}}$$\n\n$I_{En}$: electrons injected from emitter into base. $I_{Ep}$: holes injected from base into emitter.' },
          { h: 'Narrow base: no recombination', b: 'Every electron injected into the base reaches the collector. $I_{CB0}$ is neglected. So:\n\n$$I_C = I_{En}$$' },
          { h: 'Base current', b: 'The base only loses holes into the emitter, so:\n\n$$I_B = I_{Ep}$$' },
          { h: 'Substitute', b: '$$\\gamma = \\dfrac{1}{1 + \\dfrac{I_B}{I_C}} = \\dfrac{1}{1 + \\dfrac{1}{\\beta}}$$' }
        ],
        ans: '$\\gamma = \\dfrac{1}{1 + 1/\\beta}$, or $\\beta = \\dfrac{\\gamma}{1 - \\gamma}$' },

      { t: 'play', title: 'Tune the doping and the base', widget: 's4b_gain',
        intro: 'An npn with $D_n = 2D_p$ and a 1 µm emitter, as in Tutorial 4 Q4.',
        predict: { q: 'You make the emitter doping 10 times higher. What happens to $\\beta$?',
          options: ['It goes up 10 times', 'It goes down 10 times', 'It does not change'], correct: 0,
          why: 'Heavier emitter doping means fewer minority holes in the emitter: $p_{n0} = n_i^2/N_{DE}$. The emitter slope, so $I_B$, is 10 times smaller.' },
        look: ['Halve $W_B$: $\\beta$ doubles. The base line gets steeper.', 'Push $\\beta$ above 100 and $\\gamma$ is above 0.99.', 'Lowering the base doping also raises $\\beta$, but the base gets a high resistance.'] },

      { t: 'check', src: 'Reader 5.3 · Tutorial 4 answers Q4', q: 'Which pair of changes raises $\\beta$ with no bad side effect named in the reader?',
        options: ['Heavier emitter doping and a narrower base', 'Lighter base doping and a wider base', 'Lighter emitter doping and a wider emitter'], correct: 0,
        why: 'Raise $N_E$ and shrink $W_B$. Lowering the base doping also raises $\\beta$, but gives a **high base resistance**, which slows the BJT. The emitter width $x_E$ is fixed by the technology.' },

      { t: 'tut', ref: 'Tutorial 4 · Q4', q: 'Calculate the ratio of the emitter doping to the base doping of the npn BJT of question 3), in order to achieve an emitter injection efficiency $\\gamma = 0.996$. Assume that the diffusion constant of the electrons is twice the hole diffusion constant and that the diffusion lengths of electrons and holes are the same.',
        steps: [
          { h: 'Start from Q3', b: '$$\\gamma = \\dfrac{1}{1 + \\dfrac{I_{Ep}}{I_{En}}}$$' },
          { h: 'Use the formula sheet diode currents', b: 'The official answer uses the diode currents with diffusion lengths:\n\n$$\\dfrac{I_{Ep}}{I_{En}} = \\dfrac{eD_p\\,p_n / L_p}{eD_n\\,n_p / L_n} = \\dfrac{D_p\\,L_n\\,p_n}{D_n\\,L_p\\,n_p}$$\n\nThe $(e^{eV/kT}-1)$ factors cancel.' },
          { h: 'Swap in the doping', b: 'Holes in the $n^+$ emitter: $p_n = n_i^2/N_D$. Electrons in the p base: $n_p = n_i^2/N_A$.\n\n$$\\dfrac{p_n}{n_p} = \\dfrac{N_A}{N_D} \\quad\\Rightarrow\\quad \\gamma = \\dfrac{1}{1 + \\dfrac{D_p L_n N_A}{D_n L_p N_D}}$$' },
          { h: 'Use $D_n = 2D_p$ and $L_n = L_p$', b: '$$\\gamma = \\dfrac{1}{1 + \\dfrac{N_A}{2N_D}}$$' },
          { h: 'Rearrange for the ratio', b: '$$\\dfrac{N_D}{N_A} = \\dfrac{\\gamma}{2(1-\\gamma)} = \\dfrac{0.996}{2 \\times 0.004} = \\dfrac{0.996}{0.008} = 124.5$$' }
        ],
        ans: '$N_{D,emitter}/N_{A,base} = 124.5$' },

      { t: 'draw', prompt: 'Sketch the minority carrier profile of a pnp in forward active mode. Shade the slope that sets $I_C$ and the slope that sets $I_B$, and write $\\beta$ as their ratio.',
        hint: 'Same profile as lesson 4.5. Then two shaded triangles.',
        fig: { f: 's4b_beta', o: { steps: false } },
        marks: ['Profile with $p\'_n$ high at the E-B edge and about 0 at the B-C edge', 'Small emitter line, because the emitter is heavily doped', 'Base triangle shaded and labelled $I_C$', 'Emitter triangle shaded and labelled $I_B$', '$\\beta = I_C/I_B$ = base slope ÷ emitter slope'],
        trap: 'Labelling the emitter slope $I_E$. $I_E$ is both slopes together. The emitter slope alone is $I_B$.' },

      { t: 'say', prompt: 'How can the current gain of a short-base BJT be increased? What limits each choice?',
        chain: ['$\\beta \\approx D_p N_{AE} x_E / (D_n N_{DB} W_B)$.', 'Heavier emitter doping makes the emitter minority level, and so $I_B$, smaller.', 'A narrower base makes the base slope, and so $I_C$, bigger.', 'Lighter base doping also helps, but raises the base resistance and slows the BJT.', 'The emitter width is set by the technology.'],
        model: 'From $\\beta \\approx D_p N_{AE} x_E / (D_n N_{DB} W_B)$, the gain rises if the emitter doping is increased or the base width is decreased. Heavier emitter doping reduces the minority carrier injection from the base into the emitter, so $I_B$ falls; a narrower base gives a steeper minority carrier gradient, so $I_C$ rises. Lowering the base doping would also raise $\\beta$ but gives a high base resistance, which slows the transistor. The emitter width is fixed by the technology.',
        keywords: ['emitter doping', 'base width', 'gradient', 'base resistance', 'emitter efficiency'] },

      { t: 'see', title: 'Run it backwards and the gain collapses', fig: 's4b_reverse', src: 'Reader 5.3 (question)',
        steps: [
          'Forward active: the heavy $n^+$ emitter injects. Its own minority line is tiny, so little is wasted.',
          '**Reverse active**: B-C forward, E-B reverse. Now the **collector** injects and the emitter collects.',
          'The collector is lightly doped, about like the base. So many holes flow from the base into it: a big wasted slope. $\\gamma$ and $\\beta$ are small.'
        ],
        note: 'The two ends are **not** the same. Swap them and the gain falls.' },

      { t: 'say', src: 'Reader 5.3', prompt: 'Using BJT performance parameters, explain why a BJT in reverse active mode will have poorer performance than when the same BJT is operated in forward active mode.',
        fig: { f: 's4b_reverse', o: { steps: false } },
        chain: ['In reverse active mode the B-C junction is forward biased, so the collector acts as the emitter.', 'The collector is lightly doped, about as lightly as the base.', 'So the base injects as many carriers into the collector as the collector injects into the base.', 'The useful fraction of the injected current, $\\gamma$, is far below 1.', 'So $\\beta = \\gamma/(1-\\gamma)$ is small.'],
        model: 'In reverse active mode the base-collector junction is forward biased and the collector takes the role of the emitter. The collector is lightly doped, so the injection of base majority carriers into the collector is comparable to the useful injection from the collector into the base. The injection efficiency $\\gamma$ is therefore much lower than 1, and the current gain $\\beta = \\gamma/(1-\\gamma)$ is small. In forward active mode the heavily doped emitter gives $\\gamma \\approx 1$ and a large $\\beta$.',
        keywords: ['injection efficiency', 'current gain', 'lightly doped collector', 'heavily doped emitter', 'forward biased B-C'] },

      { t: 'draw', prompt: 'Draw the minority carrier profile of an npn in reverse active mode. Mark the slope that wastes current.',
        hint: 'E-B reverse: both edges at about 0. B-C forward: both edges lifted. Straight lines.',
        fig: { f: 's4b_reverse', o: { steps: false } },
        marks: ['E-B edges at about 0 (reverse biased)', 'B-C edges lifted above equilibrium (forward biased)', 'Base line rising from the emitter side to the collector side', 'Collector line high at the junction, falling to its equilibrium level at the contact', 'The collector slope marked as the wasted current'],
        trap: 'Drawing the collector line tiny, like a heavily doped emitter. The collector is lightly doped, so its line is tall.' },

      { t: 'check', q: 'A BJT has $\\gamma = 0.98$. What is $\\beta$?',
        options: ['0.98', '49', '98'], correct: 1,
        why: '$\\beta = \\dfrac{\\gamma}{1-\\gamma} = \\dfrac{0.98}{0.02} = 49$. A small drop in $\\gamma$ gives a big drop in $\\beta$.' },

      { t: 'recap', points: [
        '$\\beta = I_C/I_B$ = base slope ÷ emitter slope $\\approx D_p N_{AE} x_E/(D_n N_{DB} W_B)$.',
        '$\\gamma = I_p/I_E = 1/(1 + 1/\\beta)$. Good BJT: $\\gamma \\to 1$.',
        'Raise $\\beta$: **heavier emitter**, **narrower base**. Lighter base costs base resistance.',
        'Reverse active: the light collector injects badly, so $\\gamma$ and $\\beta$ are small.'
      ], next: 'Lesson 4.7 puts $\\beta$ on a graph: the output curves of the BJT.' }
    ]
  });

  SSD.lesson({
    id: '4.7', title: 'Characteristic curves and real devices', time: 30,
    src: 'Slides 4: 16 to 18 · Reader 5.4', tut: 'No tutorial questions',
    goals: [
      'Draw the common base and common emitter circuits and their output curves',
      'Mark active, saturation and cut-off, and say which junction is forward in each',
      'Say why BJT saturation is the opposite part of the graph to MOSFET saturation',
      'Explain base width modulation and the Early voltage'
    ],
    need: 'Lessons 4.5 and 4.6', rules: [5, 7],
    cards: [
      { t: 'see', title: 'Two ways to connect a BJT', fig: 's4b_config', src: 'Slide 4: 16 · Reader Fig. 11',
        steps: [
          'An npn. **Common base**: the base is the shared terminal. **Common emitter**: the emitter is shared. $V_{BE}$ forward biases the E-B junction in both.',
          'Output curves: $I_C$ against the output voltage. Each curve is one value of the input current: $I_E$ for common base, $I_B$ for common emitter.',
          'The flat part is **forward active**. The shaded part at low voltage is **saturation**. The slides label the axes $-V_{BC}$ and $-V_{EC}$: the same as $V_{CB}$ and $V_{CE}$.'
        ],
        note: 'Common base: $I_C \\approx I_E$, no current gain. Common emitter: $I_C = \\beta I_B$, gain. Amplifiers use **common emitter**.' },

      { t: 'check', src: 'Reader 5.4', q: 'In the common emitter connection, what is the control (input) current?',
        options: ['$I_E$', '$I_B$', '$I_C$'], correct: 1,
        why: 'The two bias sources sit between base and emitter, and between collector and emitter. The base current controls $I_C = \\beta I_B$.' },

      { t: 'see', title: 'Three regions on the common emitter curves', fig: 's4b_regions', rules: [5], src: 'Slide 4: 16 · Reader 5.2, 5.4',
        steps: [
          'One curve for each base current. Bigger $I_B$, higher curve.',
          '**Active**: E-B forward, B-C reverse. The curves are flat: $I_C = \\beta I_B$ whatever $V_{CE}$ is.',
          '**Saturation**: $V_{CE}$ is below about 0.7 V, so $V_{BC} = V_{BE} - V_{CE} > 0$. The B-C junction is **forward** biased too, and $I_C$ drops.',
          '**Cut-off** (off): $I_B = 0$, both junctions reverse. Only leakage flows: $I_C \\approx 0$.'
        ],
        note: 'Each region is a pair of junction biases. The fourth pair, reverse active, is the poor mode of lesson 4.6.' },

      { t: 'play', title: 'Slide down into saturation', widget: 's4b_ce',
        predict: { q: '$I_B$ is fixed. You lower $V_{CE}$ from 3 V to 0.2 V. What happens to $I_C$?',
          options: ['It stays at $\\beta I_B$', 'It falls, because the B-C junction becomes forward biased', 'It rises, because the junction is forward biased'], correct: 1,
          why: 'Forward bias on the B-C junction lifts $n\'\'_p$ at the collector end. The base line gets flatter, so its slope, $I_C$, falls.' },
        look: ['Watch $n\'\'_p$: it lifts off zero once $V_{CE}$ drops below 0.7 V.', 'Turn on base width modulation. In active mode the base gets shorter as $V_{CE}$ rises, and the curve tilts up.'] },

      { t: 'see', title: 'Same word, opposite place', fig: 's4b_satcmp', src: 'Reader Fig. 11 and footnote 81',
        steps: [
          'MOSFET: **saturation** is the **flat** part. The channel is pinched off and $I_D$ stops growing.',
          'BJT: **saturation** is the **steep** part at low $V_{CE}$, where both junctions are forward. The flat part is called **active**.',
          'Same word, opposite part of the graph. In the exam, say which device you mean.'
        ],
        note: 'For an amplifier: MOSFET in **saturation**, BJT in **active**. Both are the flat part.' },

      { t: 'check', fig: { f: 's4b_satcmp', o: { steps: false } }, q: 'A circuit needs the output current to stay flat when the output voltage changes. Which pair of modes gives that?',
        options: ['MOSFET in saturation, BJT in saturation', 'MOSFET in saturation, BJT in forward active', 'MOSFET in triode, BJT in forward active'], correct: 1,
        why: 'The flat part is **saturation** for a MOSFET but **forward active** for a BJT. BJT saturation is the steep part, with the B-C junction forward biased.' },

      { t: 'draw', prompt: 'Draw the common emitter output characteristics of a BJT. Label the axes and mark the active, saturation and cut-off regions with the bias of each junction.',
        hint: 'A family of curves, one per $I_B$. Steep rise, then flat.',
        fig: { f: 's4b_regions', o: { steps: false } },
        marks: ['Axes $I_C$ up, $V_{CE}$ across', 'Several curves, higher for bigger $I_B$', 'Flat region labelled active: E-B forward, B-C reverse', 'Steep region at low $V_{CE}$ labelled saturation: both junctions forward', '$I_B = 0$ curve at the bottom labelled cut-off: both reverse'],
        trap: 'Calling the flat part saturation, as for a MOSFET. For a BJT the flat part is **active**.' },

      { t: 'say', rules: [5, 7], prompt: 'Explain why the collector current falls in the saturation region of a BJT.',
        chain: ['In saturation $V_{CE}$ is small, so $V_{BC} = V_{BE} - V_{CE}$ is positive.', 'The B-C junction becomes forward biased.', 'The minority carrier level at the collector edge of the base, $n\'\'_p$, rises above zero.', 'The minority line across the base gets less steep.', 'The collector current is set by that slope, so $I_C$ falls below $\\beta I_B$.'],
        model: 'In saturation the collector-emitter voltage is so small that the base-collector junction is also forward biased. Forward bias raises the minority carrier concentration at the collector edge of the base, so the minority carrier gradient across the base is reduced. Since the collector current is the diffusion current set by this gradient, $I_C$ falls below $\\beta I_B$ and depends strongly on $V_{CE}$.',
        keywords: ['forward biased base-collector', 'minority carrier gradient', 'base', 'diffusion current', 'saturation'] },

      { t: 'see', title: 'Real BJTs: the base gets shorter', fig: 's4b_bwm', rules: [7], src: 'Slide 4: 17 · Reader 5.5',
        steps: [
          'In active mode the B-C junction is reverse biased. Its depletion region reaches into the base. What is left is the **effective** base width.',
          'Raise the reverse bias $V_{CB}$. The depletion region widens and eats into the base: **base width modulation**.',
          'The line starts at the same $n\'_p$ but ends sooner. Steeper slope, so **$I_C$ rises** a little with $V_{CE}$.'
        ],
        note: 'This is the BJT version of channel length modulation in a MOSFET.' },

      { t: 'see', title: 'The Early voltage', fig: 's4b_early', src: 'Slide 4: 18',
        steps: [
          'So the real curves in active mode are not flat. They **rise a little** with $V_{CE}$.',
          'Extend each curve back to the left. They all meet the voltage axis at one point: $-V_A$. $V_A$ is the **Early voltage**.',
          'The slope sets the **output resistance** $r_{ce}$. Flatter curves, bigger $V_A$, bigger $r_{ce}$: a better current source.'
        ] },

      { t: 'eq', title: 'Collector current with base width modulation', given: false, src: 'Slide 4: 18 · Reader 5.5',
        tex: 'I_C = \\dfrac{eAD_p\\,p_{n0}}{W_B(V_{BC})}\\,e^{eV_{EB}/kT} \\qquad r_{ce} = \\dfrac{dV_{CE}}{dI_C}',
        terms: [['W_B(V_{BC})', 'the effective base width: shrinks as the B-C reverse bias grows'], ['r_{ce}', 'output resistance: 1 ÷ slope of the output curve']],
        use: 'you explain why $I_C$ rises in active mode, or need the output resistance. pnp form, as on the slide.',
        note: 'Same $I_C$ equation as lesson 4.5. Only $W_B$ now depends on the collector voltage. $I_C \\propto 1/W_B$, so a shorter base means more current.' },

      { t: 'say', rules: [7], prompt: 'Explain why the collector current of a real BJT increases slightly with $V_{CE}$ in forward active mode.',
        chain: ['Raising $V_{CE}$ raises the reverse bias across the B-C junction.', 'The B-C depletion region widens and extends further into the base.', 'The undepleted (effective) base width gets smaller.', 'The minority carriers fall from the same $n\'_p$ to zero over a shorter distance: a steeper gradient.', '$I_C$ is proportional to that gradient, so it increases: base width modulation, the Early effect.'],
        model: 'In active mode a larger $V_{CE}$ increases the reverse bias across the base-collector junction, so its depletion region widens into the base. The effective (undepleted) base width therefore decreases. The minority carrier concentration still falls from $n\'_p$ to about zero, but over a shorter distance, so the gradient and hence $I_C \\propto 1/W_B$ increase. This is base width modulation; extrapolating the output curves gives the Early voltage $V_A$ and a finite output resistance.',
        keywords: ['base width modulation', 'depletion region widens', 'effective base width', 'gradient', 'Early voltage', 'output resistance'] },

      { t: 'draw', prompt: 'Draw the minority carrier profile in the base of an npn at a small and a large collector reverse bias. Show why $I_C$ changes.',
        hint: 'Same starting point $n\'_p$. Two end points.',
        fig: { f: 's4b_bwm', o: { steps: false } },
        marks: ['B-C depletion region shown reaching into the base', 'Larger reverse bias: depletion region wider', 'Both lines start at the same $n\'_p$', 'Large-bias line ends sooner: shorter effective base width', 'Steeper line labelled as larger $I_C$'],
        trap: 'Moving $n\'_p$. It is set by $V_{BE}$ only. Only the end of the line moves.' },

      { t: 'recap', points: [
        'Common base: input $I_E$, no gain. Common emitter: input $I_B$, $I_C = \\beta I_B$.',
        'Active = E-B forward, B-C reverse: flat. Saturation = both forward: steep. Cut-off = both reverse.',
        'BJT saturation is the **steep** part. MOSFET saturation is the **flat** part.',
        'Base width modulation: more B-C reverse bias, shorter base, steeper line, more $I_C$. Curves meet at $-V_A$.'
      ], next: 'Lesson 4.8 turns the flat part into a small-signal circuit, like the MOSFET one.' }
    ]
  });

  SSD.lesson({
    id: '4.8', title: 'The small-signal model', time: 30,
    src: 'Slides 4: 19 to 21 · Reader 5.5', tut: 'Reader 5.5 question',
    goals: [
      'Draw the BJT small-signal circuit: $r_{be}$, $\\beta i_b$ (or $g_m v_{be}$), $r_{ce}$',
      'Derive $g_m = I_C/V_T$ and $r_{be} = \\beta/g_m$',
      'Say where $r_{ce}$ comes from and write $r_{ce} = |V_A|/I_C$',
      'Compare the BJT and MOSFET small-signal models'
    ],
    need: 'Lesson 3.8 (MOSFET small-signal model), lesson 4.7', rules: [7],
    cards: [
      { t: 'see', title: 'Each part of the device gives one part of the model', fig: 's4b_origin', src: 'Slide 4: 19',
        steps: [
          'The forward biased E-B junction is a diode. For small wiggles a diode acts like a resistor, $R_\\pi$, with a diffusion capacitance beside it.',
          'Across the base the minority carriers diffuse to the collector. The collector current is controlled from the input: a **current source** $g_m v_{be}$, with $R_o$ beside it.',
          'The reverse biased B-C junction: a very large resistance and a depletion capacitance.',
          'At low frequency the capacitors are open circuits. The B-C resistance is huge. Drop them all.'
        ] },

      { t: 'see', title: 'The small-signal circuit', fig: 's4b_ssc', src: 'Slide 4: 19 · Reader Fig. 12',
        steps: [
          'Input side: between base and emitter sits $r_{be}$ (the slides call it $R_\\pi$). A small $v_{be}$ drives a small base current $i_b$.',
          'Output side: a **current source** from collector to emitter. Its value is $\\beta i_b$, or the same thing written as $g_m v_{be}$.',
          'Beside it, $r_{ce}$ (the slides call it $R_o$). It comes from base width modulation.',
          'Lower-case letters mean small changes around the bias point.'
        ],
        note: 'Same shape as the MOSFET circuit of lesson 3.8. The difference is on the **input**: the MOSFET gate is open, the BJT base has $r_{be}$.' },

      { t: 'eq', title: 'Transconductance', given: false, fig: { f: 's4b_gm', o: { steps: false } }, src: 'Slide 4: 20 · Reader 5.5',
        tex: 'g_m = \\dfrac{\\partial I_C}{\\partial V_{BE}} = I_C \\times \\dfrac{e}{kT} = \\dfrac{I_C}{V_T}',
        terms: [['g_m', 'transconductance: change in $I_C$ per change in $V_{BE}$, in S'], ['I_C', 'DC collector current at the bias point'], ['V_T', '$kT/e$ = 0.026 V at 300 K']],
        use: 'you need $g_m$ of a BJT. Only the bias current matters: no device sizes.',
        note: 'Method: differentiate $I_C = \\dfrac{eAD_n n_{p0}}{W_B}e^{eV_{BE}/kT}$. The derivative of $e^{eV/kT}$ is itself × $e/kT$.\n\n**Pattern:** $g_m$ = the current ÷ 26 mV.' },

      { t: 'play', title: 'Move the bias point', widget: 's4b_gm',
        predict: { q: 'You double the bias current $I_C$. What happens to $r_{be}$?',
          options: ['It doubles', 'It halves', 'It stays the same'], correct: 1,
          why: '$g_m = I_C/V_T$ doubles, and $r_{be} = \\beta/g_m$, so $r_{be}$ halves.' },
        look: ['Higher up the exponential the tangent is steeper: bigger $g_m$.', 'Bigger $\\beta$, same $I_C$: $g_m$ stays the same, $r_{be}$ grows.'] },

      { t: 'eq', title: 'Input resistance', given: false, src: 'Slide 4: 20 · Reader 5.5',
        tex: 'r_{be} = \\dfrac{\\partial V_{BE}}{\\partial I_B} = \\dfrac{\\partial V_{BE}}{\\partial I_C}\\,\\dfrac{\\partial I_C}{\\partial I_B} = \\dfrac{\\beta}{g_m}',
        terms: [['r_{be}', 'input resistance seen at the base ($R_\\pi$ on the slides)'], ['\\partial V_{BE}/\\partial I_C', '$1/g_m$'], ['\\partial I_C/\\partial I_B', '$\\beta$, because $I_C = \\beta I_B$']],
        use: 'you need the BJT input resistance. Chain rule: go through $I_C$.',
        note: 'Low and finite: the E-B junction is a forward biased diode. A MOSFET has $r_{in} = \\infty$: no DC gate current through the oxide.' },

      { t: 'tut', ref: 'Reader 5.5 · question', q: 'Using the expression $I_C = I_S\\,e^{V_{EB}/V_T}$ and $I_C = \\beta I_B$, derive the expressions for $g_m$ and $r_{be}$ as a function of $V_{EB}$ and $\\beta$.',
        steps: [
          { h: 'Differentiate $I_C$', b: '$$g_m = \\dfrac{dI_C}{dV_{EB}} = \\dfrac{I_S}{V_T}\\,e^{V_{EB}/V_T}$$' },
          { h: 'Tidy it', b: 'The top is $I_C$ again:\n\n$$g_m = \\dfrac{I_C}{V_T}$$' },
          { h: 'Input resistance, chain rule', b: '$$r_{be} = \\dfrac{dV_{EB}}{dI_B} = \\dfrac{dV_{EB}}{dI_C}\\times\\dfrac{dI_C}{dI_B} = \\dfrac{1}{g_m}\\times\\beta$$' },
          { h: 'Put in $g_m$', b: '$$r_{be} = \\dfrac{\\beta}{g_m} = \\dfrac{\\beta\\,V_T}{I_S\\,e^{V_{EB}/V_T}}$$' }
        ],
        ans: '$g_m = \\dfrac{I_S}{V_T}e^{V_{EB}/V_T} = \\dfrac{I_C}{V_T}$ and $r_{be} = \\dfrac{\\beta V_T}{I_S e^{V_{EB}/V_T}} = \\dfrac{\\beta}{g_m}$' },

      { t: 'eq', title: 'Output resistance', given: false, src: 'Slide 4: 21 · Reader 5.5',
        tex: 'r_{ce} = \\dfrac{\\partial V_{CE}}{\\partial I_C} = \\dfrac{|V_A|}{I_C}',
        terms: [['r_{ce}', 'output resistance ($R_o$ on the slides)'], ['V_A', 'Early voltage, from lesson 4.7'], ['I_C', 'DC collector current']],
        use: 'you need $r_{ce}$. It is 1 ÷ the slope of the output curve in active mode.',
        note: 'An ideal BJT has flat curves, so $r_{ce} = \\infty$. Base width modulation makes it finite.' },

      { t: 'check', q: 'A BJT has $\\beta = 100$ and is biased at $I_C$ = 2 mA, $V_T$ = 26 mV. What is $r_{be}$?',
        options: ['77 Ω', '1.3 kΩ', '5.2 kΩ'], correct: 1,
        why: '$g_m = 2\\ \\text{mA}/26\\ \\text{mV} = 77\\ \\text{mS}$. $r_{be} = \\beta/g_m = 100/0.077 = 1.3\\ \\text{k}\\Omega$.' },

      { t: 'draw', prompt: 'Draw the low-frequency small-signal equivalent circuit of a BJT. Label every element and give the formula for each.',
        hint: 'Three elements: one on the input, two in parallel on the output. Emitter shared.',
        fig: { f: 's4b_ssc', o: { steps: false } },
        marks: ['B, C and E terminals, emitter common to input and output', '$r_{be}$ between base and emitter, $r_{be} = \\beta/g_m$', 'Current source $\\beta i_b$ or $g_m v_{be}$ from collector to emitter, $g_m = I_C/V_T$', '$r_{ce}$ in parallel with the source, $r_{ce} = |V_A|/I_C$', '$v_{be}$, $i_b$ and $i_c$ marked'],
        trap: 'Leaving the base open like a MOSFET gate. The BJT has a real input resistance $r_{be}$.' },

      { t: 'draw', prompt: 'Sketch $I_C$ against $V_{BE}$ and show $g_m$ at a bias point.',
        hint: 'An exponential. Draw a tangent.',
        fig: { f: 's4b_gm', o: { steps: false } },
        marks: ['Exponential curve of $I_C$ against $V_{BE}$', 'Bias point marked on the curve', 'Tangent at the bias point', 'Slope labelled $g_m = I_C/V_T$', 'Steeper (bigger $g_m$) higher up'],
        trap: 'Drawing $g_m$ as the straight line from the origin to the point. It is the **tangent** slope.' },

      { t: 'say', prompt: 'Explain why the input resistance of a BJT is low and finite, while that of a MOSFET is very large.',
        chain: ['In a MOSFET the gate is separated from the channel by the oxide.', 'No DC current can flow into the gate, so its input resistance is (ideally) infinite.', 'In a BJT the base-emitter junction is a forward biased pn diode.', 'A small change of $V_{BE}$ gives a large change of base current: the diode differential resistance.', 'So $r_{be} = \\beta/g_m$ is low and finite.'],
        model: 'In a MOSFET the gate oxide blocks any DC gate current, so the input resistance is infinite for an ideal oxide. In a BJT the input is the forward biased base-emitter pn junction, so a base current always flows and the input resistance is the differential resistance of this diode, $r_{be} = \\beta/g_m$. It is low: a small change in input voltage gives a large change in current.',
        keywords: ['gate oxide', 'no gate current', 'forward biased diode', 'differential resistance', 'r_be = β/g_m'] },

      { t: 'see', title: 'MOSFET and BJT side by side', fig: 's4b_mosbjt', src: 'Slides 3: 55, 58 · Slides 4: 19 to 21',
        steps: [
          'Same output: a controlled current source with a resistor beside it. Different input: open gate for the MOSFET, $r_{be}$ for the BJT.',
          'Row by row: what controls it, input resistance, $g_m$, why the output resistance is finite, and how the current is carried.'
        ],
        note: 'The rule behind each row is the same as before: the MOSFET is a **voltage**-controlled device, the BJT a **current**-controlled one.' },

      { t: 'check', q: 'Which statement is true?',
        options: ['Both devices carry current by minority carrier diffusion', 'The BJT output resistance comes from base width modulation; the MOSFET one from channel length modulation', 'The BJT $g_m$ depends on the oxide capacitance'], correct: 1,
        why: 'Both effects shorten the region that sets the current as the output voltage grows. The MOSFET carries current by **drift** of the electrons in its inversion channel; the BJT by **minority carrier diffusion** across the base.' },

      { t: 'say', prompt: 'Where does the output resistance $r_{ce}$ of a BJT come from?',
        chain: ['In active mode $I_C$ should not depend on $V_{CE}$.', 'But a larger $V_{CE}$ widens the B-C depletion region into the base.', 'The effective base width falls, the minority gradient grows, so $I_C$ rises.', 'So $I_C$ changes with $V_{CE}$: a finite resistance $r_{ce} = \\partial V_{CE}/\\partial I_C$.', 'Using the Early voltage, $r_{ce} = |V_A|/I_C$.'],
        model: 'The output resistance is due to base width modulation. As $V_{CE}$ increases, the reverse bias on the base-collector junction increases and its depletion region extends into the base, reducing the effective base width. The minority carrier gradient, and so $I_C$, increases slightly with $V_{CE}$. This gives a finite output resistance $r_{ce} = \\partial V_{CE}/\\partial I_C = |V_A|/I_C$.',
        keywords: ['base width modulation', 'depletion region', 'effective base width', 'Early voltage', 'r_ce = V_A/I_C'] },

      { t: 'recap', points: [
        'Small-signal BJT: $r_{be}$ on the input, $\\beta i_b = g_m v_{be}$ and $r_{ce}$ on the output.',
        '$g_m = I_C/V_T$. $r_{be} = \\beta/g_m$. $r_{ce} = |V_A|/I_C$.',
        'Input: BJT = forward diode (low $r_{be}$). MOSFET = oxide (infinite).',
        'Output resistance: base width modulation (BJT), channel length modulation (MOSFET).'
      ], next: 'Lesson 4.9 checks all of Stage 4, and shows the same rules in the diode, the MOSFET and the BJT.' }
    ]
  });

  SSD.lesson({
    id: '4.9', title: 'Stage 4 checkpoint', time: 40,
    src: 'Slides 4: 1 to 28 · Reader 5', tut: 'Exam-style questions',
    goals: [
      'Redraw the band diagram and minority profile of a BJT in any mode',
      'Get the currents, gain and small-signal values of a BJT',
      'See the same rules at work in the diode, the MOSFET and the BJT'
    ],
    need: 'Lessons 4.1 to 4.8', rules: [5, 6, 7],
    cards: [
      { t: 'check', src: 'Slides 4: 2, 8, 9', q: 'Which npn BJT gives a large current gain?',
        options: ['$n^+$ emitter, lightly doped p base, n collector, base much shorter than the diffusion length', 'n emitter, $p^+$ base, $n^+$ collector, long base', 'Two separate pn diodes wired base to base'], correct: 0,
        why: 'Heavy emitter: it injects well. Short base: the injected carriers reach the collector before they recombine. Two separate diodes have a base far longer than $L$, so nothing reaches the collector.' },

      { t: 'say', src: 'Slides 4: 3 to 8 · Reader 5.1', prompt: 'Why does a BJT need two junctions, and why must they be close together?',
        chain: ['The forward biased E-B junction is a good injector of minority carriers into the base.', 'The reverse biased B-C junction is a good collector: it sweeps any minority carrier that reaches it across.', 'The injected carriers diffuse across the base.', 'If the base is short compared with the diffusion length, almost none recombine.', 'So the injected current is handed on to the collector, controlled by the E-B voltage.'],
        model: 'The emitter-base junction is forward biased and injects minority carriers into the base, while the base-collector junction is reverse biased and collects every minority carrier that reaches it. The carriers cross the base by diffusion. The base must be shorter than the minority carrier diffusion length so the injected carriers reach the collector before recombining; otherwise the device is two separate diodes and there is no transistor action.',
        keywords: ['injector', 'collector', 'forward biased', 'reverse biased', 'diffusion length', 'short base', 'recombination'] },

      { t: 'see', title: 'The four modes as band diagrams', fig: 's4b_modes4', rules: [5], src: 'Slides 4: 22 to 28 · Reader 5.2',
        steps: ['Ground the base: its $E_F$ never moves. Forward bias lifts a side by $eV$, reverse bias drops it (Rule 5). Check each panel: which junction barrier got smaller?'],
        note: 'Cut-off: both barriers big. Active: E-B small, B-C cliff. Saturation: both small. Reverse active: the mirror of active.' },

      { t: 'draw', rules: [2, 5, 6], prompt: 'Draw the band diagram of an npn BJT in forward active mode, with the base as the ground node. Mark the Fermi level shifts and the path of the electrons.',
        hint: 'Base $E_F$ fixed. Emitter $E_F$ up by $eV_{BE}$. Collector $E_F$ down by $eV_{CB}$.',
        fig: 's4b_band',
        marks: ['Three regions $n^+$, p, n with depletion regions at both junctions', 'Base $E_F$ flat; emitter $E_F$ above it by $eV_{BE}$', 'Collector $E_F$ below the base $E_F$ by $eV_{CB}$', 'E-B barrier smaller than at zero bias', 'Large drop at the B-C junction: electrons roll down into the collector', 'Bands flat away from the junctions'],
        trap: 'Moving the base $E_F$. With the base grounded only the emitter and collector levels move.' },

      { t: 'draw', rules: [5, 7], prompt: 'Draw the minority carrier profiles of an $n^+pn$ BJT (short regions) in all four modes.',
        hint: 'Forward junction: both edges up. Reverse junction: both edges to about 0. Contacts: equilibrium. Straight lines.',
        fig: 's4b_prof4',
        marks: ['Equilibrium levels: emitter lowest (heaviest doping)', 'Cut-off: every junction edge at about 0', 'Active: E-B edges up, B-C edges at about 0', 'Saturation: all four edges up', 'Reverse active: B-C edges up, E-B edges at about 0', 'Straight lines in every region'],
        trap: 'Drawing curves (exponentials). The regions are short, so every line is straight.' },

      { t: 'check', fig: 's4b_profQ', q: 'Which mode is this npn BJT in?',
        options: ['Cut-off', 'Forward active', 'Saturation', 'Reverse active'], correct: 2,
        why: 'Both junctions have their edges lifted above equilibrium, so both are forward biased: **saturation**. The base line is less steep than in active mode, so $I_C$ is smaller.' },

      { t: 'check', rules: [7], q: 'In a short-base npn in forward active mode, which slope gives $I_B$?',
        options: ['The electron slope in the base', 'The hole slope in the emitter', 'The hole slope in the collector'], correct: 1,
        why: 'Holes leave the base into the emitter. Resupplying them is $I_B$, and it is read off the hole line **in the emitter**. The electron slope in the base is $I_C$.' },

      { t: 'tut', ref: 'Exam-style', q: 'An $n^+pn$ BJT has area $10^{-4}\\ \\text{cm}^2$, emitter width and base width both 0.5 µm, $N_{DE} = 10^{19}\\ \\text{cm}^{-3}$, $N_{AB} = 10^{17}\\ \\text{cm}^{-3}$. Electrons in the base: $D_n = 20\\ \\text{cm}^2/\\text{s}$. Holes in the emitter: $D_p = 5\\ \\text{cm}^2/\\text{s}$. $V_{BE}$ = 0.65 V, forward active, T = 300 K. Find $I_C$, $I_B$, $\\beta$ and $\\gamma$.',
        steps: [
          { h: 'Minority levels at equilibrium', b: '$$n_{p0} = \\dfrac{n_i^2}{N_{AB}} = \\dfrac{2.1\\times10^{20}}{10^{17}} = 2.1\\times10^{3}\\ \\text{cm}^{-3}$$\n\n$$p_{n0} = \\dfrac{n_i^2}{N_{DE}} = \\dfrac{2.1\\times10^{20}}{10^{19}} = 21\\ \\text{cm}^{-3}$$' },
          { h: 'Bias factor', b: '$$e^{0.65/0.026} = e^{25} = 7.2\\times10^{10}$$' },
          { h: '$I_C$: base slope', b: '$W_B = 0.5\\times10^{-4}$ cm.\n\n$$I_C = \\dfrac{eAD_n n_{p0}}{W_B}\\,e^{eV_{BE}/kT}$$\n\n$$\\dfrac{eAD_n n_{p0}}{W_B} = \\dfrac{1.6\\times10^{-19}\\times10^{-4}\\times20\\times2.1\\times10^{3}}{0.5\\times10^{-4}} = 1.35\\times10^{-14}\\ \\text{A}$$\n\n$$I_C = 1.35\\times10^{-14}\\times7.2\\times10^{10} = 0.97\\ \\text{mA}$$' },
          { h: '$I_B$: emitter slope', b: '$$I_B = \\dfrac{eAD_p p_{n0}}{x_E}\\,e^{eV_{BE}/kT}$$\n\n$$\\dfrac{eAD_p p_{n0}}{x_E} = \\dfrac{1.6\\times10^{-19}\\times10^{-4}\\times5\\times21}{0.5\\times10^{-4}} = 3.4\\times10^{-17}\\ \\text{A}$$\n\n$$I_B = 3.4\\times10^{-17}\\times7.2\\times10^{10} = 2.4\\ \\mu\\text{A}$$' },
          { h: 'Gain and efficiency', b: '$$\\beta = \\dfrac{I_C}{I_B} = \\dfrac{D_n N_{DE} x_E}{D_p N_{AB} W_B} = \\dfrac{20\\times10^{19}}{5\\times10^{17}} = 400$$\n\n$$\\gamma = \\dfrac{1}{1 + 1/\\beta} = \\dfrac{400}{401} = 0.9975$$' }
        ],
        ans: '$I_C \\approx 0.97$ mA, $I_B \\approx 2.4\\ \\mu$A, $\\beta = 400$, $\\gamma \\approx 0.9975$' },

      { t: 'check', q: 'You want to double $\\beta$ of a short-base BJT without changing the base doping. What do you do?',
        options: ['Halve the base width, or double the emitter doping', 'Double the base width', 'Double $V_{BE}$'], correct: 0,
        why: '$\\beta \\approx D_n N_{DE} x_E/(D_p N_{AB} W_B)$. $V_{BE}$ cancels in the ratio: it changes both currents equally.' },

      { t: 'check', src: 'Reader Fig. 11', q: 'A BJT is in saturation. Which is true?',
        options: ['The output current is flat, like a MOSFET in saturation', 'Both junctions are forward biased and $I_C < \\beta I_B$', 'Both junctions are reverse biased and $I_C \\approx 0$'], correct: 1,
        why: 'BJT saturation is the **steep** part of the curves at low $V_{CE}$. Both junctions are reverse biased in **cut-off**.' },

      { t: 'tut', ref: 'Exam-style', q: 'A BJT with $\\beta = 150$ and Early voltage $V_A$ = 65 V is biased at $I_C$ = 1.3 mA (T = 300 K). Find $g_m$, $r_{be}$ and $r_{ce}$. What small-signal collector current does $v_{be}$ = 1 mV give?',
        steps: [
          { h: 'Transconductance', b: '$$g_m = \\dfrac{I_C}{V_T} = \\dfrac{1.3\\times10^{-3}}{0.026} = 0.05\\ \\text{S} = 50\\ \\text{mS}$$' },
          { h: 'Input resistance', b: '$$r_{be} = \\dfrac{\\beta}{g_m} = \\dfrac{150}{0.05} = 3\\ \\text{k}\\Omega$$' },
          { h: 'Output resistance', b: '$$r_{ce} = \\dfrac{|V_A|}{I_C} = \\dfrac{65}{1.3\\times10^{-3}} = 50\\ \\text{k}\\Omega$$' },
          { h: 'Small-signal current', b: '$$i_c = g_m v_{be} = 0.05 \\times 10^{-3} = 50\\ \\mu\\text{A}$$' }
        ],
        ans: '$g_m = 50$ mS, $r_{be} = 3\\ \\text{k}\\Omega$, $r_{ce} = 50\\ \\text{k}\\Omega$, $i_c = 50\\ \\mu$A' },

      { t: 'say', prompt: 'Give the job of the emitter, the base and the collector, and the doping each needs.',
        chain: ['Emitter: injects carriers into the base. Heavily doped, so it injects far more than it receives back: $\\gamma \\to 1$.', 'Base: the carriers diffuse across it. Short and lightly doped: few recombine, and few carriers are injected back into the emitter.', 'Collector: reverse biased, it sweeps out every carrier that arrives. Lightly doped, so the B-C depletion region can take a large voltage.'],
        model: 'The heavily doped emitter injects majority carriers into the base across the forward biased E-B junction; heavy doping keeps the back-injection from the base small so the injection efficiency is close to 1. The base is thin and lightly doped so the injected minority carriers diffuse across it without recombining. The lightly doped collector, reverse biased, collects every carrier that reaches the B-C junction.',
        keywords: ['inject', 'heavily doped emitter', 'thin base', 'diffuse', 'collect', 'reverse biased', 'injection efficiency'] },

      { t: 'see', title: 'One rule, three devices: the barrier', fig: 's4b_barrier3', rules: [6], src: 'Slides 2, 3, 4',
        steps: [
          'pn diode: forward bias lowers the barrier between n and p. Electrons spill over: $I \\propto e^{eV/kT}$.',
          'MOSFET: along the channel, the gate voltage pulls the channel bands down. The source-channel barrier falls and electrons flow to the drain.',
          'BJT: $V_{BE}$ lowers the emitter-base barrier. Electrons spill into the base, then fall down the B-C cliff: $I_C \\propto e^{eV_{BE}/kT}$.',
          'Rule 6 every time: **the barrier decides how many carriers get across**.'
        ] },

      { t: 'check', rules: [5], fig: 's4b_band', q: 'An npn is in forward active mode with $V_{BE}$ = 0.6 V and $V_{CB}$ = 3 V. How far apart are $E_F$ in the emitter and $E_F$ in the base?',
        options: ['0.6 eV', '3 eV', '3.6 eV'], correct: 0,
        why: 'Rule 5: a voltage across a junction splits $E_F$ by $eV$. The E-B junction has 0.6 V across it. The 3 V sits across the B-C junction, so emitter and collector are 3.6 eV apart.' },

      { t: 'say', rules: [7], prompt: 'Compare how the current is carried through the region that sets it in a pn diode, a BJT and a MOSFET.',
        chain: ['pn diode: injected minority carriers diffuse in the neutral regions. Current = slope of the minority line (Rule 7).', 'BJT: injected minority carriers diffuse across the base. $I_C$ = slope of the minority line in the base (Rule 7 again).', 'MOSFET: the electrons of the inversion channel drift along it, pushed by the field from $V_{DS}$.', 'So the diode and BJT are minority carrier, diffusion devices; the MOSFET is a drift device.'],
        model: 'In a pn diode and in a BJT the current is a diffusion current of minority carriers injected across a forward biased junction; it equals the gradient of the minority carrier concentration (in the base for the BJT). In a MOSFET the current is a drift current of the carriers in the inversion channel, driven by the lateral electric field from $V_{DS}$ and controlled by the gate voltage through the oxide.',
        keywords: ['minority carriers', 'diffusion', 'gradient', 'drift', 'inversion channel', 'electric field'] },

      { t: 'check', q: 'Which device is controlled by a voltage through an insulator, and which by a current through a forward biased junction?',
        options: ['MOSFET by a voltage, BJT by a current', 'BJT by a voltage, MOSFET by a current', 'Both by a current'], correct: 0,
        why: 'The MOSFET gate sits on oxide: no DC gate current, $r_{in} = \\infty$. The BJT base is a forward biased diode: a base current flows, $r_{be} = \\beta/g_m$.' },

      { t: 'recap', points: [
        'BJT = forward E-B injector + reverse B-C collector, joined by a **short base**.',
        'Modes = pairs of junction biases. Draw band diagrams with the base grounded, profiles with straight lines.',
        '$I_C$ = base slope, $I_B$ = emitter slope, $\\beta$ = their ratio, $\\gamma = 1/(1 + 1/\\beta)$.',
        'Small signal: $g_m = I_C/V_T$, $r_{be} = \\beta/g_m$, $r_{ce} = |V_A|/I_C$.',
        'Same rules everywhere: Rule 5 splits $E_F$, Rule 6 sets the barrier, Rule 7 reads the current off a slope.'
      ], next: 'That is the whole module. Go back to the rules page and redraw each of the 7 pictures from memory.' }
    ]
  });

})();
