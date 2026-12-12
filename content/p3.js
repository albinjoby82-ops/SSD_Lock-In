/* Exam problems, Stage 3: the MOSFET. Real final-exam questions (2014 to 2018), sorted by question type. */
(function () {
  var R = String.raw;

  SSD.pset({
    id: '3', title: 'Stage 3 problems: the MOSFET',
    intro: 'Do these after the Stage 3 lessons. The MOSFET was a **30% long question in 4 of the 5 papers**, plus short parts in Q1.\n\nThe long questions lean on drawing: a cross section, a band diagram from gate to substrate, a C-V curve, an I-V curve. Practise each drawing until you can do it without looking.\n\nThese papers use $\\varepsilon_{ox} = 4$ and $\\varepsilon_{Si} = 11$. Use what **your** paper prints.',
    types: [
      /* ------------------------------------------------------------ 3.1 */
      { id: 'types', name: 'Which MOSFET is it? Types, cross sections, threshold',
        spot: 'The words **n-channel / p-channel**, **enhancement / depletion mode**, "doping type", "sign of $V_{th}$", or "draw the material cross section".',
        steps: ['The channel carrier names the device. **p-channel**: p-type source and drain in an **n-type substrate**. n-channel: the reverse.', '**Enhancement** = off at $V_{GS} = 0$. **Depletion** = already on at $V_{GS} = 0$.', 'Sign of $V_{th}$: n-enhancement $> 0$. p-enhancement $< 0$. A depletion device has the opposite sign to its enhancement twin.', 'Everything for a p-channel device is negative: $V_{GS}$, $V_{DS}$ and $I_{DS}$.', 'Cross section: label source, drain, gate, oxide, substrate, bulk contact, and the doping of each region.'],
        items: [
          { id: '17-3abd', refs: ['2017 Q3(a)', '2017 Q3(b)', '2017 Q3(d)'], marks: '6 + 6 + 6', lesson: '3.7',
            q: R`**The p-channel depletion mode MOSFET.**

(a) Describe briefly its key characteristics, and give two possible fabrication methods.

(b) Choose one method and draw the material cross section. Define all regions.

(d) Sketch the transfer characteristic ($I_{DS}$ against $V_{GS}$) for one drain voltage in the saturation region. Indicate the threshold voltage $V_{th}$.`,
            steps: [
              { h: '(a) Key characteristics', b: R`**p-type** source and drain, **n-type** bulk.

**Holes are already in the channel at $V_{GS} = 0$.** It is on with no gate voltage.

A **positive** gate voltage is needed to push the holes away and switch it off. So $V_{th} > 0$.` },
              { h: '(a) Two ways to make it', b: R`**Method 1:** implant acceptors into the top surface of the n-substrate, with $N_A > N_D$ there. Compensation doping turns that thin layer p-type: a built-in channel.

**Method 2:** choose a gate material whose work function difference with the n-substrate inverts the surface at zero bias: $\phi_{Si} < \phi_{gate}$.` },
              { h: '(b) Cross section (method 1)', b: R`n-Si substrate with a bulk contact underneath.

$p^+$ source and $p^+$ drain, each with a contact.

A thin **p implant** joining source and drain, under the gate oxide.

Gate oxide, then the gate contact on top.`, fig: { f: 's3b_types', o: { only: 'pd' } } },
              { h: '(d) Transfer characteristic: three things', b: R`**Quadratic** in saturation [2].

**$V_{th}$ is positive** [2]: the curve reaches zero current at a positive $V_{GS}$.

**The current is negative** for a pMOS [2]. It is already flowing at $V_{GS} = 0$ and grows as $V_{GS}$ goes more negative.`, fig: { f: 's3b_transfer4', o: { only: 'p' } } }
            ],
            ans: R`A normally-on pMOS: p-type source and drain in n-Si, holes in the channel at $V_{GS} = 0$, $V_{th} > 0$. Made by a p implant under the gate or by the choice of gate work function. Transfer curve: negative current, quadratic, zero at a positive $V_{th}$.`,
            trap: R`"This was an easy question, therefore accuracy and consistency were of utmost importance." Very often only **one** method was given. And drawings in (b) were often not consistent with the method chosen in (a). Do not describe the whole fabrication process.` },

          { id: '14-3a', refs: ['2014 Q3(a)(i)', '2014 Q3(a)(ii)', '2014 Q3(c)(i)'], marks: '2 + 2 + 2', lesson: '3.3',
            q: R`The capacitance-voltage characteristic of an enhancement mode MOSFET is measured between gate and bulk (bulk grounded):

- $C = 0.885$ pF for $V_{gate} > 0$
- it falls as $V_{gate}$ goes negative
- it stays at $0.14$ pF for $V_{gate}$ below $-0.7$ V

(a)(i) Is it a p-channel or an n-channel MOSFET?

(a)(ii) Give the doping type of the source, drain and substrate.

(c)(i) Give the threshold voltage $V_{th}$.`,
            steps: [
              { h: 'Read the C-V curve', b: R`The capacitance is at its maximum (accumulation) for **positive** gate voltage. A positive gate attracts electrons, so electrons are the majority carriers: the substrate is **n-type**.` },
              { h: 'So the channel is...', b: R`A **negative** gate voltage depletes the surface and then inverts it with holes. A hole channel: **p-channel**.

Source and drain: heavily doped p-type. Substrate: n-type.` },
              { h: 'Threshold', b: R`The capacitance stops falling when the depletion width has reached its maximum. That is the threshold:

$$V_{th} = -0.7\ \text{V}$$` }
            ],
            ans: R`p-channel (pMOS). Source and drain $p^+$, substrate n. $V_{th} = -0.7$ V.` },

          { id: '15-1g', refs: ['2015 Q1(g)'], marks: 4, lesson: '3.4',
            q: R`An n-channel MOSFET has an $n^+$ source and an n drain in a p-substrate. The source and bulk are grounded.

Sketch the **depletion regions** when $0 < V_{GS} < V_{th}$ and $V_{DS} > 0$ V.`,
            steps: [
              { h: 'Below threshold: no channel', b: R`$V_{GS} < V_{th}$, so there is **no inversion layer**. Do not draw one.

But $V_{GS} > 0$ already pushes holes away from the surface: there is a depletion region **under the gate**.` },
              { h: 'The two junctions', b: R`Each n-region makes a pn junction with the p-substrate, so each has a depletion region around it.

The drain is at $V_{DS} > 0$: its junction is **reverse biased**, so its depletion region is **wider** than the one at the grounded source.` },
              { h: 'Join them up', b: R`One continuous depleted zone: thin around the source, along under the gate, and thicker around the drain.` }
            ],
            ans: R`Depletion around the source, under the gate, and around the drain, widest at the drain. No inversion layer.`,
            trap: R`"Most common mistake is drawing an inversion layer", and drawing band diagrams when the question asked for the depletion regions.` },

          { id: '17-1i', refs: ['2017 Q1(i)'], marks: 2, lesson: '3.7',
            q: R`Is the threshold voltage $V_{th}$ of an **enhancement mode p-channel** MOSFET $>$, $<$ or $= 0$?`,
            steps: [{ h: 'What turns it on?', b: R`Enhancement mode: off at $V_{GS} = 0$. The channel is made of holes, and a **negative** gate voltage is needed to attract them.` }],
            ans: R`$V_{th} < 0$.` }
        ] },

      /* ------------------------------------------------------------ 3.2 */
      { id: 'cv', name: 'The C-V curve',
        spot: 'A **capacitance against gate voltage** plot, or the words "gate capacitance", "oxide thickness", "maximum depletion width".',
        steps: ['Three regions. **Accumulation**: majority carriers pile up under the oxide, $C = C_{max}$, set by the oxide alone.', '**Depletion**: a depleted layer grows under the oxide. Two capacitors in series, so $C$ falls.', '**Beyond threshold** (high frequency): the depletion width has stopped growing, so $C$ stays at $C_{min}$.', '$C_{ox} = \\varepsilon_0\\varepsilon_{ox}/t_{ox}$ is **per unit area**. Multiply by $W \\times L$ to get farads.', 'Minimum: $\\dfrac{1}{C_{min}} = \\dfrac{1}{C_{max}} + \\dfrac{1}{C_{depl}}$, with $C_{depl} = \\varepsilon_0\\varepsilon_{Si}\\,A/W_{depl}^{max}$. The formula for $W_{depl}^{max}$ is on the sheet.'],
        items: [
          { id: '14-3b', refs: ['2014 Q3(b)'], marks: '2 + 4 + 4', lesson: '3.3',
            q: R`A MOSFET has gate width $W_G = 100\ \mu$m and gate length $L_G = 5\ \mu$m. Its measured C-V curve has $C_{max} = 0.885$ pF (for $V_{gate} > 0$) and $C_{min} = 0.14$ pF (below $-0.7$ V).

(i) Extract the thickness of the oxide.

(ii) At $V_{GS} = 0$ V the flat band condition holds (no band bending between gate and substrate). The metal work function is $\phi_m = 4.259$ eV, and $E_{vac} - E_C = 4.050$ eV in the semiconductor. Calculate the doping density of the substrate.

(iii) Give an expression for the maximum depletion width in terms of the measured capacitances ($C_{min}$, $C_{max}$, ...). Do not fill in values.`,
            steps: [
              { h: '(i) $C_{max}$ is the oxide capacitor', b: R`Gate area in cm²: $A = 100\times10^{-4} \times 5\times10^{-4} = 5\times10^{-6}\ \text{cm}^2$.

$$C_{max} = \frac{\varepsilon_0\varepsilon_{ox}\,A}{t_{ox}} \;\Rightarrow\; t_{ox} = \frac{8.85\times10^{-14}\times4\times5\times10^{-6}}{0.885\times10^{-12}} = 2\times10^{-6}\ \text{cm} = 20\ \text{nm}$$` },
              { h: '(ii) Flat band means equal work functions', b: R`No band bending at zero bias, so $\phi_s = \phi_m$:

$$\chi + (E_C - E_F) = 4.259 \;\Rightarrow\; E_C - E_F = 4.259 - 4.050 = 0.209\ \text{eV}$$` },
              { h: 'Doping from $E_C - E_F$', b: R`$E_F$ is close to $E_C$: n-type.

$$N_D = n = N_C\,e^{-(E_C - E_F)/kT} = 3.2\times10^{19}\,e^{-0.209/0.026} = 1.0\times10^{16}\ \text{cm}^{-3}$$` },
              { h: '(iii) $C_{min}$ is two capacitors in series', b: R`Oxide in series with the widest depletion layer:

$$\frac{1}{C_{min}} = \frac{1}{C_{max}} + \frac{1}{C_{depl}^{max}} \;\Rightarrow\; C_{depl}^{max} = \frac{C_{max}\,C_{min}}{C_{max} - C_{min}}$$` },
              { h: 'Turn that into a width', b: R`$C_{depl}^{max} = \dfrac{\varepsilon_0\varepsilon_{Si}\,L_GW_G}{W_{depl}^{max}}$, so

$$W_{depl}^{max} = \varepsilon_0\varepsilon_{Si}\,L_G W_G\,\frac{C_{max} - C_{min}}{C_{max}\,C_{min}}$$` }
            ],
            ans: R`(i) $t_{ox} = 20$ nm. (ii) $N_D \approx 10^{16}\ \text{cm}^{-3}$. (iii) $W_{depl}^{max} = \varepsilon_0\varepsilon_{Si}L_GW_G\,(C_{max} - C_{min})/(C_{max}C_{min})$.`,
            trap: R`"A study group question, so mistakes were surprising." The common one: forgetting that $C_{ox}$ is a capacitance **per area** while the curve is in farads. In (iii) the main problem was leaving the area out. Marks were also lost all through Q3 by not writing units.` },

          { id: '16-3cd', refs: ['2016 Q3(c)', '2016 Q3(d)'], marks: '9 + 6', lesson: '3.3',
            q: R`An n-channel MOSFET (p-Si substrate) has a gate whose work function is larger than the substrate's: $\phi_G - \phi_p = 1$ V.

Substrate doping $5\times10^{16}\ \text{cm}^{-3}$, gate length 2 µm, gate width 5 µm, oxide thickness 10 nm, threshold voltage 2 V.

(c) Plot the gate capacitance $C_{GS}(V_{GS})$ from $V_{GS} < 0$ to $V_{GS} > V_{th}$, with $V_{DS}$ in the triode region. Comment on each voltage where $C_{GS}$ deviates from a constant value.

(d) Calculate the maximum and minimum value of $C_{GS}$.`,
            steps: [
              { h: '(c) $V_{GS} < 0$', b: R`Accumulation: holes pile up under the oxide. $C_{GS}$ is at its **maximum**, set by the oxide thickness.` },
              { h: '(c) The twist: the flat band voltage is not zero', b: R`The work function difference bends the bands at zero bias. The bands only go flat at

$$V_{FB} = \phi_G - \phi_p = 1\ \text{V}$$

So from 0 V up to 1 V the device is **still in accumulation** and $C_{GS}$ stays at its maximum.` },
              { h: '(c) $V_{FB} < V_{GS} < V_{th}$', b: R`A depletion region builds up under the oxide. $C_{GS}$ **falls**, until the depletion width reaches its maximum at $V_{GS} = V_{th} = 2$ V.

Above $V_{th}$ it stays at the **minimum**.`, fig: { f: 's3a_cv', o: {} } },
              { h: '(d) Maximum', b: R`Gate area $= 2\times10^{-4}\times5\times10^{-4} = 10^{-7}\ \text{cm}^2$. In the triode region the gate capacitance is shared equally by source and drain, so $C_{GS}$ is half of it:

$$C_{max} = \tfrac12\,\frac{\varepsilon_0\varepsilon_{ox}}{t_{ox}}\,L_GW_G = \tfrac12\times\frac{8.85\times10^{-14}\times4}{10\times10^{-7}}\times10^{-7} = 1.77\times10^{-14}\ \text{F}$$` },
              { h: '(d) Widest depletion layer (formula sheet)', b: R`$$W_{depl}^{max} = 2\left[\frac{\varepsilon kT\,\ln(N_{sub}/n_i)}{e^2 N_{sub}}\right]^{1/2} = 2\left[\frac{11\times8.85\times10^{-14}\times0.026\times\ln\frac{5\times10^{16}}{1.45\times10^{10}}}{1.6\times10^{-19}\times5\times10^{16}}\right]^{1/2} = 1.38\times10^{-5}\ \text{cm}$$` },
              { h: '(d) Minimum: series capacitors', b: R`$$C_{depl} = \frac{\varepsilon_0\varepsilon_{Si}\,A}{W_{depl}^{max}} = \frac{11\times8.85\times10^{-14}\times10^{-7}}{1.38\times10^{-5}} = 7.1\times10^{-15}\ \text{F}$$

$$C_{min} = \frac{C_{max}\,C_{depl}}{C_{max} + C_{depl}} = 5.0\times10^{-15}\ \text{F}$$` }
            ],
            ans: R`Maximum up to $V_{FB} = 1$ V, falling between 1 V and $V_{th} = 2$ V, then minimum. $C_{max} = 17.7$ fF. $C_{min} \approx 5$ fF.`,
            trap: R`The official answer sheet writes $C_{depl} = 5\times10^{-15}$ F and $C_{min} = 3.9\times10^{-15}$ F from the same formulas. Its own numbers multiply out to 7.1 and 5.0 fF, so do not worry if you get those. Marks: 2 for $C_{max}$, 2 for the depletion width, 2 for the series formula.` },

          { id: '17-3e', refs: ['2017 Q3(e)'], marks: 6, lesson: '3.3',
            q: R`For a **p-channel depletion mode** MOSFET, sketch the high frequency capacitance-voltage characteristic ($C_{GS}$ against $V_{GS}$). Give the expression for the maximum capacitance as a function of $t_{ox}$, and indicate the threshold voltage $V_{th}$ on the plot.`,
            steps: [
              { h: 'Which side is accumulation?', b: R`The substrate is **n-type**. A positive gate attracts electrons: accumulation is on the **positive** side. $C$ is at its maximum there.` },
              { h: 'Where is $V_{th}$?', b: R`Depletion mode p-channel: $V_{th} > 0$. So the curve falls as $V_{GS}$ comes down, and reaches its minimum at a **positive** $V_{th}$.

At high frequency it stays at the minimum for all $V_{GS}$ below $V_{th}$, including $V_{GS} = 0$.` },
              { h: 'The maximum', b: R`$$C_{ox} = \frac{\varepsilon_0\varepsilon_{ox}}{t_{ox}} \qquad C_{max} = \tfrac12\,C_{ox}\,A$$

($\tfrac12$ for $C_{GS}$ in the triode region or at $V_{DS} = 0$.)` }
            ],
            ans: R`High plateau at large positive $V_{GS}$, falling to a low plateau that starts at a positive $V_{th}$. $C_{max} = \tfrac12\,\varepsilon_0\varepsilon_{ox}A/t_{ox}$.`,
            trap: R`$C_{max} \propto C_{ox}A$ was accepted too: the factor ½ was not in the marking scheme. The curve is the same for both fabrication methods.` }
        ] },

      /* ------------------------------------------------------------ 3.3 */
      { id: 'ids', nav: 'Drain current and $g_m$', name: 'Drain current, channel charge and transconductance',
        spot: 'The **MOSFET current formula** from the sheet is needed: "derive", "transconductance", "inversion charge", "output characteristic", "current at saturation".',
        steps: ['Channel charge per area: $Q(x) = -C_{ox}\\,(V_{GS} - V_{th} - V(x))$. It is $Q = CV$ for the oxide capacitor.', 'Sheet formula (triode): $I_{DS} = \\dfrac{\\mu C_{ox}W}{L}\\left[(V_{GS} - V_{th})V_{DS} - \\dfrac{V_{DS}^2}{2}\\right]$.', 'Saturation starts at $V_{DS} = V_{GS} - V_{th}$. Put that in: $I_{DS} = \\dfrac{\\mu C_{ox}W}{2L}(V_{GS} - V_{th})^2$.', 'Transconductance: $g_m = \\partial I_{DS}/\\partial V_{GS}$. Differentiate the right version of the formula.', 'In the channel the carriers **drift**. Over the barrier from source into channel they **diffuse**.'],
        items: [
          { id: '15-2c', refs: ['2015 Q2(c)'], marks: '6 + 4', lesson: '3.5',
            q: R`(i) Derive the expression for the inversion charge density $Q(x)$ in the channel of a MOSFET when $V_{GS} > V_{th}$ and $V_{DS}$ is in the triode (linear) region. Give a brief explanation for each step.

(ii) Calculate the inversion surface charge density halfway between source and drain. Oxide thickness 10 nm, gate width 5 µm, gate length 1 µm, $V_{th} = 1$ V, $V_{GS} = 1.5$ V, $V_{DS} = 0.1$ V.`,
            steps: [
              { h: '(i) Start from the capacitor', b: R`Gate, oxide and channel form a capacitor. $Q = CV$:

$$Q_{channel} = C_{ox}\,V_{\text{across the oxide}}$$` },
              { h: 'What is the voltage across the oxide?', b: R`Gate potential minus channel potential. The channel potential $V(x)$ rises from 0 at the source to $V_{DS}$ at the drain.

No inversion charge exists until $V_{GS}$ passes $V_{th}$, so only $V_{GS} - V_{th}$ counts.` },
              { h: 'Result', b: R`$$Q(x) = -C_{ox}\,\big(V_{GS} - V_{th} - V(x)\big)$$

Negative because the charge is electrons. The $-V(x)$ says: less inversion towards the drain.` },
              { h: '(ii) $C_{ox}$ per unit area', b: R`$$C_{ox} = \frac{\varepsilon_0\varepsilon_{ox}}{t_{ox}} = \frac{8.85\times10^{-14}\times4}{10\times10^{-7}} = 3.54\times10^{-7}\ \text{F/cm}^2$$` },
              { h: 'Halfway along', b: R`Assume $V(x)$ rises linearly: at the middle $V = V_{DS}/2 = 0.05$ V.

$$Q = -3.54\times10^{-7}\times(1.5 - 1 - 0.05) = -1.6\times10^{-7}\ \text{C/cm}^2$$` }
            ],
            ans: R`$Q(x) = -C_{ox}(V_{GS} - V_{th} - V(x))$. Halfway: $Q = -1.6\times10^{-7}\ \text{C/cm}^2$ ($-1.6\times10^{-3}\ \text{C/m}^2$).`,
            trap: R`"This is actually bookwork: it is the derivation of the drift current." In (ii) the marks were for $C_{ox}$ as a capacitance **per gate area**. The width and length are not needed.` },

          { id: '16-1d2', refs: ['2016 Q1(d)(ii)'], marks: 4, lesson: '3.8',
            q: R`Derive the expression for the transconductance of an n-channel enhancement mode MOSFET for $V_{GS} > V_{th}$ and $V_{DS} > V_{GS} - V_{th}$.`,
            steps: [
              { h: 'Which region is that?', b: R`$V_{DS} > V_{GS} - V_{th}$ is **saturation**.` },
              { h: 'Current in saturation', b: R`Start from the sheet formula and put $V_{DS} = V_{GS} - V_{th}$:

$$I_{DS} = \frac{\mu C_{ox}W}{2L}\,(V_{GS} - V_{th})^2$$` },
              { h: 'Differentiate', b: R`$$g_m = \frac{\partial I_{DS}}{\partial V_{GS}} = \frac{\mu C_{ox}W}{L}\,(V_{GS} - V_{th})$$` }
            ],
            ans: R`$g_m = \dfrac{\mu C_{ox}W}{L}(V_{GS} - V_{th})$.` },

          { id: '14-3c', refs: ['2014 Q3(c)(ii)', '2014 Q3(c)(iii)'], marks: '2 + 6', lesson: '3.6',
            q: R`A p-channel enhancement MOSFET has $W_G = 100\ \mu$m, $L_G = 5\ \mu$m, $t_{ox} = 20$ nm, $V_{th} = -0.7$ V and a substrate doping of $10^{16}\ \text{cm}^{-3}$. A graph of mobility against doping is given.

(ii) Estimate the mobility of the carriers in the channel.

(iii) Sketch the output characteristic for $V_{GS} = -1$ V and $0 < |V_{DS}| < 1$ V. Indicate the voltage and the current at saturation.`,
            steps: [
              { h: '(ii) Which carrier?', b: R`p-channel: the channel carriers are **holes**. Read the **hole** curve at $10^{16}\ \text{cm}^{-3}$: about $400\ \text{cm}^2/\text{Vs}$.

Give one value only.` },
              { h: '(iii) Axes and signs', b: R`Output characteristic: $I_{DS}$ against $V_{DS}$. For a p-channel device both are **negative**.` },
              { h: 'Where does it saturate?', b: R`$$V_{DS,sat} = V_{GS} - V_{th} = -1 - (-0.7) = -0.3\ \text{V}$$

Rising (roughly linear, then bending) up to $-0.3$ V, flat after that.` },
              { h: 'Saturation current', b: R`$C_{ox} = \dfrac{8.85\times10^{-14}\times4}{20\times10^{-7}} = 1.77\times10^{-7}\ \text{F/cm}^2$ and $W/L = 20$.

$$I_{DS,sat} = -\frac{\mu_p C_{ox}W}{2L}(V_{GS} - V_{th})^2 = -\tfrac12\times400\times1.77\times10^{-7}\times20\times(0.3)^2 = -64\ \mu\text{A}$$` }
            ],
            ans: R`$\mu_p \approx 400\ \text{cm}^2/\text{Vs}$. The curve saturates at $V_{DS} = -0.3$ V with $I_{DS,sat} \approx -64\ \mu$A (using that mobility).`,
            trap: R`In (ii) a mark went for giving both the hole and the electron mobility: "it can't be both in the channel." In (iii): "the lack of realisation that voltages and currents in a p-channel MOSFET are negative", and not calculating $I_{DS,sat}$.` },

          { id: '15-2a', refs: ['2015 Q2(a)'], marks: 10, lesson: '3.5',
            q: R`Explain why the **diffusion** component of the current in the channel of an n-channel enhancement mode MOSFET is negligible, for $V_{DS} \ll V_{GS} - V_{th}$ and $V_{GS} \gg V_{th}$.

Use mathematical expressions as well as energy band diagrams and/or material cross sections.`,
            steps: [
              { h: 'Write the current with both terms', b: R`$$J_n(x) = e\mu_n\,n(x)\,E(x) + eD_n\frac{dn(x)}{dx}$$

First term: drift. Second term: diffusion.` },
              { h: 'Drift is large', b: R`$E(x)$ comes from $V_{DS}$. And $n(x)$ is the channel charge, proportional to $V_{GS} - V_{th} - V(x) \approx V_{GS} - V_{th}$.

Strong inversion ($V_{GS} \gg V_{th}$) makes $n(x)$ **large**. So the drift term is large.` },
              { h: 'Diffusion needs a gradient. Is there one?', b: R`Compare $n$ at the source end with $n$ at the drain end.

At the source the oxide sees $V_{GS}$. At the drain it sees $V_{GD} = V_{GS} - V_{DS}$.

$V_{DS}$ is small (triode), so $V_{GD} \approx V_{GS}$.` },
              { h: 'Show it on the band diagram', b: R`Draw gate-oxide-substrate at the source end and at the drain end. The band bending at the surface is almost the same in both. So $E_C - E_F$ at the surface is almost the same.

Same $E_C - E_F$ means the same $n$. So $dn/dx \approx 0$ and the diffusion term is tiny.` },
              { h: 'Conclusion', b: R`Drift is large because $n(x)$ is large. Diffusion is small because $n(x)$ barely changes along the channel.` }
            ],
            ans: R`$n(x)$ is large (strong inversion) so drift is large. $n$ is set by the voltage across the oxide, $V_{GS}$ at the source and $V_{GD} \approx V_{GS}$ at the drain, so $dn/dx \approx 0$ and diffusion is negligible.`,
            trap: R`"Intended as a difficult question." The key is that $n$ depends on $x$, and that the difference between the two ends is set by $V_{GS}$ and $V_{GD}$. A bare statement, "diffusion is neglected", got **no marks**.` },

          { id: '15-2b', refs: ['2015 Q2(b)'], marks: 10, lesson: '3.4',
            q: R`Draw the energy band diagrams ($E_C$, $E_V$, $E_F$, $E_G$) that explain that a carrier **diffusion** process controls the magnitude of the source-drain current $I_{DS}$, at constant $V_{DS}$, for different values of $V_{GS} > V_{th}$.`,
            steps: [
              { h: 'Which direction to draw?', b: R`From **source, through the channel, to the drain**. (Not gate to substrate.)

$n^+$ source, p-type channel region, $n^+$ drain: two junctions back to back, with a potential barrier between source and channel.` },
              { h: 'Draw it for three gate voltages', b: R`A higher $V_{GS}$ pulls the channel bands **down**. The barrier $eV_0$ between source and channel gets **lower** each time.` },
              { h: 'Why that is diffusion', b: R`Electrons in the source are spread in energy (Fermi distribution). Only those with energy above $eV_0$ can **diffuse** over the barrier into the channel. Those below it cannot: they would land in the forbidden gap.

A lower barrier lets more of them across.` },
              { h: 'Tie it together', b: R`Once in the channel the electrons **drift** to the drain. But how many get in is set by diffusion over the source barrier, and that barrier is set by $V_{GS}$. That is how the gate controls $I_{DS}$.` }
            ],
            ans: R`Source-channel-drain band diagrams for rising $V_{GS}$: the source-channel barrier falls, more source electrons diffuse over it, and $I_{DS}$ rises. Diffusion at the source sets the size of the current; drift carries it along the channel.`,
            trap: R`Marks: 2 for saying that diffusion across the source-channel junction is the control, 4 for the band diagrams with the barrier falling as $V_{GS}$ rises, 4 for the explanation with the electron energy distribution.` }
        ] },

      /* ------------------------------------------------------------ 3.4 */
      { id: 'mosband', name: 'The MOS band diagram: gate, oxide, substrate',
        spot: '"Sketch the energy band diagram **from the gate through the oxide into the substrate**."',
        steps: ['Three columns: gate, oxide (a tall barrier), silicon. In the silicon, far from the surface, draw the plain bulk diagram.', 'A gate voltage shifts the gate Fermi level by $eV_{GS}$ relative to the substrate. Positive gate voltage: gate side **lower**.', 'p-substrate: positive gate bends the silicon bands **down** at the surface (depletion, then inversion). Negative gate bends them **up** (accumulation). n-substrate: mirror image.', '**Threshold**: at the surface, $E_i$ is as far on one side of $E_F$ as it is on the other side in the bulk.', 'A work function difference bends the bands even at zero bias. Then $E_F$ is flat right across.'],
        items: [
          { id: '16-1d1', refs: ['2016 Q1(d)(i)'], marks: 6, lesson: '3.2',
            q: R`Sketch the energy band diagram ($E_C$, $E_V$, $E_F$) of an **n-channel enhancement** mode MOSFET from the gate, through the oxide, into the substrate, in the middle of the channel, at $V_{GS} = V_{th}$ and $V_{DS} = 0$ V. Indicate $V_{GS}$ on the sketch.`,
            steps: [
              { h: 'Bulk first', b: R`n-channel means a **p-type** substrate. Far from the surface: $E_F$ near $E_V$, flat.` },
              { h: 'Shift the gate', b: R`$V_{GS} = V_{th}$ is positive. Draw the gate Fermi level **lower** than the substrate Fermi level by $eV_{GS} = eV_{th}$, and label it.` },
              { h: 'Bend the silicon bands down', b: R`Positive gate: the bands bend **down** towards the oxide.` },
              { h: 'How far? The threshold condition', b: R`At the surface $E_F$ must be as far **above** $E_i$ as it is **below** $E_i$ in the bulk. The surface is then as n-type as the bulk is p-type.`, fig: 's3a_thr' },
              { h: 'The finished sketch', b: R`Gate $E_F$ a step $eV_{GS} = eV_{th}$ below the silicon $E_F$. Silicon bands bent down until the gap from $E_C$ to $E_F$ at the surface equals the gap from $E_F$ to $E_V$ in the bulk.`, fig: 'w32_thr' }
            ],
            ans: R`p-substrate, bands bent down at the surface until the surface is inverted (the threshold condition), with the gate $E_F$ a distance $eV_{th}$ below the substrate $E_F$.`,
            trap: R`Marks: 2 for the correct distance from the band to $E_F$ at the interface, 2 for the correct bending, 2 for the correct $E_F$ shift.` },

          { id: '16-3b', refs: ['2016 Q3(b)'], marks: 6, lesson: '3.2',
            q: R`An n-channel MOSFET (p-Si substrate) has $\phi_G - \phi_p = 1$ V: the gate work function is larger than the substrate's. The bias is zero on all contacts.

Sketch the energy band diagram ($E_C$, $E_V$, $E_F$) from the gate, through the oxide, into the substrate.`,
            steps: [
              { h: 'Zero bias', b: R`$E_F$ is one **flat** line through gate, oxide and silicon.` },
              { h: 'Which way does the work function difference bend the bands?', b: R`The gate has the larger work function. To line the Fermi levels up, electrons move from the silicon to the gate. The silicon surface is left **more p-type**: holes pile up there.

That is **accumulation**: the bands bend **up** towards the oxide.` },
              { h: 'Draw it', b: R`Bulk p-type on the right, flat. Near the oxide the bands curve up, so $E_V$ comes closer to $E_F$. The oxide bands are tilted. The oxide tilt plus the silicon bending add up to the 1 eV difference.`, fig: 'w32_wf' }
            ],
            ans: R`Flat $E_F$. Silicon bands bent **up** at the surface (accumulation of holes), because $\phi_G > \phi_p$.`,
            trap: R`"Different from the lectures due to the work function difference." Same marks as always: band-to-$E_F$ distance at the interface, the bending, the $E_F$ line.` },

          { id: '17-3c', refs: ['2017 Q3(c)'], marks: 6, lesson: '3.2',
            q: R`For a **p-channel depletion mode** MOSFET, sketch the energy band diagram ($E_F$, $E_C$, $E_V$) from the gate into the substrate for $V_{DS} = V_{GS} = V_{BS} = 0$ V. State any assumptions you make.`,
            steps: [
              { h: 'What must the diagram show?', b: R`It is **on at zero bias**: there are holes at the surface of an n-type substrate. So the surface is **inverted** with no voltage applied.` },
              { h: 'Draw it', b: R`Zero bias: $E_F$ flat. Bulk n-Si: $E_F$ near $E_C$.

Towards the surface the bands bend **up**, far enough that $E_V$ is close to $E_F$ there.

Bend them **further than threshold needs**: that is what makes it a true depletion mode device.` },
              { h: 'Assumptions, by method', b: R`**Implanted channel:** assume no work function difference between gate and silicon, so the oxide bands are flat; and a graded junction between the p implant and the n substrate.

**Work function method:** no assumptions needed (the oxide bands are tilted).` },
              { h: 'The finished sketch, implant method', b: R`Oxide flat, $E_F$ flat, n-type bulk. At the surface $E_V$ comes **closer** to $E_F$ than $E_C$ is in the bulk: past threshold, so holes are there.`, fig: 'w32_pdep_imp' },
              { h: 'The finished sketch, work function method', b: R`Same silicon bending, but now the oxide bands tilt, because $\phi_{gate} > \phi_{Si}$ acts like a built-in negative gate voltage.`, fig: 'w32_pdep_wf' }
            ],
            ans: R`Flat $E_F$; n-type bulk; bands bent up at the surface beyond the threshold condition, so holes are present at zero bias. State the assumptions that go with your fabrication method.`,
            trap: R`The diagram has to be consistent with the method you chose in parts (a) and (b).` }
        ] }
    ]
  });
})();
