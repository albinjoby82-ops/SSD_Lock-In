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

})();
