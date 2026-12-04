/* Stage 4, first half: lessons 4.1 to 4.4. The BJT: two Stage 2 diodes sharing a thin base.
   Built in the order 4.3, 4.4, 4.1, 4.2. */
(function () {

  /* ======================= 4.3 Band diagrams and the four modes ======================= */
  SSD.lesson({
    id: '4.3', title: 'Band diagrams and the four modes', time: 40,
    src: 'Slides 4: 22 to 27 · Reader 5.2, fig 5',
    goals: [
      'Draw the npn band diagram with no voltage: the junction recipe, twice',
      'Draw it in forward active mode by grounding the base and moving the outer Fermi levels',
      'Name the four modes from the bias on the two junctions',
      'Trace one carrier from emitter to collector and say why it gets there'
    ],
    need: 'Lesson 2.4 (pn junction with a voltage) · Lesson 4.1 (what a BJT is)', rules: [2, 3, 5, 6],
    cards: [
      { t: 'see', title: 'No voltage: the junction recipe, twice', fig: { f: 's4a_band', o: { recipe: {} } }, rules: [2, 1, 3], src: 'Slide 4: 22 · Reader fig 5 (left)',
        steps: [
          'Three regions: $n^+$ emitter, p base, n collector. That is **two pn junctions** back to back.',
          'Rule 2: no voltage, so $E_F$ is **one flat line** through all three.',
          'Rule 1 and Rule 3: far from each junction, each region sits at its usual place. $n^+$: $E_C$ almost on $E_F$. p: $E_V$ near $E_F$. n: $E_C$ a little above $E_F$. The bands bend only at the two junctions.',
          'Majority carriers in each region. Two steps: the EB step is **bigger**, because the emitter is more heavily doped.'
        ],
        note: 'At each junction diffusion and drift balance (Rule 6). No current flows: the transistor is **off**.' },

      { t: 'check', rules: [5], q: 'npn transistor. The base is grounded. You **forward** bias the emitter-base junction. Which way does the emitter $E_F$ move?',
        options: ['Up, by $eV_{BE}$', 'Down, by $eV_{BE}$', 'It stays where it is'], correct: 0,
        why: 'Forward bias on an np junction puts + on the p base, so the n emitter is the − side. Rule 5: the + side moves down. The base is held fixed, so the emitter moves **up** instead. Same split, seen from the base.' },

      { t: 'see', title: 'THE RECIPE: a BJT in any mode', fig: { f: 's4a_band', o: { fE: 0.6, fC: -1, recipe: { shift: 2, carriers: 4, flows: 5 } } }, rules: [5, 3, 6], src: 'Slide 4: 23 · Reader p 74, fig 5 (right)',
        steps: [
          'Draw the three regions. **Ground the base**: its $E_F$ never moves. It is your reference line.',
          'Rule 5, one junction at a time. EB forward: $E_{FE}$ goes **up** by $eV_{BE}$. BC reverse: + is on the collector, so $E_{FC}$ goes **down** by $eV_{BC}$.',
          'Rule 3: in each region the bands sit at the usual distance from **that region\'s own** $E_F$. Join them with S bends at the junctions.',
          'Add the majority carriers. The EB step is now **small**. The BC step is now **big**.',
          'Rule 6: electrons pour over the low EB step, **diffuse** across the base, then roll down the BC cliff into the collector. A few holes go back from base to emitter.'
        ],
        note: 'Forward junction: the step shrinks. Reverse junction: the step grows. This is Lesson 2.4, done twice.' },

      { t: 'see', title: 'Trace one electron', fig: { f: 's4a_band', o: { fE: 0.6, fC: -1, trace: true, shifts: false } }, rules: [6, 4, 7], src: 'Slide 4: 23 · Reader p 75',
        steps: [
          'Start with a free electron in the $n^+$ emitter. There are a lot of them.',
          'The EB step is low (forward bias), so it can get over: it is **injected** into the base.',
          'In the base it is a **minority carrier**. There is no field here, so it **diffuses**. The base is thin, so it gets across before it recombines.',
          'At the BC junction the bands fall steeply. Rule 4: electrons roll downhill, so the **field** sweeps it into the collector.',
          'It reaches the collector contact. That is the collector current $I_C$.'
        ],
        note: 'Injected by the forward junction. Collected by the reverse junction.' },

      { t: 'draw', prompt: 'Draw the band diagram of an $n^+pn$ transistor in **forward active** mode. Ground the base. Label every $E_F$ and the two shifts.',
        hint: 'Recipe: base $E_F$ first. Then Rule 5 on each junction. Which one is forward?',
        fig: { f: 's4a_band', o: { fE: 0.6, fC: -1 } },
        marks: ['Base $E_F$ drawn as the fixed reference', '$E_{FE}$ **above** it by $eV_{BE}$ (EB forward)', '$E_{FC}$ **below** it by $eV_{BC}$ (BC reverse)', 'Each region\'s bands at its usual distance from its own $E_F$', 'EB step smaller than at zero bias, BC step bigger', 'Electron arrows: emitter over the step, across the base, down into the collector'],
        trap: 'Moving the base. With the base grounded only the emitter and collector levels move.' },

      { t: 'see', title: 'Two junctions, two choices: four modes', fig: { f: 's4a_modes', o: { steps: true } }, src: 'Slides 4: 22 to 26 · Reader p 74',
        steps: [
          '**Forward active**: EB forward, BC reverse. The emitter injects, the collector collects. The transistor is **on** and amplifies.',
          '**Cut-off**: both junctions reverse. Both steps are high. Nothing is injected. The transistor is **off**.',
          '**Saturation**: both junctions forward. Both steps are low. Carriers flood the base from both sides. Fully on, like a closed switch.',
          '**Reverse active**: EB reverse, BC forward. Emitter and collector swap jobs. It works, but badly: the lightly doped collector is a poor injector.'
        ],
        note: 'Name the mode from the two junctions only. Forward or reverse, then look it up in this table.' },

      { t: 'play', title: 'Bias the two junctions', widget: 's4a_modes', rules: [5, 6],
        predict: { q: 'Start in forward active. You slide the emitter-base junction into **reverse**. What happens to the emitter electrons?',
          options: ['They still pour into the base', 'The EB step grows and blocks them: cut-off', 'They jump straight to the collector'], correct: 1,
          why: 'Reverse bias makes the EB step bigger (Rule 5). Almost no electron gets over it (Rule 6), so nothing reaches the collector.' },
        look: ['Forward junction: its step shrinks. Reverse junction: its step grows. Every time.', 'The base $E_F$ never moves. Only the outer two do.', 'Switch to pnp: the whole picture flips upside down, and holes take the place of electrons.'] },

      { t: 'check', q: 'npn transistor: $V_{BE} = +0.7\\ \\text{V}$ and $V_{BC} = +0.5\\ \\text{V}$. Which mode is it in?',
        options: ['Forward active', 'Saturation', 'Cut-off', 'Reverse active'], correct: 1,
        why: 'Positive $V_{BE}$: + on the p base, so EB is **forward**. Positive $V_{BC}$: + on the p base again, so BC is **forward** too. Both forward: saturation.' },

      { t: 'draw', prompt: 'Draw the band diagram of the same $n^+pn$ transistor in **cut-off**. Base grounded.',
        hint: 'Both junctions reverse. Rule 5 on each one.',
        fig: { f: 's4a_band', o: { fE: -0.6, fC: -1 } },
        marks: ['Base $E_F$ as the fixed reference', '$E_{FE}$ **below** it by $eV_{BE}$ (EB reverse)', '$E_{FC}$ **below** it by $eV_{BC}$ (BC reverse)', 'Both steps bigger than at zero bias', 'No carrier arrows: nothing is injected, only a tiny leakage'],
        trap: 'Moving the emitter up. Reverse bias on the EB junction puts + on the n emitter, so it moves **down**, just like the collector.' },

      { t: 'check', q: 'Now a **pnp** transistor in forward active mode, base grounded. Which way does the emitter $E_F$ move?',
        options: ['Up, by $eV_{EB}$', 'Down, by $eV_{EB}$', 'It stays where it is'], correct: 1,
        why: 'Swap every letter. The emitter is now $p^+$. Forward bias puts + on the p emitter, and Rule 5 says the + side moves **down**. The whole npn picture is flipped upside down.' },

      { t: 'draw', prompt: 'Swap every letter: draw a $p^+np$ transistor in **forward active** mode, base grounded. Show the main carriers.',
        hint: 'Holes now. Holes float up. Draw the npn picture upside down.',
        fig: { f: 's4a_band', o: { type: 'pnp', fE: 0.6, fC: -1 } },
        marks: ['$E_{FE}$ **below** the base $E_F$ by $eV_{EB}$', '$E_{FC}$ **above** the base $E_F$ by $eV_{BC}$', 'EB step for holes small, BC step for holes big', 'Hole arrows in the valence band: emitter into base, diffuse across, float up into the collector', 'A few electrons go back from base to emitter'],
        trap: 'Keeping the npn shape. Every letter swaps, so every shift and every arrow flips.' },

      { t: 'say', prompt: 'Using the band diagram, explain why a large collector current flows in an npn transistor in forward active mode.',
        fig: { f: 's4a_band', o: { fE: 0.6, fC: -1 } },
        chain: ['EB junction forward biased: its barrier is lowered.', 'So many electrons diffuse from the heavily doped emitter into the base.', 'In the base they are minority carriers and diffuse across it, with no field.', 'The base is thin, so almost none recombine on the way.', 'At the reverse biased BC junction the large field sweeps them down into the collector.', 'So nearly every injected electron becomes collector current.'],
        model: 'In forward active mode the emitter-base junction is forward biased, so the barrier is lowered and electrons are injected from the heavily doped emitter into the base. In the base they are minority carriers and diffuse across it. Because the base is thin, almost none recombine. At the reverse biased base-collector junction the large electric field sweeps them into the collector ("electrons roll down the hill"), giving a large collector current.',
        keywords: ['forward biased EB', 'barrier lowered', 'injected', 'minority carriers', 'diffuse', 'thin base', 'reverse biased BC', 'swept by the field'] },

      { t: 'say', prompt: 'Explain why a BJT is off in cut-off.',
        fig: { f: 's4a_band', o: { fE: -0.6, fC: -1 } },
        chain: ['Both junctions are reverse biased.', 'Rule 5: both barriers grow.', 'No majority carrier can diffuse over either barrier.', 'Only the few minority carriers near each junction drift across.', 'So only a tiny leakage current flows.'],
        model: 'In cut-off both junctions are reverse biased, so both potential barriers are increased. Majority carriers cannot diffuse across either junction, so nothing is injected into the base. Only the few minority carriers near the junctions are swept across, which is a very small leakage current. The transistor is off.',
        keywords: ['both reverse biased', 'barriers increased', 'no injection', 'minority carriers', 'leakage', 'off'] },

      { t: 'recap', points: [
        'No voltage: the junction recipe twice. $E_F$ flat, bands bend at both junctions.',
        'With voltage: **ground the base**, then Rule 5 moves the emitter and collector $E_F$.',
        'Forward junction: step shrinks, carriers injected. Reverse junction: step grows, carriers collected.',
        'Four modes: forward active (on), cut-off (off), saturation (both forward), reverse active (swapped, poor).',
        'pnp: swap every letter. The picture flips upside down and holes do the work.'
      ], fig: { f: 's4a_modes', o: {} },
        next: 'Lesson 4.4: the same four modes as minority carrier lines. Every current is a slope of one of those lines.' }
    ]
  });


  /* ======================= 4.4 Minority carrier profiles ======================= */
  SSD.lesson({
    id: '4.4', title: 'Minority carrier profiles', time: 40,
    src: 'Slides 4: 10, 11, 16 · Reader 5.2, figs 6 to 8', tut: 'Tutorial 4: Q5',
    goals: [
      'Put the equilibrium minority levels in the right order from the doping',
      'Find each junction edge value from its voltage',
      'Draw the minority carrier profile in all four modes',
      'Say which slope gives which current'
    ],
    need: 'Lesson 2.5 (minority carrier injection) · Lesson 4.3 (the four modes)', rules: [6, 7],
    cards: [
      { t: 'see', title: 'THE RECIPE: minority carriers in forward active', fig: { f: 's4a_minor', o: { fE: 0.6, fC: -1, steps: true } }, rules: [1, 6, 7], src: 'Slide 4: 10 · Reader fig 6 · Tutorial 4 Q5 answer',
        steps: [
          'Draw the three regions and two depletion regions. Dashed: the **equilibrium** minority levels. Heaviest doping gives the fewest minority carriers, so $p_{E0}$ (in the $n^+$ emitter) is **lowest**.',
          'EB forward. Rule 6: both edges of this junction jump **up** by $e^{eV_{BE}/kT}$. In the base: $n\'_B$. In the emitter: $p\'_E$.',
          'BC reverse: both edges of this junction drop to **almost zero**: $n\'\'_B \\approx 0$ and $p\'\'_C \\approx 0$.',
          'The two **contacts** hold the equilibrium values: $p_{E0}$ and $p_{C0}$.',
          'Rule 7: every region is short, so nothing recombines. Join the dots with **straight lines**.'
        ],
        note: 'One prime: forward bias, above equilibrium. Two primes: reverse bias, near zero. The same names as Stage 2.' },

      { t: 'check', q: 'An $n^+pn$ transistor: $N_{DE} = 10^{18}$, $N_{AB} = 10^{16}$, $N_{DC} = 10^{16}\\ \\text{cm}^{-3}$. Which equilibrium minority level is the **lowest**?',
        options: ['$p_{E0}$, holes in the emitter', '$n_{B0}$, electrons in the base', '$p_{C0}$, holes in the collector'], correct: 0,
        why: 'Minority = $n_i^2$ ÷ doping. The emitter has the most doping, so $p_{E0} = 210\\ \\text{cm}^{-3}$ is lowest. $n_{B0} = p_{C0} = 2.1\\times10^{4}\\ \\text{cm}^{-3}$.' },

      { t: 'eq', title: 'Edge value at each junction', given: true, rules: [6],
        tex: 'n\'_B = n_{B0}\\,\\exp\\!\\left(\\dfrac{eV_{BE}}{kT}\\right) \\qquad n\'\'_B = n_{B0}\\,\\exp\\!\\left(\\dfrac{-e|V_{BC}|}{kT}\\right) \\approx 0',
        terms: [["n'_B", 'electrons in the base at the EB edge (forward)'], ["n''_B", 'electrons in the base at the BC edge (reverse)'], ['n_{B0}', '$n_i^2/N_{AB}$, the base value with no voltage'], ['kT/e', '$0.026\\ \\text{V}$']],
        use: 'you mark the edge of a depletion region. It is the Stage 2 formula $c = c_0\\,e^{eV/kT}$, used once on each side of each junction.',
        note: 'Each junction only sets its **own two edges**. The EB voltage sets $p\'_E$ and $n\'_B$. The BC voltage sets $n\'\'_B$ and $p\'\'_C$.' },

      { t: 'check', q: '$N_{AB} = 10^{16}\\ \\text{cm}^{-3}$ and $V_{BE} = 0.6\\ \\text{V}$. What is $n\'_B$?',
        options: ['$2.1\\times10^{4}\\ \\text{cm}^{-3}$', '$2.2\\times10^{14}\\ \\text{cm}^{-3}$', '$10^{16}\\ \\text{cm}^{-3}$'], correct: 1,
        why: '$n_{B0} = (1.45\\times10^{10})^2/10^{16} = 2.1\\times10^{4}$. Then $e^{0.6/0.026} = 1.05\\times10^{10}$, so $n\'_B = 2.2\\times10^{14}\\ \\text{cm}^{-3}$. Still far below the doping: low injection.' },

      { t: 'see', title: 'Every current is a slope', fig: { f: 's4a_minor', o: { fE: 0.6, fC: -1, cur: true, steps: true } }, rules: [7], src: 'Slides 4: 11 to 13 · Reader figs 7, 8',
        steps: ['Regions and equilibrium levels.', 'EB edges up.', 'BC edges down.', 'Contacts at equilibrium.', 'Straight lines.',
          'Rule 7: minority carriers **diffuse**, so each current is $eD \\times$ slope. Base: **steep**, a big electron current that reaches the collector: $I_C$. Emitter: holes leaving the base: $I_B$. Collector: almost flat, a tiny leakage.'],
        note: 'This is why the base must be **thin**: a short base gives a steep slope and a big $I_C$.' },

      { t: 'say', prompt: 'Explain why the minority carrier concentration varies linearly in each layer of a short BJT.',
        chain: ['Each layer is shorter than the minority carrier diffusion length.', 'So almost no carriers recombine while crossing it.', 'With no recombination, the diffusion current is the same at every point.', 'A constant diffusion current needs a constant slope.', 'So the line from one edge to the other is straight.'],
        model: 'All layers are shorter than the diffusion length of the minority carriers, so recombination can be neglected. In steady state with no recombination $d^2\\delta n/dx^2 = 0$, so the minority carrier concentration varies linearly between the values fixed at each end: by the junction voltage at a depletion edge, and by the equilibrium value at an ohmic contact.',
        keywords: ['short', 'diffusion length', 'no recombination', 'linear', 'junction voltage', 'ohmic contact'] },

      { t: 'play', title: 'Move the two junction voltages', widget: 's4a_minor', rules: [6, 7],
        predict: { q: 'Forward active. You make $V_{BC}$ **more** negative, from −0.5 V to −1 V. What happens to the steep base line?',
          options: ['It gets steeper, so $I_C$ grows a lot', 'Hardly anything: $n\'\'_B$ is already almost zero', 'It flattens'], correct: 1,
          why: 'Any real reverse bias already pushes $n\'\'_B$ to about zero. More reverse bias cannot go below zero, so the slope and $I_C$ barely change.' },
        look: ['$V_{BE}$ moves the **left** pair of edges. $V_{BC}$ moves the **right** pair. Each junction owns its own edges.', 'Add 0.06 V to $V_{BE}$ and $n\'_B$ grows 10 times: exponential.', 'Push $V_{BC}$ forward: the base line flattens. That is saturation.'] },

      { t: 'see', title: 'The four modes as profiles', fig: 's4a_minorModes', src: 'Tutorial 4 Q5 answer · Reader p 80',
        steps: [
          '**Forward active**: left edges up, right edges at zero. Steep base line.',
          '**Cut-off**: every edge at zero. Only gentle slopes from the contacts: a tiny leakage.',
          '**Saturation**: both junctions forward, so all four edges are up. The base line is high and flatter.',
          '**Reverse active**: the mirror of forward active. The base line slopes the other way.'
        ],
        note: 'Forward junction: its edges go **up**. Reverse junction: its edges go to **zero**. Same rule in all four.' },

      { t: 'draw', ref: 'Tutorial 4 · Q5', prompt: 'Take an $n^+pn$ bipolar transistor in which the width of the emitter and collector is equal to the diffusion length and the width of the base is smaller than the diffusion lengths of the minority carriers. Draw the minority carrier distribution in the emitter, base and collector for active mode and cut-off. Note: make sure that the relative position of the excess carrier concentrations with respect to the equilibrium values, are correct.',
        hint: 'Doping order first: $N_{DE} > N_{DC} \\approx N_{AB}$. The official answer treats all layers as short, so draw straight lines.',
        fig: 's4a_q5',
        marks: ['Equilibrium levels in order: $p_{E0} < n_{B0} \\approx p_{C0}$', 'Active: $p\'_E$ and $n\'_B$ **above** equilibrium (EB forward)', 'Active: $n\'\'_B$ and $p\'\'_C$ near **zero** (BC reverse)', 'Contacts at the equilibrium values $p_{E0}$ and $p_{C0}$', 'Straight lines in every layer', 'Cut-off: every junction edge near zero; tiny gradient in the base, so a tiny leakage'],
        trap: 'Drawing the base line ending at $n_{B0}$ at the collector side. A reverse biased junction pulls its edge down to about **zero**, not to equilibrium.' },

      { t: 'say', prompt: 'Explain why the collector current in forward active mode depends on $V_{BE}$ but hardly on $V_{BC}$.',
        fig: { f: 's4a_minor', o: { fE: 0.6, fC: -1 } },
        chain: ['$I_C$ is the electron diffusion current across the base, set by the slope of the base line.', 'The left end $n\'_B = n_{B0}e^{eV_{BE}/kT}$ is set by $V_{BE}$.', 'The right end $n\'\'_B$ is about zero for any reverse $V_{BC}$.', 'So the slope is about $n\'_B/W_B$.', 'So $I_C$ grows exponentially with $V_{BE}$ and barely changes with $V_{BC}$.'],
        model: 'In forward active mode the collector current is the diffusion current of electrons across the base, given by the gradient of the minority carrier concentration there. At the emitter side it is $n\'_B = n_{B0}\\exp(eV_{BE}/kT)$, set by the forward EB voltage. At the collector side the reverse biased BC junction pulls it to about zero for any reverse voltage. So the gradient is about $n\'_B/W_B$ and the collector current is set by $V_{BE}$, not by $V_{BC}$.',
        keywords: ['diffusion', 'gradient in the base', "n'_B", 'exp(eV_BE/kT)', 'reverse biased BC', 'about zero', 'W_B'] },

      { t: 'check', q: 'A **pnp** transistor in forward active mode. Which minority carrier line runs across the base?',
        options: ['Electrons, $n_B$', 'Holes, $p_B$', 'Both, equally'], correct: 1,
        why: 'Swap every letter. The base is now n-type, so its minority carriers are **holes**. The reader draws exactly this: $p\'_n$ falling to $p\'\'_n$ across the base.' },

      { t: 'see', title: 'Where the modes sit on the output curves', fig: 's4a_curves', src: 'Slide 4: 16 · Reader fig 11',
        steps: [
          'Common emitter: $I_C$ against $V_{CE}$, one curve for each base current $I_B$.',
          'The long **flat** part is forward active. $I_C$ is set by $I_B$ and hardly by $V_{CE}$: the base line slope does not care about the BC voltage.',
          'Near $V_{CE} = 0$ the BC junction becomes forward biased: **saturation**. The base line flattens and $I_C$ falls.',
          '$I_B = 0$: **cut-off**. Only the leakage flows.'
        ],
        note: 'Careful: BJT "saturation" is the **steep** part near zero. In a MOSFET, saturation was the flat part.' },

      { t: 'recap', points: [
        'Equilibrium levels in doping order: heaviest doping, lowest minority level.',
        'Forward junction: its two edges go **up** by $e^{eV/kT}$. Reverse junction: its two edges go to **zero**.',
        'Contacts hold equilibrium. Short regions give **straight lines** (Rule 7).',
        'Forward active: steep base line from $n\'_B$ to about 0. Cut-off: everything near zero.',
        '**Every current is a slope of one of these lines**: base slope $= I_C$, emitter slope $= I_B$.'
      ], fig: { f: 's4a_minor', o: { fE: 0.6, fC: -1, cur: true } },
        next: 'Lesson 4.5 turns these slopes into the current equations and the gain $\\beta$.' }
    ]
  });


  /* ======================= 4.1 The BJT: what it is ======================= */
  SSD.lesson({
    id: '4.1', title: 'The BJT: what it is', time: 35,
    src: 'Slides 4: 1 to 3, 9, 27 · Reader 5, 5.1 (p 72 to 74)', tut: 'Tutorial 4: Q1',
    goals: [
      'Draw an npn as three layers with two junctions, and name E, B and C',
      'Say how each layer is doped, and why the base is thin',
      'Draw the npn and pnp symbols and the planar cross-section',
      'Say how a BJT differs from a MOSFET',
      'Draw the electron and hole currents in forward active mode'
    ],
    need: 'Stage 2 (the pn junction) · Lesson 3.1 (the MOSFET layers)', rules: [7],
    cards: [
      { t: 'see', title: 'Three words, three ideas', fig: 's4a_name', src: 'Slide 4: 1 · Reader p 80',
        steps: [
          '**Bipolar**: both carriers matter. Electrons and holes both carry part of the current.',
          '**Junction**: it is built from two pn junctions, the diode of Stage 2, twice.',
          '**Transistor**: three contacts. A current into one controls the current between the other two.',
          'The control contact is the middle one: the **base**.'
        ] },

      { t: 'see', title: 'Three layers, two junctions', fig: 's4a_layers', src: 'Slide 4: 2 · Reader p 72, 74',
        steps: [
          'An npn transistor: n, then p, then n. Three layers in a row.',
          'Where two layers touch there is a pn junction. So there are **two**: emitter-base (EB) and base-collector (BC).',
          '**E**mitter sends carriers out. **B**ase is the control. **C**ollector collects them.',
          'Emitter: **heavily** doped ($n^+$). Base: lightly doped and **thin**. Collector: lightly doped.'
        ],
        note: 'The base must be **thinner than the diffusion length** of its minority carriers. Then the carriers cross it before they recombine.' },

      { t: 'check', q: 'Which layer of an $n^+pn$ transistor has the **most** doping?',
        options: ['The emitter', 'The base', 'The collector'], correct: 0,
        why: 'The + in $n^+$ marks heavy doping. A heavily doped emitter injects many more electrons into the base than the base sends back. That gives the gain.' },

      { t: 'see', title: 'What it looks like on a chip', fig: 's4a_planar', src: 'Slide 4: 2 · Reader fig 1',
        steps: [
          'Start with n-type silicon: this becomes the **collector**.',
          'Dope a p-type well into the top: the **base**.',
          'Dope a heavily doped $n^+$ well inside the base: the **emitter**.',
          'Put a metal contact on each region. All three are on the **top**, so it is easy to wire into a circuit.',
          'Under the emitter, read straight down: $n^+$, p, n. That column is the transistor. The base there is thin: width $W$.'
        ] },

      { t: 'see', title: 'npn and pnp: swap every letter', fig: 's4a_types', src: 'Slide 4: 9 · Reader fig 4',
        steps: [
          'npn: collector n on top, base p, emitter $n^+$ at the bottom.',
          'Its symbol. The arrow is on the emitter and points **out**.',
          'pnp: swap every letter. Collector p, base n, emitter $p^+$.',
          'Its symbol: the emitter arrow points **in**.'
        ],
        note: 'The arrow points from p to n, the way conventional current flows. npn: "Not Pointing iN".' },

      { t: 'check', fig: 's4a_symQ', q: 'Which transistor is this?',
        options: ['npn', 'pnp', 'You cannot tell'], correct: 1,
        why: 'The emitter arrow points **in**, towards the base. That is pnp: current flows in at the p emitter.' },

      { t: 'see', title: 'Switched on: one forward, one reverse', fig: 's4a_on', src: 'Slide 4: 3 · Reader fig 4',
        steps: [
          'The npn, with a wire to each layer. The base is the common point: **common base**.',
          'The EB junction is **forward** biased: it injects carriers.',
          'The BC junction is **reverse** biased: it collects them.',
          'Three currents. Nothing is stored, so what goes in must come out: $I_E = I_C + I_B$.'
        ],
        note: 'EB forward and BC reverse is called **forward active mode**. It is the normal "on" mode.' },

      { t: 'eq', title: 'Nodal analysis at the base', given: false, tex: 'I_E = I_C + I_B',
        terms: [['I_E', 'emitter current'], ['I_C', 'collector current'], ['I_B', 'base current']],
        use: 'you know two of the three currents and need the third. True in every mode.',
        note: 'In forward active mode $I_B$ is small, so $I_C$ is almost all of $I_E$. **Learn it.**' },

      { t: 'see', title: 'BJT beside MOSFET', fig: 's4a_vsMos', src: 'Slide 4: 27 · Reader p 72, fig 1',
        steps: [
          'Both are n, p, n from left to right. Same three layers.',
          'MOSFET: the gate sits on an **insulator**. Its voltage acts through a field and inverts the surface. **Majority** carriers then **drift** from source to drain.',
          'BJT: the base contact is **ohmic**. A base current flows in. Electrons crossing the base are **minority** carriers, so they **diffuse**.'
        ],
        note: 'MOSFET: voltage controlled, majority carriers, drift. BJT: current controlled, minority carriers, diffusion.' },

      { t: 'say', src: 'Reader p 74 (exercise)', prompt: 'Find the two main differences between the layer structure from source to drain through channel of an nMOS (no bias applied) and an npn BJT.',
        fig: 's4a_layerCompare',
        chain: ['Both are an npn layer stack.', 'The BJT base is very thin, thinner than the minority carrier diffusion length.', 'The MOSFET channel region is long, and that does not matter because carriers drift there.', 'The nMOS source and drain are the same $n^+$ doping: it is symmetric.', 'The BJT emitter is $n^+$ but the collector is lightly doped: it is not symmetric.'],
        model: 'Both devices have an npn layer structure. First, the base of the BJT is very thin, shorter than the diffusion length of the minority carriers, while the p region under the gate of the nMOS is much longer. Second, the nMOS is symmetric, with the same heavy $n^+$ doping for source and drain, while the BJT emitter is heavily doped ($n^+$) and the collector is lightly doped.',
        keywords: ['thin base', 'diffusion length', 'symmetric', 'emitter heavily doped', 'collector lightly doped'] },

      { t: 'play', title: 'Carrier flow or current?', widget: 's4a_flow',
        predict: { q: 'In a switched-on npn, electrons move from emitter to collector. Which way does the **electron current** arrow point?',
          options: ['Emitter to collector, with the electrons', 'Collector to emitter, against the electrons', 'There is no electron current'], correct: 1,
          why: 'Electrons are negative. Current is the flow of + charge, so the electron current points **against** the electron motion.' },
        look: ['Flip between "move" and "currents". Every electron arrow turns round. Hole arrows do not.', 'Holes are positive: hole flow and hole current point the same way.', 'Switch to pnp. Holes do the main job, so the big arrow does not turn round. This is why the reader uses pnp.'] },

      { t: 'see', title: 'RECIPE: currents in an npn (Tutorial 4 Q1)', fig: 's4a_q1', src: 'Tutorial 4 Q1 answer · Slide 4: 9',
        steps: [
          'Draw the bar: $n^+$, p, n. Label E, B and C. EB forward, BC reverse.',
          'Electrons **move** from emitter to collector: injected into the base, then collected.',
          'Turn that round: the **electron current** points from collector to emitter.',
          'A few holes leave the base into the emitter. Holes are positive, so the **hole current** points the same way: base to emitter. It is small.',
          'Terminal currents: $I_E$ out of the emitter, $I_C$ into the collector, $I_B$ into the base. $I_E = I_C + I_B$.'
        ],
        note: 'The official answer warns: **draw the currents, not the carrier fluxes**.' },

      { t: 'draw', ref: 'Tutorial 4 · Q1', prompt: 'Draw a cross section of an npn bipolar transistor in forward active mode and indicate the principal electron and hole currents flowing through the device.',
        hint: 'Currents, not carrier flows. Electrons move one way, the electron current points the other way.',
        fig: 's4a_q1',
        marks: ['Three layers $n^+$, p, n with E, B, C labelled', 'Electron current drawn from **collector to emitter** (electrons move emitter to collector)', 'Hole current from **base into emitter**: holes escaping out of the base', 'Hole current drawn smaller than the electron current', 'Terminal currents $I_E$, $I_B$, $I_C$ in the right directions, with $I_E = I_C + I_B$'],
        trap: 'Drawing the electron current from emitter to collector. That is the way electrons **move**. The current is the opposite way.' },

      { t: 'say', prompt: 'Explain how the base controls a BJT, and how this differs from the gate of a MOSFET.',
        chain: ['The base has an ohmic contact, so a current can flow into it.', 'The base current resupplies the carriers the base loses, so the base stays neutral and keeps its type.', 'The forward EB junction injects carriers into the thin base. The reverse BC junction collects them.', 'So a small base current controls a large collector current.', 'A MOSFET gate is insulated. Its voltage creates a field that inverts the surface, and no gate current flows.'],
        model: 'The base of a BJT has an ohmic contact that injects carriers, so the control is a current. The base current keeps the base charge neutral and keeps its majority carrier type, while the forward biased emitter-base junction injects minority carriers that diffuse across the thin base to the reverse biased collector. In a MOSFET the gate is insulated by the oxide: its voltage causes a field effect that inverts the region under the gate, changing the majority carrier type, and no DC gate current flows.',
        keywords: ['ohmic contact', 'base current', 'charge neutral', 'injects', 'minority carriers', 'insulated gate', 'field effect', 'inversion'] },

      { t: 'recap', points: [
        'BJT: three layers ($n^+$, p, n), two pn junctions, three contacts: E, B, C.',
        'Emitter heavily doped. Base lightly doped and **thin**. Collector lightly doped.',
        'Symbol: the arrow is on the emitter. npn points out, pnp points in. **pnp: swap every letter and arrow.**',
        'On (forward active): EB forward, BC reverse. $I_E = I_C + I_B$.',
        'BJT: current control, minority carriers, **diffusion**. MOSFET: voltage control, majority carriers, drift.'
      ], fig: 's4a_types',
        next: 'Lesson 4.2: why two junctions back to back make a transistor at all.' }
    ]
  });


  /* ======================= 4.2 Why two junctions make a transistor ======================= */
  SSD.lesson({
    id: '4.2', title: 'Why two junctions make a transistor', time: 35,
    src: 'Slides 4: 4 to 8 · Reader 5.1 (p 72 to 74)',
    goals: [
      'Explain why a reverse biased junction passes only a tiny current that does not grow with voltage',
      'Explain how extra minority carriers raise that current',
      'Show that a forward biased $p^+n$ junction injects mostly holes',
      'Explain why a forward junction next to a reverse junction gives transistor action, and why the base must be thin'
    ],
    need: 'Lesson 2.4 (reverse bias) · Lesson 2.6 (the diode current) · Lesson 4.1', rules: [4, 6, 7],
    cards: [
      { t: 'see', title: 'A reverse biased junction leaks a tiny current', fig: { f: 's4a_rev', o: { steps: true } }, rules: [4, 7], src: 'Slides 4: 4, 5 · Reader 5.1.1, fig 2',
        steps: [
          'Take the base-collector diode on its own: n then p, **reverse** biased (+ on n).',
          'The barrier is high, so no majority carrier crosses. Only the **minority** carriers near the edges are swept across by the field: holes from n, electrons from p.',
          'There are very few of them, so the current $I_0$ is **small**. More voltage does not make more minority carriers, so $I_0$ is **flat**.'
        ],
        note: 'From Lesson 2.6:\n\n$$I_0 = eA\\left(\\dfrac{D_p\\,p_{n0}}{L_p} + \\dfrac{D_n\\,n_{p0}}{L_n}\\right)$$\n\nIt is set by the **supply** of minority carriers, not by the voltage.' },

      { t: 'check', q: 'You double the reverse voltage across a pn junction. What happens to the reverse current?',
        options: ['It doubles', 'It stays about the same', 'It drops to zero'], correct: 1,
        why: 'The field already sweeps across every minority carrier that reaches the edge. The limit is how many there are, and the voltage does not change that.' },

      { t: 'see', title: 'Supply more minority carriers and the current grows', fig: { f: 's4a_rev', o: { light: true, steps: true } }, src: 'Slide 4: 6 · Reader 5.1.2, fig 3',
        steps: [
          'The same reverse biased diode.',
          'Its reverse current $I_0$ is tiny and flat.',
          'Shine light with photon energy above $E_G$. It breaks bonds and makes electron-hole pairs. Near the edges the **minority** carriers go up a lot, and the field sweeps them across. $|I_0|$ grows with the light.'
        ],
        note: 'The majority carriers hardly change: a few more on top of $10^{16}$. The minority carriers start from about $10^{4}$, so the same extra makes a **huge** difference.' },

      { t: 'say', prompt: 'Why does shining light on a reverse biased pn junction increase the reverse current?',
        fig: { f: 's4a_rev', o: { light: true } },
        chain: ['The reverse current comes from minority carriers swept across the junction.', 'It is small because there are only a few minority carriers.', 'Light with $h\\nu > E_G$ creates electron-hole pairs.', 'This raises the minority carrier concentration near the depletion edges a lot.', 'More minority carriers are swept across, so $|I_0|$ increases.'],
        model: 'The reverse current of a pn junction is due to minority carriers that are swept across the junction by the field. It is small and independent of voltage because only a few minority carriers are available. Light with energy larger than the bandgap generates electron-hole pairs, which substantially increases the minority carrier concentration near the depletion region edge, so more carriers are collected and the reverse current increases.',
        keywords: ['minority carriers', 'swept across', 'limited supply', 'hν > E_G', 'electron-hole pairs', 'reverse current increases'] },

      { t: 'see', title: 'A forward biased $p^+n$ junction is a hole injector', fig: { f: 's4a_injector', o: { steps: true } }, rules: [6], src: 'Slide 4: 7 · Reader 5.1.3, eq 2',
        steps: [
          'Now a forward biased diode: heavily doped $p^+$ on the left, lightly doped n on the right.',
          'Rule 6: the barrier is lower, so the many holes of the $p^+$ side pour into the n side.',
          'The n side has far fewer electrons to send back, so only a few go the other way.',
          'So almost all of the diode current is holes. It is a **hole injector**: a carrier source we control with a voltage.'
        ] },

      { t: 'eq', title: 'Why the heavy side wins', given: false, rules: [6],
        tex: '\\dfrac{I_p}{I_n} \\approx \\dfrac{p\'_n}{n\'_p} = \\dfrac{p_{n0}\\,e^{eV/kT}}{n_{p0}\\,e^{eV/kT}} = \\dfrac{n_i^2/N_D}{n_i^2/N_A} = \\dfrac{N_A}{N_D}',
        terms: [["p'_n", 'holes injected into the n side'], ["n'_p", 'electrons injected into the p side'], ['N_A', 'doping of the $p^+$ side (big)'], ['N_D', 'doping of the n side (small)']],
        use: 'you compare the two injected currents. Assumes the same $D/L$ on both sides.',
        note: 'Both edges get the **same** factor $e^{eV/kT}$. So the ratio only depends on the doping. $N_A \\gg N_D$ gives $I_p \\gg I_n$.' },

      { t: 'check', q: 'A $p^+n$ diode: $N_A = 10^{18}$ and $N_D = 10^{16}\\ \\text{cm}^{-3}$, same $D/L$ on both sides. Under forward bias, about how many times bigger is the hole current than the electron current?',
        options: ['About the same', '100 times', '10 000 times'], correct: 1,
        why: '$I_p/I_n = N_A/N_D = 10^{18}/10^{16} = 100$. Out of every 101 carriers crossing, 100 are holes.' },

      { t: 'see', title: 'Put the injector next to the collector', fig: { f: 's4a_combine', o: { steps: true } }, rules: [6, 4, 7], src: 'Slide 4: 8 · Reader fig 4',
        steps: [
          'Start with the reverse biased np diode on the right (base n, collector p). The $p^+$ layer on the left is not connected yet. The meter shows $I_C$: only the tiny leakage $I_0$.',
          'Forward bias the $p^+n$ junction on the left. It injects holes into the n layer. There they are **minority carriers**, exactly like the light made.',
          'The holes diffuse across the thin n layer and reach the reverse biased junction. Its field sweeps them into the p side. **$I_C$ jumps**: almost every injected hole is collected, so $I_C \\approx I_E$.',
          'This only works if the middle layer is **thinner than the diffusion length**: $W < L_p$. A few electrons leave the base into the emitter; the base current $I_B$ resupplies them.'
        ],
        note: 'Names: the injector is the **emitter**, the middle layer is the **base**, the collecting layer is the **collector**. This is a pnp BJT in **forward active mode**.' },

      { t: 'play', title: 'Inject, then make the base thick', widget: 's4a_inject', rules: [7],
        predict: { q: 'Holes are injected into the base. You make the base **3 times thicker** than the hole diffusion length. What happens to $I_C$?',
          options: ['It stays the same: every hole still arrives', 'It falls: most holes recombine in the base', 'It rises: a bigger base holds more holes'], correct: 1,
          why: 'On the way across a long base the holes meet electrons and recombine. Only the few that survive reach the collector.' },
        look: ['$V_{EB}$ up by 0.06 V: $I_E$ and $I_C$ grow about 10 times.', 'Thin base ($W \\ll L_p$): about 100% of the holes arrive.', 'Thick base: the holes are lost. That is just two diodes back to back, not a transistor.'] },

      { t: 'draw', prompt: 'Draw a $p^+np$ structure in forward active mode with its two batteries. Show where holes are injected, how they cross the base, and where they are collected. Label E, B and C.',
        hint: 'Which junction is the injector? Which one is the collector? Which way do the batteries point?',
        fig: 's4a_combine',
        marks: ['Three layers $p^+$, n, p with E, B, C', 'EB battery forward (+ on the $p^+$ emitter)', 'BC battery reverse (− on the p collector)', 'Holes injected E → B, crossing the base, collected in C', 'Base marked thin: $W < L_p$', 'A small electron flow from base into emitter (the base current)'],
        trap: 'Drawing a thick base. If $W$ is longer than the diffusion length the holes recombine before they reach the collector.' },

      { t: 'say', prompt: 'Explain why the base of a BJT must be thin.',
        chain: ['The emitter injects minority carriers into the base.', 'They cross the base by diffusion.', 'On the way they can recombine with base majority carriers.', 'If the base is shorter than the diffusion length, almost none recombine.', 'So almost all of them reach the collector junction and are collected.', 'A long base loses them, and there is no transistor action.'],
        model: 'The minority carriers injected into the base by the emitter must diffuse across it to the reverse biased collector junction. If the base is short compared with the diffusion length, almost none recombine on the way, so nearly all of them are collected. If the base is long, the injected excess carriers recombine whilst diffusing to the collector and are lost, so the device behaves like two separate diodes with no gain.',
        keywords: ['injected', 'minority carriers', 'diffuse', 'diffusion length', 'recombine', 'collected'] },

      { t: 'say', prompt: 'Explain why two pn junctions, one forward and one reverse biased, can act as a transistor.',
        fig: 's4a_combine',
        chain: ['A reverse biased junction passes a tiny current limited by the supply of minority carriers.', 'If more minority carriers reach its edge, its current goes up.', 'A forward biased $p^+n$ junction injects many holes into the n region.', 'In the n region they are minority carriers.', 'With a thin n region they reach the reverse biased junction and are collected.', 'So the forward junction controls the current through the reverse junction.'],
        model: 'A reverse biased pn junction passes only a small current, set by the few minority carriers available, not by the voltage. A forward biased $p^+n$ junction injects many holes into the n region, where they are minority carriers. If the n region is thinner than the diffusion length, these holes diffuse to the reverse biased junction and are swept across, so the collector current rises to nearly the injected current. The forward junction (emitter) therefore controls the current through the reverse junction (collector).',
        keywords: ['reverse biased', 'minority carrier supply', 'forward biased', 'hole injector', 'thin base', 'collected', 'control'] },

      { t: 'check', q: 'Swap every letter: in an $n^+pn$ transistor, what does the forward biased emitter-base junction inject into the base?',
        options: ['Holes', 'Electrons', 'Both, equally'], correct: 1,
        why: 'An $n^+p$ junction is an **electron injector**: the heavy n side wins. In the p base the electrons are the minority carriers that diffuse to the collector.' },

      { t: 'recap', points: [
        'Reverse junction: tiny $I_0$, flat, limited by the **supply** of minority carriers.',
        'More minority carriers at its edge (light, or injection) means more reverse current.',
        'Forward $p^+n$ junction: a **hole injector**. $I_p/I_n \\approx N_A/N_D$.',
        'Injector + thin base + collector = transistor. The emitter controls $I_C$.',
        'The base must be **thinner than the diffusion length**, or the carriers recombine.'
      ], fig: 's4a_combine',
        next: 'Lesson 4.3 draws this as a band diagram, and names the four modes.' }
    ]
  });

})();
