/* Stage 2, first half: lessons 2.1 to 2.4. One recipe draws every junction. */
(function () {

  SSD.lesson({
    id: '2.1', title: 'Two materials touch: the contact recipe', time: 35,
    src: 'Slides 2: 1 to 6 · Reader 2.9 (p 34 to 35), 3.1 (p 37)', tut: 'Tutorial 2: Q1 to Q4',
    goals: [
      'Draw two materials against the vacuum level, with $\\chi$ and $\\phi$',
      'Explain why electrons flow from the higher $E_F$ to the lower $E_F$, and when they stop',
      'Explain why the bands bend at the junction',
      'Draw any junction with no voltage using the 4-step recipe'
    ],
    need: 'Lessons 1.7 and 1.8 ($n = N_C e^{-(E_C-E_F)/kT}$, vacuum level)', rules: [1, 2, 3, 4],
    cards: [
      { t: 'see', title: 'The vacuum level: one ruler for every material', fig: 's2a_vac', rules: [1], src: 'Reader p 34, p 37 fig 1',
        steps: [
          '$E_{vac}$ is the energy of an electron that has **just escaped** the material. It is the same for every material, so it is the shared ruler.',
          'Electron affinity $\\chi$: from $E_{vac}$ down to $E_C$. It is **fixed** for a material.',
          'Work function $\\phi$: from $E_{vac}$ down to $E_F$. Doping moves $E_F$, so $\\phi$ **changes with doping**.'
        ],
        note: 'To put two materials on one diagram, line them up by $E_{vac}$.' },

      { t: 'eq', title: 'Work function from the doping', given: false, tex: '\\phi = \\chi + (E_C - E_F)',
        terms: [['\\phi', 'work function: $E_{vac}$ to $E_F$, in eV'], ['\\chi', 'electron affinity: $E_{vac}$ to $E_C$ (Si: 4.05 eV)'], ['E_C - E_F', 'how far $E_F$ sits below $E_C$, from the doping']],
        use: 'a question gives the doping and asks for $\\phi$, or asks you to draw against $E_{vac}$.',
        note: 'Get $E_C - E_F$ from the given $n = N_C\\,e^{-(E_C-E_F)/kT}$:\n\n$$E_C - E_F = kT\\ln\\!\\left(\\dfrac{N_C}{n}\\right)$$\n\nn-type: $n = N_D$. p-type: $n = n_i^{2}/N_A$.' },

      { t: 'tut', ref: 'Tutorial 2 · Q1', q: 'The electron affinity of Si is $\\chi = 4.05$ eV. The material is doped with P to a concentration of $N_D = 3\\times10^{17}\\ \\text{cm}^{-3}$. Plot the energy band diagram, $E_C$, $E_V$, $E_F$, $\\chi$ and $\\phi$ with respect to the vacuum level, $E_{vac}$. Note that $\\phi$ is the workfunction.',
        steps: [
          { h: 'Electrons from the doping', b: 'P is a donor, and all donors are ionised:\n\n$$n = N_D = 3\\times10^{17}\\ \\text{cm}^{-3}$$' },
          { h: 'Where $E_F$ sits', b: '$$E_C - E_F = kT\\ln\\!\\left(\\dfrac{N_C}{N_D}\\right) = 0.026\\ln\\!\\left(\\dfrac{3.2\\times10^{19}}{3\\times10^{17}}\\right)$$\n\n$$E_C - E_F = 0.12\\ \\text{eV}$$' },
          { h: 'Work function', b: '$$\\phi = \\chi + (E_C - E_F) = 4.05 + 0.12 = 4.17\\ \\text{eV}$$' },
          { h: 'Where $E_V$ sits', b: '$E_V$ is $E_G = 1.12$ eV below $E_C$. So it is $\\chi + E_G = 5.17$ eV below $E_{vac}$ (the official answer calls this IE, the ionisation energy).' },
          { h: 'Plot it', b: 'Top line $E_{vac}$. Arrows down: $\\chi$ to $E_C$, $\\phi$ to $E_F$.', fig: { f: 's2a_vac', o: { nums: true } } }
        ],
        ans: '$E_C - E_F = 0.12$ eV, $\\phi = 4.17$ eV, $\\chi = 4.05$ eV. $E_V$ is 5.17 eV below $E_{vac}$.' },

      { t: 'tut', ref: 'Tutorial 2 · Q2', q: 'Draw the energy band diagram of an n-Si and p-Si material on the same energy-distance axes system before the materials are in contact. The doping densities in the respective materials are: $N_D = 3\\times10^{17}\\ \\text{cm}^{-3}$ and $N_A = 5\\times10^{16}\\ \\text{cm}^{-3}$.',
        steps: [
          { h: 'n-Si: already done', b: 'From Q1: $E_C - E_F = 0.12$ eV and $\\phi_n = 4.17$ eV.' },
          { h: 'p-Si: electrons from mass action', b: '$p = N_A$, so $n = n_i^{2}/N_A$.\n\n$$E_C - E_F = kT\\ln\\!\\left(\\dfrac{N_C N_A}{n_i^{2}}\\right) = 0.026\\ln\\!\\left(\\dfrac{3.2\\times10^{19}\\times5\\times10^{16}}{(1.45\\times10^{10})^{2}}\\right)$$\n\n$$E_C - E_F = 0.95\\ \\text{eV}$$\n\nSo $E_F$ is $1.12 - 0.95 = 0.17$ eV above $E_V$.' },
          { h: 'p-Si work function', b: '$$\\phi_p = 4.05 + 0.95 = 5.0\\ \\text{eV}$$' },
          { h: 'Draw', b: 'One $E_{vac}$ line across the top. Both are Si, so $E_C$ and $E_V$ line up. Only $E_F$ differs.', fig: { f: 's2a_before', o: { nums: true } } }
        ],
        ans: 'n-Si: $E_F$ 0.12 eV below $E_C$, $\\phi_n = 4.17$ eV. p-Si: $E_F$ 0.95 eV below $E_C$ (0.17 eV above $E_V$), $\\phi_p = 5.0$ eV.' },

      { t: 'play', title: 'Touch them: who gives electrons to whom?', widget: 's2a_fill', src: 'Slide 2: 6 · Reader fig 22',
        intro: 'One electron per level. $E_F$ is the top of the filled levels.',
        predict: { q: 'The two materials touch. Which way do electrons move?', options: ['From material 1 (low $E_F$) to material 2', 'From material 2 (high $E_F$) to material 1', 'Nowhere: they are different materials'], correct: 1,
          why: 'Electrons take the **lowest empty** levels they can reach. Material 2 has filled levels above empty levels of material 1.' },
        look: ['Each move: $E_{F1}$ goes **up** and $E_{F2}$ comes **down**.', 'The flow stops when the two $E_F$ are **level**.'] },

      { t: 'draw', ref: 'Tutorial 2 · Q3', prompt: 'Two separate materials have filled and empty levels set by $E_{F1}$ and $E_{F2}$ (below). Re-draw the filled and empty levels when they are brought into contact.',
        given: { f: 's2a_levels', o: { k: 0, arrow: false } }, fig: { f: 's2a_levels', o: { k: 2 } },
        hint: 'Electrons move from the higher $E_F$ to the lower $E_F$. When do they stop?',
        marks: ['Material 1 has **more** filled levels than before', 'Material 2 has **fewer** filled levels', 'Total number of electrons unchanged', '$E_{F1}$ moved up, $E_{F2}$ moved down, and they are now **level**'],
        trap: 'Moving electrons from material 1 up into material 2. Electrons only drop into **lower** empty levels, so they go from the higher $E_F$ to the lower one.' },

      { t: 'see', title: 'Why the bands bend', fig: 's2a_charge', rules: [4], src: 'Reader p 35, p 37',
        steps: [
          'n-Si has a high $E_F$ (many electrons). p-Si has a low $E_F$.',
          'They touch. Electrons **diffuse** from n to p: high $E_F$ to low.',
          'Each electron that leaves uncovers a fixed **+ ion** on the n side. The p side gains **−** charge.',
          'Charge makes an **electric field**, from + to −. It pushes electrons back. Flow stops when $E_F$ is level.',
          'A field is a slope (Rule 4). The negative p side is uphill for electrons, so its **bands go up**.'
        ] },

      { t: 'check', q: 'n-Si with $\\phi_n = 4.17$ eV touches p-Si with $\\phi_p = 5.0$ eV. Which way do electrons flow at first?',
        options: ['From the n-Si to the p-Si', 'From the p-Si to the n-Si', 'No flow: both are silicon'], correct: 0,
        why: 'Smaller $\\phi$ means $E_F$ sits **higher** (closer to $E_{vac}$). Electrons flow from higher $E_F$ to lower $E_F$: n to p.' },

      { t: 'see', title: 'THE RECIPE: draw any junction with no voltage', fig: 's2a_recipe', rules: [2, 3, 1],
        steps: [
          '**Step 1.** Rule 2: no voltage, so draw $E_F$ as **one flat line** right across.',
          '**Step 2.** Rule 3: far from the join, each side looks as it did alone. n: $E_C$ just above $E_F$. p: $E_V$ just below $E_F$ (Rule 1).',
          '**Step 3.** Join $E_C$ to $E_C$ and $E_V$ to $E_V$ with a **smooth S bend**, only near the join.',
          '**Step 4.** Label the step. Far away $E_{vac}$ is $\\phi$ above $E_F$ on each side, so $E_{vac}$ (and $E_C$ with it) steps by $eV_0 = \\phi_p - \\phi_n$, the **work function difference**.'
        ],
        note: 'Same 4 steps for metal on silicon (Lesson 2.2) and every pn junction (Lesson 2.3).' },

      { t: 'play', title: 'Change the doping, then touch', widget: 's2a_join',
        predict: { q: 'You dope the p side **more** heavily. What happens to the step $eV_0$ after contact?', options: ['It gets bigger', 'It gets smaller', 'It stays the same'], correct: 0,
          why: 'More acceptors push the p-side $E_F$ down towards $E_V$. So $\\phi_p$ grows, and $\\phi_p - \\phi_n$ grows.' },
        look: ['With "In contact" off: two different $E_F$. With it on: one flat $E_F$ and a step.', 'Heavier doping on **either** side makes the step bigger.'] },

      { t: 'draw', ref: 'Tutorial 2 · Q4', prompt: 'Draw the energy band diagram of the materials in Q2 ($N_D = 3\\times10^{17}$, $N_A = 5\\times10^{16}\\ \\text{cm}^{-3}$) when they are in contact. Put the n-Si on the left.',
        hint: 'Use the recipe. Q2 gave you $E_C - E_F$ on each side and both work functions.',
        fig: { f: 's2a_recipe', o: { nums: true, steps: false } },
        marks: ['$E_F$ one flat line across both sides', 'n side far away: $E_C$ 0.12 eV above $E_F$', 'p side far away: $E_V$ 0.17 eV below $E_F$', 'p-side bands **higher**, joined by a smooth bend only near the junction', 'Step labelled $eV_0 = \\phi_p - \\phi_n = 5.0 - 4.17 = 0.83$ eV', 'Gap $E_G$ the same on both sides'],
        trap: 'Drawing two $E_F$ lines at different heights. With no voltage there is only **one** $E_F$.' },

      { t: 'draw', prompt: 'Now the other way round: p-Si on the **left**, n-Si on the right, no voltage. Draw it with the recipe and label the step.',
        hint: 'Same 4 steps. Which side is high now?',
        fig: { f: 's2a_recipe', o: { flip: true, steps: false } },
        marks: ['$E_F$ drawn first, flat', 'p side (left): $E_V$ just below $E_F$', 'n side (right): $E_C$ just above $E_F$', 'Bands bend **down** from left to right', 'Step $eV_0$ labelled'],
        trap: 'Copying the picture instead of the rule. The **p side is always the high side**, wherever it is drawn.' },

      { t: 'say', prompt: 'Explain why the Fermi level is constant across a junction with no external bias.',
        chain: ['Electrons fill the lowest empty levels they can reach.', 'If $E_F$ is higher on one side, its filled levels face empty lower levels on the other side.', 'So electrons diffuse from the higher $E_F$ to the lower $E_F$.', 'This raises the low $E_F$ and lowers the high $E_F$.', 'Diffusion stops only when the two Fermi levels are aligned.'],
        model: 'When the two materials touch, electrons diffuse from the material with the higher Fermi level to the material with the lower Fermi level, to occupy the lowest available states. This continues until the Fermi levels are aligned. If they were not aligned there would be further diffusion. So with no external bias, $E_F$ is constant throughout the structure.',
        keywords: ['diffusion', 'higher Fermi level', 'lowest available states', 'aligned', 'no external bias'] },

      { t: 'say', prompt: 'Explain why the energy bands bend when n-Si and p-Si are brought into contact.',
        chain: ['Electrons diffuse from the n side to the p side.', 'The n side is left with positive ions, the p side gains negative charge.', 'This charge creates an internal electric field across the junction.', 'The field pushes electrons back, so drift cancels diffusion and the net current is zero.', 'An electric field is a slope in the bands, so the bands bend near the junction.'],
        model: 'On contact, electrons diffuse from the n side, with the higher Fermi level, to the p side. This leaves positive charge on the n side and negative charge on the p side, which creates an internal electric field. The field opposes the diffusion until the net current is zero. Because there is an electric field, the energy bands have a gradient across the junction: the p-side bands sit higher by the work function difference.',
        keywords: ['diffusion', 'charge', 'internal electric field', 'net current zero', 'gradient', 'work function difference'] },

      { t: 'recap', points: [
        'Line materials up by $E_{vac}$. $\\chi$ is fixed, $\\phi = \\chi + (E_C - E_F)$ changes with doping.',
        'On contact, electrons flow from the **higher** $E_F$ to the **lower** $E_F$ until they are level.',
        'The charge left behind makes an internal **field**, and a field bends the bands.',
        'The recipe: **(1)** flat $E_F$, **(2)** far sides as before, **(3)** smooth S bend, **(4)** step $= \\phi_p - \\phi_n$.'
      ], fig: { f: 's2a_recipe', o: { steps: false } }, next: 'Lesson 2.3 uses this recipe on the pn junction and finds the step from the doping: $V_0$.' }
    ]
  });


  SSD.lesson({
    id: '2.3', title: 'The pn junction with no voltage', time: 40,
    src: 'Slides 2: 6 to 24 · Reader 3.2.1 to 3.2.3 (p 41 to 45)', tut: 'Tutorial 2: Q5',
    goals: [
      'Explain how diffusion builds the depletion region and the internal field',
      'Draw the pn junction band diagram at zero bias with $E_F$, $E_i$, the depletion region and $eV_0$',
      'Name majority and minority carriers on each side ($p_p$, $n_n$, $n_{p0}$, $p_{n0}$)',
      'Calculate the built-in voltage $V_0$ from the doping'
    ],
    need: 'Lesson 2.1 (the contact recipe)', rules: [1, 2, 3, 4, 6],
    cards: [
      { t: 'see', title: 'Building the junction', fig: 's2a_form', rules: [4], src: 'Slides 2: 7 to 12 · Reader p 42',
        steps: [
          'p-Si next to n-Si. Many holes on the left, many electrons on the right: **large carrier gradients**.',
          'A gradient means **diffusion**: holes diffuse p → n, electrons diffuse n → p.',
          'Near the join the free carriers are gone. The fixed dopant **ions** stay: $N_A^-$ on the p side, $N_D^+$ on the n side. This strip is the **depletion region**.',
          'The fixed + and − charge make an **internal field**, from + (n side) to − (p side). It **drifts** holes back to p and electrons back to n.',
          'It settles when drift balances diffusion for each carrier. **Net current is zero.**'
        ] },

      { t: 'see', title: 'Four flows, zero current', fig: 's2a_flows', src: 'Slide 2: 10 · Reader fig 12',
        steps: [
          'Particle flow: each carrier **diffuses** one way and **drifts** back the other way.',
          'Current: a hole current points the way holes move. An electron current points **opposite** to the way electrons move.',
          'For each carrier the drift current cancels the diffusion current.'
        ],
        note: 'At zero bias: $J_n = 0$ and $J_p = 0$. This is why $E_F$ is flat.' },

      { t: 'check', q: 'In the depletion region, what is the fixed charge on the **n side**?',
        options: ['Positive: donor ions that lost their electron', 'Negative: electrons piled up there', 'Zero: the n side stays neutral'], correct: 0,
        why: 'The free electrons have left. Each donor atom gave its electron away, so it is a fixed **+** ion. It cannot move, so it carries no current.' },

      { t: 'see', title: 'The same story as a band diagram', fig: 's2a_pnband', rules: [2, 3, 4], src: 'Slides 2: 11 to 14 · Reader fig 11',
        steps: [
          'Rule 2: no voltage, so $E_F$ is **one flat line**.',
          'Rules 1 and 3: far away, p side $E_F$ near $E_V$, n side $E_F$ near $E_C$. So the **p-side bands sit higher**. $E_i$ bends with them.',
          'The bend sits in the **depletion region**, where the field is (Rule 4). The field points uphill: from n to p.',
          'The step is a **barrier** of height $eV_0$. $V_0$ is the **built-in voltage**.'
        ],
        note: 'This is the Lesson 2.1 recipe, drawn with p on the left as in the slides.' },

      { t: 'see', title: 'Majority and minority carriers', fig: 's2a_profile', src: 'Slides 2: 15 to 16',
        steps: [
          '**Majority** carriers come from the doping: $p_p \\approx N_A$ on the p side, $n_n \\approx N_D$ on the n side.',
          '**Minority** carriers are the other type, from $n \\times p = n_i^2$: $n_{p0} = n_i^2/N_A$ and $p_{n0} = n_i^2/N_D$.',
          '**Depletion approximation**: inside the depletion region, take **no free carriers**, only fixed ions.'
        ],
        note: 'The subscript says which side. $n_{p0}$ = electrons on the p side. The 0 means no voltage.' },

      { t: 'eq', title: 'Built-in voltage', given: true, tex: 'V_0 = \\dfrac{kT}{e}\\ln\\!\\left(\\dfrac{N_A N_D}{n_i^{2}}\\right)',
        terms: [['V_0', 'built-in voltage, in V (the formula sheet calls it $V_{bi}$)'], ['kT/e', 'thermal voltage, 0.026 V at 300 K'], ['N_A', 'acceptor doping of the p side, cm⁻³'], ['N_D', 'donor doping of the n side, cm⁻³'], ['n_i^{2}', '$(1.45\\times10^{10})^2 = 2.1\\times10^{20}\\ \\text{cm}^{-6}$']],
        use: 'a question asks for the built-in voltage, contact potential or barrier height of a pn junction.',
        note: 'Example: $N_A = N_D = 10^{16}\\ \\text{cm}^{-3}$ gives $V_0 = 0.026\\ln(4.8\\times10^{11}) = 0.70$ V.\n\nFor silicon $V_0$ is usually 0.6 to 1 V.' },

      { t: 'see', title: 'Where the built-in voltage comes from', fig: 's2a_v0sum', rules: [1],
        steps: [
          'Draw $E_i$ on both sides. It bends with the bands.',
          'Rule 1: on the p side $E_F$ sits $kT\\ln(N_A/n_i)$ **below** $E_i$. On the n side it sits $kT\\ln(N_D/n_i)$ **above** $E_i$.',
          '$E_F$ is flat, so $E_i$ steps by the **sum** of the two gaps. Adding two logs gives $kT\\ln(N_A N_D/n_i^2) = eV_0$.'
        ],
        note: 'Same answer as Lesson 2.1: the step is the work function difference $\\phi_p - \\phi_n$.' },

      { t: 'play', title: 'Dope it and watch the barrier', widget: 's2a_dope',
        predict: { q: 'You make $N_A$ ten times bigger. What happens to $V_0$?', options: ['It goes up by about 0.06 V', 'It goes up ten times', 'It goes down'], correct: 0,
          why: '$V_0$ has a log in it. Ten times bigger inside the log adds $0.026\\ln 10 = 0.06$ V.' },
        look: ['Each slider step adds 0.06 V to $V_0$.', 'The depletion region reaches further into the **lighter** doped side.', 'Even very heavy doping keeps $V_0$ near the band gap, about 1 V.'] },

      { t: 'tut', ref: 'Tutorial 2 · Q5', q: 'Sketch the energy band diagram ($E_C$, $E_V$, $E_F$, $E_G$) of a Si np diode when no external bias is applied. Calculate the position of the conduction band, Fermi level and intrinsic level relative to the valence band and the value of the built-in voltage for a diode with acceptor doping $N_A = 10^{17}\\ \\text{cm}^{-3}$, donor doping $N_D = 10^{17}\\ \\text{cm}^{-3}$, and bandgap of bulk Si is $E_G \\approx 1$ eV at room temperature.',
        steps: [
          { h: 'n region: $E_F$ from $E_C$', b: '$n_n = N_D = 10^{17}\\ \\text{cm}^{-3}$.\n\n$$E_C - E_F = kT\\ln\\!\\left(\\dfrac{N_C}{N_D}\\right) = 0.026\\ln\\!\\left(\\dfrac{3.2\\times10^{19}}{10^{17}}\\right) = 0.15\\ \\text{eV}$$' },
          { h: 'n region: $E_F$ from $E_i$', b: '$$E_F - E_i = kT\\ln\\!\\left(\\dfrac{n_n}{n_i}\\right) = 0.026\\ln\\!\\left(\\dfrac{10^{17}}{1.45\\times10^{10}}\\right) = 0.41\\ \\text{eV}$$' },
          { h: 'p region', b: '$p_p = N_A = 10^{17}\\ \\text{cm}^{-3}$.\n\n$$E_F - E_V = kT\\ln\\!\\left(\\dfrac{N_V}{N_A}\\right) = 0.026\\ln\\!\\left(\\dfrac{1.8\\times10^{19}}{10^{17}}\\right) = 0.14\\ \\text{eV}$$\n\n$$E_i - E_F = kT\\ln\\!\\left(\\dfrac{p_p}{n_i}\\right) = 0.41\\ \\text{eV}$$' },
          { h: 'Heights above $E_V$', b: 'n region: $E_C$ at 1.0 eV, $E_F$ at $1.0 - 0.15 = 0.85$ eV, $E_i$ at $0.85 - 0.41 = 0.44$ eV.\n\np region: $E_F$ at 0.14 eV, $E_i$ at $0.14 + 0.41 = 0.55$ eV, $E_C$ at 1.0 eV.\n\n$E_G$ is rounded to 1 eV, so $E_i$ is not exactly mid-gap. The marker wants the method.' },
          { h: 'Built-in voltage', b: '$$V_0 = 0.026\\ln\\!\\left(\\dfrac{10^{17}\\times10^{17}}{(1.45\\times10^{10})^{2}}\\right) = 0.026\\times31.5 = 0.82\\ \\text{V}$$\n\nCheck: $0.41 + 0.41 = 0.82$. The official sheet does not print this number.' },
          { h: 'Sketch', b: 'Recipe: $E_F$ flat. n bands low, p bands high (n on the left, as the question says np).', fig: 's2a_q5' }
        ],
        ans: 'Above $E_V$: n region $E_C$ 1.0 eV, $E_F$ 0.85 eV, $E_i$ 0.44 eV. p region $E_C$ 1.0 eV, $E_F$ 0.14 eV, $E_i$ 0.55 eV. $V_0 = 0.82$ V.' },

      { t: 'see', title: 'What the barrier does', fig: 's2a_tail', rules: [6], src: 'Slides 2: 22 to 24',
        steps: [
          'Electrons on the n side sit near $E_C$. Very few have much more energy: the number falls off fast (Lesson 1.7).',
          'To reach the p side an electron needs energy **above the barrier**. Only the thin tail has it.',
          'Holes on the p side: the same story, upside down.'
        ],
        note: 'Rule 6: the barrier decides how many carriers get across. It **stops more majority carriers** diffusing over.' },

      { t: 'eq', title: 'The barrier sets the carrier ratio', given: false, tex: '\\dfrac{n_n}{n_{p0}} = \\dfrac{p_p}{p_{n0}} = \\dfrac{N_A N_D}{n_i^{2}} = \\exp\\!\\left(\\dfrac{eV_0}{kT}\\right)',
        terms: [['n_n,\\ p_p', 'majority carriers ($N_D$ and $N_A$)'], ['n_{p0},\\ p_{n0}', 'minority carriers with no voltage'], ['eV_0', 'barrier height']],
        use: 'you need to compare the carriers on the two sides, or say what $V_0$ means.',
        note: 'Take the log of both sides and you get the $V_0$ formula back.\n\nFor $N_A = N_D = 10^{17}$ the ratio is about $5\\times10^{13}$.' },

      { t: 'draw', prompt: 'Draw the energy band diagram of a pn junction (p on the left) with no voltage. Label $E_C$, $E_V$, $E_F$, $E_i$, the depletion region, the field and the barrier.',
        hint: 'Recipe: $E_F$ first. Which side is high?',
        fig: { f: 's2a_pnband', o: { steps: false } },
        marks: ['$E_F$ one flat line', 'p side: $E_F$ near $E_V$. n side: $E_F$ near $E_C$', 'p-side bands higher, bending only in the depletion region', '$E_i$ drawn, bending with the bands', 'Barrier labelled $eV_0$', 'Field arrow pointing from n to p (uphill)'],
        trap: 'Drawing the n side high. The **p side is always the high side**.' },

      { t: 'draw', prompt: 'Draw the pn junction at zero bias as two blocks. Show the depletion region, the fixed ions, the internal field, and which way each carrier diffuses and drifts.',
        fig: { f: 's2a_form', o: { steps: false } },
        marks: ['Depletion region on both sides of the junction', '− ions on the p side, + ions on the n side', 'Field from n to p', 'Holes diffuse p → n, electrons diffuse n → p', 'Drift arrows the opposite way'],
        trap: 'Putting + ions on the p side. The p side lost its holes, so its acceptors are left **negative**.' },

      { t: 'say', prompt: 'Explain how the depletion region and the built-in electric field form in a pn junction.',
        chain: ['There is a large concentration gradient of holes and electrons across the junction.', 'Holes diffuse from p to n and electrons from n to p.', 'This uncovers fixed ionised acceptors (−) on the p side and donors (+) on the n side.', 'These fixed charges create an internal electric field from n to p.', 'The field drifts carriers back until drift balances diffusion.'],
        model: 'When p and n material are joined there is a large carrier concentration gradient, so holes diffuse from p to n and electrons from n to p. This leaves fixed ionised acceptors (negative) on the p side and fixed ionised donors (positive) on the n side. These fixed charges create an internal electric field pointing from the positive to the negative region. The region of fixed charge with almost no free carriers is the depletion region, and the field causes a drift current that cancels the diffusion current.',
        keywords: ['concentration gradient', 'diffusion', 'fixed ionised', 'internal electric field', 'depletion region', 'drift cancels diffusion'] },

      { t: 'say', prompt: 'What does the built-in voltage $V_0$ mean? Why does no current flow with no voltage applied?',
        chain: ['$V_0$ makes a potential barrier $eV_0$ between the n and p sides.', 'Only the few majority carriers with energy above the barrier can diffuse across.', 'The field drifts minority carriers back the other way.', 'At equilibrium these flows are equal for each carrier.', 'So the net current is zero and $E_F$ is flat.'],
        model: 'The built-in voltage $V_0$ creates a potential barrier of height $eV_0$ across the junction. It prevents any more majority carriers from diffusing across, except the few with enough energy to get over it. The internal field drifts carriers the other way, and at zero bias drift exactly cancels diffusion for both electrons and holes. So the net current is zero.',
        keywords: ['potential barrier', 'majority carriers', 'diffusion', 'drift', 'cancels', 'zero net current'] },

      { t: 'recap', points: [
        'Gradient → diffusion → uncovered fixed ions → **depletion region** and internal **field**.',
        'At zero bias drift cancels diffusion for each carrier, so $E_F$ is flat.',
        'Band diagram: the Lesson 2.1 recipe. p side high, step $eV_0$ in the depletion region.',
        '$V_0 = (kT/e)\\ln(N_A N_D/n_i^2)$, the sum of the two $E_F - E_i$ gaps. Typically 0.6 to 1 V.',
        'Rule 6: the barrier lets only a thin tail of majority carriers across.'
      ], fig: { f: 's2a_pnband', o: { steps: false } }, next: 'Lesson 2.4: a voltage changes the barrier from $eV_0$ to $e(V_0 - V)$.' }
    ]
  });


  SSD.lesson({
    id: '2.4', title: 'The pn junction with a voltage', time: 40,
    src: 'Slides 2: 25 to 48 · Reader 3.2.4 (p 49 to 51), figs 18 to 21', tut: 'Tutorial 2: Q7, Q8',
    goals: [
      'Say where the applied voltage drops, and why',
      'Draw the band diagram in forward and in reverse bias, with $E_{Fp}$ and $E_{Fn}$ split by $eV$',
      'Explain why forward bias gives a large current and reverse bias a tiny one',
      'Show the hole and electron flows and the current direction'
    ],
    need: 'Lesson 2.3 (pn junction with no voltage) · Rule 5 from Stage 1', rules: [3, 5, 6],
    cards: [
      { t: 'see', title: 'Where the voltage drops', fig: { f: 's2a_circuit', o: { mode: 'f', steps: true } }, src: 'Slides 2: 25, 28 · Reader p 49',
        steps: [
          'A battery across the diode. **Forward bias** means + on the p side.',
          'The depletion region has almost no free carriers, so it is **very resistive**.',
          'So almost **all of the voltage drops across the depletion region**. The p and n regions see almost none. We assume all of it.'
        ] },

      { t: 'see', title: 'Forward bias: the barrier drops', fig: { f: 's2a_bias', o: { V: 0.4, steps: true } }, rules: [5, 3, 6], src: 'Slides 2: 29 to 35 · Reader fig 19',
        steps: [
          'Rule 5: the **+ side moves down** by $eV$. + is on p, so $E_{Fp}$ sits $eV$ below $E_{Fn}$.',
          'Rule 3: far away, each side keeps its bands at its own distance from its own $E_F$. The bend stays in the depletion region.',
          'The barrier drops to $e(V_0 - V)$. Less field across the depletion region, so it is **narrower**.',
          'Rule 6: a lower barrier lets far more majority carriers over. **Diffusion wins**, and a large current flows.'
        ],
        note: 'The applied field points against the built-in field. Total field: $\\mathcal{E}_0 - \\mathcal{E}_{ext}$.' },

      { t: 'check', q: 'A pn diode is **reverse** biased. Where is the + of the battery connected?',
        options: ['On the n side', 'On the p side', 'It does not matter'], correct: 0,
        why: 'Forward bias is + on p. Reverse is the opposite: + on n. Then the n side moves down (Rule 5) and the barrier grows.' },

      { t: 'see', title: 'Reverse bias: the barrier grows', fig: { f: 's2a_bias', o: { V: -0.8, steps: true, h: 400 } }, rules: [5, 3, 6], src: 'Slides 2: 36 to 40 · Reader fig 20',
        steps: [
          'Rule 5: + is on the n side, so the **n side moves down** by $e|V|$. $E_{Fn}$ is now below $E_{Fp}$.',
          'Far sides as before. Bend in the depletion region.',
          'The barrier grows to $e(V_0 + |V|)$. More field, so the depletion region is **wider**.',
          'No majority carrier gets over. Only the few **minority carriers** near the edges cross: electrons roll down, holes float up. So the current is **tiny**.'
        ],
        note: 'Total field: $\\mathcal{E}_0 + \\mathcal{E}_{ext}$. Diffusion is blocked, only drift is left.' },

      { t: 'see', title: 'Depletion width: three cases', fig: 's2a_widths', src: 'Slides 2: 45 to 48 · Reader fig 18',
        steps: ['Zero bias: width $W_0$, field $\\mathcal{E}_0$.', 'Forward: the field drops, so **fewer ions** are needed. The depletion region is **thinner**.', 'Reverse: the field grows, so **more ions** are uncovered. The depletion region is **wider**.'] },

      { t: 'eq', title: 'Barrier height with a voltage', given: false, tex: '\\text{barrier} = e\\,(V_0 - V)',
        terms: [['V_0', 'built-in voltage (Lesson 2.3)'], ['V', 'applied voltage on p, with n at 0 V: positive for forward bias, negative for reverse']],
        use: 'you label the barrier on a biased band diagram.',
        note: 'Forward: $e(V_0 - V)$, smaller.\n\nReverse: $V$ is negative, so it becomes $e(V_0 + |V|)$, bigger.' },

      { t: 'play', title: 'Turn the voltage', widget: 's2a_bias',
        predict: { q: 'You go from 0 V to +0.3 V (forward). What happens to the electron **diffusion** across the junction?', options: ['It grows hugely', 'It stays the same', 'It shrinks'], correct: 0,
          why: 'The barrier drops by 0.3 eV. The number of electrons above the barrier grows exponentially (Rule 6).' },
        look: ['Forward: diffusion arrows grow fast. Drift stays small. **Diffusion wins.**', 'Reverse: diffusion vanishes. Only the small drift of minority carriers is left.', 'Watch the depletion region: narrower forward, wider reverse.'] },

      { t: 'draw', ref: 'Tutorial 2 · Q7', prompt: 'On a schematic diagram of a pn diode, draw the direction of the hole and electron flow across the junction when the diode is forward biased.',
        hint: 'Which side gets the +? Which way does each carrier diffuse?',
        fig: { f: 's2a_circuit', o: { mode: 'f', flows: 'f', volt: false } },
        marks: ['Battery with + on the p side', 'Holes flow p → n across the junction', 'Electrons flow n → p across the junction', 'Note: diffusion flux is much larger than the drift flux back', 'Current flows p → n'],
        trap: 'Drawing electrons going p → n because the current goes p → n. Electrons move **against** the current.' },

      { t: 'draw', prompt: 'Draw the band diagram of a pn junction (p on the left) in **forward** bias. Label $E_{Fp}$, $E_{Fn}$, the split, and the barrier.',
        hint: 'Rule 5 first: which side moves down?',
        fig: { f: 's2a_bias', o: { V: 0.4 } },
        marks: ['Two Fermi levels: $E_{Fp}$ below $E_{Fn}$ by $eV$', 'Far sides: bands at their usual distance from their own $E_F$', 'Barrier labelled $e(V_0 - V)$, smaller than before', 'Depletion region narrower', 'Arrows: many electrons and holes diffuse over'],
        trap: 'Moving the n side down in forward bias. The **+ side** moves down, and in forward bias + is on p.' },

      { t: 'draw', prompt: 'Now draw the same junction in **reverse** bias.',
        fig: { f: 's2a_bias', o: { V: -0.8, h: 400 } },
        marks: ['$E_{Fn}$ below $E_{Fp}$ by $e|V|$', 'Barrier labelled $e(V_0 + |V|)$, bigger than before', 'Depletion region wider', 'Only minority carriers cross: electrons roll down from p, holes float up from n'],
        trap: 'Drawing a smaller barrier. Reverse bias always makes the step **bigger**.' },

      { t: 'say', ref: 'Tutorial 2 · Q8', prompt: 'Why is the current in a reverse biased pn diode small? Explain your answer in terms of the carrier type that is injected across the junction.',
        fig: { f: 's2a_circuit', o: { mode: 'r', flows: 'r', volt: false } },
        chain: ['The depletion region is very resistive, so the applied voltage drops across it.', 'The barrier grows to $e(V_0 + |V|)$, so majority carriers cannot diffuse across.', 'The field only sweeps minority carriers across: holes from n to p, electrons from p to n.', 'There are only a few minority carriers.', 'So the current is small, and it does not grow with the voltage.'],
        model: 'In reverse bias the applied voltage drops across the very resistive depletion region and increases the potential barrier to $e(V_0 + |V|)$, so majority carriers can no longer diffuse across. Only minority carriers are injected across the junction by drift: holes from n to p and electrons from p to n. Only a few minority carriers are available, so the current is small and limited, independent of the applied field.',
        keywords: ['depletion region', 'barrier increases', 'majority carriers blocked', 'minority carriers', 'drift', 'only a few available'] },

      { t: 'say', prompt: 'Explain why a large current flows when a pn diode is forward biased.',
        chain: ['The voltage drops across the depletion region with + on the p side.', 'The p side moves down, so the barrier drops to $e(V_0 - V)$.', 'The total field is smaller, so it no longer balances diffusion.', 'Many more majority carriers have enough energy to get over the barrier.', 'Diffusion is larger than drift, so a large net current flows.'],
        model: 'In forward bias the applied field opposes the internal field, so the potential barrier is reduced to $e(V_0 - V)$ and the depletion region gets narrower. The field is no longer large enough to compensate diffusion. The number of majority carriers with enough energy to cross the barrier rises exponentially, so electrons diffuse from n to p and holes from p to n. Diffusion is larger than drift and a large current flows.',
        keywords: ['barrier reduced', 'e(V_0 − V)', 'diffusion larger than drift', 'majority carriers', 'exponential', 'depletion region narrower'] },

      { t: 'recap', points: [
        'All of the applied voltage drops across the depletion region.',
        'Rule 5: the + side moves down by $eV$. $E_{Fp}$ and $E_{Fn}$ split.',
        'Forward (+ on p): barrier $e(V_0 - V)$, narrower, **diffusion wins**, large current.',
        'Reverse (+ on n): barrier $e(V_0 + |V|)$, wider, only minority carriers drift, **tiny** current.',
        'Rule 6: the barrier decides how many carriers get across.'
      ], fig: function () { return K.pair(SSD.figs.s2a_bias({ V: 0.4, flows: false, h: 340 }), SSD.figs.s2a_bias({ V: -0.8, flows: false, h: 340 })); },
        next: 'Lesson 2.5: the carriers that get across become minority carriers on the other side. Their numbers give the diode current.' }
    ]
  });


  SSD.lesson({
    id: '2.2', title: 'Metal on silicon: ohmic and Schottky', time: 35,
    src: 'Slides 2: 3 to 4 · Reader 3.1 (p 37 to 41)', tut: 'Tutorial 2: Q6',
    goals: [
      'Draw a metal-semiconductor contact with the Lesson 2.1 recipe',
      'Decide ohmic or Schottky from the doping type and the work functions',
      'Draw a Schottky contact in forward and reverse bias',
      'Sketch the I-V curve of each contact'
    ],
    need: 'Lesson 2.1 (contact recipe), Lesson 2.4 (bias, Rule 5)', rules: [2, 3, 5, 6],
    cards: [
      { t: 'see', title: 'Same recipe, metal on n-Si', fig: 's2a_msStory', rules: [2, 3], src: 'Reader p 37 to 38, figs 1 and 2',
        steps: [
          'Before contact, line up by $E_{vac}$. A metal has no gap: it is **filled with electrons** up to $E_{Fm}$. Here $\\phi_m > \\phi_s$, so $E_{Fm}$ is lower.',
          'They touch. Electrons flow from the Si (higher $E_F$) into the metal. The Si near the junction is left **depleted**: fixed + donor ions.',
          'Recipe: $E_F$ flat, far bands as before, bend near the junction. The Si bands bend **up**: a barrier $e(\\phi_m - \\phi_s)$ for electrons.'
        ],
        note: 'Only the semiconductor bends. The metal has so many electrons that its charge sits right at the surface.' },

      { t: 'see', title: 'Four cases, one question', fig: 's2a_four', src: 'Reader 3.1.1, 3.1.2 · Slide 2: 4',
        steps: [
          'n-Si, $\\phi_m < \\phi_s$: electrons flow into the Si. The majority carriers **pile up** (accumulation). **Ohmic.**',
          'n-Si, $\\phi_m > \\phi_s$: electrons leave the Si. The majority carriers are **depleted**: a barrier. **Schottky.**',
          'p-Si, $\\phi_m > \\phi_s$: electrons leave the Si, so **holes pile up**. **Ohmic.**',
          'p-Si, $\\phi_m < \\phi_s$: electrons enter the Si and fill holes. Holes are **depleted**. **Schottky.**'
        ],
        note: 'Ask one question: do the **majority carriers** pile up (ohmic) or get depleted (Schottky)?' },

      { t: 'check', q: 'A metal with $\\phi_m < \\phi_s$ touches **n-type** Si. What contact is it?',
        options: ['Ohmic: electrons pile up at the junction', 'Schottky: electrons are depleted', 'No contact forms'], correct: 0,
        why: 'Smaller $\\phi_m$ means the metal $E_F$ is higher. Electrons flow into the n-Si and the majority carriers **accumulate**. No barrier, so ohmic.' },

      { t: 'see', title: 'A Schottky contact with a voltage', fig: 's2a_schBias', rules: [5, 6], src: 'Reader fig 7, fig 9',
        steps: [
          'Metal **+** on n-Si. Rule 5: the metal $E_F$ moves **down** by $eV$. The bend in the Si gets smaller, so the barrier for Si electrons drops. Electrons flow into the metal: **forward bias**.',
          'Metal **−**. The metal $E_F$ moves **up**. The bend grows, the barrier grows. Electrons in the metal still face the same barrier. Almost no current: **reverse bias**.'
        ],
        note: 'Rule 6: the barrier decides how many carriers get across. A Schottky diode is a **majority carrier** device.' },

      { t: 'see', title: 'The I-V curves', fig: 's2a_iv',
        steps: ['Ohmic: no barrier, current flows both ways. A **straight line**: $V = IR$.', 'Schottky: current flows one way only. It **rectifies**, like a diode.'] },

      { t: 'play', title: 'Build a contact', widget: 's2a_ms',
        predict: { q: 'n-type Si with $\\phi_m > \\phi_s$. Which contact do you get?', options: ['Ohmic', 'Schottky'], correct: 1,
          why: 'Electrons leave the n-Si for the metal. The majority carriers are depleted, so the bands bend up into a barrier.' },
        look: ['Switch the type with the same work functions: ohmic and Schottky **swap**.', 'On a Schottky contact the slider changes the barrier and the current. On an ohmic one the current follows a straight line.'] },

      { t: 'draw', ref: 'Tutorial 2 · Q6a', prompt: 'A metal on p-Si, with $\\phi_m > \\phi_{Si}$. Draw the energy band diagram ($E_C$, $E_V$, $E_F$, $E_G$) through the metal-semiconductor junction for $V = 0$ V.',
        hint: 'Before contact, which $E_F$ is higher? Which way do electrons flow?',
        fig: function () { return K.pair(SSD.figs.s2a_msBefore({ type: 'p' }), SSD.figs.s2a_ms({ type: 'p', rel: '>', eg: true })); },
        marks: ['Before contact: $E_{Fm}$ lower than the p-Si $E_F$ (bigger $\\phi_m$)', 'After: one flat $E_F$', 'p-Si bands bend **up** towards the junction', '$E_V$ comes close to $E_F$ at the junction: holes **accumulate**', '$E_G$ the same everywhere in the Si'],
        trap: 'Bending the bands down. Electrons leave the Si, so the field points to the metal and the Si bands rise towards it.' },

      { t: 'draw', ref: 'Tutorial 2 · Q6b', prompt: 'Draw the energy band diagram for $V$ as given in the figure (in the official answer: metal at −, p-Si at +). The metal is a perfect conductor.',
        hint: 'Rule 5: the + side moves down. Here that is the Si, so the metal $E_F$ rises above the Si $E_F$.',
        fig: { f: 's2a_q6', o: { V: -0.25 } },
        marks: ['$E_{Fm}$ above the Si $E_F$ by $e|V|$', 'Bands bend **further** up at the junction (applied field adds to the internal field)', 'Holes flow into the metal', 'Current flows'],
        trap: 'Moving the metal $E_F$ down. A **negative** metal moves **up**.' },

      { t: 'draw', ref: 'Tutorial 2 · Q6c', prompt: 'Draw the energy band diagram for a polarity of $V$ opposite to that in Q6b (metal +, p-Si −).',
        fig: { f: 's2a_q6', o: { V: 0.25 } },
        marks: ['$E_{Fm}$ below the Si $E_F$ by $eV$', 'The band bending is reduced and can flip over', 'Holes flow from the metal into the Si', 'Current still flows'],
        trap: 'Saying no current flows. There is no real barrier for holes, so current flows this way too.' },

      { t: 'check', ref: 'Tutorial 2 · Q6d', q: 'What type of contact does this metal on p-Si junction ($\\phi_m > \\phi_{Si}$) make?',
        options: ['Ohmic contact', 'Schottky contact', 'A pn junction'], correct: 0,
        why: 'Current flows for both polarities (Q6b and c). The contact potential **increases** the majority carrier (hole) concentration at the interface. That is how an ohmic contact is chosen.' },

      { t: 'say', ref: 'Tutorial 2 · Q6e', prompt: 'What would happen to the current-voltage characteristic of the contact if we change the silicon to n-type for the same work function relationship?',
        fig: { f: 's2a_iv', o: { steps: false } },
        chain: ['With $\\phi_m > \\phi_s$, electrons leave the n-Si for the metal.', 'The majority carriers (electrons) are depleted at the junction.', 'The bands bend up and form a potential barrier.', 'Metal +: the barrier drops and current flows. Metal −: the barrier grows, almost no current.', 'So the contact rectifies: a Schottky contact.'],
        model: 'With n-type silicon and $\\phi_m > \\phi_s$, electrons diffuse from the semiconductor into the metal and the majority carriers are depleted at the junction, so the bands bend up and form a potential barrier. A positive voltage on the metal lowers the barrier and current flows. A negative voltage raises the barrier and electrons see the forbidden gap, so almost no current flows. The I-V characteristic becomes rectifying: a Schottky contact.',
        keywords: ['depletion', 'majority carriers', 'potential barrier', 'rectifying', 'Schottky', 'one direction'] },

      { t: 'say', prompt: 'Explain why a contact where majority carriers pile up is ohmic, but one where they are depleted is a Schottky contact.',
        chain: ['Accumulation: many majority carriers sit at the junction and the bands barely bend against them.', 'So there is no real barrier, and carriers cross for either polarity.', 'Current is proportional to voltage: ohmic.', 'Depletion: the bands bend into a barrier against the majority carriers.', 'A voltage raises or lowers that barrier, so current flows one way only: Schottky.'],
        model: 'When the majority carriers accumulate at the junction there is no barrier against their flow, so they cross easily in both directions and the current is proportional to the voltage: an ohmic contact. When the majority carriers are depleted, the band bending forms a potential barrier. Forward bias lowers the barrier and current flows, reverse bias raises it and blocks the current, so the contact rectifies: a Schottky contact.',
        keywords: ['accumulation', 'depletion', 'majority carriers', 'potential barrier', 'ohmic', 'rectifying'] },

      { t: 'recap', points: [
        'Same recipe as Lesson 2.1: line up by $E_{vac}$, then $E_F$ flat, then the Si bands bend near the junction.',
        'Ask: do the **majority carriers** pile up (ohmic) or get depleted (Schottky)?',
        'n-Si: $\\phi_m < \\phi_s$ ohmic, $\\phi_m > \\phi_s$ Schottky. p-Si: the other way round.',
        'Schottky under bias: Rule 5 moves the metal $E_F$, the barrier changes, current flows one way only.'
      ], fig: { f: 's2a_four', o: { steps: false } }, next: 'Lesson 2.5 goes back to the pn junction: the carriers that cross become minority carriers.' }
    ]
  });

})();
