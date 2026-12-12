/* Stages 2 to 4 extras: quick-fire questions, Imperial questions, and where they sit in each lesson.
   Same format as content/e1.js. Imperial notes: their junction problem sheet (study group set 2) and
   MOSFET set 3 are the same questions as Tutorials 2 and 3, which are already in the lessons. */
(function () {
  var R = String.raw;

  /* ================================================================ STAGE 1 additions (2018 Q1(c)) */
  SSD.quick('1', [
    { id: 'yn1', lesson: '1.6', ref: 'Past paper · 2018 Q1(c)(i)', q: 'Yes or no: at room temperature the valence band is almost completely filled with electrons bound in bonds.',
      a: 'Yes.', why: R`Only about $10^{10}$ per cm³ have escaped to the conduction band, out of about $10^{23}$.` },
    { id: 'yn2', lesson: '1.3', ref: 'Past paper · 2018 Q1(c)(ii)', q: 'Yes or no: if holes were lighter than electrons, the hole mobility would be the larger one.',
      a: 'Yes.', why: R`$\mu = e\tau/m^*$. A lighter carrier picks up more speed between collisions.` }
  ]);

  /* ================================================================ STAGE 2 */
  SSD.quick('2', [
    { id: 'q21', lesson: '2.1', ref: 'Imperial · EE1 study group 2 Q3', q: 'Two materials touch, no voltage. What happens to their two Fermi levels?',
      a: 'They line up: one flat $E_F$ through both.', why: 'Electrons flow from the higher $E_F$ to the lower one until there is nothing left to gain.' },
    { id: 'q22a', lesson: '2.2', ref: 'Past paper · 2018 Q1(b)(i)', q: 'A metal on **p-type** Si. Which work function relation gives a **Schottky** contact?',
      a: R`$\phi_m < \phi_s$`, why: 'Holes are pushed away from the surface: depletion, so a barrier. ($\\phi_m > \\phi_s$ on p-type is ohmic.)' },
    { id: 'q22b', lesson: '2.2', ref: 'Past paper · 2018 Q1(b)(iii)', q: 'Which turns on at a lower voltage: a Schottky diode or a pn diode on the same p-Si?',
      a: 'The Schottky diode.', why: 'Its built-in barrier is smaller (0.2 V against 0.82 V in the paper).' },
    { id: 'q24', lesson: '2.4', ref: 'Past paper · 2018 Q1(c)(iv)', q: 'Yes or no: the reverse current of a pn diode is limited by the electric field across it.',
      a: 'No.', why: 'It is limited by the **supply of minority carriers**. The field sweeps across every one that arrives, so the current saturates.' },
    { id: 'q25', lesson: '2.5', ref: 'Past paper · 2016 Q2(a)', q: 'In 30 words: what is the diffusion length of the minority carriers?',
      a: 'The average distance a minority carrier diffuses before it recombines with a majority carrier.', why: '' },
    { id: 'q26a', lesson: '2.6', ref: 'Past paper · 2018 Q1(c)(iii)', q: 'Yes or no: current through the depletion region of a pn diode is mainly set by drift.',
      a: 'No.', why: 'A diode is a **diffusion** device. The current is the slope of the minority carrier lines.' },
    { id: 'q26b', lesson: '2.6', ref: 'Past paper · 2017 Q1(g)', q: R`A $p^+n$ diode is forward biased. Which carrier carries almost all the current?`,
      a: 'Holes, injected into the n side.', why: R`The heavy side injects. Minority holes on the light n side are far more than minority electrons on the $p^+$ side.` },
    { id: 'q26c', lesson: '2.6', ref: 'Imperial · EE1 study group 2 Q13', q: 'You halve the length of the n region of a short diode. What happens to the hole current there?',
      a: 'It doubles.', why: 'Same edge value, half the length: the slope doubles.' },
    { id: 'q27a', lesson: '2.7', ref: 'Past paper · 2014 Q1(e)(ii)', q: R`$N_D > N_A$. Which side has the wider depletion region?`,
      a: R`The p side (the lighter doped one).`, why: R`Equal charge on each side: $N_A w_p = N_D w_n$. Fewer ions per cm³ means a wider region.` },
    { id: 'q27b', lesson: '2.7', ref: 'Past paper · 2015 Q1(f)', q: 'Where in the depletion region is the electric field largest?',
      a: 'At the junction itself ($x = 0$).', why: 'The field grows through each side of the depletion region and peaks where the two sides meet.' }
  ]);

  /* ================================================================ STAGE 3 */
  SSD.quick('3', [
    { id: 'q32a', lesson: '3.2', ref: 'Past paper · 2018 Q1(c)(v)', q: 'Yes or no: an n-channel enhancement mode MOSFET has an n-type substrate.',
      a: 'No.', why: 'n-channel means electrons in the channel, made by inverting a **p-type** substrate.' },
    { id: 'q32b', lesson: '3.2', ref: 'Past paper · 2018 Q1(c)(vi)', q: 'Yes or no: more substrate doping lowers the threshold voltage.',
      a: 'No, it raises it.', why: 'More doping means more depletion charge to uncover before the surface inverts.' },
    { id: 'q33', lesson: '3.3', ref: 'Based on 2014 Q3(a)', q: R`A MOS C-V curve stays high at large **negative** $V_{GS}$. Is the substrate n- or p-type?`,
      a: 'p-type (an n-channel device).', why: 'Negative gate pulls holes to the surface: accumulation, so $C = C_{ox}$. That only happens on p-type.' },
    { id: 'q34', lesson: '3.4', ref: 'Past paper · 2015 Q1(g)', q: R`$0 < V_{GS} < V_{th}$ and $V_{DS} > 0$. Is there an inversion layer?`,
      a: 'No. Only depletion regions.', why: 'Around the source, under the gate, and around the drain (widest there). No channel until $V_{th}$.' },
    { id: 'q35', lesson: '3.5', ref: 'Past paper · 2015 Q2(a)', q: 'In strong inversion, is the channel current mainly drift or diffusion?',
      a: 'Drift.', why: R`The channel holds many electrons and the drain voltage gives a field along it. Diffusion matters only near threshold.` },
    { id: 'q36', lesson: '3.6', ref: 'Imperial · EE1 study group 3 Q5', q: R`Ideal MOSFET past pinch-off: you raise $V_{DS}$. What does $I_{DS}$ do?`,
      a: 'Stays the same.', why: 'The extra voltage drops across the short pinched-off region. The channel sees the same voltage, so the same current.' },
    { id: 'q37a', lesson: '3.7', ref: 'Past paper · 2017 Q1(i)', q: R`Enhancement mode **p-channel** MOSFET: is $V_{th}$ $>$, $<$ or $= 0$?`,
      a: R`$V_{th} < 0$`, why: 'It is off at $V_{GS} = 0$. A negative gate is needed to pull holes up and invert the n substrate.' },
    { id: 'q37b', lesson: '3.7', ref: 'Imperial · EE1 study group 3 Q3', q: R`Depletion mode **p-channel** MOSFET: what is the sign of $V_{th}$?`,
      a: R`$V_{th} > 0$`, why: 'It already conducts at $V_{GS} = 0$. You need a positive gate to push the holes away and switch it off.' },
    { id: 'q38a', lesson: '3.8', ref: 'Past paper · 2018 Q1(c)(vii)', q: R`Yes or no: $g_m$ in the triode region (small $V_{DS}$) goes up when the substrate doping goes up.`,
      a: 'No.', why: R`In triode $g_m = \mu C_{ox}\dfrac{W}{L}V_{DS}$. The substrate doping is not in it.` },
    { id: 'q38b', lesson: '3.8', ref: 'Past paper · 2018 Q1(c)(viii)', q: R`Yes or no: $C_{GD}$ can be neglected for a MOSFET in saturation.`,
      a: 'Yes.', why: 'The channel is pinched off at the drain, so the gate charge is shared with the source only.' }
  ]);

  /* ================================================================ STAGE 4 */
  SSD.quick('4', [
    { id: 'q43a', lesson: '4.3', ref: 'Past paper · 2014 Q1(f)', q: R`npn on the flat part of its output curves. Order $V_E$, $V_B$, $V_C$.`,
      a: R`$V_E < V_B < V_C$`, why: 'Flat part = forward active: E-B forward (base above emitter), B-C reverse (collector above base).' },
    { id: 'q43b', lesson: '4.3', ref: 'Imperial · EE2 Devices 2014 Q1(a)', q: 'Reverse active mode: which junction is forward biased?',
      a: 'The base-collector junction.', why: 'E-B is reverse, B-C is forward: the collector now acts as the emitter.' },
    { id: 'q43c', lesson: '4.3', ref: 'Past paper · 2016 Q1(c)(ii)', q: 'A BJT in saturation. How are its two junctions biased?',
      a: 'Both forward.', why: '' },
    { id: 'q44', lesson: '4.4', ref: 'Imperial · 2012 paper Q3(c)', q: 'Short **pnp** BJT. Which minority carrier runs across the base?',
      a: 'Holes.', why: 'The base is n-type. Holes injected from the $p^+$ emitter are its minority carriers.' },
    { id: 'q45', lesson: '4.5', ref: 'Past paper · 2017 Q1(j)', q: 'Which region of a short BJT sets the size of the collector current?',
      a: 'The base.', why: 'Its doping sets how many minority carriers; its width sets how steep the line.' },
    { id: 'q46a', lesson: '4.6', ref: 'Past paper · 2014 Q1(g)', q: R`Two npn BJTs, identical except the emitter doping. Do their collector currents differ?`,
      a: R`No. $I_{C1} = I_{C2}$.`, why: R`$I_C$ is the base slope. Emitter doping changes only $I_B$, and with it $\beta$.` },
    { id: 'q46b', lesson: '4.6', ref: 'Past paper · 2018 Q1(c)(ix)', q: R`Yes or no: an $n^+pn$ BJT has a larger current gain than an npn.`,
      a: 'Yes.', why: 'A heavier emitter has fewer minority holes, so less wasted base current and a higher $\\gamma$.' },
    { id: 'q47', lesson: '4.7', ref: 'Past paper · 2018 Q1(c)(x)', q: R`Yes or no: in saturation (common emitter), $I_C$ rises roughly linearly with $|V_{CE}|$.`,
      a: 'Yes.', why: 'That is the steep part near $V_{CE} = 0$, before the curve flattens into forward active.' }
  ]);

  /* ================================================================ Imperial long questions */
  SSD.extra('3', [
    { id: 'i32', lesson: '3.2', ref: 'Imperial · 2013 paper Q2(d), (e) · 15 marks',
      q: R`An n-channel MOSFET (p-type substrate) is in strong inversion.

(d) Sketch the energy band diagram ($E_C$, $E_V$, $E_i$, $E_F$, $E_G$) from the gate, through the oxide, into the substrate.

(e)(i) Add arrows for the gate voltage $V_{GS}$, the drop across the oxide $V_{ox}$ and the drop across the silicon $V_s$.

(ii) Compare $eV_s$ with $E_i - E_F$ in the substrate far from the surface. What can you conclude?`,
      steps: [
        { h: 'Silicon first: p-type bulk', b: R`Far from the oxide: flat bands, $E_F$ **below** $E_i$ (p-type). $E_F$ is flat right through the silicon.` },
        { h: 'Bend the bands down at the surface', b: R`A positive gate pulls the bands **down** near the oxide. In strong inversion $E_i$ crosses **below** $E_F$ at the surface: the surface is now n-type. That layer is the channel.` },
        { h: 'Oxide and gate', b: R`Oxide: a very wide gap with straight sloping edges (constant field inside). Gate: its $E_F$ sits $eV_{GS}$ **below** the silicon $E_F$, because the gate is positive.` },
        { h: 'The three arrows', b: R`$eV_{GS}$: from silicon $E_F$ down to gate $E_F$.

$eV_{ox}$: the drop of the bands across the oxide.

$eV_s$: how far the silicon bands bend, bulk to surface.

$$V_{GS} = V_{ox} + V_s \quad(\text{plus the work function difference, if any})$$`, fig: 'w32_inv' },
        { h: 'Compare $eV_s$ with $E_i - E_F$', b: R`At threshold the bands bend by **twice** the bulk gap between $E_i$ and $E_F$:

$$eV_s = 2\,(E_i - E_F)_{bulk} = 2e\phi_F$$

So at the surface $E_F$ is as far **above** $E_i$ as it is below $E_i$ in the bulk.` }
      ],
      ans: R`Conclusion: the surface is as strongly n-type as the bulk is p-type, which is the threshold condition. Past threshold $V_s$ hardly grows (stays about $2\phi_F$); the extra gate voltage drops across the oxide and adds channel charge.` }
  ]);

  SSD.extra('4', [
    { id: 'i43', lesson: '4.3', ref: 'Imperial · EE2 Devices 2014 Q1(a) · 5 marks',
      q: R`Sketch the energy band diagram ($E_C$, $E_V$, $E_F$, $E_G$) of an $n^+pn$ BJT in **reverse active** mode: E-B junction reverse biased, B-C junction forward biased. The base is grounded.`,
      steps: [
        { h: 'Zero bias first', b: R`Junction recipe twice: flat $E_F$. $E_C$ very close to $E_F$ in the $n^+$ emitter, a bit further in the n collector. $E_F$ near $E_V$ in the p base. $E_G$ the same everywhere.` },
        { h: 'Base is ground: keep its $E_F$', b: 'The base Fermi level stays where it is. Move the other two.' },
        { h: 'Emitter: reverse bias', b: R`The n emitter gets a **positive** voltage, so its $E_F$ moves **down** by $e|V_{BE}|$. The E-B barrier grows.` },
        { h: 'Collector: forward bias', b: R`The n collector gets a **negative** voltage, so its $E_F$ moves **up** by $e|V_{BC}|$. The B-C barrier shrinks.` },
        { h: 'Fields only at the junctions', b: 'Bands flat in the three neutral regions. Steps only at the two junctions: a **large** barrier (big field) at E-B, a **small** one at B-C.' }
      ],
      ans: R`Emitter $E_F$ down, collector $E_F$ up, base flat. Big step at E-B, small step at B-C, $E_G$ constant. The marker: many kept $E_F$ flat (wrong: a voltage is applied), and almost no one got the field at E-B **bigger** than at B-C.` },

    { id: 'i45', lesson: '4.5', ref: 'Imperial · 2012 paper Q3(c) · 10 marks',
      q: R`For a short **pnp** BJT in forward active mode:

$$I_B \approx \frac{e D_i c_i}{X}\exp\frac{V_i}{V_T} \qquad I_C \approx \frac{e D_j c_j}{Y}\exp\frac{V_j}{V_T}$$

(i) Say what $c_i, c_j, D_i, D_j, X, Y, V_i, V_j$ are. Choose from $n_n, n_p, p_p, p_n$ (majority and minority electron and hole densities), $D_n, D_p$, the widths $X_E, X_B, X_C$, and $V_{EB}, V_{BC}$.

(ii) The base is changed from Si to Ge with the same geometry and doping. Both mobilities in Ge are double those in Si. How does the current gain change?`,
      steps: [
        { h: '$I_C$: holes across the base', b: R`In a pnp the collector current is minority **holes** diffusing across the n base:

$c_j = p_n$ (in the base), $D_j = D_p$, $Y = X_B$, $V_j = V_{EB}$.` },
        { h: '$I_B$: electrons into the emitter', b: R`The base current is base electrons injected back into the p emitter, where they are minority:

$c_i = n_p$ (in the emitter), $D_i = D_n$, $X = X_E$, $V_i = V_{EB}$.` },
        { h: 'Write the gain', b: R`The exponentials cancel:

$$\beta = \frac{I_C}{I_B} = \frac{D_p\,p_n\,X_E}{D_n\,n_p\,X_B}$$` },
        { h: 'Ge base: what changes?', b: R`Only base terms change. $D = \dfrac{kT}{e}\mu$, so doubling $\mu$ doubles $D_p$ in the base. $D_n$ and $n_p$ are in the Si emitter: unchanged.` }
      ],
      ans: R`(i) $c_j = p_n$, $D_j = D_p$, $Y = X_B$; $c_i = n_p$, $D_i = D_n$, $X = X_E$; $V_i = V_j = V_{EB}$. (ii) From the mobility given, $\beta$ **doubles**. (A real Ge base also has a much bigger $n_i$, so $p_n = n_i^2/N_D$ would rise too and push $\beta$ up further. The question only gives the mobility.)` }
  ]);

  /* ================================================================ placement */
  SSD.embed('2.1', [{ after: 'Why the bands bend', add: [{ quick: 'q21' }] }]);
  SSD.embed('2.2', [
    { after: 'Four cases, one question', add: [{ quick: 'q22a' }] },
    { after: 'The I-V curves', add: [{ quick: 'q22b' }] },
    { wrap: [{ past: '18-1b' }, { past: '15-1e' }, { past: '14-3a3' }] }
  ]);
  SSD.embed('2.4', [
    { after: 'Reverse bias: the barrier grows', add: [{ quick: 'q24' }] },
    { after: 'Depletion width: three cases', add: [{ past: '14-1e2' }] },
    { wrap: [{ past: '16-1b' }] }
  ]);
  SSD.embed('2.5', [
    { after: 'Forward bias: majority carriers cross', add: [{ past: '16-2a' }] },
    { wrap: [{ past: '14-1e' }] }
  ]);
  SSD.embed('2.6', [
    { after: 'Current is the slope', add: [{ quick: 'q26a' }] },
    { after: 'Unequal doping', add: [{ quick: 'q26b' }] },
    { wrap: [{ past: '17-1g' }, { past: '18-2d' }, { quick: 'q26c' }] }
  ]);
  SSD.embed('2.7', [
    { after: 'Depletion widths', add: [{ quick: 'q27a' }] },
    { after: 'Maximum field', add: [{ past: '15-1f' }] },
    { wrap: [{ past: '14-2a' }, { quick: 'q27b' }] }
  ]);

  SSD.embed('3.2', [
    { after: 'Inversion: gate past threshold', add: [{ quick: 'q32a' }] },
    { after: 'What sets the threshold voltage', add: [{ quick: 'q32b' }] },
    { wrap: [{ past: '16-1d1' }, { past: '16-3b' }, { past: '17-3c' }, { imp: 'i32' }] }
  ]);
  SSD.embed('3.3', [
    { after: 'The C-V curve', add: [{ quick: 'q33' }] },
    { wrap: [{ past: '14-3a' }, { past: '14-3b' }, { past: '16-3cd' }, { past: '17-3e' }] }
  ]);
  SSD.embed('3.4', [
    { after: 'A drain voltage alone does nothing', add: [{ past: '15-1g' }] },
    { wrap: [{ past: '15-2b' }, { quick: 'q34' }] }
  ]);
  SSD.embed('3.5', [
    { after: 'Band picture: the electrons drift', add: [{ quick: 'q35' }] },
    { wrap: [{ past: '15-2a' }, { past: '15-2c' }] }
  ]);
  SSD.embed('3.6', [
    { after: 'Saturation current (ideal)', add: [{ quick: 'q36' }] },
    { wrap: [{ past: '14-3c' }] }
  ]);
  SSD.embed('3.7', [
    { after: 'Four types, one pattern', add: [{ past: '17-1i' }, { quick: 'q37b' }] },
    { wrap: [{ past: '17-3abd' }] }
  ]);
  SSD.embed('3.8', [
    { after: 'Transconductance in the two regions', add: [{ past: '16-1d2' }, { quick: 'q38a' }] },
    { after: 'Gate capacitance: who shares', add: [{ quick: 'q38b' }] }
  ]);

  SSD.embed('4.3', [
    { after: 'Two junctions, two choices', add: [{ past: '14-1f' }, { quick: 'q43b' }] },
    { wrap: [{ past: '18-3ab' }, { past: '15-3a' }, { imp: 'i43' }] }
  ]);
  SSD.embed('4.4', [
    { after: 'THE RECIPE: minority carriers', add: [{ quick: 'q44' }] },
    { wrap: [{ past: '16-2bc' }, { past: '15-3b' }, { past: '17-2a' }] }
  ]);
  SSD.embed('4.5', [
    { after: 'Collector current (short base)', add: [{ past: '17-1j' }] },
    { wrap: [{ past: '17-2bc' }, { past: '16-2d' }, { imp: 'i45' }] }
  ]);
  SSD.embed('4.6', [
    { after: 'Current gain', add: [{ quick: 'q46b' }] },
    { after: 'Emitter injection efficiency', add: [{ past: '14-1g' }] },
    { wrap: [{ past: '15-3c' }, { past: '16-1c3' }, { quick: 'q46a' }] }
  ]);
  SSD.embed('4.7', [
    { after: 'Three regions on the common emitter', add: [{ past: '16-1c12' }, { quick: 'q47' }] }
  ]);
  SSD.embed('4.8', [
    { wrap: [{ past: '17-2def' }, { past: '18-3c' }] }
  ]);

  /* 2018 Q1(c) yes/no extras for Stage 1 */
  SSD.embed('1.3', [{ after: 'Mobility', add: [{ quick: 'yn2' }] }]);
  SSD.embed('1.6', [{ after: 'A broken bond is a jump across the gap', add: [{ quick: 'yn1' }] }]);
})();

/* Multiple-choice options for every quick question that is not yes/no.
   The FIRST option is the right one; the card shuffles them. */
(function () {
  var R = String.raw, O = {
    q11d: [R`$n = p = 1.45\times10^{10}\ \text{cm}^{-3}$`, R`$n = p = 0$`, R`$n = 1.45\times10^{10}$, $p = 0$`, R`$n = p = 5\times10^{22}\ \text{cm}^{-3}$`],
    q11e: ['Up, fast', 'Down', 'Stays the same'],
    q12a: [R`$n = N_D$, $p = n_i^2/N_D$`, R`$n = n_i^2/N_D$, $p = N_D$`, R`$n = p = N_D$`, R`$n = N_D$, $p = n_i$`],
    q13a: ['Electrons', 'Holes', 'Same speed'],
    q13b: ['It halves', 'It doubles', 'It stays the same', 'It goes up 4 times'],
    q14a: ['A concentration gradient: high → low', 'An electric field: along the field', 'A concentration gradient: low → high', 'Temperature: hot → cold only'],
    q14b: [R`Einstein relation, $D = \dfrac{kT}{e}\mu$`, R`Mass action, $np = n_i^2$`, R`Poisson, $\dfrac{d\mathcal{E}}{dx} = \dfrac{\rho}{\varepsilon}$`, R`Ohm's law, $J = \sigma\mathcal{E}$`],
    q14c: [R`$+x$`, R`$-x$`, 'No current: diffusion carries no current'],
    q16a: ['Metal: part-full band, no gap. Semi: small gap. Insulator: huge gap', 'Metal: huge gap. Semi: small gap. Insulator: no gap', 'All three have the same gap; only doping differs', 'Metal: small gap. Semi: part-full band. Insulator: huge gap'],
    q16b: ['Holes; B has more energy', 'Holes; A has more energy', 'Electrons; B has more energy', 'Electrons; A has more energy'],
    q17a: [R`$\tfrac12$`, '0', '1', R`$e^{-1}$`],
    q17c: [R`Below $E_i$, towards $E_V$`, R`Above $E_i$, towards $E_C$`, R`Exactly at $E_i$`],
    q18a: ['n-type', 'p-type', 'Intrinsic'],
    q19a: ['Lower at the + end', 'Lower at the − end', 'Flat: no change'],
    q19b: ['Field left, electrons go right', 'Field right, electrons go right', 'Field left, electrons go left', 'Field right, electrons go left'],
    q21: [R`They line up into one flat $E_F$`, R`Each keeps its own $E_F$`, R`The higher one moves up further`, R`They both move to mid-gap`],
    q22a: [R`$\phi_m < \phi_s$`, R`$\phi_m > \phi_s$`, R`$\phi_m = \phi_s$`],
    q22b: ['The Schottky diode', 'The pn diode', 'Both the same'],
    q25: ['Average distance a minority carrier diffuses before it recombines', 'Width of the depletion region', 'Distance a majority carrier drifts in 1 s', 'Length of the neutral region'],
    q26b: ['Holes, injected into the n side', 'Electrons, injected into the p⁺ side', 'Both equally'],
    q26c: ['It doubles', 'It halves', 'It stays the same', 'It goes up 4 times'],
    q27a: ['The p side (lighter doped)', 'The n side (heavier doped)', 'Both the same width'],
    q27b: [R`At the junction ($x = 0$)`, 'At the edges of the depletion region', 'Spread evenly across it', 'In the neutral regions'],
    q33: ['p-type (n-channel device)', 'n-type (p-channel device)', 'Cannot tell from that'],
    q35: ['Drift', 'Diffusion', 'Both equal'],
    q36: ['Stays the same', 'Rises in a straight line', 'Drops to zero', 'Rises as the square'],
    q37a: [R`$V_{th} < 0$`, R`$V_{th} > 0$`, R`$V_{th} = 0$`],
    q37b: [R`$V_{th} > 0$`, R`$V_{th} < 0$`, R`$V_{th} = 0$`],
    q43a: [R`$V_E < V_B < V_C$`, R`$V_C < V_B < V_E$`, R`$V_B < V_E < V_C$`, R`$V_E < V_C < V_B$`],
    q43b: ['Base-collector', 'Emitter-base', 'Both', 'Neither'],
    q43c: ['Both forward', 'Both reverse', 'E-B forward, B-C reverse', 'E-B reverse, B-C forward'],
    q44: ['Holes', 'Electrons', 'Both equally'],
    q45: ['The base', 'The emitter', 'The collector', 'The contacts']
  };
  Object.keys(O).forEach(function (id) { var q = SSD.quicks[id]; if (q) { q.options = O[id]; } else console.warn('quick options: no ' + id); });
})();
