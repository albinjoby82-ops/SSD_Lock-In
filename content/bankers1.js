/* Semiconductor bankers: the Stage 1 deck. About 40 single-answer cards.
   Sources: 2014-2018 finals, Tutorial 1, Chapter 1 slides (tagged in src). */
(function () {
  var R = String.raw, F = BK.F, D = BK.deck, C = BK.card, YN = ['Yes', 'No'];

  /* =================================================================== 1 carriers */
  D({ id: 'car', name: 'How many carriers?' });
  C({ id: 'sa0', d: 'car', t: 'info',
    q: R`Two laws, **known by heart**. Neither is on the formula sheet.

$$n\,p = n_i^2 \qquad\qquad p - n + N_D - N_A = 0$$

- The first is the **law of mass action**. The second is **charge neutrality**.
- **Donors** ($N_D$, e.g. P, As) give electrons: n-type. **Acceptors** ($N_A$, e.g. B) give holes: p-type.
- One dopant, much bigger than $n_i$: **majority = doping**, **minority = $n_i^2$ / doping**.
- Pure silicon: $n = p = n_i = 1.45\times10^{10}$ cm$^{-3}$.` });
  C({ id: 'sa1', d: 'car', t: 'mcq', src: '2017 Q1a · Tutorial 1 Q3',
    o: ['A positive mobile charge in a semiconductor', 'A void in a semiconductor', 'A positive ionised atom in a semiconductor', 'A proton in a semiconductor'], a: 0,
    q: 'Which statement correctly describes a **hole**?',
    why: '"Many also answered a void, but that is wrong because an empty space cannot have a mass nor a charge." An ionised atom is fixed in the lattice, so it is not mobile.' });
  C({ id: 'sa2', d: 'car', t: 'mcq', src: '2014 Q1a',
    o: [R`$n = p = n_i = 1.45\times10^{10}$ cm$^{-3}$`, R`$n = p = 0$`, R`$n = N_C$, $p = N_V$`, R`$n = n_i$, $p = 0$`], a: 0,
    q: 'Pure, undoped Si at room temperature. Give the electron and hole concentrations.',
    why: R`Heat breaks bonds and makes carriers **in pairs**, so $n = p$. That common value is $n_i$, given in the constants.` });
  C({ id: 'sa3', d: 'car', t: 'mcq', src: '2015 Q1a',
    o: [R`$n = N_D$ and $p = \dfrac{n_i^2}{N_D}$`, R`$n = N_D$ and $p = n_i$`, R`$n = \dfrac{n_i^2}{N_D}$ and $p = N_D$`, R`$n = N_D$ and $p = N_D$`], a: 0,
    q: R`Si doped with donors $N_D$. Give the majority and minority carrier densities.`,
    why: R`Donors give electrons, so electrons are the majority: $n = N_D$. Mass action then fixes the holes: $p = n_i^2/N_D$.` });
  C({ id: 'sa4', d: 'car', t: 'mcq', src: '2018 Q2a',
    o: [R`$p - n + N_D - N_A = 0$`, R`$p + n = N_D + N_A$`, R`$n\,p = n_i^2$`, R`$p - n = N_D - N_A$`], a: 0,
    q: 'Give the general **charge neutrality** expression for a semiconductor.',
    why: R`Add up every charge. Positive: holes $p$ and ionised donors $N_D$. Negative: electrons $n$ and ionised acceptors $N_A$. Define all four symbols for the 4 marks.` });
  C({ id: 'sa5', d: 'car', t: 'mcq', src: '2017 Q1h · 2018 Q2c',
    o: [R`$n = 9\times10^{17}$ cm$^{-3}$`, R`$n = 10^{18}$ cm$^{-3}$`, R`$n = 1.1\times10^{18}$ cm$^{-3}$`, R`$n = 10^{17}$ cm$^{-3}$`], a: 0, keep: 1,
    q: R`p-type Si with $N_A = 10^{17}$ cm$^{-3}$ is implanted with donors, $N_D = 10^{18}$ cm$^{-3}$. Electron concentration in the implanted region?`,
    why: R`**Compensation**: the acceptors cancel some of the donors. $n = N_D - N_A = 9\times10^{17}$. "$1.1\times10^{18}$ is wrong because one cannot have more electrons than the doping added."` });
  C({ id: 'sa6', d: 'car', t: 'mcq', src: '2017 Q1h · 2018 Q2c',
    o: ['Put mass action into charge neutrality and solve the quadratic', R`Just write $n = N_D - N_A$`, R`Use the Fermi distribution`, R`Use the Poisson equation`], a: 0,
    q: 'That question said "calculate the **exact** densities" for 8 to 10 marks. What working gets the marks?',
    why: R`$p = n_i^2/n$ into $p - n + N_D - N_A = 0$ gives $n^2 - (N_D - N_A)n - n_i^2 = 0$. Solve, keep the positive root. "$n = N_D - N_A$" with no working earned **1 mark**.` });
  C({ id: 'sa7', d: 'car', t: 'mcq', src: '2018 Q2c',
    o: [R`$p = \dfrac{n_i^2}{n}$`, R`$p = N_A$`, R`$p = N_D - n$`, R`$p = n_i$`], a: 0,
    q: R`You have the electron concentration $n$ in the implanted region. How do you get the holes?`,
    why: R`Mass action always holds in equilibrium: $p = \dfrac{(1.45\times10^{10})^2}{9\times10^{17}} = 2.3\times10^{2}$ cm$^{-3}$.` });
  C({ id: 'sa8', d: 'car', t: 'mcq', src: '2014 Q2c',
    o: ['Charge neutrality and mass action, then solve for p', R`Start from $p = N_A$`, 'The Poisson equation', 'The Einstein relation'], a: 0,
    q: R`"Show that $p \approx N_A$ if $N_A$ is sufficiently larger than $n_i$." What do you start from?`,
    why: R`$p - n - N_A = 0$ with $n = n_i^2/p$ gives $p = \tfrac12\big(N_A + \sqrt{N_A^2 + 4n_i^2}\big) \approx N_A$. The major error was starting from $p = N_A$: "this is actually what has to be proven".` });
  C({ id: 'sa9', d: 'car', t: 'mcq', src: '2017 Q1c · 2018 Q2b',
    o: [R`Multiply the sheet formulas for $n$ and $p$: the $E_F$ cancels`, 'Use charge neutrality', 'Use the Poisson equation', R`Assume $n = p$`], a: 0,
    q: R`"Prove that $n \times p = n_i^2$ in equilibrium." How?`,
    why: R`$n\,p = N_CN_V\,e^{-(E_C - E_V)/kT} = N_CN_V\,e^{-E_G/kT}$, and that is $n_i^2$ from the sheet. No $E_F$ left, so it holds for any doping. 4 marks.` });
  C({ id: 'sa10', d: 'car', t: 'yn', src: '2018 Q1c(i)', o: YN, a: 0,
    q: 'At room temperature, the valence band is **almost completely filled** with electrons covalently bound to the atoms.',
    why: R`Only about $10^{10}$ bonds per cm$^3$ are broken, out of about $5\times10^{22}$ atoms. Official answer: **yes**.` });
  C({ id: 'sa11', d: 'car', t: 'mcq', src: 'Tutorial 1 Q2 and Q5',
    o: ['p-type: boron is an acceptor and gives holes', 'n-type: boron is a donor and gives electrons', 'Intrinsic: boron does nothing'], a: 0,
    q: 'Silicon doped with **boron**. What type is it?',
    why: R`Boron has 3 valence electrons, one short of silicon's 4: it accepts an electron and leaves a hole. Phosphorus and arsenic (5 electrons) are donors: n-type.` });

  /* =================================================================== 2 Fermi level */
  D({ id: 'ef', name: 'Where is the Fermi level?' });
  C({ id: 'sb0', d: 'ef', t: 'info', fig: function () { return F.sb({ t: 'n', ei: 1 }); },
    q: R`$E_F$ sits **near the band of the majority carrier**.

- n-type: $E_F$ near $E_C$, above mid-gap.

$$E_C - E_F = kT\ln\frac{N_C}{N_D}$$

- p-type: $E_F$ near $E_V$, below mid-gap.

$$E_F - E_V = kT\ln\frac{N_V}{N_A}$$

- $E_i$ is mid-gap: 0.56 eV from each band in Si.
- Work function: $\phi = \chi + (E_C - E_F)$.
- Decide the **type first**, then pick the formula.` });
  C({ id: 'sb1', d: 'ef', t: 'mcq', src: '2016 Q1a(i) · 2014 Q1c',
    o: [{ fig: function () { return F.sb({ t: 'n', ei: 1 }); }, t: 'A' }, { fig: function () { return F.sb({ t: 'p', ei: 1 }); }, t: 'B' }, { fig: function () { return F.sb({ t: 'i' }); }, t: 'C' }], a: 0, keep: 1,
    q: 'Which is the energy band diagram of **n-type** Si?',
    why: R`n-type has lots of electrons in the conduction band, so $E_F$ is close to $E_C$, above $E_i$. B is p-type. C is intrinsic.` });
  C({ id: 'sb2', d: 'ef', t: 'mcq', src: '2015 Q1b(i)', o: [R`$\tfrac12$`, '1', '0', R`It depends on the doping`], a: 0, keep: 1,
    q: R`What is the probability of finding an electron at the Fermi energy $E_F$?`,
    why: R`Put $E = E_F$ in the Fermi function: $f = \dfrac{1}{1 + e^{0}} = \dfrac12$. Always, whatever the doping or temperature.` });
  C({ id: 'sb3', d: 'ef', t: 'mcq', src: '2015 Q1b(ii)', o: ['Zero', R`Half of $N_C$`, R`$N_D$`, R`$n_i$`], a: 0,
    q: R`What is the **density** of electrons at $E = E_F$ in an n-doped material?`,
    why: R`Probability is not density. $E_F$ lies in the **band gap**, and the gap has no states to put an electron in. So zero.` });
  C({ id: 'sb4', d: 'ef', t: 'mcq', src: '2016 Q1a(ii)',
    o: [R`$E_C - E_F = kT\ln\dfrac{N_C}{N_D}$`, R`$E_C - E_F = kT\ln\dfrac{N_D}{N_C}$`, R`$E_C - E_F = kT\ln\dfrac{N_V}{N_D}$`, R`$E_C - E_F = \dfrac{E_G}{2}$`], a: 0,
    q: R`n-type Si with doping $N_D$. Where is $E_F$?`,
    why: R`Rearrange the sheet formula $n = N_C\,e^{-(E_C - E_F)/kT}$ with $n = N_D$. For $2\times10^{17}$: $0.026\ln(160) = 0.13$ eV below $E_C$.` });
  C({ id: 'sb5', d: 'ef', t: 'mcq', src: '2014 Q1b',
    o: [R`$E_F - E_V = kT\ln\dfrac{N_V}{N_A}$`, R`$E_C - E_F = kT\ln\dfrac{N_C}{N_A}$`, R`$E_F - E_V = kT\ln\dfrac{N_A}{N_V}$`, R`$E_F - E_V = kT\ln\dfrac{N_C}{N_A}$`], a: 0,
    q: R`Si doped with **acceptors** $N_A = 10^{17}$ cm$^{-3}$. Which formula places $E_F$?`,
    why: R`It is p-type, so start from the **holes**: $p = N_V\,e^{-(E_F - E_V)/kT}$. Gives 0.135 eV above $E_V$, so $E_C - E_F = 1.12 - 0.135 = 0.985$ eV. "Mainly silly mistakes, or not realising this is p-type."` });
  C({ id: 'sb6', d: 'ef', t: 'mcq', src: '2016 Q1a(ii)', o: ['0.56 eV', '1.12 eV', '0.13 eV', '0 eV'], a: 0, keep: 1,
    q: R`How far is the intrinsic level $E_i$ above $E_V$ in Si ($E_G = 1.12$ eV)?`,
    why: R`Mid-gap: $E_G/2 = 0.56$ eV. The 2016 answer checks it with $kT\ln(N_C/n_i) = 0.56$ eV.` });
  C({ id: 'sb7', d: 'ef', t: 'mcq', src: '2017 Q1f · Tutorial 2 Q1',
    o: [R`$\phi = \chi + (E_C - E_F)$`, R`$\phi = \chi - (E_C - E_F)$`, R`$\phi = E_G + \chi$`, R`$\phi = E_C - E_V$`], a: 0,
    q: R`How is the **work function** $\phi$ of a semiconductor related to its electron affinity $\chi$?`,
    why: R`From the vacuum level down: $\chi$ takes you to $E_C$, then $(E_C - E_F)$ takes you on to $E_F$. The work function is vacuum level to $E_F$.` });
  C({ id: 'sb8', d: 'ef', t: 'mcq', src: '2017 Q1f', o: ['p-type', 'n-type', 'Intrinsic'], a: 0, keep: 1,
    q: R`A Si sample has work function 5.035 eV. $\chi = 4.05$ eV. What doping type is it?`,
    why: R`$E_C - E_F = 5.035 - 4.05 = 0.985$ eV. Mid-gap is only 0.56 eV below $E_C$, so $E_F$ is in the **lower half**: p-type. Then $E_F - E_V = 0.135$ eV gives $N_A \approx 10^{17}$ cm$^{-3}$.` });
  C({ id: 'sb9', d: 'ef', t: 'mcq', src: '2017 Q1e(i)', fig: function () { return F.sb({ t: 'p', dots: 1, noef: 1 }); }, o: ['Holes', 'Electrons', 'Ionised atoms'], a: 0, keep: 1,
    q: 'The black dots are **free carriers**. Are they electrons or holes?',
    why: 'They are in the **valence band**. Free carriers in the valence band are holes.' });
  C({ id: 'sb10', d: 'ef', t: 'mcq', src: '2017 Q1e(ii)', fig: function () { return F.sb({ t: 'p', dots: 1, noef: 1 }); }, o: ['B', 'A', 'They are equal'], a: 0, keep: 1,
    q: 'Which carrier, A or B, has the higher **potential energy**?',
    why: 'The diagram is drawn for electrons. For a hole it is upside down: "potential energy increases when going deeper into the band". So B.' });

  /* =================================================================== 3 transport */
  D({ id: 'mov', name: 'How carriers move' });
  C({ id: 'sc0', d: 'mov', t: 'info',
    q: R`Two ways to move. Both are in one line on the formula sheet.

$$J_n = \underbrace{e\mu_n n\,\mathcal{E}}_{\text{drift}} + \underbrace{eD_n\frac{dn}{dx}}_{\text{diffusion}}$$

- **Drift**: pushed by a field. Conductivity $\sigma = e\mu n$ (majority carrier only).
- **Diffusion**: from **high** concentration to **low**.
- Resistance of a bar: $R = \dfrac{L}{\sigma A}$, with $L$ **along the current**.
- Mobility goes as 1/mass. Electrons in Si are lighter, so they are more mobile.
- Einstein links the two: $D = \dfrac{kT}{e}\mu$.` });
  C({ id: 'sc1', d: 'mov', t: 'mcq', src: '2016 Q3a · 2017 Q1b',
    o: ['Electrons have a lower effective mass, and mobility goes as 1/mass', 'Electrons carry more charge', 'There are more electrons than holes', 'Holes cannot drift'], a: 0,
    q: 'Why is the electron mobility (and drift velocity) higher than that of holes in Si?',
    why: '"The mobility is inversely proportional to the mass of the carriers. The mass of electrons in Si is lower than that of holes." Asked in 2016 (4 marks) and 2017 (2 marks).' });
  C({ id: 'sc2', d: 'mov', t: 'yn', src: '2018 Q1c(ii)', o: YN, a: 0,
    q: 'If the mass of holes is smaller than the mass of electrons, then the hole mobility will be larger than the electron mobility.',
    why: 'Mobility goes as 1/mass, whichever carrier it is. Official answer: **yes**.' });
  C({ id: 'sc3', d: 'mov', t: 'mcq', src: 'Tutorial 1 Q6', o: ['It falls: more dopant atoms means more scattering', 'It rises: more carriers', 'It does not change'], a: 0,
    q: 'What happens to the mobility as the doping concentration goes **up**?',
    why: 'Dopant atoms break the regular pattern of the lattice. More scattering events means a shorter time between collisions, so lower mobility.' });
  C({ id: 'sc4', d: 'mov', t: 'mcq', src: '2014 Q1d',
    o: [R`$\sigma = e\,\mu_p\,N_A$`, R`$\sigma = e\,\mu_n\,N_A$`, R`$\sigma = e\,(\mu_n + \mu_p)\,N_A$`, R`$\sigma = e\,\mu_p\,n_i$`], a: 0,
    q: R`Si doped with $N_A = 10^{17}$ cm$^{-3}$. Both mobilities are given. Which conductivity do you use for the resistance?`,
    why: R`p-type: the **holes** carry the current, $p = N_A$. Many "could not start because they did not know $\sigma$". It is hiding in the drift term on the sheet: $J = e\mu p\,\mathcal{E}$.` });
  C({ id: 'sc5', d: 'mov', t: 'mcq', src: '2014 Q1d',
    o: [R`$R = \dfrac{L}{\sigma A}$, with $L$ along the current and $A$ the face it passes through`, R`$R = \dfrac{\sigma L}{A}$`, R`$R = \dfrac{A}{\sigma L}$`, R`$R = \sigma L A$`], a: 0,
    q: 'Resistance of a block of silicon:',
    why: R`Longer path, more resistance. Bigger cross section, less. 2014: $L = 100\ \mu$m along the current, $A = 0.05\times2\times10^{-4}$ cm$^2$, giving $313\ \Omega$.` });
  C({ id: 'sc6', d: 'mov', t: 'mcq', src: '2014 Q1d examiner comment', o: [R`$10^{-2}$ cm`, R`$10^{-4}$ cm`, R`$10^{-3}$ cm`, R`$1$ cm`], a: 0, keep: 1,
    q: R`"This question was all about converting units." What is $100\ \mu$m in cm?`,
    why: R`$1\ \mu$m $= 10^{-4}$ cm, so $100\ \mu$m $= 10^{-2}$ cm. And 1 nm $= 10^{-7}$ cm. Put everything in cm before multiplying.` });
  C({ id: 'sc7', d: 'mov', t: 'mcq', src: '2017 Q1d',
    o: ['Holes flow down the slope: a falling p(x) has a negative gradient but gives a current in +x', 'Holes have negative charge', 'The field points in the negative direction', 'It is a convention with no meaning'], a: 0,
    q: R`The hole diffusion current is $I_p = -eD_pA\,\dfrac{dp}{dx}$. Why the **minus** sign?`,
    why: R`Draw $p(x)$ falling to the right. Holes go from high to low: current in $+x$. But $dp/dx < 0$. The minus fixes the direction. Do not start from the drift-diffusion equation: "circular reasoning".` });
  C({ id: 'sc8', d: 'mov', t: 'mcq', src: 'Tutorial 1 Q8',
    o: [R`$J = e\,D_n\,\dfrac{\Delta n}{\Delta x}$`, R`$J = e\,\mu_n\,n\,\mathcal{E}$`, R`$J = e\,D_n\,n$`, R`$J = \dfrac{e\,D_n}{\Delta n}$`], a: 0,
    q: R`The electron concentration falls in a straight line from $10^{18}$ to $7\times10^{17}$ cm$^{-3}$ over 0.10 cm. Which expression gives the **diffusion** current density?`,
    why: R`Diffusion current = charge × diffusion constant × slope. A straight line has a constant slope: $\Delta n/\Delta x = 3\times10^{17}/0.1$.` });
  C({ id: 'sc9', d: 'mov', t: 'mcq', src: 'Formula sheet: Einstein relation', o: [R`$\dfrac{kT}{e} = 0.026$ V`, R`$\dfrac{e}{kT}$`, R`$E_G$`, '1'], a: 0,
    q: R`What is the ratio $D/\mu$ for any carrier at 300 K?`,
    why: R`Einstein relation $D = \dfrac{kT}{e}\mu$. Use it whenever a question gives one of $D$ or $\mu$ and you need the other.` });

  /* =================================================================== 4 fields and tilted bands */
  D({ id: 'tilt', name: 'Fields and sloping bands' });
  C({ id: 'sd0', d: 'tilt', t: 'info', fig: function () { return F.sb({ t: 'n', tilt: 40, ends: ['−', '+'] }); },
    q: R`**A voltage tilts the bands.** 1 V across the bar shifts them by 1 eV.

- The **+ end is the low end** (a positive voltage lowers electron energy).
- All the lines tilt together and stay parallel.
- Field size: $\mathcal{E} = \dfrac{\Delta V}{\text{length}}$. It points from + to −, which is **uphill** on the diagram.
- Electrons roll **downhill**. Holes float **uphill**.

**No battery but uneven doping?** Then $E_F$ is **flat**, and a built-in field makes drift cancel diffusion.` });
  C({ id: 'sd1', d: 'tilt', t: 'mcq', src: '2016 Q1a(iii)', o: ['0.5 eV lower at the + end', '0.5 eV higher at the + end', 'No change: only the Fermi level moves', '1 eV lower at the + end'], a: 0,
    q: R`0.5 V is applied across a bar of n-type Si. What happens to $E_C$, $E_V$ and $E_i$ from one end to the other?`,
    why: R`"Potential energy = charge × potential." An electron moving through 1 V loses 1 eV. So $E_C$ goes from 1.12 eV to 0.62 eV, $E_i$ from 0.56 to 0.06 eV.` });
  C({ id: 'sd2', d: 'tilt', t: 'mcq', src: '2016 Q1a(iv)', o: [R`$5\times10^{5}$ V/m`, R`$5\times10^{-7}$ V/m`, R`$0.5$ V/m`, R`$2\times10^{6}$ V/m`], a: 0, keep: 1,
    q: R`0.5 V across a bar 1 µm long. What is the size of the electric field?`,
    why: R`$\mathcal{E} = \dfrac{V}{L} = \dfrac{0.5}{10^{-6}} = 5\times10^{5}$ V/m. In 2018: 0.2 V over 5 µm gives 40 kV/m.` });
  C({ id: 'sd3', d: 'tilt', t: 'mcq', src: '2016 Q1a(iv) · 2018 Q1a(iv)', fig: function () { return F.sb({ t: 'n', tilt: 40, noef: 1 }); },
    o: ['Uphill: towards the left', 'Downhill: towards the right', 'Straight down the page'], a: 0, keep: 1,
    q: 'The bands slope like this. Which way does the electric field point?',
    why: '"The electric field must point from + to − and thus point uphill: electrons lose potential energy whilst drifting through the device."' });
  C({ id: 'sd4', d: 'tilt', t: 'mcq', src: '2018 Q1a(v)', fig: function () { return F.sb({ t: 'n', tilt: 40, noef: 1 }); },
    o: ['On the right, the low end', 'On the left, the high end', 'It makes no difference'], a: 0, keep: 1,
    q: 'Add a battery consistent with this band diagram. Which end gets the **+ terminal**?',
    why: 'A positive voltage **lowers** the electron potential energy. The bands are lower on the right, so + goes there.' });
  C({ id: 'sd5', d: 'tilt', t: 'mcq', src: '2018 Q1a(iii)', o: ['0.2 V', '0.2 eV', '1 V', '0.8 V'], a: 0, keep: 1,
    q: R`$E_C$ falls from 1 eV to 0.8 eV across the sample. What is the electrostatic potential difference $\Delta V$?`,
    why: R`The bands drop by 0.2 eV, so $\Delta V = 0.2$ V. A potential is in **volts**. On the energy plot it is labelled $e\Delta V = 0.2$ eV.` });
  C({ id: 'sd6', d: 'tilt', t: 'mcq', src: '2018 Q1a(vi)', o: ['Electrons downhill, holes uphill', 'Both downhill', 'Electrons uphill, holes downhill', 'Both uphill'], a: 0,
    q: 'On a sloping band diagram, which way do the carriers flow?',
    why: 'Electrons flow "down the hill", reducing their potential energy, against the field. Holes go the opposite way. In p-type material the holes are the main flow.' });
  C({ id: 'sd7', d: 'tilt', t: 'mcq', src: '2015 Q1c', o: [R`In the $+x$ direction`, R`In the $-x$ direction`, 'There is no field'], a: 0, keep: 1,
    q: R`The **donor** density falls from $N_1$ at $x = 0$ to a lower $N_2$ at $x = L$. No bias. Which way does the internal electric field point?`,
    why: R`Electrons diffuse towards $x = L$ (the low side). The field must drift them **back** towards $x = 0$. Electrons move against the field, so the field points in $+x$.` });
  C({ id: 'sd8', d: 'tilt', t: 'mcq', src: '2015 Q1c examiner comment',
    o: ['No bias means no net current, so drift must cancel diffusion', 'There are more negative charges where there are more electrons', 'The contacts create it', 'The dopant atoms attract each other'], a: 0,
    q: 'Why is there a field at all inside unevenly doped silicon with no battery?',
    why: R`The carriers diffuse from high to low. With no bias the net current must be zero, so a field builds up to push them back. The "more negative where there are more electrons" argument was marked wrong.` });
  C({ id: 'sd9', d: 'tilt', t: 'yn', src: '2015 Q1d examiner comment', o: YN, a: 1,
    q: R`Unevenly doped Si with **no bias applied**. Should $E_F$ be drawn with a slope?`,
    why: R`"Major error: a slope in $E_F$." With no external bias the Fermi level is **flat**. It is $E_C$, $E_i$ and $E_V$ that slope, sitting closer to $E_F$ where the doping is higher.` });
  C({ id: 'sd10', d: 'tilt', t: 'mcq', src: '2014 Q2b(ii)',
    o: [R`Set $J_n = 0$ in the sheet equation, then use Einstein`, 'Integrate the Poisson equation', R`Use $\mathcal{E} = V/L$`, 'Use the depletion width formula'], a: 0,
    q: R`The doping varies as $N(x)$ with no bias. "Derive the internal electric field." What is the method?`,
    why: R`$e\mu_n n\mathcal{E} + eD_n\dfrac{dn}{dx} = 0$ gives $\mathcal{E} = -\dfrac{kT}{e}\,\dfrac{1}{n}\,\dfrac{dn}{dx}$. Poisson gives nothing here: the region is neutral.` });
  C({ id: 'sd11', d: 'tilt', t: 'mcq', src: '2014 Q2b(i) examiner comment',
    o: [R`A **curve** that rises, $p = n_i^2/n$`, 'A straight line that rises', 'A straight line that falls', 'A flat line'], a: 0,
    q: R`The electron concentration $n(x)$ falls in a **straight line** with $x$. What does the hole concentration $p(x)$ look like?`,
    why: R`Mass action: $p = n_i^2/n(x)$. One over a straight line is a curve. "Most important mistake is to draw $p(x)$ linear."` });
})();
