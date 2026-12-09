/* Stage 1 extras: quick-fire questions, Imperial questions, and where they sit in each lesson.
   Past-paper questions are not copied here: { past: 'id' } pulls the item from content/p1.js.
   Quick items: { id, lesson, ref, q, a, why }   (short: yes/no or one line)
   Imperial items: { id, lesson, ref, q, steps, ans } (only parts that test this course) */
(function () {
  var R = String.raw;

  SSD.quick('1', [
    /* 1.1 */
    { id: 'q11a', lesson: '1.1', ref: 'Past paper · 2017 Q1(a)(i), (iv)', q: 'Is a hole an antielectron (a positron) in the semiconductor?',
      a: 'No.', why: 'A hole is a **missing bond electron**. Nothing new is made. It only acts like a positive charge that moves.' },
    { id: 'q11b', lesson: '1.1', ref: 'Past paper · 2017 Q1(a)(iii)', q: 'Is a hole a positive ionised atom?',
      a: 'No.', why: 'An ionised atom is **fixed** in the lattice (like $P^+$). A hole **moves**.' },
    { id: 'q11c', lesson: '1.1', ref: 'Past paper · 2017 Q1(a)(vi)', q: 'Is a hole a void: an empty space where an atom is missing?',
      a: 'No.', why: 'Every atom is still there. The marker: an empty space cannot have a mass or a charge.' },
    { id: 'q11d', lesson: '1.1', ref: 'Past paper · 2014 Q1(a)', q: 'Pure undoped Si at room temperature. Give $n$ and $p$.',
      a: R`$n = p = n_i = 1.45\times10^{10}\ \text{cm}^{-3}$`, why: 'Every broken bond gives one of each.' },
    { id: 'q11e', lesson: '1.1', ref: 'Imperial · Solid State Physics practice Q2', q: 'Pure silicon gets hotter. Does $n_i$ go up or down?',
      a: 'Up, and fast.', why: 'More heat breaks more bonds, so more electron-hole pairs.' },
    /* 1.2 */
    { id: 'q12a', lesson: '1.2', ref: 'Past paper · 2015 Q1(a)', q: R`n-type Si with donor doping $N_D$. Give the majority and minority carrier densities.`,
      a: R`$n = N_D$, $\;p = n_i^2/N_D$`, why: 'Majority = doping. Minority = $n_i^2$ ÷ doping.' },
    { id: 'q12b', lesson: '1.2', ref: 'Past paper · 2017 Q1(h)', q: R`$N_A = 10^{17}$ and $N_D = 10^{18}\ \text{cm}^{-3}$ in the same place. Is $n = 1.1\times10^{18}\ \text{cm}^{-3}$?`,
      a: R`No. $n \approx N_D - N_A = 9\times10^{17}\ \text{cm}^{-3}$`, why: 'Donor electrons first fill the acceptor holes. You can never have more electrons than the donors you added.' },
    { id: 'q12c', lesson: '1.2', ref: 'Imperial · Solid State Physics practice Q2', q: R`p-type Si, $N_A = 10^{15}\ \text{cm}^{-3}$. You heat it far above room temperature. Does $p$ stay at $N_A$?`,
      a: R`No. It rises towards $n_i$.`, why: R`Very hot means $n_i > N_A$: the **intrinsic** region. Then $p \approx n \approx n_i$ and the doping no longer matters.` },
    { id: 'q12d', lesson: '1.2', ref: 'Past paper · 2018 Q2(a)', q: 'Do the ionised dopant atoms $N_D^+$ and $N_A^-$ carry current?',
      a: 'No.', why: 'They are locked in the lattice. Only $n$ and $p$ move.' },
    /* 1.3 */
    { id: 'q13a', lesson: '1.3', ref: 'Past paper · 2017 Q1(b)', q: 'Intrinsic Si, same field. Do electrons or holes drift faster?',
      a: 'Electrons.', why: R`Electrons are lighter (smaller effective mass), so their mobility is higher, and $v = \mu\mathcal{E}$.` },
    { id: 'q13b', lesson: '1.3', ref: 'Based on 2014 Q1(d)', q: 'A p-type Si bar. You double $N_A$ (assume the mobility stays the same). What happens to its resistance?',
      a: 'It halves.', why: R`$\sigma = e\,\mu_p\,p$ and $p = N_A$, so $\sigma$ doubles and $R = \dfrac{L}{\sigma A}$ halves.` },
    /* 1.4 */
    { id: 'q14a', lesson: '1.4', ref: 'Imperial · 2008 SSAP Q2(iii)', q: 'What drives diffusion, and which way do carriers go?',
      a: 'A concentration gradient. High → low.', why: 'No field is needed. Carriers spread out from where there are many to where there are few.' },
    { id: 'q14b', lesson: '1.4', ref: 'Imperial · 2007 SSAP Q2(iv)', q: 'Which equation links the drift and diffusion of the same carrier?',
      a: R`The Einstein relation, $D = \dfrac{kT}{e}\,\mu$`, why: R`At 300 K, $D = 0.026\times\mu$.` },
    { id: 'q14c', lesson: '1.4', ref: 'Past paper · 2017 Q1(d)', q: R`Holes diffuse in $+x$. Which way does the hole diffusion current point?`,
      a: R`$+x$.`, why: R`Holes are positive, so current goes the same way they move. That is why $I_p = -eD_pA\,\dfrac{dp}{dx}$ has a minus sign: $dp/dx < 0$ gives a current in $+x$.` },
    /* 1.5 */
    { id: 'q15a', lesson: '1.5', ref: 'Past paper · 2014 Q2(b)', q: 'Non-uniform doping, no voltage, equilibrium. Does any net current flow?',
      a: 'No.', why: 'Carriers diffuse down the doping slope, which sets up a built-in field. Its drift cancels the diffusion exactly.' },
    /* 1.6 */
    { id: 'q16a', lesson: '1.6', ref: 'Imperial · 2008 SSAP Q2(i)', q: 'One line each: metal, semiconductor, insulator, in band terms.',
      a: 'Metal: part-full band, no gap. Semiconductor: small gap. Insulator: huge gap.', why: 'To conduct, electrons need empty states close by.' },
    { id: 'q16b', lesson: '1.6', ref: 'Past paper · 2017 Q1(e)', q: 'Two free carriers drawn just below $E_V$: A near the edge, B deeper. Electrons or holes? Which has more energy?',
      a: 'Holes. B.', why: 'Free carriers below $E_V$ are holes. Hole energy goes **up as you go down** the diagram.' },
    /* 1.7 */
    { id: 'q17a', lesson: '1.7', ref: 'Past paper · 2015 Q1(b)(i)', q: 'What is the probability of finding an electron at the Fermi energy?',
      a: R`$\tfrac12$`, why: R`Put $E = E_F$ into $f(E) = \dfrac{1}{1 + e^{(E - E_F)/kT}}$: $e^0 = 1$, so $f = 1/2$.` },
    { id: 'q17b', lesson: '1.7', ref: 'Past paper · 2015 Q1(b)(ii)', q: R`n-type Si (not degenerate). Is there an electron density at $E = E_F$?`,
      a: 'No, zero.', why: R`$E_F$ sits in the gap, and the gap has no energy levels. Probability $\tfrac12$ × no places = 0.` },
    { id: 'q17c', lesson: '1.7', ref: 'Past paper · 2014 Q1(b)', q: R`p-type Si. Is $E_F$ above or below $E_i$?`,
      a: R`Below, towards $E_V$.`, why: 'More holes means $E_F$ is closer to the valence band.' },
    /* 1.8 */
    { id: 'q18a', lesson: '1.8', ref: 'Based on 2017 Q1(f)', q: R`A Si sample has work function 4.15 eV ($\chi = 4.05$ eV). n-type or p-type?`,
      a: 'n-type.', why: R`$\phi = \chi + (E_C - E_F)$, so $E_C - E_F = 0.10$ eV. That is far less than half the gap (0.56 eV), so $E_F$ is near $E_C$.` },
    /* 1.9 */
    { id: 'q19a', lesson: '1.9', ref: 'Past paper · 2016 Q1(a)(iii)', q: 'A voltage is across a bar. Are the bands lower at the + end or the − end?',
      a: 'The + end.', why: R`Electron energy is $-eV$: higher voltage means lower electron energy.` },
    { id: 'q19b', lesson: '1.9', ref: 'Past paper · 2018 Q1(a)', q: 'The bands slope down from left to right. Which way does the field point? Which way do electrons go?',
      a: 'Field to the left. Electrons go right.', why: 'The field points **uphill**. Electrons roll downhill. Holes float up (go left, with the field).' }
  ]);

  SSD.extra('1', [
    { id: 'i13', lesson: '1.3', ref: 'Imperial · 2007 SSAP Q5(i) · 5 marks',
      q: R`The electrical conductivity of **intrinsic** germanium at 300 K is $2.2\ (\Omega\,\text{m})^{-1}$. The electron and hole mobilities are $0.39$ and $0.19\ \text{m}^2/(\text{V s})$. Find the intrinsic carrier concentration.`,
      steps: [
        { h: 'Write conductivity for both carriers', b: R`$$\sigma = e\,(n\,\mu_n + p\,\mu_p)$$` },
        { h: 'Intrinsic: $n = p = n_i$', b: R`$$\sigma = e\,n_i\,(\mu_n + \mu_p) \quad\Rightarrow\quad n_i = \frac{\sigma}{e\,(\mu_n + \mu_p)}$$` },
        { h: 'Put the numbers in (all SI)', b: R`$$n_i = \frac{2.2}{1.6\times10^{-19}\times(0.39 + 0.19)} = \frac{2.2}{9.28\times10^{-20}}$$

$$n_i = 2.37\times10^{19}\ \text{m}^{-3}$$` },
        { h: 'Convert to cm⁻³', b: R`Divide by $10^{6}$:

$$n_i = 2.37\times10^{13}\ \text{cm}^{-3}$$

Bigger than Si ($1.45\times10^{10}$), because Ge has a smaller gap.` }
      ],
      ans: R`$n_i = 2.37\times10^{19}\ \text{m}^{-3} = 2.37\times10^{13}\ \text{cm}^{-3}$` },

    { id: 'i14', lesson: '1.4', ref: 'Imperial · 2014 Solid State Physics Q4(ii) · part',
      q: R`Calculate the electron diffusion constant $D_n$ of GaAs at 300 K. $\mu_n = 0.85\ \text{m}^2/(\text{V s})$.`,
      steps: [
        { h: 'Einstein relation', b: R`$$D_n = \frac{kT}{e}\,\mu_n$$` },
        { h: 'Numbers', b: R`$$D_n = 0.026\times0.85 = 0.0221\ \text{m}^2/\text{s}$$` },
        { h: 'In cm²/s', b: R`1 m² = $10^4$ cm²:

$$D_n = 221\ \text{cm}^2/\text{s}$$` }
      ],
      ans: R`$D_n = 0.0221\ \text{m}^2/\text{s} = 221\ \text{cm}^2/\text{s}$` },

    { id: 'i15', lesson: '1.5', ref: 'Imperial · 2014 Solid State Physics Q4(ii) · 7 marks',
      q: R`In equilibrium (no voltage) the electron density in a sample with a built-in potential $V(x)$ is

$$n(x) = N_C\,\exp\!\left[-\frac{E_C - eV(x) - E_F}{kT}\right]$$

The drift and diffusion current densities are $J_{drift} = e\mu_n n\mathcal{E}$ and $J_{diff} = eD_n\dfrac{dn}{dx}$. Show that $\dfrac{D_n}{\mu_n} = \dfrac{kT}{e}$.`,
      steps: [
        { h: 'Equilibrium: no net current', b: R`$$e\mu_n n\,\mathcal{E} + eD_n\frac{dn}{dx} = 0$$` },
        { h: 'Differentiate $n(x)$', b: R`Only $V(x)$ changes with $x$:

$$\frac{dn}{dx} = n\cdot\frac{e}{kT}\cdot\frac{dV}{dx}$$` },
        { h: 'Field from potential', b: R`$$\mathcal{E} = -\frac{dV}{dx}$$

So $\dfrac{dn}{dx} = -\dfrac{e}{kT}\,n\,\mathcal{E}$.` },
        { h: 'Put it in and cancel', b: R`$$e\mu_n n\,\mathcal{E} - eD_n\frac{e}{kT}\,n\,\mathcal{E} = 0$$

Divide by $e\,n\,\mathcal{E}$:

$$\mu_n = D_n\frac{e}{kT} \quad\Rightarrow\quad \frac{D_n}{\mu_n} = \frac{kT}{e}$$` }
      ],
      ans: R`$J = 0$ in equilibrium, $dn/dx = -(e/kT)\,n\,\mathcal{E}$, so $D_n/\mu_n = kT/e$. Same balance as Tutorial 1 Q9, run the other way.` },

    { id: 'i16', lesson: '1.6', ref: 'Imperial · 2014 Solid State Physics Q3(i) · part',
      q: R`Sketch the band diagram of an **intrinsic** semiconductor. Show $E_C$, $E_V$, $E_G$ and the Fermi level $E_F$. How would it change for a metal and for an insulator?`,
      steps: [
        { h: 'Intrinsic semiconductor', b: R`Two flat lines: $E_C$ on top, $E_V$ below. The gap between them is $E_G$ (1.12 eV for Si).

$E_F$ is a dashed line **in the middle of the gap** ($E_F = E_i$), because $n = p$.` },
        { h: 'Metal', b: 'No gap. One band is only part full, and $E_F$ sits **inside** that band.' },
        { h: 'Insulator', b: R`Same shape as the semiconductor, but the gap is **very large** (several eV). $E_F$ is still in the gap, and heat cannot lift electrons across.` }
      ],
      ans: R`Intrinsic: $E_F$ mid-gap between $E_C$ and $E_V$. Metal: no gap, $E_F$ inside a part-full band. Insulator: like the semiconductor with a much bigger $E_G$.` },

    { id: 'i17', lesson: '1.7', ref: 'Imperial · 2007 SSAP Q6 · redone with this course\'s constants',
      q: R`A junction is made from p-type Si ($N_A = 3\times10^{23}\ \text{m}^{-3}$) and n-type Si ($N_D = 1\times10^{23}\ \text{m}^{-3}$). Far from the junction, how far is $E_F$ from $E_V$ on the p-side, and from $E_C$ on the n-side? Use $N_C = 3.2\times10^{19}$, $N_V = 1.8\times10^{19}\ \text{cm}^{-3}$, $kT = 0.026$ eV.`,
      steps: [
        { h: 'Units first', b: R`Divide by $10^6$:

$$N_A = 3\times10^{17}\ \text{cm}^{-3} \qquad N_D = 1\times10^{17}\ \text{cm}^{-3}$$` },
        { h: 'p-side: $p = N_A$', b: R`$$p = N_V\,e^{-(E_F - E_V)/kT} \;\Rightarrow\; E_F - E_V = kT\ln\frac{N_V}{N_A}$$

$$E_F - E_V = 0.026\,\ln\frac{1.8\times10^{19}}{3\times10^{17}} = 0.026\times4.09 = 0.106\ \text{eV}$$` },
        { h: 'n-side: $n = N_D$', b: R`$$E_C - E_F = kT\ln\frac{N_C}{N_D} = 0.026\,\ln\frac{3.2\times10^{19}}{10^{17}} = 0.026\times5.77 = 0.150\ \text{eV}$$` }
      ],
      ans: R`p-side: $E_F$ is 0.106 eV above $E_V$. n-side: $E_F$ is 0.150 eV below $E_C$. (The Imperial paper gives 50 and 75 meV because it uses different constants. Use the ones on **your** paper.)` }
  ]);

  /* where everything goes. after: text the card's title / ref / prompt / question starts with */
  SSD.embed('1.1', [
    { after: 'Tutorial 1 · Q3', add: [{ past: '17-1a' }] },
    { after: 'Pure silicon: electrons = holes', add: [{ quick: 'q11d' }] },
    { wrap: [{ quick: 'q11a' }, { quick: 'q11b' }, { quick: 'q11c' }, { quick: 'q11e' }] }
  ]);
  SSD.embed('1.2', [
    { after: 'The four charges', add: [{ quick: 'q12d' }] },
    { after: 'Charge neutrality', add: [{ past: '18-2a' }] },
    { after: 'The shortcut: majority', add: [{ quick: 'q12a' }] },
    { after: 'p-type Si with $N_A = 10^{16}', add: [{ quick: 'q12b' }] },
    { after: 'Temperature changes the story', add: [{ quick: 'q12c' }] },
    { wrap: [{ past: '15-1a' }, { past: '14-2c' }, { past: '17-1h' }] }
  ]);
  SSD.embed('1.3', [
    { after: 'Mobility falls with doping', add: [{ quick: 'q13a' }, { past: '16-3a' }] },
    { wrap: [{ past: '14-1d' }, { imp: 'i13' }, { quick: 'q13b' }] }
  ]);
  SSD.embed('1.4', [
    { after: 'Many → few', add: [{ quick: 'q14a' }] },
    { after: 'Diffusion current', add: [{ past: '17-1d' }] },
    { after: 'Einstein relation', add: [{ quick: 'q14b' }] },
    { wrap: [{ quick: 'q14c' }, { imp: 'i14' }] }
  ]);
  SSD.embed('1.5', [
    { after: 'Uneven doping makes its own field', add: [{ quick: 'q15a' }] },
    { wrap: [{ past: '14-2b' }, { imp: 'i15' }] }
  ]);
  SSD.embed('1.6', [
    { after: 'Up is good for electrons', add: [{ past: '17-1e' }] },
    { after: 'Metal, semiconductor, insulator', add: [{ quick: 'q16a' }] },
    { wrap: [{ quick: 'q16b' }, { imp: 'i16' }] }
  ]);
  SSD.embed('1.7', [
    { after: 'The Fermi-Dirac function', add: [{ past: '15-1b' }] },
    { after: 'Electrons and holes from where', add: [{ past: '17-1c' }] },
    { after: 'Rule 1: $E_F$ shows the doping', add: [{ quick: 'q17c' }] },
    { wrap: [{ past: '14-1b' }, { past: '16-1a1' }, { imp: 'i17' }, { quick: 'q17b' }] }
  ]);
  SSD.embed('1.8', [
    { after: 'Work function of a semiconductor', add: [{ quick: 'q18a' }] },
    { wrap: [{ past: '17-1f' }] }
  ]);
  SSD.embed('1.9', [
    { after: 'Recipe: tilt the bands', add: [{ quick: 'q19a' }] },
    { after: 'Read the slope', add: [{ quick: 'q19b' }] },
    { wrap: [{ past: '16-1a3' }, { past: '15-1c' }, { past: '18-1a' }] }
  ]);
})();
