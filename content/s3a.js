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

})();
