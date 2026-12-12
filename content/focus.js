/* Exam focus: cards hidden while "Exam focus" is on (the default).
   Each entry is the card type, a bar, then the first 40 characters of its title or question.
   Kept: every past-paper and tutorial question, every Exam deck card, and the ideas those need.
   Stages 2, 3 and 4: kept only what the 2014 to 2018 papers and Tutorials 2, 3 and 4 ask (2.8 small-signal and LED/solar cell, CMOS, fabrication, gate capacitances, MOSFET small-signal circuit and most of 4.2 are cut).
   Cut: extras that never come up in the 2014 to 2018 papers (play demos, side checks, Imperial practice, background physics).
   Nothing is deleted: turn Exam focus off at the bottom of a lesson to see everything. */
SSD.cut = {
  "1.1": [
    "play|Now heat it",
    "play|How can an empty place move?",
    "check|In the Bohr picture of a Si atom, a hole",
    "say|Explain why pure silicon is an insulator",
    "check|You heat a metal wire and a piece of pur"
  ],
  "1.2": [
    "say|Explain how adding phosphorus to silicon",
    "play|Dope it and watch both carriers",
    "check|p-type Si with $N_A = 10^{16}\\ \\text{cm}",
    "quick|p-type Si, $N_A = 10^{15}\\ \\text{cm}^{-3",
    "draw|Sketch the free electron density of n-ty",
    "say|Explain why adding donors to silicon low"
  ],
  "1.3": [
    "play|Push a carrier with a field",
    "see|Speed up, crash, repeat",
    "see|Only valid at low field",
    "check|Use the graph. The electron doping goes ",
    "see|Opposite ways, same current",
    "draw|A piece of Si has a field pointing to th",
    "say|Electrons and holes drift in opposite di",
    "check|Two Si resistors have the same shape but"
  ],
  "1.4": [
    "quick|What drives diffusion, and which way do ",
    "play|Tilt the profile",
    "check|Hot probe experiment: one probe on n-Si ",
    "quick|Which equation links the drift and diffu",
    "draw|A field points right. Both $n(x)$ and $p",
    "say|The same falling profile is given for el"
  ],
  "1.5": [
    "check|Homogeneously doped p-Si with an externa",
    "play|Steeper line, bigger current",
    "check|With injection, $n_n \\approx N_D$ but $p"
  ],
  "1.6": [
    "see|Why is one LED red and another blue?",
    "eq|Photon energy and wavelength",
    "check|A GaAs LED gives infrared light at $\\lam",
    "check|The black arrow beside the valence band ",
    "play|Heat the crystal, watch both pictures",
    "check|Someone draws an electron and a hole ins",
    "see|Metal, semiconductor, insulator",
    "quick|One line each: metal, semiconductor, ins",
    "draw|Draw the band pictures of a metal, a sem",
    "say|Explain, using the energy band diagram, ",
    "say|Explain the difference between a metal, "
  ],
  "1.7": [
    "see|How many places are there? Density of st",
    "play|Move $E_F$, change the temperature",
    "play|Dope it and watch $E_F$ move",
    "say|Explain why $E_F$ moves up towards $E_C$"
  ],
  "1.8": [
    "see|The problem: no common reference",
    "see|The vacuum level, from the photoelectric",
    "check|Light of wavelength 500 nm hits potassiu",
    "see|Work function of a metal",
    "play|Change the doping, watch $\\phi$",
    "say|Explain the difference between the elect"
  ],
  "1.9": [
    "play|Put a voltage on the bar",
    "check|n-type silicon. The doping is high on th",
    "say|Explain why the energy bands tilt when a"
  ],
  "3.1": [
    "see|Why a third contact?",
    "check|Why is the body normally connected to th",
    "see|Two cuts, two band diagrams",
    "see|How a MOSFET is made",
    "check|Which fabrication step makes the n+ sour",
    "draw|On your cross-section, draw the two cuts",
    "say|Explain what the gate does in a MOSFET."
  ],
  "3.2": [
    "play|Turn the gate voltage",
    "check|At threshold, compare the electrons at t",
    "draw|Draw the same MOS under **depletion**. G",
    "say|Explain what happens in a p-type MOS cap"
  ],
  "3.3": [
    "see|Where are the plates?",
    "play|Change the doping and the oxide",
    "say|Explain why the two C-V curves differ.",
    "say|Explain the shape of the C-V curve of a "
  ],
  "3.4": [
    "play|Gate and drain together",
    "check|The gate lowers the source barrier by $0",
    "eq|Charge in the channel",
    "check|$C_{ox} = 3.45\\times10^{-7}\\ \\text{F/cm}",
    "say|Explain why no current flows from source",
    "say|Explain how the gate voltage turns the c"
  ],
  "3.5": [
    "check|The electron current is $J_n = e\\mu_n n\\",
    "play|Squeeze the drain end",
    "play|What each term does",
    "see|Small $V_{DS}$: a resistor set by the ga",
    "check|Is the triode equation valid for $V_{GS}",
    "draw|Draw an nMOS cross-section with $V_{GS} ",
    "say|Explain why the inversion layer is thinn",
    "say|Put the derivation of the MOSFET drain c"
  ],
  "3.6": [
    "say|The pinched-off region has no free elect",
    "check|Beyond pinch-off you raise $V_{DS}$ by 1",
    "play|Drive the MOSFET",
    "see|Real curves tilt up",
    "eq|Saturation current with channel length m",
    "see|Output and transfer characteristics",
    "check|An nMOS is in saturation. What does $I_{",
    "draw|Draw the family of output characteristic"
  ],
  "3.7": [
    "check|Which MOSFET conducts with $V_{GS} = 0$?",
    "play|Pick a type, move the gate",
    "see|CMOS: an nMOS and a pMOS on one chip",
    "play|Flip the input",
    "say|Explain how a CMOS inverter works, and w",
    "check|When does a CMOS inverter draw most of i"
  ],
  "3.8": [
    "play|Slide the bias point",
    "eq|Output resistance",
    "eq|Gate capacitances",
    "see|The equivalent circuit",
    "draw|Draw the small-signal equivalent circuit",
    "draw|Sketch a MOSFET transfer curve in satura",
    "say|What does the transconductance tell you,",
    "check|At low frequency, what happens to $C_{gs"
  ],
  "3.9": [
    "check|In an nMOS, what does the gate control?",
    "check|MOS capacitor on p-type Si. Which gate v",
    "check|On this high-frequency C-V curve, why is",
    "check|The MOSFET channel current is:",
    "check|Why is the channel thinner at the drain ",
    "check|What is the sign of $V_{th}$ for an n-ch",
    "check|$g_m$ is the slope of which curve?",
    "say|Explain in a few sentences how a MOSFET "
  ],
  "4.1": [
    "see|Three words, three ideas",
    "check|Which layer of an $n^+pn$ transistor has",
    "see|What it looks like on a chip",
    "check|Which transistor is this?",
    "see|BJT beside MOSFET",
    "say|Find the two main differences between th",
    "play|Carrier flow or current?",
    "say|Explain how the base controls a BJT, and"
  ],
  "4.2": [
    "see|A reverse biased junction leaks a tiny c",
    "check|You double the reverse voltage across a ",
    "see|Supply more minority carriers and the cu",
    "say|Why does shining light on a reverse bias",
    "check|A $p^+n$ diode: $N_A = 10^{18}$ and $N_D",
    "play|Inject, then make the base thick",
    "draw|Draw a $p^+np$ structure in forward acti",
    "say|Explain why two pn junctions, one forwar",
    "check|Swap every letter: in an $n^+pn$ transis"
  ],
  "4.3": [
    "check|npn transistor. The base is grounded. Yo",
    "see|Trace one electron",
    "play|Bias the two junctions",
    "check|Now a **pnp** transistor in forward acti",
    "draw|Swap every letter: draw a $p^+np$ transi",
    "say|Using the band diagram, explain why a la",
    "say|Explain why a BJT is off in cut-off."
  ],
  "4.4": [
    "check|An $n^+pn$ transistor: $N_{DE} = 10^{18}",
    "check|$N_{AB} = 10^{16}\\ \\text{cm}^{-3}$ and $",
    "say|Explain why the minority carrier concent",
    "play|Move the two junction voltages",
    "say|Explain why the collector current in for",
    "check|A **pnp** transistor in forward active m"
  ],
  "4.5": [
    "say|The collector current in a bipolar trans",
    "say|Explain where the base current of a pnp ",
    "play|Bias and base width set the currents",
    "draw|Draw the minority carrier profile of a p",
    "check|In an npn BJT, which slope sets $I_C$?",
    "text|One more name: emitter efficiency"
  ],
  "4.6": [
    "play|Tune the doping and the base",
    "say|How can the current gain of a short-base",
    "see|Run it backwards and the gain collapses",
    "say|Using BJT performance parameters, explai",
    "draw|Draw the minority carrier profile of an ",
    "check|A BJT has $\\gamma = 0.98$. What is $\\bet"
  ],
  "4.7": [
    "check|In the common emitter connection, what i",
    "play|Slide down into saturation",
    "see|Same word, opposite place",
    "check|A circuit needs the output current to st",
    "say|Explain why the collector current falls ",
    "see|Real BJTs: the base gets shorter",
    "say|Explain why the collector current of a r",
    "draw|Draw the minority carrier profile in the"
  ],
  "4.8": [
    "play|Move the bias point",
    "check|A BJT has $\\beta = 100$ and is biased at",
    "draw|Sketch $I_C$ against $V_{BE}$ and show $",
    "say|Explain why the input resistance of a BJ",
    "see|MOSFET and BJT side by side",
    "check|Which statement is true?",
    "say|Where does the output resistance $r_{ce}"
  ],
  "4.9": [
    "check|Which npn BJT gives a large current gain",
    "say|Why does a BJT need two junctions, and w",
    "check|In a short-base npn in forward active mo",
    "check|You want to double $\\beta$ of a short-ba",
    "check|A BJT is in saturation. Which is true?",
    "say|Give the job of the emitter, the base an",
    "see|One rule, three devices: the barrier",
    "check|An npn is in forward active mode with $V",
    "say|Compare how the current is carried throu",
    "check|Which device is controlled by a voltage "
  ],
  "2.1": [
    "play|Touch them: who gives electrons to whom?",
    "draw|Two separate materials have filled and e",
    "check|n-Si with $\\phi_n = 4.17$ eV touches p-S",
    "play|Change the doping, then touch",
    "say|Explain why the Fermi level is constant ",
    "say|Explain why the energy bands bend when n"
  ],
  "2.2": [
    "check|A metal with $\\phi_m < \\phi_s$ touches *",
    "play|Build a contact",
    "check|What type of contact does this metal on ",
    "say|What would happen to the current-voltage"
  ],
  "2.3": [
    "check|In the depletion region, what is the fix",
    "play|Dope it and watch the barrier",
    "draw|Draw the pn junction at zero bias as two",
    "say|Explain how the depletion region and the",
    "say|What does the built-in voltage $V_0$ mea"
  ],
  "2.4": [
    "check|A pn diode is **reverse** biased. Where ",
    "play|Turn the voltage",
    "say|Why is the current in a reverse biased p",
    "say|Explain why a large current flows when a"
  ],
  "2.5": [
    "check|A diode has $N_A = 10^{15}\\ \\text{cm}^{-",
    "play|Slide the bias",
    "say|Explain what happens to the minority car",
    "say|Why is the minority carrier profile a st"
  ],
  "2.6": [
    "check|In the p region, minority electrons diff",
    "play|Move along the curve",
    "say|Why is the electron current larger than ",
    "draw|Draw the minority carrier lines of a sho",
    "say|Explain why the diode current grows expo"
  ],
  "2.7": [
    "check|On the n side of the depletion region $\\",
    "play|Change the doping and the bias",
    "draw|Draw a pn bar at zero, forward and rever",
    "say|Explain how the depletion region forms, "
  ],
  "2.8": [
    "play|Slide the bias point",
    "check|Which capacitance matters most in **reve",
    "see|The small-signal equivalent circuit",
    "draw|Draw the small-signal equivalent circuit",
    "say|Explain where the two capacitances of a ",
    "see|LED: forward bias, recombination makes l",
    "see|Solar cell: light makes pairs, the field",
    "see|Rectification",
    "draw|Draw the band diagram of an LED in forwa",
    "say|Compare how an LED and a solar cell work"
  ],
  "2.9": [
    "check|You must draw the band diagram of an n-p",
    "check|A pn junction has $N_A = N_D = 10^{17}\\ ",
    "check|A metal with $\\phi_m > \\phi_{Si}$ is put",
    "check|You apply a forward bias $V$. Which side",
    "check|The forward bias goes up by 0.12 V. By h",
    "check|In a short forward-biased diode, what is",
    "say|Explain why the current of a pn diode is",
    "check|A diode has $N_A = 10^{18}$ and $N_D = 1",
    "check|In the depletion region, where is the el",
    "check|A diode is forward biased at $I_D = 2.6\\",
    "check|You make the reverse bias bigger. What h"
  ]
};
