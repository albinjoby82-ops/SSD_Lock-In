/* The four stages = the four chapters of EEEN20070. Lessons register themselves with SSD.lesson(). */
SSD.stage({ id: 1, title: 'Semiconductors', sub: 'Chapter 1 · slides 1 · reader 2 · tutorial 1', hours: '5 to 6 hours',
  one: 'Electrons, holes, doping, drift, diffusion and the energy band diagram.',
  blurb: 'This is the trunk of the whole module. Stages 2, 3 and 4 are this stage used again.\n\nFirst half: what the carriers are and how they move. Second half: the energy band diagram, which is the picture you draw in every exam question.' });
SSD.stage({ id: 2, title: 'Junctions and the pn diode', sub: 'Chapter 2 · slides 2 · reader 3 · tutorial 2', hours: '5 to 6 hours',
  one: 'Two materials touch. The Fermi level lines up. The bands bend.',
  blurb: 'Stage 1 again, but now two different materials touch.\n\nOne recipe draws every junction: metal on silicon, and p-type on n-type. Then a voltage changes the barrier, and the barrier sets the current.' });
SSD.stage({ id: 3, title: 'The MOSFET', sub: 'Chapter 3 · slides 3 · reader 4 · tutorial 3', hours: '4 hours',
  one: 'A gate bends the bands and switches a channel on.',
  blurb: 'A capacitor on top of silicon. The gate voltage bends the bands at the surface until the surface flips type. That flipped layer is the channel.\n\nThe current in the channel is drift of majority carriers, from Stage 1.' });
SSD.stage({ id: 4, title: 'The BJT', sub: 'Chapter 4 · slides 4 · reader 5 · tutorial 4', hours: '3 hours',
  one: 'Two pn junctions back to back, sharing a thin base.',
  blurb: 'Two Stage 2 diodes sharing a thin middle layer. One junction injects minority carriers. The other collects them.\n\nEvery current is a slope of a minority carrier line, exactly like the short diode.' });
