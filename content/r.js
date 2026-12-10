/* The exam deck: the diagrams and written answers that the 2014 to 2018 papers asked for.
   These are the cards the Review page (spaced repetition) is built from.
   { l: lesson, t: 'draw' | 'say', has: 'text inside that card's prompt', name, exam: [paper refs],
     order: [the order to draw it in], q: 'the question, worded so it stands alone on the Review page' }
   { l: lesson, card: { ... a new card ... }, name, exam }      goes just before the lesson's wrap-up
   A draw card with lines: '...' instead of fig is a derivation: written on paper, checked line by line. */
(function () {
  var R = String.raw;
  SSD.deck([
    /* ================= Stage 1 ================= */
    { l: '1.2', name: R`Show that $p \approx N_A$ (charge neutrality)`, exam: ['2014 Q2(c)', '2018 Q2(a)'], card: { t: 'draw',
      prompt: R`Use **charge neutrality** and the **law of mass action** to show that $p \approx N_A$ in p-type Si, when $N_A \gg n_i$.`,
      lines: R`Every charge, with its sign. Holes $+$, electrons $-$, ionised acceptors $-$:

$$\rho = e\,(p - n - N_A)$$

Neutral means $\rho = 0$:

$$p - n - N_A = 0$$

Mass action: $n = n_i^2/p$. Put it in and multiply by $p$:

$$p^2 - N_A\,p - n_i^2 = 0$$

Solve the quadratic:

$$p = \frac{N_A + \sqrt{N_A^2 + 4n_i^2}}{2}$$

$N_A \gg n_i$, so $4n_i^2$ is negligible under the root:

$$p \approx \frac{N_A + N_A}{2} = N_A$$

With donors too, the general form is $p - n + N_D^+ - N_A^- = 0$.`,
      order: ['Write the charge density: every charge with its sign.', 'Neutral: set it to zero.', R`Swap $n$ for $n_i^2/p$ (mass action).`, 'Solve the quadratic for $p$.', R`Use $N_A \gg n_i$ to simplify.`],
      marks: [R`Charge density written: $\rho = e(p - n - N_A)$`, 'Set to zero for neutrality', R`$n = n_i^2/p$ put in`, 'Quadratic solved for $p$', R`$N_A \gg n_i$ used to reach $p \approx N_A$`],
      trap: R`Starting from $p = N_A$. That is the thing you were asked to prove.` } },
    { l: '1.3', name: 'Why electrons are more mobile than holes (30 words)', exam: ['2016 Q3(a)', '2017 Q1(b)'], card: { t: 'say', max: 30,
      prompt: 'Why is the electron mobility higher than the hole mobility in Si? Use a maximum of 30 words.',
      chain: [R`Mobility is $\mu = e\tau/m^*$: inversely proportional to the effective mass.`, 'In Si the electron effective mass is **smaller** than the hole effective mass.', 'So electrons speed up more in the same field: higher mobility and higher drift velocity.'],
      model: 'Mobility is inversely proportional to the effective mass. Electrons in Si have a smaller effective mass than holes, so their mobility and drift velocity are higher.',
      keywords: ['inversely proportional', 'effective mass', 'smaller', 'drift velocity'] } },
    { l: '1.4', name: 'The minus sign in the hole diffusion current', exam: ['2017 Q1(d)'], card: { t: 'say',
      prompt: R`The hole diffusion current is $$I_p = -e\,D_p\,A\,\frac{dp}{dx}$$ Explain the reason for the minus sign. In the exam, sketch $p(x)$ beside your answer.`,
      chain: ['Sketch $p(x)$ falling to the right: high on the left, low on the right.', 'Holes diffuse from high to low concentration: they move in the $+x$ direction.', 'Holes carry positive charge, so the current is in $+x$ too: a positive current.', 'But the gradient $dp/dx$ of a falling line is **negative**.', 'The minus sign turns the negative gradient into the positive current.'],
      model: 'Holes diffuse from high to low concentration. If $p(x)$ falls with $x$, the holes move in the $+x$ direction. Holes carry positive charge, so this is a positive current. But the gradient $dp/dx$ of a falling profile is negative, so the minus sign is needed to make the current positive.\n\n**The marker said:** do not start from the drift-diffusion equation. It already has the sign built in.',
      keywords: ['high to low', 'positive charge', 'negative gradient', 'positive current'] } },
    { l: '1.5', t: 'draw', has: 'Draw the direction of the internal electric field', name: 'Uneven doping: which way the field points', exam: ['2014 Q2(b)', '2015 Q1(c)'],
      q: 'n-type Si. The donor density falls in a straight line from left to right. No voltage is applied. Sketch $n(x)$ and draw the direction of the built-in electric field.',
      order: ['Axes: $n$ up, $x$ across. Draw $n(x) = N(x)$ as a line **falling** to the right.', 'Electrons diffuse from high to low: diffusion arrow to the **right**.', 'No net current, so the electron **drift** must go to the **left**.', 'Electrons drift against the field: field arrow to the **right**.'] },
    { l: '1.5', t: 'say', has: 'Explain why a non-uniformly doped semiconductor has an internal electric field', name: 'Why uneven doping makes a field', exam: ['2015 Q1(c)', '2014 Q2(b)'] },
    { l: '1.7', t: 'draw', has: 'for n-type Si and include $E_i$', name: 'Band diagram of n-type Si, with $E_i$', exam: ['2016 Q1(a)(i)', '2014 Q1(c)'],
      q: 'Sketch the energy band diagram of n-type Si. Include $E_C$, $E_V$, $E_F$, $E_i$ and $E_G$.',
      order: ['$E_C$ on top, $E_V$ below: two flat lines. Mark the gap $E_G$ between them.', '$E_i$: a dash-dot line in the **middle** of the gap.', '$E_F$: a dashed line **above** $E_i$, close to $E_C$. (For p-type: below $E_i$, close to $E_V$.)', 'Mark the distance $E_F - E_i$. Label every line.'] },
    { l: '1.7', t: 'say', has: 'What is the Fermi level, and what does its position tell you', name: 'What the Fermi level is', exam: ['2015 Q1(b)'] },
    { l: '1.7', name: R`Prove $n\,p = n_i^2$`, exam: ['2017 Q1(c)', '2018 Q2(b)'], card: { t: 'draw',
      prompt: R`Prove that $n \times p = n_i^2$ for a semiconductor in equilibrium. You may use the formula sheet expressions for $n$, $p$ and $n_i$.`,
      lines: R`From the formula sheet:

$$n = N_C\,e^{-(E_C - E_F)/kT}$$

$$p = N_V\,e^{-(E_F - E_V)/kT}$$

Multiply them. The $E_F$ cancels:

$$n\,p = N_C N_V\,e^{-(E_C - E_V)/kT}$$

$E_C - E_V$ is the gap $E_G$:

$$n\,p = N_C N_V\,e^{-E_G/kT}$$

Also from the sheet:

$$n_i = \sqrt{N_C N_V}\;e^{-E_G/2kT}$$

Square it:

$$n_i^2 = N_C N_V\,e^{-E_G/kT} = n\,p$$

It does not depend on $E_F$, so it holds for any doping.`,
      order: ['Write $n$ and $p$ from the formula sheet.', 'Multiply them. Watch $E_F$ cancel.', 'Replace $E_C - E_V$ by $E_G$.', 'Square $n_i$ from the sheet and compare.'],
      marks: ['$n$ and $p$ written from the formula sheet', 'Multiplied, and $E_F$ cancels', '$E_C - E_V = E_G$ used', 'Compared with $n_i^2$ from the sheet'],
      trap: 'Quoting $np = n_i^2$ as "the law of mass action". That is the thing you were asked to prove.' } },
    { l: '1.9', t: 'draw', has: 'An n-type bar has its **right** end at +', name: 'Band diagram with a voltage across it', exam: ['2016 Q1(a)(iii)', '2016 Q1(a)(iv)', '2018 Q1(a)'],
      order: ['Mark the ends: − on the left, + on the right.', 'The **+ end goes down**. Draw $E_C$ as a straight line sloping down to the + end.', '$E_V$ parallel to it, a gap $E_G$ below. $E_F$ parallel too, just under $E_C$ (n-type).', 'Mark $eV$: the drop in energy from one end to the other.', 'Field arrow from + to −. It points **uphill**.', 'Electrons roll **downhill**, towards +. The current arrow goes the other way.'] },
    { l: '1.9', t: 'draw', has: 'whose doping falls from left to right', name: 'Band diagram of uneven doping, no voltage', exam: ['2015 Q1(d)'],
      order: ['No voltage: draw $E_F$ first, **one flat dashed line**.', 'Left end, heavy doping: $E_C$ **close** above $E_F$.', 'Right end, light doping: $E_C$ **further** above $E_F$.', 'Join them: $E_C$ slopes up to the right. $E_i$ and $E_V$ run parallel below it.', 'Field arrow **uphill**: towards the light doping.'] },
    { l: '1.10', t: 'draw', has: 'intrinsic, n-type and p-type silicon side by side', name: 'Intrinsic, n-type and p-type side by side', exam: ['2014 Q1(c)', '2016 Q1(a)(i)'],
      order: ['Three boxes: intrinsic, n-type, p-type. The same $E_C$, $E_V$ and mid-gap $E_i$ in all three.', 'Intrinsic: $E_F$ **on** $E_i$.', 'n-type: $E_F$ **above** $E_i$, near $E_C$. Electrons at $E_C$.', 'p-type: $E_F$ **below** $E_i$, near $E_V$. Holes at $E_V$.'] },

    /* ================= Stage 2 ================= */
    { l: '2.2', t: 'draw', has: R`A metal on p-Si, with $\phi_m > \phi_{Si}$`, name: 'Metal on p-Si: the ohmic contact', exam: ['2015 Q1(e)', '2014 Q3(a)(iii)', '2018 Q1(b)'],
      order: [R`Before contact: hang both from one vacuum level. The bigger $\phi_m$ puts $E_{Fm}$ **lower** than the p-Si $E_F$.`, 'After contact: **one flat $E_F$** through metal and silicon.', 'Far from the junction: p-Si bands at their usual distance from $E_F$ ($E_V$ just below it).', 'At the junction the Si bands bend **up**: $E_V$ comes close to $E_F$.', 'Holes **pile up** at the surface. No barrier, so the contact is **ohmic**.'] },
    { l: '2.2', t: 'say', has: 'majority carriers pile up is ohmic', name: 'Ohmic or Schottky, and why', exam: ['2015 Q1(e)', '2018 Q1(b)'] },
    { l: '2.3', t: 'draw', has: 'Draw the energy band diagram of a pn junction (p on the left) with no voltage', name: 'pn junction band diagram, no bias', exam: ['2014 Q3(a)(iii)'],
      order: ['$E_F$ first: **one flat dashed line** all the way across.', 'Far left, p side: $E_V$ just below $E_F$. $E_C$ a gap $E_G$ above it.', 'Far right, n side: $E_C$ just above $E_F$. $E_V$ a gap $E_G$ below it.', 'Join each band with a smooth S-curve. The bend is **only** inside the depletion region.', 'Add $E_i$ (mid-gap, it bends too). Label the barrier $eV_0$.', 'Field arrow from n to p: uphill.'] },
    { l: '2.3', t: 'draw', has: 'as two blocks', name: 'pn cross-section: depletion region, ions, field', exam: ['2014 Q1(e)(ii)'],
      order: ['Two blocks: p-Si with holes, n-Si with electrons.', 'Depletion region across the junction: **−** ions on the p side, **+** ions on the n side.', 'Make it **wider on the lighter doped side** ($N_A w_p = N_D w_n$).', 'Field arrow from the + ions to the − ions: n to p.', 'Diffusion: holes p → n, electrons n → p. Drift: each one the opposite way.'] },
    { l: '2.4', t: 'draw', has: 'in **forward** bias. Label $E_{Fp}$', name: 'pn junction band diagram, forward bias', exam: ['2016 Q1(b)'],
      order: ['p side first: $E_{Fp}$ flat, $E_V$ just below it.', 'n side: $E_{Fn}$ sits $eV$ **above** $E_{Fp}$. $E_C$ just above $E_{Fn}$.', 'Join the bands with an S-curve. The step is now $e(V_0 - V)$: **smaller** than at zero bias.', 'Depletion region **narrower**.', 'Arrows: many electrons diffuse n → p, many holes diffuse p → n.'] },
    { l: '2.4', t: 'say', has: 'Explain why a large current flows when a pn diode is forward biased', name: 'Why forward bias gives a large current', exam: ['2016 Q1(b)'] },
    { l: '2.5', t: 'draw', has: 'under a **reverse bias of 1 V**', name: 'Carrier profiles of a diode, reverse bias', exam: ['2014 Q1(e)(iii)'],
      q: R`A short pn diode: p side on the left ($N_A = 10^{15}\ \text{cm}^{-3}$), n side on the right ($N_D = 10^{18}\ \text{cm}^{-3}$). Sketch the minority and majority carrier concentrations against distance under a **reverse bias**.`,
      order: ['Bar on top: p, depletion region, n. One pair of axes under each side.', 'Majority lines flat and high: $p_p = N_A$ and $n_n = N_D$.', R`Dotted equilibrium minority levels: $n_{p0} = n_i^2/N_A$ and $p_{n0} = n_i^2/N_D$. The **lighter** side has the **bigger** one.`, R`Reverse bias sweeps the minority carriers away at the depletion edges: put both edge points at $\approx 0$.`, 'Straight lines from 0 at the edge up to the equilibrium level at each contact.'] },
    { l: '2.5', name: 'What "diffusion length" means (30 words)', exam: ['2016 Q2(a)'], card: { t: 'say', max: 30,
      prompt: 'What is the meaning of the expression "diffusion length of the minority carriers"? Use a maximum of 30 words.',
      chain: ['A minority carrier is injected across the junction into a sea of majority carriers.', 'It diffuses away from the junction.', 'Sooner or later it meets a majority carrier and recombines.', 'The diffusion length is the **average distance** it travels before that happens.'],
      model: 'The average distance a minority carrier diffuses before it recombines with a majority carrier.',
      keywords: ['average distance', 'minority carrier', 'diffuses', 'recombines'] } },
    { l: '2.6', t: 'draw', has: 'Draw the minority carrier lines of a short diode in forward bias', name: 'Minority carrier lines of a short diode, forward bias', exam: ['2018 Q2(d)'],
      order: ['Bar on top: p, depletion region, n. Axes under each side: $n_p(x)$ on the p side, $p_n(x)$ on the n side.', R`Forward bias: the edge values $n'_p$ and $p'_n$ are **high**, far above equilibrium.`, 'Straight lines from each edge down to $n_{p0}$ and $p_{n0}$ at the contacts.', R`Mark the slopes: $\Delta n_p / L_n$ gives $J_n$, and $\Delta p_n / L_p$ gives $J_p$.`, 'Each carrier diffuses towards its contact. Both give current from p to n.'] },
    { l: '2.6', t: 'draw', has: 'Draw the I-V characteristic of a pn diode', name: 'I-V characteristic of a pn diode', exam: ['2014 Q1(e)(i)'],
      order: ['Axes: $I$ up, $V$ across.', 'Forward: flat near zero, then an **exponential** rise. Mark about 0.7 V for Si.', 'Reverse: a flat line just below zero. Label it $-I_0$.', R`Write $I = I_0\,(e^{eV/kT} - 1)$ beside it.`] },
    { l: '2.7', t: 'draw', has: 'Draw the aligned stack at zero bias', name: 'Depletion region: charge, field and potential', exam: ['2014 Q2(a)', '2015 Q1(f)'],
      order: ['Bar on top. The depletion region is almost all on the **lightly doped** side.', R`$\rho(x)$: a tall thin box $-eN_A$ on the p side, a low wide box $+eN_D$ on the n side. **Equal areas.**`, R`$\mathcal{E}(x)$: a triangle. Zero at both edges, peak at the junction $x = 0$.`, '$V(x)$: two parabolas joined, rising by $V_0$.', 'Bands: the same curve upside down, with $E_F$ flat.'] },
    { l: '2.7', t: 'say', has: 'depletion width into the n side is larger', name: 'Why the depletion region is wider on the lighter side', exam: ['2016 Q1(b)', '2014 Q1(e)(ii)'],
      q: R`A pn junction has $N_A > N_D$. Give a reason why the depletion width into the n side is larger than into the p side.` },
    { l: '2.7', name: 'Derive the field in the depletion region (Poisson)', exam: ['2014 Q2(a)'], card: { t: 'draw',
      prompt: R`An unbiased pn diode has its p side on the left ($x < 0$). The depletion region on the p side is $w_p$ wide. Start from the charge density and use the **Poisson equation** to derive the electric field $E(x)$ in the p-side depletion region.`,
      lines: R`The holes have gone. What is left is the negative ionised acceptors:

$$\rho(x) = -e\,N_A$$

for $-w_p \le x \le 0$.

Poisson, integrated once:

$$\frac{dE}{dx} = \frac{\rho}{\varepsilon} = -\frac{eN_A}{\varepsilon}$$

$$E(x) = -\frac{eN_A}{\varepsilon}\,x + C$$

Boundary condition: the field is zero at the edge, $x = -w_p$:

$$E(x) = -\frac{eN_A}{\varepsilon}\,(x + w_p)$$

Its size is largest at the junction, $x = 0$.`,
      order: ['Write the charge density on the p side.', R`Poisson: $dE/dx = \rho/\varepsilon$.`, 'Integrate once. Keep the constant.', 'Fix the constant: $E = 0$ at the edge of the depletion region.'],
      marks: [R`$\rho = -eN_A$: ionised acceptors are negative`, R`Poisson written: $dE/dx = \rho/\varepsilon$`, 'Integrated to a **function of $x$**, with a constant', 'Constant fixed with $E = 0$ at $x = -w_p$', 'Largest field at the junction, $x = 0$'],
      trap: 'Integrating between limits. That gives a **number**, not a function of $x$.' } },

    /* ================= Stage 3 ================= */
    { l: '3.1', t: 'draw', has: 'labelled cross-section of an n-channel enhancement', name: 'nMOS cross-section', exam: ['2015 Q1(g)'],
      order: ['A block of **p-type** body. Bulk contact B underneath.', 'Two $n^+$ wells at the top: source S and drain D. A metal contact on each.', 'Thin oxide between the wells. Gate G on top of the oxide.', 'Mark the gate length $L$ from source to drain. The width $W$ goes into the page.', 'Mark where the channel forms: just under the oxide.'] },
    { l: '3.2', t: 'draw', has: 'under **accumulation**', name: 'MOS band diagram: accumulation', exam: ['2016 Q3(b)'],
      q: 'A MOS capacitor: metal gate, oxide, **p-type** Si. Draw the energy band diagram under **accumulation**. Give the sign of the gate voltage and the direction of the electric field.',
      order: ['Three columns: metal, oxide, p-type Si.', 'Silicon bulk first: $E_{FSi}$ flat, $E_V$ just below it, $E_C$ above.', 'Accumulation needs a **negative** gate: draw $E_{Fm}$ **above** $E_{FSi}$, by $eV$.', 'Oxide bands: a tall box sloping **down** from the metal to the silicon.', 'Silicon bands bend **up** at the surface: $E_V$ comes close to $E_F$. Draw the holes piled up there.', 'Field arrow from the silicon to the metal.'] },
    { l: '3.2', t: 'draw', has: 'under **strong inversion**', name: 'MOS band diagram: strong inversion', exam: ['2016 Q1(d)(i)', '2017 Q3(c)'],
      q: 'A MOS capacitor: metal gate, oxide, **p-type** Si. Draw the energy band diagram under **strong inversion**. Give the sign and size of the gate voltage and the direction of the electric field.',
      order: ['Three columns: metal, oxide, p-type Si.', 'Silicon bulk first: $E_{FSi}$ flat, $E_V$ just below it.', 'Gate **positive**, at least $V_{th}$: draw $E_{Fm}$ far **below** $E_{FSi}$.', 'Silicon bands bend **down** at the surface, until $E_C$ at the surface is as close to $E_F$ as $E_V$ is in the bulk.', 'Draw the electrons at the surface (an n-type layer) and the widest depletion region behind them.', 'Oxide bands slope up from the metal to the silicon. Field arrow from the metal to the silicon.'] },
    { l: '3.3', t: 'draw', has: 'Draw the C-V characteristic of a MOS on p-type silicon', name: 'The C-V curve', exam: ['2014 Q3(a)', '2016 Q3(c)', '2017 Q3(e)'],
      order: ['Axes: $C$ up, $V_{GS}$ across. Mark 0 on the voltage axis.', 'Negative $V_{GS}$: flat at $C_{ox}$. Label it **accumulation**.', 'Positive $V_{GS}$: the curve **falls**. Label it **depletion**.', 'It stops falling at $V_{th}$. Mark $V_{th}$ and $C_{min}$.', 'After $V_{th}$: flat at $C_{min}$. Label it **inversion**.', 'n-type substrate (a pMOS): the mirror image. Accumulation is on the positive side.'] },
    { l: '3.3', t: 'say', has: 'Explain the shape of the C-V curve', name: 'Why the C-V curve has that shape', exam: ['2014 Q3(a)', '2017 Q3(e)'] },
    { l: '3.4', t: 'say', has: 'no current flows from source to drain when $V_{GS} = 0$', name: 'Why the MOSFET is off at $V_{GS} = 0$', exam: ['2015 Q2(b)'],
      q: 'An n-channel enhancement MOSFET. Explain why no current flows from source to drain when $V_{GS} = 0$, even with $V_{DS} > 0$.' },
    { l: '3.4', t: 'say', has: 'why the channel current is drift', name: 'How the gate turns the channel on; why it is drift', exam: ['2015 Q2(a)'],
      q: 'An n-channel enhancement MOSFET. Explain how the gate voltage turns the channel on, and why the channel current is drift.' },
    { l: '3.4', t: 'draw', has: 'from source to drain through the Si channel', name: 'Band diagram from source to drain', exam: ['2015 Q2(b)'],
      order: ['Three regions: $p^+$ source, channel, $p^+$ drain.', 'Source: bands flat. $E_{FS}$ flat, $E_V$ just below it.', 'Drain: bands flat too, shifted **up** by $e|V_{DS}|$ (because $V_{DS} < 0$).', 'Channel: bands slope **up** from source to drain, with a small dip in $E_V$ (a hole barrier) at the source end.', 'Holes in the source and the channel, moving to the drain. Field arrow from source to drain.'] },
    { l: '3.5', t: 'draw', has: 'Derive the triode equation on paper', name: 'Derive the triode equation', exam: ['2015 Q2(c)'],
      q: 'Derive the triode equation for the drain current $I_{DS}$ of a MOSFET, on paper. Five lines, no notes.',
      order: ['Channel charge with no drain voltage.', 'Let the channel voltage $V(x)$ eat into it.', 'Current = charge per area × width × velocity.', 'Velocity = mobility × field.', 'Integrate along the channel: $x$ from 0 to $L$, $V$ from 0 to $V_{DS}$.'] },
    { l: '3.5', t: 'say', has: 'Put the derivation of the MOSFET drain current in order', name: 'The drain current derivation, in words', exam: ['2015 Q2(c)'] },
    { l: '3.6', t: 'draw', has: 'curve of an n-channel MOSFET for one gate voltage', name: 'Output characteristic and the saturation point', exam: ['2014 Q3(c)(iii)'],
      order: ['Axes: $I_{DS}$ up, $V_{DS}$ across.', 'The curve rises from the origin, bends over and goes **flat**.', 'Mark the knee at $V_{DS} = V_{GS} - V_{th}$: **pinch-off**. Left of it is triode. Right of it is saturation.', 'Cross-section (i) triode: a wedge channel that still reaches the drain.', 'Cross-section (ii) pinch-off: the channel thins to **zero** at the drain end.'] },
    { l: '3.7', t: 'draw', has: 'schematic cross section of a depletion mode pMOS', name: 'Depletion mode pMOS cross-section', exam: ['2017 Q3(b)'],
      order: ['An **n-type** body.', 'Two $p^+$ wells: source and drain.', 'Thin oxide and the gate between them.', 'A thin **p layer** under the oxide joining source to drain: the built-in channel.', 'Write: on at $V_{GS} = 0$, so $V_{th} > 0$.'] },
    { l: '3.7', t: 'draw', has: 'transfer characteristics for an enhancement and a depletion mode pMOS', name: 'pMOS transfer characteristics', exam: ['2017 Q3(d)'],
      order: ['Axes: $I_{DS}$ up, $V_{GS}$ across. A pMOS current is **negative**: the curves go below the axis.', 'Both curves are quadratic and grow as $V_{GS}$ goes more **negative**.', 'Enhancement: starts at a **negative** $V_{th}$. No current at $V_{GS} = 0$.', 'Depletion: starts at a **positive** $V_{th}$. Current already flows at $V_{GS} = 0$.', 'Label each $V_{th}$ on the axis.'] },
    { l: '3.7', name: 'The p-channel depletion mode MOSFET: what it is, two ways to make it', exam: ['2017 Q3(a)'], card: { t: 'say',
      prompt: 'Describe briefly the key characteristics of a **p-channel depletion mode** MOSFET, and give two ways to make one.',
      chain: ['p-type source and drain in an **n-type** substrate.', 'Holes are already in the channel at $V_{GS} = 0$: it is **normally on**.', 'A **positive** gate voltage pushes the holes away and switches it off, so $V_{th} > 0$.', 'Method 1: implant acceptors under the gate, so a thin p layer joins source and drain.', 'Method 2: choose a gate material whose work function inverts the n-type surface at zero bias.'],
      model: 'It has a p-type source and drain in an n-type substrate. Holes are present in the channel at $V_{GS} = 0$, so it is normally on. A positive gate voltage is needed to remove the holes and switch it off: the threshold voltage is positive. It can be made by implanting acceptors under the gate to form a thin p-type channel, or by choosing a gate material whose work function difference inverts the surface at zero bias.\n\n**The marker said:** very often only **one** method was given. Give two.',
      keywords: ['n-type substrate', 'holes in the channel', 'normally on', 'positive threshold', 'implant', 'work function'] } },
    { l: '3.8', name: 'Derive $g_m$ in saturation', exam: ['2016 Q1(d)(ii)'], card: { t: 'draw',
      prompt: R`Derive the expression for the transconductance $g_m$ of an n-channel enhancement MOSFET for $V_{GS} > V_{th}$ and $V_{DS} > V_{GS} - V_{th}$.`,
      lines: R`$V_{DS} > V_{GS} - V_{th}$ is **saturation**. Put $V_{DS} = V_{GS} - V_{th}$ into the triode equation from the sheet:

$$I_{DS} = \frac{\mu C_{ox} W}{2L}\,(V_{GS} - V_{th})^2$$

The transconductance is the slope of $I_{DS}$ against $V_{GS}$:

$$g_m = \frac{\partial I_{DS}}{\partial V_{GS}} = \frac{\mu C_{ox} W}{L}\,(V_{GS} - V_{th})$$`,
      order: ['Name the region from the two conditions.', 'Write the saturation current.', 'Write what $g_m$ means: a derivative.', 'Differentiate.'],
      marks: ['Region named: saturation', 'Saturation current written, with the square', R`$g_m = \partial I_{DS}/\partial V_{GS}$ stated`, 'Differentiated: the 2 cancels'],
      trap: 'Differentiating the triode equation. Check which region the conditions give first.' } },

    /* ================= Stage 4 ================= */
    { l: '4.3', t: 'draw', has: 'in **forward active** mode. Ground the base', name: 'BJT band diagram, forward active', exam: ['2018 Q3(a)', '2015 Q3(a)'],
      order: ['Three regions: $n^+$ emitter, p base, n collector. Shade two depletion regions: E-B **thin**, B-C **wide**.', 'Base first: $E_{FB}$ flat. It is the reference. $E_V$ just below it.', 'Emitter: $E_{FE}$ sits $eV_{BE}$ **above** $E_{FB}$ (forward). $E_C$ very close above $E_{FE}$.', 'Collector: $E_{FC}$ sits $eV_{BC}$ **below** $E_{FB}$ (reverse). $E_C$ just above $E_{FC}$.', 'Join the bands: a **small** step up at E-B, a **big** drop at B-C.', 'Electron arrows: over the small step, across the base, down into the collector.'] },
    { l: '4.3', name: 'Drift or diffusion in each region of a BJT', exam: ['2018 Q3(b)'], card: { t: 'say',
      prompt: R`A short $n^+pn$ BJT is in forward active mode. Give the main carrier transport process (drift or diffusion) in each region: the emitter, the E-B depletion region, the base, the B-C depletion region, the collector. Say why.`,
      chain: ['A short BJT is a **diffusion** device: carriers diffuse wherever the bands are flat.', 'Emitter, base and collector are neutral, flat-band regions: **diffusion**.', 'E-B depletion region: forward biased, so the barrier is lowered and carriers diffuse over it: **diffusion**.', 'B-C depletion region: reverse biased, so it has a strong field. Carriers are swept down it: **drift**.'],
      model: 'Emitter: diffusion. E-B depletion region: diffusion. Base: diffusion. B-C depletion region: **drift**. Collector: diffusion.\n\nCarriers diffuse in the neutral regions, where the bands are flat, and over the lowered E-B barrier. Only the reverse biased B-C depletion region has a strong field, which sweeps the carriers across by drift.',
      keywords: ['diffusion', 'drift', 'depletion region', 'reverse biased', 'field'] } },
    { l: '4.4', t: 'draw', has: 'Take an $n^+pn$ bipolar transistor', name: 'npn minority carrier profiles, forward active', exam: ['2015 Q3(b)', '2016 Q2(b)'],
      order: ['Bar on top: $n^+$ emitter, p base, n collector, with the two depletion regions.', 'Dotted equilibrium levels: $p_{E0}$ is the smallest (heaviest doping). $n_{B0}$ and $p_{C0}$ are bigger.', R`Active, at the E-B edges (forward): $p'_E$ and $n'_B$ **far above** equilibrium.`, R`Active, at the B-C edges (reverse): $n''_B$ and $p''_C$ at $\approx 0$.`, 'Join with straight lines. At the contacts the lines end on the equilibrium levels.', 'Cut-off: every junction edge is at about 0.'] },
    { l: '4.5', t: 'say', has: 'can be deduced from carrier concentrati', name: 'Which region sets the collector current', exam: ['2017 Q1(j)'] },
    { l: '4.5', t: 'say', has: 'where the base current of a pnp BJT', name: 'Where the base current comes from', exam: ['2016 Q1(c)(iii)', '2018 Q3(c)'] },
    { l: '4.5', t: 'draw', has: 'Draw the minority carrier profile of a pnp BJT in forward active mode', name: 'pnp minority carrier profile and its slopes', exam: ['2017 Q2(a)', '2017 Q2(b)'],
      order: ['Three regions: E $p^+$, B n, C p. Mark the two depletion regions.', R`Base (holes): high $p'_n$ at the E-B edge, about 0 at the B-C edge. One straight, **steep** line.`, R`Emitter (electrons): a small line from $n'_p$ at the edge down to $n_{p0}$ at the contact.`, 'Collector: a tiny line rising from about 0 to $n_{p0}$ at the contact.', 'Label them: base slope = $I_C$. Emitter slope = $I_B$. $I_E$ = both slopes at the E-B junction.'] },
    { l: '4.5', t: 'draw', has: 'Show and number the three carrier fluxes', name: 'The three carrier fluxes in a BJT', exam: ['2016 Q1(c)(iii)'],
      order: ['A bar: E $p^+$, B n, C p. Mark E-B forward and B-C reverse.', 'Flux 1: a **big** hole arrow from the emitter, across the base, into the collector.', 'Flux 2: electrons from the base into the emitter.', 'Flux 3: a few electrons from the collector into the base (leakage).', 'Electrons resupplied through the base contact.', 'Current arrows: $I_E$ in, $I_C$ out, $I_B$ out. $I_E = I_B + I_C$.'] },
    { l: '4.6', t: 'say', has: 'How can the current gain of a short-base BJT be increased', name: 'How to raise the current gain', exam: ['2014 Q1(g)', '2015 Q3(c)'] },
    { l: '4.7', t: 'draw', has: 'common emitter output characteristics', name: 'BJT output characteristics and regions', exam: ['2016 Q1(c)', '2014 Q1(f)'],
      order: ['Axes: $I_C$ up, $V_{CE}$ across.', 'Several curves. Each rises steeply, then goes **flat**. A higher curve for a bigger $I_B$.', R`Flat part: **active**. E-B forward, B-C reverse. $I_C = \beta I_B$.`, 'Steep part at low $V_{CE}$: **saturation**. Both junctions forward.', 'Bottom line, $I_B = 0$: **cut-off**. Both junctions reverse.'] },
    { l: '4.7', t: 'draw', has: 'at a small and a large collector reverse bias', name: 'Base width modulation', exam: ['2018 Q3(c)', '2017 Q2(f)'],
      order: ['Bar: E $n^+$, B p, C n. Shade the B-C depletion region reaching into the base.', R`Under it, the electrons in the base. Start high, at $n'_p$, on the emitter side.`, 'Small $V_{CB}$: a straight line down to zero at the edge of the depletion region.', 'Large $V_{CB}$: a wider depletion region, so the line reaches zero **sooner**.', 'Same height, shorter base: a **steeper** line, so $I_C$ is larger.'] },
    { l: '4.8', t: 'draw', has: 'low-frequency small-signal equivalent circuit of a BJT', name: 'BJT small-signal equivalent circuit', exam: ['2017 Q2(d)', '2018 Q3(c)'],
      order: ['Three terminals: B on the left, C on the right, E along the bottom (common to both).', R`$r_{be}$ from B to E, with $v_{be}$ across it. $r_{be} = \beta/g_m$.`, R`A current source $g_m v_{be}$ (the same as $\beta i_b$) from C to E. $g_m = I_C/V_T$.`, '$r_{ce}$ in parallel with the source. $r_{ce} = |V_A|/I_C$.', 'Mark $i_b$ going in and $i_c$.'] },
    { l: '4.8', t: 'say', has: 'Where does the output resistance', name: 'Where the output resistance comes from', exam: ['2018 Q3(c)', '2017 Q2(f)'] }
  ]);

  /* Past-paper "sketch" questions whose worked solution only had words: add the drawn answer as a last step. */
  SSD.pfigs([
    ['14-2b', { h: 'The finished sketch', fig: 's1a_nonuni', b: R`$n(x)$ follows the doping, so it falls with $x$. ($p = n_i^2/n$ is tiny and rises.)

Electrons diffuse to the right, so they must drift to the left. The field points to the **right**, towards the light doping.` }],
    ['15-1c', { h: 'The finished band diagram', fig: 's1b_nonuni', b: R`$E_F$ is flat: no bias. $E_C$ is close to $E_F$ at $x = 0$ (heavy doping) and further away at $x = L$.

The field points uphill: in the $+x$ direction.` }],
    ['16-1b', { h: 'The finished band diagram', fig: { f: 's2a_bias', o: { V: 0.4, NA: 2e17, ND: 1e17 } }, b: R`Forward bias: $E_{Fn}$ sits $eV_a$ above $E_{Fp}$ and the step is smaller than at zero bias.

$N_A = 2N_D$, so the depletion region reaches twice as far into the n side.` }]
  ]);
})();
