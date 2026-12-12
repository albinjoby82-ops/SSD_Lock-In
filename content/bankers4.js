/* BJT bankers: the Stage 4 deck. About 40 single-answer cards, the ones the papers keep asking.
   Sources: 2014-2018 finals, Tutorial 4, Chapter 4 slides (tagged in src). npn unless a card says otherwise. */
(function () {
  var R = String.raw, F = BK.F, D = BK.deck, C = BK.card, YN = ['Yes', 'No'];
  var EQ = { e: 0, c: 0 }, FA = { e: -20, c: 30 }, SAT = { e: -20, c: -20 }, CUT = { e: 24, c: 30 };

  /* =================================================================== 1 modes */
  D({ id: 'modes', name: 'Which mode is it?' });
  C({ id: 'bm0', d: 'modes', t: 'info', fig: function () { return F.bjtx({ bias: ['forward', 'reverse'] }); },
    q: R`A BJT is **two pn junctions** sharing a thin base. The bias on each junction names the mode.

- **Forward active**: E-B **forward**, B-C **reverse**. This is the amplifier mode.
- **Saturation**: **both forward**.
- **Cut-off**: **both reverse**.
- npn in forward active: $V_E < V_B < V_C$.
- The emitter is the heavily doped side ($n^+$). It **injects**. The collector **collects**.` });
  C({ id: 'bm1', d: 'modes', t: 'mcq', src: '2016 Q1c(i) · 2018 Q3',
    o: ['E-B forward, B-C reverse', 'E-B forward, B-C forward', 'E-B reverse, B-C reverse', 'E-B reverse, B-C forward'], a: 0,
    q: 'Give the bias across the two junctions in **forward active** mode.',
    why: 'The forward biased emitter junction injects carriers into the base. The reverse biased collector junction sweeps them out.' });
  C({ id: 'bm2', d: 'modes', t: 'mcq', src: '2016 Q1c(i)',
    o: ['E-B forward, B-C forward', 'E-B forward, B-C reverse', 'E-B reverse, B-C reverse'], a: 0,
    q: 'Give the bias across the two junctions in **saturation**.',
    why: 'Saturation = both junctions forward biased. 2016 bias point (2), on the steep part of the curve, was "EB forward and BC forward".' });
  C({ id: 'bm3', d: 'modes', t: 'mcq', src: '2014 Q1f',
    o: [R`$V_E < V_B$ and $V_B < V_C$`, R`$V_E > V_B$ and $V_B > V_C$`, R`$V_E < V_B$ and $V_B > V_C$`, R`$V_E > V_B$ and $V_B < V_C$`], a: 0,
    q: R`An **npn** BJT is biased in forward active mode. Give the relationship between $V_E$, $V_B$ and $V_C$.`,
    why: R`E-B forward: the p base is above the n emitter, $V_E<V_B$. B-C reverse: the n collector is above the p base, $V_B<V_C$.` });
  C({ id: 'bm4', d: 'modes', t: 'mcq', src: '2016 Q1c · 2017 Q2', fig: function () { return F.bjto({ pts: 1 }); },
    o: ['(1) forward active, (2) saturation', '(1) saturation, (2) forward active', '(1) forward active, (2) cut-off'], a: 0, keep: 1,
    q: R`Output characteristic of a BJT in common-emitter configuration. Name the mode at each bias point.`,
    why: R`Flat part = **forward active** ($I_C$ set by $I_B$). Steep part near $V_{CE}=0$ = **saturation**.` });
  C({ id: 'bm5', d: 'modes', t: 'yn', src: '2018 Q1c(x)', o: YN, a: 0,
    q: R`The output current $I_C$ of a BJT in **saturation** (common-emitter) increases quasi linearly with increasing $|V_{CE}|$.`,
    why: R`In saturation you are on the steep, nearly straight rising part of the curve. Official answer: **yes**.` });
  C({ id: 'bm6', d: 'modes', t: 'mcq', src: 'Slides: transistors compared',
    o: ['BJT: the steep part. MOSFET: the flat part', 'The flat part for both', 'The steep part for both', 'BJT: the flat part. MOSFET: the steep part'], a: 0,
    q: 'Trap. Where is "**saturation**" on the output curve of a BJT, and of a MOSFET?',
    why: 'Same word, opposite meaning. BJT saturation is the steep part at low voltage. MOSFET saturation is the flat part. The flat part of a BJT is "forward active".' });
  C({ id: 'bm7', d: 'modes', t: 'mcq', src: '2016 Q1c(ii)', o: ['Holes', 'Electrons', 'Both'], a: 0, keep: 1,
    q: R`**npn** BJT in forward active mode. Which carriers does the base current have to supply into the base?`,
    why: 'The base is p-type. It loses **holes** by injection into the emitter. The base current replaces them.' });

  /* =================================================================== 2 band diagram */
  D({ id: 'band', name: 'The band diagram' });
  C({ id: 'bb0', d: 'band', t: 'info', fig: function () { return F.bjtb({ e: -20, c: 30, lab: 1 }); },
    q: R`Draw it as two pn junctions side by side. Take the **base as ground**: its $E_F$ does not move.

- **Forward** bias on E-B: the emitter's $E_F$ goes **up** by $e|V_{BE}|$. The barrier gets **smaller**.
- **Reverse** bias on B-C: the collector's $E_F$ goes **down** by $e|V_{CB}|$. The barrier gets **bigger**.
- Bands are **flat** inside each region. They only bend **across the junctions**.
- $E_C$ sits closest to $E_F$ in the emitter, because it is the most heavily doped.` });
  C({ id: 'bb1', d: 'band', t: 'mcq', src: '2015 Q3a · 2018 Q3a',
    o: [{ fig: function () { return F.bjtb(EQ); }, t: 'A' }, { fig: function () { return F.bjtb(FA); }, t: 'B' }, { fig: function () { return F.bjtb(SAT); }, t: 'C' }, { fig: function () { return F.bjtb(CUT); }, t: 'D' }], a: 1, keep: 1,
    q: R`Which is the band diagram of an $n^+pn$ BJT in **forward active** mode?`,
    why: R`Small barrier on the emitter side (forward), big barrier on the collector side (reverse). Emitter $E_F$ above the base's, collector $E_F$ below. A is unbiased, C is saturation, D is cut-off.` });
  C({ id: 'bb2', d: 'band', t: 'mcq', src: '2015 Q3a mark scheme',
    o: [R`Up, by $e|V_{BE}|$, and the barrier gets smaller`, R`Down, by $e|V_{BE}|$, and the barrier gets bigger`, 'It does not move', R`Up, and the barrier gets bigger`], a: 0,
    q: R`Forward active, npn. Compared with the base, where does the **emitter's** $E_F$ go?`,
    why: R`3 of the 10 marks: "$E_F$ in emitter is increasing compared to $E_F$ in base (forward bias) while $E_F$ in collector is decreasing (reverse bias). The potential barriers should change accordingly."` });
  C({ id: 'bb3', d: 'band', t: 'mcq', src: '2018 Q3a',
    o: [R`As the step between the Fermi levels on each side of the junction, $e|V_{BE}|$ and $e|V_{CB}|$`, 'As the height of the band gap', R`As the slope of $E_C$ in the base`, 'As the width of the depletion regions'], a: 0,
    q: R`"Indicate the amplitude of the voltage drops $|V_{BE}|$ and $|V_{CB}|$ on the drawing." How?`,
    why: 'An applied voltage is always a **difference in Fermi levels**. Draw an arrow between the two dashed lines at each junction. 2 of the 10 marks.',
    figA: function () { return F.bjtb({ e: -20, c: 30, lab: 1 }); } });
  C({ id: 'bb4', d: 'band', t: 'yn', src: '2015 Q3a examiner comment', o: YN, a: 1,
    q: 'In the band diagram of a BJT, the bands should **slope** through the base.',
    why: '"Main error was the occurrence of a slope in the base. BJT: diffusion transport, so only slope across the junctions." Flat in every neutral region.' });
  C({ id: 'bb5', d: 'band', t: 'mcq', src: '2015 Q3a mark scheme',
    o: ['B-C is wider, and each one extends mostly into the lower doped side', 'E-B is wider, and each one extends mostly into the higher doped side', 'They are the same width'], a: 0,
    q: '"Include the depletion regions." Which depletion region is wider in forward active mode, and which side does it reach into?',
    why: '"Depletion widths should extend in the lowest doped regions and the total depletion width in forward bias must be smaller than that in reverse bias." 3 marks.' });

  /* =================================================================== 3 minority carriers */
  D({ id: 'minor', name: 'Minority carrier profiles' });
  C({ id: 'bn0', d: 'minor', t: 'info', fig: function () { return F.bjtm({ m: 'fa' }); },
    q: R`Every BJT current is the **slope of a minority carrier line**. So draw the lines first.

- The layers are **short**, so every line is **straight**.
- At an Ohmic contact the concentration is back at its equilibrium value (dotted).
- At a junction edge:

$$c = c_0\,e^{eV/kT} \qquad c_0=\frac{n_i^2}{N}$$

- **Forward** biased edge: far **above** equilibrium. **Reverse** biased edge: about **zero**.
- The emitter has the lowest minority level because it has the heaviest doping.` });
  C({ id: 'bn1', d: 'minor', t: 'mcq', src: 'Tutorial 4 Q5 · 2017 Q2a',
    o: [{ fig: function () { return F.bjtm({ m: 'fa', nolab: 1 }); }, t: 'A' }, { fig: function () { return F.bjtm({ m: 'cut', nolab: 1 }); }, t: 'B' }, { fig: function () { return F.bjtm({ m: 'sat', nolab: 1 }); }, t: 'C' }], a: 0, keep: 1,
    q: 'Minority carrier concentration through an npn BJT. Which is **forward active** mode?',
    why: 'Base line: high at the emitter side (forward), about zero at the collector side (reverse). That single slope across the base is the collector current.' });
  C({ id: 'bn2', d: 'minor', t: 'mcq', src: 'Tutorial 4 Q5',
    o: [{ fig: function () { return F.bjtm({ m: 'fa', nolab: 1 }); }, t: 'A' }, { fig: function () { return F.bjtm({ m: 'cut', nolab: 1 }); }, t: 'B' }, { fig: function () { return F.bjtm({ m: 'sat', nolab: 1 }); }, t: 'C' }], a: 1, keep: 1,
    q: 'Which is **cut-off**?',
    why: 'Both junctions reverse biased, so the concentration drops to about zero at both edges of the base. Almost no gradient in the base: only a small leakage current.' });
  C({ id: 'bn3', d: 'minor', t: 'mcq', src: 'Tutorial 4 Q5 · 2015 Q3b',
    o: ['The layers are shorter than the diffusion length, so there is no recombination', 'The doping is uniform', 'The field in the base is constant', 'They are only straight in the base'], a: 0,
    q: 'Why are the minority carrier profiles drawn as **straight lines**?',
    why: '"Since all layers are short, minority carrier concentrations vary linearly in each layer." One mark in 2015 just for "all lines are linear".' });
  C({ id: 'bn4', d: 'minor', t: 'mcq', src: '2016 Q2b · formula sheet',
    o: [R`$n_p' = n_{p0}\exp\!\Big(\dfrac{eV_{BE}}{kT}\Big)$`, R`$n_p' = N_A$`, R`$n_p' = n_{p0}$`, R`$n_p' = n_{p0}\exp\!\Big(\!-\dfrac{eV_{BE}}{kT}\Big)$`], a: 0,
    q: R`Electron concentration in the base at the edge of the **forward** biased E-B junction:`,
    why: R`The given formula $c=c_0\exp(eV/kT)$ with $V=V_{BE}>0$. Huge compared with equilibrium: at 0.6 V the factor is about $10^{10}$.` });
  C({ id: 'bn5', d: 'minor', t: 'mcq', src: '2016 Q2b',
    o: [R`$n_{p0}=\dfrac{n_i^2}{N_A}$`, R`$n_{p0}=N_A$`, R`$n_{p0}=\dfrac{N_A}{n_i^2}$`, R`$n_{p0}=n_i$`], a: 0,
    q: R`The equilibrium minority (electron) concentration in a p-type base doped $N_A$. This is **not** on the formula sheet.`,
    why: R`Law of mass action, $np=n_i^2$, with $p=N_A$. The 2016 answer: "$c_0$ must be known by heart".` });
  C({ id: 'bn6', d: 'minor', t: 'mcq', src: 'Tutorial 4 Q5 and Q6', o: ['About zero', 'Its equilibrium value', 'Very large'], a: 0, keep: 1,
    q: R`Minority carrier concentration at the edge of the **reverse** biased B-C junction:`,
    why: R`$c=c_0\exp(-e|V|/kT)$: a negative exponent gives a tiny number. The junction field sweeps the carriers away as fast as they arrive.` });
  C({ id: 'bn7', d: 'minor', t: 'mcq', src: '2015 Q3b', o: ['Zero', 'Maximum', 'Negative'], a: 0, keep: 1,
    q: R`"Sketch the **excess** minority carrier concentration." What is the excess at the Ohmic contacts?`,
    why: R`Excess $=c-c_0$. At an ideal contact the concentration is back at $c_0$, so the excess is **zero**. 2 marks.` });
  C({ id: 'bn8', d: 'minor', t: 'mcq', src: '2015 Q3b examiner comment', o: ['Negative (a deficit)', 'Positive', 'Zero'], a: 0, keep: 1,
    q: R`On an **excess** carrier sketch, what is the sign of the excess at the reverse biased B-C junction?`,
    why: R`$c\approx0$ there, so the excess is about $-c_0$. "Main mistake were the values of the deficit carrier concentration at the reverse bias BC junction." Also: do not draw the concentration when asked for the **excess**.` });
  C({ id: 'bn9', d: 'minor', t: 'mcq', src: '2016 Q2a',
    o: ['The average distance a minority carrier diffuses before it recombines', 'The width of the base', 'The width of the depletion region', 'The distance a carrier drifts in one second'], a: 0,
    q: 'What is the "**diffusion length** of the minority carriers"? (30 words max.)',
    why: '"This is the average distance a minority carrier diffuses before it recombines with a majority carrier." 4 marks.' });

  /* =================================================================== 4 currents and gain */
  D({ id: 'curr', name: 'Currents and gain' });
  C({ id: 'bc0', d: 'curr', t: 'info', fig: function () { return F.bjtx({ cur: 1 }); },
    q: R`BJT currents are **diffusion** currents. Each one is a slope from the profile sketch.

- $I_C$: electrons diffusing **across the base**.

$$I_C = \frac{eAD_n\,n_p'}{W_B}$$

- $I_B$: holes injected from the base **into the emitter**.
- $I_E = I_C + I_B$, so $I_E$ is always the biggest.

$$\beta=\frac{I_C}{I_B} \qquad \gamma=\frac{I_C}{I_E}=\frac{1}{1+1/\beta}$$

- Big $\beta$ needs a **heavily doped emitter** and a **thin base**.` });
  C({ id: 'bc1', d: 'curr', t: 'mcq', src: '2017 Q1j · Tutorial 4 Q2', o: ['The base', 'The emitter', 'The collector', 'The B-C depletion region'], a: 0,
    q: 'Which region of a short BJT determines the size of the **collector current**?',
    why: '"It is the minority carrier concentration variation in the base that determines the collector current." 2 marks for two words.' });
  C({ id: 'bc2', d: 'curr', t: 'mcq', src: '2018 Q3b', o: ['The base-collector depletion region', 'The base', 'The emitter', 'The collector'], a: 0,
    q: 'Forward active, short BJT. In which **one** region is the main transport process **drift**?',
    why: 'Diffusion everywhere (emitter, E-B depletion region, base, collector) **except** the reverse biased B-C depletion region, where the field sweeps carriers across.' });
  C({ id: 'bc3', d: 'curr', t: 'mcq', src: 'Tutorial 4 Q6 · 2017 Q2b',
    o: [R`$I_C=\dfrac{eAD_n\,n_{p0}}{W_B}\exp\!\Big(\dfrac{eV_{BE}}{kT}\Big)$`, R`$I_C=\dfrac{eAD_p\,p_{n0}}{x_E}\exp\!\Big(\dfrac{eV_{BE}}{kT}\Big)$`, R`$I_C=\dfrac{eAD_n\,n_{p0}}{W_B}\exp\!\Big(\dfrac{eV_{BC}}{kT}\Big)$`, R`$I_C=eAD_n\,n_{p0}W_B$`], a: 0,
    q: R`Collector current of a short npn BJT in forward active mode ($W_B$ = base width):`,
    why: R`Slope of the electron line in the base: $(n_p'-0)/W_B$, times $eAD_n$. It uses the **base** minority carrier, the **base** width and the **emitter-base** voltage.` });
  C({ id: 'bc4', d: 'curr', t: 'mcq', src: 'Tutorial 4 Q6',
    o: ['Holes injected from the base into the emitter', 'Electrons diffusing across the base', 'Electrons swept into the collector', 'Leakage through the oxide'], a: 0,
    q: 'In a short npn BJT (no recombination in the base), what is the **base current**?',
    why: R`"Carrier loss out of the base via the emitter junction: loss of holes." So $I_B$ is calculated from the hole slope **in the emitter**: $I_B=\dfrac{eAD_p\,p_n'}{x_E}$.` });
  C({ id: 'bc5', d: 'curr', t: 'mcq', src: '2017 Q2c examiner comment',
    o: [R`$I_E=I_C+I_B$`, R`$I_C=I_E+I_B$`, R`$I_B=I_E+I_C$`, R`$I_E=I_C-I_B$`], a: 0,
    q: 'How are the three terminal currents related?',
    why: R`The emitter current is the whole E-B diode current, so it is the largest. Ending up with $I_E<I_C$ was a marked mistake in 2017.` });
  C({ id: 'bc6', d: 'curr', t: 'mcq', src: 'Tutorial 4 Q3',
    o: [R`$\gamma=\dfrac{1}{1+1/\beta}$`, R`$\gamma=\beta+1$`, R`$\gamma=\dfrac{\beta}{1-\beta}$`, R`$\gamma=1-\beta$`], a: 0,
    q: R`Relationship between the emitter injection efficiency $\gamma=I_C/I_E$ and the current gain $\beta=I_C/I_B$:`,
    why: R`$\gamma=\dfrac{I_C}{I_C+I_B}=\dfrac{1}{1+I_B/I_C}=\dfrac{1}{1+1/\beta}$. A good BJT has $\gamma$ just under 1.` });
  C({ id: 'bc7', d: 'curr', t: 'mcq', src: '2014 Q1g',
    o: [R`$I_C$ stays the same; $I_B$ gets smaller, so $\beta$ goes up`, R`$I_C$ gets bigger`, R`$I_C$ gets smaller`, 'Nothing changes at all'], a: 0,
    q: R`Two identical npn BJTs, same bias. BJT 1 has a **more heavily doped emitter**. What is different?`,
    why: R`$I_C$ depends only on the **base** (its doping and width), so $I_{C1}=I_{C2}$. More emitter doping means fewer holes injected back, so $I_B$ falls. Arguing from $\beta$ "all led to the wrong conclusion".` });
  C({ id: 'bc8', d: 'curr', t: 'yn', src: '2018 Q1c(ix)', o: YN, a: 0,
    q: R`The current gain of an $n^+pn$ BJT is larger than that of an $npn$ BJT.`,
    why: R`The $+$ means a heavily doped emitter: smaller $I_B$, same $I_C$, bigger $\beta$. Official answer: **yes**.` });
  C({ id: 'bc9', d: 'curr', t: 'mcq', src: 'Tutorial 4 Q6 · slides: conclusions',
    o: ['Heavily doped emitter, thin base', 'Lightly doped emitter, thin base', 'Heavily doped emitter, wide base', 'Heavily doped base, wide base'], a: 0,
    q: R`What gives a **large** current gain $\beta$?`,
    why: R`$\beta=\dfrac{D_n N_{DE}\,x_E}{D_p N_{AB}\,W_B}$: emitter doping on top, base doping and base width on the bottom.` });
  C({ id: 'bc10', d: 'curr', t: 'mcq', src: '2015 Q3c(ii)', o: ['It increases', 'It decreases', 'It does not change'], a: 0, keep: 1,
    q: R`The leakage current from collector into base is taken into account instead of neglected. What happens to $\beta$?`,
    why: R`The leakage **adds** to $I_C$ and **subtracts** from $I_B$: $\beta=\dfrac{I_C+I_L}{I_B-I_L}$. Bigger top, smaller bottom.` });
  C({ id: 'bc11', d: 'curr', t: 'mcq', src: 'Tutorial 4 Q7',
    o: [R`The area of the triangle: $Q=\tfrac12\,e\,n_p'\,W_B$`, R`$Q=e\,n_p'\,W_B$`, R`$Q=e\,N_A\,W_B$`, R`$Q=C_{ox}V$`], a: 0,
    q: 'Excess minority carrier charge per unit area stored in the base, forward active:',
    why: R`The excess profile is a triangle: height $n_p'=n_{p0}e^{eV_{BE}/kT}$ at the emitter edge, zero at the collector edge, base $W_B$. Tutorial numbers give $1.77\times10^{-9}$ C/cm$^2$.` });
  C({ id: 'bc12', d: 'curr', t: 'mcq', src: 'Tutorial 4 Q8',
    o: [R`The Einstein relation $D=\dfrac{kT}{e}\,\mu$`, R`$D=\mu/e$`, R`$D=L^2$`, 'It cannot be found'], a: 0,
    q: R`A current question gives you the **mobility** but the formula needs the **diffusion constant** $D$. What do you use?`,
    why: R`It is on the formula sheet. $D=0.026\times400=10.4$ cm$^2$/s in tutorial Q8, which then gives $I_C=0.74$ mA.` });

  /* =================================================================== 5 output and small signal */
  D({ id: 'out', name: 'Output curve and small signal' });
  C({ id: 'bo0', d: 'out', t: 'info', fig: F.bjts,
    q: R`For small signals the BJT is a **current source controlled by the input**.

$$i_c=\beta\,i_b=g_m v_{be} \qquad g_m=\frac{I_C}{V_T} \qquad R_\pi=\frac{\beta}{g_m} \qquad R_o=\frac{V_A}{I_C}$$

- $V_T=kT/e=0.026$ V.
- Read $\beta$ straight off the output curves: $\beta=I_C/I_B$.
- Real curves slope up a little. That is **base width modulation**, and it is why $R_o$ is not infinite.` });
  C({ id: 'bo1', d: 'out', t: 'mcq', src: '2017 Q2c', o: ['1000', '100', '30', '0.001'], a: 0, keep: 1,
    q: R`On the output characteristic, the curve for $I_B=30\ \mu$A sits at $I_C=30$ mA. What is $\beta$?`,
    why: R`$\beta=\dfrac{I_C}{I_B}=\dfrac{30\times10^{-3}}{30\times10^{-6}}=1000$. "Not all students realised that the values could be read off from the characteristics."` });
  C({ id: 'bo2', d: 'out', t: 'mcq', src: 'Slides: small signal equivalent circuit',
    o: [R`$g_m=\dfrac{I_C}{V_T}$`, R`$g_m=\dfrac{V_T}{I_C}$`, R`$g_m=\beta\,I_C$`, R`$g_m=\dfrac{I_B}{V_T}$`], a: 0,
    q: 'Transconductance of a BJT:',
    why: R`$I_C\propto\exp(V_{BE}/V_T)$, so $g_m=\dfrac{dI_C}{dV_{BE}}=\dfrac{I_C}{V_T}$. At 1 mA that is $0.001/0.026\approx0.038$ S.` });
  C({ id: 'bo3', d: 'out', t: 'mcq', src: '2017 Q2e',
    o: ['0.125 S', '8 S', '8000 S', '0.008 S'], a: 0, keep: 1,
    q: R`A BJT has $\beta=1000$ and input resistance $R_\pi=8$ k$\Omega$. Calculate $g_m$.`,
    why: R`$R_\pi=\dfrac{\beta}{g_m}$, so $g_m=\dfrac{\beta}{R_\pi}=\dfrac{1000}{8000}=0.125$ S.` });
  C({ id: 'bo4', d: 'out', t: 'mcq', src: '2017 Q2d · slides',
    o: [R`$R_o=\dfrac{V_A}{I_C}$`, R`$R_o=\dfrac{I_C}{V_A}$`, R`$R_o=\dfrac{\beta}{g_m}$`, R`$R_o=\dfrac{V_T}{I_C}$`], a: 0,
    q: R`Output resistance of a BJT ($V_A$ = Early voltage):`,
    why: R`$R_o=\dfrac{\partial V_{CE}}{\partial I_C}=\dfrac{V_A}{I_C}$. For perfectly flat curves $R_o$ is infinite (output conductance $g_o=0$).`,
    figA: function () { return F.bjto({ early: 1, va: 1 }); } });
  C({ id: 'bo5', d: 'out', t: 'mcq', src: '2018 Q3c(iv)',
    o: ['Base width modulation', 'Recombination in the base', 'Leakage through the emitter', 'The base resistance'], a: 0,
    q: R`Why is the output conductance $g_o$ of a real BJT **larger than zero**?`,
    why: 'Also called the Early effect. It is the reason the output curves slope upward in forward active mode.' });
  C({ id: 'bo6', d: 'out', t: 'mcq', src: '2018 Q3c(iv)',
    o: ['The B-C depletion region widens into the base, the base gets narrower, the gradient gets steeper', 'More carriers are injected by the emitter', 'The emitter depletion region widens', 'The mobility in the base increases'], a: 0,
    q: R`Explain base width modulation: why does $I_C$ rise when $|V_{CE}|$ rises?`,
    why: R`More reverse bias on B-C. Wider depletion region. Smaller undepleted base width. Same carrier drop over a shorter distance = steeper slope = more diffusion current, and that current is $I_C$.` });
  C({ id: 'bo7', d: 'out', t: 'mcq', src: '2017 Q2f',
    o: [{ fig: function () { return F.bjto({}); }, t: 'A' }, { fig: function () { return F.bjto({ early: 1 }); }, t: 'B' }], a: 1, keep: 1,
    q: '"Plot the output characteristic taking **base width modulation** into account." Which one?',
    why: R`"Just copy one of the characteristics given in the question and add a small slope" in the flat region. The slope is $g_o$, so $I_C(5\text{ V})=I_C(1\text{ V})+g_o\,\Delta V$.` });
  C({ id: 'bo8', d: 'out', t: 'mcq', src: '2018 Q3c(i)',
    o: [R`The AC voltage $v_{be}$ must be small, so the current changes linearly with it`, R`$v_{be}$ must be larger than 0.7 V`, 'The BJT must be in saturation', 'The frequency must be high'], a: 0,
    q: 'What is the condition on the emitter-base AC voltage for the small signal equivalent circuit to be valid?',
    why: R`The real $I$-$V$ is exponential. It only looks like a straight line (constant $g_m$) over a small swing. 4 marks.` });

  /* Shown on the site: recognition cards only. Sketch-detail cards (bb3, bb5, bn8) stay in the file as a bank. */
  BK.only(BK.cards.map(function (c) { return c.id; }).filter(function (i) { return ['bb3', 'bb5', 'bn8'].indexOf(i) < 0; }).join(' '));
})();
