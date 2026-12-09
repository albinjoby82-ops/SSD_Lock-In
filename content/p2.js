/* Exam problems, Stage 2: junctions and the pn diode. Real final-exam questions (2014 to 2018), sorted by question type. */
(function () {
  var R = String.raw;

  /* Figure 2.1 of the 2018 paper: excess minority carriers on each side of a pn diode (heights not to scale) */
  SSD.figs.p2_2018q = function () {
    var W = 600, H = 290, y0 = 230, s = '', X = function (nm) { return 80 + (nm + 110) * 440 / 310; };
    s += K.line(60, y0, 560, y0, 'th') + K.line(X(-110), 30, X(-110), y0, 'th') + K.text(X(-110) - 8, 24, 'δp, δn (cm⁻³)', { c: 'sm' }) + K.text(566, y0 + 5, 'x (nm)', { c: 'sm' });
    [[-110, '-110'], [-10, '-10'], [0, '0'], [50, '50'], [200, '200']].forEach(function (t) { s += K.line(X(t[0]), y0, X(t[0]), y0 + 6, 'th') + K.text(X(t[0]), y0 + 24, t[1], { a: 'middle', c: 'sm' }); });
    s += K.line(X(-10), 40, X(-10), y0, 'gd') + K.line(X(50), 40, X(50), y0, 'gd') + K.line(X(0), 50, X(0), y0, 'k');
    s += K.line(X(-110), y0, X(-10), 170, 'rd') + K.line(X(50), 70, X(200), y0, 'bl');
    s += K.line(X(-110), 170, X(-10), 170, 'gd') + K.text(X(-110) - 8, 175, '10²', { a: 'end', c: 'sm' }) + K.line(X(-110), 70, X(50), 70, 'gd') + K.text(X(-110) - 8, 75, '10⁵', { a: 'end', c: 'sm' });
    s += K.text(X(-60), 54, 'n-Si', { a: 'middle', c: 'tb' }) + K.text(X(125), 54, 'p-Si', { a: 'middle', c: 'tb' }) + K.text(X(20), 36, 'depletion', { a: 'middle', c: 'sm' });
    s += K.text(X(-62), 200, 'excess holes', { a: 'middle', c: 'sm' }) + K.text(X(150), 130, 'excess electrons', { a: 'middle', c: 'sm' });
    return K.svg(W, H, s, { label: 'Excess minority carriers in a pn diode: in the n-side they rise from zero at minus 110 nm to 100 per cubic cm at minus 10 nm; in the p-side they fall from 100000 at 50 nm to zero at 200 nm' });
  };

  SSD.pset({
    id: '2', title: 'Stage 2 problems: junctions and the pn diode',
    intro: 'Do these after the Stage 2 lessons. The diode turns up in **Q1 of every paper**, and it is the engine inside every BJT question in Stage 4.\n\nKnow by heart: minority carriers at the edge of the depletion region are the bulk value times $e^{V/V_T}$, and **every diode current is the slope of a minority carrier line**.',
    types: [
      /* ------------------------------------------------------------ 2.1 */
      { id: 'inj', nav: 'Diode current', name: 'Minority carriers and the diode current',
        spot: 'A plot or sketch of **minority carrier concentration** against $x$, or a **current density** with diffusion constants and lengths.',
        steps: ['Bulk minority values: $p_{n0} = n_i^2/N_D$ in the n-side, $n_{p0} = n_i^2/N_A$ in the p-side.', 'At the edge of the depletion region: multiply by $e^{V/V_T}$. Forward bias lifts it, reverse bias drops it to about zero.', 'Short region: a straight line from the edge value down to the bulk value at the contact.', 'Current = slope: $J = e\\,D\\,\\dfrac{\\text{excess at the edge}}{\\text{neutral width}}$, one term for each side. Add them.', 'One side much more heavily doped ($p^+n$): the carriers injected **into the light side** carry almost all the current.'],
        items: [
          { id: '18-2d', refs: ['2018 Q2(d)'], marks: '2 + 4 + 6', lesson: '2.6', fig: 'p2_2018q',
            q: R`The excess minority carrier concentrations of a pn diode under bias are given.

- **n-Si** (left): excess holes rise in a straight line from 0 at $x = -110$ nm to $10^{2}\ \text{cm}^{-3}$ at $x = -10$ nm.
- The depletion region runs from $-10$ nm to $+50$ nm.
- **p-Si** (right): excess electrons fall in a straight line from $10^{5}\ \text{cm}^{-3}$ at $x = 50$ nm to 0 at $x = 200$ nm.

(i) Is the diode in forward or reverse bias?

(ii) Which region has the highest majority carrier concentration? Give two features of the figure that support your answer.

(iii) Calculate the total current density. $D_n = 50$ and $D_p = 20\ \text{cm}^2\,\text{s}^{-1}$. Take the depletion regions into account.`,
            steps: [
              { h: '(i) Look at the sign of the excess', b: R`The excess is **positive** at both edges: extra minority carriers have been injected. That is **forward bias**.` },
              { h: '(ii) Two clues, same answer', b: R`**Clue 1:** the depletion region reaches only 10 nm into the n-side but 50 nm into the p-side. It always reaches less far into the heavier doped side.

**Clue 2:** the n-side has far fewer minority carriers ($10^2$ against $10^5$). Mass action: more majority carriers means fewer minority carriers.

So the **n-region** is the more heavily doped.` },
              { h: '(iii) Neutral widths, in cm', b: R`"Take the depletion regions into account" means: measure each side from the **edge of the depletion region**, not from $x = 0$.

n-side: $110 - 10 = 100$ nm $= 1.0\times10^{-5}$ cm.

p-side: $200 - 50 = 150$ nm $= 1.5\times10^{-5}$ cm.` },
              { h: 'Each current is a slope', b: R`$$J = e\left(D_n\,\frac{\delta n_p}{X_p} + D_p\,\frac{\delta p_n}{X_n}\right)$$

$$J = 1.6\times10^{-19}\left(50\times\frac{10^{5}}{1.5\times10^{-5}} + 20\times\frac{10^{2}}{1.0\times10^{-5}}\right) = 5.3\times10^{-8}\ \text{A cm}^{-2}$$` }
            ],
            ans: R`(i) Forward. (ii) The n-region: narrower depletion width and lower minority concentration. (iii) $J = 5.3\times10^{-8}\ \text{A cm}^{-2}$, almost all of it electrons injected into the p-side.`,
            trap: R`Marking: 4 marks for the correct equation, 2 for the number. Write the equation even if you run out of time.` },

          { id: '17-1g', refs: ['2017 Q1(g)'], marks: 6, lesson: '2.6',
            q: R`The forward bias current density of a $p^+n$ junction is $6.11\times10^{-11}\ \text{A cm}^{-2}$. The widths of the p and n regions equal their minority carrier diffusion lengths, $L_p = 5\times10^{-4}$ cm and $L_n = 4\times10^{-4}$ cm. The diffusion constants of the minority holes and electrons are $D_p = 2$ and $D_n = 3\ \text{cm}^2/\text{s}$.

Calculate the excess minority carrier concentration at the edge of the depletion region **in the n-region**. State any assumption you make.`,
            steps: [
              { h: 'The assumption that makes it solvable', b: R`It is a $p^+n$ diode: the p-side is much more heavily doped. So holes injected into the n-side carry nearly all the current:

$$J_{tot} \approx J_p$$` },
              { h: 'Which length?', b: R`The minority carriers **in the n-region** are holes. Their diffusion length is $L_p$. (Not $L_n$.)` },
              { h: 'Current is the slope of the hole line', b: R`$$J_p = e\,D_p\,\frac{\delta p_n}{L_p} \;\Rightarrow\; \delta p_n = \frac{J\,L_p}{e\,D_p}$$

$$\delta p_n = \frac{6.11\times10^{-11}\times5\times10^{-4}}{1.6\times10^{-19}\times2} = 9.5\times10^{4}\ \text{cm}^{-3}$$` }
            ],
            ans: R`$\delta p_n \approx 9.5\times10^{4}\ \text{cm}^{-3}$, assuming $J \approx J_p$ because the junction is $p^+n$.`,
            trap: R`Two mistakes cost most of the marks: (1) not simplifying to $J_{tot} = J_p$, which leaves too many unknowns; (2) using $L_n$. "$L_p$ is the diffusion length of the holes in the n-type region."` },

          { id: '14-1e', refs: ['2014 Q1(e)(i)', '2014 Q1(e)(iii)'], marks: '4 + 5', lesson: '2.5',
            q: R`A Si pn junction is drawn with the **n-region on the left** and the p-region on the right. A battery $V$ is connected with its **+ terminal on the n-side**. The doping is $N_D > N_A$.

(i) Sketch the current-voltage characteristic of the diode for $0 < |V| < 1$ V.

(iii) Sketch the variation of the minority carrier concentration in each region. Make the relative magnitudes correct and label the axes.`,
            steps: [
              { h: '(i) Which way is forward?', b: R`+ on the **n-side** is **reverse** bias. So for $V > 0$ on this circuit the diode is off.` },
              { h: 'Draw the curve', b: R`$V > 0$: a tiny, flat, negative saturation current.

$V < 0$: forward. The current rises exponentially and takes off at about $|V| \approx 0.6$ to 0.7 V.` },
              { h: '(iii) Bulk levels first', b: R`$n_{p0} = n_i^2/N_A$ in the p-side. $p_{n0} = n_i^2/N_D$ in the n-side.

$N_D > N_A$, so $p_{n0} < n_{p0}$: draw the n-side level **lower**.` },
              { h: 'Then the bias', b: R`Forward: both lines rise at the edge of the depletion region (by the same factor $e^{V/V_T}$) and fall back to the bulk level at the contact.

Reverse: both drop to about zero at the edge.

Axes: concentration (cm⁻³) against $x$.` }
            ],
            ans: R`I-V: off for $V > 0$, exponential for $V < 0$ (the circuit as drawn reverse-biases the diode for positive $V$). Minority carriers: $p_{n0} < n_{p0}$ because $N_D > N_A$.`,
            trap: R`"Most graphs were flipped around the $I$ axis." Read which terminal the + goes to. For (iii) any bias was accepted: "it is all about relative magnitudes."` },

          { id: '16-2a', refs: ['2016 Q2(a)'], marks: 4, lesson: '2.5',
            q: R`What is the meaning of the expression "diffusion length of the minority carriers"? Use a maximum of 30 words.`,
            steps: [{ h: 'Say what happens to an injected carrier', b: R`It diffuses away from the junction through a sea of majority carriers. Sooner or later it meets one and recombines.` }],
            ans: R`The average distance a minority carrier diffuses before it recombines with a majority carrier.` }
        ] },

      /* ------------------------------------------------------------ 2.2 */
      { id: 'depl', name: 'The pn junction: bands, depletion region and field',
        spot: 'An **unbiased or biased pn junction** asking for the band diagram, the **depletion widths**, the charge, or the **electric field**.',
        steps: ['Depletion approximation: no free carriers inside. The charge is the ionised dopants: $-eN_A$ on the p-side, $+eN_D$ on the n-side.', 'Charge balance: $N_A\\,w_p = N_D\\,w_n$. The depletion region reaches **further into the lighter doped side**.', 'Poisson: $dE/dx = \\rho/\\varepsilon$. Integrate once. The field is zero at the outer edges and biggest at the junction ($x = 0$).', 'Peak field: $|E_{max}| = eN_A w_p/\\varepsilon$. The field is a triangle, and its area is the voltage across the junction.', 'Band diagram: flat in the neutral regions, curved in the depletion region, $E_F$ flat with no bias. Forward bias lowers the barrier to $e(V_{bi} - V)$.'],
        items: [
          { id: '14-2a', refs: ['2014 Q2(a)'], marks: '2 + 2 + 6', lesson: '2.7',
            q: R`An unbiased pn diode has homogeneously doped regions: $N_A = 10^{16}\ \text{cm}^{-3}$ (p, on the left, $x < 0$) and $N_D = 10^{19}\ \text{cm}^{-3}$ (n, on the right). The depletion widths are $w_p$ and $w_n$.

(i) At which position $x$ is the absolute value of the electric field maximum?

(ii) Write the charge density $\rho(x)$ in the depletion region of the p-type material.

(iii) Using the Poisson equation, derive the electric field in the p-side depletion region as a function of the doping concentrations. $w_n$ and $w_p$ must not appear in the final expression. Simplify, but do not fill in values.`,
            steps: [
              { h: '(i) Where is the field biggest?', b: R`At the junction itself: $x = 0$.` },
              { h: '(ii) What is left when the holes have gone?', b: R`Ionised acceptors, which are negative:

$$\rho(x) = -e\,N_A \qquad (-w_p \le x \le 0)$$` },
              { h: '(iii) Integrate Poisson once', b: R`$$\frac{dE}{dx} = \frac{\rho}{\varepsilon} = -\frac{eN_A}{\varepsilon} \;\Rightarrow\; E(x) = -\frac{eN_A}{\varepsilon}\,x + C_1$$` },
              { h: 'Boundary condition', b: R`The field is zero at the edge of the depletion region, $x = -w_p$:

$$E(x) = -\frac{eN_A}{\varepsilon}\,(x + w_p)$$` },
              { h: 'Get rid of $w_p$', b: R`From the formula sheet, with **$V = 0$** (no bias):

$$w_p = \left[\frac{2\varepsilon V_{bi}\,N_D}{e\,(N_A + N_D)\,N_A}\right]^{1/2} \approx \left[\frac{2\varepsilon V_{bi}}{e\,N_A}\right]^{1/2} \quad (N_D \gg N_A)$$

and $V_{bi} = \dfrac{kT}{e}\ln\dfrac{N_A N_D}{n_i^2}$.` },
              { h: 'Final expression', b: R`$$E(x) = -\frac{eN_A}{\varepsilon}\left(x + \sqrt{\frac{2\varepsilon kT}{e^2 N_A}\,\ln\frac{N_A N_D}{n_i^2}}\;\right)$$` }
            ],
            ans: R`(i) $x = 0$. (ii) $\rho = -eN_A$. (iii) $E(x) = -\dfrac{eN_A}{\varepsilon}(x + w_p)$ with $w_p = \sqrt{\dfrac{2\varepsilon kT}{e^2N_A}\ln\dfrac{N_AN_D}{n_i^2}}$.`,
            trap: R`Two mistakes: integrating between limits, which gives a **number** instead of a function of $x$; and forgetting that $V = 0$ because no bias is applied.` },

          { id: '15-1f', refs: ['2015 Q1(f)'], marks: 6, lesson: '2.7',
            q: R`An unbiased Si pn junction has $N_A = N_D$, a built-in potential $V_{bi} = 0.7$ V and a depletion layer in the p-type region of $2.06\times10^{-5}$ cm.

Find the maximum absolute value of the electric field in the depletion region.`,
            steps: [
              { h: 'Find an expression first, numbers last', b: R`The peak field is at $x = 0$:

$$|E_{max}| = \frac{eN_A}{\varepsilon}\,w_p$$

But $N_A$ is not given. Use the sheet formula for $w_p$ to remove it.` },
              { h: 'Use $N_A = N_D$', b: R`$$w_p^2 = \frac{2\varepsilon V_{bi}N_D}{e\,(N_A + N_D)\,N_A} = \frac{\varepsilon V_{bi}}{e\,N_A} \;\Rightarrow\; \frac{eN_A}{\varepsilon} = \frac{V_{bi}}{w_p^2}$$` },
              { h: 'Substitute', b: R`$$|E_{max}| = \frac{V_{bi}}{w_p} = \frac{0.7}{2.06\times10^{-5}} = 3.4\times10^{4}\ \text{V/cm}$$` },
              { h: 'Sanity check with the triangle', b: R`Equal doping means $w_n = w_p$. The field is a triangle of base $2w_p$ and height $E_{max}$. Its area is $V_{bi}$: $\tfrac12\times2w_p\times E_{max} = V_{bi}$. Same answer.` }
            ],
            ans: R`$|E_{max}| = V_{bi}/w_p = 3.4\times10^{4}\ \text{V/cm}$ ($3.4\times10^{6}$ V/m), at the junction.`,
            trap: R`"Many filled in values immediately instead of first looking for a suitable expression." Other errors: mixing cm and m, and forgetting $\varepsilon = \varepsilon_0\varepsilon_r$. Using $J_n = 0$ is not a valid method here.` },

          { id: '16-1b', refs: ['2016 Q1(b)'], marks: '6 + 4', lesson: '2.4',
            q: R`A $p^+n$ diode has the $p^+$-Si on the left ($-X_p$ to 0) and the n-Si on the right (0 to $X_n$), under bias $V_a$, with $N_A = 2\times N_D$.

(i) Sketch the energy band diagram ($E_C$, $E_V$, $E_F$). Make it consistent with the relative doping.

(ii) Fill in the blanks, choosing from: forward, reverse, diffuse, drift, left-to-right, right-to-left, 1, 2, 4, larger, smaller.

- The diode is ........ biased.
- Electrons ........ from ........ across the depletion region.
- Holes ........ from ........ across the n-type region.
- The depletion width in the n-type region is ... × ........ than that in the p-type region.`,
            steps: [
              { h: '(i) Three things the marker looks for', b: R`**Flat** bands in the two neutral regions [2].

**$E_F$ in the right place** on each side (near $E_V$ on the p-side, near $E_C$ on the n-side), with a step of $eV_a$ between the two sides [3].

**Curved** bands inside the depletion region [1].` },
              { h: 'Make the doping show', b: R`The p-side has twice the doping, so $E_F$ sits a little closer to its band there, and the depletion region reaches **twice as far into the n-side**.

Forward bias: the barrier is lower than at equilibrium, $e(V_{bi} - V_a)$.` },
              { h: '(ii) The blanks', b: R`It is **forward** biased.

Electrons **diffuse** from **right-to-left** across the depletion region (n-side to p-side).

Holes **diffuse** from **left-to-right** across the n-type region.

Charge balance $N_Aw_p = N_Dw_n$ with $N_A = 2N_D$ gives $w_n = 2w_p$: the n-side width is **2 × larger**.` }
            ],
            ans: R`Forward biased. Electrons diffuse right-to-left. Holes diffuse left-to-right. The n-side depletion width is 2 × larger.`,
            trap: R`In a diode, carriers **diffuse** over the barrier. It is a diffusion device, in forward bias even inside the depletion region.` },

          { id: '14-1e2', refs: ['2014 Q1(e)(ii)'], marks: 4, lesson: '2.4',
            q: R`For a Si pn junction with $N_D > N_A$ (n-region on the left), sketch the material cross section and include the depletion width in each region. Make the relative magnitudes of the depletion widths correct.`,
            steps: [
              { h: 'Charge balance', b: R`The charge uncovered on each side is equal:

$$N_A\,w_p = N_D\,w_n$$` },
              { h: 'So which side is wider?', b: R`$N_D > N_A$ gives $w_n < w_p$. Draw a thin depleted strip in the n-region and a wider one in the p-region, both touching the junction.` }
            ],
            ans: R`$w_n < w_p$: the depletion region extends further into the lighter doped p-side.`,
            trap: R`"This sketch is independent of the bias configuration. The key parts are where the depletion region is, and $w_n < w_p$."` }
        ] },

      /* ------------------------------------------------------------ 2.3 */
      { id: 'ms', name: 'Metal contacts: ohmic or Schottky',
        spot: 'A **metal work function** and a piece of doped silicon. Or the words **ohmic** and **Schottky**.',
        steps: ['Work function of the silicon: $\\phi_s = \\chi + (E_C - E_F)$. Get $E_C - E_F$ from the doping.', 'Ohmic = the **majority** carriers pile up at the contact (accumulation). Schottky = they are pushed away (depletion).', 'On **p-type**: ohmic needs $\\phi_m > \\phi_s$. Schottky needs $\\phi_m < \\phi_s$.', 'On **n-type** it is the other way round: ohmic needs $\\phi_m < \\phi_s$.', 'The band bending at the contact equals the work function difference $|\\phi_m - \\phi_s|$. It plays the part of a built-in voltage.'],
        items: [
          { id: '15-1e', refs: ['2015 Q1(e)'], marks: 10, lesson: '2.2',
            q: R`Choose a metal that gives an **ohmic** contact on p-Si with doping $N_A = 3.6\times10^{18}\ \text{cm}^{-3}$. The electron affinity of Si is $\chi = 4.05$ eV. Prove your answer.

Work functions:

- aluminium, Al: $\phi = 4.1$ eV
- titanium, Ti: $\phi = 4.4$ eV
- tungsten, W: $\phi = 4.8$ eV`,
            steps: [
              { h: 'What does ohmic need on p-type?', b: R`The majority carriers (holes) must **accumulate** at the contact: the bands bend **up** towards the metal.

For that, electrons must flow from the semiconductor into the metal when they touch:

$$\phi_m > \phi_s$$` },
              { h: 'Where is $E_F$ in this silicon?', b: R`$$E_F - E_V = kT\ln\frac{N_V}{N_A} = 0.026\,\ln\frac{1.8\times10^{19}}{3.6\times10^{18}} = 0.042\ \text{eV}$$

$$E_C - E_F = 1.12 - 0.042 = 1.078\ \text{eV}$$` },
              { h: 'Work function of the silicon', b: R`$$\phi_s = \chi + (E_C - E_F) = 4.05 + 1.078 = 5.13\ \text{eV}$$` },
              { h: 'Compare with the table', b: R`Al (4.1), Ti (4.4) and W (4.8) are **all smaller** than 5.13 eV.

So none of them gives an ohmic contact on this p-Si. Tungsten is the closest.` }
            ],
            ans: R`$\phi_s = 5.13$ eV. Ohmic on p-type needs $\phi_m > \phi_s$, and no metal in the table meets that. (W, as the closest, was accepted when argued critically.)`,
            trap: R`"A common question, here presented with a twist to check critical analysis." The marks are for the work function **relation** and the derivation of $\phi_s$, not for naming a metal.` },

          { id: '18-1b', refs: ['2018 Q1(b)'], marks: '2 + 4 + 4', lesson: '2.2',
            q: R`(i) Give the relationship between the work function of a metal contact and that of p-type Si needed to obtain a **Schottky** contact.

(ii) The p-type Si has a doping density of $10^{16}\ \text{cm}^{-3}$. The Schottky barrier height is $\phi_B = 0.395$ eV, where $\phi_B = |E_F - E_{vs}|$ and $E_{vs}$ is the top of the valence band at the metal-semiconductor junction. Give the absolute value of the work function difference between the metal and the p-type Si.

(iii) Compare the on-voltage $V_{ON}$ of this Schottky diode with that of an $n^+p$ diode that has the same p-doping and an n-doping 100 times larger. Justify.`,
            steps: [
              { h: '(i) Schottky on p-type', b: R`The holes must be pushed away from the contact (depletion): bands bend **down** towards the metal.

$$\phi_m < \phi_{s}$$` },
              { h: '(ii) $E_F$ in the bulk', b: R`$$\phi_p = E_F - E_V = kT\ln\frac{N_V}{N_A} = 0.026\,\ln\frac{1.8\times10^{19}}{10^{16}} = 0.195\ \text{eV}$$` },
              { h: 'Band bending = barrier minus bulk', b: R`At the junction the valence band is 0.395 eV below $E_F$. In the bulk it is 0.195 eV below. The bands have bent by the difference, and that bending **is** the work function difference:

$$|\phi_s - \phi_m| = 0.395 - 0.195 = 0.2\ \text{eV}$$` },
              { h: '(iii) Compare built-in voltages', b: R`Schottky: the built-in voltage is the band bending, 0.2 V.

$n^+p$ diode with $N_D = 10^{18}$:

$$V_{bi} = 0.026\,\ln\frac{10^{16}\times10^{18}}{(1.45\times10^{10})^2} = 0.82\ \text{V}$$

A much smaller barrier has to be pulled down in the Schottky diode.` }
            ],
            ans: R`(i) $\phi_m < \phi_s$. (ii) 0.2 eV. (iii) $V_{ON}$(Schottky) $< V_{ON}$(pn): its built-in barrier is 0.2 V against 0.82 V.` },

          { id: '14-3a3', refs: ['2014 Q3(a)(iii)'], marks: 6, lesson: '2.2',
            q: R`A p-channel MOSFET has a metal source contact on a heavily doped **$p^+$ source**, which sits in an **n-type substrate**.

Sketch the energy band diagram ($E_C$, $E_V$, $E_F$, $E_G$) along a line from the source contact down through the source into the substrate. Make the specific character of the contact clear.`,
            steps: [
              { h: 'Three materials in a row', b: R`Metal, then $p^+$ Si, then n-Si. No bias, so $E_F$ is one **flat** line through all three.` },
              { h: 'Metal to $p^+$: an ohmic contact', b: R`Source and drain contacts are always ohmic. On p-type that means **accumulation** of holes: the bands bend **up** towards the metal.

In the $p^+$ region $E_F$ sits very close to $E_V$.` },
              { h: '$p^+$ to n: a pn junction', b: R`Going into the substrate the bands bend **down**, until $E_F$ is near $E_C$ in the n-region.

The depletion region lies almost entirely in the lighter doped n-side. $E_G$ is the same everywhere.` }
            ],
            ans: R`Flat $E_F$. Bands bend up at the metal (ohmic, accumulation), stay flat in the $p^+$ with $E_F$ near $E_V$, then bend down through the $p^+n$ junction into the substrate.`,
            trap: R`Marks were lost by ignoring the metal contact and drawing only the pn junction, or by drawing the contact in depletion (a Schottky contact). "Source and drain contacts in ordinary MOSFETs are ohmic."` }
        ] }
    ]
  });
})();
