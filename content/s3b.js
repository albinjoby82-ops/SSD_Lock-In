/* Stage 3, second half: lessons 3.5 to 3.9. The drain current, pinch-off, the types, the small-signal model, the checkpoint. */
(function () {

  /* ================= 3.5 ================= */
  SSD.lesson({
    id: '3.5', title: 'The drain current', time: 35,
    src: 'Slides 3: 21 to 38 · Reader 4.3', tut: 'none (the method is used in Tutorial 3: Q5, Q6, Q8)',
    goals: [
      'Draw the set-up: an nMOS with $V_{GS} > V_{th}$ and a small $V_{DS}$, with the channel as a wedge',
      'Explain why the channel is thinner at the drain end',
      'Derive the triode equation in five short steps',
      'Say what each term does, and why the MOSFET is a voltage-controlled resistor at small $V_{DS}$'
    ],
    need: 'Lessons 3.1 to 3.4 (MOS capacitor, threshold, source to drain band diagram)', rules: [4, 7],
    cards: [
      { t: 'see', title: 'The set-up', fig: 's3b_setup', src: 'Slides 3: 23, 32 · Reader fig. 10',
        steps: [
          'An n-channel MOSFET (**nMOS**): n+ source and drain in a p body. Source and body sit at 0 V.',
          '$V_{GS} > V_{th}$ makes an **inversion layer** of electrons under the gate. This layer is the **channel**. $V_{DS} > 0$ is put on the drain.',
          'Electrons enter at the source and leave at the drain. The current $I_{DS}$ flows the other way: into the drain.',
          'Put an axis along the channel: $x = 0$ at the source end, $x = L$ at the drain end. The channel voltage $V(x)$ goes from 0 to $V_{DS}$.'
        ] },

      { t: 'see', title: 'Band picture: the electrons drift', fig: 's3b_driftBand', rules: [4, 5, 7], src: 'Slides 3: 21 to 23 · Reader fig. 11',
        steps: [
          'Source to drain through the channel. The gate has inverted the channel, so the **barrier** at the source is small.',
          'Rule 5: $V_{DS}$ on the drain moves its side down by $eV_{DS}$. The channel bands now **tilt**.',
          'Rule 4: a slope is a field. Electrons **roll down** from source to drain. That is **drift**.'
        ],
        note: 'Electrons are the **majority carriers** in the channel. The channel is uniform, so there is no diffusion. The MOSFET current is **drift only**.' },

      { t: 'check', src: 'Slide 3: 23', q: 'The electron current is $J_n = e\\mu_n n\\mathcal{E} + eD_n\\dfrac{dn}{dx}$. Which part do we keep for the channel current?',
        options: ['Only the drift term $e\\mu_n n\\mathcal{E}$', 'Only the diffusion term', 'Both, they are equal'], correct: 0,
        why: 'The channel is one **majority carrier** layer under a field. Drift only. The hole current is dropped too: no holes in an n channel.', rules: [7] },

      { t: 'see', title: 'Step 1: the channel is a capacitor plate', fig: 's3b_capStep', src: 'Slide 3: 25 · Reader eq. 1, 2',
        steps: [
          'Start with $V_{DS} = 0$. Gate, oxide and channel make a **parallel plate capacitor**. $C_{ox}$ is its capacitance per area.',
          'Charge on a capacitor: $Q = CV$. Assume the channel charge is **zero** at $V_{GS} = V_{th}$. So only the voltage above threshold, $V_{GS} - V_{th}$, makes channel charge.',
          'The channel charge is electrons, so it is negative. Per area of gate it is the same everywhere.'
        ] },

      { t: 'eq', title: 'Channel charge per area ($V_{DS} = 0$)', given: false,
        tex: 'Q_n = -C_{ox}\\,(V_{GS} - V_{th}) \\qquad C_{ox} = \\dfrac{\\varepsilon_0\\varepsilon_{ox}}{t_{ox}}',
        terms: [['Q_n', 'channel charge per area of gate, C/cm² (negative: electrons)'], ['C_{ox}', 'oxide capacitance per area, F/cm²'], ['V_{GS} - V_{th}', 'the gate voltage above threshold: only this part makes channel charge'], ['t_{ox}', 'oxide thickness']],
        use: 'the channel is on and $V_{DS} = 0$. Step 2 adds $V(x)$.' },

      { t: 'see', title: 'Step 2: the channel is a wedge', fig: 's3b_wedge', src: 'Slides 3: 26 to 31 · Reader eq. 3',
        steps: [
          'Zoom in. The gate is at $V_{GS}$ **all along**. The source end of the channel is at 0 V, the drain end at $V_{DS}$.',
          '$V(x)$ rises along the channel, from 0 at the source to $V_{DS}$ at the drain.',
          'So the voltage **across the oxide** is $V_{GS} - V(x)$. It is $V_{GS}$ at the source end and only $V_{GS} - V_{DS}$ at the drain end.',
          'Less voltage across the oxide means less channel charge. The layer is **thick at the source and thin at the drain**: a wedge.'
        ] },

      { t: 'play', title: 'Squeeze the drain end', widget: 's3b_wedge',
        intro: 'Here $V_{th} = 1$ V.',
        predict: { q: '$V_{GS} = 3$ V. You raise $V_{DS}$ from 0 V. What happens to the channel at the **drain** end?',
          options: ['It gets thicker', 'It gets thinner', 'It stays the same'], correct: 1,
          why: 'The drain end sees only $V_{GS} - V_{DS}$ across the oxide. Less voltage, less charge, a thinner layer.' },
        look: ['At $V_{DS} = 0$ the layer is flat.', 'The **source end never changes**: it always sees $V_{GS}$.', 'Push $V_{DS}$ up to $V_{GS} - V_{th}$. The drain end reaches zero. Keep that picture for lesson 3.6.'] },

      { t: 'eq', title: 'Channel charge at position x', given: false,
        tex: 'Q_n(x) = -C_{ox}\\,\\big(V_{GS} - V(x) - V_{th}\\big)',
        terms: [['Q_n(x)', 'channel charge per area at position $x$'], ['V(x)', 'channel voltage at $x$: 0 at the source, $V_{DS}$ at the drain'], ['V_{GS} - V(x)', 'the voltage across the oxide at $x$']],
        use: 'the device is on and $V_{DS} > 0$. Put $V(x) = 0$ to get back step 1.' },

      { t: 'see', title: 'Step 3: charge times speed is current', fig: 's3b_slab', rules: [4], src: 'Slides 3: 32 to 36 · Reader eq. 4, 5',
        steps: [
          'Look down on the channel. It is a sheet of electrons, width $W$, length $L$.',
          'Take a strip at $x$. Its charge per area is $Q_n(x)$.',
          'The electrons move at speed $v_e$. Each second, a piece $v_e$ long and $W$ wide passes $x$. So $I_{DS} = -Q_n(x)\\,W\\,v_e$.',
          'Drift speed = mobility times field: $v_e = \\mu_e \\dfrac{dV}{dx}$. Put both in: $I_{DS} = C_{ox}W\\mu_e\\,(V_{GS} - V - V_{th})\\dfrac{dV}{dx}$.'
        ],
        note: 'The minus sign in $-Q_n$ cancels the minus in $Q_n$: the current is positive, into the drain.' },

      { t: 'see', title: 'Step 4: integrate as an area', fig: 's3b_area', src: 'Slide 3: 37 · Reader eq. 6',
        steps: [
          '$I_{DS}$ is the same at every $x$ (no charge piles up). Multiply by $dx$ and integrate: $\\int_0^L I_{DS}\\,dx = C_{ox}W\\mu_e\\int_0^{V_{DS}} (V_{GS} - V_{th} - V)\\,dV$. The left side is $I_{DS}L$.',
          'The right-hand integral is the **area** under a straight line that falls as $V$ rises.',
          'Area = rectangle $(V_{GS} - V_{th})V_{DS}$ minus a triangle $\\tfrac12 V_{DS}^2$. Divide by $L$: that is the **triode equation**.'
        ] },

      { t: 'eq', title: 'The triode equation', given: true,
        tex: 'I_{DS} = \\dfrac{\\mu\\,C_{ox}\\,W}{L}\\left[(V_{GS} - V_{th})\\,V_{DS} - \\dfrac{V_{DS}^{2}}{2}\\right]',
        terms: [['\\mu', 'mobility of the channel carriers (electrons in nMOS, holes in pMOS)'], ['C_{ox}', 'oxide capacitance per area, $\\varepsilon_0\\varepsilon_{ox}/t_{ox}$'], ['W', 'channel (gate) width'], ['L', 'channel (gate) length'], ['V_{th}', 'threshold voltage']],
        use: 'the channel is on and not pinched off: $V_{GS} > V_{th}$ **and** $V_{DS} \\le V_{GS} - V_{th}$. This is the **triode** region.',
        note: 'On the formula sheet. Learn when it is valid, and the five steps that give it.' },

      { t: 'play', title: 'What each term does', widget: 's3b_terms',
        predict: { q: 'You make the gate twice as long ($L \\times 2$). What happens to the current?',
          options: ['It doubles', 'It halves', 'No change'], correct: 1,
          why: 'Same $V_{DS}$ over twice the length: half the field, so the electrons move at half the speed. $I_{DS} \\propto 1/L$.' },
        look: ['$W$, $C_{ox}$ and $\\mu$ multiply the current. $L$ divides it.', 'Every curve stops rising at $V_{DS} = V_{GS} - V_{th}$. The equation stops there too.', 'pMOS: holes have a lower $\\mu$, so the same size device gives less current.'] },

      { t: 'see', title: 'Small $V_{DS}$: a resistor set by the gate', fig: { f: 's3b_fan', o: { st: true } }, src: 'Slide 3: 38 · Reader 4.3.1',
        steps: [
          'Make $V_{DS}$ very small. The $V_{DS}^2/2$ term is tiny, so $I_{DS} \\approx \\dfrac{\\mu C_{ox}W}{L}(V_{GS} - V_{th})\\,V_{DS}$.',
          '$I_{DS}$ is proportional to $V_{DS}$: a straight line through the origin, like **Ohm\'s law**.',
          'A bigger $V_{GS}$ gives a steeper line.',
          'So the resistance is $R = \\dfrac{L}{\\mu C_{ox}W(V_{GS} - V_{th})}$. The gate sets it: a **voltage-controlled resistor**.'
        ] },

      { t: 'check', q: 'Is the triode equation valid for $V_{GS} = 3$ V, $V_{th} = 1$ V, $V_{DS} = 3$ V?',
        options: ['Yes, the channel is on', 'No: $V_{DS}$ is bigger than $V_{GS} - V_{th} = 2$ V', 'No: $V_{GS}$ is below $V_{th}$'], correct: 1,
        why: 'Both conditions must hold: $V_{GS} > V_{th}$ **and** $V_{DS} \\le V_{GS} - V_{th}$. Here $3 > 2$, so the channel is pinched off. Lesson 3.6.' },

      { t: 'draw', prompt: 'Draw an nMOS cross-section with $V_{GS} > V_{th}$ and a small $V_{DS} > 0$. Show the channel shape, and sketch $V(x)$ under it.',
        hint: 'Gate at $V_{GS}$ everywhere. What does the oxide feel at each end?',
        fig: 's3b_wedge',
        marks: ['n+ source and drain in a p body, gate on a thin oxide', 'Channel layer under the oxide, from source to drain', 'Channel **thick at the source**, **thin at the drain** (a wedge)', '$V(x)$ a rising line, 0 at $x = 0$ to $V_{DS}$ at $x = L$', 'Oxide voltage labelled: $V_{GS}$ at the source end, $V_{GS} - V_{DS}$ at the drain end'],
        trap: 'Drawing the wedge the wrong way round. The drain end is the **thin** end, because the drain voltage is closest to the gate voltage.' },

      { t: 'say', prompt: 'Explain why the inversion layer is thinner at the drain end than at the source end when $V_{DS} > 0$.',
        chain: ['The gate is at $V_{GS}$ along the whole channel.', 'The channel voltage $V(x)$ rises from 0 at the source to $V_{DS}$ at the drain.', 'So the voltage across the oxide, $V_{GS} - V(x)$, falls towards the drain.', 'The channel charge is $Q_n(x) = -C_{ox}(V_{GS} - V(x) - V_{th})$, so it falls too.', 'Less charge means a thinner inversion layer at the drain end.'],
        model: 'The voltage across the gate oxide at point $x$ is $V_{GS} - V(x)$, where $V(x)$ rises from 0 at the source to $V_{DS}$ at the drain. The inversion charge per area is $Q_n(x) = -C_{ox}(V_{GS} - V(x) - V_{th})$, so it is largest at the source and smallest at the drain. The inversion layer is therefore thick at the source end and thin at the drain end.',
        keywords: ['voltage across the oxide', 'inversion charge', 'oxide capacitance', 'thinner at the drain'] },

      { t: 'draw', prompt: 'Derive the triode equation on paper. Five lines, no notes.',
        hint: 'Charge, wedge, current, speed, integrate.',
        fig: { f: 's3b_area', o: {} },
        marks: ['1: $Q_n = -C_{ox}(V_{GS} - V_{th})$ at $V_{DS} = 0$', '2: $Q_n(x) = -C_{ox}(V_{GS} - V(x) - V_{th})$', '3: $I_{DS} = -Q_n(x)\\,W\\,v_e$', '4: $v_e = \\mu\\,dV/dx$', '5: integrate $x$ from 0 to $L$ and $V$ from 0 to $V_{DS}$, divide by $L$: triode equation'],
        trap: 'Integrating $dx$ on both sides. Move $dx$ over: $I_{DS}\\,dx$ on the left, $dV$ on the right. $I_{DS}$ is a constant, so the left side is $I_{DS}L$.' },

      { t: 'say', prompt: 'Put the derivation of the MOSFET drain current in order, in words.',
        chain: ['Gate, oxide and channel form a capacitor: $Q_n = -C_{ox}(V_{GS} - V_{th})$.', 'With $V_{DS} > 0$ the oxide voltage at $x$ is $V_{GS} - V(x)$, so $Q_n(x) = -C_{ox}(V_{GS} - V(x) - V_{th})$.', 'The current is charge per second passing $x$: $I_{DS} = -Q_n(x)Wv_e$.', 'The carriers drift: $v_e = \\mu\\,dV/dx$.', '$I_{DS}$ is the same at every $x$, so integrate from source to drain.', 'Result: the triode equation, valid for $V_{DS} \\le V_{GS} - V_{th}$.'],
        model: 'The gate, oxide and channel act as a capacitor, so the inversion charge per area is $Q_n(x) = -C_{ox}(V_{GS} - V(x) - V_{th})$, where $V_{GS} - V(x)$ is the voltage across the oxide at $x$. The current is the charge passing $x$ per second, $I_{DS} = -Q_n W v_e$, and the electrons drift with $v_e = \\mu_e\\,dV/dx$. Because $I_{DS}$ is the same at every point, integrating from $x = 0$ to $L$ (and $V = 0$ to $V_{DS}$) gives $I_{DS} = \\frac{\\mu C_{ox} W}{L}[(V_{GS} - V_{th})V_{DS} - V_{DS}^2/2]$, valid for $V_{DS} \\le V_{GS} - V_{th}$.',
        keywords: ['capacitor', 'inversion charge', 'drift', 'mobility', 'integrate', 'triode'] },

      { t: 'recap', points: [
        'The channel current is **drift of majority carriers**. No diffusion.',
        'Channel charge: $Q_n(x) = -C_{ox}(V_{GS} - V(x) - V_{th})$. Thick at the source, **thin at the drain**.',
        'Charge × width × speed, then integrate: the **triode equation**.',
        'Valid only for $V_{GS} > V_{th}$ and $V_{DS} \\le V_{GS} - V_{th}$.',
        'Small $V_{DS}$: straight lines, a **voltage-controlled resistor**.'
      ], next: 'Push $V_{DS}$ up to $V_{GS} - V_{th}$. The drain end of the wedge reaches zero: **pinch-off**.' }
    ]
  });

  /* ================= 3.6 ================= */
  SSD.lesson({
    id: '3.6', title: 'Pinch-off, saturation and real curves', time: 35,
    src: 'Slides 3: 38 to 48 · Reader 4.3.1, 4.3.2', tut: 'Tutorial 3: Q5',
    goals: [
      'Draw the channel at pinch-off and beyond, and give the pinch-off condition',
      'Explain why current still flows after pinch-off, and why it stops rising',
      'Draw the family of output curves with the pinch-off line, the triode and saturation regions',
      'Explain channel length modulation and the Early voltage $V_A$',
      'Tell an output characteristic from a transfer characteristic'
    ],
    need: 'Lesson 3.5', rules: [4, 6, 7],
    cards: [
      { t: 'see', title: 'Raise $V_{DS}$: the wedge closes', fig: 's3b_pinchXs', src: 'Slides 3: 30, 31, 38 · Reader 4.3.1',
        steps: [
          'Small $V_{DS}$: the channel is a wedge. It still reaches the drain. This is the **triode** region.',
          'At $V_{DS} = V_{GS} - V_{th}$ the drain end sees only $V_{th}$ across the oxide. That is not enough to invert. The channel charge at the drain end is **zero**: **pinch-off**.',
          'Raise $V_{DS}$ further. The pinch point moves a little **towards the source**. Between it and the drain the silicon is **depleted**: no free electrons.'
        ] },

      { t: 'eq', title: 'The pinch-off condition', given: false,
        tex: 'V_{DS,sat} = V_{GS} - V_{th}',
        terms: [['V_{DS,sat}', 'the drain voltage where pinch-off starts (onset of saturation)'], ['V_{GS} - V_{th}', 'gate voltage above threshold']],
        use: 'you need to know the region. $V_{DS} < V_{GS} - V_{th}$: triode. $V_{DS} \\ge V_{GS} - V_{th}$: saturation.',
        note: 'Where it comes from: the oxide voltage at the drain end is $V_{GS} - V_{DS}$. Set it equal to $V_{th}$.' },

      { t: 'see', title: 'Band picture at pinch-off', fig: 's3b_pinchBand', rules: [4, 6], src: 'Slides 3: 40, 41, 43 · Reader 4.3.1',
        steps: [
          'Source to drain at pinch-off. The source barrier is set by the gate. The channel has a gentle slope. The pinched-off part near the drain is a **steep drop**: it is a depletion region with a strong field.',
          'Rule 4: electrons that reach the pinch point **roll down** the steep drop. The strong field sweeps them into the drain.',
          'Raise $V_{DS}$ (blue). **Only the steep drop grows.** The source barrier and the channel slope stay the same. Rule 6: same barrier, same supply, **same current**.'
        ],
        note: 'The extra $V_{DS}$ is dropped across the pinched-off region near the drain, not across the channel.' },

      { t: 'say', prompt: 'The pinched-off region has no free electrons. Explain why current still flows through it.',
        src: 'Slide 3: 43',
        chain: ['The pinched-off region is a depletion region between the channel and the drain.', 'It has a strong field: the channel-drain junction is reverse biased.', 'Electrons that reach the pinch point from the channel are swept across by this field.', 'This is like a reverse-biased pn junction: its current is set by the supply of carriers that arrive, not by the region itself.', 'The supply is set by the source barrier and the channel, so the current continues.'],
        model: 'The pinched-off region is a depletion region at the reverse-biased channel-drain junction, so it has a strong electric field. Electrons arriving at the pinch point from the channel are swept across it by this field into the drain. As in a reverse-biased pn diode, the current is limited by the supply of carriers, which is controlled by the source-channel barrier and the channel, so current still flows.',
        keywords: ['depletion region', 'reverse biased', 'strong electric field', 'swept across', 'supply of carriers', 'source-channel barrier'] },

      { t: 'check', q: 'Beyond pinch-off you raise $V_{DS}$ by 1 V. Where is most of that extra volt dropped?',
        options: ['Along the channel', 'Across the pinched-off region near the drain', 'Across the source barrier'], correct: 1,
        why: 'The pinched-off region is depleted, so it is very resistive. The extra voltage drops across it. The field in the channel hardly changes, so the current hardly changes.' },

      { t: 'eq', title: 'Saturation current (ideal)', given: false, fig: { f: 's3b_area', o: { sat: true, st: {} } }, src: 'Slide 3: 38 · Reader eq. 7',
        tex: 'I_{DS,sat} = \\dfrac{\\mu\\,C_{ox}\\,W}{2L}\\,(V_{GS} - V_{th})^{2}',
        terms: [['I_{DS,sat}', 'drain current in saturation: flat, it does not depend on $V_{DS}$'], ['V_{GS} - V_{th}', 'gate voltage above threshold, squared'], ['\\mu C_{ox} W / L', 'the same factor as the triode equation']],
        use: 'the device is in saturation: $V_{GS} > V_{th}$ and $V_{DS} \\ge V_{GS} - V_{th}$.',
        note: 'Not on the sheet, but quick to get: put $V_{DS} = V_{GS} - V_{th}$ into the triode equation. The area becomes the whole triangle, $\\tfrac12(V_{GS} - V_{th})^2$.' },

      { t: 'see', title: 'The family of output curves', fig: { f: 's3b_family', o: { st: true } }, src: 'Slides 3: 38, 44 · Reader fig. 13',
        steps: [
          'One curve for each $V_{GS}$. Each rises, bends over, then goes **flat**. A bigger $V_{GS}$ gives a higher curve.',
          'Join the knees: the red dashed **pinch-off line**, $V_{DS} = V_{GS} - V_{th}$. It is a parabola, $I = \\tfrac{\\mu C_{ox}W}{2L}V_{DS}^2$.',
          'Left of the line: **triode** region. Right of the line: **saturation** region.',
          'Triode: a **voltage-controlled resistor**. Saturation: a **voltage-controlled current source**. In both, $V_{GS}$ is the control.'
        ],
        note: 'MOSFET "saturation" means the **flat** part. In a BJT the same word means something else. Do not mix them up.' },

      { t: 'play', title: 'Drive the MOSFET', widget: 's3b_ivx',
        intro: 'Here $V_{th} = 1$ V. The dot is the operating point. The thick curve is your $V_{GS}$.',
        predict: { q: '$V_{GS} = 3$ V. You raise $V_{DS}$ from 2 V to 5 V. What does $I_{DS}$ do?',
          options: ['It rises in proportion to $V_{DS}$', 'It stays about the same', 'It drops to zero'], correct: 1,
          why: '$V_{GS} - V_{th} = 2$ V, so the channel pinches off at $V_{DS} = 2$ V. After that the current is flat.' },
        look: ['Watch the drain end of the channel reach zero exactly when the dot crosses the red line.', 'In saturation only the depleted gap changes. The dot slides along a flat line.', 'Change $V_{GS}$ instead: the dot jumps to another curve. The gate is the control.', 'Set $V_{GS} \\le 1$ V: no channel, no current.'] },

      { t: 'see', title: 'Recipe: one output curve and its two cross-sections', fig: 's3b_q5', src: 'Tutorial 3 · Q5 answer',
        steps: [
          'Axes $I_{DS}$ up, $V_{DS}$ across. Start at the origin. Rise, curving over (triode).',
          'At $V_{DS} = V_{GS} - V_{th}$ the curve goes **flat**. Mark that knee: **pinch-off**. Label triode on the left, saturation on the right.',
          'Cross-section (i), triode: the channel is a **wedge** that still touches the drain.',
          'Cross-section (ii), pinch-off: the wedge comes down to **zero exactly at the drain**.',
          'Optional extra: a real device rises a little in saturation (channel length modulation).'
        ] },

      { t: 'draw', ref: 'Tutorial 3 · Q5', prompt: 'Draw the $I_{DS}$-$V_{DS}$ curve of an n-channel MOSFET for one gate voltage ($V_{GS} > V_{th}$) and sketch the cross section of the MOSFET including the inversion layers for the following operation conditions: i) triode region, ii) pinch off. Indicate the regions i) and ii) on the $I_{DS}$-$V_{DS}$ curves.',
        hint: 'Use the recipe: curve, knee, two wedges.',
        fig: 's3b_q5',
        marks: ['Curve rises from the origin and goes flat', 'Knee marked at $V_{DS} = V_{GS} - V_{th}$ as (ii) pinch-off', 'Region left of the knee marked (i) triode', '(i) cross-section: n+ source and drain, p body, a wedge channel that reaches the drain', '(ii) cross-section: the channel thins to **zero at the drain end**', 'Conditions written: triode $V_{DS} < V_{GS} - V_{th}$, pinch-off $V_{DS} = V_{GS} - V_{th}$'],
        trap: 'Drawing the triode channel as a flat layer. With $V_{DS} > 0$ it is always a wedge, thin at the drain.' },

      { t: 'say', prompt: 'Explain why the drain current of an ideal MOSFET stays constant when $V_{DS}$ is raised beyond $V_{GS} - V_{th}$.',
        chain: ['At $V_{DS} = V_{GS} - V_{th}$ the channel pinches off at the drain end.', 'For larger $V_{DS}$ the extra voltage is dropped across the pinched-off (depleted) region near the drain.', 'So the field along the channel hardly changes.', 'The source-channel barrier is set by the gate and does not change either.', 'The supply of electrons is the same, so the current stays constant.'],
        model: 'When $V_{DS}$ reaches $V_{GS} - V_{th}$ the channel is pinched off at the drain end. Any further increase in $V_{DS}$ is dropped across the resistive pinched-off region at the channel-drain junction, so the electric field along the channel stays almost the same. The source-channel potential barrier, set by the gate, is also unchanged, so the supply of electrons and therefore the drain current stay constant. This is the saturation region.',
        keywords: ['pinch-off', 'dropped across the pinched-off region', 'channel field unchanged', 'source-channel barrier', 'supply of electrons', 'saturation'] },

      { t: 'see', title: 'Real curves tilt up', fig: 's3b_clm', src: 'Slides 3: 47, 48 · Reader 4.3.2',
        steps: [
          'Beyond pinch-off the pinch point moves towards the source by $\\Delta L$. The channel is now only $L - \\Delta L$ long.',
          'The ideal curves are flat (grey).',
          'Current goes as $1/L$. A shorter channel gives **more current**. So real curves **rise a little** in saturation. This is **channel length modulation**.',
          'Extend the real lines back. They all meet the axis near one point, $-V_A$. $V_A$ is the **Early voltage**.'
        ],
        note: 'In the figure $V_A$ is made small so you can see it. Real values are tens of volts.' },

      { t: 'eq', title: 'Saturation current with channel length modulation', given: false,
        tex: 'I_{DS,sat} = \\dfrac{\\mu\\,C_{ox}\\,W}{2L}\\,(V_{GS} - V_{th})^{2}\\left(1 + \\dfrac{V_{DS}}{V_A}\\right)',
        terms: [['V_A', 'Early voltage: where the extended saturation lines meet the $V_{DS}$ axis (at $-V_A$)'], ['1 + V_{DS}/V_A', 'the small rise with $V_{DS}$. The slides write it as $(1 + \\lambda V_{DS})$ with $\\lambda = 1/V_A$']],
        use: 'a question says "real device" or "channel length modulation". Big $V_A$ means flatter curves.' },

      { t: 'see', title: 'Output and transfer characteristics', fig: 's3b_transfer', src: 'Slides 3: 45, 46, 51 · Reader 4.3.2',
        steps: [
          '**Output** characteristic: $I_{DS}$ against $V_{DS}$, one curve per $V_{GS}$. Cut it at one fixed $V_{DS}$ in saturation.',
          'Read off the current for each $V_{GS}$.',
          'Plot those currents against $V_{GS}$: the **transfer** characteristic. In saturation it is a **parabola** that starts at $V_{th}$.',
          'At a small $V_{DS}$ (triode) the transfer curve is a **straight line** that starts at $V_{th}$.'
        ],
        note: 'The transfer curve shows how well the **gate** controls the current. It is also how you read $V_{th}$ off a graph.' },

      { t: 'check', q: 'An nMOS is in saturation. What does $I_{DS}$ against $V_{GS}$ look like?',
        options: ['A straight line through the origin', 'Zero up to $V_{th}$, then a parabola', 'A flat line'], correct: 1,
        why: '$I_{DS,sat} \\propto (V_{GS} - V_{th})^2$. Nothing flows below $V_{th}$, then it grows as a square.' },

      { t: 'draw', prompt: 'Draw the family of output characteristics of an n-channel enhancement MOSFET for three gate voltages. Add the pinch-off line and name the two regions.',
        fig: { f: 's3b_family', o: {} },
        marks: ['Axes $I_{DS}$ against $V_{DS}$', 'Three curves: rise, bend, flat; higher $V_{GS}$ gives a higher curve', 'Dashed pinch-off line through the knees, labelled $V_{DS} = V_{GS} - V_{th}$', 'Triode region on the left, saturation on the right', 'Resistor (triode) and current source (saturation) written in'],
        trap: 'Putting the knee at the same $V_{DS}$ for every curve. A bigger $V_{GS}$ pinches off at a bigger $V_{DS}$, so the knees move right as the curves go up.' },

      { t: 'recap', points: [
        'Pinch-off at $V_{DS} = V_{GS} - V_{th}$: the channel charge at the drain end reaches zero.',
        'Current still flows: the strong field in the pinched-off region **sweeps** electrons into the drain.',
        'Beyond pinch-off the extra $V_{DS}$ drops across the pinched-off region. Same barrier, same supply: a **flat** current (Rule 6).',
        'Triode: voltage-controlled resistor. Saturation: voltage-controlled current source. $I_{DS,sat} = \\frac{\\mu C_{ox}W}{2L}(V_{GS} - V_{th})^2$.',
        'Real devices: channel length modulation, lines tilt up and meet at $-V_A$.'
      ], next: 'Same physics, other devices: pMOS, depletion mode and the CMOS inverter.' }
    ]
  });

  /* ================= 3.7 ================= */
  SSD.lesson({
    id: '3.7', title: 'MOSFET types and CMOS', time: 30,
    src: 'Slides 3: 49 to 52 · Reader 4.4, 4.5', tut: 'Tutorial 3: Q3',
    goals: [
      'Draw the four types at $V_{GS} = 0$: n or p channel, enhancement or depletion',
      'Give the sign of $V_{th}$ for each type and say why',
      'Sketch the four transfer characteristics in one picture',
      'Draw a CMOS inverter and say which transistor is on for each input'
    ],
    need: 'Lessons 3.2 (threshold) and 3.6 (transfer curves)', rules: [1],
    cards: [
      { t: 'see', title: 'Four types, one pattern', fig: 's3b_types', src: 'Slides 3: 49, 50 · Reader 4.4.1, 4.4.2',
        steps: [
          '**nMOS enhancement**: n+ source and drain in a p body. At $V_{GS} = 0$ there is no channel: **normally off**. A positive gate pulls electrons up to invert the surface, so $V_{th} > 0$.',
          '**pMOS enhancement**: swap every type. p+ source and drain in an n body. The channel is holes. A **negative** gate pulls holes up, so $V_{th} < 0$.',
          '**nMOS depletion**: an n layer is already there at $V_{GS} = 0$ (donors implanted under the gate, or the work function difference). **Normally on**. To switch it off, a negative gate pushes the electrons away, so $V_{th} < 0$.',
          '**pMOS depletion**: a built-in p layer, normally on. A positive gate pushes the holes away, so $V_{th} > 0$.'
        ],
        note: '**Pattern:** n-channel: enhancement $V_{th} > 0$, depletion $V_{th} < 0$. p-channel: both signs flip.' },

      { t: 'check', q: 'Which MOSFET conducts with $V_{GS} = 0$?',
        options: ['nMOS enhancement', 'nMOS depletion', 'pMOS enhancement'], correct: 1,
        why: 'Depletion mode devices have a channel built in, so they are **normally on**. Enhancement devices need a gate voltage to make one.' },

      { t: 'say', ref: 'Tutorial 3 · Q3', prompt: 'What is the sign of the threshold voltage, $V_{GS} = V_{th}$, for a p-channel depletion mode MOSFET? Explain briefly why it has this sign.',
        fig: { f: 's3b_types', o: { only: 'pd' } },
        chain: ['A p-channel depletion MOSFET already has a p-type channel (holes) at $V_{GS} = 0$.', 'So it is on with no gate voltage.', 'To cut the channel off, the holes must be pushed away from the surface.', 'Holes are positive, so a positive gate voltage repels and depletes them.', 'So the channel switches off at a positive gate voltage: $V_{th} > 0$.'],
        model: 'The threshold voltage is positive. A p-channel depletion mode MOSFET has a p-type conduction channel even at $V_{GS} = 0$. To cut off the channel, a positive gate voltage must be applied to repel and deplete the positively charged holes in the p-type channel region.',
        keywords: ['positive', 'p-type channel at V = 0', 'normally on', 'cut off the channel', 'repel', 'deplete the holes'] },

      { t: 'see', title: 'Four transfer curves in one picture', fig: { f: 's3b_transfer4', o: { st: true } }, src: 'Slides 3: 51, 52 · Reader fig. 16, 17',
        steps: [
          'nMOS enhancement (solid blue): zero until $V_{th} > 0$, then rises to the **right**. Electron current counts positive.',
          'nMOS depletion (dashed blue): the same curve slid left. $V_{th} < 0$, so current already flows at $V_{GS} = 0$.',
          'pMOS enhancement (solid red): a mirror image. Current flows for $V_{GS}$ below $V_{th} < 0$ and grows to the **left**. In the course convention pMOS current is negative.',
          'pMOS depletion (dashed red): slid right. $V_{th} > 0$, current at $V_{GS} = 0$.',
          'Read the $V_{GS} = 0$ line: enhancement curves give no current there, depletion curves do.'
        ] },

      { t: 'play', title: 'Pick a type, move the gate', widget: 's3b_types',
        predict: { q: 'A pMOS enhancement device has $V_{th} = -1.5$ V. Which gate voltage switches it on?',
          options: ['$V_{GS} = +3$ V', '$V_{GS} = 0$ V', '$V_{GS} = -3$ V'], correct: 2,
          why: 'A p-channel needs holes at the surface. A gate more negative than $V_{th}$ pulls them up.' },
        look: ['Every type: the channel appears exactly when the dot leaves the axis.', 'Depletion types: set $V_{GS} = 0$. The channel is already there.', 'n types turn on to the right, p types to the left.'] },

      { t: 'draw', ref: 'Reader 4.4 exercise', prompt: 'Draw a schematic cross section of a depletion mode pMOS and determine the sign of the threshold voltage.',
        hint: 'p-channel: swap the n and p of an nMOS. Depletion: a channel at $V_{GS} = 0$.',
        fig: { f: 's3b_types', o: { only: 'pd' } },
        marks: ['n-type body', 'p+ source and p+ drain', 'Gate on a thin oxide between them', 'A **p-type channel** under the gate at $V_{GS} = 0$', '$V_{th} > 0$: a positive gate is needed to push the holes away'],
        trap: 'Drawing an n body with an n channel. The channel of a p-channel device always holds holes, so it is p-type.' },

      { t: 'draw', ref: 'Reader 4.4 exercise', prompt: 'Draw the transfer characteristics for an enhancement and a depletion mode pMOS.',
        fig: { f: 's3b_transfer4', o: { only: 'p' } },
        marks: ['Axes $I_{DS}$ against $V_{GS}$', 'Enhancement: no current until $V_{GS}$ goes below a **negative** $V_{th}$', 'Depletion: $V_{th}$ **positive**, current already at $V_{GS} = 0$', 'Both curves grow as $V_{GS}$ becomes more negative', 'Current drawn negative (or say you plot its size)'],
        trap: 'Drawing the pMOS curves rising to the right like an nMOS. A pMOS turns on harder as the gate goes more negative.' },

      { t: 'see', title: 'CMOS: an nMOS and a pMOS on one chip', fig: 's3b_cmos', src: 'Slide 3: 52 · Reader 4.5',
        steps: [
          'The nMOS sits in the p substrate: n+ source and drain.',
          'The pMOS needs an n body, so it sits in an **n-well**: p+ drain and source, plus an n+ contact for the well.',
          'Wire them: the two gates join as the input $V_{in}$. The two drains join as the output $V_{out}$. nMOS source to 0 V, pMOS source (and well) to $V_{DD}$.'
        ],
        note: '**CMOS** means complementary MOS. One pMOS and one nMOS together make an **inverter**.' },

      { t: 'play', title: 'Flip the input', widget: 's3b_cmos',
        intro: 'nMOS: $V_{th} > 0$. pMOS: $V_{th} < 0$. The pMOS source is at $V_{DD}$, so its $V_{GS} = V_{in} - V_{DD}$.',
        predict: { q: 'The input is high ($V_{DD}$). Which transistor is on, and what is the output?',
          options: ['pMOS on, output high', 'nMOS on, output low', 'Both on, output half way'], correct: 1,
          why: 'nMOS: $V_{GS} = V_{DD} > V_{th}$, on. pMOS: $V_{GS} = 0$, above its negative $V_{th}$, off. The nMOS pulls the output to ground.' },
        look: ['High in gives low out, low in gives high out: an **inverter**.', 'One transistor is **always off**, so no current flows from $V_{DD}$ to ground while the input is steady.'] },

      { t: 'say', prompt: 'Explain how a CMOS inverter works, and why it uses very little power.',
        fig: { f: 's3b_cmosSch', o: {} },
        chain: ['An nMOS ($V_{th} > 0$) and a pMOS ($V_{th} < 0$) share the input on their gates and the output on their drains.', 'Input high: the nMOS is on and the pMOS is off, so the output is pulled to ground (low).', 'Input low: the nMOS is off and the pMOS is on, so the output is pulled to $V_{DD}$ (high).', 'In either steady state one transistor is off, so almost no current flows.', 'Power is used only while switching, to charge the gate capacitance.'],
        model: 'A CMOS inverter connects a pMOS and an nMOS in series between $V_{DD}$ and ground, with the gates joined as the input and the drains joined as the output. When the input is high the nMOS is on and the pMOS is off, so the output is grounded (low). When the input is low the pMOS is on and the nMOS is off, so the output is connected to $V_{DD}$ (high). This works because the pMOS has a negative threshold voltage and the nMOS a positive one. One transistor is always off, so the leakage current is very small and power is used only when switching, to charge the gate capacitance.',
        keywords: ['complementary', 'pMOS negative threshold', 'nMOS positive threshold', 'one always off', 'inverter', 'power only when switching'] },

      { t: 'check', src: 'Reader 4.6', q: 'When does a CMOS inverter draw most of its power?',
        options: ['All the time the input is high', 'All the time the input is low', 'Only while it switches'], correct: 2,
        why: 'In a steady state one transistor is off, so only a tiny leakage current flows. Charging the gate capacitance during switching uses the power.' },

      { t: 'recap', points: [
        'n-channel: electrons, n+ source and drain in a p body. p-channel: holes, p+ in an n body.',
        'Enhancement: **normally off**. Depletion: **normally on** (built-in channel).',
        '$V_{th}$: n enhancement $> 0$, n depletion $< 0$, p enhancement $< 0$, p depletion $> 0$.',
        'Transfer curves: n types rise to the right, p types to the left. Depletion curves cross $V_{GS} = 0$ with current.',
        'CMOS inverter: input high, nMOS on, output low. One transistor always off: **low power**.'
      ], next: 'Small changes around one bias point: the small-signal model and $g_m$.' }
    ]
  });

})();
