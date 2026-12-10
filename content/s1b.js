/* Stage 1, second half: lessons 1.6 to 1.10. The energy band diagram. */
(function () {

  SSD.lesson({
    id: '1.6', title: 'Energy bands: what the diagram is', time: 30,
    src: 'Slides 1: 123 to 150 · Reader 2.6, 2.7', tut: 'No tutorial questions (slide questions only)',
    goals: [
      'Say why LEDs of different colours need different band gaps',
      'Draw the simplified band diagram: $E_C$, $E_V$, $E_G$ and both axes',
      'Show where free electrons and holes sit, at 0 K and at 300 K',
      'Draw pure, n-type and p-type silicon as band pictures',
      'Tell a metal, a semiconductor and an insulator apart from their bands'
    ],
    need: 'Lesson 1.1 (bonds, electrons and holes) and 1.2 (doping)', rules: [4],
    cards: [
      { t: 'see', title: 'Why is one LED red and another blue?', fig: 's1b_led', src: 'Slides 1: 124 to 126',
        steps: [
          'Each LED is made of a different semiconductor. Each has its own **band gap** $E_G$.',
          'An electron drops down across the gap. It loses energy $E_G$. That energy leaves as **one photon** of light.',
          'Bigger gap, bigger photon energy, shorter wavelength. So red light comes from a small gap, blue from a big gap.'
        ],
        note: 'Different colour = different wavelength = **different energy**. To explain it we need the energy of electrons and holes.' },

      { t: 'eq', title: 'Photon energy and wavelength', given: false, tex: 'E = \\dfrac{h\\,c}{\\lambda}',
        terms: [['E', 'photon energy in J (divide by $1.6\\times10^{-19}$ to get eV)'], ['h', 'Planck constant, $6.63\\times10^{-34}\\ \\text{Js}$ (given)'], ['c', 'speed of light, $3\\times10^{8}\\ \\text{m/s}$'], ['\\lambda', 'wavelength in m']],
        use: 'you need the band gap from the colour of the light, or the colour from the band gap.',
        note: 'Long wavelength means **low** energy.\n\nSilicon: $E_G = 1.12\\ \\text{eV}$ gives $\\lambda \\approx 1110\\ \\text{nm}$. That is infrared, which you cannot see.' },

      { t: 'check', src: 'Slide 1: 125', q: 'A GaAs LED gives infrared light at $\\lambda = 850\\ \\text{nm}$. What is the photon energy?',
        options: ['About 0.68 eV', 'About 1.46 eV', 'About 2.9 eV'], correct: 1,
        why: '$E = \\dfrac{6.63\\times10^{-34}\\times3\\times10^{8}}{850\\times10^{-9}} = 2.34\\times10^{-19}\\ \\text{J}$. Divide by $1.6\\times10^{-19}$: **1.46 eV**. So the GaAs band gap is about 1.4 eV.' },

      { t: 'see', title: 'Sharp levels spread into bands', fig: 's1b_levels', src: 'Slides 1: 127 to 136 · Reader 2.6.1',
        steps: [
          'One atom: its electrons sit on **sharp energy levels**. Each level holds 2 electrons (Pauli).',
          'Two atoms close together: every level **splits in two**, one a bit higher, one a bit lower.',
          'About $10^{22}$ atoms in each cm³: the levels crowd together into **bands**. Each level in a band is called a **state**.',
          'Between the bands is a range with **no states**: the band gap. The outer (valence) electrons fill the **valence band**. The band above it is the **conduction band**.'
        ],
        note: 'Quantum mechanics, in one line: an electron is also a wave. At some wavelengths it reflects off the rows of atoms and forms a standing wave. Those energies are not allowed, and that makes the gap.' },

      { t: 'see', title: 'Recipe: the simplified band diagram', fig: 's1b_bandBasic', src: 'Slides 1: 137 · Reader 2.7',
        steps: [
          'Draw the axes. **Up = electron energy.** Across = distance $x$ through the crystal.',
          'Draw a flat line for $E_C$: the **bottom edge** of the conduction band.',
          'Draw a flat line below it for $E_V$: the **top edge** of the valence band.',
          'Mark the gap with a size arrow: $E_G = E_C - E_V = 1.12\\ \\text{eV}$ for silicon. No electron can have an energy in here.'
        ],
        note: 'We only draw the two edges, because free electrons stay near $E_C$ and free holes stay near $E_V$.' },

      { t: 'see', title: 'Up is good for electrons, down is good for holes', fig: 's1b_axis', rules: [4], src: 'Slides 1: 150 · Reader 2.7',
        steps: [
          'Electron energy goes **up**. An electron with extra (kinetic) energy sits higher above $E_C$. Collisions with atoms take that energy away, so electrons **sink back** to $E_C$, like balls.',
          'Hole energy goes **down**. A hole with extra energy sits deeper below $E_V$. So holes **float up** to $E_V$, like bubbles.'
        ],
        note: 'Rule 4 starts here: electrons roll down, holes float up.' },

      { t: 'check', src: 'Slide 1: 150', fig: 's1b_q150', q: 'The black arrow beside the valence band points down. Does it show the direction of **increasing hole energy**?',
        options: ['Yes. Hole energy increases downwards.', 'No. All energy increases upwards.', 'No. Holes have no energy.'], correct: 0,
        why: 'The axis is **electron** energy. A hole is a missing electron, so for a hole the scale runs the other way. A hole deeper in the valence band has **more** energy.' },

      { t: 'see', title: 'A broken bond is a jump across the gap', fig: { f: 's1b_bondBand', o: { steps: true } }, src: 'Slides 1: 138, 142 · Reader 2.8',
        steps: [
          'At 0 K every bond is whole. Band picture: the **valence band is full**, the conduction band is empty.',
          'Heat (or light with photon energy above $E_G$) breaks a bond. In the band picture an electron **jumps up across the gap**. It needs at least $E_G$.',
          'Same event, two pictures. The **free electron** is in the conduction band. The **hole** it left is in the valence band.'
        ],
        note: 'One jump always makes **one electron and one hole**. In pure silicon $n = p = n_i$.' },

      { t: 'play', title: 'Heat the crystal, watch both pictures', widget: 's1b_heatBands',
        predict: { q: 'You heat pure silicon from 0 K. In the band picture, where do the new holes appear?',
          options: ['In the conduction band, next to the electrons', 'In the valence band, near $E_V$', 'Inside the gap'], correct: 1,
          why: 'The electron left the valence band. The empty place it left there is the **hole**, at the top of the valence band.' },
        look: ['Each broken bond adds one electron at $E_C$ **and** one hole at $E_V$.', 'Nothing is ever drawn inside the gap.'] },

      { t: 'draw', prompt: 'Draw the band diagram of pure silicon at 0 K and at 300 K. Label both axes, $E_C$, $E_V$ and $E_G$.',
        hint: 'Use the recipe: axes, $E_C$, $E_V$, gap arrow. Then add the carriers.',
        fig: 's1b_pure0_300',
        marks: ['Vertical axis is **electron energy**, horizontal axis is distance $x$', '$E_C$ above $E_V$, both flat, gap marked $E_G$', '0 K: valence band full, conduction band empty, **no carriers**', '300 K: a few electrons just above $E_C$', '300 K: the **same number** of holes just below $E_V$'],
        trap: 'Drawing electrons at 300 K but no holes. Every jump leaves a hole behind.' },

      { t: 'see', title: 'Pure, n-type and p-type as band pictures', fig: 's1b_three', src: 'Slides 1: 139, 140',
        steps: [
          '**Pure** Si: a few electrons at $E_C$ and the same number of holes at $E_V$.',
          '**n-type** Si: the donors give many extra electrons. They sit at $E_C$. Holes are still there, but only a few (minority carriers).',
          '**p-type** Si: the acceptors give many extra holes at $E_V$. Only a few electrons at $E_C$.'
        ],
        note: 'The bands look the same. Only the **number of carriers** changes. Next lesson, one line ($E_F$) will show this.' },

      { t: 'check', src: 'Slides 1: 147, 148', fig: 's1b_nLat', q: 'n-type silicon at 300 K. Where are its **free electrons** and its **free holes** on the band diagram?',
        options: ['Electrons at A, holes at C', 'Electrons at B, holes at B', 'Electrons at C, holes at A'], correct: 0,
        why: 'Free electrons are in the **conduction band** (A), just above $E_C$. Free holes are in the **valence band** (C), just below $E_V$. In n-type there are many electrons and few holes, but they are in the same places.' },

      { t: 'check', src: 'Slide 1: 149', fig: 's1b_gapQ', q: 'Someone draws an electron and a hole inside the band gap. Is this allowed?',
        options: ['Yes, if the temperature is high', 'No. The gap has no energy levels, so no electron or hole can sit there', 'Yes, holes only'], correct: 1,
        why: 'The gap is the **forbidden** energy range. There are no states in it, so no carrier can have that energy.' },

      { t: 'see', title: 'Metal, semiconductor, insulator', fig: 's1b_msi', src: 'Slides 1: 143 to 145 · Reader 2.6.2',
        steps: [
          '**Metal**: the top band is only part full (or two bands overlap). There are empty states right next to the full ones, so electrons move easily.',
          '**Insulator**: the valence band is full and the gap is **very large**. Heat cannot lift electrons across. No carriers.',
          '**Semiconductor**: the same picture, but the gap is **small** (about 1 eV). At room temperature heat lifts a few electrons across, so there are some free electrons and holes.'
        ] },

      { t: 'draw', prompt: 'Draw the band pictures of a metal, a semiconductor and an insulator side by side. Label each.',
        fig: 's1b_msi',
        marks: ['Metal: one band **part full**, no gap to cross', 'Semiconductor: full valence band, empty conduction band, **small** $E_G$', 'Semiconductor: a few electrons at $E_C$ and holes at $E_V$', 'Insulator: same shape but a **much larger** $E_G$, no carriers'],
        trap: 'Drawing a gap for the metal. A metal has no gap between its full and empty states.' },

      { t: 'say', prompt: 'Explain, using the energy band diagram, why pure silicon cannot conduct at 0 K but can at 300 K.',
        fig: 's1b_pure0_300',
        chain: ['At 0 K the valence band is completely full and the conduction band is empty.', 'A full band has no empty states, so its electrons cannot gain energy from a field.', 'At 300 K heat lifts some electrons across the gap $E_G$.', 'Now there are free electrons in the conduction band and holes in the valence band.', 'Both can move, so a current can flow.'],
        model: 'At 0 K the valence band is completely filled and the conduction band is empty, so there are no free carriers and no current can flow. At 300 K thermal energy excites some electrons across the band gap into the conduction band. Each one leaves a hole in the valence band. These free electrons and holes can move, so the silicon conducts.',
        keywords: ['valence band full', 'conduction band empty', 'band gap', 'thermal energy', 'excited', 'free electrons and holes'] },

      { t: 'say', prompt: 'Explain the difference between a metal, a semiconductor and an insulator using energy bands.',
        fig: 's1b_msi',
        chain: ['To conduct, electrons need empty states close in energy.', 'Metal: the band is part full, so empty states are right there.', 'Insulator: a full band and a very large gap, so no electron gets across.', 'Semiconductor: a small gap of about 1 eV.', 'So at room temperature a few electrons cross, giving some free electrons and holes.'],
        model: 'In a metal the highest band is only partly filled (or bands overlap), so electrons can always move into empty states and the metal conducts. In an insulator the valence band is full, the conduction band is empty and the band gap is very large, so no carriers are created. A semiconductor has the same band structure but a small band gap (about 1 eV), so at room temperature some electrons are thermally excited into the conduction band, leaving holes in the valence band.',
        keywords: ['partly filled band', 'band gap', 'very large gap', 'small gap about 1 eV', 'thermally excited', 'conduction band', 'valence band'] },

      { t: 'recap', points: [
        'Atomic levels crowd into **bands**. Between them is the **gap** $E_G$: no states, no carriers.',
        'Draw two flat lines: $E_C$ (bottom of the conduction band) and $E_V$ (top of the valence band). Up = electron energy.',
        'Free electrons sit just above $E_C$. Holes sit just below $E_V$. Hole energy increases **downwards**.',
        'Breaking a bond = an electron jumping across $E_G$. It leaves a hole. Photon energy $E = hc/\\lambda$ equals $E_G$ for an LED.',
        'n-type: many electrons at $E_C$. p-type: many holes at $E_V$. Metal: no gap. Insulator: huge gap.'
      ], fig: 's1b_bandBasic',
      next: 'The bands look the same for n and p. Next lesson adds one line that shows the doping: the **Fermi level** $E_F$ (Rule 1).' }
    ]
  });

  SSD.lesson({
    id: '1.7', title: 'The Fermi level and how many carriers', time: 40,
    src: 'Slides 1: 151 to 168 · Reader 2.8', tut: 'Tutorial 1: Q10 to Q15',
    goals: [
      'Say what the density of states and the Fermi function each tell you',
      'Define the Fermi level: the energy where the chance of an electron is 1/2',
      'Use $n = N_C e^{-(E_C-E_F)/kT}$ and $p = N_V e^{-(E_F-E_V)/kT}$',
      'Place $E_F$ and $E_i$ on the band diagram of intrinsic, n-type and p-type Si (Rule 1)'
    ],
    need: 'Lesson 1.6 (the band diagram)', rules: [1],
    cards: [
      { t: 'see', title: 'How many places are there? Density of states', fig: 's1b_dos', src: 'Slides 1: 151 to 154 · Reader 2.8',
        steps: [
          'Each band is a stack of **states** (allowed levels). Each state can hold 2 electrons.',
          'The **density of states** $g(E)$ counts states per cm³ per eV. In the conduction band it grows as you go **up** from $E_C$.',
          'In the valence band it grows as you go **down** from $E_V$.',
          'In the gap $g(E) = 0$. **No states, so no carriers.**'
        ],
        note: '$g(E)$ says where carriers **could** be. It does not say which states are full. That is the next card.' },

      { t: 'see', title: 'Which places are full? The Fermi function', fig: 's1b_fermiT', src: 'Slides 1: 155 to 159 · Reader 2.8',
        steps: [
          'At 0 K it is a **step**. Every state below $E_F$ is full ($f = 1$). Every state above is empty ($f = 0$).',
          'At 300 K the step is a little rounded. A few electrons sit just above $E_F$, and a few states just below are empty.',
          'Hotter, the step smears out more.',
          'Every curve passes through **1/2** at $E_F$. That is the definition of the **Fermi level**.'
        ] },

      { t: 'eq', title: 'The Fermi-Dirac function', given: true, tex: 'f(E) = \\dfrac{1}{1+\\exp\\!\\left(\\dfrac{E-E_F}{kT}\\right)}',
        terms: [['f(E)', 'chance that a state at energy $E$ holds an electron (0 to 1)'], ['E_F', 'the Fermi level: where $f = 1/2$'], ['kT', '0.026 eV at 300 K. $k = 8.62\\times10^{-5}\\ \\text{eV/K}$']],
        use: 'a question asks for the chance that a state is full or empty at some energy and temperature.',
        note: 'Chance the state is **empty** (a hole) $= 1 - f(E)$.\n\nAt $E = E_F$: $\\exp(0) = 1$, so $f = 1/(1+1) = 1/2$.' },

      { t: 'play', title: 'Move $E_F$, change the temperature', widget: 's1b_fermi',
        intro: 'One energy axis, four graphs: the band diagram, the places $g(E)$, the chance $f(E)$, and the carriers $g(E)\\times f(E)$.',
        predict: { q: 'You slide $E_F$ up towards $E_C$. What happens to the electrons and holes?',
          options: ['More electrons, fewer holes', 'More of both', 'Nothing: only temperature matters'], correct: 0,
          why: 'Raising $E_F$ makes $f$ bigger at $E_C$ (more electrons) and $1 - f$ smaller at $E_V$ (fewer holes).' },
        look: ['$f(E)$ always crosses 1/2 exactly on the dashed $E_F$ line.', 'At 0 K there are no carriers at all, wherever $E_F$ is.', 'Carriers only sit **just above** $E_C$ and **just below** $E_V$: that is why we draw only the band edges.'] },

      { t: 'check', ref: 'Tutorial 1 · Q11', fig: 's1b_q11', q: 'Give the probability of finding an electron at $E = E_F$ in the three situations (a), (b) and (c).',
        options: ['(a) 1/2, (b) about 1, (c) about 0', '1/2 in all three', '(a) 1/2, (b) about 0, (c) about 1'], correct: 1,
        why: '**1/2 in all three.** This is the definition of the Fermi level. Doping does not change that. It moves $E_F$: n-type pushes it up so that it can show more electrons in the conduction band.' },

      { t: 'tut', ref: 'Tutorial 1 · Q10', q: 'Assume the Fermi level for a particular material is 6.25 eV and that the electrons follow the Fermi-Dirac distribution function. Calculate the temperature at which there is a 1% probability that a state 0.3 eV below the Fermi level will not contain an electron. $k = 1.38\\times10^{-23}\\ \\text{J/K}$ or $8.617\\times10^{-5}\\ \\text{eV/K}$.',
        steps: [
          { h: 'Write the chance of an empty state', b: '"Will not contain an electron" means empty: $1 - f(E)$. The state is at $E = 6.25 - 0.3 = 5.95\\ \\text{eV}$.$$1 - f(E) = 1 - \\dfrac{1}{1+\\exp\\!\\left(\\dfrac{5.95-6.25}{kT}\\right)} = 0.01$$' },
          { h: 'Solve for the exponential', b: '$$\\dfrac{1}{1+e^{x}} = 0.99 \\quad\\Rightarrow\\quad e^{x} = \\dfrac{1}{0.99} - 1 = 0.0101$$\n\n$$x = \\ln(0.0101) = -4.595$$' },
          { h: 'Find $kT$', b: '$$\\dfrac{-0.3\\ \\text{eV}}{kT} = -4.595 \\quad\\Rightarrow\\quad kT = 0.0653\\ \\text{eV}$$' },
          { h: 'Find $T$', b: '$$T = \\dfrac{0.0653\\times1.6\\times10^{-19}}{1.38\\times10^{-23}} = 756\\ \\text{K}$$Using $k$ in eV/K gives 758 K. The small difference is rounding.' }
        ],
        ans: '$T \\approx 756\\ \\text{K}$ (about 483 °C). The Fermi function is very sensitive to temperature.' },

      { t: 'see', title: 'The gap to the band edge sets the number', fig: 's1b_dist', src: 'Slides 1: 162 to 165 · Reader 2.8',
        steps: [
          'Electrons: the **smaller** the gap $E_C - E_F$, the **more** electrons in the conduction band.',
          'Holes: the smaller the gap $E_F - E_V$, the more holes in the valence band.'
        ],
        note: 'Where these come from, in one line: $n$ = (number of states $g$) × (chance each is full $f$), added up over the band.' },

      { t: 'eq', title: 'Electrons and holes from where $E_F$ sits', given: true,
        tex: '\\begin{gathered} n = N_C\\,\\exp\\!\\left(\\dfrac{-(E_C-E_F)}{kT}\\right) \\\\[10pt] p = N_V\\,\\exp\\!\\left(\\dfrac{-(E_F-E_V)}{kT}\\right) \\end{gathered}',
        terms: [['N_C', 'effective density of states of the conduction band, $3.2\\times10^{19}\\ \\text{cm}^{-3}$ (given)'], ['N_V', 'the same for the valence band, $1.8\\times10^{19}\\ \\text{cm}^{-3}$ (given)'], ['E_C-E_F', 'gap from $E_F$ up to $E_C$ (eV)'], ['E_F-E_V', 'gap from $E_F$ down to $E_V$ (eV)'], ['kT', '0.026 eV at 300 K']],
        use: 'you know where $E_F$ is and need $n$ or $p$, or you know $n$ or $p$ and need where $E_F$ is.',
        note: 'Turned round: $E_C - E_F = kT\\ln(N_C/n)$ and $E_F - E_V = kT\\ln(N_V/p)$.\n\nValid when $E_F$ is more than a few $kT$ away from both edges (doping not too high).' },

      { t: 'see', title: 'The intrinsic level $E_i$', fig: 's1b_ei', src: 'Slide 1: 166 · Reader 2.8',
        steps: [
          '$E_i$ is where $E_F$ sits in **intrinsic** (pure) silicon. There $n = p = n_i$.',
          'It lies almost exactly in the **middle** of the gap. ($N_V$ is a bit smaller than $N_C$, so it is 7.5 meV low. Draw it in the middle.)'
        ],
        note: '$E_i$ is the zero line for doping: $E_F$ above $E_i$ means n-type, below means p-type.' },

      { t: 'eq', title: 'Carriers measured from $E_i$', given: false,
        tex: '\\begin{gathered} n = n_i\\,\\exp\\!\\left(\\dfrac{E_F-E_i}{kT}\\right) \\\\[10pt] p = n_i\\,\\exp\\!\\left(\\dfrac{E_i-E_F}{kT}\\right) \\end{gathered}',
        terms: [['n_i', '$1.45\\times10^{10}\\ \\text{cm}^{-3}$ at 300 K'], ['E_F-E_i', 'how far $E_F$ is above $E_i$ (eV). Negative if below.']],
        use: 'you need to place $E_F$ from the doping: $E_F - E_i = kT\\ln(N_D/n_i)$ for n-type, $E_i - E_F = kT\\ln(N_A/n_i)$ for p-type.',
        note: 'Multiply them: $n\\times p = n_i^{2}$. Mass action again.' },

      { t: 'tut', ref: 'Tutorial 1 · Q13', q: 'The intrinsic level $E_i$ in a semiconductor is defined as the position of the Fermi level $E_F$ for an intrinsic material. Using this definition write the electron concentration as a function of $n_i$ and $E_i - E_F$. Do the same for the hole concentration.',
        steps: [
          { h: 'Write $n$, and $n$ for intrinsic Si', b: 'Intrinsic: $E_F = E_i$ and $n = n_i$. So$$n = N_C\\exp\\!\\left(\\dfrac{-(E_C-E_F)}{kT}\\right) \\qquad n_i = N_C\\exp\\!\\left(\\dfrac{-(E_C-E_i)}{kT}\\right)$$' },
          { h: 'Divide: $N_C$ cancels', b: '$$\\dfrac{n}{n_i} = \\exp\\!\\left(\\dfrac{-(E_C-E_F)+(E_C-E_i)}{kT}\\right) = \\exp\\!\\left(\\dfrac{E_F-E_i}{kT}\\right)$$' },
          { h: 'Same for holes', b: '$$p = N_V\\exp\\!\\left(\\dfrac{-(E_F-E_V)}{kT}\\right) \\qquad p_i = n_i = N_V\\exp\\!\\left(\\dfrac{-(E_i-E_V)}{kT}\\right)$$\n\n$$\\dfrac{p}{n_i} = \\exp\\!\\left(\\dfrac{E_i-E_F}{kT}\\right)$$' }
        ],
        ans: '$n = n_i\\exp\\!\\left(\\dfrac{E_F-E_i}{kT}\\right)$ and $p = n_i\\exp\\!\\left(\\dfrac{E_i-E_F}{kT}\\right)$' },

      { t: 'tut', ref: 'Tutorial 1 · Q15', q: 'Derive the position of $E_i$ as a function of the bandgap.', fig: 's1b_ei',
        steps: [
          { h: 'Intrinsic: $n = p$', b: 'At $E_F = E_i$ the electrons and holes are equal:$$N_C\\exp\\!\\left(\\dfrac{-(E_C-E_i)}{kT}\\right) = N_V\\exp\\!\\left(\\dfrac{-(E_i-E_V)}{kT}\\right)$$' },
          { h: 'Take $E_V = 0$, so $E_C = E_G$', b: '$$\\dfrac{N_V}{N_C} = \\exp\\!\\left(\\dfrac{2E_i - E_G}{kT}\\right)$$' },
          { h: 'Take the log and rearrange', b: '$$2E_i - E_G = kT\\ln\\!\\left(\\dfrac{N_V}{N_C}\\right) \\quad\\Rightarrow\\quad E_i = \\dfrac{E_G}{2} + \\dfrac{kT}{2}\\ln\\!\\left(\\dfrac{N_V}{N_C}\\right)$$' },
          { h: 'Put in the numbers (check)', b: '$$E_i = 0.56 + 0.013\\ln\\!\\left(\\dfrac{1.8}{3.2}\\right) = 0.56 - 0.0075 = 0.5525\\ \\text{eV}$$above $E_V$. So $E_i$ is only 7.5 meV below mid-gap.' }
        ],
        ans: '$E_i = \\dfrac{E_G}{2} + \\dfrac{kT}{2}\\ln\\!\\left(\\dfrac{N_V}{N_C}\\right) \\approx 0.55\\ \\text{eV}$ above $E_V$: almost exactly mid-gap.' },

      { t: 'see', title: 'Rule 1: $E_F$ shows the doping', fig: 's1b_efThree', rules: [1], src: 'Slide 1: 167, 168 · Reader 2.8',
        steps: [
          '**Intrinsic**: $E_F = E_i$, in the middle. $n = p = n_i$.',
          '**n-type**: many electrons, so $E_F$ moves **up**, towards $E_C$.',
          '**p-type**: many holes, so $E_F$ moves **down**, towards $E_V$.'
        ],
        note: 'The bands never move with doping. Only $E_F$ moves. **How far** it moves is $kT\\ln(N/n_i)$.' },

      { t: 'play', title: 'Dope it and watch $E_F$ move', widget: 's1b_dope', rules: [1],
        predict: { q: 'n-type silicon. You make the doping **10 times** bigger. How far does $E_F$ move up?',
          options: ['10 times further', 'About 0.06 eV', 'It does not move'], correct: 1,
          why: '$E_F - E_i = kT\\ln(N/n_i)$. Ten times more $N$ adds $kT\\ln 10 = 0.026\\times2.3 = 0.06\\ \\text{eV}$. A log, so big changes in doping give small moves.' },
        look: ['$E_C$, $E_V$ and $E_i$ stay put. Only $E_F$ moves.', 'Even at $10^{19}\\ \\text{cm}^{-3}$, $E_F$ stays just inside the gap.'] },

      { t: 'tut', ref: 'Worked example', q: 'Silicon is doped with $N_D = 10^{16}\\ \\text{cm}^{-3}$ at 300 K. Where is $E_F$? Give $E_F - E_i$ and $E_C - E_F$.',
        steps: [
          { h: 'Distance above $E_i$', b: '$$E_F - E_i = kT\\ln\\!\\left(\\dfrac{N_D}{n_i}\\right) = 0.026\\ln\\!\\left(\\dfrac{10^{16}}{1.45\\times10^{10}}\\right) = 0.35\\ \\text{eV}$$' },
          { h: 'Distance below $E_C$', b: '$n = N_D$, so$$E_C - E_F = kT\\ln\\!\\left(\\dfrac{N_C}{n}\\right) = 0.026\\ln\\!\\left(\\dfrac{3.2\\times10^{19}}{10^{16}}\\right) = 0.21\\ \\text{eV}$$' },
          { h: 'Check', b: '$0.35 + 0.21 = 0.56\\ \\text{eV} = E_G/2$. The two routes agree.' }
        ],
        ans: '$E_F$ is 0.35 eV above $E_i$ and 0.21 eV below $E_C$.' },

      { t: 'draw', ref: 'Tutorial 1 · Q12', prompt: 'Draw the energy band diagram ($E_C$, $E_V$, $E_F$, $E_G$) of n-type Si.',
        fig: 's1b_nSi',
        marks: ['$E_C$ and $E_V$ flat, gap marked $E_G$', '$E_F$ drawn as a **dashed** flat line', '$E_F$ in the **upper half**, close to $E_C$', 'Electrons drawn just above $E_C$ (optional, earns clarity)'],
        trap: 'Putting $E_F$ inside the conduction band, or on top of $E_C$. For normal doping it stays below $E_C$.' },

      { t: 'draw', ref: 'Tutorial 1 · Q14', prompt: 'Sketch the energy band diagram for n-type Si and include $E_i$.',
        fig: { f: 's1b_nSi', o: { ei: true } },
        marks: ['$E_i$ in the **middle** of the gap', '$E_F$ **above** $E_i$, nearer $E_C$', 'The distance $E_F - E_i$ marked', '$E_C$, $E_V$ labelled'],
        trap: 'Moving $E_i$ with the doping. $E_i$ always stays mid-gap. Only $E_F$ moves.' },

      { t: 'say', prompt: 'What is the Fermi level, and what does its position tell you?', fig: 's1b_efThree', rules: [1],
        chain: ['$E_F$ is the energy where the chance of finding an electron is 1/2.', 'The closer $E_F$ is to $E_C$, the more electrons in the conduction band.', 'The closer it is to $E_V$, the more holes in the valence band.', 'So $E_F$ above $E_i$ means n-type, below means p-type, on $E_i$ means intrinsic.'],
        model: 'The Fermi level is the energy at which the probability of a state being occupied by an electron is 1/2. Its position shows the type and amount of doping. In intrinsic silicon it lies at $E_i$, near mid-gap. In n-type silicon it lies above $E_i$, closer to $E_C$, because there are more electrons; in p-type it lies below $E_i$, closer to $E_V$.',
        keywords: ['probability 1/2', 'Fermi-Dirac', 'closer to the conduction band', 'n-type', 'p-type', 'intrinsic level'] },

      { t: 'say', prompt: 'Explain why $E_F$ moves up towards $E_C$ when silicon is doped with donors.',
        chain: ['Donors add many free electrons to the conduction band.', 'More electrons means $f(E)$ must be larger at $E_C$.', 'That needs a smaller gap $E_C - E_F$, from $n = N_C e^{-(E_C-E_F)/kT}$.', 'So $E_F$ rises towards $E_C$, by $kT\\ln(N_D/n_i)$ above $E_i$.'],
        model: 'Donor doping increases the electron concentration in the conduction band. Since $n = N_C\\exp(-(E_C-E_F)/kT)$, a larger $n$ requires a smaller $E_C - E_F$. Therefore the Fermi level moves up from $E_i$ towards $E_C$, by $kT\\ln(N_D/n_i)$.',
        keywords: ['donors', 'electron concentration', 'smaller gap to the conduction band', 'moves up from the intrinsic level'] },

      { t: 'recap', points: [
        '$g(E)$: where the states are (none in the gap). $f(E)$: the chance each one is full.',
        '$E_F$ is where $f = 1/2$. **Half full.** Below it full, above it empty, smeared by $kT$.',
        '$n = N_C e^{-(E_C-E_F)/kT}$, $p = N_V e^{-(E_F-E_V)/kT}$. Close to a band edge means many of that carrier.',
        '$E_i$ = $E_F$ of pure Si, mid-gap. $E_F - E_i = kT\\ln(N/n_i)$.',
        '**Rule 1**: n-type $E_F$ up, p-type $E_F$ down. Bands stay put.'
      ], fig: 's1b_efThree', next: 'All the diagrams so far are flat. Lesson 1.9 tilts them with a voltage. First, lesson 1.8 adds the vacuum level so two materials can share one diagram.' }
    ]
  });

  SSD.lesson({
    id: '1.8', title: 'Vacuum level, electron affinity and work function', time: 25,
    src: 'Slides 1: 170 to 174, 183 · Reader 2.9', tut: 'Tutorial 1: Q16',
    goals: [
      'Say why two materials need a common reference: the vacuum level $E_{vac}$',
      'Define the work function $\\phi$ and the electron affinity $\\chi$ on a diagram',
      'Use $\\phi = \\chi + (E_C - E_F)$ to go from doping to $\\phi$ and back',
      'Draw n-Si and p-Si on one vacuum level'
    ],
    need: 'Lesson 1.7 ($E_F$ and $n = N_C e^{-(E_C-E_F)/kT}$)', rules: [1],
    cards: [
      { t: 'see', title: 'The problem: no common reference', fig: 's1b_noRef', src: 'Slide 1: 170',
        steps: [
          'We can draw n-Si and p-Si on their own. Each has $E_C$, $E_V$ and $E_F$.',
          'But to draw a **pn diode** they must share one diagram. How high is one compared with the other? We need a **reference level** for both.'
        ] },

      { t: 'see', title: 'The vacuum level, from the photoelectric effect', fig: 's1b_photo', src: 'Slide 1: 171 · Reader 2.9',
        steps: [
          'A metal is full of electrons up to $E_F$.',
          '$E_{vac}$ is the energy of an electron **at rest just outside** the material. It is the same for every material. The step from $E_F$ up to $E_{vac}$ is the **work function** $\\phi$.',
          'Red light, 700 nm, gives photons of 1.77 eV. Potassium needs 2.0 eV. **No electrons leave**, however bright the light.',
          'A photon with more than $\\phi$ lifts an electron out. So $\\phi$ is measured with light.'
        ] },

      { t: 'check', src: 'Slide 1: 171', q: 'Light of wavelength 500 nm hits potassium ($\\phi = 2.0\\ \\text{eV}$). Are electrons ejected?',
        options: ['No: the photon energy is too small', 'Yes: the photon energy is about 2.5 eV, more than $\\phi$', 'Only if the light is bright enough'], correct: 1,
        why: '$E = hc/\\lambda = \\dfrac{6.63\\times10^{-34}\\times3\\times10^{8}}{500\\times10^{-9}} = 3.98\\times10^{-19}\\ \\text{J} = 2.49\\ \\text{eV}$. That is more than 2.0 eV, so yes. Brightness only changes **how many** photons, not the energy of each.' },

      { t: 'see', title: 'Work function of a metal', fig: 's1b_metalPhi', src: 'Slide 1: 172',
        steps: [
          'Draw $E_{vac}$ as a thick line at the top.',
          'A metal has no gap. Its **work function** is the distance from $E_{vac}$ down to $E_F$.'
        ] },

      { t: 'see', title: 'Recipe: a semiconductor from the vacuum level', fig: 's1b_semiPhi', src: 'Slide 1: 173 · Reader 2.9',
        steps: [
          'Draw $E_{vac}$ at the top.',
          'Go down by the **electron affinity** $\\chi$ to $E_C$. Then down by $E_G$ to $E_V$. For silicon $\\chi = 4.05\\ \\text{eV}$, fixed.',
          'Place $E_F$ from the doping (Rule 1). Here n-type, so close to $E_C$.',
          'The **work function** $\\phi$ goes from $E_{vac}$ down to $E_F$. It changes with doping.'
        ],
        note: '$\\chi$ is a property of the material. $\\phi$ depends on the **doping**.' },

      { t: 'eq', title: 'Work function of a semiconductor', given: false, tex: '\\phi = \\chi + (E_C - E_F)',
        terms: [['\\phi', 'work function: $E_{vac}$ down to $E_F$ (eV)'], ['\\chi', 'electron affinity: $E_{vac}$ down to $E_C$. 4.05 eV for Si'], ['E_C-E_F', 'set by the doping: $kT\\ln(N_C/n)$']],
        use: 'you know the doping and need $\\phi$, or you know $\\phi$ and need the doping.',
        note: 'For holes it is easier to go down to $E_V$: $E_F - E_V = (\\chi + E_G) - \\phi$.\n\nCheck the type first: $\\chi + E_G/2 = 4.61\\ \\text{eV}$ is $\\phi$ at $E_i$. Bigger $\\phi$ means p-type.' },

      { t: 'play', title: 'Change the doping, watch $\\phi$', widget: 's1b_phi', rules: [1],
        predict: { q: 'You switch the silicon from n-type to p-type. What changes?',
          options: ['Only $\\chi$', 'Only $\\phi$', 'Both $\\chi$ and $\\phi$'], correct: 1,
          why: 'The bands, and so $\\chi$, stay where they are. Only $E_F$ moves, and $\\phi$ is measured to $E_F$.' },
        look: ['n-type: $\\phi$ is about 4.2 to 4.3 eV. p-type: about 4.9 to 5.1 eV.', 'More doping moves $\\phi$ only a little: $kT\\ln 10 = 0.06$ eV per factor of 10.'] },

      { t: 'tut', ref: 'Tutorial 1 · Q16', q: 'Calculate the value of the doping density if the workfunction of the Si sample is $\\phi = 5.08\\ \\text{eV}$. The electron affinity of Si is $\\chi = 4.05\\ \\text{eV}$.', fig: 's1b_q16',
        steps: [
          { h: 'Sketch from the vacuum level', b: '$E_{vac}$, then $\\chi = 4.05$ eV down to $E_C$, then $E_G = 1.12$ eV down to $E_V$. $E_i$ is mid-gap: $\\chi + E_G/2 = 4.61\\ \\text{eV}$ below $E_{vac}$.' },
          { h: 'Decide the type', b: '$\\phi = 5.08\\ \\text{eV}$ is more than 4.61 eV, so $E_F$ is **below** $E_i$: **p-type**.' },
          { h: 'Find $E_F - E_V$', b: '$$E_F - E_V = (\\chi + E_G) - \\phi = 4.05 + 1.12 - 5.08 = 0.09\\ \\text{eV}$$' },
          { h: 'Find $p$', b: '$$p = N_V\\exp\\!\\left(\\dfrac{-(E_F-E_V)}{kT}\\right)$$\n\n$$p = 1.8\\times10^{19}\\exp\\!\\left(\\dfrac{-0.09}{0.026}\\right) = 5.65\\times10^{17}\\ \\text{cm}^{-3}$$' },
          { h: 'Doping', b: 'In p-type, $p \\approx N_A$.' }
        ],
        ans: '$N_A \\approx 5.65\\times10^{17}\\ \\text{cm}^{-3}$ (boron, p-type).' },

      { t: 'see', title: 'n-Si and p-Si on one diagram', fig: 's1b_np', rules: [1], src: 'Slides 1: 174, 183',
        steps: [
          'Draw one $E_{vac}$ across both.',
          'Same $\\chi$, so $E_C$ is at the **same height** in both. Same $E_G$, so $E_V$ is too. Only $E_F$ differs: high in n-Si, low in p-Si.',
          'So $\\phi_n < \\phi_p$. The electrons of n-Si sit higher in energy. Join the two and electrons flow from n to p until the $E_F$ levels line up. That is Stage 2.'
        ] },

      { t: 'draw', prompt: 'Draw n-type and p-type silicon side by side, measured from one vacuum level. Mark $\\chi$, $\\phi_n$ and $\\phi_p$.',
        hint: 'Recipe: $E_{vac}$, down $\\chi$ to $E_C$, down $E_G$ to $E_V$, then $E_F$ from the doping.',
        fig: 's1b_np',
        marks: ['One flat $E_{vac}$ across both', '$\\chi$ the same in both, so $E_C$ and $E_V$ line up', '$E_F$ near $E_C$ in n-Si, near $E_V$ in p-Si', '$\\phi$ drawn from $E_{vac}$ to $E_F$, with $\\phi_n < \\phi_p$'],
        trap: 'Drawing $\\phi$ down to $E_C$. That is $\\chi$. The work function always ends on $E_F$.' },

      { t: 'say', prompt: 'Explain the difference between the electron affinity and the work function of a semiconductor. Which one changes with doping, and why?', fig: 's1b_semiPhi',
        chain: ['Both are measured down from the vacuum level $E_{vac}$.', 'The electron affinity $\\chi$ goes down to $E_C$: a property of the material.', 'The work function $\\phi$ goes down to $E_F$.', 'Doping moves $E_F$ but not the bands.', 'So $\\phi$ changes with doping and $\\chi$ does not: $\\phi = \\chi + (E_C - E_F)$.'],
        model: 'The vacuum level is the energy of an electron at rest just outside the material and is used as a common reference. The electron affinity $\\chi$ is the energy from the vacuum level down to the bottom of the conduction band; it is fixed for a material (4.05 eV for Si). The work function $\\phi$ is the energy from the vacuum level down to the Fermi level. Doping moves $E_F$, so $\\phi = \\chi + (E_C - E_F)$ changes with doping while $\\chi$ does not.',
        keywords: ['vacuum level', 'electron affinity', 'bottom of the conduction band', 'work function', 'Fermi level', 'doping moves E_F'] },

      { t: 'recap', points: [
        '$E_{vac}$: electron at rest just outside. **One reference for every material.**',
        '$\\chi$: $E_{vac}$ down to $E_C$. Fixed (4.05 eV for Si).',
        '$\\phi$: $E_{vac}$ down to $E_F$. Changes with doping. $\\phi = \\chi + (E_C - E_F)$.',
        'n-Si: small $\\phi$. p-Si: large $\\phi$. Bigger than 4.61 eV in Si means p-type.'
      ], fig: 's1b_np', next: 'Line two materials up on $E_{vac}$, then let $E_F$ go flat: that is every junction in Stage 2.' }
    ]
  });

  SSD.lesson({
    id: '1.9', title: 'Band diagrams with a field: tilting', time: 40,
    src: 'Slides 1: 175 to 186 · Reader 2.9', tut: 'Tutorial 1: Q17, Q18',
    goals: [
      'Draw the band diagram of a bar with a voltage across it: + side down',
      'Read a slope as an electric field that points uphill',
      'Show which way electrons, holes and current go, straight from the picture',
      'Explain kinetic energy and scattering on the band diagram',
      'Draw non-uniform doping with no voltage: flat $E_F$, sloping bands, built-in field'
    ],
    need: 'Lessons 1.6 and 1.7 (bands and $E_F$), lesson 1.3 (drift)', rules: [1, 2, 4, 5],
    cards: [
      { t: 'see', title: 'Recipe: tilt the bands with a voltage', fig: 's1b_tilt', rules: [5], src: 'Slides 1: 175 to 178 · Reader 2.9',
        steps: [
          'Mark the + and − ends. Sketch the voltage $V(x)$: **high at +**, falling to the − end.',
          'Electron energy is $E = -eV$: the voltage graph **turned upside down**. Draw $E_C$ low at the + end, high at the − end.',
          'Draw $E_V$ (and $E_i$) **parallel** to $E_C$. The gap $E_G$ does not change.',
          'Add the field: from + to −. On the band diagram it points **uphill**.'
        ],
        note: 'Short form: **the + side goes down.**' },

      { t: 'eq', title: 'Band slope = electric field', given: false,
        tex: 'E_C(x) = -e\\,V(x) + \\text{const} \\qquad \\mathcal{E} = -\\dfrac{dV}{dx} = \\dfrac{1}{e}\\dfrac{dE_C}{dx}',
        terms: [['E_C(x)', 'potential energy of an electron at $x$ (the band edge)'], ['V(x)', 'electrostatic potential (voltage) at $x$'], ['\\mathcal{E}', 'electric field (V/cm). Positive means it points towards $+x$'], ['dE_C/dx', 'slope of the bands']],
        use: 'you need the field from a band diagram, or the band slope from a field. Steeper bands, bigger field.',
        note: 'A uniform bar with voltage $V$ across length $L$: the bands drop by $eV$ in total, and $\\mathcal{E} = V/L$.' },

      { t: 'see', title: 'Read the slope: which way does everything go?', fig: 's1b_roll', rules: [4], src: 'Slides 1: 179, 181 · Reader 2.9',
        steps: [
          'n-type bar, + on the left. The bands are lower on the left.',
          'The field points from + to −: **uphill**.',
          '**Electrons roll downhill** (towards +). **Holes float uphill** (towards −). This is **drift**.',
          'Both give **current from + to −** inside the bar: holes carry + charge that way, electrons carry − charge the other way.'
        ],
        note: 'Rule 4 in one line: slope = field, electrons down, holes up.' },

      { t: 'play', title: 'Put a voltage on the bar', widget: 's1b_tiltW', rules: [4, 5],
        predict: { q: 'You make the **right** end of the bar +. Which end of the bands goes down?',
          options: ['The left end', 'The right end', 'Neither: only $E_F$ moves'], correct: 1,
          why: '$E = -eV$. The + end has the highest voltage, so the **lowest** electron energy.' },
        look: ['Flip the sign: the tilt, the field and all the arrows flip together.', 'Bigger voltage, steeper bands, bigger field, more drift current.', 'n-type or p-type: the tilt rule is the same. Only the majority carrier changes.'] },

      { t: 'see', title: 'Kinetic energy and scattering', fig: 's1b_scatter', src: 'Slide 1: 180 · Reader 2.7',
        steps: [
          '$E_C$ is the electron\'s **potential energy**. The field points uphill, so the electron at A rolls left, downhill.',
          'Its total energy stays the same as it moves. So its height above $E_C$ is its **kinetic energy** (KE). KE grows as it rolls.',
          'At B it hits an atom. It gives its KE to the lattice as heat and drops back to $E_C$.',
          'This repeats: a staircase down the hill. On average it moves at a steady **drift velocity**.'
        ],
        note: 'This is why we only draw the band edges: collisions keep carriers right next to $E_C$ and $E_V$.' },

      { t: 'say', ref: 'Tutorial 1 · Q17', fig: { f: 's1b_axis', o: { q: true } }, prompt: 'The figure shows electron kinetic energy above $E_C$ and hole kinetic energy below $E_V$. Explain what it shows.',
        chain: ['$E_C$ and $E_V$ are the potential energies of electrons and holes.', 'An electron with more energy sits **higher** above $E_C$: its kinetic energy is the height.', 'A hole with more energy sits **deeper** below $E_V$: hole energy increases downwards.', 'Both seek their lowest energy: electrons fall to $E_C$, holes float up to $E_V$.'],
        model: 'Electrons with higher energies sit higher up in the conduction band; the distance above $E_C$ is their kinetic energy. Holes with higher energy sit deeper in the valence band, because hole energy increases downwards. Both carriers tend to seek their lowest energy: electrons fall down to $E_C$, holes float up to $E_V$ like bubbles in water.',
        keywords: ['kinetic energy', 'higher in the conduction band', 'deeper in the valence band', 'hole energy increases downwards', 'electrons fall', 'holes float up'] },

      { t: 'see', title: '$E_F$ tilts too', fig: { f: 's1b_bar', o: { type: 'n', V: 0.6, car: false, ei: true, s: { ef: 2, field: 3 } } }, rules: [5], src: 'Slide 1: 186 · Tutorial 1 answers',
        steps: [
          'The bands tilt by $eV$ from one end to the other.',
          '$E_F$ tilts with them. The two ends now differ by $eV$: **the + end is lower**. (Rule 5)',
          'A tilted $E_F$ means current is flowing. Flat $E_F$ means none.'
        ],
        note: 'The lecturer\'s answers often leave $E_F$ out where there is a field. Drawing it tilted, with $eV$ marked, is always safe.' },

      { t: 'draw', prompt: 'An n-type bar has its **right** end at + and its left end at −. Draw the band diagram. Show the field, the electron drift and the current.',
        hint: 'Recipe: + side down. Then field uphill, electrons downhill.',
        fig: { f: 's1b_bar', o: { type: 'n', V: -0.6, cur: true } },
        marks: ['$E_C$ and $E_V$ parallel, **lower on the right** (+) end', 'Gap $E_G$ the same everywhere', '$E_F$ parallel to the bands, ends differ by $eV$', 'Field arrow from + to −, pointing **uphill** (to the left)', 'Electrons drift downhill (to the right), current flows right to left'],
        trap: 'Tilting the + side up. Electron energy is $-eV$, so a high voltage means a low band.' },

      { t: 'draw', ref: 'Tutorial 1 · Q18', _sid: '1.9d1930hzw', given: 's1b_q18c', prompt: 'Fig. 5 shows a homogeneously doped p-Si material with an external voltage applied. Assuming that the contacts between the wiring and the semiconductor do not have a voltage drop, plot the energy band diagram of this Si material.',
        hint: 'The long plate of the battery is +. Draw the unbiased bar first, then tilt it.',
        fig: 's1b_q18',
        marks: ['Unbiased: flat bands, $E_F$ close to $E_V$ (p-type)', 'Biased: $E_C$ and $E_V$ parallel and tilted, **left (+) end lower**', '$E_F$ tilted the same way, ends differ by $eV$', 'Field from + to − (left to right), pointing uphill', 'Holes flow from left to right (with the field)'],
        trap: 'Making the gap bigger at one end. The bands tilt together; $E_G$ never changes.' },

      { t: 'check', q: 'In the biased p-Si bar of Q18 (left end +), which way do the **holes** drift?', fig: 's1b_q18',
        options: ['Left, towards the + end', 'Right, towards the − end', 'They do not move'], correct: 1,
        why: 'The bands rise to the right. Holes **float uphill**, so they drift right, with the field. That is the current.' },

      { t: 'see', title: 'Recipe: non-uniform doping, no voltage', fig: 's1b_nonuni', rules: [1, 2, 4], src: 'Slide 1: 182 · Reader 2.9',
        steps: [
          'No voltage, so draw $E_F$ **first**, one flat line. (Rule 2)',
          'At each end, place $E_C$ from the local doping: **close** to $E_F$ where doping is heavy, **far** where it is light. (Rule 1)',
          'Join the ends: $E_C$, $E_V$ and $E_i$ slope between them, all parallel.',
          'A slope is a field: the **built-in field** points uphill, to the lightly doped side. Electrons diffuse right (many to few). The field drifts them back left. They cancel: **no current**.'
        ],
        note: 'The field comes from the doping, not from a battery. Slide 182: $\\mathcal{E} = -\\dfrac{kT}{e}\\dfrac{1}{n}\\dfrac{dn}{dx}$. This is exactly what happens at a pn junction in Stage 2.' },

      { t: 'check', q: 'n-type silicon. The doping is high on the left and low on the right. No voltage. Which way does the built-in field point?',
        options: ['Left, towards the heavy doping', 'Right, towards the light doping', 'There is no field without a voltage'], correct: 1,
        why: '$E_F$ is flat. $E_C$ is close to $E_F$ on the left and far on the right, so the bands rise to the right. The field points **uphill**: to the right.' },

      { t: 'draw', prompt: 'Draw the band diagram of n-type silicon whose doping falls from left to right, with no voltage applied. Mark the field.',
        fig: 's1b_nonuni',
        marks: ['$E_F$ one **flat** line', '$E_C$ close to $E_F$ on the heavily doped side, further away on the lightly doped side', '$E_C$, $E_V$, $E_i$ parallel and sloping', 'Built-in field pointing **uphill**, towards the light doping', 'Diffusion and drift of electrons in opposite directions'],
        trap: 'Tilting $E_F$. With no voltage there is no current, so $E_F$ stays flat.' },

      { t: 'say', prompt: 'Explain why the energy bands tilt when a voltage is applied across a semiconductor, and how the carriers move.', fig: 's1b_roll', rules: [4, 5],
        chain: ['The band edges are the potential energy of the carriers.', 'Potential energy is $-eV$, so the + side has the lowest electron energy.', 'The voltage changes along the bar, so the bands tilt; the slope is the electric field.', 'Electrons move down the slope, holes move up it.', 'Both give a drift current from + to −.'],
        model: 'The band edges represent the potential energy of the carriers, and the potential energy of an electron is $-eV$. A voltage across the bar makes $V$ change with position, so the bands tilt, lower at the positive end. The slope of the bands is the electric field, which points uphill. Electrons drift downhill and holes drift uphill, so both contribute to a drift current from + to −.',
        keywords: ['potential energy', '−eV', 'tilt', 'slope is the electric field', 'downhill', 'uphill', 'drift current'] },

      { t: 'say', prompt: 'Explain why non-uniformly doped silicon has an electric field inside it with no voltage applied.', fig: 's1b_nonuni', rules: [2, 4],
        chain: ['No voltage means no current, so $E_F$ is flat.', 'Heavy doping puts $E_C$ close to $E_F$; light doping puts it far away.', 'So the bands must slope between the two regions.', 'A slope is an electric field: the built-in field.', 'Its drift exactly cancels the diffusion of electrons from high to low doping.'],
        model: 'With no applied voltage no current flows, so the Fermi level is flat. The distance between $E_C$ and $E_F$ depends on the local doping, so where the doping changes the bands must slope. This slope is a built-in electric field. It drives a drift current that exactly cancels the diffusion current caused by the carrier gradient.',
        keywords: ['Fermi level flat', 'no current', 'doping gradient', 'bands slope', 'built-in electric field', 'drift cancels diffusion'] },

      { t: 'recap', points: [
        'Bands = potential energy. $E = -eV$, so **the + side goes down**.',
        'Slope = electric field, pointing **uphill**. Electrons roll down, holes float up: drift.',
        'Height above $E_C$ = kinetic energy. Collisions take it away, so carriers stay at the edges.',
        'With a voltage $E_F$ tilts too: the ends differ by $eV$.',
        'No voltage but uneven doping: flat $E_F$, sloping bands, built-in field. Drift cancels diffusion.'
      ], fig: 's1b_roll', next: 'Stage 2 is this lesson again: two different materials touch, $E_F$ stays flat, and the bands bend to join them.' }
    ]
  });

  SSD.lesson({
    id: '1.10', title: 'Stage 1 checkpoint', time: 35,
    src: 'Lessons 1.1 to 1.9', tut: 'Mixed practice, two exam-style questions',
    goals: [
      'Pull Stage 1 together without notes: bonds, doping, currents, bands, $E_F$, tilting',
      'Find your weak spots: anything you miss, go back to its lesson',
      'Do two exam-style questions start to finish'
    ],
    need: 'Lessons 1.1 to 1.9', rules: [1, 2, 4, 5, 7],
    cards: [
      { t: 'draw', prompt: 'Sketch a 3 by 3 silicon lattice doped with one phosphorus atom, at 300 K. Show the bonds and the extra electron.',
        fig: function () { return SSD.figs.lattice({ dopant: { i: 1, j: 1, sym: 'P' }, free: [[236, 132]], title: 'n-type Si (phosphorus) at 300 K', w: 400, h: 320 }); },
        marks: ['Each bond drawn with **2 electrons**', 'P in the centre, bonded to 4 Si neighbours', 'The 5th electron of P drawn loose: a free electron', 'No hole made by the donor (the P ion stays fixed, +)'],
        trap: 'Drawing a hole next to the donor. A donor gives an electron without breaking a bond.' },

      { t: 'check', q: 'Silicon is doped with boron, $N_A = 10^{17}\\ \\text{cm}^{-3}$. What is the electron concentration at 300 K?',
        options: ['$10^{17}\\ \\text{cm}^{-3}$', '$1.45\\times10^{10}\\ \\text{cm}^{-3}$', '$2.1\\times10^{3}\\ \\text{cm}^{-3}$'], correct: 2,
        why: '$p \\approx N_A = 10^{17}$. Mass action: $n = n_i^{2}/p = (1.45\\times10^{10})^{2}/10^{17} = 2.1\\times10^{3}\\ \\text{cm}^{-3}$.' },

      { t: 'say', prompt: 'Why does the mobility of carriers in silicon fall as the doping goes up?',
        chain: ['Mobility $\\mu = e\\tau/m$ depends on $\\tau$, the mean time between collisions.', 'Doping atoms are ions that break the regular lattice.', 'Carriers scatter off them more often.', 'So $\\tau$ gets shorter and $\\mu$ falls.'],
        model: 'Mobility is $\\mu = e\\tau/m$, where $\\tau$ is the average time between scattering events. Doping atoms disturb the periodic lattice, so carriers scatter more often. This shortens $\\tau$ and lowers the mobility.',
        keywords: ['scattering', 'mean time between collisions', 'ionised impurities', 'periodic lattice', 'μ = eτ/m'] },

      { t: 'check', q: 'Electrons in silicon have $\\mu_n = 1350\\ \\text{cm}^2/\\text{Vs}$. What is their diffusion coefficient at 300 K?',
        options: ['$35\\ \\text{cm}^2/\\text{s}$', '$1350\\ \\text{cm}^2/\\text{s}$', '$52\\,000\\ \\text{cm}^2/\\text{s}$'], correct: 0,
        why: 'Einstein relation: $D = \\dfrac{kT}{e}\\mu = 0.026\\times1350 = 35.1\\ \\text{cm}^2/\\text{s}$.' },

      { t: 'check', q: 'Which current is caused by a **gradient** in carrier concentration, with no field needed?',
        options: ['Drift current', 'Diffusion current', 'Neither: every current needs a field'], correct: 1,
        why: 'Carriers spread from where there are many to where there are few: **diffusion**. Drift needs an electric field.' },

      { t: 'draw', rules: [7], prompt: 'Excess holes are injected at the left edge of a short n-type layer. At the right contact the excess is zero. Sketch the hole density across the layer and say where the current is largest.',
        fig: 'rule7',
        marks: ['High at the injecting edge, down to $p_{n0}$ at the contact', 'A **straight line** (short layer: no recombination)', 'Same slope everywhere, so the **same current** everywhere', 'More injection: steeper line, more current'],
        trap: 'Drawing an exponential curve. That is a long layer. In a short layer the line is straight.' },

      { t: 'check', fig: { f: 's1b_msi', o: { quiz: true } }, q: 'Which band picture is the semiconductor?',
        options: ['(a)', '(b)', '(c)'], correct: 2,
        why: '(a) has a huge gap: insulator. (b) has one part-full band and no gap: metal. (c) has a **small gap** with a few carriers across it: semiconductor.' },

      { t: 'check', q: 'What is the chance that a state $3kT$ **above** $E_F$ holds an electron?',
        options: ['About 0.05', '0.5', 'About 0.95'], correct: 0,
        why: '$f = \\dfrac{1}{1+e^{3}} = \\dfrac{1}{21.1} = 0.047$. Above $E_F$ states are mostly empty.' },

      { t: 'draw', rules: [1], prompt: 'Draw the band diagrams of intrinsic, n-type and p-type silicon side by side. Include $E_F$ and $E_i$.',
        fig: 's1b_efThree',
        marks: ['Same $E_C$, $E_V$ and mid-gap $E_i$ in all three', 'Intrinsic: $E_F$ on $E_i$', 'n-type: $E_F$ **above** $E_i$, near $E_C$', 'p-type: $E_F$ **below** $E_i$, near $E_V$', 'Carriers: electrons at $E_C$, holes at $E_V$'],
        trap: 'Moving the bands with doping. Only $E_F$ moves.' },

      { t: 'check', rules: [1], q: 'In n-type silicon $E_F$ is 0.41 eV above $E_i$. Roughly what is the doping?',
        options: ['$10^{15}\\ \\text{cm}^{-3}$', '$10^{17}\\ \\text{cm}^{-3}$', '$10^{19}\\ \\text{cm}^{-3}$'], correct: 1,
        why: '$N_D = n_i\\,e^{(E_F-E_i)/kT} = 1.45\\times10^{10}\\times e^{0.41/0.026} = 1.0\\times10^{17}\\ \\text{cm}^{-3}$.' },

      { t: 'draw', rules: [4, 5], prompt: 'A p-type bar has its **right** end at + and its left end at −. Draw the band diagram, the field, and the hole drift.',
        fig: { f: 's1b_bar', o: { type: 'p', V: -0.6, cur: true } },
        marks: ['Bands parallel, **lower at the right (+)** end', '$E_F$ near $E_V$, tilted with the bands', 'Field from + to − (right to left), pointing uphill', 'Holes float uphill: drift to the left, with the field', 'Current from right to left inside the bar'],
        trap: 'Sending holes downhill. Holes float **up** on the band diagram.' },

      { t: 'say', rules: [2, 4], prompt: 'A piece of silicon has a sloping band diagram but a flat $E_F$. What does that tell you?',
        fig: 's1b_nonuni',
        chain: ['Flat $E_F$ means no current flows.', 'Sloping bands mean there is an electric field.', 'So a field exists with no applied voltage: it is built in, from uneven doping.', 'Its drift current exactly cancels the diffusion current.'],
        model: 'A flat Fermi level means the material is in equilibrium and no net current flows. The sloping bands show an electric field. This must be a built-in field caused by non-uniform doping: the drift current it drives exactly balances the diffusion current from the carrier gradient.',
        keywords: ['equilibrium', 'no net current', 'electric field', 'built-in', 'non-uniform doping', 'drift balances diffusion'] },

      { t: 'tut', ref: 'Exam-style 1', q: 'Silicon is doped with phosphorus, $N_D = 10^{16}\\ \\text{cm}^{-3}$, at 300 K. (a) Find $n$ and $p$. (b) Find the position of $E_F$ relative to $E_i$ and to $E_C$, and sketch the band diagram. (c) With $\\mu_n = 1200\\ \\text{cm}^2/\\text{Vs}$, find the conductivity. (d) Find the resistance of a bar with $L = 5\\ \\mu\\text{m}$, $W = 1\\ \\mu\\text{m}$, $t = 500\\ \\text{nm}$.',
        steps: [
          { h: '(a) Carriers', b: 'Phosphorus is a donor, so $n \\approx N_D = 10^{16}\\ \\text{cm}^{-3}$.$$p = \\dfrac{n_i^{2}}{n} = \\dfrac{(1.45\\times10^{10})^{2}}{10^{16}} = 2.1\\times10^{4}\\ \\text{cm}^{-3}$$' },
          { h: '(b) Where is $E_F$', b: '$$E_F - E_i = kT\\ln\\!\\left(\\dfrac{N_D}{n_i}\\right) = 0.026\\ln\\!\\left(\\dfrac{10^{16}}{1.45\\times10^{10}}\\right) = 0.35\\ \\text{eV}$$\n\n$$E_C - E_F = kT\\ln\\!\\left(\\dfrac{N_C}{n}\\right) = 0.026\\ln\\!\\left(\\dfrac{3.2\\times10^{19}}{10^{16}}\\right) = 0.21\\ \\text{eV}$$', fig: 's1b_nSi' },
          { h: '(c) Conductivity', b: 'Electrons dominate ($n \\gg p$):$$\\sigma = e\\mu_n n = 1.6\\times10^{-19}\\times1200\\times10^{16} = 1.92\\ \\text{S/cm}$$' },
          { h: '(d) Resistance', b: 'Work in cm: $L = 5\\times10^{-4}$, $A = W t = 10^{-4}\\times5\\times10^{-5} = 5\\times10^{-9}\\ \\text{cm}^2$.$$R = \\dfrac{L}{\\sigma A} = \\dfrac{5\\times10^{-4}}{1.92\\times5\\times10^{-9}} = 5.2\\times10^{4}\\ \\Omega$$' }
        ],
        ans: '$n = 10^{16}$, $p = 2.1\\times10^{4}\\ \\text{cm}^{-3}$. $E_F$ is 0.35 eV above $E_i$, 0.21 eV below $E_C$. $\\sigma = 1.92\\ \\text{S/cm}$, $R \\approx 52\\ \\text{k}\\Omega$.' },

      { t: 'tut', ref: 'Exam-style 2', q: 'A silicon sample has work function $\\phi = 5.00\\ \\text{eV}$ ($\\chi = 4.05\\ \\text{eV}$). (a) Is it n-type or p-type? Find the doping. (b) A bar of it, 0.1 cm long, has 1 V across it. Draw the band diagram and find the field. (c) With $\\mu_p = 300\\ \\text{cm}^2/\\text{Vs}$, find the hole drift current density.',
        steps: [
          { h: '(a) Type', b: 'At $E_i$ the work function would be $\\chi + E_G/2 = 4.61\\ \\text{eV}$. $\\phi = 5.00$ eV is larger, so $E_F$ is below $E_i$: **p-type**.' },
          { h: '(a) Doping', b: '$$E_F - E_V = (\\chi + E_G) - \\phi = 4.05 + 1.12 - 5.00 = 0.17\\ \\text{eV}$$\n\n$$p = N_V e^{-(E_F-E_V)/kT} = 1.8\\times10^{19}\\,e^{-0.17/0.026} = 2.6\\times10^{16}\\ \\text{cm}^{-3}$$So $N_A \\approx 2.6\\times10^{16}\\ \\text{cm}^{-3}$.' },
          { h: '(b) Band diagram and field', b: 'Bands tilt, lower at the + end, by 1 eV over the bar. $E_F$ tilts with them. Field points from + to −:$$\\mathcal{E} = \\dfrac{V}{L} = \\dfrac{1\\ \\text{V}}{0.1\\ \\text{cm}} = 10\\ \\text{V/cm}$$', fig: { f: 's1b_bar', o: { type: 'p', V: 0.6, cur: true, title: 'p-type Si, 1 V across it (sketch)' } } },
          { h: '(c) Drift current', b: 'Holes are the majority, so they carry the current:$$J_p = e\\mu_p p\\,\\mathcal{E} = 1.6\\times10^{-19}\\times300\\times2.6\\times10^{16}\\times10 = 12.5\\ \\text{A/cm}^2$$' }
        ],
        ans: 'p-type, $N_A \\approx 2.6\\times10^{16}\\ \\text{cm}^{-3}$. $\\mathcal{E} = 10\\ \\text{V/cm}$ from + to −. $J_p \\approx 12.5\\ \\text{A/cm}^2$, flowing from + to −.' },

      { t: 'recap', points: [
        'Bonds: a broken bond gives an electron and a hole. Donors give electrons, acceptors give holes. $np = n_i^{2}$.',
        'Currents: drift $= e\\mu n\\mathcal{E}$, diffusion from gradients. $D = (kT/e)\\mu$. Short layer: straight minority line.',
        'Bands: $E_C$, $E_V$, gap $E_G$. Electrons at $E_C$, holes at $E_V$.',
        'Rule 1: $E_F$ shows the doping, $E_F - E_i = kT\\ln(N/n_i)$. $\\phi = \\chi + (E_C - E_F)$.',
        'Rules 4 and 5: + side down, slope = field (uphill), electrons roll down, holes float up.'
      ], fig: 'colourKey', next: '**Stage 2**: two materials touch. $E_F$ goes flat (Rule 2), the bands bend (Rule 3), and a voltage changes the barrier (Rules 5 and 6).' }
    ]
  });

})();
