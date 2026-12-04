/* Stage 3, first half: lessons 3.1 to 3.4. The MOSFET: structure, MOS capacitor, C-V curve, switching the channel on. */
(function () {

  /* ================= 3.2 MOS capacitor ================= */
  SSD.lesson({
    id: '3.2', title: 'The MOS capacitor: the gate bends the bands', time: 45,
    src: 'Slides 3: 8 to 12, 17 to 19 · Reader 4.2', tut: 'Tutorial 3: Q1',
    goals: [
      'Draw metal, oxide and p-Si against $E_{vac}$ and find the flat band condition',
      'Draw the band diagram and the charges for accumulation, depletion and inversion',
      'Mark the field direction and the sign of the gate voltage in each mode',
      'Define the threshold voltage in words and on a band diagram ($\\phi_s = 2\\phi_F$)'
    ],
    need: 'Lessons 2.1 and 2.2 (two materials touch)', rules: [1, 2, 3, 4, 5],
    cards: [
      { t: 'see', title: 'Three layers, drawn apart', fig: 's3a_apart', rules: [1], src: 'Slide 3: 8 · Reader fig. 3',
        steps: [
          'Start at the **vacuum level** $E_{vac}$. The metal is full of electrons up to $E_{Fm}$. The drop $e\\phi_m$ is its **work function**.',
          'The oxide (SiO$_2$) has a **huge gap**. Its band edges are $E_{cox}$ and $E_{vox}$. No carrier can cross it: a perfect insulator.',
          'p-type Si: $E_{FSi}$ sits low, near $E_{vSi}$. Rule 1: low $E_F$ means many holes.',
          'The slides pick $\\phi_m = \\phi_{Si}$. The Fermi levels are already level. Touch them and **nothing bends**: the **flat band** condition.'
        ],
        note: 'Same start as every junction in Stage 2: draw each material against $E_{vac}$, then line up $E_F$.' },

      { t: 'see', title: 'Recipe: draw any MOS band diagram', fig: 's3a_recipe', rules: [1, 3, 4, 5], src: 'Slides 3: 9 to 12',
        steps: [
          'Silicon far from the oxide: flat $E_{cSi}$, $E_{FSi}$, $E_{vSi}$. $E_F$ low because it is p-type (Rule 1).',
          'Place the metal $E_{Fm}$ a distance $eV_G$ from $E_{FSi}$. A **+ gate moves down**, a − gate moves up (Rule 5).',
          'Join them with the oxide box. Its bands **tilt**. A tilt is a field (Rule 4): $\\mathcal{E}$ points uphill.',
          'Bend the silicon bands **near the surface only** (Rule 3), the same way as the oxide tilt. Then add the carriers.'
        ],
        note: 'No current crosses the oxide, so $E_{FSi}$ stays **one flat line** in the silicon (Rule 2). Only $E_{Fm}$ moves.' },

      { t: 'play', title: 'Turn the gate voltage', widget: 's3a_mos', rules: [4, 5],
        predict: { q: 'You make the gate **negative**. Which way do the silicon bands bend at the surface?',
          options: ['Down', 'Up', 'They stay flat'], correct: 1,
          why: 'A − gate moves $E_{Fm}$ **up**. Near the surface the silicon bands follow it, so they bend **up**. $E_V$ comes close to $E_F$: more holes.' },
        look: ['Negative: **accumulation**. Small positive: **depletion**. Past $V_{th}$: **inversion**.', 'The green field arrow flips when $V_G$ changes sign.', 'Past threshold the silicon bending stops growing. The extra voltage drops across the oxide.'] },

      { t: 'see', title: 'Accumulation: gate negative', fig: 's3a_acc', rules: [4, 5], src: 'Slide 3: 9',
        steps: [
          'Gate **negative**. $E_{Fm}$ sits $eV_G$ **above** $E_{FSi}$ (Rule 5: the − side moves up).',
          'The oxide bands slope down towards the silicon. $\\mathcal{E}$ points uphill: from the **silicon to the metal**.',
          'Silicon bands bend **up** at the surface. $E_V$ comes close to $E_F$, so **holes pile up** there: **accumulation**.'
        ],
        note: 'Holes cannot cross the oxide. So it is a parallel plate capacitor: − on the metal, + holes on the silicon, $t_{ox}$ apart.' },

      { t: 'see', title: 'Depletion: gate a little positive', fig: 's3a_dep', rules: [4, 5], src: 'Slide 3: 10',
        steps: [
          'Gate **positive**. $E_{Fm}$ sits $eV_G$ **below** $E_{FSi}$.',
          'The oxide bands slope up towards the silicon. $\\mathcal{E}$ points from the **metal to the silicon**.',
          'Silicon bands bend **down**. Holes are pushed away from the surface. Fixed $N_A^-$ ions are left behind: **depletion**, width $d$.'
        ],
        note: 'More positive $V_G$: more bending, wider $d$. **Depletion** means a layer with no mobile carriers, only fixed ions.' },

      { t: 'see', title: 'Inversion: gate past threshold', fig: 's3a_inv', rules: [1, 4], src: 'Slides 3: 11, 12, 19',
        steps: [
          'Gate positive and large: $V_G \\ge V_{th}$. $E_{Fm}$ sits far below $E_{FSi}$.',
          'The field still points from the metal to the silicon, and is stronger.',
          'The bands bend so far that $E_C$ at the surface comes close to $E_F$. **Electrons** collect there. The surface has turned **n-type**: **inversion**.'
        ],
        note: '**Threshold** (slide 12): electrons at the surface $n_s$ = holes in the bulk $p$. On the diagram: surface $E_C - E_F$ = bulk $E_F - E_V$. Here $d$ reaches its maximum, $d_{max}$.' },

      { t: 'see', title: 'Threshold in one picture', fig: 's3a_thr', rules: [1], src: 'Reader fig. 4 and 7',
        steps: [
          'Silicon only. Add $E_i$, the middle of the gap.',
          'In the bulk $E_i$ sits $e\\phi_F$ above $E_F$. $\\phi_F$ is the **Fermi potential**.',
          'The total bending at the surface is the **surface potential** $\\phi_s$. At threshold $\\phi_s = 2\\phi_F$.',
          'So the surface is the **mirror image** of the bulk: same distance, other side of $E_F$. That is why $n_s = p_{bulk}$.'
        ] },

      { t: 'eq', title: 'Band bending at threshold', given: false, src: 'Reader 4.2 eq. 1',
        tex: '\\phi_{s,inv} = 2\\phi_F = 2\\,\\dfrac{kT}{e}\\ln\\!\\left(\\dfrac{N_A}{n_i}\\right)',
        terms: [['\\phi_F', 'Fermi potential: how far $E_i$ sits above $E_F$ in the bulk, in volts'], ['\\phi_{s,inv}', 'surface potential (band bending) at threshold'], ['kT/e', '0.026 V at 300 K'], ['N_A', 'acceptor doping of the p-type substrate, cm⁻³']],
        use: 'you need how far the bands bend at threshold, or $d_{max}$.',
        note: 'Example, $N_A = 10^{16}\\ \\text{cm}^{-3}$: $\\phi_F = 0.026\\ln(10^{16}/1.45\\times10^{10}) = 0.35$ V, so $2\\phi_F = 0.70$ V.' },

      { t: 'check', q: 'At threshold, compare the electrons at the oxide surface with the holes deep in the p-type bulk.',
        options: ['Far fewer electrons than bulk holes', 'The same density', 'No electrons at all yet'], correct: 1,
        why: 'That is the definition. $E_C - E_F$ at the surface equals $E_F - E_V$ in the bulk, so $n_s = p$.' },

      { t: 'eq', title: 'What sets the threshold voltage', given: false, src: 'Reader 4.2 eq. 2',
        tex: 'V_{th} = (\\phi_m - \\phi_{Si}) + \\dfrac{-Q_B}{C_{ox}} + 2\\phi_F',
        terms: [['\\phi_m - \\phi_{Si}', 'work function difference. Zero in the flat band case of the slides.'], ['-Q_B/C_{ox}', 'voltage across the oxide to hold the depletion charge $Q_B$ (fixed − ions, so $-Q_B$ is positive)'], ['2\\phi_F', 'the band bending in the silicon at threshold']],
        use: 'you are asked what $V_{th}$ depends on. Know the three terms in words.',
        note: 'The reader writes $\\phi_s$ for the silicon work function here. It is written $\\phi_{Si}$ on this card so it is not mixed up with the surface potential.' },

      { t: 'say', prompt: 'Give, in words, the definition of threshold voltage.', ref: 'Reader 4.2 question',
        chain: ['A positive gate bends the bands down at the surface.', 'The surface electron density rises as $E_C$ comes towards $E_F$.', 'Threshold is reached when the electron density at the surface equals the hole density in the bulk.', 'On the band diagram: $\\phi_s = 2\\phi_F$.', 'The gate voltage that does this is $V_{th}$.'],
        model: 'The threshold voltage is the gate voltage at which the minority carrier (electron) density at the oxide/semiconductor interface equals the majority carrier (hole) density in the bulk. Then $E_C - E_F$ at the surface equals $E_F - E_V$ in the bulk, so the surface potential is $\\phi_s = 2\\phi_F$. The surface is inverted and the depletion width has reached its maximum.',
        keywords: ['interface', 'equals', 'bulk', 'inversion', '$2\\phi_F$', 'maximum depletion width'] },

      { t: 'see', title: 'Tutorial 3 Q1: here $\\phi_m < \\phi_{Si}$', rules: [2, 3], src: 'Tutorial 3 answers, Q1 · Reader fig. 3',
        fig: function () { return '<div>' + SSD.figs.s3a_apart({ phim: 4.55, s1: 1, s2: 1, s3: 1 }) + '</div><div data-s="2">' + SSD.figs.s3a_q1zero() + '</div>'; },
        steps: [
          'The question\'s Figure 1. Here $\\phi_m < \\phi_{Si}$, so $E_{Fm}$ sits **above** $E_{FSi}$ before contact.',
          'Touch them: $E_F$ must line up (Rule 2). The silicon bands bend **down** at the surface, even with $V = 0$. A small depletion is already there.'
        ],
        note: 'Nothing else changes. Accumulation, depletion and inversion follow the same recipe. Only the voltage where each starts moves.' },

      { t: 'draw', ref: 'Tutorial 3 · Q1 (i)', prompt: 'Draw the energy band diagram of the MOS in Figure 1 under **accumulation**. Give the sign of the applied voltage and the direction of the electric field.',
        hint: 'Recipe: bulk first, then $E_{Fm}$, then the oxide tilt, then the surface bending.', given: 's3a_q1fig', fig: 's3a_acc',
        marks: ['$V < 0$: gate negative', '$E_{Fm}$ drawn **above** $E_{FSi}$ by $eV$', 'Oxide bands slope **down** from metal to silicon', 'Silicon bands bend **up** at the surface; $E_{FSi}$ flat', 'Holes piled up at the surface', 'Field arrow from the **silicon to the metal**'],
        trap: 'Bending the bands down. A negative gate pulls holes in, so $E_V$ must come **up** towards $E_F$.' },

      { t: 'draw', ref: 'Tutorial 3 · Q1 (ii)', prompt: 'Draw the same MOS under **depletion**. Give the sign and relative size of the voltage and the field direction.',
        given: 's3a_q1fig', fig: 's3a_dep',
        marks: ['$V > 0$ but small: $0 < V < V_{th}$', '$E_{Fm}$ drawn **below** $E_{FSi}$ by $eV$', 'Oxide bands slope **up** from metal to silicon', 'Silicon bands bend **down**; depletion region of width $d$ marked', 'No holes near the surface; holes only in the bulk', 'Field arrow from the **metal to the silicon**'],
        trap: 'Drawing electrons at the surface. In depletion the surface has no mobile carriers, only fixed ions.' },

      { t: 'draw', ref: 'Tutorial 3 · Q1 (iii)', prompt: 'Draw the same MOS under **strong inversion**. Give the sign and relative size of the voltage and the field direction.',
        given: 's3a_q1fig', fig: 's3a_inv',
        marks: ['$V > V_{th}$: positive and larger than for depletion', '$E_{Fm}$ drawn far **below** $E_{FSi}$', 'Silicon bands bend down so $E_C$ at the surface is close to $E_F$', 'Electrons drawn at the surface (n-type layer)', 'Surface $E_C - E_F$ marked equal to bulk $E_F - E_V$', 'Field arrow from the **metal to the silicon**; $d = d_{max}$'],
        trap: 'Letting $E_F$ bend with the bands. $E_{FSi}$ stays flat. The bands move, not $E_F$.' },

      { t: 'say', prompt: 'Explain what happens in a p-type MOS capacitor under accumulation.', fig: 's3a_acc',
        chain: ['A negative voltage is put on the gate.', '$E_{Fm}$ moves up; the field points from the silicon to the metal.', 'Holes (positive) are pulled towards the oxide interface.', 'They cannot cross the oxide, so they pile up there.', 'The bands bend up at the surface: $E_V$ comes closer to $E_F$.'],
        model: 'A negative gate voltage lifts the Fermi level of the metal by $eV$ relative to the semiconductor. The electric field points from the semiconductor to the metal. It attracts the majority carriers, holes, to the oxide/semiconductor interface. They cannot pass the oxide, so they accumulate there, and the bands bend up at the surface.',
        keywords: ['negative gate voltage', 'majority carriers', 'holes attracted', 'accumulation', 'bands bend up', 'field from semiconductor to metal'] },

      { t: 'say', prompt: 'Explain what happens in a p-type MOS capacitor under depletion.', fig: 's3a_dep',
        chain: ['A small positive voltage is put on the gate.', '$E_{Fm}$ moves down; the field points from the metal to the silicon.', 'Holes are pushed away from the surface.', 'Fixed negative acceptor ions are left: a depletion region of width $d$.', 'The bands bend down. More voltage gives a wider $d$.'],
        model: 'A positive gate voltage pushes the metal Fermi level down by $eV$. The electric field points from the metal to the semiconductor and repels the holes from the oxide/semiconductor interface. A region depleted of mobile holes forms, holding only fixed negative acceptor ions. The bands bend down, and the depletion width grows as the voltage increases.',
        keywords: ['positive gate voltage', 'holes repelled', 'depletion region', 'fixed acceptor ions', 'bands bend down', 'field from metal to semiconductor'] },

      { t: 'say', prompt: 'Explain what happens in a p-type MOS capacitor under strong inversion.', fig: 's3a_inv',
        chain: ['The gate voltage is raised past $V_{th}$.', 'The bands bend down by $2\\phi_F$ at the surface.', '$E_C$ at the surface comes as close to $E_F$ as $E_V$ is in the bulk.', 'Electrons (minority carriers) collect at the surface, more than the holes in the bulk.', 'The surface is n-type: an inversion layer. $d$ stops at $d_{max}$.'],
        model: 'Raising the positive gate voltage further pushes the metal Fermi level lower and the field towards the semiconductor grows. The bands bend down until $E_C$ at the surface is closer to $E_F$ than $E_V$ is in the bulk. Electrons are attracted to the surface at a density above the hole density in the bulk: strong inversion, an n-type channel. The depletion width stays at $d_{max}$ and extra voltage drops across the oxide.',
        keywords: ['threshold', 'minority carriers', 'electrons attracted', 'n-type layer', 'strong inversion', '$d_{max}$'] },

      { t: 'recap', points: [
        'Recipe: bulk silicon flat, $E_{Fm}$ moved by $eV_G$ (+ moves down), oxide tilts, silicon bends near the surface.',
        '**Accumulation** ($V_G<0$): bands up, holes pile up. Field: silicon to metal.',
        '**Depletion** ($0<V_G<V_{th}$): bands down, holes pushed away, fixed ions, width $d$. Field: metal to silicon.',
        '**Inversion** ($V_G \\ge V_{th}$): electrons at the surface, $\\phi_s = 2\\phi_F$, $d = d_{max}$.',
        'Pattern: the gate is a metal contact with an insulator in between. Rules 1 to 5 draw it all.'
      ], next: 'The charges on each side make a capacitor whose value changes with $V_G$: the **C-V curve** (lesson 3.3). The inversion layer becomes the **channel** (lesson 3.4).' }
    ]
  });


  /* ================= 3.4 Switching the channel on ================= */
  SSD.lesson({
    id: '3.4', title: 'Switching the channel on: source to drain', time: 40,
    src: 'Slides 3: 13 to 16, 20 to 22 · Reader 4.3 figs. 8, 9, 11', tut: 'Tutorial 3: Q4',
    goals: [
      'Draw the source-to-drain band diagram: n+ p n+ below threshold, n+ n n+ above it',
      'Explain how the gate lowers the source-channel barrier (Rule 6)',
      'Use $Q = C_{ox}(V_{GS} - V_{th})$ for the channel charge',
      'Show how a small $V_{DS}$ tilts the channel so electrons drift (Rules 4, 7)',
      'Draw the same picture for a p-channel MOSFET'
    ],
    need: 'Lesson 3.2 (the MOS capacitor), lessons 2.3 and 2.4 (the pn junction barrier)', rules: [2, 3, 4, 5, 6, 7],
    cards: [
      { t: 'see', title: 'Source to drain, gate off', fig: 's3a_sdOff', rules: [2, 3, 6], src: 'Slides 3: 14, 15',
        steps: [
          'Cut along the surface from S to D, every terminal at 0 V. Three regions: **n+ p n+**. No voltage, so $E_F$ is one flat line (Rule 2).',
          'n+: $E_C$ just above $E_F$. p: $E_V$ near $E_F$, so its bands sit higher. They bend only at the two junctions (Rule 3).',
          'The source is full of electrons, but a **barrier** $eV_0$ stops them entering the channel (Rule 6). So **no current**.'
        ],
        note: 'Two pn junctions back to back. Whichever way you put $V_{DS}$, one of them is reverse biased.' },

      { t: 'see', title: 'A drain voltage alone does nothing', fig: 's3a_sdOffVds', rules: [5, 6], src: 'Slide 3: 16',
        steps: [
          'Put $V_{DS} > 0$ on the drain. The drain bands move **down** by $eV_{DS}$ (Rule 5). $E_F$ splits into $E_{FS}$ and $E_{FD}$.',
          'The source barrier $eV_0$ has **not changed**. Electrons still cannot get into the channel, so $I_{DS} = 0$.'
        ],
        note: 'The drain voltage only makes the drain-channel junction more reverse biased. You **need the gate** to lower $V_0$.' },

      { t: 'see', title: 'The gate pulls the channel bands down', fig: 's3a_sdGate', rules: [6], src: 'Slide 3: 20 · Reader fig. 9',
        steps: [
          'Grey dashed: $V_{GS} = 0$. High barrier.',
          '$V_{GS} > V_{th}$: the gate bends the surface bands **down** (lesson 3.2). The channel bands drop and the **barrier shrinks**.',
          'Electrons pour from the source into the channel. The surface is now **n-type**: **n+ n n+**.'
        ],
        note: 'In a MOSFET the inversion electrons come from the **source**, over the lowered barrier. That is much faster than waiting for thermal generation, as in a lone MOS capacitor (reader 4.3).' },

      { t: 'play', title: 'Gate and drain together', widget: 's3a_chan', rules: [4, 6, 7],
        predict: { q: '$V_{DS} = 0$. You raise $V_{GS}$ from 0 to above $V_{th}$. What happens to the barrier between the source and the channel?',
          options: ['It grows', 'It shrinks', 'It stays the same'], correct: 1,
          why: 'A + gate pulls the channel bands down. The source bands stay put, so the step between them gets smaller.' },
        look: ['Below $V_{th}$: barrier high, almost no electrons get over (Rule 6).', 'Above $V_{th}$: barrier small, the channel fills with electrons.', 'Now raise $V_{DS}$. Off: only the drain moves. On: the channel tilts and electrons roll to the drain.'] },

      { t: 'check', rules: [6], q: 'The gate lowers the source barrier by $0.70$ eV ($= 2\\phi_F$). The number of electrons that get over goes as $e^{-E_b/kT}$. About how many times more get over?',
        options: ['About 27 times', 'About $10^{4}$ times', 'About $5\\times10^{11}$ times'], correct: 2,
        why: '$e^{0.70/0.026} = e^{26.9} \\approx 4.9\\times10^{11}$. A small change in the barrier makes a huge change in carriers. That is how the gate **switches**.' },

      { t: 'eq', title: 'Charge in the channel', given: false, src: 'Reader 4.3 eq. 1, 2',
        tex: 'Q = C_{ox}\\,(V_{GS} - V_{th})',
        terms: [['Q', 'charge per cm² on the gate. An equal $-Q$ sits in the channel as electrons (C/cm²)'], ['C_{ox}', 'oxide capacitance per area, $\\varepsilon_0\\varepsilon_{ox}/t_{ox}$ (F/cm²)'], ['V_{GS} - V_{th}', 'how far the gate is above threshold (V)']],
        use: 'you need the channel charge. Lesson 3.5 builds the current from it.',
        note: 'Same as any capacitor: $Q = CV$. The course takes the channel charge as **zero at** $V_{GS} = V_{th}$, so only the voltage above threshold counts.' },

      { t: 'check', q: '$C_{ox} = 3.45\\times10^{-7}\\ \\text{F/cm}^2$ (10 nm oxide). $V_{GS} - V_{th} = 1$ V. How many electrons per cm² are in the channel?',
        options: ['$2.2\\times10^{12}\\ \\text{cm}^{-2}$', '$3.45\\times10^{-7}\\ \\text{cm}^{-2}$', '$5.5\\times10^{-26}\\ \\text{cm}^{-2}$'], correct: 0,
        why: '$Q = 3.45\\times10^{-7}\\times1 = 3.45\\times10^{-7}\\ \\text{C/cm}^2$. Divide by $e$: $3.45\\times10^{-7}/1.6\\times10^{-19} = 2.2\\times10^{12}$ electrons per cm².' },

      { t: 'see', title: 'A small drain voltage tilts the channel', fig: 's3a_sdOn', rules: [4, 5, 7], src: 'Slides 3: 21, 22 · Reader fig. 11',
        steps: [
          'Channel on ($V_{GS} > V_{th}$). Put a small $V_{DS} > 0$ on the drain: the drain side moves down by $eV_{DS}$ (Rule 5).',
          'The channel bands now **slope** down from source to drain. A slope is a field (Rule 4): $\\mathcal{E}$ points back towards the source.',
          'Electrons that crossed the small barrier **roll down** the slope to the drain. Majority carriers in a field: **drift** (Rule 7).'
        ],
        note: 'The MOSFET is a **majority carrier** device: in the inverted channel the current is drift of electrons only. More $V_{DS}$ gives a steeper slope and more current.' },

      { t: 'say', prompt: 'Explain why no current flows from source to drain when $V_{GS} = 0$, even with $V_{DS} > 0$.', fig: 's3a_sdOffVds',
        chain: ['From source to drain the device is n+ p n+: two pn junctions back to back.', 'A potential barrier $eV_0$ sits between the source and the p region.', '$V_{DS}$ lowers the drain side only: the drain junction becomes more reverse biased.', 'The source barrier is unchanged, so electrons cannot diffuse into the channel.', 'So $I_{DS} = 0$. The gate is needed to lower the barrier.'],
        model: 'With no gate voltage the path from source to drain is n+ p n+, two back-to-back pn junctions. A potential barrier between the source and the channel stops electrons from the source diffusing into the channel. A positive $V_{DS}$ only reverse biases the drain-channel junction further and does not change the source barrier, so $I_{DS} = 0$.',
        keywords: ['n+ p n+', 'back-to-back', 'potential barrier', 'reverse biased', 'source', 'no diffusion'] },

      { t: 'draw', ref: 'Reader 4.3 question', prompt: 'Draw the band diagram of an n+ p n+ structure and of an n+ n n+ structure in Si (no bias). What happened to the potential barriers? Which gate bias does each match?',
        hint: 'Rule 2 first: one flat $E_F$. Then place each region\'s bands from its type.', fig: 's3a_sdPair',
        marks: ['Both: one flat $E_F$ all the way across', 'n+ p n+: p region bands **higher**, barrier $eV_0$ at each junction', 'n+ n n+: middle bands only a little higher, barrier almost gone', 'n+ p n+ labelled $V_{GS} < V_{th}$ (off)', 'n+ n n+ labelled $V_{GS} > V_{th}$ (on, inversion)'],
        trap: 'Drawing $E_F$ with steps in it. No voltage is applied, so $E_F$ is flat (Rule 2).' },

      { t: 'say', prompt: 'Explain how the gate voltage turns the channel on, and why the channel current is drift.', fig: 's3a_sdOn',
        chain: ['A positive $V_{GS}$ bends the surface bands down under the gate.', 'This lowers the barrier between the source and the channel (Rule 6).', 'Above $V_{th}$ electrons diffuse from the source into the channel: an n-type inversion layer.', 'Now the path is n+ n n+: no pn junctions.', 'A small $V_{DS}$ tilts the channel bands: a field. Electrons, the majority carriers there, drift to the drain.'],
        model: 'A positive gate voltage bends the bands down at the surface and lowers the potential barrier between the source and the channel. Above threshold electrons diffuse from the source into the channel and form an n-type inversion layer, so the path becomes n+ n n+. A drain voltage then creates an electric field along the channel, and the electrons, now majority carriers, drift from source to drain. The MOSFET is a majority carrier device.',
        keywords: ['lowers the barrier', 'inversion layer', 'n+ n n+', 'electric field', 'drift', 'majority carrier'] },

      { t: 'see', title: 'p-channel: turn the picture upside down', fig: 's3a_sdP', rules: [1, 4, 5], src: 'Reader 4.3 · Tutorial 3 answers, Q4',
        steps: [
          'p-channel MOSFET: **p+ n p+**. The gate is driven **negative** past $V_{th}$ (negative for enhancement mode). The channel inverts to **p-type**.',
          'The hole barrier at the source is now small. For holes a barrier is a **dip** in $E_V$: holes float up, so going down costs energy.',
          '$V_{DS} < 0$: the drain bands move **up** (Rule 5: the − side moves up). Holes **float up** the slope to the drain. $\\mathcal{E}$ points from source to drain.'
        ],
        note: 'Same rules, flipped: holes for electrons, up for down, minus for plus.' },

      { t: 'draw', ref: 'Tutorial 3 · Q4', prompt: 'Sketch the energy band diagram as a function of distance, from source to drain through the Si channel (i.e. along the length of the channel) of a p-channel enhancement mode MOSFET, when $V_{GS} \\gg V_{th}$ and $V_{DS}$ = small (bias in the triode region). Include source and drain regions.',
        hint: 'Triode means the channel is **on**: the gate is more negative than $V_{th}$. The official answer sheet reads "$V_{GS} \\gg V_{th}$" literally instead: the gate is then positive, the hole barrier grows to $e(V_0 + V_{GS})$ and the channel stays off. Same p+ n p+ picture either way; only the barrier height changes.',
        fig: { f: 's3a_sdP', o: { s: {} } },
        marks: ['Regions labelled p+ source, channel (n body, inverted to p), p+ drain', '$E_{FS}$ flat in the source; $E_{FD}$ **higher** by $e|V_{DS}|$ ($V_{DS} < 0$)', 'Small hole barrier (a dip in $E_V$) between source and channel', 'Channel bands slope **up** from source to drain', 'Holes drawn in the source and channel, moving to the drain', 'Field arrow from source to drain'],
        trap: 'Moving the drain bands down. For a p-channel device $V_{DS}$ is negative, so the drain bands go **up**.' },

      { t: 'recap', points: [
        'Source to drain below threshold: **n+ p n+**, flat $E_F$, a barrier $eV_0$ at the source. No current, whatever $V_{DS}$ does.',
        'The gate pulls the channel bands down: the **barrier shrinks** (Rule 6) and electrons from the source fill the channel: **n+ n n+**.',
        'Channel charge: $Q = C_{ox}(V_{GS} - V_{th})$.',
        'A small $V_{DS}$ tilts the channel (Rules 4, 5): electrons **drift** to the drain. Majority carriers, drift only (Rule 7).',
        'p-channel: the same picture upside down, holes float up, $V_{GS}$ and $V_{DS}$ negative.'
      ], next: 'Lesson 3.5 turns the drift in the tilted channel into the current equation $I_{DS}$.' }
    ]
  });


  /* ================= 3.1 The MOSFET: what it is ================= */
  SSD.lesson({
    id: '3.1', title: 'The MOSFET: what it is', time: 25,
    src: 'Slides 3: 1 to 8 · Reader 4, 4.1', tut: 'none (used by every Tutorial 3 question)',
    goals: [
      'Say why a transistor needs a third contact',
      'Draw and label the cross-section of an n-channel MOSFET (S, G, D, B, L, W)',
      'Quote the voltages relative to the source',
      'Name the two cuts: gate to bulk and source to drain',
      'Explain why no current flows with no gate voltage'
    ],
    need: 'Lesson 2.3 (the pn junction)', rules: [6],
    cards: [
      { t: 'see', title: 'Why a third contact?', fig: 's3a_why', src: 'Slide 3: 1 · Reader 4',
        steps: [
          'A diode has **2 contacts**. Its I-V curve is fixed when it is made: **one curve**.',
          'A transistor adds a **third contact** that controls the current between the other two. One I-V curve for each control voltage.'
        ],
        note: 'Two uses: a **switch** (on/off, digital) and an **amplifier** (a small signal on the control gives a bigger signal out, analogue). In a MOSFET the control works through an **electric field across a capacitor**.' },

      { t: 'see', title: 'Build an n-channel MOSFET', fig: 's3a_xsec', src: 'Slides 3: 3, 4, 7 · Reader fig. 2',
        steps: [
          'Start with a **p-type body** (substrate), with the bulk contact **B** underneath.',
          'Two heavily doped **n+** regions: the **source S** (supplies carriers) and the **drain D** (drains them). Each has an ohmic metal contact.',
          'Between them: a thin **SiO$_2$ gate oxide** with the **gate G** (metal or poly-Si) on top. Gate + oxide + silicon is a MOS capacitor.',
          'The **gate length** $L$ runs from source to drain. The **width** $W$ goes into the page. The **channel** forms just under the oxide.'
        ],
        note: 'n+ source and drain in a p body make an **n-channel** MOSFET. Swap every doping for a p-channel one.' },

      { t: 'see', title: 'Terminals and voltages', fig: 's3a_volts', src: 'Slide 3: 5, 13 · Reader 4.3 voltage conventions',
        steps: [
          'Four terminals: **S**ource, **G**ate, **D**rain, **B**ulk (body).',
          'Source and bulk are tied together and grounded (0 V).',
          'Every voltage is quoted **relative to the source**: $V_{GS}$ and $V_{DS}$. In an n-channel MOSFET $V_{DS}$ is positive.'
        ] },

      { t: 'check', src: 'Reader 4.3', q: 'Why is the body normally connected to the source?',
        options: ['So current can flow from body to drain', 'It keeps the drain-body pn junction reverse biased, so the drain is isolated from the source', 'It makes the gate oxide thinner'], correct: 1,
        why: 'With B at the source voltage and $V_{DS} > 0$, the p body to n+ drain junction is **reverse biased**. No current leaks from the drain until the gate makes a channel.' },

      { t: 'see', title: 'Two cuts, two band diagrams', fig: 's3a_cuts', src: 'Slides 3: 7, 14, 17',
        steps: [
          'Cut 1, **gate to bulk** (down through the gate): metal, oxide, p-Si. That is the **MOS capacitor** (lesson 3.2).',
          'Cut 2, **source to drain** along the surface: n+ p n+ (lesson 3.4).'
        ],
        note: 'Every MOSFET band diagram in the exam is one of these two cuts. **Say which one** you are drawing.' },

      { t: 'see', title: 'How a MOSFET is made', fig: 's3a_fab', src: 'Slide 3: 5 · Reader 4.1',
        steps: [
          'p-type substrate.',
          'Thermal oxidation: grow SiO$_2$ at about 1000 °C in pure O$_2$.',
          'Poly-Si deposition: the gate.',
          'Lithography and contact window opening: remove the oxide where S and D go.',
          'Donor implantation and thermal anneal: the **n+** source and drain.',
          'Lithography and metal deposition: the S and D contacts.',
          'Back contact: B.'
        ],
        note: 'The reader lists the basic process steps, repeated in a clean room: **lithography, implantation, etching, oxidation, deposition**.' },

      { t: 'check', src: 'Slide 3: 5', q: 'Which fabrication step makes the n+ source and drain?',
        options: ['Thermal oxidation', 'Donor implantation and thermal anneal', 'Metal deposition'], correct: 1,
        why: 'Donor atoms (for example P) are **implanted** through the contact windows, then annealed. That turns the p substrate into n+ there.' },

      { t: 'see', title: 'No gate voltage: two diodes back to back', fig: 's3a_b2b', rules: [6], src: 'Slides 3: 6, 7',
        steps: [
          'Apply only $V_{DS}$. Source to body is an n+ p junction: **unbiased**.',
          'Body to drain is a p n+ junction: **reverse biased** by $V_{DS}$.',
          'One junction always blocks: **no current**.'
        ],
        note: 'This is **enhancement mode**: normally off. The gate voltage must **create** a conducting path between source and drain, and then **controls** the size of the current (slide 6).' },

      { t: 'draw', prompt: 'Draw a labelled cross-section of an n-channel enhancement mode MOSFET.',
        hint: 'Bottom up: p body, two n+ wells, thin oxide between them, gate on top. Then the four contacts.', fig: 's3a_xsec',
        marks: ['p-type body (substrate) with bulk contact B', 'Two **n+** regions: source S and drain D, each with a metal contact', 'Thin SiO$_2$ gate oxide between them, gate G on top', 'Gate length $L$ marked from source to drain; $W$ into the page', 'Channel region marked just under the oxide'],
        trap: 'Doping the source and drain the same type as the body. For an n-channel MOSFET they are **n+** in a **p** body.' },

      { t: 'draw', prompt: 'On your cross-section, draw the two cuts used for band diagrams. Name what each cut gives.', fig: 's3a_cuts',
        marks: ['A vertical cut from the gate down to the bulk', 'Labelled: metal, oxide, p-Si = the MOS capacitor', 'A horizontal cut from source to drain just under the oxide', 'Labelled: n+ p n+ (with no gate voltage)'],
        trap: 'Drawing the source-to-drain cut deep in the body. It runs **along the surface**, where the channel forms.' },

      { t: 'say', prompt: 'Explain what the gate does in a MOSFET.', fig: 's3a_b2b',
        chain: ['The gate is a MOS capacitor: metal, oxide, silicon.', 'No current flows through the oxide; the gate only sets an electric field in the silicon.', 'With no gate voltage, source to drain is n+ p n+: back-to-back diodes, no current.', 'A gate voltage can create a conducting path between source and drain.', 'Its size controls how much current flows.'],
        model: 'The gate is the third, control contact. It is a MOS capacitor, so no current flows through it; it acts through the electric field across the oxide. With no gate voltage the source and drain form back-to-back pn junctions and no current flows. The voltage on the gate creates a conduction path between source and drain and controls the amplitude of the current.',
        keywords: ['control', 'MOS capacitor', 'electric field', 'back-to-back', 'conduction path', 'amplitude of the current'] },

      { t: 'say', prompt: 'What does "enhancement mode" mean, and why is the body tied to the source?',
        chain: ['Enhancement mode means normally off.', 'At $V_{GS} = 0$ there is no channel, so it does not conduct.', 'The gate must be driven past $V_{th}$ to make a channel.', 'The body is tied to the source.', 'Then the drain-body junction is always reverse biased, isolating drain from source.'],
        model: 'An enhancement mode MOSFET is normally off: at $V_{GS} = 0$ there is no channel and it does not conduct. A gate voltage beyond the threshold voltage is needed to create the channel. The body is connected to the source so that the drain-body pn junction is always reverse biased, which isolates the drain from the source when there is no channel.',
        keywords: ['normally off', 'no channel', 'threshold', 'body tied to source', 'reverse biased', 'isolated'] },

      { t: 'recap', points: [
        'A transistor has a **third contact** that controls the current: a family of I-V curves.',
        'n-channel MOSFET: **n+ source and drain** in a **p body**, thin oxide, gate on top. $L$ from S to D, $W$ into the page.',
        'Voltages are **relative to the source**. S and B are grounded; $V_{DS} > 0$.',
        'Two cuts: **gate to bulk** (MOS capacitor) and **source to drain** (n+ p n+).',
        'No gate voltage: back-to-back diodes, **no current**. Enhancement mode = normally off.'
      ], next: 'Lesson 3.2 draws the gate-to-bulk cut: how the gate voltage bends the bands.' }
    ]
  });


  /* ================= 3.3 C-V curve ================= */
  SSD.lesson({
    id: '3.3', title: 'The C-V curve', time: 40,
    src: 'Slides 3: 9 to 12 · Reader 4.2 pp. 61, 62', tut: 'Tutorial 3: Q2, Q7',
    goals: [
      'Explain why the MOS capacitance falls from $C_{ox}$ to $C_{min}$',
      'Calculate $C_{ox}$, $d_{max}$, $C_{depl}$ and $C_{min}$',
      'Draw and label the C-V curve of a MOS on p-type Si',
      'Draw two dopings on one graph and explain the difference',
      'Read a C-V curve backwards: type, $t_{ox}$ and $d_{max}$'
    ],
    need: 'Lesson 3.2', rules: [],
    cards: [
      { t: 'see', title: 'Where are the plates?', fig: 's3a_plates', src: 'Slides 3: 9 to 11 · Reader p. 61',
        steps: [
          '**Accumulation**: − on the metal, + holes right at the silicon surface. The plates are $t_{ox}$ apart: $C = C_{ox}$, the **largest** value.',
          '**Depletion**: the holes are pushed back by $d$. The depleted layer has no mobile carriers, so it is an insulator too. Two capacitors **in series**: $C$ drops.',
          '**Threshold**: $d$ stops at $d_{max}$. The inversion layer forms on top of it and screens the rest. $C$ stays at its minimum, $C_{min}$.'
        ],
        note: 'A thicker insulator means a smaller capacitance. Depletion adds insulator, so $C$ falls as $V_G$ rises.' },

      { t: 'eq', title: 'Oxide capacitance', given: false, src: 'Slide 3: 9 · Reader 4.2 eq. 3',
        tex: 'C_{ox} = \\dfrac{\\varepsilon_0\\,\\varepsilon_{ox}}{t_{ox}}',
        terms: [['C_{ox}', 'capacitance per area of the oxide, F/cm²'], ['\\varepsilon_0', '$8.85\\times10^{-14}$ F/cm'], ['\\varepsilon_{ox}', 'dielectric constant of SiO$_2$ (3.9 in the tutorial, 4 on the sheet)'], ['t_{ox}', 'oxide thickness, cm']],
        use: 'accumulation, or the maximum of a C-V curve: $C_{max} = C_{ox}$. Multiply by the gate area $WL$ for farads.',
        note: 'Units trap: with $\\varepsilon_0$ in F/cm, put $t_{ox}$ in cm. 10 nm = $10^{-6}$ cm.' },

      { t: 'eq', title: 'Two capacitors in series', given: false, src: 'Slides 3: 10, 11 · Reader 4.2 eq. 5',
        tex: '\\dfrac{1}{C} = \\dfrac{1}{C_{ox}} + \\dfrac{1}{C_{depl}}, \\qquad C_{depl} = \\dfrac{\\varepsilon_0\\,\\varepsilon_{Si}}{d}',
        terms: [['C_{depl}', 'capacitance per area of the depletion layer'], ['\\varepsilon_{Si}', 'dielectric constant of Si (11.8)'], ['d', 'depletion width. At threshold $d = d_{max}$, which gives $C_{min}$']],
        use: 'depletion and inversion. With $d = d_{max}$ it gives $C_{min}$.',
        note: 'Two different dielectrics: $\\varepsilon_{ox}$ for the oxide, $\\varepsilon_{Si}$ for the silicon. The official answer warns about this.' },

      { t: 'eq', title: 'Maximum depletion width', given: true, src: 'Reader 4.2 eq. 4 · exam sheet',
        tex: 'd_{max} = 2\\left[\\dfrac{\\varepsilon_0\\,\\varepsilon_{Si}\\,kT\\ln\\!\\left(N_A/n_i\\right)}{e^{2}N_A}\\right]^{1/2}',
        terms: [['d_{max}', 'depletion width at threshold (the sheet calls it $W_{depl}^{max}$), cm'], ['kT\\ln(N_A/n_i)', 'equals $e\\phi_F$. In numbers: $e\\times0.026\\ln(N_A/n_i)$, so one $e$ cancels and you divide by $eN_A$'], ['N_A', 'substrate doping, cm⁻³']],
        use: 'you need $C_{min}$, or the depletion width at threshold.',
        note: 'It is the one-sided depletion width with $\\phi_s = 2\\phi_F$: $d_{max} = \\sqrt{2\\varepsilon_0\\varepsilon_{Si}\\,2\\phi_F/(eN_A)}$. Same number.' },

      { t: 'see', title: 'The C-V curve', fig: { f: 's3a_cv', o: {} }, src: 'Reader fig. 6',
        steps: [
          'Negative $V_{GS}$: **accumulation**. Flat at $C_{ox}$.',
          'Positive $V_{GS}$: **depletion**. $d$ grows, so $C$ falls.',
          'At $V_{th}$: $d = d_{max}$. In **inversion** $C$ stays flat at $C_{min}$.'
        ],
        note: 'This is the course figure (reader fig. 6), measured at low frequency. Draw it this way in the exam.' },

      { t: 'play', title: 'Change the doping and the oxide', widget: 's3a_cv',
        predict: { q: 'You raise the substrate doping $N_A$. What happens to $C_{min}$?',
          options: ['It goes down', 'It goes up', 'No change'], correct: 1,
          why: 'More fixed ions per cm³ means the charge is held in a thinner layer: $d_{max}$ is **smaller**. A thinner insulator gives a **bigger** $C_{depl}$, so $C_{min}$ goes up.' },
        look: ['Doping changes $C_{min}$ and $V_{th}$, not $C_{ox}$.', 'The oxide thickness changes $C_{ox}$: thinner oxide, bigger $C_{ox}$.', 'Higher doping needs a larger $V_{th}$: more ions to deplete before inversion.'] },

      { t: 'tut', ref: 'Tutorial 3 · Q2', q: 'A depletion region with width $d$ is formed when a positive voltage is applied to a Si MOS capacitor with p-type substrate, $N_A = 10^{16}\\ \\text{cm}^{-3}$. The intrinsic carrier concentration is $n_i \\approx 1.5\\times10^{10}\\ \\text{cm}^{-3}$. The maximum depletion width $d_{max}$ occurs at threshold, $V_{GS} = V_{th}$, and is given by $d_{max} = 2\\left[\\varepsilon_s\\varepsilon_0 k_BT\\ln(N_A/n_i)/(e^2N_A)\\right]^{1/2}$ with $\\varepsilon_s = 11.8$, $\\varepsilon_{ox} = 3.9$, $T = 300$ K, $k_BT/e = 0.026$ V. Calculate the maximum capacitance and the minimum capacitance (per area) when the thickness of the oxide is $t_{ox} = 10$ nm.',
        steps: [
          { h: 'Maximum C: accumulation, oxide only', b: '$t_{ox} = 10\\ \\text{nm} = 10^{-6}$ cm.\n\n$$C_{max} = C_{ox} = \\dfrac{\\varepsilon_0\\varepsilon_{ox}}{t_{ox}} = \\dfrac{8.85\\times10^{-14}\\times3.9}{10^{-6}} = 3.45\\times10^{-7}\\ \\text{F/cm}^2$$' },
          { h: 'Fermi potential', b: '$$\\phi_F = 0.026\\,\\ln\\!\\left(\\dfrac{10^{16}}{1.5\\times10^{10}}\\right) = 0.026\\times13.41 = 0.349\\ \\text{V}$$' },
          { h: 'Maximum depletion width', b: '$$d_{max} = 2\\sqrt{\\dfrac{8.85\\times10^{-14}\\times11.8\\times0.349}{1.6\\times10^{-19}\\times10^{16}}} = 3.02\\times10^{-5}\\ \\text{cm} = 302\\ \\text{nm}$$' },
          { h: 'Depletion capacitance: use $\\varepsilon_{Si}$', b: '$$C_{depl} = \\dfrac{\\varepsilon_0\\varepsilon_{Si}}{d_{max}} = \\dfrac{8.85\\times10^{-14}\\times11.8}{3.02\\times10^{-5}} = 3.46\\times10^{-8}\\ \\text{F/cm}^2$$' },
          { h: 'Minimum C: series', b: '$$C_{min} = \\dfrac{C_{ox}C_{depl}}{C_{ox}+C_{depl}} = \\dfrac{3.45\\times10^{-7}\\times3.46\\times10^{-8}}{3.45\\times10^{-7}+3.46\\times10^{-8}} = 3.15\\times10^{-8}\\ \\text{F/cm}^2$$\n\nThe official sheet rounds this to $3.14\\times10^{-8}$ F/cm² (314 µF/m²).' }
        ],
        ans: '$C_{max} = C_{ox} = 3.45\\times10^{-7}\\ \\text{F/cm}^2$; $d_{max} = 302$ nm; $C_{min} \\approx 3.15\\times10^{-8}\\ \\text{F/cm}^2$ (about 9% of $C_{ox}$).' },

      { t: 'draw', ref: 'Reader 4.2 question', prompt: 'Draw the C-V characteristics of two MOS capacitors on the same graph. Same area, same oxide thickness, both on p-type substrate, but different doping. Point out what is different.',
        hint: 'Same oxide: same top. Then think about $d_{max}$.', fig: { f: 's3a_cv', o: { two: [1e16, 1e17] } },
        marks: ['Both curves start at the **same** $C_{ox}$ in accumulation', 'Higher doping: **higher** $C_{min}$', 'Higher doping: **larger** $V_{th}$', 'Both flat after their own $V_{th}$', 'Curves labelled with their doping'],
        trap: 'Moving $C_{ox}$. $C_{ox}$ depends only on the oxide, and the oxide is the same.' },

      { t: 'say', prompt: 'Explain why the two C-V curves differ.', fig: { f: 's3a_cv', o: { two: [1e16, 1e17] } },
        chain: ['Same oxide, so the same $C_{ox}$ in accumulation.', 'Higher doping holds the depletion charge in a thinner layer: $d_{max}$ is smaller.', 'A thinner depletion layer gives a bigger $C_{depl}$.', 'So $C_{min}$ (series of $C_{ox}$ and $C_{depl}$) is higher.', 'More ions must be uncovered before inversion, so $V_{th}$ is larger.'],
        model: 'Both MOS capacitors have the same oxide, so the maximum capacitance $C_{ox}$ in accumulation is the same. The more heavily doped substrate has a smaller maximum depletion width, because $d_{max}$ falls as $N_A$ rises. Its depletion capacitance is therefore larger and its minimum capacitance is higher. It also needs a larger gate voltage to reach inversion, so its threshold voltage is larger.',
        keywords: ['same $C_{ox}$', 'smaller $d_{max}$', 'larger $C_{depl}$', 'higher $C_{min}$', 'larger $V_{th}$'] },

      { t: 'check', fig: 's3a_cvN', q: 'A MOS on **n-type** Si. In which direction of $V_{GS}$ does the capacitance stay at $C_{ox}$?',
        options: ['Negative $V_{GS}$', 'Positive $V_{GS}$'], correct: 1,
        why: 'Everything flips. A **positive** gate pulls the majority electrons to the surface: accumulation, $C = C_{ox}$. A negative gate depletes, then inverts to holes, so $V_{th}$ is negative. An n-type substrate means a **p-channel** MOSFET.' },

      { t: 'tut', ref: 'Tutorial 3 · Q7', q: 'The capacitance-voltage characteristic of a MOSFET is given in figure 2: $C$ is $3.45\\times10^{-7}$ F/cm² at $V_{GS} \\ge 0$ and falls to $7.93\\times10^{-8}$ F/cm² for negative $V_{GS}$. Give the type of the MOSFET (n or p-channel) and determine the thickness of the oxide and the maximum width of the depletion layer in the substrate (bulk). $\\varepsilon_0 = 8.85\\times10^{-14}$ F/cm, $\\varepsilon_{Si} = 11.8$, $\\varepsilon_{SiO_2} = 3.9$.',
        steps: [
          { h: 'Type', b: '$C$ is at its maximum with no gate voltage and falls for **negative** $V_{GS}$. So negative $V_{GS}$ depletes: the substrate is **n-type**, $V_{th}$ is negative.\n\nn-type substrate: a **p-channel** MOSFET.' },
          { h: 'Oxide thickness from $C_{max}$', b: '$$t_{ox} = \\dfrac{\\varepsilon_0\\varepsilon_{ox}}{C_{max}} = \\dfrac{8.85\\times10^{-14}\\times3.9}{3.45\\times10^{-7}} = 1.0\\times10^{-6}\\ \\text{cm} = 10\\ \\text{nm}$$' },
          { h: 'Depletion capacitance from $C_{min}$', b: 'Rearrange the series formula:\n\n$$C_{depl} = \\dfrac{C_{min}C_{ox}}{C_{ox}-C_{min}} = \\dfrac{7.93\\times10^{-8}\\times3.45\\times10^{-7}}{3.45\\times10^{-7}-7.93\\times10^{-8}} = 1.03\\times10^{-7}\\ \\text{F/cm}^2$$' },
          { h: 'Maximum depletion width', b: '$$d_{max} = \\dfrac{\\varepsilon_0\\varepsilon_{Si}}{C_{depl}} = \\dfrac{8.85\\times10^{-14}\\times11.8}{1.03\\times10^{-7}} = 1.01\\times10^{-5}\\ \\text{cm} = 101\\ \\text{nm}$$' }
        ],
        ans: 'p-channel MOSFET (n-type substrate); $t_{ox} = 10$ nm; $d_{max} = 1.01\\times10^{-5}$ cm $\\approx 101$ nm.' },

      { t: 'draw', prompt: 'Draw the C-V characteristic of a MOS on p-type silicon. Label the three regions, $C_{ox}$, $C_{min}$ and $V_{th}$.',
        hint: 'High on the left, falls, flat on the right.', fig: { f: 's3a_cv', o: {} },
        marks: ['Axes: $C$ up, $V_{GS}$ across', 'Flat at $C_{ox}$ for negative $V_{GS}$: **accumulation**', 'Falling part for positive $V_{GS}$: **depletion**', '$V_{th}$ marked where it stops falling: maximum depletion width reached', 'Flat at $C_{min}$ after $V_{th}$: **inversion**'],
        trap: 'Drawing it falling for negative voltage. For p-type Si, negative gate = accumulation = maximum $C$.' },

      { t: 'say', prompt: 'Explain the shape of the C-V curve of a MOS on p-type silicon.', fig: { f: 's3a_cv', o: {} },
        chain: ['Negative gate: holes accumulate at the surface, so only the oxide separates the charges: $C = C_{ox}$.', 'Positive gate: holes are repelled and a depletion region forms.', 'It adds a second insulator in series, so $C$ falls as $d$ grows.', 'At $V_{th}$ the depletion width reaches $d_{max}$ and an inversion layer forms.', 'Beyond that $d$ stays at $d_{max}$, so $C$ stays at $C_{min}$.'],
        model: 'Under negative bias, holes accumulate at the oxide interface and the capacitance is set by the oxide thickness only: $C = C_{ox}$. With a positive voltage the region under the oxide is depleted of mobile carriers and becomes an insulator, so the total insulator thickness increases and the capacitance falls. At the threshold voltage the depletion width is maximum and an inversion layer forms, giving a series connection of the oxide and depletion capacitances: $C_{min}$.',
        keywords: ['accumulation', '$C_{ox}$', 'depletion', 'series', '$d_{max}$', '$C_{min}$'] },

      { t: 'recap', points: [
        'Accumulation: $C = C_{ox} = \\varepsilon_0\\varepsilon_{ox}/t_{ox}$, the largest value.',
        'Depletion: oxide and depletion layer in series. $1/C = 1/C_{ox} + 1/C_{depl}$, $C_{depl} = \\varepsilon_0\\varepsilon_{Si}/d$.',
        'At $V_{th}$: $d = d_{max}$ (on the sheet), $C = C_{min}$, flat after that.',
        'Higher doping: same $C_{ox}$, smaller $d_{max}$, higher $C_{min}$, larger $V_{th}$.',
        'Read it backwards: $C_{max}$ gives $t_{ox}$, $C_{min}$ gives $d_{max}$, the side it falls on gives the type.'
      ], next: 'Lesson 3.4 turns to the other cut: from source to drain.' }
    ]
  });

})();
