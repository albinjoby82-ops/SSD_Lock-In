/* Junction bankers: the Stage 2 deck. About 40 single-answer cards.
   Sources: 2014-2018 finals, Tutorial 2, Chapter 2 slides (tagged in src). */
(function () {
  var R = String.raw, F = BK.F, D = BK.deck, C = BK.card, YN = ['Yes', 'No'];

  /* =================================================================== 1 metal contacts */
  D({ id: 'ms', name: 'Metal contacts: ohmic or Schottky' });
  C({ id: 'ja0', d: 'ms', t: 'info', fig: function () { return F.ms({ b: -11 }); },
    q: R`When two materials touch, their **Fermi levels line up**. The bands bend to make that happen.

- **Ohmic** = the **majority** carriers pile up at the contact (accumulation). Current flows both ways.
- **Schottky** = the majority carriers are pushed away (depletion). It acts like a diode.
- On **p-type**: ohmic needs $\phi_m > \phi_s$. Schottky needs $\phi_m < \phi_s$.
- On **n-type** it is the other way round.
- Work function of the silicon: $\phi_s = \chi + (E_C - E_F)$.` });
  C({ id: 'ja1', d: 'ms', t: 'mcq', src: '2018 Q1b(i)', o: [R`$\phi_m < \phi_s$`, R`$\phi_m > \phi_s$`, R`$\phi_m = \phi_s$`], a: 0, keep: 1,
    q: R`Give the relationship between the work function of the metal and of **p-type** Si needed for a **Schottky** contact.`,
    why: R`Schottky on p-type: holes pushed away from the contact, bands bend **down** towards the metal. That needs $\phi_m < \phi_s$. 2 marks.` });
  C({ id: 'ja2', d: 'ms', t: 'mcq', src: '2015 Q1e · Tutorial 2 Q6', o: [R`$\phi_m > \phi_s$`, R`$\phi_m < \phi_s$`, R`$\phi_m = \chi$`], a: 0, keep: 1,
    q: R`What does an **ohmic** contact on **p-type** Si need?`,
    why: R`Electrons flow from the silicon into the metal on contact, the bands bend **up**, and holes accumulate at the junction. "The marks are for the work function relation and the derivation of $\phi_s$."` });
  C({ id: 'ja3', d: 'ms', t: 'mcq', src: 'Tutorial 2 Q6e', o: ['A Schottky contact', 'An ohmic contact', 'No contact at all'], a: 0, keep: 1,
    q: R`A metal with $\phi_m > \phi_{Si}$ makes an ohmic contact on p-type Si. The silicon is changed to **n-type**, same work function relationship. What do you get?`,
    why: 'The rule flips with the doping type. On n-type the same bending pushes the majority carriers (electrons) away: depletion, so a Schottky contact.' });
  C({ id: 'ja4', d: 'ms', t: 'mcq', src: 'Tutorial 2 Q6d',
    o: ['It increases the majority carrier concentration at the interface', 'It depletes the majority carriers at the interface', 'It makes the bands flat', 'It has the highest work function available'], a: 0,
    q: 'For an ohmic contact, the metal is always chosen so that the contact potential does what?',
    why: '"For an ohmic contact the metal is always chosen such that the contact potential increases the majority carrier concentration at the interface." Accumulation = ohmic.' });
  C({ id: 'ja5', d: 'ms', t: 'mcq', src: 'Tutorial 2 Q6a · 2014 Q3a(iii)', fig: function () { return F.ms({ b: -11 }); }, o: ['Ohmic', 'Schottky', 'A pn junction'], a: 0, keep: 1,
    q: 'Metal on **p-type** Si. The bands bend **up** towards the metal. What kind of contact is it?',
    why: R`Bending up brings $E_V$ closer to $E_F$ at the contact: **more holes** there. Majority carriers accumulated = ohmic.` });
  C({ id: 'ja6', d: 'ms', t: 'mcq', src: '2018 Q1b', fig: function () { return F.ms({ b: 30 }); }, o: ['Schottky', 'Ohmic', 'Flat band'], a: 0, keep: 1,
    q: 'Metal on **p-type** Si. The bands bend **down** towards the metal. What kind of contact is it?',
    why: R`Bending down moves $E_V$ away from $E_F$ at the contact: the holes are pushed away. Depletion = Schottky.` });
  C({ id: 'ja7', d: 'ms', t: 'mcq', src: '2015 Q1e',
    o: [R`Find $E_F - E_V$ from the doping, then $\phi_s = \chi + (E_C - E_F)$, then compare with each metal`, 'Pick the metal with the highest work function', R`Compare each metal with $\chi$`, R`Compare each metal with $E_G$`], a: 0,
    q: R`"Choose a metal from the table that gives an ohmic contact on p-Si with $N_A = 3.6\times10^{18}$ cm$^{-3}$. Prove your answer." What is the method?`,
    why: R`$E_F - E_V = 0.026\ln\dfrac{1.8\times10^{19}}{3.6\times10^{18}} = 0.042$ eV. So $E_C - E_F = 1.078$ eV and $\phi_s = 5.13$ eV. Al, Ti and W are all **below** that, so none is truly ohmic. It was a trick to test the method.` });
  C({ id: 'ja8', d: 'ms', t: 'mcq', src: '2018 Q1b(iii)', o: ['The Schottky diode: its barrier is smaller', 'The pn diode: its barrier is smaller', 'They are the same'], a: 0, keep: 1,
    q: R`Which turns on at a lower voltage: a Schottky diode with 0.2 eV of band bending, or an $n^+p$ diode with $V_{bi} = 0.82$ V?`,
    why: R`"A smaller forward voltage will need to be applied for carriers to diffuse across the smaller barrier." $V_{ON}$(Schottky) $< V_{ON}$(pn).` });
  C({ id: 'ja9', d: 'ms', t: 'mcq', src: 'Tutorial 2 Q3 and Q4', o: ['They line up', 'They stay where they were', 'They swap over'], a: 0, keep: 1,
    q: 'Two materials with different Fermi levels are brought into contact with no bias. What happens to the Fermi levels?',
    why: 'Electrons flow from the higher Fermi level to the lower until the levels are aligned. The charge they leave behind makes the internal field and bends the bands.' });

  /* =================================================================== 2 pn junction */
  D({ id: 'pn', name: 'The pn junction' });
  C({ id: 'jb0', d: 'pn', t: 'info', fig: function () { return F.pn({ s: 0 }); },
    q: R`At the junction the carriers leave, and the **ionised dopants** are left behind: the depletion region.

- Bands: **flat** in the neutral regions, **curved** in the depletion region. $E_F$ is flat with no bias.
- Charge: $-eN_A$ on the p side, $+eN_D$ on the n side.
- Charge balance: $N_A\,w_p = N_D\,w_n$. It reaches **further into the lighter doped side**.
- The field is a **triangle**: zero at the outer edges, biggest at the junction. Its area is the voltage.
- **Forward** bias lowers the barrier to $e(V_{bi} - V)$. **Reverse** bias raises it.` });
  C({ id: 'jb1', d: 'pn', t: 'mcq', src: '2016 Q1b(i)',
    o: [{ fig: function () { return F.pn({ s: 0 }); }, t: 'A' }, { fig: function () { return F.pn({ s: 24 }); }, t: 'B' }, { fig: function () { return F.pn({ s: -28 }); }, t: 'C' }], a: 1, keep: 1,
    q: 'Which band diagram shows a pn diode under **forward** bias?',
    why: R`Forward bias **lowers** the barrier, and the two Fermi levels split by $eV_a$. A is unbiased (one flat $E_F$). C is reverse bias (bigger barrier).` });
  C({ id: 'jb2', d: 'pn', t: 'mcq', src: '2016 Q1b(i) mark scheme', o: ['Flat in the neutral regions, curved in the depletion region', 'Sloping everywhere', 'Curved everywhere', 'Flat everywhere'], a: 0,
    q: 'How are the bands of a pn diode drawn?',
    why: R`The mark scheme: [2] flat potential energy in the neutral regions, [3] correct $E_F$ positions and step, [1] non-linear in the depletion region.` });
  C({ id: 'jb3', d: 'pn', t: 'mcq', src: '2014 Q2a(i) · 2015 Q1f', o: ['At the junction itself, x = 0', 'At the edge of the depletion region', 'In the middle of the p side', 'At the contacts'], a: 0,
    q: 'Where is the absolute value of the electric field **maximum** in a pn junction?',
    why: '"You have to know that maximum electric fields occur at the junctions, this is where devices will break down." 2 marks for one line.' });
  C({ id: 'jb4', d: 'pn', t: 'mcq', src: '2014 Q2a(ii)', o: [R`$\rho = -eN_A$`, R`$\rho = +eN_A$`, R`$\rho = -eN_D$`, R`$\rho = 0$`], a: 0,
    q: R`Write the charge density $\rho(x)$ in the depletion region of the **p-type** side.`,
    why: R`Depletion approximation: the holes have gone. What is left is the ionised **acceptors**, which are **negative**. On the n side it is $+eN_D$.` });
  C({ id: 'jb5', d: 'pn', t: 'mcq', src: '2014 Q1e(ii) · Tutorial 2 Q11c', o: ['Into the lighter doped side', 'Into the heavier doped side', 'Equally into both'], a: 0, keep: 1,
    q: 'Which side does the depletion region reach further into?',
    why: R`The charge uncovered on each side must be equal: $N_Aw_p = N_Dw_n$. Fewer dopants per cm means more width is needed. With $N_D > N_A$: $w_n < w_p$.` });
  C({ id: 'jb6', d: 'pn', t: 'mcq', src: '2016 Q1b(ii)', o: ['2 × larger', '2 × smaller', '4 × larger', 'The same'], a: 0, keep: 1,
    q: R`A diode has $N_A = 2N_D$. The depletion width in the n-type region is ... than that in the p-type region.`,
    why: R`$N_Aw_p = N_Dw_n$ gives $w_n = \dfrac{N_A}{N_D}w_p = 2w_p$. The fill-in-the-blank answer was "2 × LARGER".` });
  C({ id: 'jb7', d: 'pn', t: 'mcq', src: '2014 Q2a(iii)',
    o: [R`The field is zero at the edge of the depletion region`, R`The field is zero at the junction`, R`The field is maximum at the edge`, R`The potential is zero at the junction`], a: 0,
    q: R`You integrate Poisson, $\dfrac{d\mathcal{E}}{dx} = \dfrac{\rho}{\varepsilon}$, and get a constant of integration. Which boundary condition fixes it?`,
    why: R`Outside the depletion region the silicon is neutral and field-free. So $\mathcal{E}(-w_p) = 0$, giving $\mathcal{E}(x) = -\dfrac{eN_A}{\varepsilon}(x + w_p)$. Do not integrate between limits: that gives a number, not a function of $x$.` });
  C({ id: 'jb8', d: 'pn', t: 'mcq', src: '2014 Q2a examiner comment', o: [R`$V = 0$`, R`$V = V_{bi}$`, R`$V = 0.7$ V`, R`$V = kT/e$`], a: 0, keep: 1,
    q: R`The sheet formula for the depletion width contains $(V_{bi} - V)$. The diode is **unbiased**. What do you put for $V$?`,
    why: R`$V$ is the **applied** voltage. No bias means $V = 0$. Forgetting this was one of the two marked mistakes. Forward bias: $V > 0$, narrower. Reverse: $V < 0$, wider.` });
  C({ id: 'jb9', d: 'pn', t: 'mcq', src: '2015 Q1f', o: [R`$|\mathcal{E}_{max}| = \dfrac{V_{bi}}{w_p}$`, R`$|\mathcal{E}_{max}| = V_{bi}\,w_p$`, R`$|\mathcal{E}_{max}| = \dfrac{V_{bi}}{2w_p}$`, R`$|\mathcal{E}_{max}| = \dfrac{w_p}{V_{bi}}$`], a: 0,
    q: R`Unbiased junction with $N_A = N_D$, built-in potential $V_{bi}$, depletion width $w_p$ on the p side. Maximum field?`,
    why: R`Equal doping: $w_n = w_p$. The field is a triangle of base $2w_p$ whose **area is $V_{bi}$**: $\tfrac12\times2w_p\times\mathcal{E}_{max} = V_{bi}$. 2015: $0.7/2.06\times10^{-5} = 3.4\times10^{4}$ V/cm.` });
  C({ id: 'jb10', d: 'pn', t: 'mcq', src: 'Formula sheet · Tutorial 2 Q5 and Q11', o: [R`$V_{bi} = \dfrac{kT}{e}\ln\dfrac{N_AN_D}{n_i^2}$`, R`$V_{bi} = \dfrac{kT}{e}\ln\dfrac{N_A}{N_D}$`, R`$V_{bi} = E_G$`, R`$V_{bi} = \dfrac{kT}{e}\,\dfrac{N_AN_D}{n_i^2}$`], a: 0,
    q: 'Built-in voltage of a pn junction (it is on the formula sheet, so just recognise it):',
    why: R`More doping on either side gives a bigger barrier. 2018: $0.026\ln\dfrac{10^{16}\times10^{18}}{(1.45\times10^{10})^2} = 0.82$ V.` });
  C({ id: 'jb11', d: 'pn', t: 'mcq', src: '2014 Q1e(i)', o: ['Reverse biased', 'Forward biased', 'Unbiased'], a: 0, keep: 1,
    q: R`A battery is connected with its **+ terminal on the n side** of a pn diode. The diode is:`,
    why: '+ on n pulls the electrons away from the junction: reverse bias. Forward is + on **p**. "Most graphs were flipped around the I axis" because people did not check this.' });

  /* =================================================================== 3 diode current */
  D({ id: 'dio', name: 'The diode current' });
  C({ id: 'jc0', d: 'dio', t: 'info', fig: function () { return F.dio({ m: 'f' }); },
    q: R`A diode is a **diffusion** device. **Every diode current is the slope of a minority carrier line.**

- Bulk minority level: $p_{n0} = \dfrac{n_i^2}{N_D}$ (n side), $n_{p0} = \dfrac{n_i^2}{N_A}$ (p side).
- At the edge of the depletion region, multiply by $e^{eV/kT}$ (on the sheet).
- **Forward**: the edges shoot up. **Reverse**: they drop to about zero.
- Short side: a straight line back to the bulk level at the contact.

$$J = e\,D\,\frac{\text{excess at the edge}}{\text{neutral width}}$$

- One term per side. The **lighter doped side** gets most of the injected carriers, so its term wins.` });
  C({ id: 'jc1', d: 'dio', t: 'mcq', src: '2016 Q1b(ii)', o: ['Diffuse', 'Drift', 'Tunnel'], a: 0, keep: 1,
    q: 'Forward biased pn diode. Fill the blank: "Electrons ........ from the n side across the depletion region."',
    why: 'In forward bias the carriers **diffuse** over the lowered barrier. The 2016 answers: electrons DIFFUSE right to left, holes DIFFUSE left to right.' });
  C({ id: 'jc2', d: 'dio', t: 'yn', src: '2018 Q1c(iii)', o: YN, a: 1,
    q: 'Current through the depletion region of a pn diode is mainly determined by **drift**.',
    why: 'The diode is a diffusion device: carriers diffuse over the barrier. Official answer: **no**.' });
  C({ id: 'jc3', d: 'dio', t: 'yn', src: '2018 Q1c(iv)', o: YN, a: 1,
    q: 'The reverse bias current through a pn diode is limited by the **electric field** across the diode.',
    why: 'It is limited by the **number of minority carriers** available to be swept across. A bigger field cannot sweep carriers that are not there. Official answer: **no**.' });
  C({ id: 'jc4', d: 'dio', t: 'mcq', src: 'Tutorial 2 Q8', o: ['Only minority carriers cross, and there are very few of them', 'The field is too weak', 'The contacts block it', 'The depletion region is an insulator'], a: 0,
    q: 'Why is the current in a **reverse** biased pn diode small?',
    why: R`The barrier stops the majority carriers. Only minority carriers that wander to the edge get swept across, and their density is tiny ($n_i^2$/doping).` });
  C({ id: 'jc5', d: 'dio', t: 'mcq', src: 'Formula sheet · 2016 Q2b', o: [R`$p_n' = p_{n0}\exp\!\Big(\dfrac{eV}{kT}\Big)$`, R`$p_n' = p_{n0} + \dfrac{eV}{kT}$`, R`$p_n' = N_D\exp\!\Big(\dfrac{eV}{kT}\Big)$`, R`$p_n' = p_{n0}$`], a: 0,
    q: R`Hole concentration at the edge of the depletion region on the n side, under bias $V$:`,
    why: R`"Minority carrier injection under bias $V$" on the sheet: bulk minority value times $e^{eV/kT}$. At 0.5 V the factor is about $2\times10^{8}$.` });
  C({ id: 'jc6', d: 'dio', t: 'mcq', src: '2016 Q2b · Tutorial 2 Q9', o: [R`$p_{n0} = \dfrac{n_i^2}{N_D}$`, R`$p_{n0} = N_D$`, R`$p_{n0} = \dfrac{N_D}{n_i^2}$`, R`$p_{n0} = n_i$`], a: 0,
    q: R`The bulk minority (hole) concentration in an n region doped $N_D$. **Not** on the sheet.`,
    why: R`Mass action with $n = N_D$. "$c_0$ must be known by heart." Heavier doping means **fewer** minority carriers.` });
  C({ id: 'jc7', d: 'dio', t: 'mcq', src: 'Tutorial 2 Q9 · 2014 Q1e(iii)',
    o: [{ fig: function () { return F.dio({ m: 'e' }); }, t: 'A' }, { fig: function () { return F.dio({ m: 'f' }); }, t: 'B' }, { fig: function () { return F.dio({ m: 'r' }); }, t: 'C' }], a: 1, keep: 1,
    q: 'Minority carrier concentration in a short pn diode. Which is **forward** bias?',
    why: 'Forward: both lines rise far above the dotted bulk level at the depletion edge, then fall in a straight line to the bulk level at the contact. A is unbiased. C is reverse (edges drop to about zero).' });
  C({ id: 'jc8', d: 'dio', t: 'mcq', src: '2018 Q2d(i)', o: ['Forward', 'Reverse', 'Unbiased'], a: 0, keep: 1,
    q: 'A plot of **excess** minority carriers is positive at both edges of the depletion region. Is the diode in forward or reverse bias?',
    why: 'Positive excess means extra minority carriers have been **injected**. That only happens in forward bias. In reverse bias the excess is negative.' });
  C({ id: 'jc9', d: 'dio', t: 'mcq', src: '2018 Q2d(ii) · 2014 Q1e(iii)', o: ['The more heavily doped side', 'The more lightly doped side', 'It tells you nothing about the doping'], a: 0, keep: 1,
    q: 'One side of a diode has a **narrower** depletion width and a **lower** minority carrier concentration. That side is:',
    why: 'Both clues point the same way. The depletion region reaches less far into heavy doping, and mass action says more majority carriers means fewer minority carriers. 4 marks for the two features.' });
  C({ id: 'jc10', d: 'dio', t: 'mcq', src: '2018 Q2d(iii)',
    o: [R`$J = e\left(D_n\dfrac{\delta n_p}{X_p} + D_p\dfrac{\delta p_n}{X_n}\right)$`, R`$J = e\,(D_n\,\delta n_p + D_p\,\delta p_n)$`, R`$J = e\,D_n\,\delta n_p\,X_p$`, R`$J = e\mu_n n\,\mathcal{E}$`], a: 0,
    q: R`The excess minority carriers fall in straight lines: $\delta n_p$ over a width $X_p$ on the p side, $\delta p_n$ over $X_n$ on the n side. Total current density?`,
    why: R`Each current is $e \times D \times$ slope. Add the two sides. "4 marks for the correct equation, 2 for the number", so write it even if you run out of time.` });
  C({ id: 'jc11', d: 'dio', t: 'mcq', src: '2018 Q2d(iii)', o: ['From the edge of the depletion region to the contact', 'From x = 0 to the contact', 'The whole length of the diode', 'The depletion width itself'], a: 0,
    q: '"Take the depletion regions into account." Which width goes under the slope?',
    why: R`The **neutral** width only. 2018: n side $110 - 10 = 100$ nm, p side $200 - 50 = 150$ nm. Convert to cm.` });
  C({ id: 'jc12', d: 'dio', t: 'mcq', src: '2017 Q1g', o: [R`$J_{tot} \approx J_p$: holes injected into the n side carry nearly all of it`, R`$J_{tot} \approx J_n$`, R`$J_n = J_p$`, R`$J_{tot} = 0$`], a: 0,
    q: R`A forward biased $p^+n$ junction. "State any assumption you make." Which assumption makes the current question solvable?`,
    why: R`The $p^+$ side is far more heavily doped, so it does the injecting. Not simplifying to $J_{tot} = J_p$ "leaves too many unknowns" and cost most of the marks.` });
  C({ id: 'jc13', d: 'dio', t: 'mcq', src: '2017 Q1g', o: [R`$L_p$`, R`$L_n$`, R`$L_p + L_n$`], a: 0, keep: 1,
    q: R`You need the excess **hole** concentration in the **n region**. Which diffusion length goes in $J_p = eD_p\,\dfrac{\delta p_n}{L}$?`,
    why: R`"$L_p$ is the diffusion length of the holes in the n-type region." The subscript names the **carrier**, not the region. Using $L_n$ was the other big mistake.` });
  C({ id: 'jc14', d: 'dio', t: 'mcq', src: '2016 Q2a', o: ['The average distance a minority carrier diffuses before it recombines', 'The width of the depletion region', 'The length of the diode', 'The distance a carrier drifts in one second'], a: 0,
    q: 'What is the "diffusion length of the minority carriers"? (30 words max.)',
    why: '"This is the average distance a minority carrier diffuses before it recombines with a majority carrier." 4 marks.' });
  C({ id: 'jc15', d: 'dio', t: 'mcq', src: 'Tutorial 2 Q12', o: ['The p side is lighter doped, so it has more minority electrons to begin with', 'Electrons are faster', 'The n side is longer', 'Holes cannot diffuse'], a: 0,
    q: R`A diode has $N_A = 10^{15}$ and $N_D = 10^{18}$ cm$^{-3}$. Why is the **electron** current larger than the hole current?`,
    why: R`$n_{p0} = n_i^2/N_A$ is 1000 times bigger than $p_{n0} = n_i^2/N_D$. Same factor $e^{eV/kT}$ on both, so far more electrons are injected into the light p side.` });
  C({ id: 'jc16', d: 'dio', t: 'mcq', src: 'Tutorial 2 Q13', o: ['The hole current doubles', 'The hole current halves', 'Nothing changes'], a: 0, keep: 1,
    q: 'Short diode. The length of the **n region** is halved. What happens to the hole current injected into it?',
    why: R`Same drop in concentration over half the distance: the slope doubles, so $J_p$ doubles. The total goes up by however much $J_p$ contributes.` });
})();
