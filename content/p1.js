/* Exam problems, Stage 1: semiconductors. Real final-exam questions (2014 to 2018), sorted by question type.
   Each item: refs (paper and part), marks, lesson (where it is taught), q, steps [{h, b}], ans, trap (what the marker wrote). */
(function () {
  var R = String.raw;

  /* a band diagram of a bar with a voltage across it: straight tilted lines with their end values */
  function tilt(o) {
    var W = 560, H = 300, x0 = 110, x1 = 430, top = 30, bot = 250, s = '';
    var Y = function (E) { return bot - (E - o.emin) / (o.emax - o.emin) * (bot - top); };
    s += K.line(x0, top - 10, x0, bot + 8, 'th') + K.text(x0 - 8, top - 14, 'Energy (eV)', { a: 'middle', c: 'sm' });
    s += K.line(x0, bot + 8, x1 + 40, bot + 8, 'th') + K.text(x0, bot + 28, o.xa, { a: 'middle', c: 'sm' }) + K.text(x1, bot + 28, o.xb, { a: 'middle', c: 'sm' }) + K.text(x1 + 46, bot + 28, 'x', { c: 'sm' });
    s += K.line(x1, top - 4, x1, bot + 8, 'gd');
    o.lines.forEach(function (l) {
      s += K.line(x0, Y(l.a), x1, Y(l.b), l.c || 'k');
      s += K.text(x0 - 8, Y(l.a) + 5, String(l.a), { a: 'end', c: 'sm' }) + K.text(x1 + 8, Y(l.b) + 5, l.b + '   ' + l.n, { c: 'sm' });
    });
    if (o.field) s += K.arrow(x1 - 60, top + 2, x0 + 60, top + 2, 'pu') + K.text((x0 + x1) / 2, top - 6, o.field, { a: 'middle', c: 'sm' });
    return K.svg(W, H, s, { label: o.label });
  }
  SSD.figs.p1_2016tilt = function () { return tilt({ emin: -0.6, emax: 1.2, xa: '0', xb: '1 µm', label: 'n-type silicon bar with 0.5 V across it: all the bands fall by 0.5 eV from left to right', field: 'field: 5 × 10⁵ V/m, pointing uphill',
    lines: [{ n: 'E_C', a: 1.12, b: 0.62 }, { n: 'E_F', a: 0.99, b: 0.49, c: 'ef' }, { n: 'E_i', a: 0.56, b: 0.06, c: 'ei' }, { n: 'E_V', a: 0, b: -0.5 }] }); };
  SSD.figs.p1_2018q = function () { return tilt({ emin: -0.3, emax: 1.1, xa: '0', xb: '5 µm', label: 'Figure 1.1 of the 2018 paper: the conduction band falls from 1 eV to 0.8 eV over 5 micrometres, the valence band from 0 to minus 0.2 eV',
    lines: [{ n: 'E_C', a: 1, b: 0.8 }, { n: 'E_V', a: 0, b: -0.2 }] }); };
  SSD.figs.p1_2018a = function () { return tilt({ emin: -0.3, emax: 1.1, xa: '0', xb: '5 µm', label: 'The 2018 band diagram with the intrinsic level and the field added', field: 'field: 40 kV/m, pointing uphill',
    lines: [{ n: 'E_C', a: 1, b: 0.8 }, { n: 'E_i', a: 0.5, b: 0.3, c: 'ei' }, { n: 'E_V', a: 0, b: -0.2 }] }); };

  SSD.pset({
    id: '1', title: 'Stage 1 problems: semiconductors',
    intro: 'Do these after the Stage 1 lessons. Stage 1 questions are mostly **Q1 parts** (2 to 10 marks each), and they feed every long question.\n\nConstants on the paper: $n_i = 1.45\\times10^{10}\\ \\text{cm}^{-3}$, $kT/e = 0.026$ V, $E_G = 1.12$ eV, $N_C = 3.2\\times10^{19}$, $N_V = 1.8\\times10^{19}\\ \\text{cm}^{-3}$, $\\chi = 4.05$ eV.',
    types: [
      /* ------------------------------------------------------------ 1.1 */
      { id: 'np', name: 'How many carriers? $n$ and $p$',
        spot: 'A doping density is given and it asks for electron and hole **concentrations**, or asks you to **prove** or **show** something about $n$ and $p$.',
        steps: ['Two laws, known by heart. Charge neutrality: $p - n + N_D - N_A = 0$. Mass action: $n\\,p = n_i^2$.', 'One dopant, much bigger than $n_i$: majority = doping, minority = $n_i^2/\\text{doping}$.', 'Two dopants of similar size (compensation): put $p = n_i^2/n$ into neutrality and solve the quadratic.', 'Say **why** an approximation is allowed. A bare $n = N_D$ loses marks.'],
        items: [
          { id: '17-1h', refs: ['2017 Q1(h)', '2018 Q2(c)'], marks: '8 to 10', lesson: '1.2',
            q: R`A p-type Si substrate is doped with $10^{17}\ \text{cm}^{-3}$ boron atoms. Arsenic is implanted into part of it, giving a homogeneous donor density of $10^{18}\ \text{cm}^{-3}$ there.

Calculate the **exact** electron and hole densities in the implanted region. (2018 also asked for the substrate that was not implanted.)`,
            steps: [
              { h: 'Spot it: two dopants in the same place', b: R`Acceptors and donors are both there, and they are similar in size. That is **compensation**.

You may not just write $n = N_D$.` },
              { h: 'Write the two laws', b: R`Charge neutrality:

$$p - n + N_D - N_A = 0$$

Mass action:

$$n\,p = n_i^2$$` },
              { h: 'Make one equation in $n$', b: R`Put $p = n_i^2/n$ into neutrality and multiply through by $n$:

$$n^2 - (N_D - N_A)\,n - n_i^2 = 0$$` },
              { h: 'Solve it. Keep the positive root', b: R`$$n = \frac{(N_D - N_A) + \sqrt{(N_D - N_A)^2 + 4n_i^2}}{2}$$

$N_D - N_A = 9\times10^{17}$, which is huge next to $n_i$, so:

$$n = 9\times10^{17}\ \text{cm}^{-3}$$` },
              { h: 'Holes from mass action', b: R`$$p = \frac{n_i^2}{n} = \frac{(1.45\times10^{10})^2}{9\times10^{17}} = 2.34\times10^{2}\ \text{cm}^{-3}$$` },
              { h: 'The substrate (no implant)', b: R`Only acceptors there, far above $n_i$:

$$p = N_A = 10^{17}\ \text{cm}^{-3} \qquad n = \frac{n_i^2}{N_A} = 2.1\times10^{3}\ \text{cm}^{-3}$$` }
            ],
            ans: R`Implanted region (now n-type): $n = 9\times10^{17}$, $p = 2.34\times10^{2}\ \text{cm}^{-3}$.

Substrate: $p = 10^{17}$, $n = 2.1\times10^{3}\ \text{cm}^{-3}$.`,
            trap: R`Only a few students got this right. $n = N_D - N_A$ with no working earned **1 mark**. $n = 1.1\times10^{18}$ is wrong: you cannot have more electrons than the donors you added.` },

          { id: '14-2c', refs: ['2014 Q2(c)'], marks: 10, lesson: '1.2',
            q: R`Using charge neutrality in a homogeneously doped **p-type** region and the law of mass action, show that

$$p \approx N_A$$

if the acceptor density $N_A$ is sufficiently larger than the intrinsic carrier concentration.`,
            steps: [
              { h: 'Charge density in the p-region', b: R`Holes are $+$, electrons are $-$, ionised acceptors are $-$. There are no donors.

$$\rho = e\,(p - n - N_A)$$` },
              { h: 'Neutral means $\rho = 0$', b: R`$$p - n - N_A = 0$$` },
              { h: 'Bring in mass action', b: R`$n = n_i^2/p$. Substitute and multiply by $p$:

$$p^2 - N_A\,p - n_i^2 = 0$$` },
              { h: 'Solve the quadratic', b: R`$$p = \frac{N_A + \sqrt{N_A^2 + 4n_i^2}}{2}$$` },
              { h: 'Now use $N_A \gg n_i$', b: R`Then $4n_i^2$ is negligible under the root, so $\sqrt{N_A^2} = N_A$:

$$p \approx \frac{N_A + N_A}{2} = N_A$$` }
            ],
            ans: R`$p = \tfrac12\left(N_A + \sqrt{N_A^2 + 4n_i^2}\right) \approx N_A$ when $N_A \gg n_i$.`,
            trap: R`The big error: starting from $p = N_A$. That is the thing you were asked to prove. Marks: 2 for the charge, 1 for neutrality, 2 for mass action, the rest for the algebra.` },

          { id: '17-1c', refs: ['2017 Q1(c)', '2018 Q2(b)'], marks: 4, lesson: '1.7',
            q: R`Prove that $n \times p = n_i^2$ for a semiconductor in equilibrium.`,
            steps: [
              { h: 'Take $n$ and $p$ from the formula sheet', b: R`$$n = N_C\,e^{-(E_C - E_F)/kT} \qquad p = N_V\,e^{-(E_F - E_V)/kT}$$` },
              { h: 'Multiply them', b: R`The $E_F$ cancels:

$$n\,p = N_C N_V\,e^{-(E_C - E_V)/kT} = N_C N_V\,e^{-E_G/kT}$$` },
              { h: 'Compare with $n_i$ on the sheet', b: R`$$n_i = \sqrt{N_C N_V}\;e^{-E_G/2kT} \;\Rightarrow\; n_i^2 = N_C N_V\,e^{-E_G/kT}$$

The two right-hand sides are the same.` }
            ],
            ans: R`$n\,p = N_C N_V\,e^{-E_G/kT} = n_i^2$. It does not depend on $E_F$, so it holds for any doping.`,
            trap: R`An argument from generation rate = recombination rate is also accepted, but only with every step written out.` },

          { id: '18-2a', refs: ['2018 Q2(a)'], marks: 4, lesson: '1.2',
            q: R`Give the general charge neutrality expression for a semiconductor. Define all parameters in your expression.`,
            steps: [
              { h: 'Add up every charge', b: R`Positive: holes and ionised donors. Negative: electrons and ionised acceptors.

$$p - n + N_D - N_A = 0$$` },
              { h: 'Define all four', b: R`- $p$: free hole concentration
- $n$: free electron concentration
- $N_D$: ionised donor atoms
- $N_A$: ionised acceptor atoms` }
            ],
            ans: R`$p - n + N_D - N_A = 0$, with all four symbols defined.` },

          { id: '15-1a', refs: ['2014 Q1(a)', '2015 Q1(a)'], marks: '2 + 4', lesson: '1.2',
            q: R`(2014) At room temperature, pure undoped Si has a certain density of electrons and holes. Give both concentrations.

(2015) Give expressions for the majority and minority carrier density as a function of donor doping $N_D$.`,
            steps: [
              { h: 'Pure silicon', b: R`Carriers are made in pairs, so they are equal:

$$n = p = n_i = 1.45\times10^{10}\ \text{cm}^{-3}$$` },
              { h: 'Donor doped (n-type)', b: R`Majority, electrons: $n = N_D$ (for $N_D \gg n_i$).

Minority, holes, from mass action:

$$p = \frac{n_i^2}{N_D}$$` }
            ],
            ans: R`Pure: $n = p = 1.45\times10^{10}\ \text{cm}^{-3}$. Doped: $n = N_D$, $p = n_i^2/N_D$.` }
        ] },

      /* ------------------------------------------------------------ 1.2 */
      { id: 'ef', name: 'Where is $E_F$? The band diagram of a doped sample',
        spot: 'It asks for the **position of the Fermi level**, a **band diagram** of one piece of silicon, or gives a **work function** and wants the doping.',
        steps: ['n-type: $E_C - E_F = kT\\ln(N_C/n)$. p-type: $E_F - E_V = kT\\ln(N_V/p)$. Both come from the sheet formulas for $n$ and $p$.', 'The other gap is $E_G$ minus the one you found.', '$E_i$ sits mid-gap: 0.56 eV from each band.', 'Work function: $\\phi = \\chi + (E_C - E_F)$. So a work function gives $E_C - E_F$, which gives the doping.', 'Sketch: $E_C$ on top, $E_V$ below, $E_G$ between, $E_i$ in the middle, $E_F$ **flat** and near the majority band.'],
        items: [
          { id: '16-1a1', refs: ['2016 Q1(a)(i)', '2016 Q1(a)(ii)'], marks: 10, lesson: '1.7', fig: null,
            q: R`(i) Sketch the energy band diagram of **n-type** Si, including $E_C$, $E_V$, $E_F$, $E_i$ and $E_G$.

(ii) Give the values of $E_C$, $E_F$ and $E_i$ with respect to $E_V$ when the doping concentration is $2\times10^{17}\ \text{cm}^{-3}$.`,
            steps: [
              { h: 'The sketch', b: R`Two flat band edges, $E_G$ marked between them, $E_i$ mid-gap, and $E_F$ above $E_i$, close to $E_C$ (n-type).`, fig: { f: 's1b_nSi', o: { ei: true } } },
              { h: '$E_C$ is the gap', b: R`Take $E_V = 0$. Then $E_C = E_G = 1.12$ eV.` },
              { h: '$E_F$ from the electron formula', b: R`$n = N_D$, and $n = N_C\,e^{-(E_C - E_F)/kT}$, so

$$E_C - E_F = kT\ln\frac{N_C}{N_D} = 0.026\,\ln\frac{3.2\times10^{19}}{2\times10^{17}} = 0.13\ \text{eV}$$

$$E_F = 1.12 - 0.13 = 0.99\ \text{eV above } E_V$$` },
              { h: '$E_i$ the same way, with $n = n_i$', b: R`$$E_C - E_i = kT\ln\frac{N_C}{n_i} = 0.026\,\ln\frac{3.2\times10^{19}}{1.45\times10^{10}} = 0.56\ \text{eV}$$

So $E_i = 0.56$ eV: mid-gap, as expected.` }
            ],
            ans: R`With $E_V = 0$: $E_C = 1.12$ eV, $E_F = 0.99$ eV, $E_i = 0.56$ eV.`,
            trap: R`Marked as "bookwork with a little twist": 2 marks each for $E_C - E_F$, $E_C - E_i$ and $E_C$.` },

          { id: '14-1b', refs: ['2014 Q1(b)', '2014 Q1(c)'], marks: '5 + 5', lesson: '1.7',
            q: R`(b) Si is doped with an acceptor (B) concentration of $10^{17}\ \text{cm}^{-3}$. Calculate the position of the Fermi level $E_F$ with respect to the **conduction band**.

(c) Sketch the energy band diagram ($E_C$, $E_V$, $E_F$, $E_i$, $E_G$) of this material.`,
            steps: [
              { h: 'It is p-type: start from the holes', b: R`$p = N_A = 10^{17}$, and $p = N_V\,e^{-(E_F - E_V)/kT}$:

$$E_F - E_V = kT\ln\frac{N_V}{N_A} = 0.026\,\ln\frac{1.8\times10^{19}}{10^{17}} = 0.135\ \text{eV}$$` },
              { h: 'Turn it into a distance from $E_C$', b: R`$$E_C - E_F = E_G - (E_F - E_V) = 1.12 - 0.135 = 0.985\ \text{eV}$$` },
              { h: 'The other accepted route', b: R`$n = n_i^2/N_A = 2.1\times10^{3}$, then $E_C - E_F = kT\ln(N_C/n) = 0.969$ eV.

The two routes differ a little because the sheet constants are rounded. Both were accepted.` },
              { h: 'The sketch', b: R`Flat bands. $E_F$ is **below** $E_i$, 0.135 eV above $E_V$. Mark $E_G = 1.12$ eV and $E_i$ mid-gap.`, fig: 's1b_efThree' }
            ],
            ans: R`$E_F$ is about **0.98 eV below $E_C$** (0.135 eV above $E_V$). The sketch is the p-type case.`,
            trap: R`"Mainly silly mistakes, or not realising this is p-type material." Decide the type before you pick a formula.` },

          { id: '17-1f', refs: ['2017 Q1(f)'], marks: 6, lesson: '1.8',
            q: R`The work function of a Si sample is 5.035 eV. Determine the doping type and the doping concentration. (Electron affinity of Si: 4.05 eV.)`,
            steps: [
              { h: 'Sketch from the vacuum level down', b: R`Vacuum level on top. $E_C$ is $\chi$ below it. $E_F$ is $\phi$ below it.

$$\phi = \chi + (E_C - E_F)$$` },
              { h: 'Find $E_C - E_F$', b: R`$$E_C - E_F = 5.035 - 4.05 = 0.985\ \text{eV}$$` },
              { h: 'Which type?', b: R`Mid-gap is 0.56 eV below $E_C$. $E_F$ is 0.985 eV below, so it is in the lower half: **p-type**.

$$E_F - E_V = 1.12 - 0.985 = 0.135\ \text{eV}$$` },
              { h: 'Doping from the hole formula', b: R`$$p = N_V\,e^{-(E_F - E_V)/kT} = 1.8\times10^{19}\,e^{-0.135/0.026} = 1.0\times10^{17}\ \text{cm}^{-3}$$

So $N_A \approx 10^{17}\ \text{cm}^{-3}$.` }
            ],
            ans: R`p-type, $N_A \approx 10^{17}\ \text{cm}^{-3}$.`,
            trap: R`"Many sign errors." $E_V - E_F$ is negative: check your sketch, $E_V$ is the lowest line. Any route was accepted if the method was right (the official sheet reaches $1.3\times10^{17}$ by a longer route).` },

          { id: '15-1b', refs: ['2015 Q1(b)'], marks: '2 + 4', lesson: '1.7',
            q: R`(i) What is the probability of finding an electron at the Fermi energy $E_F$?

(ii) What is the **density** of electrons at $E = E_F$ in an n-doped material? Explain briefly.`,
            steps: [
              { h: '(i) Put $E = E_F$ in the Fermi function', b: R`$$f(E_F) = \frac{1}{1 + e^{0}} = \frac12$$` },
              { h: '(ii) Probability is not the same as density', b: R`To have an electron you need a **state** to put it in.

In n-type Si, $E_F$ lies in the band gap. The gap has no states. So the density of electrons at $E_F$ is **zero**.` }
            ],
            ans: R`(i) $\tfrac12$. (ii) Zero: $E_F$ is in the gap and the gap has no energy levels. (Only if the doping is degenerate, with $E_F$ inside the conduction band, can an electron sit at $E_F$.)` },

          { id: '17-1e', refs: ['2017 Q1(e)'], marks: '2 + 2', lesson: '1.6',
            q: R`A band diagram of Si shows two free carriers as black dots. Dot A sits just below $E_V$. Dot B sits deeper below $E_V$.

(i) Do the dots represent electrons or holes?

(ii) Which carrier, A or B, has the higher potential energy?`,
            steps: [
              { h: '(i) Which band are they in?', b: R`They are in the **valence band**. Free carriers in the valence band are **holes**.` },
              { h: '(ii) Hole energy increases downwards', b: R`The diagram is drawn for electrons. For a hole it is upside down: deeper into the valence band is higher energy.

So **B** has the higher potential energy.` }
            ],
            ans: R`(i) Holes. (ii) B.`,
            trap: R`Wrong answers came from not reading the words "free carriers" in the question.` }
        ] },

      /* ------------------------------------------------------------ 1.3 */
      { id: 'grad', nav: 'Diffusion and built-in field', name: 'Diffusion, and the field inside uneven doping',
        spot: 'A **doping that changes with $x$** and no battery. Or a question about the **sign or direction** of a diffusion current.',
        steps: ['Carriers diffuse from high concentration to low.', 'No bias means **no net current**. So a field must push them back: drift cancels diffusion.', 'Set $J_n = 0$ in the sheet equation and use Einstein ($D/\\mu = kT/e$): $E = -\\dfrac{kT}{e}\\,\\dfrac{1}{n}\\,\\dfrac{dn}{dx}$.', 'Band diagram: $E_F$ **flat** (no bias). The bands sit closer to $E_F$ where the doping is higher.', 'The field always points **uphill** on the band diagram.'],
        items: [
          { id: '14-2b', refs: ['2014 Q2(b)'], marks: '4 + 4 + 2', lesson: '1.5',
            q: R`The donor concentration in an n-type region is not homogeneous. It varies slowly as

$$N(x) = 10^{17} - 5\times10^{18}\,x \qquad (x \text{ in cm})$$

(i) Sketch the concentrations of electrons and holes in this layer with no bias applied.

(ii) Derive the internal electric field. Eliminate all material parameters, so the result contains only constants and $x$.

(iii) Draw the direction of the field on your graph.`,
            steps: [
              { h: '(i) Electrons follow the doping', b: R`$n(x) = N(x)$: a straight line falling from $10^{17}$.

Holes from mass action: $p(x) = n_i^2/n(x)$. It **rises** with $x$, and it is a curve, not a line.

Check point: at $x = 0.019$ cm, $n = 5\times10^{15}$ and $p = 4.2\times10^{4}\ \text{cm}^{-3}$. (The doping cannot go negative, so the formula stops before $x = 0.02$ cm.)` },
              { h: '(ii) No bias, so no current', b: R`$$J_n = e\mu_n\,n\,E + eD_n\frac{dn}{dx} = 0 \;\Rightarrow\; E = -\frac{D_n}{\mu_n}\,\frac{1}{n}\,\frac{dn}{dx}$$` },
              { h: 'Einstein removes the material parameters', b: R`$D_n/\mu_n = kT/e = 0.026$ V. And $dn/dx = -5\times10^{18}$.

$$E(x) = \frac{0.026\times5\times10^{18}}{10^{17} - 5\times10^{18}x} = \frac{1.3}{1 - 50x}\ \text{V/cm}$$` },
              { h: '(iii) Direction', b: R`Electrons diffuse towards $+x$ (to the low side). The field must drift them back towards $-x$. Electrons move against the field, so **the field points in $+x$**.` }
            ],
            ans: R`$n(x)$ linear and falling, $p(x) = n_i^2/n$ curved and rising. $E(x) = \dfrac{1.3}{1 - 50x}$ V/cm, in the $+x$ direction.`,
            trap: R`Top mistakes: drawing $p(x)$ as a straight line; drawing the doping instead of the carriers; using the Poisson equation (the region is neutral, so it gives nothing); forgetting the bias is zero. You do not need (ii) to answer (iii).` },

          { id: '15-1c', refs: ['2015 Q1(c)', '2015 Q1(d)'], marks: '4 + 6', lesson: '1.9',
            q: R`The donor density in a piece of Si falls in a straight line from $N_1$ at $x = 0$ to a lower value $N_2$ at $x = L$.

(c) Give the direction of the electric field when no bias is applied. Explain briefly.

(d) Draw the energy band diagram ($E_C$, $E_V$, $E_F$, $E_i$, $E_G$) of this material.`,
            steps: [
              { h: '(c) Follow the electrons', b: R`More electrons at $x = 0$, so they **diffuse** towards $x = L$.

No bias means no net current. So an internal field must **drift** them back towards $x = 0$.

Electrons drift against the field, so the field points from $x = 0$ to $x = L$: the **$+x$ direction**.` },
              { h: '(d) Start with $E_F$', b: R`No bias: $E_F$ is one **flat** line across the whole sample.` },
              { h: 'Place the bands', b: R`It is n-type everywhere, so $E_F$ stays above $E_i$.

At $x = 0$ the doping is high: $E_C$ is close to $E_F$. At $x = L$ it is lower: $E_C$ is further above $E_F$.

So $E_C$, $E_i$ and $E_V$ all slope **up** towards $x = L$, staying parallel. $E_G$ is the same everywhere.` },
              { h: 'Check with the field', b: R`The field points uphill, towards $+x$. That matches (c).` }
            ],
            ans: R`Field in $+x$. Band diagram: flat $E_F$; $E_C$, $E_i$, $E_V$ parallel and rising towards $x = L$; $E_F$ above $E_i$ everywhere.`,
            trap: R`"Major error: a slope in $E_F$." With no external bias the Fermi level is constant. Also wrong: "more negative where there are more electrons". The real reason is that the net current is zero, so drift must cancel diffusion.` },

          { id: '17-1d', refs: ['2017 Q1(d)'], marks: 4, lesson: '1.4',
            q: R`The hole diffusion current is

$$I_p = -e\,D_p\,A\,\frac{dp}{dx}$$

Explain, using appropriate graphs, the reason for the "$-$" sign.`,
            steps: [
              { h: 'Draw $p(x)$ falling to the right', b: R`High on the left ($p_H$ at $x_H$), low on the right ($p_L$ at $x_L$).` },
              { h: 'Which way do holes go?', b: R`From high to low: the hole flux is in the $+x$ direction.

Holes are positive, so the current is in $+x$ too.` },
              { h: 'Look at the slope', b: R`$$\frac{dp}{dx} = \frac{p_L - p_H}{x_L - x_H} < 0$$

The slope is negative but the current is positive. Multiplying by $-1$ gives the right direction.` }
            ],
            ans: R`Holes flow down the concentration slope. A falling $p(x)$ has a negative gradient but gives a current in $+x$, so the formula needs the minus sign.`,
            trap: R`"Surprisingly many started with the drift-diffusion equation." That already has the sign built in, so it is circular reasoning.` }
        ] },

      /* ------------------------------------------------------------ 1.4 */
      { id: 'drift', name: 'Drift: resistance and mobility',
        spot: 'A **bar of silicon with dimensions** and mobilities, asking for resistance. Or a one-line "why" about mobility.',
        steps: ['$\\sigma = e\\,(n\\mu_n + p\\mu_p)$. In doped material keep only the **majority** term.', '$R = \\dfrac{L}{\\sigma A}$. $L$ is the length **along the current**. $A$ is the area the current passes through.', 'Put every length in **cm** before you multiply.', 'Mobility: $\\mu = e\\tau/m^*$. A lighter carrier is more mobile.'],
        items: [
          { id: '14-1d', refs: ['2014 Q1(d)'], marks: 5, lesson: '1.3',
            q: R`A block of Si is doped with $N_A = 10^{17}\ \text{cm}^{-3}$. Its dimensions are $x = 0.5$ mm, $y = 100\ \mu$m and $z = 2000$ nm. The current flows **along $y$** (in through the top face, out through the bottom).

The electron mobility is 300 cm²/Vs and the hole mobility is 200 cm²/Vs. Calculate the resistance.`,
            steps: [
              { h: 'Conductivity: majority carriers only', b: R`p-type, so $p = N_A$ and the holes carry the current:

$$\sigma = e\,\mu_p\,p = 1.6\times10^{-19}\times200\times10^{17} = 3.2\ (\Omega\,\text{cm})^{-1}$$` },
              { h: 'Which length, which area?', b: R`Along the current: $L = y = 100\ \mu\text{m} = 10^{-2}$ cm.

Across it: $A = x \times z = 0.05\ \text{cm} \times 2\times10^{-4}\ \text{cm} = 10^{-5}\ \text{cm}^2$.` },
              { h: 'Resistance', b: R`$$R = \frac{L}{\sigma A} = \frac{10^{-2}}{3.2\times10^{-5}} = 313\ \Omega$$` }
            ],
            ans: R`$R \approx 313\ \Omega$.`,
            trap: R`"This question was all about converting units", yet many could not start because they did not know $\sigma$. It is hiding in the drift term of the current equation on the formula sheet: $J = e\mu\,p\,E$.` },

          { id: '16-3a', refs: ['2016 Q3(a)', '2017 Q1(b)'], marks: '4 / 2', lesson: '1.3',
            q: R`Why is the electron mobility higher than the hole mobility in Si? Use a maximum of 30 words.

(2017 asked it as: why is the drift velocity of electrons higher than that of holes in intrinsic Si?)`,
            steps: [
              { h: 'What sets mobility?', b: R`$$\mu = \frac{e\,\tau}{m^*}$$

Mobility is inversely proportional to the carrier's effective mass.` },
              { h: 'Compare the masses', b: R`In Si the electron effective mass is smaller than the hole effective mass. So electrons speed up more in the same field.` }
            ],
            ans: R`Mobility is inversely proportional to effective mass. Electrons in Si are lighter than holes, so their mobility (and drift velocity $v = \mu E$) is higher.` },

          { id: '17-1a', refs: ['2017 Q1(a)'], marks: 2, lesson: '1.1',
            q: R`Give all correct statements that describe a **hole**:

- (i) an antielectron in a semiconductor
- (ii) a positive mobile charge in a semiconductor
- (iii) a positive ionised atom in a semiconductor
- (iv) a positron in a semiconductor
- (v) a proton in a semiconductor
- (vi) a void in a semiconductor`,
            steps: [
              { h: 'What is a hole?', b: R`A missing bond electron. It moves when neighbours hop in, and it behaves as a mobile **positive** charge with a mass.` },
              { h: 'Test each one', b: R`An ionised atom is fixed in the lattice, so (iii) is out. Positrons, antielectrons and protons are other particles. A "void" is empty space: it cannot have charge or mass.` }
            ],
            ans: R`Only **(ii)**.`,
            trap: R`"Many also answered a void, but that is wrong because an empty space cannot have a mass nor a charge."` }
        ] },

      /* ------------------------------------------------------------ 1.5 */
      { id: 'tilt', nav: 'Tilted bands', name: 'Bands with a voltage across them: tilt, field, flow',
        spot: 'A **battery** across one piece of silicon, or a band diagram whose lines **slope**.',
        steps: ['Potential energy $= -e \\times$ potential. 1 V across the bar shifts the bands by 1 eV. The **+ end is the low end**.', 'All lines tilt together and stay parallel: $E_C$, $E_V$, $E_i$ and $E_F$.', 'Field size: $E = \\Delta V / \\text{length}$. It points from + to −, which is **uphill** on the diagram.', 'Electrons roll **downhill**. Holes float **uphill**. Only the majority carrier matters for the current.'],
        items: [
          { id: '16-1a3', refs: ['2016 Q1(a)(iii)', '2016 Q1(a)(iv)'], marks: '6 + 4', lesson: '1.9',
            q: R`n-type Si ($N_D = 2\times10^{17}\ \text{cm}^{-3}$) is 1 µm long. A voltage of 0.5 V is applied across it, with the **+ terminal on the $x = 1\ \mu$m end**. There are no voltage drops at the contacts.

(iii) Draw the band diagram ($E_C$, $E_V$, $E_i$). Give the values of $E_C$ and $E_i$ at $x = 0$ and at $x = 1\ \mu$m, with respect to $E_V$ at $x = 0$.

(iv) Add the electric field vector and give its amplitude.`,
            steps: [
              { h: 'The rule to know by heart', b: R`$$\text{PE} = q\,V$$

An electron that moves through 1 V loses 1 eV of potential energy. So 0.5 V lowers the bands by 0.5 eV at the + end.` },
              { h: 'Values at each end', b: R`At $x = 0$ (from the previous part): $E_C = 1.12$, $E_i = 0.56$ eV.

At $x = 1\ \mu$m everything is 0.5 eV lower: $E_C = 0.62$, $E_i = 0.06$ eV.` },
              { h: 'Draw it', b: R`Straight, parallel lines falling from left to right.`, fig: 'p1_2016tilt' },
              { h: '(iv) The field', b: R`It points from + to −: from $x = 1\ \mu$m back towards $x = 0$. On the diagram that is **uphill**.

$$E = \frac{V}{L} = \frac{0.5\ \text{V}}{1\ \mu\text{m}} = 5\times10^{5}\ \text{V/m}$$` }
            ],
            ans: R`$E_C$: 1.12 eV → 0.62 eV. $E_i$: 0.56 eV → 0.06 eV. Field $5\times10^{5}$ V/m ($5\times10^{3}$ V/cm), pointing uphill, towards $x = 0$.`,
            trap: R`Marked "bookwork, never asked before". Electrons lose potential energy as they drift through, so the field must point uphill.` },

          { id: '18-1a', refs: ['2018 Q1(a)'], marks: 20, lesson: '1.9', fig: 'p1_2018q',
            q: R`The band diagram of a semiconductor with $N_V = N_C$ is given: $E_C$ falls in a straight line from 1 eV at $x = 0$ to 0.8 eV at $x = 5\ \mu$m. $E_V$ runs parallel, from 0 to −0.2 eV.

Redraw it and add:

- (i) the band gap $E_G$ and its value [2]
- (ii) the intrinsic level $E_i$ [2]
- (iii) the electrostatic potential difference $\Delta V$ between $x = 0$ and $5\ \mu$m, with its amplitude [4]
- (iv) the electric field vector and its amplitude [4]
- (v) the material cross section, with a battery whose value and polarity match the diagram [4]
- (vi) the semiconductor is doped with acceptors $N_A$: draw the electron and hole flow as appropriate for the doping type [4]`,
            steps: [
              { h: '(i) The gap', b: R`$E_G = E_C - E_V = 1 - 0 = 1$ eV, the same at every $x$.` },
              { h: '(ii) $E_i$', b: R`$N_V = N_C$, so $E_i$ is exactly mid-gap: a line parallel to the bands, from 0.5 eV down to 0.3 eV.` },
              { h: '(iii) Potential difference', b: R`The bands drop by 0.2 eV, so

$$\Delta V = \frac{0.2\ \text{eV}}{e} = 0.2\ \text{V}$$

On an energy plot, label it as $e\,\Delta V = 0.2$ eV.` },
              { h: '(iv) Field', b: R`$$E = \frac{0.2\ \text{V}}{5\ \mu\text{m}} = 4\times10^{4}\ \text{V/m} = 40\ \text{kV/m}$$

It points uphill: towards $x = 0$.`, fig: 'p1_2018a' },
              { h: '(v) Battery', b: R`A positive voltage lowers the electron energy. The bands are lower at $x = 5\ \mu$m, so the **+ terminal goes on the $x = 5\ \mu$m end**. Battery value: 0.2 V.` },
              { h: '(vi) Flows', b: R`Electrons flow **downhill** (towards $x = 5\ \mu$m, the + terminal), losing potential energy, against the field.

Holes go the opposite way: towards $x = 0$. The material is p-type, so the holes are the main flow.` }
            ],
            ans: R`$E_G = 1$ eV. $E_i$ mid-gap and parallel. $\Delta V = 0.2$ V. Field 40 kV/m towards $x = 0$. Battery 0.2 V with + at $x = 5\ \mu$m. Holes flow towards $x = 0$, electrons towards $x = 5\ \mu$m.` }
        ] }
    ]
  });
})();
