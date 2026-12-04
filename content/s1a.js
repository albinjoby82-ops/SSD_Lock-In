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

      { t: 'recap', points: [
        'Silicon: 4 outer electrons, 4 bonds, 2 electrons per bond.',
        'Heat breaks bonds. One broken bond = **one free electron + one hole**.',
        'A hole is a missing bond electron. It moves like a **positive** charge.',
        'Pure silicon: $n = p = n_i$. Hotter means bigger $n_i$.'
      ], next: 'Pure silicon has very few carriers. Next you add them on purpose: **doping**.' }
    ]
  });

})();
