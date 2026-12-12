/* Extra practice, Stage 2: new questions in the style of the 2014 to 2018 finals.
   They are added after the past-paper questions of each question type in content/p2.js (SSD.pextra).
   Same method as the exam questions, asked a different way. Every number was checked by computing it
   with the formula-sheet constants: n_i = 1.45e10, kT/e = 0.026 V, N_C = 3.2e19, N_V = 1.8e19, eps_Si = 11. */
(function () {
  var R = String.raw, F = SSD.figs;

  /* ---------- figures ---------- */

  // "Read a figure": minority carrier concentration (not the excess) of a reverse-biased diode, p on the left
  F.x2_rev = function () {
    return F.s2b_prof({ xj: 384, gap: 110, gl: 0.8, y: 110, n: [0.75, 0], p: [0, 0.15],
      lab: { nE: '', pE: '', n0: '2.1×10^{4}', p0: '4.2×10^{3}', bp: 'p-Si', bn: 'n-Si', cl: '−4.5', cr: '2.1', wl: '−0.5', wr: '0.1', axN: 'n (cm^{-3})', axP: 'p (cm^{-3})' },
      label: 'Minority carrier concentration in a pn diode: in the p-side the electrons fall from 21000 per cubic cm at the contact at minus 4.5 micrometres to zero at minus 0.5 micrometres; in the n-side the holes rise from zero at 0.1 micrometres to 4200 at the contact at 2.1 micrometres',
      extra: function (G) {
        return K.line(G.xj, G.yb - 5, G.xj, G.yb + 5, 'k') + K.text(G.xj, G.yb + 20, '0', { a: 'middle', c: 'sm' }) + K.text(G.x1 + 26, G.yb + 20, 'x (µm)', { c: 'sm' }) +
          K.text((G.xl + G.xr) / 2, G.yt - 2, 'depletion', { a: 'middle', c: 'sm' }) + K.text(G.x0 + 112, G.Y(0.5), 'electrons', { c: 'tbl sm' }) + K.text(G.xr + 44, G.Y(0.24), 'holes', { c: 'trd sm' });
      } });
  };

  // "Sketch, then resize": forward bias with N_A > N_D, so the n-side gets the bigger injection
  F.x2_fwd = function () {
    return F.s2b_prof({ gap: 70, y: 110, n: [0.04, 0.3], p: [0.86, 0.12], shade: true, len: ['L_n', 'L_p'], lab: { bp: 'p-type (+)', bn: 'n-type (−)' },
      label: 'Minority carrier lines in forward bias when the p-side is the heavier doped side: both levels are higher in the n-side',
      extra: function (G) { return K.note(G.x0 + 8, G.Y(0.62), 'heavy side:\nlow line', { to: [G.x0 + 70, G.Y(0.16)], from: [G.x0 + 40, G.Y(0.5)] }) + K.text(G.xj, G.yb + 78, 'not to scale', { a: 'middle', c: 'sm tm' }); } });
  };

  // Band diagram from a metal contact through a heavily doped region into the substrate of a MOSFET.
  // o.ch 'n': metal | n+ | p substrate.   o.ch 'p': metal | p+ | n substrate (2014 Q3(a)(iii)).
  F.x2_contact = function (o) {
    o = o || {}; var n = o.ch !== 'p', W = 640, H = 350, eg = 1.12, ppe = 104;
    var ecH = n ? 0.16 : eg - 0.16, ecS = n ? eg - 0.22 : 0.22, bend = n ? -0.13 : 0.13;        // E_C - E_F in the heavy region and in the substrate
    var B = K.band({ yTop: 62, eTop: n ? 1.02 : 1.24, ppe: ppe });
    var xm0 = 46, xm1 = 136, xa = 186, xd0 = 330, xd1 = 480, x1 = 576, fj = 0.14, xj = xd0 + fj * (xd1 - xd0), s = '';
    function f(t) { return t < fj ? t * t / fj : 1 - (1 - t) * (1 - t) / (1 - fj); }
    function ec(x) {
      if (x < xa) return ecH + bend * Math.pow((xa - x) / (xa - xm1), 2);
      if (x <= xd0) return ecH; if (x >= xd1) return ecS;
      return ecH + (ecS - ecH) * f((x - xd0) / (xd1 - xd0));
    }
    function ev(x) { return ec(x) - eg; }
    s += K.rect(xm0, 12, xm1 - xm0, 24, 'f-metal') + K.text((xm0 + xm1) / 2, 29, 'metal', { a: 'middle', c: 'tb' });
    s += K.rect(xm1, 12, xj - xm1, 24, n ? 'f-n' : 'f-p') + K.text((xm1 + xj) / 2, 29, n ? 'n^+ drain' : 'p^+ source', { a: 'middle', c: 'tb' });
    s += K.rect(xj, 12, x1 - xj, 24, n ? 'f-p' : 'f-n') + K.text((xj + x1) / 2, 29, n ? 'p substrate' : 'n substrate', { a: 'middle', c: 'tb' });
    s += K.rect(xd0, 40, xd1 - xd0, H - 48, 'f-dep');
    s += K.rect(xm0, B.Y(0), xm1 - xm0, H - 8 - B.Y(0), 'f-metalfill') + K.line(xm1, B.Y(Math.max(ec(xm1), 0)) - 10, xm1, H - 8, 'th');
    s += B.fn(ec, xm1, x1, 'k') + B.fn(ev, xm1, x1, 'k') + B.level(0, xm0, x1, 'ef');
    s += B.label(x1 + 7, ecS, 'E_C') + B.label(x1 + 7, ecS - eg, 'E_V') + B.label(x1 + 7, 0, 'E_F', { c: 'tb' });
    s += B.gap(xa + 56, ecH, ecH - eg, 'E_G', {});
    var k, xc;
    for (k = 0; k < 3; k++) { xc = xm1 + 9 + k * 11; s += n ? K.el(xc, B.Y(ec(xc)) - 9) : K.ho(xc, B.Y(ev(xc)) + 9); }
    s += n ? K.note(xm1 + 6, B.Y(ecH) - 44, 'bands bend down:\nelectrons pile up (ohmic)', {}) : K.note(xm1 + 6, B.Y(ecH - eg) + 34, 'bands bend up:\nholes pile up (ohmic)', {});
    s += K.note(xd1 + 4, n ? B.Y(ecS - eg) + 30 : B.Y(ecS) - 40, n ? 'pn junction:\nmostly in the p side' : 'pn junction:\nmostly in the n side', {});
    return K.svg(W, H, s, { label: n ? 'Band diagram from a metal contact through an n plus drain into a p substrate: the bands bend down at the metal, are flat in the drain and rise through the pn junction' : 'Band diagram from a metal contact through a p plus source into an n substrate: the bands bend up at the metal, are flat in the source and fall through the pn junction' });
  };

  /* ------------------------------------------------------------ 2.1 Minority carriers and the diode current */
  SSD.pextra('2', 'inj', [
    { id: 'x21a', refs: ['Read a figure'], marks: '2 + 4 + 6', lesson: '2.5', fig: 'x2_rev',
      q: R`The minority carrier concentrations of a short Si pn diode under bias are given. This plot shows the **concentration itself**, not the excess.

- **p-Si** (left): electrons fall in a straight line from $2.1\times10^{4}\ \text{cm}^{-3}$ at the contact ($x = -4.5$ µm) to 0 at $x = -0.5$ µm.
- The depletion region runs from $-0.5$ µm to $+0.1$ µm.
- **n-Si** (right): holes rise in a straight line from 0 at $x = 0.1$ µm to $4.2\times10^{3}\ \text{cm}^{-3}$ at the contact ($x = 2.1$ µm).

(i) Is the diode in forward or reverse bias?

(ii) Find the doping concentration of each region.

(iii) Calculate the size of the current density. $D_n = 30$ and $D_p = 12\ \text{cm}^2\,\text{s}^{-1}$. Take the depletion regions into account.`,
      steps: [
        { h: '(i) Look at the edge of the depletion region', b: R`Both lines are at **zero at the edge** and rise towards the contact.

The field has swept the minority carriers away from the junction. That is **reverse bias**.

(Forward bias is the other way round: highest at the edge, falling towards the contact.)` },
        { h: '(ii) The contact value is the no-bias value', b: R`A contact holds the minority carriers at their bulk level. So read $n_{p0}$ and $p_{n0}$ off the two contacts.

Then use mass action, $np = n_i^2$, with $n_i^2 = 2.1\times10^{20}\ \text{cm}^{-6}$:

$$N_A = \frac{n_i^2}{n_{p0}} = \frac{2.1\times10^{20}}{2.1\times10^{4}} = 10^{16}\ \text{cm}^{-3}$$

$$N_D = \frac{n_i^2}{p_{n0}} = \frac{2.1\times10^{20}}{4.2\times10^{3}} = 5\times10^{16}\ \text{cm}^{-3}$$` },
        { h: 'Quick check with the depletion widths', b: R`The depletion region reaches 0.5 µm into the p-side and 0.1 µm into the n-side.

5 times further into the p-side, and the p-side has 5 times less doping. It fits: $N_A\,w_p = N_D\,w_n$.` },
        { h: '(iii) Neutral widths, in cm', b: R`Measure each side from the **edge of the depletion region** to the contact. 1 µm $= 10^{-4}$ cm.

p-side: $4.5 - 0.5 = 4.0$ µm $= 4.0\times10^{-4}$ cm.

n-side: $2.1 - 0.1 = 2.0$ µm $= 2.0\times10^{-4}$ cm.` },
        { h: 'Each current is a slope', b: R`Each line changes by its full bulk value across the neutral width:

$$|J| = e\left(D_n\,\frac{n_{p0}}{X_p} + D_p\,\frac{p_{n0}}{X_n}\right)$$

$$|J| = 1.6\times10^{-19}\left(30\times\frac{2.1\times10^{4}}{4.0\times10^{-4}} + 12\times\frac{4.2\times10^{3}}{2.0\times10^{-4}}\right) = 2.9\times10^{-10}\ \text{A cm}^{-2}$$` }
      ],
      ans: R`(i) Reverse. (ii) $N_A = 10^{16}$ and $N_D = 5\times10^{16}\ \text{cm}^{-3}$. (iii) $|J| = 2.9\times10^{-10}\ \text{A cm}^{-2}$. It is tiny, and it flows in the reverse direction.`,
      trap: R`Read the axis label first. In 2018 Q2(d) the plot was the **excess**, so it was zero at the contact. Here it is the concentration itself, so the contact shows the bulk value.

Units: 1 µm is $10^{-4}$ cm. 1 nm is $10^{-7}$ cm.` },

    { id: 'x21b', refs: ['An n⁺p diode'], marks: '4 + 4 + 2', lesson: '2.6',
      q: R`An $n^+p$ Si diode has $N_D = 10^{19}\ \text{cm}^{-3}$ and $N_A = 10^{16}\ \text{cm}^{-3}$. The width of each region equals the diffusion length of its minority carriers: $L_n = 4\times10^{-3}$ cm and $L_p = 2\times10^{-3}$ cm. The diffusion constants are $D_n = 30$ and $D_p = 10\ \text{cm}^2/\text{s}$. The forward bias is 0.52 V.

(i) Calculate the minority carrier concentration at the edge of the depletion region **in the p-region**.

(ii) Calculate the forward current density. State any assumption you make.

(iii) The bias is raised by 60 mV. By what factor does the current grow?`,
      steps: [
        { h: '(i) Bulk value first', b: R`The minority carriers in the p-region are **electrons**.

$$n_{p0} = \frac{n_i^2}{N_A} = \frac{2.1\times10^{20}}{10^{16}} = 2.1\times10^{4}\ \text{cm}^{-3}$$` },
        { h: 'Then the bias factor', b: R`From the sheet, $c = c_0\,e^{eV/kT}$:

$$e^{0.52/0.026} = e^{20} = 4.85\times10^{8}$$

$$n'_p = 2.1\times10^{4}\times4.85\times10^{8} = 1.0\times10^{13}\ \text{cm}^{-3}$$` },
        { h: '(ii) The assumption', b: R`It is an $n^+p$ diode: the n-side is much more heavily doped. So electrons injected into the p-side carry nearly all the current:

$$J_{tot} \approx J_n$$` },
        { h: 'Which $D$ and which length?', b: R`Electrons diffuse through the **p-region**. Use $D_n$ and $L_n$. (Not $D_p$ and $L_p$.)` },
        { h: 'Current is the slope of the electron line', b: R`$$J_n = e\,D_n\,\frac{n'_p}{L_n} = \frac{1.6\times10^{-19}\times30\times1.0\times10^{13}}{4\times10^{-3}} = 1.2\times10^{-2}\ \text{A cm}^{-2}$$` },
        { h: 'Check the assumption', b: R`$p_{n0} = 2.1\times10^{20}/10^{19} = 21\ \text{cm}^{-3}$. That is 1000 times smaller than $n_{p0}$, so $p'_n = 1.0\times10^{10}\ \text{cm}^{-3}$.

$$J_p = e\,D_p\,\frac{p'_n}{L_p} = \frac{1.6\times10^{-19}\times10\times1.0\times10^{10}}{2\times10^{-3}} = 8\times10^{-6}\ \text{A cm}^{-2}$$

1500 times smaller than $J_n$. The assumption holds.` },
        { h: '(iii) 60 mV more', b: R`Only the exponential changes:

$$e^{0.06/0.026} = e^{2.3} \approx 10$$

The current grows **10 times**. Every 60 mV of forward bias is a factor of 10.` }
      ],
      ans: R`(i) $n'_p = 1.0\times10^{13}\ \text{cm}^{-3}$. (ii) $J \approx J_n = 1.2\times10^{-2}\ \text{A cm}^{-2}$, assuming the electron current dominates because the junction is $n^+p$. (iii) About 10 times.`,
      trap: R`2017 Q1(g) was $p^+n$, so holes won. This one is $n^+p$, so **electrons** win.

The carriers injected into the **light** side carry the current. Pick $D$ and $L$ for that carrier.` },

    { id: 'x21c', refs: ['Sketch, then resize'], marks: '4 + 4', lesson: '2.6',
      q: R`A short Si pn diode is drawn with the **p-region on the left** and the n-region on the right. A battery is connected with its **+ terminal on the p-side**. The doping is $N_A = 100\,N_D$.

(i) Sketch the variation of the minority carrier concentration in each region. Make the relative magnitudes correct and label the axes.

(ii) The n-region is now made **half as long**. What happens to the hole current, the electron current and the total current?`,
      steps: [
        { h: '(i) Which bias?', b: R`+ on the **p-side** is **forward** bias.` },
        { h: 'Bulk levels first', b: R`$n_{p0} = n_i^2/N_A$ in the p-side. $p_{n0} = n_i^2/N_D$ in the n-side.

$N_A > N_D$, so $n_{p0} < p_{n0}$: draw the p-side level **lower**.` },
        { h: 'Then the bias', fig: 'x2_fwd', b: R`Forward: both lines rise at the edge of the depletion region by the same factor $e^{V/V_T}$. So $p'_n$ is still the bigger one.

From each edge, a straight line down to the bulk level at the contact.

Axes: concentration (cm⁻³) against $x$.` },
        { h: '(ii) Which line gets steeper?', fig: 's2b_length', b: R`Holes are the minority carriers in the **n-region**. So halving the n-region changes the **hole** line.

Same height, half the run: the slope doubles. $J_p$ **doubles**.

The p-region has not changed. $J_n$ **stays the same**.` },
        { h: 'Now the total', b: R`The n-side is the **light** side, so it gets the big injection. $J_p$ is nearly all of the current.

$J_p$ doubles, so the total current **nearly doubles**.` }
      ],
      ans: R`(i) Forward bias. $n_{p0} < p_{n0}$ and $n'_p < p'_n$, with straight lines from the edge value to the bulk value at the contact. (ii) $J_p$ doubles, $J_n$ is unchanged, and the total nearly doubles because $J_p$ dominates.`,
      trap: R`Compare Tutorial 2 Q13. There the halved region was on the **heavy** side, so the total hardly changed.

Always ask first: which side carries the current?` },

    { id: 'x21d', refs: ['30 words'], marks: 4, lesson: '2.6',
      q: R`Explain why most of the current in a forward-biased $p^+n$ diode is carried by **holes**. Use a maximum of 30 words.`,
      steps: [
        { h: 'Start from the bulk minority values', b: R`$p_{n0} = n_i^2/N_D$ and $n_{p0} = n_i^2/N_A$.

$p^+n$ means $N_A \gg N_D$. So $p_{n0} \gg n_{p0}$.` },
        { h: 'Add the bias', b: R`Forward bias multiplies **both** by the same $e^{V/V_T}$.

So far more holes sit at the edge of the n-side than electrons at the edge of the p-side.` },
        { h: 'Current is the slope', b: R`A taller line is a steeper line. The hole diffusion current is the bigger one.` }
      ],
      ans: R`Minority carriers are $n_i^2/N$: far more holes in the lightly doped n-side than electrons in the p-side. Bias scales both equally, so the hole diffusion current dominates. (27 words)`,
      trap: R`Words to get in: **minority carriers**, **lightly doped side**, **same factor**, **diffusion**.` }
  ]);

  /* ------------------------------------------------------------ 2.2 The pn junction: bands, depletion region and field */
  SSD.pextra('2', 'depl', [
    { id: 'x22a', refs: ['The field on the n-side'], marks: '2 + 6 + 2', lesson: '2.7',
      q: R`An unbiased pn diode has homogeneously doped regions: $N_A$ (p, on the left, $x < 0$) and $N_D$ (n, on the right, $x > 0$). The depletion widths are $w_p$ and $w_n$.

(i) Write the charge density $\rho(x)$ in the depletion region of the **n-type** material.

(ii) Using the Poisson equation, derive the electric field in the n-side depletion region. Leave $w_n$ in your answer.

(iii) In the p-side the field is $E(x) = -\dfrac{eN_A}{\varepsilon}\,(x + w_p)$. The field has only one value at $x = 0$. Use that to find the relation between $w_p$ and $w_n$.`,
      steps: [
        { h: '(i) What is left when the electrons have gone?', b: R`Ionised donors, which are positive:

$$\rho(x) = +e\,N_D \qquad (0 \le x \le w_n)$$` },
        { h: '(ii) Integrate Poisson once', b: R`$$\frac{dE}{dx} = \frac{\rho}{\varepsilon} = +\frac{eN_D}{\varepsilon} \;\Rightarrow\; E(x) = \frac{eN_D}{\varepsilon}\,x + C_1$$` },
        { h: 'Boundary condition', b: R`The field is zero at the **outer** edge of the depletion region, $x = +w_n$:

$$E(x) = \frac{eN_D}{\varepsilon}\,(x - w_n)$$

Inside the region $x < w_n$, so the field is **negative**. It points from n to p, the same way as on the p-side.` },
        { h: '(iii) Put $x = 0$ into both', b: R`n-side: $E(0) = -\dfrac{eN_D\,w_n}{\varepsilon}$

p-side: $E(0) = -\dfrac{eN_A\,w_p}{\varepsilon}$

They must be equal:

$$N_A\,w_p = N_D\,w_n$$

That is charge balance. And $|E(0)|$ is the peak field.` },
        { h: 'The finished picture', fig: { f: 's2b_depl', o: { NA: 1e16, ND: 4e16, notes: false } }, b: R`Charge: a box on each side, with equal areas. Field: a triangle with its tip at $x = 0$.` }
      ],
      ans: R`(i) $\rho = +eN_D$. (ii) $E(x) = \dfrac{eN_D}{\varepsilon}\,(x - w_n)$. (iii) $N_A\,w_p = N_D\,w_n$.`,
      trap: R`The same slips as in 2014 Q2(a): integrating between limits gives a **number**, not a function of $x$.

And mind the signs: the charge is **+** on the n-side, and the zero-field edge is at $x = +w_n$.` },

    { id: 'x22b', refs: ['The field triangle'], marks: '2 + 4 + 4', lesson: '2.7',
      q: R`An unbiased Si pn junction has $N_A = 4\,N_D$, a built-in potential $V_{bi} = 0.735$ V and a **total** depletion width of $3.34\times10^{-5}$ cm.

(i) Find the depletion width in each region.

(ii) Find the maximum absolute value of the electric field.

(iii) A reverse bias of 2.2 V is now applied. Find the new total depletion width and the new maximum field.`,
      steps: [
        { h: '(i) Charge balance', b: R`$$N_A\,w_p = N_D\,w_n \;\Rightarrow\; w_n = 4\,w_p$$

The total is $w_p + w_n = 5\,w_p$:

$$w_p = \frac{3.34\times10^{-5}}{5} = 6.68\times10^{-6}\ \text{cm} \qquad w_n = 2.67\times10^{-5}\ \text{cm}$$

Wider on the n-side, the lighter doped side.` },
        { h: '(ii) Find an expression first', b: R`No doping value is given, so $|E_{max}| = eN_Aw_p/\varepsilon$ cannot be used directly.

Use the triangle. The field is a triangle with base $W = w_p + w_n$ and height $|E_{max}|$. Its area is the voltage across the junction:

$$\tfrac12\,W\,|E_{max}| = V_{bi}$$` },
        { h: 'Substitute', b: R`$$|E_{max}| = \frac{2\,V_{bi}}{W} = \frac{2\times0.735}{3.34\times10^{-5}} = 4.4\times10^{4}\ \text{V/cm}$$` },
        { h: '(iii) What does the bias change?', b: R`On the sheet, both widths go as $(V_{bi} - V)^{1/2}$. Reverse bias means $V = -2.2$ V:

$$V_{bi} - V = 0.735 + 2.2 = 2.935\ \text{V}$$

That is 4 times $V_{bi}$, so the width **doubles**:

$$W' = 3.34\times10^{-5}\times\sqrt{\frac{2.935}{0.735}} = 6.67\times10^{-5}\ \text{cm}$$` },
        { h: 'New peak field', b: R`The area of the triangle is now $V_{bi} + 2.2$ V:

$$|E'_{max}| = \frac{2\times2.935}{6.67\times10^{-5}} = 8.8\times10^{4}\ \text{V/cm}$$

4 times the voltage gives twice the width and twice the field.` }
      ],
      ans: R`(i) $w_p = 6.68\times10^{-6}$ cm and $w_n = 2.67\times10^{-5}$ cm. (ii) $|E_{max}| = 2V_{bi}/W = 4.4\times10^{4}$ V/cm. (iii) $W' = 6.67\times10^{-5}$ cm and $|E'_{max}| = 8.8\times10^{4}$ V/cm.`,
      trap: R`The base of the triangle is the **total** width, $w_p + w_n$. In 2015 Q1(f) the doping was equal, so the total was $2w_p$. Here it is $5w_p$.` },

    { id: 'x22c', refs: ['Reverse bias and the blanks'], marks: '6 + 4', lesson: '2.4',
      q: R`A $pn^+$ diode has the p-Si on the left ($-X_p$ to 0) and the $n^+$-Si on the right (0 to $X_n$), with $N_D = 3\times N_A$. A battery is connected with its **+ terminal on the n-side**.

(i) Sketch the energy band diagram ($E_C$, $E_V$, $E_F$). Make it consistent with the relative doping.

(ii) Fill in the blanks, choosing from: forward, reverse, diffuse, drift, left-to-right, right-to-left, 1, 3, 9, larger, smaller.

- The diode is ........ biased.
- The barrier is ........ than with no bias.
- Minority electrons ........ from ........ across the depletion region.
- The depletion width in the p-type region is ... × ........ than that in the n-type region.`,
      steps: [
        { h: '(i) Which bias?', b: R`+ on the **n-side** is **reverse** bias. The n-side moves **down** by $e|V|$.` },
        { h: 'What the sketch needs', b: R`**Flat** bands in the two neutral regions.

**$E_F$ in the right place**: near $E_V$ on the p-side, near $E_C$ on the n-side. $E_{Fn}$ sits $e|V|$ **below** $E_{Fp}$.

**Curved** bands in the depletion region. The step is bigger than with no bias: $e(V_{bi} + |V|)$.` },
        { h: 'Make the doping show', fig: { f: 's2a_bias', o: { V: -0.6, NA: 1e16, ND: 3e16 } }, b: R`The n-side has 3 times the doping. So $E_F$ sits a little closer to its band there, and the depletion region reaches **3 times as far into the p-side**.` },
        { h: '(ii) The blanks', b: R`It is **reverse** biased.

The barrier is **larger** than with no bias.

Minority electrons are in the p-side, on the left. The field sweeps them across: they **drift** from **left-to-right**.

Charge balance $N_Aw_p = N_Dw_n$ with $N_D = 3N_A$ gives $w_p = 3w_n$: the p-side width is **3 × larger**.` }
      ],
      ans: R`Reverse biased. The barrier is larger. Minority electrons drift left-to-right. The p-side depletion width is 3 × larger.`,
      trap: R`Forward bias: majority carriers **diffuse** over a lowered barrier. Reverse bias: the few minority carriers **drift** down the field.

Read the battery before you fill in anything.` }
  ]);

  /* ------------------------------------------------------------ 2.3 Metal contacts: ohmic or Schottky */
  SSD.pextra('2', 'ms', [
    { id: 'x23a', refs: ['Pick a metal for n-Si'], marks: 10, lesson: '2.2',
      q: R`Choose a metal that gives an **ohmic** contact on n-Si with doping $N_D = 10^{17}\ \text{cm}^{-3}$. The electron affinity of Si is $\chi = 4.05$ eV. Prove your answer. Then say what kind of contact the other two metals make.

Work functions:

- aluminium, Al: $\phi = 4.1$ eV
- titanium, Ti: $\phi = 4.4$ eV
- tungsten, W: $\phi = 4.8$ eV`,
      steps: [
        { h: 'What does ohmic need on n-type?', b: R`The majority carriers (electrons) must **accumulate** at the contact: the bands bend **down** towards the metal.

For that, electrons must flow from the metal into the semiconductor when they touch:

$$\phi_m < \phi_s$$` },
        { h: 'Where is $E_F$ in this silicon?', b: R`It is n-type, so use $N_C$. That gives $E_C - E_F$ in one step:

$$E_C - E_F = kT\ln\frac{N_C}{N_D} = 0.026\,\ln\frac{3.2\times10^{19}}{10^{17}} = 0.15\ \text{eV}$$` },
        { h: 'Work function of the silicon', b: R`$$\phi_s = \chi + (E_C - E_F) = 4.05 + 0.15 = 4.20\ \text{eV}$$` },
        { h: 'Compare with the table', fig: { f: 's2a_ms', o: { type: 'n', rel: '<' } }, b: R`Al (4.1) is **smaller** than 4.20 eV: **ohmic**.

Ti (4.4) and W (4.8) are bigger. Electrons leave the silicon and the majority carriers are depleted: **Schottky**.` }
      ],
      ans: R`$\phi_s = 4.20$ eV. Ohmic on n-type needs $\phi_m < \phi_s$: **aluminium**. Ti and W give Schottky contacts.`,
      trap: R`The rule flips with the doping type. On p-type (2015 Q1(e)) ohmic needs $\phi_m > \phi_s$. On n-type it needs $\phi_m < \phi_s$.

Do not learn two rules. Ask: do the **majority carriers pile up**?` },

    { id: 'x23b', refs: ['Schottky barrier on n-Si'], marks: '2 + 4 + 2 + 2', lesson: '2.2',
      q: R`(i) Give the relationship between the work function of a metal contact and that of n-type Si needed to obtain a **Schottky** contact.

(ii) The n-type Si has a doping density of $10^{16}\ \text{cm}^{-3}$ and $\chi = 4.05$ eV. The metal has $\phi_m = 4.75$ eV. Give the absolute value of the work function difference between the metal and the n-type Si.

(iii) The Schottky barrier height is $\phi_B = |E_{cs} - E_F|$, where $E_{cs}$ is the bottom of the conduction band at the metal-semiconductor junction. Calculate $\phi_B$.

(iv) Which side must be positive to forward bias this contact?`,
      steps: [
        { h: '(i) Schottky on n-type', b: R`The electrons must be pushed away from the contact (depletion): bands bend **up** towards the metal.

$$\phi_m > \phi_s$$` },
        { h: '(ii) $E_F$ in the bulk', b: R`$$E_C - E_F = kT\ln\frac{N_C}{N_D} = 0.026\,\ln\frac{3.2\times10^{19}}{10^{16}} = 0.21\ \text{eV}$$` },
        { h: 'Work function difference', b: R`$$\phi_s = \chi + (E_C - E_F) = 4.05 + 0.21 = 4.26\ \text{eV}$$

$$|\phi_m - \phi_s| = 4.75 - 4.26 = 0.49\ \text{eV}$$

This is how far the bands bend. It plays the part of a built-in voltage: 0.49 V.` },
        { h: '(iii) Barrier = bulk plus bending', fig: { f: 's2a_ms', o: { type: 'n', rel: '>' } }, b: R`In the bulk, $E_C$ is 0.21 eV above $E_F$. Towards the junction the bands rise by another 0.49 eV:

$$\phi_B = 0.21 + 0.49 = 0.70\ \text{eV}$$` },
        { h: '(iv) Which way is forward?', b: R`Forward bias must make the bend **smaller**, so electrons can flow from the silicon into the metal.

Rule 5: the + side moves down. Put **+ on the metal**.` }
      ],
      ans: R`(i) $\phi_m > \phi_s$. (ii) 0.49 eV. (iii) $\phi_B = 0.70$ eV. (iv) The metal.`,
      trap: R`2018 Q1(b) went the other way: it gave the barrier and asked for the bending (barrier **minus** bulk).

The picture is the same: **barrier = bulk distance + bending**.` },

    { id: 'x23c', refs: ['A drain contact'], marks: 6, lesson: '2.2',
      q: R`An n-channel MOSFET has a metal drain contact on a heavily doped **$n^+$ drain**, which sits in a **p-type substrate**. No bias is applied.

Sketch the energy band diagram ($E_C$, $E_V$, $E_F$, $E_G$) along a line from the drain contact down through the drain into the substrate. Make the specific character of the contact clear.`,
      steps: [
        { h: 'Three materials in a row', b: R`Metal, then $n^+$ Si, then p-Si. No bias, so $E_F$ is one **flat** line through all three.` },
        { h: 'Metal to $n^+$: an ohmic contact', b: R`Source and drain contacts are always ohmic. On n-type that means **accumulation** of electrons: the bands bend **down** towards the metal.

In the $n^+$ region $E_F$ sits very close to $E_C$.` },
        { h: '$n^+$ to p: a pn junction', b: R`Going into the substrate the bands bend **up**, until $E_F$ is near $E_V$ in the p-region.

The depletion region lies almost entirely in the lighter doped p-side. $E_G$ is the same everywhere.` },
        { h: 'The finished sketch', fig: { f: 'x2_contact', o: { ch: 'n' } }, b: R`Down at the metal, flat in the drain, then up into the substrate.` }
      ],
      ans: R`Flat $E_F$. Bands bend down at the metal (ohmic, accumulation), stay flat in the $n^+$ with $E_F$ near $E_C$, then bend up through the $n^+p$ junction into the substrate.`,
      trap: R`This is 2014 Q3(a)(iii) with n and p swapped, so every bend flips.

Do not copy the shape from memory. Ask where the **majority carriers pile up**.` }
  ]);

  /* 2014 Q3(a)(iii) only had words: give it the drawn answer too (the p-channel twin of the sketch above). */
  SSD.pfigs([
    ['14-3a3', { h: 'The finished sketch', fig: { f: 'x2_contact', o: { ch: 'p' } }, b: R`Up at the metal, flat in the source, then down into the substrate.` }]
  ]);
})();
