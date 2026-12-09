/* Exam problems, Stage 4: the BJT. Real final-exam questions (2014 to 2018), sorted by question type. */
(function () {
  var R = String.raw;

  /* Figure 2.1(a) of the 2017 paper: ideal output characteristics of a pnp BJT. o.slope adds base width modulation to the top curve. */
  SSD.figs.p4_2017q = function (o) {
    o = o || {};
    var W = 580, H = 300, x0 = 90, y0 = 240, s = '';
    var X = function (v) { return x0 + v * 70; }, Y = function (i) { return y0 - i * 4000; };
    s += K.arrow(x0, y0, x0, 28, 'k') + K.arrow(x0, y0, X(5.9), y0, 'k');
    s += K.text(x0, 20, '−I_C (A)', { a: 'middle', c: 'sm' }) + K.text(X(5.9) + 4, y0 + 22, '−V_{CE} (V)', { a: 'end', c: 'sm' });
    s += K.line(X(1), 44, X(1), y0, 'gd') + K.line(X(5), 44, X(5), y0, 'gd');
    s += K.text(X(1), y0 + 20, '1', { a: 'middle', c: 'sm' }) + K.text(X(5), y0 + 20, '5', { a: 'middle', c: 'sm' });
    s += K.text(x0 - 8, Y(0.03) + 5, '0.03', { a: 'end', c: 'sm' }) + K.text(x0 - 8, Y(0.01) + 5, '0.01', { a: 'end', c: 'sm' });
    s += K.text(X(0.5), y0 - 12, '(I)', { a: 'middle', c: 'tm' }) + K.text(X(3), y0 - 12, '(II)', { a: 'middle', c: 'tm' });
    s += K.path('M' + x0 + ' ' + y0 + ' Q' + X(0.1) + ' ' + Y(0.01) + ' ' + X(0.4) + ' ' + Y(0.01) + ' L' + X(5) + ' ' + Y(0.01), 'k');
    s += K.text(X(5) + 8, Y(0.01) + 5, 'I_B = −10 µA', { c: 'sm' });
    s += K.path('M' + x0 + ' ' + y0 + ' Q' + X(0.3) + ' ' + Y(0.03) + ' ' + X(1) + ' ' + Y(0.03), 'k');
    if (o.slope) {
      s += K.line(X(1), Y(0.03), X(5), Y(0.03), 'gd') + K.text(X(5) + 8, Y(0.03) + 5, 'ideal: flat', { c: 'sm tm' });
      s += K.line(X(1), Y(0.03), X(5), Y(0.046), 'bl') + K.circ(X(5), Y(0.046), 4.5, 'el') + K.text(X(5) + 10, Y(0.046) + 5, '0.046 A', { c: 'sm tbl' });
      s += K.note(X(1.3), Y(0.046) + 2, 'slope = g_o = 4 mS', { to: [X(2.6), Y(0.0364) - 4] });
    } else {
      s += K.line(X(1), Y(0.03), X(5), Y(0.03), 'k') + K.text(X(5) + 8, Y(0.03) + 5, 'I_B = −30 µA', { c: 'sm' });
    }
    return K.svg(W, H, s, { label: o.slope ? 'The minus 30 microamp curve with base width modulation: from 0.03 A at 1 V it rises in a straight line to 0.046 A at 5 V' : 'Ideal pnp output characteristics: collector current flat at 0.01 A for a base current of minus 10 microamps and at 0.03 A for minus 30 microamps. Region I is below 1 V, region II is from 1 V to 5 V' });
  };

  /* Figure 1.3 of the 2016 paper: npn cross section with four carrier arrows, and an output characteristic with two bias points */
  SSD.figs.p4_2016c = function () {
    var W = 660, H = 270, s = '', ys = [172, 138, 104, 70];
    s += K.rect(30, 70, 100, 130, 'f-n') + K.rect(130, 70, 100, 130, 'f-p') + K.rect(230, 70, 100, 130, 'f-n') + K.rect(30, 70, 300, 130, 'k') + K.line(130, 70, 130, 200, 'k') + K.line(230, 70, 230, 200, 'k');
    s += K.text(80, 166, 'E', { a: 'middle', c: 'tb' }) + K.text(80, 187, 'n^+-Si', { a: 'middle', c: 'sm' }) + K.text(180, 166, 'B', { a: 'middle', c: 'tb' }) + K.text(180, 187, 'p-Si', { a: 'middle', c: 'sm' }) + K.text(280, 166, 'C', { a: 'middle', c: 'tb' }) + K.text(280, 187, 'n-Si', { a: 'middle', c: 'sm' });
    s += K.arrow(112, 98, 152, 98, 'k') + K.text(106, 103, '(A)', { a: 'end', c: 'sm' }) + K.arrow(152, 124, 112, 124, 'k') + K.text(106, 129, '(B)', { a: 'end', c: 'sm' });
    s += K.arrow(212, 98, 252, 98, 'k') + K.text(206, 103, '(C)', { a: 'end', c: 'sm' }) + K.arrow(252, 124, 212, 124, 'k') + K.text(206, 129, '(D)', { a: 'end', c: 'sm' });
    s += K.text(180, 232, '(a) cross section, common emitter', { a: 'middle', c: 'sm tm' });
    s += K.arrow(420, 200, 420, 36, 'k') + K.arrow(420, 200, 640, 200, 'k') + K.text(420, 28, 'I_C', { a: 'middle', c: 'sm' }) + K.text(640, 220, 'V_{CE}', { a: 'end', c: 'sm' });
    ys.forEach(function (y) { s += K.path('M420 200 Q424 ' + y + ' 438 ' + y + ' L625 ' + (y - 8), 'k'); });
    s += K.circ(570, 104 - 5.6, 5, 'pt') + K.text(570, 84, '(1)', { a: 'middle', c: 'tb' });
    s += K.circ(426.5, 128, 5, 'pt') + K.text(412, 133, '(2)', { a: 'end', c: 'tb' });
    s += K.text(530, 232, '(b) output characteristic', { a: 'middle', c: 'sm tm' });
    return K.svg(W, H, s, { label: 'Left: npn cross section. At the emitter-base junction arrow A points from emitter to base and arrow B from base to emitter. At the base-collector junction arrow C points from base to collector and arrow D from collector to base. Right: output characteristic with bias point 1 on the flat part and bias point 2 on the steep part near the origin' });
  };

  var BJT16 = R`An npn BJT has layers shorter than the minority carrier diffusion lengths. The contacts are ideal.

- **Emitter**: 0.4 µm thick, area 40 × 40 µm², doping $5\times10^{18}\ \text{cm}^{-3}$, minority diffusion constant $4\ \text{cm}^2/\text{s}$
- **Base**: 0.8 µm thick, area 50 × 50 µm², doping $5\times10^{16}\ \text{cm}^{-3}$, diffusion constant $20\ \text{cm}^2/\text{s}$
- **Collector**: 1 µm thick, area 60 × 60 µm², doping $10^{16}\ \text{cm}^{-3}$, diffusion constant $10\ \text{cm}^2/\text{s}$

Bias: 0.26 V **forward** across the E-B junction, 1 V **reverse** across the B-C junction.`;

  SSD.pset({
    id: '4', title: 'Stage 4 problems: the BJT',
    intro: 'Do these after the Stage 4 lessons. The BJT was a **30% long question in 4 of the 5 papers**, plus short parts in Q1.\n\nA BJT is the pn diode twice, so Stage 2 carries straight over: edge value = bulk value $\\times\\, e^{V/V_T}$, and **every current is the slope of a minority carrier line**.',
    types: [
      /* ------------------------------------------------------------ 4.1 */
      { id: 'band', name: 'Band diagram and bias: which mode?',
        spot: '"Sketch the **energy band diagram** of a BJT", or a bias point on the output characteristic asking **forward or reverse** for each junction.',
        steps: ['Modes: **forward active** = E-B forward, B-C reverse. **Saturation** = both forward. **Cut-off** = both reverse.', 'Forward bias on a junction: barrier **lower**, depletion region **thinner**. Reverse bias: barrier **higher**, depletion region **wider**.', 'Draw the base first and keep its $E_F$ fixed. Shift the emitter $E_F$ by $eV_{BE}$ and the collector $E_F$ by $eV_{BC}$.', 'Show the doping: $E_F$ is closest to its band in the heaviest doped region (the emitter). Each depletion region reaches further into the **lighter** doped side.', 'Bands are **flat** in the three neutral regions. The only slopes are inside the two depletion regions.'],
        items: [
          { id: '18-3ab', refs: ['2018 Q3(a)', '2018 Q3(b)'], marks: '10 + 5', lesson: '4.3',
            q: R`(a) Draw the energy band diagram ($E_C$, $E_V$, $E_F$) from emitter through base into the collector of an $n^+pn$ bipolar junction transistor in **forward active** mode. Indicate the amplitude of the voltage drops $|V_{BE}|$ and $|V_{BC}|$ on the drawing and include the depletion regions.

(b) Give the main carrier transport process (drift or diffusion) through each region of the "short" BJT in forward active mode:

- (i) the emitter region
- (ii) the emitter-base depletion region
- (iii) the base region
- (iv) the base-collector depletion region
- (v) the collector region`,
            steps: [
              { h: '(a) Which junction gets which bias?', b: R`Forward active: **E-B forward**, **B-C reverse**.` },
              { h: 'Draw the three flat parts', b: R`$n^+$ emitter: $E_F$ very close to $E_C$.

p base: $E_F$ near $E_V$.

n collector: $E_F$ near $E_C$, but not as close as in the emitter (lighter doping).

The bands are **flat** in all three neutral regions.` },
              { h: 'Shift the Fermi levels', b: R`Keep the base $E_F$ fixed.

Emitter: its $E_F$ sits $e|V_{BE}|$ **above** the base $E_F$. The E-B barrier is lowered.

Collector: its $E_F$ sits $e|V_{BC}|$ **below** the base $E_F$. The B-C barrier is raised.

Mark both steps with an arrow and label them.`, fig: { f: 's4a_band', o: { fE: 0.6, fC: -1 } } },
              { h: 'Depletion regions', b: R`E-B (forward): **thin**, and almost all of it in the base, the lighter side.

B-C (reverse): **wide**.

Shade both.` },
              { h: '(b) Drift or diffusion?', b: R`A short BJT is a diffusion device. Carriers diffuse where the bands are flat, and they also diffuse **over** the lowered E-B barrier.

Only the reverse biased B-C depletion region has a strong field. Carriers are swept down it: **drift**.

(i) diffusion, (ii) diffusion, (iii) diffusion, (iv) **drift**, (v) diffusion.` }
            ],
            ans: R`Flat bands in emitter, base and collector. Emitter $E_F$ raised by $e|V_{BE}|$, collector $E_F$ lowered by $e|V_{BC}|$. Thin E-B and wide B-C depletion regions. Transport is diffusion everywhere except **drift** through the B-C depletion region.`,
            trap: R`Marks for (a): 4 for the correct Fermi level differences, 2 for the voltage shifts, 4 for the general band diagram.` },

          { id: '15-3a', refs: ['2015 Q3(a)'], marks: 10, lesson: '4.3',
            q: R`Sketch the energy band diagram ($E_C$, $E_V$, $E_F$, $E_G$) of an $n^+pn$ bipolar junction transistor in **forward active** mode.

The emitter doping is higher than the base and collector doping, which are **the same**. Include the depletion regions and make sure all relative distances are correct.`,
            steps: [
              { h: 'Fermi level shifts [3 marks]', b: R`Compared with the base: the emitter $E_F$ goes **up** (forward bias) and the collector $E_F$ goes **down** (reverse bias).

The barriers change to match: lower at E-B, higher at B-C.`, fig: { f: 's4a_band', o: { fE: 0.6, fC: -1 } } },
              { h: 'Show the doping [3 marks]', b: R`Emitter: $E_C$ very close to $E_F$. Collector: $E_C$ further from $E_F$.

Base and collector have the **same** doping. So the gap $E_C - E_F$ in the collector is the same size as $E_F - E_V$ in the base. Draw them equal.` },
              { h: 'Depletion widths [3 marks]', b: R`Each depletion region extends into the **lighter** doped side.

E-B: almost all in the base. B-C: equal doping, so half in the base and half in the collector.

The forward biased one (E-B) must be **narrower in total** than the reverse biased one (B-C).` },
              { h: 'Label everything [1 mark]', b: R`$E_C$, $E_V$ and $E_F$ in each region, and $E_G$.` }
            ],
            ans: R`Emitter $E_F$ up, collector $E_F$ down. Flat bands in the three neutral regions. $E_C - E_F$ (collector) equal to $E_F - E_V$ (base). E-B depletion thin and in the base; B-C depletion wide and shared equally.`,
            trap: R`The main error was a **slope in the base**. "BJT: diffusion transport", so the only slopes are across the junctions.` },

          { id: '16-1c12', refs: ['2016 Q1(c)(i)', '2016 Q1(c)(ii)'], marks: '4 + 2', lesson: '4.7', fig: 'p4_2016c',
            q: R`An npn BJT is biased in common-emitter configuration. Two bias points are marked on its output characteristic: point **(1)** on the flat part, point **(2)** on the steep rising part near the origin.

(i) Give the bias condition (forward or reverse) across the E-B and the B-C junction for bias points (1) and (2).

(ii) Which type of carriers (electrons, holes or both) needs to be injected into the base by the base current at bias point (1)?`,
            steps: [
              { h: 'Name the region each point is in', b: R`Flat part: **forward active**.

Steep part at low $V_{CE}$: **saturation**.`, fig: { f: 's4b_regions', o: { steps: false } } },
              { h: 'Translate into junction bias', b: R`Point (1), forward active: E-B **forward**, B-C **reverse**.

Point (2), saturation: E-B **forward**, B-C **forward**.` },
              { h: '(ii) What is the base made of?', b: R`The base is p-type. Its contact supplies the majority carriers of the base: **holes**.

They replace the holes that are injected into the emitter.` }
            ],
            ans: R`(1) E-B forward, B-C reverse. (2) E-B forward, B-C forward. The base current injects **holes**.` },

          { id: '14-1f', refs: ['2014 Q1(f)'], marks: 4, lesson: '4.3',
            q: R`An npn BJT has node voltages $V_E$, $V_B$ and $V_C$ on its emitter, base and collector contacts. Its operating point is on the **flat part** of the common-emitter output characteristic.

Give the relationship between $V_E$ and $V_B$, and between $V_B$ and $V_C$.`,
            steps: [
              { h: 'Flat part = forward active', b: R`E-B forward, B-C reverse.` },
              { h: 'Forward bias: the p-side is higher', b: R`At E-B the base is the p-side. Forward means $V_B > V_E$.` },
              { h: 'Reverse bias: the n-side is higher', b: R`At B-C the collector is the n-side. Reverse means $V_C > V_B$.` }
            ],
            ans: R`$V_E < V_B$ (forward biased pn diode) and $V_B < V_C$ (reverse biased pn diode).`,
            trap: R`The marker called this basic knowledge for analogue electronics. Do not drop these 4 marks.` }
        ] },

      /* ------------------------------------------------------------ 4.2 */
      { id: 'minor', name: 'Minority carrier profiles',
        spot: '"Sketch" or "calculate" the **minority carrier concentration** in the emitter, base and collector.',
        steps: ['Bulk minority value in each region: $n_i^2/\\text{doping}$. The heaviest doped region (the emitter) has the **fewest**.', 'At each depletion edge: bulk value $\\times\\, e^{V/V_T}$, with $V$ the bias on **that** junction. Forward: huge. Reverse: about zero.', 'At an ideal (ohmic) contact: back to the **bulk** value.', 'Short layers: join the points with **straight lines**. They start and end at the depletion edges, not at the junction.', 'If it asks for **excess** carriers, subtract the bulk value: zero at the contacts, **negative** at a reverse biased edge.'],
        items: [
          { id: '16-2bc', refs: ['2016 Q2(b)', '2016 Q2(c)'], marks: '6 + 6', lesson: '4.4',
            q: BJT16 + R`

(b) Calculate the minority carrier concentration at the contacts and at the edges of the depletion regions.

(c) Plot the minority carrier concentration along $x$ in each layer. Take the depletion region at the B-C junction into account. Label the axes.`,
            steps: [
              { h: '(b) Bulk minority values: $n_i^2$ over the doping', b: R`$$p_{E0} = \frac{(1.45\times10^{10})^2}{5\times10^{18}} = 42\ \text{cm}^{-3}$$

$$n_{B0} = \frac{(1.45\times10^{10})^2}{5\times10^{16}} = 4.2\times10^{3}\ \text{cm}^{-3}$$

$$p_{C0} = \frac{(1.45\times10^{10})^2}{10^{16}} = 2.1\times10^{4}\ \text{cm}^{-3}$$

Ideal contacts: these are also the values **at the emitter contact** (42) and **at the collector contact** ($2.1\times10^4$).` },
              { h: 'E-B edges: forward 0.26 V', b: R`$e^{0.26/0.026} = e^{10} = 2.2\times10^{4}$

Emitter side: $p'_E = 42\times2.2\times10^{4} = 9.3\times10^{5}\ \text{cm}^{-3}$

Base side: $n'_B = 4.2\times10^{3}\times2.2\times10^{4} = 9.3\times10^{7}\ \text{cm}^{-3}$` },
              { h: 'B-C edges: reverse 1 V', b: R`$e^{-1/0.026} = 2\times10^{-17}$

Base side: $n''_B = 8\times10^{-14} \approx 0$

Collector side: $p''_C = 4\times10^{-13} \approx 0$` },
              { h: '(c) Plot: three straight lines', b: R`Emitter: from 42 at the contact up to $9.3\times10^{5}$ at the E-B edge.

Base: from $9.3\times10^{7}$ at the E-B edge down to 0 at the edge of the B-C depletion region.

Collector: from 0 at the B-C edge up to $2.1\times10^{4}$ at the contact.

Axes: concentration (cm⁻³) against $x$. Mark the depletion region edges with dashed lines.`, fig: { f: 's4a_minor', o: { fE: 0.6, fC: -1 } } }
            ],
            ans: R`Contacts: 42 (emitter) and $2.1\times10^{4}$ (collector) cm⁻³. E-B edges: $9.3\times10^{5}$ (emitter side) and $9.3\times10^{7}$ (base side). B-C edges: about 0 on both sides. Straight lines in between.`,
            trap: R`Marks for the plot: 3 for the correct differences in carrier concentration, 2 for drawing to the depletion region edges, 1 for straight lines. The different layer areas do **not** matter here. They only come in when you calculate currents.` },

          { id: '15-3b', refs: ['2015 Q3(b)'], marks: 10, lesson: '4.4',
            q: R`An $n^+pn$ BJT is in forward active mode. The base and collector doping are the same.

Sketch the **excess** minority carrier concentration as a function of distance in each region. Indicate the minority carrier type in each region and give the expression for the excess minority carrier concentration at each junction. Include the depletion regions and make sure all relative distances are correct.`,
            steps: [
              { h: 'Excess = actual minus bulk', b: R`$\Delta p = p - p_0$.

At an ohmic contact there is **no excess**: each line is at zero there. [2 marks]` },
              { h: 'Carrier types', b: R`Emitter (n): holes. Base (p): electrons. Collector (n): holes.` },
              { h: 'At the E-B junction: forward, $V > 0$ [2 marks]', b: R`$$\Delta p'_E = p_{E0}\left(e^{V_{BE}/V_T} - 1\right) \qquad \Delta n'_B = n_{B0}\left(e^{V_{BE}/V_T} - 1\right)$$

Both positive. $\Delta p'_E < \Delta n'_B$ because the emitter is more heavily doped.` },
              { h: 'At the B-C junction: reverse, $V < 0$ [2 marks]', b: R`$$\Delta n''_B = n_{B0}\left(e^{-|V_{BC}|/V_T} - 1\right) \approx -n_{B0} \qquad \Delta p''_C \approx -p_{C0}$$

Both **negative**: a deficit. Base and collector have the same doping, so the two are **equal**.` },
              { h: 'Draw', b: R`Straight lines.

Emitter: 0 at the contact, up to $\Delta p'_E$ at the E-B edge.

Base: $\Delta n'_B$ at the E-B edge, down to the small negative $\Delta n''_B$.

Collector: the small negative $\Delta p''_C$, back up to 0 at the contact.

Start and stop each line at the **edge of a depletion region**.` }
            ],
            ans: R`Excess is zero at the contacts, large and positive at the E-B edges (larger on the base side), and slightly negative and equal at the two B-C edges. All lines straight, drawn between depletion edges.`,
            trap: R`Main mistake: the values of the **deficit** at the reverse biased B-C junction. "Another classical mistake is to draw the carrier concentration rather than the excess carrier concentration."` },

          { id: '17-2a', refs: ['2017 Q2(a)'], marks: 6, lesson: '4.4', fig: 'p4_2017q',
            q: R`The output characteristics of an ideal **pnp** BJT with short layers are given. Region (I) is the steep part below 1 V, region (II) the flat part.

Sketch the minority carrier concentrations in the emitter, base and collector for the BJT biased in **region (II)**. Show the depletion widths, define all material parameters in the different layers, and give symbols for the voltages across the junctions.`,
            steps: [
              { h: 'What is region (II)?', b: R`The flat part: **forward active**. E-B forward ($V_{EB} > 0$), B-C reverse ($V_{CB} < 0$).` },
              { h: 'pnp: swap the carriers', b: R`Emitter ($p^+$): minority **electrons**, bulk value $n_{p0}$.

Base (n): minority **holes**, bulk value $p_{n0}$.

Collector (p): minority **electrons**.` },
              { h: 'Draw the three lines', b: R`Emitter: the bulk value at the contact, rising to $n'_p = n_{p0}\,e^{V_{EB}/V_T}$ at the E-B edge.

Base: $p'_n = p_{n0}\,e^{V_{EB}/V_T}$ at the E-B edge, falling to $p''_n \approx 0$ at the B-C edge.

Collector: about 0 at the B-C edge, rising to the bulk value at the contact.`, fig: { f: 's4b_slopes', o: { steps: false } } },
              { h: 'Define the widths and voltages', b: R`$X_E$, $W_B$ and $X_C$ are the widths of the **neutral** regions: the layer width minus the depletion regions.

Shade both depletion regions. Label $V_{EB}$ across the first and $V_{BC}$ across the second.` }
            ],
            ans: R`Forward active pnp. Electrons in the emitter rise to $n'_p$ at the E-B edge. Holes in the base fall from $p'_n$ to about zero. Electrons in the collector rise from about zero to their bulk value. $X_E$, $W_B$, $X_C$ are measured between depletion edges.`,
            trap: R`"The main error was not defining all parameters." You need them for the current expressions in the next part.` }
        ] },

      /* ------------------------------------------------------------ 4.3 */
      { id: 'gain', nav: 'Currents and gain', name: 'The three currents and the gain',
        spot: '"Give the expressions for $I_E$, $I_B$, $I_C$", "calculate the currents", "current gain $\\beta$", or "what happens to $I_C$ if ... changes".',
        steps: ['Every current is the **slope** of a minority carrier line: $I = e\\,A\\,D \\times \\text{slope}$. Slope = (edge value − value at the other end) ÷ neutral width.', '**$I_C$** = the slope in the **base**. Carriers that cross from emitter to collector.', '**$I_B$** = the slope in the **emitter**. Carriers injected back from base into emitter.', '$I_E = I_C + I_B$ and $\\beta = I_C / I_B$.', 'Forward active: ignore the B-C leakage, unless the question tells you not to.'],
        items: [
          { id: '17-2bc', refs: ['2017 Q2(b)', '2017 Q2(c)'], marks: '6 + 3', lesson: '4.5', fig: 'p4_2017q',
            q: R`A **pnp** BJT with short layers is biased in region (II) of its output characteristic.

Emitter-base bias $V_{EB}$, area $A$, neutral widths $X_E$ (emitter) and $W_B$ (base). Minority carriers: electrons in the emitter (bulk value $n_{p0}$, diffusion constant $D_n$) and holes in the base ($p_{n0}$, $D_p$).

(b) Give the expressions for $I_E$, $I_C$ and $I_B$ in terms of material parameters and junction bias voltages. Make appropriate assumptions to simplify them.

(c) Calculate $I_E$ and $I_B$ for $I_C = 1$ mA in region (II), ignoring base width modulation.`,
            steps: [
              { h: '(b) Emitter current: both slopes at the E-B junction', b: R`$$I_E = eA\,D_p\,\frac{p'_n - p''_n}{W_B} + eA\,D_n\,\frac{n'_p - n_{p0}}{X_E}$$

First term: holes diffusing across the base. Second term: electrons diffusing into the emitter.`, fig: { f: 's4b_slopes', o: { steps: false } } },
              { h: 'Simplify', b: R`Forward bias makes the edge values huge: $p'_n \gg p''_n$ and $n'_p \gg n_{p0}$. Drop the small ones.

Edge values: $p'_n = p_{n0}\,e^{V_{EB}/V_T}$ and $n'_p = n_{p0}\,e^{V_{EB}/V_T}$.

$$I_E \approx eA\,\frac{D_p\,p_{n0}}{W_B}\,e^{V_{EB}/V_T} + eA\,\frac{D_n\,n_{p0}}{X_E}\,e^{V_{EB}/V_T}$$` },
              { h: 'Split it into collector and base current', b: R`Neglect the leakage from collector into base. Then the first term is $I_C$ and the second is $I_B$:

$$I_C \approx eA\,\frac{D_p\,p_{n0}}{W_B}\,e^{V_{EB}/V_T} \qquad I_B \approx eA\,\frac{D_n\,n_{p0}}{X_E}\,e^{V_{EB}/V_T}$$` },
              { h: '(c) Read the gain off the graph', b: R`No material parameters are given, so use the curves. In region (II):

$$\beta = \frac{I_C}{I_B} = \frac{0.03}{30\times10^{-6}} = 1000$$` },
              { h: 'Use it', b: R`$$I_B = \frac{I_C}{\beta} = \frac{10^{-3}}{1000} = 1\ \mu\text{A}$$

$$I_E = I_C + I_B = 1.001\ \text{mA}$$` }
            ],
            ans: R`$I_C \approx eA\,D_p\,p_{n0}\,e^{V_{EB}/V_T}/W_B$ and $I_B \approx eA\,D_n\,n_{p0}\,e^{V_{EB}/V_T}/X_E$, with $I_E = I_C + I_B$. From the graph $\beta = 1000$, so $I_B = 1\ \mu$A and $I_E = 1.001$ mA.`,
            trap: R`Common mistakes in (b): leaving $V$ undefined, a "$-1$" in the wrong place, and not simplifying although the question asked for it. In (c): not seeing that $\beta$ can be read off the given curves, and getting $I_E < I_C$ from a sign error.` },

          { id: '16-2d', refs: ['2016 Q2(d)'], marks: 9, lesson: '4.5',
            q: BJT16 + R`

From the earlier parts, the minority carrier concentrations at the edges of the E-B depletion region are $p'_E = 9.3\times10^{5}\ \text{cm}^{-3}$ (emitter side) and $n'_B = 9.3\times10^{7}\ \text{cm}^{-3}$ (base side).

Calculate the emitter, base and collector current, taking the depletion region at the B-C junction into account.`,
            steps: [
              { h: 'Plan', b: R`Forward active, so neglect the B-C leakage.

$I_C$ = electron slope in the base. $I_B$ = hole slope in the emitter. $I_E$ = the sum.

The base slope needs the **neutral** base width. So first find how far the B-C depletion region reaches into the base.` },
              { h: 'Built-in voltage of the B-C junction', b: R`$$V_{bi} = 0.026\,\ln\frac{5\times10^{16}\times10^{16}}{(1.45\times10^{10})^2} = 0.74\ \text{V}$$` },
              { h: 'Depletion width in the base (formula sheet, with $V = -1$ V)', b: R`$$w_p = \left[\frac{2\varepsilon\,(V_{bi} - V)\,N_D}{e\,(N_A + N_D)\,N_A}\right]^{1/2} = \left[\frac{2\times11\times8.85\times10^{-14}\times1.74\times10^{16}}{1.6\times10^{-19}\times6\times10^{16}\times5\times10^{16}}\right]^{1/2} = 8.4\times10^{-6}\ \text{cm}$$

That is 0.084 µm. Neutral base: $0.8 - 0.084 = 0.716$ µm $= 7.16\times10^{-5}$ cm.` },
              { h: 'Collector current: the slope in the base', b: R`Base area: $(50\times10^{-4})^2 = 2.5\times10^{-5}\ \text{cm}^2$.

$$I_C = eA_B D_B\,\frac{n'_B}{W_B - w_p} = 1.6\times10^{-19}\times2.5\times10^{-5}\times20\times\frac{9.3\times10^{7}}{7.16\times10^{-5}} = 1.0\times10^{-10}\ \text{A}$$` },
              { h: 'Base current: the slope in the emitter', b: R`Emitter area: $(40\times10^{-4})^2 = 1.6\times10^{-5}\ \text{cm}^2$.

$$I_B = eA_E D_E\,\frac{p'_E}{X_E} = 1.6\times10^{-19}\times1.6\times10^{-5}\times4\times\frac{9.3\times10^{5}}{0.4\times10^{-4}} = 2.4\times10^{-13}\ \text{A}$$` },
              { h: 'Emitter current', b: R`$$I_E = I_C + I_B \approx 1.0\times10^{-10}\ \text{A}$$

The gain is $\beta = I_C/I_B \approx 440$.` }
            ],
            ans: R`$I_C \approx 1.0\times10^{-10}$ A, $I_B \approx 2.4\times10^{-13}$ A, $I_E \approx 1.0\times10^{-10}$ A.`,
            trap: R`Marks: 1 for $V_{bi}$, 2 for the depletion width, 4 for the emitter current expression, 2 for the numbers. Work in **cm**. This is the only part where the different layer areas matter: each current uses the area of the layer its slope is in.` },

          { id: '15-3c', refs: ['2015 Q3(c)'], marks: '6 + 4', lesson: '4.6',
            q: R`An $n^+pn$ BJT in forward active mode has emitter width $L_E$, base width $W_B$ and collector width $L_C$.

(i) Derive simplified expressions for the emitter, base and collector current densities $J_E$, $J_B$ and $J_C$ as a function of excess carrier concentrations and material parameters. **Do not neglect the leakage current from collector into the base.** Make sure the symbols distinguish clearly between the different BJT regions.

(ii) Show that the current gain $\beta$ **increases** when the leakage current from collector into the base is taken into account, compared with when it is neglected.`,
            steps: [
              { h: 'Use slopes, not the diode formula', b: R`All three minority carrier lines are straight. So each current density is $eD\times\dfrac{\text{excess}}{\text{width}}$.

Excess at the E-B edges: $\Delta p'_E$ (emitter) and $\Delta n'_B$ (base). At the reverse biased B-C edge in the collector: $\Delta p''_C$, which is negative.` },
              { h: 'Emitter', b: R`$$J_E = \frac{eD_{nB}\,\Delta n'_B}{W_B} + \frac{eD_{pE}\,\Delta p'_E}{L_E}$$

Electrons across the base, plus holes into the emitter. (The excess at the B-C end of the base is ignored: it is negligible next to $\Delta n'_B$.)` },
              { h: 'Collector, with the leakage', b: R`$$J_C = \frac{eD_{nB}\,\Delta n'_B}{W_B} + \frac{eD_{pC}\,|\Delta p''_C|}{L_C}$$

The second term is the leakage $J_L$: holes from the collector swept into the base.` },
              { h: 'Base = the difference', b: R`$$J_B = J_E - J_C = \frac{eD_{pE}\,\Delta p'_E}{L_E} - \frac{eD_{pC}\,|\Delta p''_C|}{L_C}$$` },
              { h: '(ii) Compare the two gains', b: R`Without leakage:

$$\beta = \frac{J_C}{J_B} = \frac{D_{nB}\,\Delta n'_B\,/\,W_B}{D_{pE}\,\Delta p'_E\,/\,L_E}$$

With leakage:

$$\beta' = \frac{J_C + J_L}{J_B - J_L}$$

The top got bigger and the bottom got smaller. So $\beta' > \beta$.` }
            ],
            ans: R`$J_E$ = base slope + emitter slope. $J_C$ = base slope + leakage. $J_B = J_E - J_C$ = emitter slope − leakage. With leakage $\beta' = (J_C + J_L)/(J_B - J_L)$, which is larger than $\beta$. (These are magnitudes. The official answer carries a minus sign for the current direction.)`,
            trap: R`The major weakness: going back to the pn diode equations on the formula sheet instead of using the straight lines from the sketch. That gave wrong voltages in the exponentials, diffusion lengths where material lengths belong, and sign errors in the leakage. In (ii): no marks if the argument was not consistent with (i).` },

          { id: '14-1g', refs: ['2014 Q1(g)'], marks: 6, lesson: '4.6',
            q: R`Two npn BJTs have exactly the same dimensions and material parameters. The only difference is the doping density in the emitter: $N_{E1} > N_{E2}$.

Under the same biasing conditions, will $I_{C1}$ be $>$, $<$ or $=$ $I_{C2}$? Verify your answer.`,
            steps: [
              { h: 'Write the E-B current as two slopes', b: R`$$J_{tot} = J_n + J_p = \frac{eD_n\,n_i^2}{N_A\,W_B}\left(e^{V/V_T} - 1\right) + \frac{eD_p\,n_i^2}{N_D\,X_E}\left(e^{V/V_T} - 1\right)$$

$N_A$: base doping. $W_B$: base width. $N_D$: emitter doping. $X_E$: emitter width.` },
              { h: 'Which term is the collector current?', b: R`The collector current is the electron diffusion current in the **base**: the first term, $J_n$.` },
              { h: 'Is the emitter doping in it?', b: R`No. $J_n$ contains only the **base** doping $N_A$, and that is the same in both transistors.` },
              { h: 'So what does change?', b: R`The second term: the base current. A heavier doped emitter gives a smaller $I_B$ and so a larger $\beta$.` }
            ],
            ans: R`$I_{C1} = I_{C2}$. The emitter doping only changes $I_B$, and with it the gain $\beta$.`,
            trap: R`"A surprising number of students verify their answer with words rather than doing some simple maths." Arguments that started from $\beta$ all reached the wrong conclusion: they assume $I_C$ changes, when it is $I_B$ that changes.` },

          { id: '16-1c3', refs: ['2016 Q1(c)(iii)'], marks: 4, lesson: '4.6', fig: 'p4_2016c',
            q: R`The cross section of an npn BJT shows four arrows for the carrier injection at bias point (1), forward active:

- **(A)** from emitter into base
- **(B)** from base into emitter
- **(C)** from base into collector
- **(D)** from collector into base

(A) to (D) stand for the currents that go with each arrow. Give the expression for the current gain in terms of (A), (B), (C), (D).`,
            steps: [
              { h: 'Name each arrow', b: R`(A): electrons injected from the emitter into the base.

(B): holes injected from the base into the emitter.

(C): electrons collected from the base into the collector.

(D): the small leakage of holes from the collector into the base.` },
              { h: 'Collector current', b: R`The electrons arriving in the collector: (C).` },
              { h: 'Base current', b: R`The base contact has to supply the holes that leave into the emitter, (B). The leakage (D) already brings some holes into the base, so the contact supplies **(B) − (D)**.` },
              { h: 'Gain', b: R`$$\beta = \frac{I_C}{I_B} = \frac{(C)}{(B) - (D)}$$` }
            ],
            ans: R`$\beta = \dfrac{(C)}{(B) - (D)}$. The leakage (D) is tiny, so $\beta \approx (C)/(B)$.` },

          { id: '17-1j', refs: ['2017 Q1(j)'], marks: 2, lesson: '4.5',
            q: R`Which region in the short BJT determines the magnitude of the collector current?`,
            steps: [{ h: 'Where is the slope that makes $I_C$?', b: R`The collector current is the diffusion current of minority carriers across the **base**. Its size is set by the base: the base doping (how many minority carriers) and the base width (how steep the line).` }],
            ans: R`The base.` }
        ] },

      /* ------------------------------------------------------------ 4.4 */
      { id: 'ss', nav: 'Small-signal model', name: 'Small-signal model and base width modulation',
        spot: 'An **equivalent circuit** (a resistor at the input, a current source and a resistor at the output), or the words **transconductance**, **output conductance**, **base width modulation**.',
        steps: ['Small signal: the AC voltage is much smaller than $V_T$ (26 mV), so the exponential looks like a straight line.', 'Every component is a **slope** of a DC curve at the bias point. Write it as a derivative, then work it out.', 'Transconductance: $g_m = \\dfrac{\\partial I_C}{\\partial V_{BE}} = \\dfrac{I_C}{V_T}$. The current source is $g_m\\,v_{be}$.', 'Input resistance: $r_\\pi = \\dfrac{\\partial V_{BE}}{\\partial I_B} = \\dfrac{V_T}{I_B} = \\dfrac{\\beta}{g_m}$.', 'Output resistance: $r_o = \\dfrac{\\partial V_{CE}}{\\partial I_C}$, and $g_o = 1/r_o$. It comes from **base width modulation**: more $|V_{CE}|$, wider B-C depletion region, shorter neutral base, steeper line, more $I_C$.'],
        items: [
          { id: '17-2def', refs: ['2017 Q2(d)', '2017 Q2(e)', '2017 Q2(f)'], marks: '6 + 3 + 6', lesson: '4.8', fig: 'p4_2017q',
            q: R`A pnp BJT has the ideal output characteristics shown (so $\beta = 0.03 / 30\ \mu\text{A} = 1000$). Its equivalent circuit has a resistor $R_\pi$ between base and emitter, and a current source $i_{BJT}$ in parallel with a resistor $R_o$ between collector and emitter.

(d) Derive expressions for $R_\pi$, $R_o$ and $i_{BJT}$ as a function of the currents $I_B$, $I_C$ and $I_E$.

(e) The BJT has an input resistance $R_\pi = 8\ \text{k}\Omega$ and an output conductance $g_o = 4$ mS. Calculate the transconductance $g_m$.

(f) Using the result of (e), plot the output characteristic for $I_B = -30\ \mu$A taking base width modulation into account. Give the collector current at $V_{CE} = -5$ V.`,
            steps: [
              { h: '(d) Input resistance: the slope of the base current', b: R`Definition: $R_\pi = \dfrac{\partial V_{EB}}{\partial I_B}$.

The base current is an exponential, $I_B = I_{s}\,e^{V_{EB}/V_T}$. Differentiate an exponential and you get it back, divided by $V_T$:

$$\frac{\partial I_B}{\partial V_{EB}} = \frac{I_B}{V_T} \;\Rightarrow\; R_\pi = \frac{V_T}{I_B}$$` },
              { h: 'Current source: the slope of the collector current', b: R`$$g_m = \frac{\partial I_C}{\partial V_{EB}} = \frac{I_C}{V_T} \qquad i_{BJT} = g_m\,v_{eb}$$`, fig: { f: 's4b_ssc', o: { steps: false } } },
              { h: 'Output resistance', b: R`$$R_o = \frac{\partial V_{CE}}{\partial I_C} = \frac{V_A}{I_C}$$

$V_A$ is the Early voltage, the parameter that describes base width modulation. The ideal curves in the figure are flat: they have no output conductance at all.` },
              { h: '(e) Link the input resistance to $g_m$', b: R`$$R_\pi = \frac{V_T}{I_B} = \frac{V_T}{I_C}\times\frac{I_C}{I_B} = \frac{\beta}{g_m}$$

$$g_m = \frac{\beta}{R_\pi} = \frac{1000}{8\times10^{3}} = 0.125\ \text{S}$$` },
              { h: '(f) Give the flat part a slope', b: R`Copy the ideal curve. In region (II) replace the flat line with a straight line of slope $g_o$, starting from $I_1 = 0.03$ A at 1 V:

$$I_C = I_1 + g_o\,\Delta V = 0.03 + 4\times10^{-3}\times(5 - 1) = 0.046\ \text{A}$$`, fig: { f: 'p4_2017q', o: { slope: true } } }
            ],
            ans: R`$R_\pi = V_T/I_B$. $g_m = I_C/V_T$, so $i_{BJT} = g_m v_{eb}$. $R_o = V_A/I_C$. Then $g_m = \beta/R_\pi = 0.125$ S, and with base width modulation the collector current is 0.046 A at 5 V.`,
            trap: R`The expressions had to be **derived from their definitions**: "equations just learned by heart are not a sufficient answer." For (f): the sketch is easy marks even if earlier parts went wrong. Show the method with symbols first and put the numbers in last.` },

          { id: '18-3c', refs: ['2018 Q3(c)'], marks: '4 + 5 + 2 + 4', lesson: '4.8',
            q: R`The equivalent circuit of an npn BJT in forward active mode has a base current $i_1$ flowing into $r_\pi$ (between B and E), and a current source $i_2$ in parallel with $r_o$ (between C and E).

(i) What is the condition on the emitter-base AC voltage that allows use of this equivalent circuit?

(ii) Give the expression for $i_1$ in terms of the BJT material parameters. Use $X_E$, $X_B$ and $X_C$ as the undepleted lengths of the emitter, base and collector. Identify clearly the doping type and region in the expression.

(iii) Give the expression for $i_2$ in terms of the transconductance $g_m$.

(iv) Why is the output conductance $g_o = r_o^{-1}$ larger than zero? Give a physical reason and illustrate it with an equation or a sketch.`,
            steps: [
              { h: '(i) Small signal', b: R`$v_{be}$ must be **small**, so that the current changes **linearly** with it around the bias point. In numbers: $v_{be} \ll V_T$.` },
              { h: '(ii) $i_1$ is the base current', b: R`The base current comes from the minority carrier slope in the **emitter**: holes injected from the base into the $n^+$ emitter.

$$i_1 = \frac{eA\,D_{pE}}{X_E}\left(p'_E - p_{E0}\right)$$` },
              { h: 'Put the doping in', b: R`$p'_E = p_{E0}\,e^{V_{BE}/V_T}$ and $p_{E0} = n_i^2/N_{DE}$, where $N_{DE}$ is the **donor** doping of the **emitter**:

$$i_1 = \frac{eA\,D_{pE}\,n_i^2}{X_E\,N_{DE}}\left(e^{V_{BE}/V_T} - 1\right)$$` },
              { h: '(iii) The current source', b: R`$$i_2 = g_m\,v_{be}$$` },
              { h: '(iv) Base width modulation', b: R`The collector current is the electron diffusion current in the base:

$$I_C = \frac{eA\,D_{nB}\,n_i^2}{X_B\,N_{AB}}\left(e^{V_{BE}/V_T} - 1\right)$$

$X_B$ is the **undepleted** base width. Raise $|V_{CE}|$ and the reverse bias on B-C grows. Its depletion region reaches further into the base, so $X_B$ shrinks, the line gets steeper and $I_C$ rises.

$I_C$ depends on $V_{CE}$, so $g_o > 0$.`, fig: { f: 's4b_bwm', o: { steps: false } } }
            ],
            ans: R`(i) $v_{be}$ small ($\ll V_T$), so the response is linear. (ii) $i_1 = \dfrac{eA\,D_{pE}\,n_i^2}{X_E N_{DE}}\left(e^{V_{BE}/V_T} - 1\right)$. (iii) $i_2 = g_m v_{be}$. (iv) Base width modulation: a larger $|V_{CE}|$ shortens the undepleted base, so $I_C$ rises.` }
        ] },

      /* ------------------------------------------------------------ 4.5 */
      { id: 'yn', name: 'Quick-fire: yes or no (whole course)',
        spot: 'Ten one-mark statements. Answer each with **yes** or **no**. They cover all four stages.',
        steps: ['One mark each and no working needed. Still decide with a **reason**, not a feeling.', 'Find the one word that can flip the answer: *mainly*, *larger*, *decrease*, *n-type*.', 'Diode and BJT: carriers **diffuse**. The only drift is down a reverse biased depletion region.', 'MOSFET: the substrate is the **opposite** type to the channel. More substrate doping means a **higher** threshold.', '"Saturation" is the **flat** part for a MOSFET but the **steep** part for a BJT.'],
        items: [
          { id: '18-1c', refs: ['2018 Q1(c)'], marks: 10,
            q: R`Answer each statement with **yes** or **no**.

- (i) At room temperature, the valence band is almost completely filled with electrons covalently bound to the atoms.
- (ii) If the mass of holes is smaller than the mass of electrons, then the hole mobility will be larger than the electron mobility.
- (iii) Current through the depletion region of a pn diode is mainly determined by drift.
- (iv) The reverse bias current through a pn diode is limited by the electric field across the diode.
- (v) The substrate doping in an n-channel enhancement mode MOSFET is n-type.
- (vi) Increasing the substrate doping of a MOSFET will decrease the threshold voltage.
- (vii) The transconductance $g_m$ of a MOSFET in the triode region (low $V_{DS}$) will increase when the doping density in the substrate increases.
- (viii) The equivalent gate-drain capacitance $C_{GD}$ of a MOSFET can be neglected for the MOSFET in saturation.
- (ix) The current gain in an $n^+pn$ bipolar junction transistor is larger than that of an npn BJT.
- (x) The output current $I_C$ of a BJT in saturation, in common-emitter configuration, increases quasi linearly with increasing bias $|V_{CE}|$.`,
            steps: [
              { h: '(i) Valence band almost full?', b: R`**Yes.** The valence band holds the bonding electrons. Only about $10^{10}$ per cm³ have escaped to the conduction band, out of about $10^{23}$.` },
              { h: '(ii) Lighter carrier, higher mobility?', b: R`**Yes.** $\mu = e\tau/m^*$. A lighter carrier picks up more speed between collisions.` },
              { h: '(iii) Drift through the diode depletion region?', b: R`**No.** A diode is a **diffusion** device: carriers diffuse over the barrier.` },
              { h: '(iv) Reverse current limited by the field?', b: R`**No.** It is limited by the **supply of minority carriers**. The field sweeps across every one that arrives, so a bigger field changes nothing. That is why the reverse current saturates.` },
              { h: '(v) n-channel on an n-type substrate?', b: R`**No.** n-channel means electrons in the channel, so the substrate is **p-type**.` },
              { h: '(vi) More substrate doping, lower threshold?', b: R`**No.** More doping means more depletion charge to uncover before the surface inverts. $V_{th}$ **increases**.` },
              { h: '(vii) More substrate doping, more $g_m$ in triode?', b: R`**No.** In the triode region $g_m = \mu C_{ox}\dfrac{W}{L}V_{DS}$. The substrate doping is not in it.` },
              { h: '(viii) Neglect $C_{GD}$ in saturation?', b: R`**Yes.** In saturation the channel is pinched off at the drain. The channel charge no longer responds to the drain voltage, so the gate capacitance is all gate-source.` },
              { h: '(ix) Heavier emitter, more gain?', b: R`**Yes.** A heavier doped emitter has fewer minority carriers, so less is injected back into it: smaller $I_B$, larger $\beta$.` },
              { h: '(x) BJT saturation: quasi linear rise?', b: R`**Yes.** BJT saturation is the steep part of the output characteristic at low $|V_{CE}|$, where $I_C$ rises almost in a straight line.` }
            ],
            ans: R`(i) yes, (ii) yes, (iii) no, (iv) no, (v) no, (vi) no, (vii) no, (viii) yes, (ix) yes, (x) yes.` }
        ] }
    ]
  });
})();
