/* MOSFET Bankers: the Stage 3 deck.
   Every card comes from the 2014-2018 finals, Tutorial 3 or the Chapter 3 slides (tagged in src).
   t: 'info' pattern card | 'mcq' | 'yn' (o = Yes, No) | 'pick' (tick several, a = list). */
(function () {
  var R = String.raw, F = BK.F, D = BK.deck, C = BK.card, YN = ['Yes', 'No'];

  /* =================================================================== 1 types */
  D({ id: 'types', name: 'Which MOSFET is it?', sub: 'n or p channel, enhancement or depletion, the sign of $V_{th}$' });
  C({ id: 'ty0', d: 'types', t: 'info', fig: function () { return F.xsec({}); },
    q: R`The **channel carrier** names the device.

- **n-channel**: $n^+$ source and drain in a **p-type** substrate. Electrons carry the current. $V_{GS}$, $V_{DS}$, $I_{DS}$ are all **positive**.
- **p-channel**: $p^+$ source and drain in an **n-type** substrate. Holes carry the current. Everything is **negative**.
- **Enhancement** = OFF at $V_{GS}=0$. **Depletion** = already ON at $V_{GS}=0$.
- $V_{th}$: n-enhancement $>0$. p-enhancement $<0$. A depletion device has the **opposite sign** to its enhancement twin.` });
  C({ id: 'ty1', d: 'types', t: 'yn', src: '2018 Q1c(v)', o: YN, a: 1,
    q: 'The substrate doping in an **n-channel** enhancement mode MOSFET is **n-type**.',
    why: R`The channel is the **opposite** type to the substrate. n-channel means electrons in a **p-type** substrate.` });
  C({ id: 'ty2', d: 'types', t: 'mcq', src: '2017 Q1(i)', o: [R`$V_{th} < 0$`, R`$V_{th} > 0$`, R`$V_{th} = 0$`], a: 0, keep: 1,
    q: R`The threshold voltage of an **enhancement mode p-channel** MOSFET is:`,
    why: R`You need a **negative** gate voltage to pull holes to the surface of the n-type substrate. So $V_{th}<0$.` });
  C({ id: 'ty3', d: 'types', t: 'mcq', src: 'Tutorial 3 Q3 · 2017 Q3a', o: [R`$V_{th} > 0$`, R`$V_{th} < 0$`, R`$V_{th} = 0$`], a: 0, keep: 1,
    q: R`The threshold voltage of a **p-channel depletion mode** MOSFET is:`,
    why: R`A channel of holes is **already there** at $V_{GS}=0$. You need a **positive** gate voltage to push the holes away and switch it off. So $V_{th}>0$.` });
  C({ id: 'ty4', d: 'types', t: 'mcq', src: 'Slides: modes of operation', o: [R`$V_{th} < 0$`, R`$V_{th} > 0$`, R`$V_{th} = 0$`], a: 0, keep: 1,
    q: R`The threshold voltage of an **n-channel depletion mode** MOSFET is:`,
    why: R`The electron channel exists at $V_{GS}=0$. A **negative** gate voltage is needed to remove it. Opposite sign to the n-enhancement device.` });
  C({ id: 'ty5', d: 'types', t: 'mcq', src: 'Slides: enhancement mode',
    o: [R`No conduction when $V_{GS}=0$`, R`A channel already exists when $V_{GS}=0$`, R`The current is carried by minority carriers`, R`The substrate is undoped`], a: 0,
    q: '**Enhancement mode** means:',
    why: R`Enhancement = the gate has to **create** (enhance) the channel. Depletion = the gate has to **remove** a channel that is already there.` });
  C({ id: 'ty6', d: 'types', t: 'mcq', src: '2014 Q3a(ii)',
    o: [R`Source and drain $p^+$, substrate n-type`, R`Source and drain $n^+$, substrate p-type`, R`Source and drain $p^+$, substrate p-type`, R`Source $n^+$, drain $p^+$, substrate n-type`], a: 0,
    q: 'Give the doping in the source, drain and substrate of a **p-channel** MOSFET.',
    why: R`p-channel: holes travel from $p^+$ source to $p^+$ drain. The substrate is the opposite type, **n**.` });
  C({ id: 'ty7', d: 'types', t: 'mcq', src: '2014 Q3c(ii)',
    o: ['The hole mobility only', 'The electron mobility only', 'The average of the two', 'Both, added together'], a: 0,
    q: 'You must estimate the mobility of the carriers in the channel of a **p-channel** MOSFET. Which mobility do you read off the graph?',
    why: 'The channel of a pMOS holds **holes**. The marker took a mark off anyone who gave both mobilities.' });
  C({ id: 'ty8', d: 'types', t: 'yn', src: '2014 Q3c(iii) · 2017 Q3d', o: YN, a: 0,
    q: R`In a **p-channel** MOSFET in normal operation, $V_{DS}$ and $I_{DS}$ are both **negative**.`,
    why: R`Everything flips sign for pMOS: $V_{GS}$, $V_{DS}$, $V_{th}$ (enhancement) and $I_{DS}$. The examiner's main complaint in 2014 was students drawing them positive.` });
  C({ id: 'ty9', d: 'types', t: 'mcq', src: 'Tutorial 3 Q4',
    o: ['OFF', 'ON, in the triode region', 'ON, in saturation'], a: 0, keep: 1,
    q: R`A p-channel **enhancement** MOSFET has $V_{th} = -0.7$ V. The gate is at $V_{GS} = +1$ V. The device is:`,
    why: R`A pMOS turns on when $V_{GS}$ is **more negative** than $V_{th}$. $+1$ V is the wrong way, so there is no channel.` });
  C({ id: 'ty10', d: 'types', t: 'mcq', src: '2014 Q3c',
    o: ['ON', 'OFF'], a: 0, keep: 1,
    q: R`Same device, $V_{th} = -0.7$ V. Now $V_{GS} = -1$ V. The device is:`,
    why: R`$-1$ V is more negative than $-0.7$ V, so holes are pulled to the surface. Overdrive $V_{GS}-V_{th} = -0.3$ V.` });
  C({ id: 'ty11', d: 'types', t: 'pick', src: '2017 Q3a',
    o: [R`Implant **acceptors** into the top surface of the n-substrate ($N_A > N_D$ there)`, R`Pick a gate material with $\phi_{gate} > \phi_{Si}$ so holes are already at the surface`, 'Make the oxide thicker', R`Dope the source and drain $n^+$`], a: [0, 1],
    q: 'A p-channel **depletion** MOSFET needs holes under the gate **before** any voltage is applied. Tick the **two** fabrication methods the 2017 answer wanted.',
    why: R`Either put the holes there by **doping the surface p-type**, or let a **work function difference** do it. "Very often only one method was given", so learn both.` });
  C({ id: 'ty12', d: 'types', t: 'mcq', src: '2014 Q3a(iii)',
    o: ['Ohmic contacts on heavily doped regions', 'Schottky contacts', 'pn junctions', 'MOS capacitors'], a: 0,
    q: 'The metal contacts on the **source and drain** of an ordinary MOSFET are:',
    why: 'Source and drain are heavily doped so the metal makes an **Ohmic** contact. Marks were lost for drawing it as a Schottky (depletion) contact.' });
  C({ id: 'ty13', d: 'types', t: 'yn', src: 'Slides: conclusions', o: YN, a: 0,
    q: 'A MOSFET is a **majority carrier** device.',
    why: 'The carriers in the channel are the same type as the source and drain, and they move by **drift**. Compare with the BJT, which runs on minority carrier diffusion.' });
  C({ id: 'ty14', d: 'types', t: 'mcq', src: 'Slides: current and control',
    o: ['The drain-substrate pn junction is reverse biased', 'The oxide blocks the current', 'The source is grounded', 'There are no carriers in the source'], a: 0,
    q: R`n-channel enhancement MOSFET, $V_{GS}=0$. You apply $V_{DS}>0$. Why is there **no current**?`,
    why: R`Source-substrate-drain is $n^+$ p $n^+$: two diodes back to back. With $V_{DS}>0$ the drain diode is **reverse biased**. The gate has to make a path.`,
    fig: function () { return F.xsec({ vd: 'V_{DS} > 0', vg: '0 V' }); } });
  C({ id: 'ty15', d: 'types', t: 'mcq', src: 'Slides: modes of operation',
    o: [{ fig: function () { return F.tr({ vth: 1, nolab: 1 }); }, t: 'A' }, { fig: function () { return F.tr({ vth: -1, nolab: 1 }); }, t: 'B' }, { fig: function () { return F.tr({ vth: -1, p: 1, nolab: 1 }); }, t: 'C' }], a: 1, keep: 1,
    q: R`Which transfer characteristic ($I_{DS}$ against $V_{GS}$) belongs to an **n-channel depletion** MOSFET?`,
    why: R`n-channel: current positive, rising to the right. Depletion: already conducting at $V_{GS}=0$, so the curve starts at a **negative** $V_{th}$. That is B.` });
  C({ id: 'ty16', d: 'types', t: 'mcq', src: '2017 Q3d',
    o: [{ fig: function () { return F.tr({ vth: 1, p: 1, nolab: 1 }); }, t: 'A' }, { fig: function () { return F.tr({ vth: -1, p: 1, nolab: 1 }); }, t: 'B' }, { fig: function () { return F.tr({ vth: 1, nolab: 1 }); }, t: 'C' }], a: 0, keep: 1,
    q: R`Which transfer characteristic belongs to a **p-channel depletion** MOSFET in saturation?`,
    why: R`Three marks, three things: **quadratic** curve, $V_{th}$ **positive**, current **negative**. That is A: it starts at $+V_{th}$ and is already conducting at $V_{GS}=0$.` });
  C({ id: 'ty17', d: 'types', t: 'mcq', src: 'Slides: CMOS inverter',
    o: ['One pMOS and one nMOS', 'Two nMOS', 'Two pMOS', 'One MOSFET and one resistor'], a: 0,
    q: 'A CMOS inverter is built from:',
    why: R`pMOS on top ($V_{th}<0$), nMOS underneath ($V_{th}>0$). Input high turns the nMOS on and the pMOS off, so the output goes low.` });

  /* =================================================================== 2 MOS gate */
  D({ id: 'mos', name: 'What the gate does', sub: 'accumulation, depletion, inversion: the band diagram from gate to substrate' });
  C({ id: 'mo0', d: 'mos', t: 'info', fig: function () { return F.gb({ b: 36, v: 62, car: 'e', showV: 'eV_{GS}' }); },
    q: R`Cut **down** through the gate: metal, oxide, silicon. For a **p-type** substrate (nMOS):

- $V_G < 0$: **accumulation**. Holes pile up at the surface. Bands bend **up**.
- $0 < V_G < V_{th}$: **depletion**. Holes pushed away. Bands bend **down**.
- $V_G \ge V_{th}$: **inversion**. Electrons at the surface. Bands bend **down a lot**.
- $E_F$ in the silicon stays **flat** (no current through the oxide). The gate's $E_F$ moves by $eV_{GS}$: **down** for a positive voltage.
- The field points from **+ to −**.

For an n-type substrate (pMOS) flip every sign.` });
  C({ id: 'mo1', d: 'mos', t: 'mcq', src: 'Tutorial 3 Q1', fig: function () { return F.gb({ b: -9, v: -24 }); },
    o: ['Accumulation', 'Depletion', 'Strong inversion', 'Flat band'], a: 0, keep: 1,
    q: 'Gate on a p-type substrate. Which condition is this?',
    why: R`The bands bend **up** at the surface, so $E_V$ gets closer to $E_F$: **more holes** there. The gate $E_F$ is lifted, which means a **negative** gate voltage.` });
  C({ id: 'mo2', d: 'mos', t: 'mcq', src: 'Tutorial 3 Q1', fig: function () { return F.gb({ b: 16, v: 28 }); },
    o: ['Accumulation', 'Depletion', 'Strong inversion', 'Flat band'], a: 1, keep: 1,
    q: 'Gate on a p-type substrate. Which condition is this?',
    why: R`Bands bend **down a little**. $E_V$ moves away from $E_F$ at the surface, so holes are pushed out, but $E_C$ is still far from $E_F$: no electrons yet.` });
  C({ id: 'mo3', d: 'mos', t: 'mcq', src: 'Tutorial 3 Q1 · 2016 Q1d(i)', fig: function () { return F.gb({ b: 36, v: 62 }); },
    o: ['Accumulation', 'Depletion', 'Inversion', 'Flat band'], a: 2, keep: 1,
    q: 'Gate on a p-type substrate. Which condition is this?',
    why: R`Bands bend down so far that $E_C$ at the surface is as close to $E_F$ as $E_V$ is in the bulk. The surface has turned **n-type**: that is the channel.` });
  C({ id: 'mo4', d: 'mos', t: 'mcq', src: 'Tutorial 3 Q1', fig: function () { return F.gb({ b: 0, v: 0 }); },
    o: ['Accumulation', 'Depletion', 'Inversion', 'Flat band'], a: 3, keep: 1,
    q: 'Gate on a p-type substrate. Which condition is this?',
    why: R`No bending anywhere. This is what you get at $V_{GS}=0$ **only if** the gate and silicon work functions are equal ($\phi_m=\phi_s$).` });
  C({ id: 'mo5', d: 'mos', t: 'mcq', src: 'Tutorial 3 Q1',
    o: ['Negative', 'Small and positive', 'Large and positive', 'Zero'], a: 0, keep: 1,
    q: 'p-type substrate. What gate voltage gives **accumulation**?',
    why: 'A negative gate attracts the positive holes to the surface.' });
  C({ id: 'mo6', d: 'mos', t: 'mcq', src: 'Tutorial 3 Q1',
    o: ['Depletion: small positive. Inversion: larger positive', 'Depletion: negative. Inversion: positive', 'Depletion: large positive. Inversion: small positive', 'Both need the same voltage'], a: 0,
    q: 'p-type substrate. Give the sign and relative size of the gate voltage for **depletion** and for **strong inversion**.',
    why: R`Both positive. Depletion is $0<V_G<V_{th}$. Strong inversion needs $V_G > V_{th}$. The question asks for "sign and relative magnitude", so say both.` });
  C({ id: 'mo7', d: 'mos', t: 'mcq', src: 'Tutorial 3 Q1',
    o: ['From the semiconductor towards the gate', 'From the gate towards the semiconductor', 'Along the surface, source to drain', 'There is no field'], a: 0,
    q: R`p-type substrate in **accumulation** ($V_G<0$). Which way does the electric field point?`,
    why: 'Field goes from + to −. The gate is negative, so the field points **towards the gate**.' });
  C({ id: 'mo8', d: 'mos', t: 'mcq', src: 'Tutorial 3 Q1',
    o: ['From the gate into the semiconductor', 'From the semiconductor towards the gate', 'There is no field'], a: 0,
    q: R`p-type substrate in **depletion or inversion** ($V_G>0$). Which way does the electric field point?`,
    why: 'The gate is positive, so the field points **from the gate into the silicon**. It pushes holes down and pulls electrons up.' });
  C({ id: 'mo9', d: 'mos', t: 'mcq', src: 'Slides: threshold voltage',
    o: ['The electron density at the oxide/Si surface equals the hole density in the bulk', 'The first electron arrives at the surface', 'The depletion region disappears', 'The bands become flat'], a: 0,
    q: R`How is the **threshold voltage** defined (p-type substrate)?`,
    why: R`Threshold: $n_s$ at the surface $= p$ in the bulk. The surface is as strongly n-type as the bulk is p-type.` });
  C({ id: 'mo10', d: 'mos', t: 'mcq', src: '2016 Q1d(i) mark scheme',
    o: [R`$E_C - E_F$ at the surface equals $E_F - E_V$ in the bulk`, R`$E_C$ touches $E_V$ at the surface`, R`$E_F$ bends down with the bands`, R`$E_C - E_F$ is the same at the surface as in the bulk`], a: 0,
    q: R`On the band diagram at $V_{GS}=V_{th}$, how do you **show** that it is threshold?`,
    why: R`Two of the six marks were for the "correct distance $E_C$ to $E_F$ at the interface". Draw $E_C$ at the surface as close to $E_F$ as $E_V$ is in the bulk.`,
    figA: function () { return F.gb({ b: 36, v: 62, car: 'e' }); } });
  C({ id: 'mo11', d: 'mos', t: 'mcq', src: '2016 Q1d(i)',
    o: [R`As the step $eV_{GS}$ between the gate's $E_F$ and the silicon's $E_F$`, 'As the height of the oxide barrier', R`As the gap between $E_C$ and $E_V$`, 'As the amount the bands bend'], a: 0,
    q: R`"Indicate $V_{GS}$ on the sketch." Where does $V_{GS}$ appear on a gate-to-substrate band diagram?`,
    why: R`A voltage is a difference in **Fermi levels**. Positive $V_{GS}$ puts the gate's $E_F$ **below** the silicon's by $eV_{GS}$.`,
    figA: function () { return F.gb({ b: 36, v: 62, showV: 'eV_{GS}' }); } });
  C({ id: 'mo12', d: 'mos', t: 'mcq', src: 'Slides: flat band',
    o: ['No current flows through the oxide', 'The silicon is heavily doped', 'The gate is grounded', 'The field in the silicon is zero'], a: 0,
    q: R`Why is $E_F$ drawn **flat** in the silicon even when a gate voltage is applied?`,
    why: R`SiO$_2$ is a perfect insulator. No current means no change in $E_F$ through the silicon. Only $E_C$ and $E_V$ bend.` });
  C({ id: 'mo13', d: 'mos', t: 'mcq', src: '2016 Q3b',
    o: ['Accumulation', 'Depletion', 'Inversion', 'Flat band'], a: 0, keep: 1,
    q: R`nMOS on p-Si. The gate work function is **larger** than the substrate's: $\phi_G - \phi_S = 1$ V. All contacts at 0 V. What state is the surface in?`,
    why: R`$\phi_G > \phi_S$ acts like a built-in **negative** gate voltage: the bands bend up and holes accumulate. The 2016 answer: "When $\phi_G > \phi_S$ then the MOSFET is in accumulation."`,
    figA: function () { return F.gb({ b: -9, v: 0 }); } });
  C({ id: 'mo14', d: 'mos', t: 'mcq', src: 'Tutorial 3 Q1',
    o: ['The bands already bend at the surface with no voltage applied', 'Nothing: the bands stay flat', 'Current flows through the oxide until they are equal'], a: 0,
    q: R`The gate and the silicon have **different** work functions. What happens when the contact is made, before any voltage is applied?`,
    why: R`The Fermi levels must line up. That leaves a **surface potential** (band bending) at zero bias. Flat band then needs $V_{GS}=V_{FB}$, not 0.` });
  C({ id: 'mo15', d: 'mos', t: 'yn', src: 'Tutorial 3 Q1', o: YN, a: 0,
    q: 'In strong inversion on a p-type substrate, the surface holds **more electrons** than the bulk holds holes.',
    why: 'That is what "strong" means: past threshold, the surface electron density is higher than the bulk hole density.' });
  C({ id: 'mo16', d: 'mos', t: 'mcq', src: 'Slides: pMOS',
    o: ['A negative gate voltage, holes at the surface', 'A positive gate voltage, electrons at the surface', 'A positive gate voltage, holes at the surface', 'A negative gate voltage, electrons at the surface'], a: 0,
    q: 'Inversion of an **n-type** substrate (pMOS) needs:',
    why: 'Flip everything. A negative gate pulls the minority carriers (holes) to the surface of the n-type silicon.' });
  C({ id: 'mo17', d: 'mos', t: 'pick', src: '2016 Q1d(i) and Q3b mark schemes',
    o: ['Bands bending the right way', R`The right distance from $E_C$ to $E_F$ at the surface`, R`The right shift between the gate's $E_F$ and the silicon's $E_F$`, R`$E_F$ bending inside the silicon`], a: [0, 1, 2],
    q: 'A gate-to-substrate band diagram is worth 6 marks: 2 + 2 + 2. Tick the **three** things that earn them.',
    why: R`[2] correct bending, [2] correct $E_C$ to $E_F$ distance at the interface, [2] correct $E_F$ shift. $E_F$ in the silicon stays flat.` });
  C({ id: 'mo18', d: 'mos', t: 'mcq', src: '2017 Q3c',
    o: [R`Level with the silicon's $E_F$, and the bands are **already bent past threshold**`, R`Level with the silicon's $E_F$, and the bands are flat`, R`Below the silicon's $E_F$ by $eV_{th}$`], a: 0,
    q: R`p-channel **depletion** MOSFET at $V_{GS}=0$. On the gate-to-substrate band diagram, where is the gate's $E_F$ and what do the bands do?`,
    why: R`$V_{GS}=0$ so the Fermi levels are **level**. It is a depletion device, so the channel exists already: the bands must bend "further than required for reaching threshold".` });
  C({ id: 'mo19', d: 'mos', t: 'mcq', src: 'Slides: MOS band diagrams',
    o: ['Straight sloped lines', 'Curves, like in the silicon', 'Flat lines always'], a: 0,
    q: 'With a voltage across it, how are the bands drawn **inside the oxide**?',
    why: R`No charge in the oxide, so the field is uniform: $dE_C/dx = e\mathcal{E}$ is constant. Straight tilted lines. In the silicon the charge makes them **curve**.` });

  /* =================================================================== 3 C-V */
  D({ id: 'cv', name: 'The C-V curve', sub: R`$C_{max}$, $C_{min}$, and what they tell you` });
  C({ id: 'cv0', d: 'cv', t: 'info', fig: function () { return F.cv({ sub: 'p', x1: 0, x2: 60, t2: 'V_{th}' }); },
    q: R`The gate is a capacitor. What sits under the oxide sets $C$.

- **Accumulation**: carriers right at the surface. Only the oxide counts. $C_{max} = C_{ox}$.
- **Depletion**: the oxide in **series** with the depletion layer. $C$ falls.
- **At threshold** the depletion layer is at its widest. $C_{min}$.

$$C_{ox}=\frac{\varepsilon_0\varepsilon_{ox}}{t_{ox}} \qquad \frac{1}{C_{min}}=\frac{1}{C_{ox}}+\frac{1}{C_{depl}} \qquad C_{depl}=\frac{\varepsilon_0\varepsilon_{Si}}{d_{max}}$$

- p-substrate (nMOS): $C$ is **high for negative** $V_{GS}$. n-substrate (pMOS): high for positive.
- $C_{ox}$ is **per unit area**. A curve in farads must be divided by $W \times L$.` });
  C({ id: 'cv1', d: 'cv', t: 'mcq', src: 'Tutorial 3 Q2', o: ['Accumulation', 'Depletion', 'At threshold', 'It is the same everywhere'], a: 0,
    q: 'In which condition is the gate capacitance at its **maximum**?',
    why: R`In accumulation the charge sits right under the oxide, so only the oxide separates the plates: $C_{max}=C_{ox}$.` });
  C({ id: 'cv2', d: 'cv', t: 'mcq', src: 'Tutorial 3 Q2 and Q7 · 2014 Q3b',
    o: [R`$C_{max}=\dfrac{\varepsilon_0\varepsilon_{ox}}{t_{ox}}$`, R`$C_{max}=\dfrac{\varepsilon_0\varepsilon_{Si}}{t_{ox}}$`, R`$C_{max}=\dfrac{\varepsilon_0\varepsilon_{ox}}{d_{max}}$`, R`$C_{max}=\varepsilon_0\varepsilon_{ox}\,t_{ox}$`], a: 0,
    q: R`Which expression gives the maximum capacitance per area?`,
    why: R`Parallel plate capacitor with the **oxide** as the dielectric and $t_{ox}$ as the gap. This is how you get $t_{ox}$ from a C-V curve.` });
  C({ id: 'cv3', d: 'cv', t: 'mcq', src: 'Tutorial 3 Q2 · 2014 Q3b(iii) · 2016 Q3d',
    o: ['The oxide capacitance in series with the depletion capacitance', 'The oxide capacitance on its own', 'The depletion capacitance on its own', 'The oxide and depletion capacitances added together'], a: 0,
    q: R`What is $C_{min}$ made of?`,
    why: R`Two capacitors stacked on top of each other: $\dfrac{1}{C_{min}}=\dfrac{1}{C_{ox}}+\dfrac{1}{C_{depl}}$. Series capacitors give a **smaller** total.` });
  C({ id: 'cv4', d: 'cv', t: 'mcq', src: '2014 Q3b(iii) examiner comment',
    o: ['At its maximum', 'At its minimum', 'Zero'], a: 0, keep: 1,
    q: R`When the capacitance is at its **minimum**, the depletion width is:`,
    why: R`"When the capacitance is minimum, then the depletion width is maximum." Wide gap, small capacitance. This happens at $V_{GS}=V_{th}$.` });
  C({ id: 'cv5', d: 'cv', t: 'mcq', src: 'Tutorial 3 Q7', fig: function () { return F.cv({ sub: 'p', x1: 0, x2: 60 }); },
    o: ['n-channel (p-type substrate)', 'p-channel (n-type substrate)', 'Cannot tell from a C-V curve'], a: 0, keep: 1,
    q: 'Measured C-V curve of a MOSFET gate. What type of MOSFET is it?',
    why: R`$C$ is high for **negative** $V_{GS}$: a negative gate is accumulating **holes**, so the substrate is p-type, so the channel is **n**.` });
  C({ id: 'cv6', d: 'cv', t: 'mcq', src: 'Tutorial 3 Q7 · 2014 Q3a(i)', fig: function () { return F.cv({ sub: 'n', x1: -60, x2: 0 }); },
    o: ['p-channel (n-type substrate)', 'n-channel (p-type substrate)', 'Cannot tell from a C-V curve'], a: 0, keep: 1,
    q: 'Measured C-V curve of a MOSFET gate. What type of MOSFET is it?',
    why: R`$C$ is at its maximum with no (or positive) gate voltage and **drops for negative** $V_{GS}$. A negative gate depletes **electrons**, so the substrate is n-type: **p-channel**.` });
  C({ id: 'cv7', d: 'cv', t: 'mcq', src: '2014 Q3c(i)', fig: function () { return F.cv({ sub: 'n', x1: -60, x2: 0, t1: '−0.7 V' }); },
    o: [R`$-0.7$ V`, R`$0$ V`, R`$+0.7$ V`, 'It cannot be read off a C-V curve'], a: 0, keep: 1,
    q: R`The capacitance stops falling at $V_{GS} = -0.7$ V. What is the threshold voltage?`,
    why: R`$C$ reaches $C_{min}$ when the depletion layer stops growing, and that is **threshold**. So $V_{th}=-0.7$ V (negative: a p-channel enhancement device).` });
  C({ id: 'cv8', d: 'cv', t: 'mcq', src: '2014 Q3b(i) examiner comment',
    o: [R`Divide it by the gate area $W_G \times L_G$`, R`Multiply it by the gate area $W_G \times L_G$`, R`Divide it by $t_{ox}$`, 'Nothing, use it as it is'], a: 0,
    q: R`The C-V curve gives $C_{max}$ in **pF**. What must you do before using $C_{ox}=\varepsilon_0\varepsilon_{ox}/t_{ox}$?`,
    why: R`$C_{ox}$ is a capacitance **per area**. Common mistake in 2014: "forgetting that $C_{ox}$ is a capacitance per area and that the C-V characteristic was given in F".` });
  C({ id: 'cv9', d: 'cv', t: 'mcq', src: 'Tutorial 3 Q2 answer note',
    o: [R`$\varepsilon_{Si}$`, R`$\varepsilon_{ox}$`, R`$\varepsilon_0$ only`], a: 0, keep: 1,
    q: R`Which dielectric constant goes into the **depletion** capacitance $C_{depl}=\varepsilon_0\varepsilon_{?}/d_{max}$?`,
    why: R`The depletion layer is **silicon**. The tutorial answer flags it: "Be careful, as different dielectric materials are considered." Oxide for $C_{ox}$, silicon for $C_{depl}$.` });
  C({ id: 'cv10', d: 'cv', t: 'mcq', src: 'Tutorial 3 Q2', o: ['It goes up', 'It goes down', 'It does not change'], a: 0, keep: 1,
    q: R`The oxide is made **thinner**. What happens to $C_{max}$?`,
    why: R`$C_{ox}=\varepsilon_0\varepsilon_{ox}/t_{ox}$. Smaller gap, bigger capacitance.` });
  C({ id: 'cv11', d: 'cv', t: 'mcq', src: '2016 Q3c',
    o: [R`At the flat band voltage $V_{FB}=\phi_G-\phi_S$`, R`At $V_{GS}=0$`, R`At $V_{GS}=V_{th}$`, 'It never falls'], a: 0,
    q: R`nMOS with $\phi_G-\phi_S=1$ V, so the surface is in accumulation at 0 V. As $V_{GS}$ is raised from negative values, where does $C$ **start to fall**?`,
    why: R`It stays at $C_{max}$ while the surface is still accumulated, right up to **flat band**. Depletion builds between $V_{FB}$ and $V_{th}$. $C$ is at its minimum for $V_{GS}>V_{th}$.`,
    figA: function () { return F.cv({ sub: 'p', x1: 35, x2: 95, t1: 'V_{FB}', t2: 'V_{th}' }); } });
  C({ id: 'cv12', d: 'cv', t: 'pick', src: '2016 Q3c',
    o: [R`$V_{GS}=V_{FB}$: accumulation ends, $C$ starts to fall`, R`$V_{GS}=V_{th}$: depletion width is at its maximum, $C$ reaches $C_{min}$`, R`$V_{GS}=0$: always the point where $C$ changes`, R`$V_{GS}=V_{DS}$: pinch-off`], a: [0, 1],
    q: R`"Comment on each voltage $V_{GS}$ where $C_{GS}$ deviates from a constant value." Tick the **two** voltages to comment on.`,
    why: R`The curve has two corners: flat band (leaves $C_{max}$) and threshold (arrives at $C_{min}$). Label both on the axis and say what the surface is doing in each of the three ranges.` });
  C({ id: 'cv13', d: 'cv', t: 'mcq', src: '2017 Q3e',
    o: [R`$C_{max}=C_{ox}\times A$ with $C_{ox}=\dfrac{\varepsilon_0\varepsilon_{ox}}{t_{ox}}$`, R`$C_{max}=\dfrac{\varepsilon_0\varepsilon_{Si}}{d_{max}}\times A$`, R`$C_{max}=\dfrac{t_{ox}}{\varepsilon_0\varepsilon_{ox}}$`], a: 0,
    q: R`"Give the expression of the maximum capacitance as a function of $t_{ox}$." (Capacitance in farads, gate area $A$.)`,
    why: R`Oxide capacitance per area, times the gate area. Also mark $V_{th}$ on the voltage axis of your sketch: it was asked for.` });
  C({ id: 'cv14', d: 'cv', t: 'yn', src: '2014 Q3b(i)', o: YN, a: 0,
    q: R`$C_{ox}$ is a capacitance **per unit area** (F/cm$^2$).`,
    why: R`Yes. Total gate capacitance in farads is $C_{ox}\times W\times L$.` });
  C({ id: 'cv15', d: 'cv', t: 'mcq', src: 'Tutorial 3 Q7',
    o: [R`$C_{depl}=\dfrac{C_{ox}\,C_{min}}{C_{ox}-C_{min}}$`, R`$C_{depl}=C_{ox}-C_{min}$`, R`$C_{depl}=\dfrac{C_{ox}+C_{min}}{C_{ox}\,C_{min}}$`, R`$C_{depl}=C_{min}$`], a: 0,
    q: R`You have read $C_{max}=C_{ox}$ and $C_{min}$ off the curve. Rearranged for the depletion capacitance:`,
    why: R`From $\dfrac{1}{C_{depl}}=\dfrac{1}{C_{min}}-\dfrac{1}{C_{ox}}$. Then $d_{max}=\varepsilon_0\varepsilon_{Si}/C_{depl}$.` });
  C({ id: 'cv16', d: 'cv', t: 'mcq', src: 'Formula sheet: maximum depletion width',
    o: ['Narrower', 'Wider', 'No change'], a: 0, keep: 1,
    q: R`The substrate is doped **more heavily**. The maximum depletion width becomes:`,
    why: R`In the given formula $N_{substrate}$ is on the bottom (and only inside a $\ln$ on top), so $d_{max}$ shrinks. A narrower layer means a **larger** $C_{min}$.` });

  /* =================================================================== 4 channel */
  D({ id: 'chan', name: 'The channel and the current', sub: 'barrier, drift, the charge along the channel, pinch-off' });
  C({ id: 'ch0', d: 'chan', t: 'info', fig: function () { return F.sd({ h: 55, barrier: 1, dots: 1 }); },
    q: R`Now cut **along** the channel: source, channel, drain.

- A **potential barrier** sits between the source and the channel. With no gate voltage it blocks the electrons.
- The **gate lowers the barrier**. Electrons from the source get over it (diffusion).
- $V_{DS}$ makes a field along the channel. The electrons **drift** to the drain.
- The channel charge gets thinner towards the drain:

$$Q_n(x) = -C_{ox}\big(V_{GS}-V_{th}-V(x)\big)$$

- When $V_{DS}=V_{GS}-V_{th}$ the charge at the drain end is zero: **pinch-off**.` });
  C({ id: 'ch1', d: 'chan', t: 'mcq', src: 'Slides: conclusions', o: ['Drift', 'Diffusion', 'Tunnelling', 'Recombination'], a: 0,
    q: 'What carries the current **through the channel** of a MOSFET?',
    why: R`$V_{DS}$ sets up a field along the channel and the carriers **drift**. "Current is determined by drift through a channel."` });
  C({ id: 'ch2', d: 'chan', t: 'mcq', src: 'Slides: band diagram from S to D', fig: function () { return F.sd({ h: 55, vd: 30, dots: 1 }); },
    o: ['The potential barrier between the source and the channel', 'The oxide', 'The reverse biased source contact', 'There are no electrons in the source'], a: 0,
    q: R`nMOS with $V_{GS}=0$ and $V_{DS}>0$. On this source-to-drain band diagram, what stops the electrons?`,
    why: R`The source electrons face a barrier $eV_0$ into the p-type channel region. "Need gate to lower $V_0$."` });
  C({ id: 'ch3', d: 'chan', t: 'mcq', src: '2015 Q2b',
    o: ['It lowers the source-channel barrier', 'It raises the source-channel barrier', 'It tilts the bands from source to drain', 'It widens the band gap'], a: 0,
    q: R`On the source-to-drain band diagram, what does **increasing** $V_{GS}$ above $V_{th}$ do?`,
    why: R`The model answer draws the diagram for three gate voltages: "the potential barrier between the source and channel **decreases** with increasing gate voltage".`,
    figA: function () { return F.sd({ h: 16, barrier: 1, dots: 1 }); } });
  C({ id: 'ch4', d: 'chan', t: 'mcq', src: '2015 Q2b',
    o: ['Diffusion of electrons over the source-channel barrier', 'Drift across the oxide', 'Recombination in the channel', 'Diffusion of holes from the drain'], a: 0,
    q: R`Which process **controls the size** of $I_{DS}$ at a fixed $V_{DS}$?`,
    why: R`Only source electrons with energy above the barrier $eV_0$ can **diffuse** into the channel, then drift to the drain. The gate sets the barrier, so the gate sets the supply.` });
  C({ id: 'ch5', d: 'chan', t: 'mcq', src: '2015 Q2a',
    o: [R`$n(x)$ is large (big drift) and almost the same at both ends (tiny gradient)`, 'There are no electrons in the channel', 'The diffusion constant is zero in silicon', 'The field in the channel is zero'], a: 0,
    q: R`Triode region, strong inversion ($V_{DS}\ll V_{GS}-V_{th}$). Why is the **diffusion** current in the channel negligible?`,
    why: R`$V_{DS}$ is small so $V_{GD}\approx V_{GS}$: nearly the same voltage across the oxide at both ends, so nearly the same $n$. Small $dn/dx$ means small diffusion. Large $n$ means large drift. "Diffusion is neglected" with no reason got **zero** marks.` });
  C({ id: 'ch6', d: 'chan', t: 'mcq', src: '2015 Q2c(i)',
    o: [R`$Q(x)=-C_{ox}\big(V_{GS}-V_{th}-V(x)\big)$`, R`$Q(x)=-C_{ox}\big(V_{GS}+V_{th}+V(x)\big)$`, R`$Q(x)=-C_{ox}\,V_{DS}$`, R`$Q(x)=-C_{ox}\big(V_{GS}-V_{th}\big)V(x)$`], a: 0,
    q: R`The inversion charge per area at position $x$ along the channel is:`,
    why: R`$Q=CV$ with $V$ = the voltage across the oxide **above threshold** at that point. Gate is at $V_{GS}$, channel is at $V(x)$, and nothing appears until $V_{th}$.` });
  C({ id: 'ch7', d: 'chan', t: 'mcq', src: '2015 Q2c(i)',
    o: [R`The channel voltage rises towards the drain, so less voltage is left across the oxide`, 'Electrons are negative', 'The drain is reverse biased', 'The oxide is thinner at the drain'], a: 0,
    q: R`Why does $V(x)$ come in with a **minus** sign in $Q(x)=-C_{ox}(V_{GS}-V_{th}-V(x))$?`,
    why: R`Voltage across the oxide at $x$ is $V_{GS}-V(x)$. Higher channel voltage means **less inversion**. "There will be less inversion for higher $V_{DS}$."` });
  C({ id: 'ch8', d: 'chan', t: 'mcq', src: 'Slides: a closer look at the inversion layer',
    o: [R`$V_{GS}$ at the source end, $V_{GS}-V_{DS}$ at the drain end`, R`$V_{GS}$ at both ends`, R`$V_{DS}$ at the source end, $V_{GS}$ at the drain end`], a: 0,
    q: 'What is the voltage **across the oxide** at each end of the channel?',
    why: R`Source end: $V_{GS}$. Drain end: $V_{GD}=V_{GS}-V_{DS}$, which is smaller. So the inversion layer is **thinner at the drain**.` });
  C({ id: 'ch9', d: 'chan', t: 'mcq', src: 'Tutorial 3 Q5', fig: function () { return F.xsec({ ch: 'taper', vg: 'V_{GS} > V_{th}', vd: 'V_{DS}' }); },
    o: ['Triode region', 'Pinch-off', 'Cut-off', 'Accumulation'], a: 0, keep: 1,
    q: 'The shaded layer is the inversion layer. Which operating condition is this?',
    why: R`The channel reaches **all the way** to the drain, thinner at the drain end. $V_{DS}<V_{GS}-V_{th}$: triode.` });
  C({ id: 'ch10', d: 'chan', t: 'mcq', src: 'Tutorial 3 Q5', fig: function () { return F.xsec({ ch: 'pinch', vg: 'V_{GS} > V_{th}', vd: 'V_{DS}' }); },
    o: ['Triode region', 'Pinch-off (saturation)', 'Cut-off', 'Accumulation'], a: 1, keep: 1,
    q: 'The shaded layer is the inversion layer. Which operating condition is this?',
    why: R`The channel tapers to **nothing** at the drain end. That is pinch-off: $V_{DS}=V_{GS}-V_{th}$ (and beyond).` });
  C({ id: 'ch11', d: 'chan', t: 'mcq', src: 'Tutorial 3 Q5 · slides: pinch-off',
    o: [R`$V_{DS}=V_{GS}-V_{th}$`, R`$V_{DS}=V_{GS}+V_{th}$`, R`$V_{DS}=V_{th}$`, R`$V_{GS}=V_{th}$`], a: 0,
    q: 'Pinch-off begins when:',
    why: R`Put $V(L)=V_{DS}$ into $Q=-C_{ox}(V_{GS}-V_{th}-V_{DS})$. It hits zero when $V_{DS}=V_{GS}-V_{th}$.` });
  C({ id: 'ch12', d: 'chan', t: 'mcq', src: 'Slides: what happens at pinch-off',
    o: ['Across the depletion region between the channel and the drain', 'Evenly along the whole channel', 'Across the gate oxide', 'Across the source contact'], a: 0,
    q: R`In saturation, $V_{DS}$ is raised further. Where does the **extra** voltage drop?`,
    why: R`The channel-drain junction is reverse biased. "If $V_{DS}$ is increased, most of the extra voltage will be dropped across the channel-drain depletion region."` });
  C({ id: 'ch13', d: 'chan', t: 'mcq', src: 'Slides: pinch-off band diagram',
    o: ['The source-channel barrier does not change, so the supply of carriers does not change', 'The mobility falls to zero', 'The oxide breaks down', 'The channel is full'], a: 0,
    q: R`Why does $I_{DS}$ stay **constant** in saturation when $V_{DS}$ keeps rising?`,
    why: 'The barrier at the source "controls carrier supply". Extra drain voltage is absorbed at the drain end and never reaches the source barrier.' });
  C({ id: 'ch14', d: 'chan', t: 'mcq', src: 'Slides: why is there current through a depletion region?',
    o: ['The field in the depletion region sweeps them across to the drain, like carriers in a reverse biased diode', 'They tunnel through the oxide', 'They cannot: the current is zero', 'They recombine and are re-emitted'], a: 0,
    q: 'After pinch-off there is a depleted gap between the end of the channel and the drain. How do the electrons get across?',
    why: 'A reverse biased junction passes whatever carriers arrive at its edge. The channel delivers them, the field **drifts** them across.' });
  C({ id: 'ch15', d: 'chan', t: 'mcq', src: '2015 Q1g',
    o: [{ fig: function () { return F.xsec({ dep: 'drain', ch: 'uniform' }); }, t: 'A' }, { fig: function () { return F.xsec({ dep: 'drain' }); }, t: 'B' }, { fig: function () { return F.xsec({ dep: 'source' }); }, t: 'C' }], a: 1, keep: 1,
    q: R`"Sketch the depletion regions for this MOSFET when $0<V_{GS}<V_{th}$ and $V_{DS}>0$." Which sketch gets the marks?`,
    why: R`$V_{GS}<V_{th}$: depletion under the gate but **no inversion layer** (the most common mistake was drawing one). $V_{DS}>0$ reverse biases the drain junction, so the depletion region is **slightly wider at the drain**.` });
  C({ id: 'ch16', d: 'chan', t: 'yn', src: '2015 Q1g examiner comment', o: YN, a: 1,
    q: R`For $0<V_{GS}<V_{th}$ you should draw an inversion layer under the gate.`,
    why: R`Below threshold there is only **depletion**. No channel until $V_{GS}\ge V_{th}$.` });
  C({ id: 'ch17', d: 'chan', t: 'mcq', src: '2015 Q2c(ii)',
    o: [R`$V_{DS}/2$`, R`$V_{DS}$`, R`$V_{GS}/2$`, R`$V_{th}$`], a: 0,
    q: R`To find the charge **halfway** along the channel you need $V(x)$ there. In the triode region you take it as roughly:`,
    why: R`"Assuming a linear variation of $V(x)$ between source and drain." With $V_{DS}=0.1$ V the model answer used $0.05$ V.` });
  C({ id: 'ch18', d: 'chan', t: 'yn', src: 'Slides: conclusions', o: YN, a: 0,
    q: 'The drain current is **inversely** proportional to the gate length $L$.',
    why: R`$I_{DS}\propto W/L$. A shorter gate gives more current.` });
  C({ id: 'ch19', d: 'chan', t: 'mcq', src: '2016 Q3a',
    o: ['Electrons have a lower mass than holes, and mobility goes as 1/mass', 'Electrons carry more charge', 'There are more electrons than holes in silicon', 'Holes cannot drift'], a: 0,
    q: 'Why is the electron mobility higher than the hole mobility in Si? (30 words max.)',
    why: '"The mobility is inversely proportional to the mass of the carriers. The mass of electrons in Si is lower than that of holes and thus electron mobility is higher." 4 marks.' });
  C({ id: 'ch20', d: 'chan', t: 'mcq', src: 'Slides: applying a drain voltage', fig: function () { return F.sd({ h: 14, vd: 0 }); },
    o: [R`The drain side shifts **down** by $eV_{DS}$ and the channel bands slope down towards it`, R`The drain side shifts up by $eV_{DS}$`, 'The source barrier gets higher', 'Nothing changes'], a: 0,
    q: R`This is the source-to-drain diagram with the gate on and $V_{DS}=0$. What changes when you apply $V_{DS}>0$?`,
    why: R`A positive voltage **lowers** electron energy. The drain's $E_F$ sits $eV_{DS}$ below the source's. The slope in between is the field that drifts the electrons.`,
    figA: function () { return F.sd({ h: 14, vd: 32 }); } });
  C({ id: 'ch21', d: 'chan', t: 'mcq', src: 'Slides: pinch-off',
    o: ['Zero', R`$-C_{ox}(V_{GS}-V_{th})$`, 'At its maximum'], a: 0, keep: 1,
    q: R`At pinch-off, the inversion charge **at the drain end** of the channel is:`,
    why: R`$Q_{nD}=-C_{ox}(V_{GS}-V_{DS}-V_{th})$ and $V_{DS}=V_{GS}-V_{th}$, so $Q_{nD}=0$. The full value $-C_{ox}(V_{GS}-V_{th})$ is at the **source** end.` });

  /* =================================================================== 5 I-V */
  D({ id: 'iv', name: 'The I-V curves', sub: 'triode, saturation, transfer curves, channel length modulation' });
  C({ id: 'iv0', d: 'iv', t: 'info', fig: function () { return F.iv({ ab: 1 }); },
    q: R`**Always check the region first.** Compare $V_{DS}$ with the overdrive $V_{GS}-V_{th}$.

- **A, triode**: $V_{DS}<V_{GS}-V_{th}$. A resistor controlled by the gate.
- **B, saturation**: $V_{DS}\ge V_{GS}-V_{th}$. A current source controlled by the gate.
- The dashed line between them is **pinch-off**.

$$I_{DS}^{sat}=\frac{\mu C_{ox}W}{2L}\,(V_{GS}-V_{th})^2$$

- **Output** characteristic: $I_{DS}$ against $V_{DS}$. **Transfer** characteristic: $I_{DS}$ against $V_{GS}$.
- Real devices: the flat part slopes up slightly (channel length modulation).` });
  C({ id: 'iv1', d: 'iv', t: 'mcq', src: 'Tutorial 3 Q5', fig: function () { return F.iv({ ab: 1 }); },
    o: ['A is triode, B is saturation', 'A is saturation, B is triode', 'A is cut-off, B is triode'], a: 0, keep: 1,
    q: R`Output characteristic of an nMOS for one $V_{GS}>V_{th}$. Name the regions.`,
    why: R`Rising part = triode. Flat part = saturation. The boundary is pinch-off at $V_{DS}=V_{GS}-V_{th}$.` });
  C({ id: 'iv2', d: 'iv', t: 'mcq', src: 'Slides: current-voltage characteristics',
    o: ['A voltage controlled resistor', 'A voltage controlled current source', 'An open circuit', 'A capacitor'], a: 0,
    q: 'In the **triode** region the MOSFET behaves like:',
    why: R`For small $V_{DS}$, $I_{DS}\approx\dfrac{\mu C_{ox}W}{L}(V_{GS}-V_{th})V_{DS}$: current proportional to voltage, with a resistance set by $V_{GS}$.` });
  C({ id: 'iv3', d: 'iv', t: 'mcq', src: 'Slides: current-voltage characteristics',
    o: ['A voltage controlled current source', 'A voltage controlled resistor', 'A short circuit', 'A diode'], a: 0,
    q: 'In **saturation** the MOSFET behaves like:',
    why: R`The current no longer depends on $V_{DS}$, only on $V_{GS}$. That is a current source set by the gate.` });
  C({ id: 'iv4', d: 'iv', t: 'mcq', src: 'Region check', o: ['Triode', 'Saturation', 'Off'], a: 0, keep: 1,
    q: R`nMOS: $V_{th}=1$ V, $V_{GS}=3$ V, $V_{DS}=1$ V. Which region?`,
    why: R`Overdrive $=3-1=2$ V. $V_{DS}=1$ V is **less** than 2 V: triode.` });
  C({ id: 'iv5', d: 'iv', t: 'mcq', src: 'Region check', o: ['Triode', 'Saturation', 'Off'], a: 1, keep: 1,
    q: R`nMOS: $V_{th}=1$ V, $V_{GS}=2$ V, $V_{DS}=3$ V. Which region?`,
    why: R`Overdrive $=2-1=1$ V. $V_{DS}=3$ V is **more** than 1 V: saturation.` });
  C({ id: 'iv6', d: 'iv', t: 'mcq', src: 'Region check', o: ['Triode', 'Saturation', 'Off'], a: 2, keep: 1,
    q: R`nMOS: $V_{th}=1$ V, $V_{GS}=0.5$ V, $V_{DS}=3$ V. Which region?`,
    why: R`$V_{GS}<V_{th}$. No channel at all, whatever $V_{DS}$ is.` });
  C({ id: 'iv7', d: 'iv', t: 'mcq', src: '2014 Q3c(iii)',
    o: [R`$-0.3$ V`, R`$-1.7$ V`, R`$+0.3$ V`, R`$-0.7$ V`], a: 0,
    q: R`p-channel MOSFET, $V_{th}=-0.7$ V, $V_{GS}=-1$ V. At what $V_{DS}$ does it pinch off?`,
    why: R`$V_{DS}=V_{GS}-V_{th}=-1-(-0.7)=-0.3$ V. The I-V is "linear up to about $-0.3$ V and then saturates".` });
  C({ id: 'iv8', d: 'iv', t: 'mcq', src: '2014 Q3c(iii)',
    o: [{ fig: function () { return F.iv({ mark: true }); }, t: 'A' }, { fig: function () { return F.iv({ p: 1, mark: true }); }, t: 'B' }], a: 1, keep: 1,
    q: R`Which is the output characteristic of a **p-channel** MOSFET?`,
    why: R`Negative drain voltage, negative current. "The main problem was the lack of realisation that voltages and currents in a p-channel MOSFET are negative."` });
  C({ id: 'iv9', d: 'iv', t: 'pick', src: '2014 Q3c(iii)',
    o: [R`The saturation voltage $V_{DS}=V_{GS}-V_{th}$`, R`The saturation current $I_{DS}^{sat}$`, R`The oxide thickness`, R`The flat band voltage`], a: [0, 1],
    q: R`"Sketch the output characteristic... Indicate the voltage and current at saturation." Tick the **two** values you must put on the axes.`,
    why: R`Mark the pinch-off voltage on the $V_{DS}$ axis and the calculated $I_{DS}^{sat}$ on the current axis. One mark for the expression, two for the number.`,
    figA: function () { return F.iv({ mark: 'V_{GS} − V_{th}' }); } });
  C({ id: 'iv10', d: 'iv', t: 'mcq', src: 'Slides: transfer characteristics · 2017 Q3d',
    o: [R`A parabola (quadratic) starting at $V_{th}$`, R`A straight line starting at $V_{th}$`, 'A flat line', 'An exponential'], a: 0,
    q: R`Shape of the **transfer** characteristic ($I_{DS}$ against $V_{GS}$) in **saturation**:`,
    why: R`$I_{DS}^{sat}\propto(V_{GS}-V_{th})^2$. 2017 gave 2 marks just for "must be quadratic in saturation".`,
    figA: function () { return F.tr({ vth: 1 }); } });
  C({ id: 'iv11', d: 'iv', t: 'mcq', src: 'Slides: transfer characteristics',
    o: [R`A straight line starting at $V_{th}$`, R`A parabola starting at $V_{th}$`, 'A flat line', 'A curve that saturates'], a: 0,
    q: R`Shape of the transfer characteristic in the **triode** region (small fixed $V_{DS}$):`,
    why: R`$I_{DS}\approx\dfrac{\mu C_{ox}W\,V_{DS}}{L}(V_{GS}-V_{th})$: linear in $V_{GS}$.`,
    figA: function () { return F.tr({ vth: 1, lin: 1 }); } });
  C({ id: 'iv12', d: 'iv', t: 'mcq', src: 'Slides: real MOSFET characteristics',
    o: [{ fig: function () { return F.iv({}); }, t: 'A' }, { fig: function () { return F.iv({ clm: 1 }); }, t: 'B' }], a: 1, keep: 1,
    q: 'Which curve shows **channel length modulation**?',
    why: R`In a real device the "flat" part **slopes upward**. The tutorial Q5 answer draws both: ideal, and "considering channel length modulation".` });
  C({ id: 'iv13', d: 'iv', t: 'mcq', src: 'Slides: channel length modulation',
    o: [R`The pinched-off region grows, so the effective channel length shrinks, and $I\propto 1/L$`, 'The mobility rises with voltage', 'The oxide gets thinner', R`$V_{th}$ rises with $V_{DS}$`], a: 0,
    q: R`**Why** does $I_{DS}$ creep up with $V_{DS}$ in saturation in a real MOSFET?`,
    why: R`The channel length drops from $L$ to $L-\Delta L$, and $\Delta L$ grows with $V_{DS}$. Since $I\propto 1/(L-\Delta L)$, the current rises.` });
  C({ id: 'iv14', d: 'iv', t: 'mcq', src: 'Slides: channel length modulation',
    o: [R`$(1+\lambda V_{DS})$`, R`$(1-\lambda V_{DS})$`, R`$\lambda V_{DS}^2$`, R`$e^{\lambda V_{DS}}$`], a: 0,
    q: R`Channel length modulation multiplies $I_{DS}^{sat}$ by:`,
    why: R`$I_{DS}^{sat}=\dfrac{\mu C_{ox}W}{2L}(V_{GS}-V_{th})^2(1+\lambda V_{DS})$. The sloping lines extrapolate back to the Early voltage $V_A$ on the negative $V_{DS}$ axis.` });
  C({ id: 'iv15', d: 'iv', t: 'yn', src: 'Slides: ideal output characteristics', o: YN, a: 0,
    q: R`In an **ideal** MOSFET in saturation, $I_{DS}$ does not depend on $V_{DS}$.`,
    why: R`$I_{DS}^{sat}=\dfrac{\mu C_{ox}W}{2L}(V_{GS}-V_{th})^2$ has no $V_{DS}$ in it.` });
  C({ id: 'iv16', d: 'iv', t: 'mcq', src: 'Slides: output characteristics', fig: function () { return F.iv({ family: 1 }); },
    o: [R`Larger current, and saturation starts at a higher $V_{DS}$`, R`Larger current, and saturation starts at the same $V_{DS}$`, 'The same current', 'Smaller current'], a: 0,
    q: R`A family of output curves. What does a **larger** $V_{GS}$ do?`,
    why: R`Bigger overdrive: $I_{DS}^{sat}$ grows with $(V_{GS}-V_{th})^2$ and pinch-off moves out to $V_{DS}=V_{GS}-V_{th}$ (the dashed curve).` });
  C({ id: 'iv17', d: 'iv', t: 'mcq', src: 'Slides: depletion mode I-V', o: ['Yes', 'No'], a: 0, keep: 1,
    q: R`A **depletion mode** nMOS at $V_{GS}=0$ with $V_{DS}>0$. Does current flow?`,
    why: 'The channel exists without any gate voltage. Its output curves include one for a gate voltage of 0 and for negative gate voltages.' });
  C({ id: 'iv18', d: 'iv', t: 'mcq', src: 'Vocabulary',
    o: [R`$I_{DS}$ against $V_{DS}$`, R`$I_{DS}$ against $V_{GS}$`, R`$C$ against $V_{GS}$`, R`$g_m$ against $V_{GS}$`], a: 0,
    q: 'The **output** characteristic is a plot of:',
    why: R`Output = drain side: $I_{DS}$ against $V_{DS}$ (one curve per $V_{GS}$). **Transfer** = $I_{DS}$ against $V_{GS}$.` });

  /* =================================================================== 6 gm */
  D({ id: 'gm', name: 'Transconductance and small signal', sub: R`$g_m$, $g_o$, $C_{gs}$, $C_{gd}$ and the 2018 yes/no questions` });
  C({ id: 'gm0', d: 'gm', t: 'info',
    q: R`**Transconductance** = how well the gate controls the current.

$$g_m=\frac{dI_{DS}}{dV_{GS}}$$

- **Triode**: $g_m=\dfrac{\mu C_{ox}W}{L}\,V_{DS}$. Depends on the **drain** voltage.
- **Saturation**: $g_m=\dfrac{\mu C_{ox}W}{L}\,(V_{GS}-V_{th})$. Depends only on the **gate** voltage.
- Output conductance $g_o=\dfrac{dI_{DS}}{dV_{DS}}$.
- Small $V_{DS}$: $C_{gs}=C_{gd}\approx\tfrac12 C_{ox}WL$. Saturation: $C_{gd}=0$, $C_{gs}\approx\tfrac23 C_{ox}WL$.

Neither $g_m$ formula has the substrate doping in it.` });
  C({ id: 'gm1', d: 'gm', t: 'mcq', src: 'Slides: transconductance',
    o: [R`$g_m=\dfrac{dI_{DS}}{dV_{GS}}$`, R`$g_m=\dfrac{dI_{DS}}{dV_{DS}}$`, R`$g_m=\dfrac{I_{DS}}{V_{GS}}$`, R`$g_m=\dfrac{dV_{GS}}{dI_{DS}}$`], a: 0,
    q: 'The transconductance is defined as:',
    why: R`Change in output current per change in **gate** voltage, at constant $V_{DS}$. The $V_{DS}$ derivative is the output conductance $g_o$.` });
  C({ id: 'gm2', d: 'gm', t: 'mcq', src: 'Tutorial 3 Q6',
    o: [R`$g_m=\dfrac{\mu C_{ox}W}{L}\,V_{DS}$`, R`$g_m=\dfrac{\mu C_{ox}W}{L}\,(V_{GS}-V_{th})$`, R`$g_m=\dfrac{\mu C_{ox}W}{2L}\,(V_{GS}-V_{th})^2$`, R`$g_m=\dfrac{\mu C_{ox}W}{L}\,V_{GS}$`], a: 0,
    q: R`Transconductance in the **triode** region:`,
    why: R`Differentiate $I_{DS}=\dfrac{\mu C_{ox}W}{L}\big[(V_{GS}-V_{th})V_{DS}-\tfrac{V_{DS}^2}{2}\big]$ with respect to $V_{GS}$. Only the first term has $V_{GS}$, leaving $V_{DS}$.` });
  C({ id: 'gm3', d: 'gm', t: 'mcq', src: '2016 Q1d(ii) · Tutorial 3 Q8(i)',
    o: [R`$g_m=\dfrac{\mu C_{ox}W}{L}\,(V_{GS}-V_{th})$`, R`$g_m=\dfrac{\mu C_{ox}W}{L}\,V_{DS}$`, R`$g_m=\dfrac{\mu C_{ox}W}{2L}\,(V_{GS}-V_{th})$`, R`$g_m=\dfrac{\mu C_{ox}W}{2L}\,(V_{GS}-V_{th})^2$`], a: 0,
    q: R`Transconductance in **saturation**:`,
    why: R`Differentiate $I_{DS}^{sat}=\dfrac{\mu C_{ox}W}{2L}(V_{GS}-V_{th})^2$. The 2 comes down and cancels the $\tfrac12$.` });
  C({ id: 'gm4', d: 'gm', t: 'yn', src: '2018 Q1c(vii)', o: YN, a: 1,
    q: R`The transconductance $g_m$ of a MOSFET in the triode region (low $V_{DS}$) will **increase** when the doping density in the substrate increases.`,
    why: R`Triode: $g_m=\dfrac{\mu C_{ox}W}{L}V_{DS}$. There is no doping (and no $V_{th}$) in it. Official answer: **no**.` });
  C({ id: 'gm5', d: 'gm', t: 'yn', src: '2018 Q1c(viii)', o: YN, a: 0,
    q: R`The equivalent gate-drain capacitance $C_{GD}$ of a MOSFET can be neglected for the MOSFET in saturation.`,
    why: R`In saturation the channel is pinched off at the drain, so the drain no longer controls the channel charge: $C_{gd}=0$. Official answer: **yes**.` });
  C({ id: 'gm6', d: 'gm', t: 'yn', src: '2018 Q1c(vi)', o: YN, a: 1,
    q: R`Increasing the substrate doping of a MOSFET will **decrease** the threshold voltage.`,
    why: R`More doping means more majority carriers to push away before the surface can invert. $V_{th}$ goes **up**, not down. Official answer: **no**.` });
  C({ id: 'gm7', d: 'gm', t: 'mcq', src: 'Tutorial 3 Q8(i)',
    o: [R`Linear in $V_{GS}$, independent of $V_{DS}$`, R`Linear in $V_{DS}$, independent of $V_{GS}$`, 'Constant', R`Quadratic in $V_{GS}$`], a: 0,
    q: R`In saturation, $g_m$ is:`,
    why: R`$g_m^{sat}=\dfrac{\mu C_{ox}W}{L}(V_{GS}-V_{th})$: a straight line against $V_{GS}$, with no $V_{DS}$. "A perfect transconductor."` });
  C({ id: 'gm8', d: 'gm', t: 'mcq', src: 'Tutorial 3 Q6',
    o: [R`In triode $g_m$ changes with the output voltage $V_{DS}$; in saturation it does not`, 'The current is larger in triode', 'The triode region has no gain at all', 'Saturation uses less power'], a: 0,
    q: 'Why is **saturation** preferred over triode for analogue amplifiers?',
    why: R`Triode $g_m\propto V_{DS}$, so the gain is modulated by the output (load) voltage itself: the "variable-loading effect".` });
  C({ id: 'gm9', d: 'gm', t: 'mcq', src: 'Tutorial 3 Q8(ii)', fig: F.gml,
    o: ['1 V', '0 V', '3 V', '0.5 V'], a: 0, keep: 1,
    q: R`Measured $g_m^{sat}$ against $V_{GS}$. What is the threshold voltage?`,
    why: R`$g_m^{sat}=\dfrac{\mu C_{ox}W}{L}(V_{GS}-V_{th})$ is zero at $V_{GS}=V_{th}$. The line meets the axis at **1 V**.` });
  C({ id: 'gm10', d: 'gm', t: 'mcq', src: 'Tutorial 3 Q8(iii)', fig: F.gml,
    o: [R`$\dfrac{\mu C_{ox}W}{L}$`, R`$\dfrac{\mu C_{ox}W}{2L}$`, R`$V_{th}$`, R`$C_{ox}$`], a: 0,
    q: R`What does the **slope** of this line equal?`,
    why: R`Slope $=\dfrac{1-0}{3-1}=0.5$ S/V $=\dfrac{\mu C_{ox}W}{L}$. Solve for $C_{ox}$, then $t_{ox}=\varepsilon_0\varepsilon_{ox}/C_{ox}$.` });
  C({ id: 'gm11', d: 'gm', t: 'mcq', src: 'Slides: small signal equivalent circuit',
    o: [R`$g_o=\dfrac{dI_{DS}}{dV_{DS}}$`, R`$g_o=\dfrac{dI_{DS}}{dV_{GS}}$`, R`$g_o=\dfrac{V_{DS}}{I_{DS}}$`], a: 0,
    q: R`The output conductance $g_o$ is:`,
    why: R`Slope of the output characteristic. Ideal saturation: flat, so $g_o=0$. With channel length modulation it is small but not zero. $R_o=1/g_o$.` });
  C({ id: 'gm12', d: 'gm', t: 'mcq', src: 'Slides: small signal equivalent circuit in saturation',
    o: [R`A current source $g_m v_{gs}$ from drain to source, with $g_o$ across it`, R`A resistor $1/g_m$ from gate to drain`, R`A voltage source $g_m v_{gs}$ at the gate`, 'A diode from gate to source'], a: 0,
    q: 'The low frequency small signal model of a MOSFET in saturation is:',
    why: R`The gate is open circuit (it is an insulator). The output is a voltage controlled current source $i_{ds}=g_m v_{gs}$ in parallel with $g_o$. At high frequency add $C_{gs}$.` });
  C({ id: 'gm13', d: 'gm', t: 'mcq', src: 'Slides: capacitors',
    o: [R`$C_{gs}\approx\tfrac23 C_{ox}WL$, $C_{gd}=0$`, R`$C_{gs}=C_{gd}\approx\tfrac12 C_{ox}WL$`, R`$C_{gs}=0$, $C_{gd}\approx\tfrac23 C_{ox}WL$`, R`$C_{gs}=C_{gd}=C_{ox}WL$`], a: 0,
    q: R`Gate capacitances in **saturation**:`,
    why: R`The channel is pinched off at the drain end, so all the gate-to-channel capacitance goes to the source side, and $C_{gd}=0$.` });
  C({ id: 'gm14', d: 'gm', t: 'mcq', src: 'Slides: capacitors · 2016 Q3d',
    o: [R`$C_{gs}=C_{gd}\approx\tfrac12 C_{ox}WL$`, R`$C_{gs}\approx\tfrac23 C_{ox}WL$, $C_{gd}=0$`, R`$C_{gs}=C_{ox}WL$, $C_{gd}=0$`], a: 0,
    q: R`Gate capacitances when $V_{DS}$ is **small** (triode):`,
    why: R`The channel is uniform, so the gate capacitance is shared equally between source and drain. 2016 Q3d used $C_{max}=\tfrac12 C_{ox}L_gW_g$ for $C_{GS}$ for this reason.` });
  C({ id: 'gm15', d: 'gm', t: 'mcq', src: 'Slides: conclusions',
    o: ['How well the gate controls the current through the channel', 'How much current leaks through the oxide', 'The resistance of the channel', 'The speed of the carriers'], a: 0,
    q: 'In one sentence, what does the transconductance measure?',
    why: '"The transconductance is a measure of how good the gate controls the current through the channel."' });
  C({ id: 'gm16', d: 'gm', t: 'mcq', src: 'Tutorial 3 Q6',
    o: ['It is the same for both', 'It only works for n-channel', 'It only works for p-channel'], a: 0, keep: 1,
    q: R`The triode result $g_m=\dfrac{\mu C_{ox}W}{L}V_{DS}$ applies to:`,
    why: 'The tutorial answer notes: "the same for both P and N-type MOSFETs". Use the hole mobility and negative voltages for pMOS.' });

  /* =================================================================== 7 read the question */
  D({ id: 'read', name: 'Read the question', sub: 'what the exam wording is really asking for, with variations' });
  C({ id: 'rd0', d: 'read', t: 'info',
    q: R`Exam questions are written in code. Decode each phrase before you draw anything.

- "**from the gate through the oxide into the substrate**" = the vertical cut: metal, oxide, silicon.
- "**from source to drain**" / "along the channel" = the horizontal cut: $n^+$, p, $n^+$.
- "**n-channel**" = p-type substrate, so $E_F$ sits near $E_V$.
- $V_{GS}=V_{th}$ = threshold. $V_{GS}<0$ = accumulation. $0<V_{GS}<V_{th}$ = depletion.
- $V_{DS}>V_{GS}-V_{th}$ = **saturation**. $V_{DS}<V_{GS}-V_{th}$ (or "$V_{DS}$ small") = **triode**.
- $V_{DS}=0$ = nothing happening along the channel. Ignore source and drain.
- "**Derive**" = start from the given formula and show each step. "**Indicate**" = label it on the sketch.` });
  C({ id: 'rd1', d: 'read', t: 'mcq', src: '2016 Q1d(i)',
    o: [{ fig: function () { return F.gb({ b: 36, v: 62 }); }, t: 'A: gate, oxide, silicon' }, { fig: function () { return F.sd({ h: 16 }); }, t: 'B: source, channel, drain' }], a: 0, keep: 1,
    q: R`"Sketch the energy band diagram... **from the gate through the oxide into the substrate** in the middle of the channel." Which kind of diagram is that?`,
    why: 'Gate, oxide, substrate is the **vertical** cut down through the gate. Source and drain do not appear in it at all.' });
  C({ id: 'rd2', d: 'read', t: 'mcq', src: '2016 Q1d(i)',
    o: [R`p-type: draw $E_F$ close to $E_V$`, R`n-type: draw $E_F$ close to $E_C$`, R`Intrinsic: draw $E_F$ in the middle`], a: 0, keep: 1,
    q: R`The question says "**n-channel** enhancement mode MOSFET". What is the substrate, and where does $E_F$ go in the silicon?`,
    why: 'n-channel means the channel is made of electrons inside a **p-type** substrate. In the bulk, far from the surface, it is ordinary p-type silicon.' });
  C({ id: 'rd3', d: 'read', t: 'mcq', src: '2016 Q1d(i)',
    o: [R`Bands bent down until $E_C-E_F$ at the surface equals $E_F-E_V$ in the bulk`, 'Flat bands', R`Bands bent up at the surface`, R`Bands bent down only slightly`], a: 0,
    q: R`The question says "at $V_{GS}=V_{th}$". What does that tell you to draw?`,
    why: R`$V_{GS}=V_{th}$ is the threshold condition: the surface is **just** inverted. Electron density at the surface = hole density in the bulk.`,
    figA: function () { return F.gb({ b: 36, v: 62, car: 'e', showV: 'eV_{th}' }); } });
  C({ id: 'rd4', d: 'read', t: 'mcq', src: '2016 Q1d(i)',
    o: ['Nothing changes along the channel, so one gate-to-substrate picture describes the whole channel', 'The MOSFET is off, so the bands are flat', 'The gate voltage is also zero', 'You must draw the pinch-off region'], a: 0,
    q: R`The question adds "and $V_{DS}=0$ V". Why is that there?`,
    why: R`With no drain voltage the channel potential $V(x)$ is zero everywhere. The oxide sees the full $V_{GS}$ at every point, so the "middle of the channel" looks like anywhere else. It does **not** switch the gate off.` });
  C({ id: 'rd5', d: 'read', t: 'mcq', src: '2016 Q1d(i)',
    o: [R`Draw an arrow of height $eV_{GS}$ between the gate's $E_F$ and the silicon's $E_F$`, R`Write "$V_{GS}$" next to the gate label`, R`Draw the arrow between $E_C$ and $E_V$`, R`Draw the arrow across the oxide thickness`], a: 0,
    q: R`"**Indicate** $V_{GS}$ on the sketch." What exactly do you add?`,
    why: R`The applied voltage is the **Fermi level step**. Positive $V_{GS}$: gate $E_F$ lower by $eV_{GS}$ (here $eV_{th}$). Two of the six marks.`,
    figA: function () { return F.gb({ b: 36, v: 62, showV: 'eV_{GS}' }); } });
  C({ id: 'rd6', d: 'read', t: 'mcq', src: 'Variation of 2016 Q1d(i)',
    o: [{ fig: function () { return F.gb({ b: -9, v: -24 }); }, t: 'A' }, { fig: function () { return F.gb({ b: 16, v: 28 }); }, t: 'B' }, { fig: function () { return F.gb({ b: 36, v: 62 }); }, t: 'C' }], a: 0, keep: 1,
    q: R`**Variation.** Same question, but "at $V_{GS}<0$". Which sketch?`,
    why: R`Negative gate on a p-substrate: **accumulation**. Bands bend up, gate $E_F$ is **above** the silicon's.` });
  C({ id: 'rd7', d: 'read', t: 'mcq', src: 'Variation of 2016 Q1d(i)',
    o: [{ fig: function () { return F.gb({ b: -9, v: -24 }); }, t: 'A' }, { fig: function () { return F.gb({ b: 16, v: 28 }); }, t: 'B' }, { fig: function () { return F.gb({ b: 36, v: 62 }); }, t: 'C' }], a: 1, keep: 1,
    q: R`**Variation.** Same question, but "at $0<V_{GS}<V_{th}$". Which sketch?`,
    why: R`Positive but below threshold: **depletion**. Bands bend down a little, gate $E_F$ a little below the silicon's.` });
  C({ id: 'rd8', d: 'read', t: 'mcq', src: 'Variation of 2016 Q1d(i)',
    o: [R`The substrate is n-type ($E_F$ near $E_C$), the bands bend **up**, and the gate $E_F$ is **above** the silicon's`, 'Nothing: the diagram is the same', R`Only the label on $V_{GS}$ changes`], a: 0,
    q: R`**Variation.** Same question, but for a **p-channel** enhancement MOSFET at $V_{GS}=V_{th}$. What changes?`,
    why: R`Mirror image. n-type substrate, $V_{th}<0$, so the gate $E_F$ is raised by $e|V_{th}|$. Bands bend up until $E_F-E_V$ at the surface equals $E_C-E_F$ in the bulk: holes at the surface.` });
  C({ id: 'rd9', d: 'read', t: 'mcq', src: '2016 Q1d(ii)',
    o: ['Saturation', 'Triode', 'Cut-off', 'Accumulation'], a: 0, keep: 1,
    q: R`"...for $V_{GS}>V_{th}$ and $V_{DS}>V_{GS}-V_{th}$." Which region is the question describing?`,
    why: R`$V_{GS}>V_{th}$: the device is on. $V_{DS}$ bigger than the overdrive: past pinch-off. "The voltage conditions given mean that the MOSFET is in **saturation**."` });
  C({ id: 'rd10', d: 'read', t: 'mcq', src: '2015 Q2a · Tutorial 3 Q4',
    o: ['Triode, strongly inverted', 'Saturation', 'Cut-off', 'Depletion only'], a: 0, keep: 1,
    q: R`**Variation.** "...with bias $V_{DS}\ll V_{GS}-V_{th}$ and $V_{GS}\gg V_{th}$." Which region?`,
    why: R`Small $V_{DS}$ = triode. $V_{GS}$ far above threshold = strong inversion. This is the wording of 2015 Q2a.` });
  C({ id: 'rd11', d: 'read', t: 'mcq', src: '2015 Q1g',
    o: ['Off: depletion under the gate but no channel', 'Triode', 'Saturation', 'Accumulation'], a: 0, keep: 1,
    q: R`**Variation.** "...when $0<V_{GS}<V_{th}$ and $V_{DS}>0$ V." What state is an nMOS in?`,
    why: R`Positive gate but below threshold. The surface is depleted, not inverted. No current.` });
  C({ id: 'rd12', d: 'read', t: 'pick', src: '2016 Q1d(ii)',
    o: [R`Start from the given $I_{DS}$ formula`, R`Say which region the conditions mean and write the current for that region`, R`Differentiate with respect to $V_{GS}$`, 'Just write the final answer from memory'], a: [0, 1, 2],
    q: R`"**Derive** the expression of the transconductance..." for 4 marks. Tick what "derive" needs.`,
    why: R`Three lines: (1) the given formula, (2) "in saturation, so $I_{DS}=\dfrac{\mu C_{ox}W}{2L}(V_{GS}-V_{th})^2$", (3) $g_m=\dfrac{dI_{DS}}{dV_{GS}}=\dfrac{\mu C_{ox}W}{L}(V_{GS}-V_{th})$. The answer alone is not a derivation.` });
  C({ id: 'rd13', d: 'read', t: 'mcq', src: 'Variation of 2016 Q1d(ii) · Tutorial 3 Q6',
    o: [R`Do **not** substitute for $V_{DS}$. Differentiate the given formula directly: $g_m=\dfrac{\mu C_{ox}W}{L}V_{DS}$`, R`Substitute $V_{DS}=V_{GS}-V_{th}$ first, as before`, R`Differentiate with respect to $V_{DS}$ instead`], a: 0,
    q: R`**Variation.** "Derive the transconductance for $V_{GS}>V_{th}$ and $V_{DS}<V_{GS}-V_{th}$." What changes?`,
    why: R`That is the **triode** region, where the given formula already applies as it stands. $V_{DS}$ is an independent variable there, so it survives the differentiation.` });
  C({ id: 'rd14', d: 'read', t: 'mcq', src: 'Tutorial 3 Q4 · 2015 Q2b',
    o: [{ fig: function () { return F.gb({ b: 36, v: 62 }); }, t: 'A: gate, oxide, silicon' }, { fig: function () { return F.sd({ h: 16 }); }, t: 'B: source, channel, drain' }], a: 1, keep: 1,
    q: R`"Sketch the energy band diagram **from source to drain through the Si channel** (along the length of the channel)." Which kind of diagram?`,
    why: R`Source to drain is the **horizontal** cut. It shows the source-channel barrier and the tilt from $V_{DS}$. There is no gate or oxide in it.` });
  C({ id: 'rd15', d: 'read', t: 'mcq', src: '2014 Q3a(iii)',
    o: ['Metal contact, then the heavily doped source, then the substrate', 'Gate, oxide, substrate', 'Source, channel, drain'], a: 0,
    q: R`2014 drew a **dashed line going down through the source contact** and asked for the band diagram "ensuring that the specific characteristics of the contact are clear". What are the layers along that line?`,
    why: R`Metal, $p^+$ source, n substrate (it was a pMOS). The "specific characteristic" is that the metal-$p^+$ contact is **Ohmic**. Then comes the $p^+$n junction. Marks were lost by drawing only the pn junction.` });
  C({ id: 'rd16', d: 'read', t: 'mcq', src: '2017 Q3d and Q3e',
    o: [R`Transfer: $I_{DS}$ against $V_{GS}$. C-V: $C_{GS}$ against $V_{GS}$`, R`Transfer: $I_{DS}$ against $V_{DS}$. C-V: $C_{GS}$ against $V_{DS}$`, R`Transfer: $g_m$ against $V_{GS}$. C-V: $C_{GS}$ against $I_{DS}$`], a: 0,
    q: 'What goes on the axes of a "**transfer characteristic**" and a "**capacitance-voltage characteristic**"?',
    why: R`Both have the **gate** voltage along the bottom. Both questions also said "indicate the position of the threshold voltage", so mark $V_{th}$ on the axis.` });
  C({ id: 'rd17', d: 'read', t: 'pick', src: '2017 Q3b',
    o: ['Source, drain and their doping type', 'Gate and oxide', 'Substrate doping type and the bulk contact', 'The I-V curve'], a: [0, 1, 2],
    q: '"Draw the **material cross section** for the MOSFET. **Define all regions** in your plot." Tick what must be labelled.',
    why: R`Every box needs a name and a doping type: $p^+$ source, $p^+$ drain, gate, oxide, n-Si substrate, bulk contact (and the p implant if that is your method). "Very often drawings were not consistent with the method given."`,
    figA: function () { return F.xsec({ p: 1, ch: 'uniform' }); } });

  /* =================================================================== 8 calculations */
  D({ id: 'calc', name: 'Calculations: what do I write down?', sub: 'the formulas that earn the method marks' });
  C({ id: 'ca0', d: 'calc', t: 'info',
    q: R`You do not need the final number to score. **Writing the right formulas gets the method marks.**

The exam **gives** you only two MOSFET formulas:

$$I_{DS}=\frac{\mu C_{ox}W}{L}\left((V_{GS}-V_{th})V_{DS}-\frac{V_{DS}^2}{2}\right) \qquad W_{depl}^{max}=2\left[\frac{\varepsilon kT\ln(N_{sub}/n_i)}{e^2N_{sub}}\right]^{1/2}$$

Everything else you bring yourself:

- $C_{ox}=\dfrac{\varepsilon_0\varepsilon_{ox}}{t_{ox}}$ and $\dfrac{1}{C_{min}}=\dfrac{1}{C_{ox}}+\dfrac{1}{C_{depl}}$ with $C_{depl}=\dfrac{\varepsilon_0\varepsilon_{Si}}{d_{max}}$
- Pinch-off $V_{DS}=V_{GS}-V_{th}$, which turns the given formula into $I_{DS}^{sat}$
- $g_m=\dfrac{dI_{DS}}{dV_{GS}}$ and $Q=CV$

Work in **cm**: $\varepsilon_0=8.85\times10^{-14}$ F/cm, and 1 nm $=10^{-7}$ cm.` });
  C({ id: 'ca1', d: 'calc', t: 'pick', src: 'Formula sheet, 2014 to 2018',
    o: [R`$I_{DS}=\dfrac{\mu C_{ox}W}{L}\Big((V_{GS}-V_{th})V_{DS}-\dfrac{V_{DS}^2}{2}\Big)$`, R`The maximum depletion width $W_{depl}^{max}$`, R`$I_{DS}^{sat}=\dfrac{\mu C_{ox}W}{2L}(V_{GS}-V_{th})^2$`, R`$C_{ox}=\dfrac{\varepsilon_0\varepsilon_{ox}}{t_{ox}}$`, R`$g_m=\dfrac{dI_{DS}}{dV_{GS}}$`], a: [0, 1], keep: 1,
    q: 'Tick the MOSFET formulas that are **given** on the exam formula sheet.',
    why: R`Only the triode current and the maximum depletion width. $I_{DS}^{sat}$, $C_{ox}$, the series rule and $g_m$ you must know or derive.` });
  C({ id: 'ca2', d: 'calc', t: 'pick', src: 'Tutorial 3 Q7 · 2014 Q3b(i)',
    o: [R`$C_{max}=C_{ox}$`, R`$C_{ox}=\dfrac{\varepsilon_0\varepsilon_{ox}}{t_{ox}}$`, R`$C_{depl}=\dfrac{\varepsilon_0\varepsilon_{Si}}{d_{max}}$`, R`$I_{DS}^{sat}=\dfrac{\mu C_{ox}W}{2L}(V_{GS}-V_{th})^2$`], a: [0, 1],
    q: '"Extract the **thickness of the oxide** from the C-V measurements." What do you write down?',
    why: R`$$C_{max}=C_{ox}=\frac{\varepsilon_0\varepsilon_{ox}}{t_{ox}}\;\Rightarrow\; t_{ox}=\frac{\varepsilon_0\varepsilon_{ox}}{C_{ox}}$$ If the curve is in farads, first $C_{ox}=C_{max}/(W_GL_G)$. 2014: $t_{ox}=20$ nm. Tutorial Q7: 10 nm.` });
  C({ id: 'ca3', d: 'calc', t: 'pick', src: 'Tutorial 3 Q7 · 2014 Q3b(iii)',
    o: [R`$\dfrac{1}{C_{min}}=\dfrac{1}{C_{ox}}+\dfrac{1}{C_{depl}}$`, R`$C_{depl}=\dfrac{\varepsilon_0\varepsilon_{Si}}{d_{max}}$`, R`$g_m=\dfrac{\mu C_{ox}W}{L}(V_{GS}-V_{th})$`, R`$V_{DS}=V_{GS}-V_{th}$`], a: [0, 1],
    q: R`"Determine the **maximum width of the depletion layer** from the C-V curve" ($C_{max}$ and $C_{min}$ are read off the graph). What do you write down?`,
    why: R`$$\frac{1}{C_{depl}}=\frac{1}{C_{min}}-\frac{1}{C_{max}}\qquad d_{max}=\frac{\varepsilon_0\varepsilon_{Si}}{C_{depl}}$$ Silicon's $\varepsilon$ here, not the oxide's. Tutorial Q7 answer: 101.4 nm.` });
  C({ id: 'ca4', d: 'calc', t: 'pick', src: 'Tutorial 3 Q2 · 2016 Q3d',
    o: [R`$C_{max}=C_{ox}=\dfrac{\varepsilon_0\varepsilon_{ox}}{t_{ox}}$`, R`The given $W_{depl}^{max}$ formula, using the substrate doping`, R`$C_{depl}=\dfrac{\varepsilon_0\varepsilon_{Si}}{W_{depl}^{max}}$`, R`$C_{min}=\dfrac{C_{ox}\,C_{depl}}{C_{ox}+C_{depl}}$`, R`$Q=-C_{ox}(V_{GS}-V_{th}-V(x))$`], a: [0, 1, 2, 3],
    q: R`"Calculate the **maximum and minimum capacitance**." You are given $t_{ox}$ and the substrate doping, no graph. What do you write down?`,
    why: R`Four steps, in this order: $C_{ox}$ from $t_{ox}$. $W_{depl}^{max}$ from the given formula. $C_{depl}$ from that width. Then the series combination. Tutorial Q2: 301.7 nm, $C_{max}=3.45$ and $C_{min}=0.314$ mF/m$^2$.` });
  C({ id: 'ca5', d: 'calc', t: 'pick', src: '2014 Q3c(iii)',
    o: [R`Pinch-off: $V_{DS}=V_{GS}-V_{th}$`, R`The given $I_{DS}$ formula`, R`$I_{DS}^{sat}=\dfrac{\mu C_{ox}W}{2L}(V_{GS}-V_{th})^2$`, R`$\dfrac{1}{C_{min}}=\dfrac{1}{C_{ox}}+\dfrac{1}{C_{depl}}$`], a: [0, 1, 2],
    q: R`"Sketch the output characteristic for $V_{GS}=-1$ V. **Indicate the voltage and current at saturation.**" What do you write down?`,
    why: R`Pinch-off voltage first. Then the given formula, "re-written for saturation" by putting $V_{DS}=V_{GS}-V_{th}$. One mark for the expression, two for the number. 2014: $-0.3$ V and $6.53\times10^{-5}$ A.` });
  C({ id: 'ca6', d: 'calc', t: 'mcq', src: '2014 Q3c(iii) · 2016 Q1d(ii)',
    o: [R`Substitute $V_{DS}=V_{GS}-V_{th}$ into the given formula`, R`Set $V_{DS}=0$ in the given formula`, R`Differentiate the given formula with respect to $V_{DS}$`, R`Multiply the given formula by 2`], a: 0,
    q: R`How do you get $I_{DS}^{sat}$ from the formula on the sheet?`,
    why: R`$(V_{GS}-V_{th})^2-\tfrac12(V_{GS}-V_{th})^2=\tfrac12(V_{GS}-V_{th})^2$, so $I_{DS}^{sat}=\dfrac{\mu C_{ox}W}{2L}(V_{GS}-V_{th})^2$.` });
  C({ id: 'ca7', d: 'calc', t: 'pick', src: 'Tutorial 3 Q8',
    o: [R`$g_m^{sat}=\dfrac{\mu C_{ox}W}{L}(V_{GS}-V_{th})$`, R`$V_{th}$ is where the line meets the axis ($g_m=0$)`, R`Slope $=\dfrac{\mu C_{ox}W}{L}$, so solve for $C_{ox}$`, R`$t_{ox}=\dfrac{\varepsilon_0\varepsilon_{ox}}{C_{ox}}$`, R`The given $W_{depl}^{max}$ formula`], a: [0, 1, 2, 3],
    q: R`You are given a graph of $g_m^{sat}$ against $V_{GS}$, plus $\mu$, $W$ and $L$. "Derive the **threshold voltage** and the **oxide thickness**." What do you write down?`,
    why: R`The line is $g_m^{sat}=\dfrac{\mu C_{ox}W}{L}V_{GS}-\dfrac{\mu C_{ox}W}{L}V_{th}$. Intercept gives $V_{th}$ (1 V). Slope (0.5 S/V) gives $C_{ox}$, which gives $t_{ox}$.`, fig: F.gml });
  C({ id: 'ca8', d: 'calc', t: 'pick', src: '2015 Q2c',
    o: [R`$Q=CV$`, R`$Q(x)=-C_{ox}\big(V_{GS}-V_{th}-V(x)\big)$`, R`$C_{ox}=\dfrac{\varepsilon_0\varepsilon_{ox}}{t_{ox}}$`, R`$V(x)\approx V_{DS}/2$ halfway along`, R`$I_{DS}^{sat}=\dfrac{\mu C_{ox}W}{2L}(V_{GS}-V_{th})^2$`], a: [0, 1, 2, 3],
    q: R`"Calculate the inversion surface charge density $Q$ **halfway between source and drain**." Given $t_{ox}$, $V_{th}$, $V_{GS}$, $V_{DS}$ (triode). What do you write down?`,
    why: R`2015 numbers: $C_{ox}=0.00354$ F/m$^2$, $V(x)=0.05$ V, so $Q=-0.00354\,(1.5-1-0.05)=-0.0016$ C/m$^2$. $W$ and $L$ are **not needed**: it is a charge per area. Marks were given just for $C_{ox}$.` });
  C({ id: 'ca9', d: 'calc', t: 'pick', src: '2014 Q3b(ii)',
    o: [R`Flat band at 0 V means $\phi_m=\phi_s$`, R`$E_C-E_F=\phi_m-\chi$`, R`$n=N_C\exp\!\Big(\!-\dfrac{E_C-E_F}{kT}\Big)$`, R`$V_{bi}=\dfrac{kT}{e}\ln\dfrac{N_AN_D}{n_i^2}$`], a: [0, 1, 2],
    q: R`"Calculate the **doping density in the substrate** if at $V_{GS}=0$ V flat band is obtained." You are given $\phi_m$ and $E_{vac}-E_C$. What do you write down?`,
    why: R`Flat band with no voltage means the work functions match. The work function is $E_{vac}-E_F$, so $E_C-E_F=4.259-4.05=0.209$ eV. Then the given carrier formula: $N_D=3.2\times10^{19}e^{-0.209/0.026}=1.03\times10^{16}$ cm$^{-3}$.` });
  C({ id: 'ca10', d: 'calc', t: 'mcq', src: 'Units', o: [R`$10^{-6}$ cm`, R`$10^{-7}$ cm`, R`$10^{-5}$ cm`, R`$10^{-8}$ cm`], a: 0, keep: 1,
    q: R`$t_{ox}=10$ nm. In centimetres that is:`,
    why: R`1 nm $=10^{-7}$ cm, so 10 nm $=10^{-6}$ cm. Use it with $\varepsilon_0=8.85\times10^{-14}$ F/cm to get F/cm$^2$.` });
  C({ id: 'ca11', d: 'calc', t: 'mcq', src: 'Units', o: [R`$8.85\times10^{-14}$ F/cm`, R`$8.85\times10^{-12}$ F/cm`, R`$8.85\times10^{-10}$ F/cm`], a: 0, keep: 1,
    q: R`The sheet gives $\varepsilon_0=8.85\times10^{-12}$ F/m. Per **centimetre** it is:`,
    why: 'Divide by 100. Mobility and doping are in cm, so do the whole calculation in cm.' });
  C({ id: 'ca12', d: 'calc', t: 'mcq', src: 'Every current question',
    o: [R`Compare $V_{DS}$ with $V_{GS}-V_{th}$ to find the region`, R`Work out $t_{ox}$`, R`Differentiate the current`, R`Find the depletion width`], a: 0,
    q: 'A question asks for the drain current at given voltages. What is the **first** thing you do?',
    why: R`$V_{DS}<V_{GS}-V_{th}$: use the given formula as it is. $V_{DS}\ge V_{GS}-V_{th}$: use $I_{DS}^{sat}$. Say which, in words, on the page.` });
  C({ id: 'ca13', d: 'calc', t: 'mcq', src: '2016 Q3d',
    o: [R`$\tfrac12\,C_{ox}\,L_g\,W_g$`, R`$C_{ox}\,L_g\,W_g$`, R`$\tfrac23\,C_{ox}\,L_g\,W_g$`, R`$C_{ox}/(L_gW_g)$`], a: 0,
    q: R`2016 asked for the maximum of the gate-**source** capacitance $C_{GS}$ with $V_{DS}$ in the **triode** region. The model answer used $C_{max}=$`,
    why: R`In triode the gate capacitance splits half to the source, half to the drain. $C_{ox}=\varepsilon_0\varepsilon_{ox}/t_{ox}$, then times area, times $\tfrac12$. (In 2017 the marker accepted it with or without the $\tfrac12$.)` });
  C({ id: 'ca14', d: 'calc', t: 'mcq', src: '2015 Q2c(ii)',
    o: [R`They are not needed: $Q$ is a charge per unit area`, R`Multiply $Q$ by $W\times L$`, R`Divide $Q$ by $W/L$`], a: 0,
    q: R`2015 gave the gate width and length in the question about the inversion **surface charge density**. What do you do with $W$ and $L$?`,
    why: R`"Density" means per area. $Q(x)=-C_{ox}(\ldots)$ is already in C/m$^2$. Extra data in a question is not always for using.` });

  /* The deck shown on the site: the core cards only (about 40), single answer, past-paper questions first.
     The rest stay in this file as a bank; add an id here to bring a card back. */
  BK.only('ty0 ty1 ty2 ty3 ty6 ty8 ty9 ty16 mo0 mo1 mo2 mo3 mo7 mo9 mo5 mo13 cv0 cv1 cv2 cv3 cv4 cv6 cv7 cv8 cv11 ch0 ch3 ch5 ch6 ch11 ch15 ch19 iv0 iv1 iv7 iv8 iv10 gm0 gm3 gm4 gm5 gm6 gm9 rd1 rd9 ca6 ca12');
})();
