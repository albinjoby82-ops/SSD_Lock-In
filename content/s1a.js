/* Stage 1, first half: lessons 1.1 to 1.4. Carriers and currents.
   Lesson 1.1 is the model lesson: every other lesson copies its shape. */
(function () {

  SSD.lesson({
    id: '1.1', title: 'Bonds, electrons and holes', time: 25,
    src: 'Slides 1: 21 to 48 · Reader 2.1', tut: 'Tutorial 1: Q1, Q3',
    goals: [
      'Draw a silicon lattice at 0 K and at 300 K',
      'Explain what a free electron and a hole are, and why they come in pairs',
      'Say why a hole counts as a moving positive charge',
      'Use $n = p = n_i$ for pure silicon'
    ],
    cards: [
      { t: 'see', title: 'Silicon holds hands with 4 neighbours', fig: 'si0K',
        steps: [
          'Each Si atom has **4 outer electrons**.',
          'It shares one with each of its 4 neighbours. Two shared electrons make **one bond**.',
          'At 0 K every electron is locked in a bond. **Nothing can move**, so no current: an insulator.'
        ] },

      { t: 'play', title: 'Now heat it', widget: 'heat',
        predict: { q: 'At 0 K every electron is locked in a bond. You warm the silicon to 300 K. What appears?',
          options: ['Nothing. The bonds are too strong.', 'Free electrons only.', 'Free electrons and holes, the same number of each.'], correct: 2,
          why: 'Heat breaks a few bonds. Each broken bond gives **one** free electron and **one** hole.' },
        look: ['Count the blue free electrons and the red holes. They are always equal.', 'Hotter means more broken bonds, so more carriers.'] },

      { t: 'see', title: 'One broken bond makes one pair', fig: 'si300K', rules: [],
        steps: [
          'Heat shakes the lattice. Now and then it knocks an electron out of a bond.',
          'That electron is a **free electron**. It is negative and it wanders through the crystal.',
          'The empty place it left in the bond is a **hole**. It acts as a positive charge.'
        ],
        note: 'One broken bond always gives **one electron and one hole**. They are made in pairs.' },

      { t: 'play', title: 'How can an empty place move?', widget: 'holeHop',
        predict: { q: 'Bond electrons next to the hole hop into it. They hop to the **left**. Which way does the hole move?',
          options: ['Left, with the electrons', 'Right, the opposite way', 'It stays where it is'], correct: 1,
          why: 'Each time an electron hops left into the gap, the gap appears one place to the right.' },
        look: ['A missing negative charge moving right acts exactly like a **positive charge moving right**.', 'The hole moves **with** the electric field. Electrons move against it.'] },

      { t: 'check', ref: 'Tutorial 1 · Q3', q: 'Holes in semiconductors are:',
        options: ['Gaps in the lattice where an atom is missing', 'Positive carriers that can move freely through the lattice at 300 K', 'Protons in the nucleus'], correct: 1,
        why: 'A hole is a missing **electron** in a bond. Every atom is still there, and protons never leave the nucleus.' },

      { t: 'check', src: 'Slides 1: 25, 42, 43', q: 'In the Bohr picture of a Si atom, a hole is a missing electron from which shell?',
        options: ['The innermost shell, next to the nucleus', 'The outer shell: the 4 valence electrons that make the bonds', 'Any shell at all'], correct: 1,
        why: 'Only the **valence** (outer) electrons take part in bonds, so only they can leave a hole. A hole has no meaning in a lone atom: it only exists in a **lattice**.' },

      { t: 'eq', title: 'Pure silicon: electrons = holes', given: true, tex: 'n = p = n_i = 1.45\\times10^{10}\\ \\text{cm}^{-3}',
        terms: [['n', 'free electrons in each cm³'], ['p', 'holes in each cm³'], ['n_i', 'the value of both in pure (**intrinsic**) silicon at 300 K']],
        use: 'the silicon has no doping, or a question says "intrinsic".',
        note: 'It sounds huge. But 1 cm³ of silicon has about $5\\times10^{22}$ atoms, so almost every bond is still whole.\n\nHotter silicon has a bigger $n_i$.' },

      { t: 'draw', ref: 'Tutorial 1 · Q1', prompt: 'Sketch a 2D lattice of 9 Si atoms with their outer electrons at 0 K. Then show how it changes at 300 K.',
        hint: 'A 3 by 3 grid. Two electrons on every bond. Then break one bond.',
        fig: function () { return K.pair(SSD.figs.lattice({ title: 'At 0 K', w: 330, h: 300 }), SSD.figs.lattice({ title: 'At 300 K', broken: [[1, 1, 'h']], free: [[214, 112]], w: 330, h: 300 })); },
        marks: ['9 atoms in a grid, each joined to its neighbours', '2 electrons drawn on every bond', 'At 0 K: no free electrons and no holes', 'At 300 K: one bond broken, with a **hole** marked in it', 'At 300 K: one **free electron** drawn loose, away from any bond'],
        trap: 'Drawing a free electron but forgetting the hole. They always come together.' },

      { t: 'say', prompt: 'Explain why pure silicon is an insulator at 0 K but conducts a little at 300 K.',
        chain: ['At 0 K every outer electron is locked in a covalent bond.', 'So there are no free carriers, and no current can flow.', 'At 300 K heat breaks a few bonds.', 'Each broken bond gives one free electron and one hole.', 'Both can move, so a small current can flow.'],
        model: 'At 0 K all valence electrons are held in covalent bonds, so there are no free carriers and silicon is an insulator. At 300 K thermal energy breaks some bonds. Each broken bond creates a free electron and a hole. Both are mobile carriers, so the silicon can conduct.',
        keywords: ['covalent bond', 'thermal energy', 'free electron', 'hole', 'in pairs', 'carriers'] },

      { t: 'check', src: 'Slides 1: 36, 37', q: 'You heat a metal wire and a piece of pure silicon. What happens to their resistance?',
        options: ['Both go up', 'Metal goes up, silicon goes down', 'Both go down'], correct: 1,
        why: 'In a metal the number of free carriers hardly depends on temperature, and its resistance rises. In silicon heat breaks more bonds, so there are **more carriers** and the resistance falls.' },

      { t: 'recap', points: [
        'Silicon: 4 outer electrons, 4 bonds, 2 electrons per bond.',
        'Heat breaks bonds. One broken bond = **one free electron + one hole**.',
        'A hole is a missing bond electron. It moves like a **positive** charge.',
        'Pure silicon: $n = p = n_i$. Hotter means bigger $n_i$.',
        'Good devices need a **crystalline** (perfectly periodic) lattice.'
      ], next: 'Pure silicon has very few carriers. Next you add them on purpose: **doping**.' }
    ]
  });

  SSD.lesson({
    id: '1.2', title: 'Doping: n-type and p-type', time: 35,
    src: 'Slides 1: 49 to 75 · Reader 2.2', tut: 'Tutorial 1: Q2, Q4, Q5',
    goals: [
      'Draw P and B atoms in the lattice and show the carrier and the fixed ion',
      'Name the four charges in doped silicon',
      'Write $n \\times p = n_i^2$ and charge neutrality from memory',
      'Find $n$ and $p$ from the doping, and say when the shortcut fails',
      'Sketch $n$ against temperature: freeze-out, extrinsic, intrinsic'
    ],
    need: 'Lesson 1.1',
    cards: [
      { t: 'see', title: 'Phosphorus gives a free electron', fig: 's1a_dopeP', src: 'Slides 1: 50 to 53, 62',
        steps: [
          '**Doping** means swapping a few Si atoms for a different atom. Here: phosphorus (P). It has **5** outer electrons.',
          '4 of them make the 4 bonds. The 5th has no bond to go into. It is **spare** and only weakly held.',
          'At room temperature the spare electron leaves: a **free electron**. P has lost one electron, so it is now a **fixed + ion** ($P^+$). No hole is made.'
        ],
        note: 'P **donates** an electron, so it is called a **donor**. Silicon with donors is **n-type**. Donor density: $N_D$.' },

      { t: 'see', title: 'Boron gives a hole', fig: 's1a_dopeB', src: 'Slides 1: 53, 60 to 65',
        steps: [
          'Now swap in boron (B). It has only **3** outer electrons.',
          'It can fill only 3 of its 4 bonds. The 4th bond is one electron short: a **hole**.',
          'A neighbour bond electron hops in, so the hole moves away and is free. B has gained one electron, so it is now a **fixed − ion** ($B^-$). No free electron is made.'
        ],
        note: 'B **accepts** an electron, so it is called an **acceptor**. Silicon with acceptors is **p-type**. Acceptor density: $N_A$.' },

      { t: 'draw', ref: 'Tutorial 1 · Q2', prompt: 'Repeat the lattice sketch of Q1 (T > 0 K), but for (i) p-type Si and (ii) n-type Si.',
        hint: 'Same 3 by 3 grid as Q1. Swap one Si for B (p-type) or P (n-type). P: 5 outer electrons. B: 3.',
        fig: 's1a_q2',
        marks: ['p-type: one Si swapped for **B**, marked', 'p-type: one bond around B is missing an electron: a **hole** drawn', 'n-type: one Si swapped for **P**, marked', 'n-type: one **extra electron** drawn loose beside P', 'Every other bond still has 2 electrons'],
        trap: 'Swapping the two: boron gives holes (p-type), phosphorus gives electrons (n-type). P has 5 electrons, one more than Si.' },

      { t: 'see', title: 'The four charges in doped silicon', fig: 's1a_charges', src: 'Slides 1: 56, 63 to 65',
        steps: [
          'Two charges **move**: free electrons ($n$, negative) and holes ($p$, positive). They carry current.',
          'Two charges are **fixed**: donor ions $N_D^+$ (positive) and acceptor ions $N_A^-$ (negative). They are locked in the lattice, so they **cannot carry current**.',
          'The silicon as a whole has no net charge. So the + charges must balance the − charges: **charge neutrality**.'
        ] },

      { t: 'say', prompt: 'Explain how adding phosphorus to silicon makes it n-type. What is left behind?',
        chain: ['P has 5 valence electrons, Si has 4.', 'P replaces a Si atom; 4 electrons form the 4 covalent bonds.', 'The 5th electron is weakly bound and is freed by thermal energy.', 'So each P atom gives one free electron, and no hole.', 'The P atom is left as a fixed positive ion, $P^+$, which cannot carry current.'],
        model: 'Phosphorus has five valence electrons. When it replaces a Si atom, four of them form covalent bonds with the neighbours and the fifth is only weakly bound. At room temperature it is freed, so each P atom donates one free electron without creating a hole. The P atom becomes a fixed positive ion. Electrons are then the majority carrier, so the silicon is n-type.',
        keywords: ['five valence electrons', 'donor', 'free electron', 'ionised', 'fixed positive ion', 'majority carrier'] },

      { t: 'eq', title: 'Law of mass action', given: false, tex: 'n \\times p = n_i^{2}', fig: 's1a_genrec', src: 'Slides 1: 55, 67',
        terms: [['n', 'free electrons per cm³'], ['p', 'holes per cm³'], ['n_i^{2}', '$(1.45\\times10^{10})^2 = 2.1\\times10^{20}\\ \\text{cm}^{-6}$ at 300 K']],
        use: 'you know one of $n$ or $p$ and need the other. True for **any** doping, in equilibrium.',
        note: 'Bonds break at a rate set by temperature only. Electrons and holes meet and cancel at a rate $\\propto n \\times p$. Balance fixes the product.\n\n**Learn it.** It is not on the formula sheet.' },

      { t: 'eq', title: 'Charge neutrality', given: false, tex: '-n + p + N_D^{+} - N_A^{-} = 0', src: 'Slides 1: 56, 67',
        terms: [['n', 'free electrons (−, move)'], ['p', 'holes (+, move)'], ['N_D^{+}', 'ionised donors (+, fixed)'], ['N_A^{-}', 'ionised acceptors (−, fixed)']],
        use: 'you need a second equation with mass action to find $n$ and $p$. At room temperature every dopant is ionised, so $N_D^+ = N_D$ and $N_A^- = N_A$.',
        note: 'Same thing, in words: **all + charges = all − charges**, or $p + N_D = n + N_A$. **Learn it.**' },

      { t: 'play', title: 'Dope it and watch both carriers', widget: 's1a_doping',
        predict: { q: 'You add 1000 times more phosphorus. The electrons go up 1000 times. What do the holes do?',
          options: ['Stay the same', 'Go up 1000 times too', 'Go down 1000 times'], correct: 2,
          why: '$n \\times p$ is fixed. If $n$ is 1000 times bigger, $p$ must be 1000 times smaller. The extra electrons fill holes.' },
        look: ['On a log scale the two bars are **mirror images** about the $n_i$ line.', 'The **majority** bar sits at the doping. The **minority** bar drops as the doping rises.', 'Switch to boron: the bars swap colours. Same pattern.'] },

      { t: 'eq', title: 'The shortcut: majority and minority', given: false, fig: 's1a_subscript', src: 'Slides 1: 57, 72, 73 · Reader eq. 5 to 8',
        tex: '\\begin{aligned} &\\text{n-type:} && n_n = N_D, && p_n = \\dfrac{n_i^{2}}{N_D} \\\\[6pt] &\\text{p-type:} && p_p = N_A, && n_p = \\dfrac{n_i^{2}}{N_A} \\end{aligned}',
        terms: [['n_n,\\ p_p', '**majority** carriers: the many ones. They equal the doping.'], ['p_n,\\ n_p', '**minority** carriers: the few ones. $n_i^2$ ÷ the doping.'], ['N_D,\\ N_A', 'donor and acceptor doping, cm⁻³']],
        use: 'the doping is much bigger than $n_i$ (normal doping, $10^{15}$ to $10^{19}\\ \\text{cm}^{-3}$, at room temperature).',
        note: '**Pattern:** majority = doping. Minority = $n_i^2$ ÷ doping.\n\nYou will use this at the start of almost every later question.' },

      { t: 'tut', ref: 'Tutorial 1 · Q4', q: 'Give the law of mass action formulae (know by heart) and the expression for charge neutrality (know by heart) and derive the expressions for the electron and hole concentration in p-type Si.',
        steps: [
          { h: 'Write the two laws', b: '$$n \\times p = n_i^{2}$$\n\n$$e\\left(-n + p + N_D^{+} - N_A^{-}\\right) = 0$$' },
          { h: 'Make it p-type', b: 'p-type: $N_A \\gg N_D \\approx 0$. Drop $N_D^+$:\n\n$$-n + p - N_A^{-} \\approx 0$$' },
          { h: 'Swap n for p', b: 'Mass action gives $n = n_i^2/p$. Put it in:\n\n$$-\\dfrac{n_i^{2}}{p} + p - N_A^{-} \\approx 0$$\n\nMultiply by $p$:\n\n$$p^{2} - N_A^{-}\\,p - n_i^{2} \\approx 0$$' },
          { h: 'Solve the quadratic', b: 'A density cannot be negative, so take the + root:\n\n$$p = \\dfrac{N_A^{-} + \\sqrt{(N_A^{-})^{2} + 4n_i^{2}}}{2} = \\dfrac{N_A^{-} + N_A^{-}\\sqrt{1 + 4n_i^{2}/(N_A^{-})^{2}}}{2}$$' },
          { h: 'Use $N_A \\gg n_i$', b: 'Normal doping is $10^{15}$ to $10^{20}\\ \\text{cm}^{-3}$, far above $n_i$. So $4n_i^2/N_A^2 \\approx 0$ and the square root becomes 1:\n\n$$p \\approx \\dfrac{N_A + N_A}{2} = N_A$$' },
          { h: 'Get n from mass action', b: '$$n = \\dfrac{n_i^{2}}{p} = \\dfrac{n_i^{2}}{N_A}$$' }
        ],
        ans: '$n \\times p = n_i^2$; $-n + p + N_D^+ - N_A^- = 0$. For p-type Si: $p \\approx N_A$ and $n = n_i^{2}/N_A$.' },

      { t: 'tut', ref: 'Tutorial 1 · Q5', q: 'Calculate the concentration of holes and electrons (at room temperature) for: i) intrinsic silicon, ii) boron doped silicon: [B] = $10^{19}\\ \\text{cm}^{-3}$, iii) phosphorous doped silicon: [P] = $10^{24}\\ \\text{m}^{-3}$. You can use appropriate approximations.',
        steps: [
          { h: 'i) Intrinsic', b: 'No doping. Read $n_i$ from the constants table:\n\n$$n = p = n_i = 1.45\\times10^{10}\\ \\text{cm}^{-3}$$' },
          { h: 'ii) Boron: which type?', b: 'B has 3 outer electrons: an **acceptor**, so **p-type**. $N_A = 10^{19}\\ \\text{cm}^{-3}$.' },
          { h: 'ii) Boron: majority, then minority', b: '$$p_p = N_A = 10^{19}\\ \\text{cm}^{-3}$$\n\n$$n_p = \\dfrac{n_i^{2}}{N_A} = \\dfrac{(1.45\\times10^{10})^{2}}{10^{19}} = 21\\ \\text{cm}^{-3}$$' },
          { h: 'iii) Phosphorus: fix the units first', b: 'Given in m⁻³. 1 m³ = $10^{6}$ cm³, so divide by $10^{6}$:\n\n$$N_D = \\dfrac{10^{24}}{10^{6}} = 10^{18}\\ \\text{cm}^{-3}$$\n\nP has 5 outer electrons: a **donor**, so **n-type**.' },
          { h: 'iii) Phosphorus: majority, then minority', b: '$$n_n = N_D = 10^{18}\\ \\text{cm}^{-3}$$\n\n$$p_n = \\dfrac{n_i^{2}}{N_D} = \\dfrac{2.1\\times10^{20}}{10^{18}} = 210\\ \\text{cm}^{-3}$$' }
        ],
        ans: 'i) $n = p = 1.45\\times10^{10}\\ \\text{cm}^{-3}$. ii) $p = 10^{19}\\ \\text{cm}^{-3}$, $n = 21\\ \\text{cm}^{-3}$. iii) $n = 10^{18}\\ \\text{cm}^{-3}$, $p = 210\\ \\text{cm}^{-3}$.' },

      { t: 'see', title: 'When does the shortcut break?', fig: 's1a_breakdown', src: 'Slide 1: 74',
        steps: [
          'n-type silicon. The grey line marks doping equal to $n_i$.',
          'Dashed lines: the shortcut, $n = N_D$ and $p = n_i^2/N_D$.',
          'Solid lines: the exact answer from the quadratic. At low doping $n$ and $p$ both stay near $n_i$, so $n = N_D$ is **wrong**.',
          'Once $N_D$ is about 10 times $n_i$ or more, solid and dashed lines meet. Real devices are doped far above that.'
        ],
        note: 'The shortcut **needs** doping ≫ $n_i$. It fails for very light doping, or when heat makes $n_i$ big.' },

      { t: 'check', src: 'Slide 1: 58', fig: 's1a_comp',
        q: 'p-type Si with $N_A = 10^{16}\\ \\text{cm}^{-3}$. One region is doped again with $N_D = 10^{18}\\ \\text{cm}^{-3}$ to make it n-type. What is the electron concentration there?',
        options: ['$10^{18}\\ \\text{cm}^{-3}$ exactly', '$9.9\\times10^{17}\\ \\text{cm}^{-3}$', '$10^{16}\\ \\text{cm}^{-3}$', '$2.1\\times10^{4}\\ \\text{cm}^{-3}$'], correct: 1,
        why: 'This is **compensation**. Donor electrons first fill the acceptor holes. Only the leftover donors give free electrons: $n \\approx N_D - N_A$. Here that is almost $10^{18}$, because $N_D \\gg N_A$.' },

      { t: 'see', title: 'Temperature changes the story', fig: 's1a_tempPlot', src: 'Reader Fig. 6',
        steps: [
          'n-type Si with $N_D = 10^{15}\\ \\text{cm}^{-3}$. Room temperature is marked.',
          '**Freeze-out** (very cold): donors keep their spare electron, so $n < N_D$. **Extrinsic** (the wide middle): every donor is ionised, so $n = N_D$. This is where devices work.',
          '**Intrinsic** (very hot): so many bonds break that $n_i > N_D$. Now $n \\approx n_i$ and the doping no longer matters.'
        ],
        note: 'The reader plots the same curve against $1000/T$, so it is drawn mirrored there: hot on the left.' },

      { t: 'draw', prompt: 'Sketch the free electron density of n-type Si against temperature. Name the three regions and say what sets $n$ in each.',
        hint: 'Rise, flat, rise. The flat part is at $N_D$.',
        fig: function () { return SSD.figs.s1a_tempPlot(); },
        marks: ['Axes: $n$ (log) up, $T$ across', 'Low T: steep rise, labelled **freeze-out** (donors not ionised)', 'Middle: flat at $n = N_D$, labelled **extrinsic**', 'High T: rises again, labelled **intrinsic** ($n_i > N_D$)', 'Room temperature (300 K) marked on the flat part'],
        trap: 'Drawing $n$ rising all the way. In the middle it is flat: all donors are already ionised and $n_i$ is still tiny.' },

      { t: 'say', prompt: 'Explain why adding donors to silicon lowers the hole concentration.',
        chain: ['Donors add free electrons, so $n$ goes up.', 'More electrons means more chances for an electron to meet a hole.', 'So recombination speeds up while generation (set by temperature) stays the same.', 'Holes fall until the rates balance again.', 'In equilibrium $n \\times p = n_i^2$, so $p = n_i^2/N_D$.'],
        model: 'Each donor gives a free electron, so the electron density rises to about $N_D$. Generation depends only on temperature, but recombination is proportional to $n \\times p$. With many more electrons, holes recombine faster until generation and recombination balance again. So in equilibrium $n \\times p = n_i^2$ and the hole density falls to $p = n_i^2/N_D$.',
        keywords: ['law of mass action', 'recombination', 'generation', 'equilibrium', 'majority', 'minority'] },

      { t: 'recap', points: [
        'P (5 electrons) = **donor** → free electron + fixed $P^+$. n-type. B (3 electrons) = **acceptor** → hole + fixed $B^-$. p-type.',
        'Four charges: $n$, $p$ move; $N_D^+$, $N_A^-$ are **fixed** and carry no current.',
        'Two laws to learn: $n \\times p = n_i^2$ and $-n + p + N_D^+ - N_A^- = 0$.',
        '**Pattern:** majority = doping, minority = $n_i^2$ ÷ doping. Needs doping ≫ $n_i$. Convert m⁻³ to cm⁻³ first.',
        'n against T: freeze-out, extrinsic ($n = N_D$), intrinsic ($n = n_i$).'
      ], next: 'More carriers means a better conductor. Next: how those carriers **drift** in a field, and the resistance that follows.' }
    ]
  });


  SSD.lesson({
    id: '1.3', title: 'Drift: mobility, conductivity, resistance', time: 35,
    src: 'Slides 1: 76 to 95 · Reader 2.3.1', tut: 'Tutorial 1: Q6, Q7',
    goals: [
      'Explain thermal motion, scattering and drift with a picture',
      'Use $v = \\mu \\mathcal{E}$ and say why $\\mu$ falls with doping',
      'Show that electron and hole drift currents add',
      'Calculate $\\sigma$, $\\rho$ and $R$ for a doped bar'
    ],
    need: 'Lesson 1.2', rules: [7],
    cards: [
      { t: 'see', title: 'Random motion, then drift', fig: 's1a_walkPair', src: 'Slides 1: 78 to 80',
        steps: [
          'No voltage. Heat makes every carrier fly about fast in random directions. It keeps hitting the lattice (grey dots): **scattering**. On average it goes nowhere, so **no current**.',
          'Apply a voltage: now there is an **electric field**. Each flight bends a little the same way. The carrier still zig-zags, but slowly **drifts**. This drift is the current.'
        ],
        note: 'An electron drifts **against** the field. A hole drifts **with** it.' },

      { t: 'play', title: 'Push a carrier with a field', widget: 's1a_walk',
        predict: { q: 'The field points to the right. Which way does an electron drift?',
          options: ['Right, with the field', 'Left, against the field', 'Nowhere: the motion is random'], correct: 1,
          why: 'The force on a charge $q$ is $q\\mathcal{E}$. An electron has $q = -e$, so the force points against the field.' },
        look: ['Field off: the path ends up back near the start.', 'Same random path each time. The field only bends it, more for a stronger field.', 'Switch to a hole: it drifts the other way, **with** the field.'] },

      { t: 'see', title: 'Speed up, crash, repeat', fig: 's1a_sawtooth', src: 'Slides 1: 81 to 83 · Reader eq. 10 to 12',
        steps: [
          'Between collisions the field speeds the carrier up: $m\\,\\dfrac{dv}{dt} = q\\mathcal{E}$.',
          'At a collision it loses that velocity. Collisions come on average every $\\tau$ seconds: $\\dfrac{dv}{dt} = -\\dfrac{v}{\\tau}$.',
          'On average, gain + loss = 0: $\\dfrac{q\\mathcal{E}}{m} - \\dfrac{v}{\\tau} = 0$. So $v = \\dfrac{q\\tau}{m}\\,\\mathcal{E}$. The factor $\\dfrac{q\\tau}{m}$ is the **mobility** $\\mu$.'
        ] },

      { t: 'eq', title: 'Mobility', given: false, tex: '\\mu = \\dfrac{e\\,\\tau}{m}', src: 'Slides 1: 83, 84',
        terms: [['\\mu', '**mobility**: how easily a carrier moves, cm²/(V s). Always positive.'], ['\\tau', 'average time between collisions (s)'], ['m', 'the carrier mass in the crystal: $m = m_0 \\times m^*$ (effective mass)'], ['e', '$1.6\\times10^{-19}$ C']],
        use: 'explaining what changes the mobility: longer time between collisions or a lighter carrier means a bigger $\\mu$.' },

      { t: 'eq', title: 'Drift velocity', given: false, tex: 'v_n = -\\mu_n\\,\\mathcal{E} \\qquad v_p = +\\mu_p\\,\\mathcal{E}', src: 'Slides 1: 84 to 86 · Reader eq. 14',
        terms: [['v_n,\\ v_p', 'drift velocity of electrons, holes (cm/s)'], ['\\mu_n,\\ \\mu_p', 'electron, hole mobility (cm²/(V s))'], ['\\mathcal{E}', 'electric field (V/cm)']],
        use: 'the field is low (the normal case). The minus sign says electrons move against the field.',
        note: 'The slides write both as $v = \\mp\\mu\\mathcal{E}$: $-$ for electrons, $+$ for holes.' },

      { t: 'see', title: 'Only valid at low field', fig: 's1a_vsat', src: 'Slides 1: 84, 85 · Reader Fig. 9',
        steps: [
          'Low field: $v$ grows in a straight line with $\\mathcal{E}$. The slope is the mobility $\\mu$.',
          'High field: the carriers scatter so much that $v$ stops growing. It **saturates** (about $10^{7}$ cm/s in Si). Then $v = \\mu\\mathcal{E}$ no longer works.'
        ] },

      { t: 'see', title: 'Mobility falls with doping', fig: 's1a_mob', src: 'Tutorial 1 Fig. 1 · Reader Fig. 10',
        steps: [
          'Electrons: about 1400 cm²/(V s) in pure Si. Flat at first, then it **falls** as the doping rises.',
          'Holes: the same shape, but always **lower** than electrons. Holes have a larger effective mass.',
          'Why it falls: dopant ions break the regular lattice. More doping, more scattering, shorter $\\tau$, so smaller $\\mu = e\\tau/m$.'
        ] },

      { t: 'say', ref: 'Tutorial 1 · Q6', prompt: 'The mobility of electrons and holes in Si is different and depends on the doping concentration. Give the reason why the mobility depends on doping concentration.',
        chain: ['Mobility is $\\mu = e\\tau/m$.', '$\\tau$ is the average time between scattering events.', 'Carriers scatter off the lattice; a perfect, periodic lattice gives a certain $\\tau$.', 'Dopant atoms are foreign atoms that disturb this periodicity.', 'So more doping means more scattering and a shorter $\\tau$.', 'So the mobility falls as the doping rises.'],
        model: 'The mobility is $\\mu = e\\tau/m$, where $\\tau$ is the average time between scattering events. Carriers scatter as they move through the lattice. Dopant atoms are foreign atoms that disrupt the periodicity of the lattice, so they increase the number of scattering events and decrease $\\tau$. Therefore the mobility decreases as the doping concentration increases.',
        keywords: ['$\\mu = e\\tau/m$', 'scattering', 'time between collisions', 'periodic lattice', 'dopant atoms', 'mobility decreases'] },

      { t: 'check', q: 'Use the graph. The electron doping goes from $10^{16}$ to $10^{18}\\ \\text{cm}^{-3}$. What happens to the electron mobility?', fig: 's1a_mob',
        options: ['It rises, from about 300 to about 1200', 'It falls, from about 1200 to about 300', 'It stays at about 1400'], correct: 1,
        why: 'More dopant ions to scatter off. The answer sheet reads $\\mu_n \\approx 300$ and $\\mu_p \\approx 150\\ \\text{cm}^2/(\\text{V s})$ at $10^{18}\\ \\text{cm}^{-3}$.' },

      { t: 'see', title: 'Opposite ways, same current', fig: 's1a_driftJ', src: 'Slides 1: 86 to 88, 94, 95',
        steps: [
          'A field points right through the silicon.',
          'Holes drift **right**, with the field. Positive charge moving right is a current to the right: $J_p$.',
          'Electrons drift **left**, against the field. **Negative** charge moving left is also a current to the **right**: $J_n$.',
          'Both currents point the same way, so they **add**: $J_{tot} = J_n + J_p$.'
        ] },

      { t: 'eq', title: 'Drift current and conductivity', given: false, rules: [7], src: 'Slides 1: 87 to 89 · Reader eq. 15, 16',
        tex: 'J_{tot} = J_n + J_p = e\\,(n\\,\\mu_n + p\\,\\mu_p)\\,\\mathcal{E} = \\sigma\\,\\mathcal{E}',
        terms: [['J', 'current density: current per area (A/cm²)'], ['n,\\ p', 'electron, hole concentration (cm⁻³)'], ['\\sigma', '**conductivity**: $\\sigma = e(n\\mu_n + p\\mu_p)$, unit $(\\Omega\\,\\text{cm})^{-1}$']],
        use: 'you need the drift current or the conductivity. **In words:** charge × how many × how easily they move, for each carrier, then add.',
        note: 'The formula sheet hides it inside $J_n = e\\mu_n n\\mathcal{E} + eD_n\\,\\dfrac{dn}{dx}$: the first term is drift.\n\nDoped Si: the minority term is tiny, so only the **majority** carrier counts (Rule 7: majority carriers drift).' },

      { t: 'eq', title: 'Resistivity and resistance', given: false, fig: 's1a_bar', src: 'Slide 1: 89',
        tex: '\\rho = \\dfrac{1}{\\sigma} \\qquad\\qquad R = \\dfrac{\\rho\\,L}{A} = \\dfrac{L}{\\sigma\\,A}',
        terms: [['\\rho', 'resistivity, $\\Omega$ cm'], ['L', 'length **along** the current (cm)'], ['A', 'area the current goes **through** (cm²). For a bar: $A = W \\times t$']],
        use: 'you have $\\sigma$ and the shape of a piece of silicon. **Convert every length to cm first.**',
        note: '$1\\ \\mu\\text{m} = 10^{-4}$ cm. $1$ nm $= 10^{-7}$ cm. $1$ m $= 100$ cm.' },

      { t: 'tut', ref: 'Tutorial 1 · Q7', fig: function () { return K.pair(SSD.figs.s1a_mob(), SSD.figs.s1a_bar()); },
        q: 'Figure 1 gives the carrier mobility as a function of doping. Four Si resistors have the geometry of figure 2: $W = 1\\ \\mu\\text{m}$, $t = 500$ nm, $L = 5\\times10^{-6}$ m. Only the doping differs (homogeneous):\n\n- Sample 1: no doping\n- Sample 2: $N_A = 10^{15}\\ \\text{cm}^{-3}$\n- Sample 3: $N_A = 10^{16}\\ \\text{cm}^{-3}$\n- Sample 4: $N_D = 10^{16}\\ \\text{cm}^{-3}$\n\ni) Calculate the electrical conductivity $\\sigma$ at room temperature of the four samples. ii) Calculate their resistance. (The effective mass in Si is 0.26 for electrons and 0.36 for holes; $m_0 = 5.11\\times10^{-31}$ kg.)',
        steps: [
          { h: 'Pick the formula', b: '$$\\sigma = e\\,(n\\,\\mu_n + p\\,\\mu_p)$$\n\nIntrinsic: keep both terms. Doped: keep only the majority term. The effective masses are not needed: the mobilities come from the graph.' },
          { h: 'Read the mobilities', fig: function () { return SSD.figs.s1a_mob({ read: true }); }, b: 'Undoped and $10^{15}$: $\\mu_n \\approx 1400$, $\\mu_p \\approx 500$. At $10^{16}$: $\\mu_n \\approx 1200$, $\\mu_p \\approx 400\\ \\text{cm}^2/(\\text{V s})$. These are the answer sheet values.' },
          { h: 'Sample 1: intrinsic, $n = p = n_i$', b: '$$\\sigma_n = 1.6\\times10^{-19}\\times1400\\times1.45\\times10^{10} = 3.25\\times10^{-6}$$\n\n$$\\sigma_p = 1.6\\times10^{-19}\\times500\\times1.45\\times10^{10} = 1.16\\times10^{-6}$$\n\n$$\\sigma_1 = 4.41\\times10^{-6}\\ (\\Omega\\,\\text{cm})^{-1}$$' },
          { h: 'Samples 2 and 3: p-type, $p = N_A$', b: '$$\\sigma_2 \\approx e\\,\\mu_p\\,p = 1.6\\times10^{-19}\\times500\\times10^{15} = 8\\times10^{-2}\\ (\\Omega\\,\\text{cm})^{-1}$$\n\n$$\\sigma_3 \\approx 1.6\\times10^{-19}\\times400\\times10^{16} = 0.64\\ (\\Omega\\,\\text{cm})^{-1}$$' },
          { h: 'Sample 4: n-type, $n = N_D$', b: '$$\\sigma_4 \\approx e\\,\\mu_n\\,n = 1.6\\times10^{-19}\\times1200\\times10^{16} = 1.92\\ (\\Omega\\,\\text{cm})^{-1}$$\n\nSamples 3 and 4 have the same doping. 4 wins: electrons are more mobile. So $\\sigma_1 < \\sigma_2 < \\sigma_3 < \\sigma_4$.' },
          { h: 'Lengths in cm', b: '$W = 10^{-4}$ cm, $t = 5\\times10^{-5}$ cm, $L = 5\\times10^{-4}$ cm.\n\n$$R = \\dfrac{L}{\\sigma\\,t\\,W} = \\dfrac{1}{\\sigma}\\times\\dfrac{5\\times10^{-4}}{5\\times10^{-5}\\times10^{-4}} = \\dfrac{10^{5}}{\\sigma}$$' },
          { h: 'Divide 10⁵ by each σ', b: '$$R_1 = \\dfrac{10^{5}}{4.41\\times10^{-6}} = 2.3\\times10^{10}\\ \\Omega \\qquad R_2 = \\dfrac{10^{5}}{0.08} = 1.25\\times10^{6}\\ \\Omega$$\n\n$$R_3 = \\dfrac{10^{5}}{0.64} = 1.6\\times10^{5}\\ \\Omega \\qquad R_4 = \\dfrac{10^{5}}{1.92} = 5.2\\times10^{4}\\ \\Omega$$\n\nThe answer sheet rounds these to $2\\times10^{10}$, $10^{6}$, $1.6\\times10^{5}$ and $5\\times10^{4}\\ \\Omega$.' }
        ],
        ans: '$\\sigma = 4.41\\times10^{-6}$, $0.08$, $0.64$, $1.92\\ (\\Omega\\,\\text{cm})^{-1}$. Answer sheet (rounded): $R \\approx 2\\times10^{10}$, $10^{6}$, $1.6\\times10^{5}$, $5\\times10^{4}\\ \\Omega$. Not rounded: $2.3\\times10^{10}$, $1.25\\times10^{6}$, $1.6\\times10^{5}$, $5.2\\times10^{4}\\ \\Omega$. Both are right.' },

      { t: 'draw', prompt: 'A piece of Si has a field pointing to the right. Draw some electrons and holes. Show their drift velocities, then the directions of $J_n$, $J_p$ and $J_{tot}$.',
        hint: 'Holes with the field, electrons against it. Then think about which way each **charge** flows.',
        fig: 's1a_driftJ',
        marks: ['Field arrow drawn and labelled', 'Holes: velocity **with** the field, $v_p = +\\mu_p\\mathcal{E}$', 'Electrons: velocity **against** the field, $v_n = -\\mu_n\\mathcal{E}$', '$J_n$ and $J_p$ **both** point along the field', '$J_{tot} = J_n + J_p$, longer than each'],
        trap: 'Drawing $J_n$ to the left because the electrons go left. Current is the flow of **positive** charge.' },

      { t: 'say', prompt: 'Electrons and holes drift in opposite directions in a field. Explain why their currents add instead of cancelling.',
        chain: ['Holes are positive; they drift with the field.', 'So the hole current points along the field.', 'Electrons are negative; they drift against the field.', 'Negative charge moving one way is current the other way.', 'So the electron current also points along the field, and the two add: $J = e(n\\mu_n + p\\mu_p)\\mathcal{E}$.'],
        model: 'Holes carry positive charge and drift in the direction of the field, so their current is along the field. Electrons carry negative charge and drift against the field. A negative charge moving against the field is a current in the direction of the field. So both currents point the same way and add: $J_{tot} = J_n + J_p = e(n\\mu_n + p\\mu_p)\\mathcal{E}$.',
        keywords: ['drift', 'positive charge', 'negative charge', 'same direction', '$J_{tot} = J_n + J_p$'] },

      { t: 'check', fig: 's1a_iv2', src: 'Slide 1: 75 · Reader Fig. 7',
        q: 'Two Si resistors have the same shape but different doping. Their I-V lines are shown. Which one has the higher doping?',
        options: ['$R_1$', '$R_2$', 'You cannot tell from this'], correct: 1,
        why: '$R_2$ gives more current for the same voltage, so it has a lower resistance. Lower $R$ means higher $\\sigma$, so **more carriers**, so more doping.' },

      { t: 'recap', points: [
        'No field: fast random motion, no net movement. Field: a slow **drift** on top.',
        '$v = \\mu\\mathcal{E}$ at low field. $\\mu = e\\tau/m$. Electrons are faster than holes.',
        '**Doping lowers mobility** (more scattering, shorter $\\tau$).',
        'Electrons and holes drift opposite ways but their currents **add**: $\\sigma = e(n\\mu_n + p\\mu_p)$.',
        '$\\rho = 1/\\sigma$, $R = \\rho L/A$. Lengths in cm first.'
      ], next: 'Drift needs a field. Next: carriers also move with **no** field at all, from where there are many to where there are few: **diffusion**.' }
    ]
  });


  SSD.lesson({
    id: '1.4', title: 'Diffusion and the total current', time: 30,
    src: 'Slides 1: 96 to 103 · Reader 2.3.2', tut: 'Tutorial 1: Q8',
    goals: [
      'Explain diffusion as many → few, with a picture',
      'Get the sign of a diffusion current right for electrons and for holes',
      'Write the total current: drift + diffusion for each carrier',
      'Use the Einstein relation $D = (kT/e)\\,\\mu$'
    ],
    need: 'Lesson 1.3', rules: [7],
    cards: [
      { t: 'see', title: 'Many → few', fig: 's1a_diffuse', src: 'Slides 1: 96, 97, 101 · Reader 2.3.2',
        steps: [
          'Put extra carriers on one side. Now there are **many** on the left and **few** on the right.',
          'Every carrier moves at random. At any line, half go left and half go right. More start on the left, so **more cross to the right**.',
          'Draw the concentration against $x$. It slopes down. The **slope** $dn/dx$ is the **gradient**.',
          'Result: a net flow from many to few: **diffusion**. No field is needed. A steeper slope gives a bigger flow (Fick\'s first law).'
        ],
        note: 'Diffusion depends on the **slope** of the concentration, not on its size.' },

      { t: 'play', title: 'Tilt the profile', widget: 's1a_diffW',
        predict: { q: 'Electrons: many on the left, few on the right. They diffuse to the right. Which way does the electron **current** point?',
          options: ['Right, with the electrons', 'Left, against the electrons', 'There is no current without a field'], correct: 1,
          why: 'Electrons are negative. Negative charge flowing right is a current to the **left**.' },
        look: ['The flux always runs from the tall piles to the short piles: **many → few**.', 'Holes: current and flux point the same way.', 'Electrons: current points **opposite** to the flux. This is the sign trap.', 'Flat profile: no slope, no diffusion.'] },

      { t: 'see', title: 'The sign trap, in one picture', fig: 's1a_diffSigns', src: 'Slides 1: 102, 103',
        steps: [
          'Holes, slope down to the right: $dp/dx < 0$. Holes flow right. They are +, so $J_p$ points right. The formula has a minus: $J_p = -eD_p\\,dp/dx$, which is **positive**.',
          'Electrons, same slope: $dn/dx < 0$. Electrons flow right. They are −, so $J_n$ points **left**. The formula has no minus: $J_n = +eD_n\\,dn/dx$, which is **negative**.'
        ],
        note: '**Pattern.** Holes: minus sign, current points towards **few**. Electrons: plus sign, current points towards **many**.' },

      { t: 'eq', title: 'Diffusion current', given: true, src: 'Slide 1: 102 · Reader eq. 17, 18',
        tex: 'J_n = +e\\,D_n\\,\\dfrac{dn}{dx} \\qquad\\qquad J_p = -e\\,D_p\\,\\dfrac{dp}{dx}',
        terms: [['D_n,\\ D_p', '**diffusion constant** of electrons, holes (cm²/s)'], ['\\dfrac{dn}{dx},\\ \\dfrac{dp}{dx}', 'the slope of the concentration (cm⁻⁴)'], ['e', '$1.6\\times10^{-19}$ C']],
        use: 'the concentration changes with position. For a straight line, slope = (end − start) ÷ length.',
        note: 'On the formula sheet as the second term of the drift-diffusion equations.' },

      { t: 'check', fig: 's1a_hotprobe', src: 'Slide 1: 98',
        q: 'Hot probe experiment: one probe on n-Si is hot, the other cold. No battery. Does the meter show a current?',
        options: ['No: there is no voltage source, so no current', 'Yes: heat makes a carrier gradient, so carriers diffuse from hot to cold', 'Only if the silicon is p-type'], correct: 1,
        why: 'Near the hot probe carriers move faster and spread away. They **diffuse** from hot to cold, so a current flows with no battery: $I \\neq 0$.' },

      { t: 'tut', ref: 'Tutorial 1 · Q8', q: 'Assume that, in an n-Si layer at T = 300 K, the electron concentration varies linearly from $10^{18}\\ \\text{cm}^{-3}$ to $7\\times10^{17}\\ \\text{cm}^{-3}$ over a distance of 0.10 cm. Calculate the diffusion current density if the electron diffusion coefficient is $50\\ \\text{cm}^2/\\text{s}$.',
        steps: [
          { h: 'Which formula', b: 'Electrons, diffusion only:\n\n$$J_n(x) = e\\,D_n\\,\\dfrac{dn(x)}{dx}$$' },
          { h: 'The slope of a straight line', b: 'A straight line: slope = change in $n$ ÷ distance.\n\n$$\\dfrac{dn}{dx} = \\dfrac{10^{18} - 7\\times10^{17}}{0.1} = 3\\times10^{18}\\ \\text{cm}^{-4}$$' },
          { h: 'Put the numbers in', b: '$$J_n = 1.6\\times10^{-19}\\times50\\times\\dfrac{10^{18} - 7\\times10^{17}}{0.1}$$\n\n$$J_n = 24\\ \\text{A cm}^{-2}$$\n\nThis is the answer sheet line.' },
          { h: 'Which way? (extra)', b: 'The question only asks for the size. Electrons diffuse towards the low-$n$ end. They carry negative charge, so the current points the other way, towards the high-$n$ end.' }
        ],
        ans: '$J_n = 24\\ \\text{A cm}^{-2}$' },

      { t: 'see', title: 'Total current = drift + diffusion', fig: 's1a_total', src: 'Slide 1: 103',
        steps: [
          'A field points right. Drift: holes go with it, electrons against it. **Both drift currents point along the field.**',
          'Both $n(x)$ and $p(x)$ slope down. Both carriers diffuse right. Hole diffusion current: right. Electron diffusion current: **left**.',
          'Each carrier current is its drift part plus its diffusion part. Then add the two carriers.'
        ] },

      { t: 'eq', title: 'Drift-diffusion equations', given: true, src: 'Slide 1: 103 · formula sheet',
        tex: '\\begin{aligned} J_n(x) &= e\\,\\mu_n\\,n(x)\\,\\mathcal{E}(x) + e\\,D_n\\,\\dfrac{dn(x)}{dx} \\\\[4pt] J_p(x) &= e\\,\\mu_p\\,p(x)\\,\\mathcal{E}(x) - e\\,D_p\\,\\dfrac{dp(x)}{dx} \\\\[4pt] J_{tot} &= J_n + J_p \\end{aligned}',
        terms: [['e\\mu n\\mathcal{E}', '**drift** part: needs a field, grows with the concentration'], ['eD\\,dn/dx', '**diffusion** part: needs a slope in the concentration']],
        use: 'any current question. Cross out the parts that are zero: no field, no drift; flat concentration, no diffusion.',
        note: 'The signs: drift is + for both. Diffusion is + for electrons, − for holes.' },

      { t: 'eq', title: 'Einstein relation', given: true, src: 'Reader eq. 19 · formula sheet',
        tex: '\\dfrac{D}{\\mu} = \\dfrac{kT}{e} = 0.026\\ \\text{V at 300 K}',
        terms: [['D', 'diffusion constant (cm²/s)'], ['\\mu', 'mobility of the same carrier (cm²/(V s))'], ['kT/e', 'thermal voltage $V_T$']],
        use: 'you know a mobility and need the diffusion constant, or the other way round. Example: $\\mu_n = 1400$ gives $D_n = 0.026\\times1400 = 36\\ \\text{cm}^2/\\text{s}$.',
        note: 'Same scattering slows both drift and diffusion, so $D$ and $\\mu$ go up and down together.' },

      { t: 'draw', prompt: 'A field points right. Both $n(x)$ and $p(x)$ fall from left to right. Draw the four current parts as arrows: $J_n$ drift, $J_p$ drift, $J_n$ diffusion, $J_p$ diffusion.',
        hint: 'Drift: both along the field. Diffusion: carriers go many → few; then flip the arrow for electrons.',
        fig: 's1a_total',
        marks: ['$J_n$ drift → (along the field)', '$J_p$ drift → (along the field)', '$J_p$ diffusion → (holes flow downhill, current the same way)', '$J_n$ diffusion ← (electrons flow right, current left)', 'Formulas written beside each with the right sign'],
        trap: 'Drawing the electron diffusion current the same way as the electron flow.' },

      { t: 'say', prompt: 'The same falling profile is given for electrons and for holes. Explain why their diffusion currents point in opposite directions.',
        chain: ['Both carriers diffuse from high to low concentration.', 'So both fluxes point the same way, down the slope.', 'Holes are positive, so the hole current points with the hole flux.', 'Electrons are negative, so the electron current points against the electron flux.', 'That is why the formulas differ in sign: $J_p = -eD_p\\,dp/dx$, $J_n = +eD_n\\,dn/dx$.'],
        model: 'Both electrons and holes diffuse from regions of high concentration to regions of low concentration, so both fluxes point down the concentration gradient. Holes are positive, so the hole diffusion current is in the direction of the hole flux, $J_p = -eD_p\\,dp/dx$. Electrons are negative, so the electron current is opposite to the electron flux, $J_n = +eD_n\\,dn/dx$. Therefore for the same gradient the two currents point in opposite directions.',
        keywords: ['concentration gradient', 'flux', 'high to low', 'positive / negative charge', 'opposite direction'] },

      { t: 'recap', points: [
        'Diffusion: carriers spread from **many to few**. It needs a **slope**, not a field.',
        'Holes: $J_p = -eD_p\\,dp/dx$, current points towards few. Electrons: $J_n = +eD_n\\,dn/dx$, current points towards **many**.',
        'Total current for each carrier = drift + diffusion (formula sheet). Then $J_{tot} = J_n + J_p$.',
        'Einstein: $D = 0.026 \\times \\mu$ at 300 K.'
      ], next: 'Next: where do the slopes come from? Injected minority carriers and uneven doping, and the **straight-line profile** that drives every diode and transistor.' }
    ]
  });


  SSD.lesson({
    id: '1.5', title: 'Carrier profiles and the transport equations', time: 40,
    src: 'Slides 1: 104 to 122 · Reader 2.4, 2.5', tut: 'Tutorial 1: Q9',
    goals: [
      'Say which carriers drift and which diffuse (Rule 7)',
      'Draw the straight-line minority profile in a short semiconductor',
      'Find the current from the slope of that line',
      'Explain and calculate the internal field of non-uniform doping',
      'List the full set of transport equations'
    ],
    need: 'Lessons 1.2 to 1.4', rules: [7],
    cards: [
      { t: 'see', title: 'Who drifts, who diffuses', fig: 's1a_who', rules: [7], src: 'Slides 1: 104 to 108, 116',
        steps: [
          'n-Si. The **majority** electrons are huge in number and spread evenly: $n_n \\approx N_D$. A field acting on this huge number gives a big **drift** current.',
          'Inject some holes. The **minority** holes are few, so their drift is negligible. But their concentration has a **slope**, so they **diffuse**.'
        ],
        note: '**Rule 7:** majority carriers drift, minority carriers diffuse. The diffusion current is set by the **slope of the minority line**.' },

      { t: 'say', rules: [7], prompt: 'In a semiconductor device, explain why drift current is usually carried by majority carriers and diffusion current by minority carriers.',
        chain: ['Drift current is $e\\mu n\\mathcal{E}$: it grows with the carrier **concentration**.', 'Majority carriers have a huge concentration, so they carry the drift current.', 'Diffusion current is $eD\\,dn/dx$: it depends on the **gradient**, not the size.', 'Injected excess carriers change the minority concentration a lot, so the minority profile has the slope.', 'So minority carriers carry the diffusion current.'],
        model: 'Drift current is proportional to the carrier concentration, $J = e\\mu n\\mathcal{E}$, so it is dominated by the majority carriers, whose concentration is far larger. Diffusion current is proportional to the concentration gradient, not to its absolute value. Excess carriers make a large relative change in the minority concentration, so the gradient appears in the minority carriers. Therefore diffusion current is in general carried by minority carriers.',
        keywords: ['drift', 'concentration', 'majority carriers', 'diffusion', 'gradient', 'minority carriers'] },

      { t: 'check', src: 'Slide 1: 121',
        q: 'Homogeneously doped p-Si with an external bias. Which current is the most important?',
        options: ['Hole drift', 'Hole diffusion', 'Electron drift', 'Electron diffusion'], correct: 0,
        why: 'Uniform doping: no slope, so no diffusion. The bias gives a field. Holes are the majority in p-Si, so **hole drift** wins: $e\\mu_p p\\mathcal{E}$.' },

      { t: 'see', title: 'Injecting minority carriers', fig: 's1a_inject', src: 'Slides 1: 97, 99, 100',
        steps: [
          'n-Si in equilibrium: a few holes everywhere, $p_{n0} = n_i^2/N_D$.',
          'Inject extra holes at $x = 0$. These **excess** holes $\\delta p$ diffuse to the right: $p(x) = p_0 + \\delta p(x)$. A one-off injection spreads out until it is flat again.',
          'Keep injecting at $x = 0$ and **collect** at $x = L$. The profile then stays fixed in time: **steady state**. A steady current flows.'
        ] },

      { t: 'see', title: 'Finding p(x): count holes in a slice', fig: 's1a_slice', src: 'Slides 1: 109 to 112 · Reader 2.4',
        steps: [
          'Take a thin slice from $x$ to $x + \\Delta x$. Hole current flows in on the left and out on the right.',
          'If more flows in than out, holes build up: $\\dfrac{dp}{dt} = -\\dfrac{1}{e}\\,\\dfrac{dJ_p}{dx}$.',
          'Put in the diffusion current $J_p = -eD_p\\,dp/dx$. Only the excess part changes with $x$, so: $\\dfrac{d\\,\\delta p}{dt} = D_p\\,\\dfrac{d^{2}\\delta p}{dx^{2}}$.'
        ] },

      { t: 'eq', title: 'Continuity equation (short material)', given: false, src: 'Slides 1: 112, 113',
        tex: '\\dfrac{d\\,\\delta p}{dt} = D_p\\,\\dfrac{d^{2}\\delta p}{dx^{2}} \\qquad\\qquad \\dfrac{d\\,\\delta n}{dt} = D_n\\,\\dfrac{d^{2}\\delta n}{dx^{2}}',
        terms: [['\\delta p,\\ \\delta n', '**excess** minority carriers (above equilibrium)'], ['D_p,\\ D_n', 'diffusion constants'], ['L_p,\\ L_n', '**diffusion length**: how far a minority carrier travels on average before it **recombines** with a majority carrier']],
        use: 'the device is **short**: $L_{device} \\leq L_p$ (holes) or $L_n$ (electrons). Then carriers cross before they recombine, so recombination is ignored.',
        note: 'If the device is longer, carriers recombine on the way. This module only uses short layers.' },

      { t: 'see', title: 'Short semiconductor: a straight line', fig: 's1a_short', rules: [7], src: 'Slide 1: 114',
        steps: [
          'Recipe. Axes: $p$ up, $x$ across. Draw the equilibrium level $p_0$ dashed. Mark $x = 0$ and $x = L$.',
          'Steady state: $d\\delta p/dt = 0$, so $d^{2}\\delta p/dx^{2} = 0$. Integrate twice: $\\delta p = Cx + D$. A **straight line**. Draw it from $p_0 + \\Delta p$ at $x = 0$ down to $p_0$ at $x = L$.',
          'Mark the excess $\\Delta p$ at $x = 0$. The line is $p(x) = p_0 + \\Delta p\\,(1 - x/L)$.',
          'Constant slope $-\\Delta p/L$, so the diffusion current is the **same everywhere**: $J_p = eD_p\\,\\Delta p/L$. **Rule 7:** current = slope of the minority line.'
        ],
        note: 'This straight line is the **foundation** of the diode and the BJT. You will draw it again and again.' },

      { t: 'play', title: 'Steeper line, bigger current', widget: 's1a_shortW',
        predict: { q: 'You keep the injected $\\Delta p$ the same but make the layer half as long. What happens to the hole current?',
          options: ['It halves', 'It stays the same', 'It doubles'], correct: 2,
          why: '$J_p = eD_p\\,\\Delta p/L$. Half the length means twice the slope, so twice the current.' },
        look: ['Raise $\\Delta p$: the line gets steeper, more current.', 'Shorten $L$: the line gets steeper, more current.', 'The line always ends at $p_0$ at $x = L$.'] },

      { t: 'draw', rules: [7], prompt: 'A short n-type layer of length $L$. Holes are injected at $x = 0$ and collected at $x = L$. Sketch $p(x)$ and write the hole current.',
        hint: 'Equilibrium level first, then a straight line.',
        fig: 's1a_short',
        marks: ['Dashed equilibrium level $p_0 = n_i^2/N_D$', 'Straight line from $p_0 + \\Delta p$ at $x = 0$', 'Line reaches $p_0$ at $x = L$', '$\\Delta p$ marked at $x = 0$', '$J_p = eD_p\\,\\Delta p/L$, the same at every $x$'],
        trap: 'Drawing a curve (exponential). In a **short** layer there is no recombination, so the line is straight.' },

      { t: 'eq', title: 'Poisson equation', given: true, src: 'Slide 1: 117 · Reader 2.5.3',
        tex: '\\varepsilon\\,\\dfrac{d\\mathcal{E}(x)}{dx} = \\rho(x) = e\\left(-n(x) + p(x) + N_D^{+}(x) - N_A^{-}(x)\\right)',
        terms: [['\\varepsilon', 'permittivity: $\\varepsilon_{Si}\\,\\varepsilon_0$ (F/cm)'], ['\\rho(x)', 'charge per volume (C/cm³): the four charges from lesson 1.2'], ['\\mathcal{E}(x)', 'electric field (V/cm)']],
        use: 'you need the field from the charges. Where there is net charge, the field changes. Where the charges balance, the field is flat.',
        note: 'It is Gauss\'s law for a thin slab: field out minus field in = charge inside ÷ $\\varepsilon$. On the formula sheet as $d\\mathcal{E}/dx = \\rho/\\varepsilon$.' },

      { t: 'see', title: 'Uneven doping makes its own field', fig: 's1a_nonuni', src: 'Tutorial 1 Q9 · Reader 2.5',
        steps: [
          'n-Si where the doping falls with $x$. In equilibrium $n(x) \\approx N(x)$, so $n$ falls too.',
          'A slope in $n$ means electrons **diffuse** to the right.',
          'But with no bias there is no current: $J_n = 0$. So an electron **drift** to the left must cancel the diffusion exactly.',
          'Electrons drift against the field. So the internal field must point to the **right**. It is built by the fixed donor ions left behind.'
        ] },

      { t: 'draw', ref: 'Tutorial 1 · Q9 (i)', _sid: '1.5d1k23fy7', prompt: 'The doping in n-type Si is not homogeneous but varies slowly. The Si sample has a length of **0.039 cm**. The doping is $$N(x) = 10^{17} - 2.5\\times10^{18}\\,x$$ ($N$ in $\\text{cm}^{-3}$, the slope in $\\text{cm}^{-4}$, $x$ in cm.)\n\n(i) Sketch the variation of the concentrations of electrons and holes in this layer when no bias is applied.',
        hint: 'Majority follows the doping: $n_n(x) \\approx N(x)$. Minority = $n_i^2$ ÷ doping: $p_n(x) \\approx n_i^2/N(x)$.',
        fig: 's1a_q9',
        marks: ['$n_n(x) \\approx N(x)$: a straight line falling from $10^{17}$ at $x = 0$ to $2.5\\times10^{15}\\ \\text{cm}^{-3}$ at 0.039 cm', '$p_n(x) \\approx n_i^2/N(x) = n_i^2/(10^{17} - 2.5\\times10^{18}\\,x)$: starts small (about $2\\times10^{3}\\ \\text{cm}^{-3}$)', '$p_n(x)$ rises slowly, then shoots up near the end (about $8\\times10^{4}\\ \\text{cm}^{-3}$ at 0.039 cm)', 'Two different scales, with an arrow from each curve to its own axis ($p_n$ is tiny compared with $n_n$)'],
        trap: 'Drawing $p_n$ as a straight rising line. It is $n_i^2/N(x)$, so it curves up sharply where $N$ gets small.\n\n**Note from the answer sheet:** if the layer were 0.04 cm long, $N(x) \\to 0$ at the end. Then $n_n \\to n_i$ and $p_n \\to n_i$: with no doping, both become the intrinsic concentration.' },

      { t: 'tut', ref: 'Tutorial 1 · Q9 (ii)', q: 'Derive the expression for the internal electric field. Eliminate all material parameters so that the equation is only a function of constants and $x$.',
        steps: [
          { h: 'No bias: no current', b: 'Open circuit, equilibrium, so the electron current is zero:\n\n$$J_n = e\\mu_n n(x)\\mathcal{E}(x) + eD_n\\,\\dfrac{dn(x)}{dx} = 0$$' },
          { h: 'Make the field the subject', b: '$$\\mathcal{E}(x) = -\\dfrac{D_n}{\\mu_n}\\,\\dfrac{1}{n(x)}\\,\\dfrac{dn(x)}{dx}$$' },
          { h: 'Remove D and μ with Einstein', b: '$D_n/\\mu_n = kT/e$:\n\n$$\\mathcal{E}(x) = -\\dfrac{kT}{e}\\,\\dfrac{1}{n(x)}\\,\\dfrac{dn(x)}{dx}$$' },
          { h: 'Put in n(x) and its slope', b: '$n(x) = N(x) = 10^{17} - 2.5\\times10^{18}x$, so $dn/dx = -2.5\\times10^{18}\\ \\text{cm}^{-4}$:\n\n$$\\mathcal{E}(x) = 0.026\\times\\dfrac{2.5\\times10^{18}}{10^{17} - 2.5\\times10^{18}\\,x} = \\dfrac{0.065}{0.1 - 2.5\\,x}\\ \\text{V/cm}$$' },
          { h: 'Sanity check', b: 'At $x = 0$: $\\mathcal{E} = 0.65$ V/cm. At $x = 0.02$ cm: 1.3 V/cm. Positive everywhere, and it grows where the doping gets small.' }
        ],
        ans: '$\\mathcal{E}(x) = -\\dfrac{kT}{e}\\,\\dfrac{1}{n}\\,\\dfrac{dn}{dx} = \\dfrac{0.065}{0.1 - 2.5\\,x}$ V/cm ($x$ in cm), pointing in $+x$.' },

      { t: 'draw', ref: 'Tutorial 1 · Q9 (iii)', prompt: 'Draw the direction of the internal electric field in the sample of Q9.',
        hint: 'Start from the electron diffusion. What drift is needed to cancel it?',
        fig: 's1a_nonuni',
        marks: ['$n(x)$ drawn falling with $x$', 'Electron **diffusion** arrow to the right (+x)', 'Electron **drift** needed to the left', 'Field arrow to the **right** (opposite to the electron drift)'],
        trap: 'Pointing the field along the electron drift. Electrons drift **against** the field.' },

      { t: 'say', prompt: 'Explain why a non-uniformly doped semiconductor has an internal electric field, even with no voltage applied.',
        chain: ['Uneven doping gives an uneven majority concentration.', 'So majority carriers diffuse from high to low concentration.', 'With no bias, no net current can flow.', 'So a drift current must cancel the diffusion current.', 'Drift needs a field, so an internal field forms (set by the fixed ionised dopants left behind).'],
        model: 'With non-uniform doping the majority carrier concentration varies with position, so carriers diffuse from high to low concentration. In equilibrium with no bias, the net current must be zero. Therefore an equal and opposite drift current must flow, which requires an electric field. This internal field is set up by the uncovered ionised dopant atoms and is given by $\\mathcal{E} = -(kT/e)(1/n)(dn/dx)$.',
        keywords: ['non-uniform doping', 'diffusion', 'no net current', 'drift', 'internal field', 'ionised dopants'] },

      { t: 'text', title: 'All the transport equations on one page', src: 'Slide 1: 118, 119 · Reader 2.5',
        body: '**Equilibrium** (no bias, $J = 0$). n-Si: $n_n \\approx N_D$, $p_n \\approx n_i^2/N_D$. p-Si: $p_p \\approx N_A$, $n_p \\approx n_i^2/N_A$.\n\n**Low injection** (excess ≪ majority). Majority unchanged. Minority gets an excess:\n\n$$p_n(x) \\approx \\dfrac{n_i^2}{N_D(x)} + \\delta p_n(x) \\qquad n_p(x) \\approx \\dfrac{n_i^2}{N_A(x)} + \\delta n_p(x)$$\n\n**Short layer** (straight line):\n\n$$\\delta p_n(x) = -\\dfrac{\\Delta p_n}{L}\\,x + \\Delta p_n$$\n\n**Currents:** the drift-diffusion equations (lesson 1.4).\n\n**Field:** Poisson, $\\varepsilon\\,d\\mathcal{E}/dx = e(-n + p + N_D^+ - N_A^-)$. Field and potential: $\\mathcal{E} = -dV/dx$. Electron energy: $E = -eV$.',
        after: '$\\delta p_n$ = excess holes in n-Si. $\\delta n_p$ = excess electrons in p-Si. All of these are solved together, using the approximations above.' },

      { t: 'check', src: 'Slide 1: 120',
        q: 'With injection, $n_n \\approx N_D$ but $p_n = n_i^2/N_D + \\delta p_n$. Do these equations still obey charge neutrality?',
        options: ['Yes, exactly', 'No: the excess minority carriers are not balanced by extra majority carriers', 'Only in p-type silicon'], correct: 1,
        why: 'We kept $n_n = N_D$ but added $\\delta p_n$. Nothing balances that extra charge. The error is small because $\\delta p_n \\ll n_n$ (low injection).' },

      { t: 'recap', points: [
        '**Rule 7:** majority carriers drift (big concentration), minority carriers diffuse (they carry the slope).',
        'Injected excess: $p(x) = p_0 + \\delta p(x)$. Continuity: $d\\delta p/dt = D_p\\,d^2\\delta p/dx^2$ in **short** layers.',
        'Steady state, short layer: **straight line** from $p_0 + \\Delta p$ to $p_0$. Current $J_p = eD_p\\,\\Delta p/L$.',
        'Uneven doping in equilibrium: diffusion is cancelled by drift, so $\\mathcal{E} = -(kT/e)(1/n)(dn/dx)$.',
        'Poisson links field and charge: $\\varepsilon\\,d\\mathcal{E}/dx = \\rho$.'
      ], next: 'Transport equations are not enough to explain LEDs and junctions. Next: the **energy** of electrons and holes: **energy bands**.' }
    ]
  });

})();
