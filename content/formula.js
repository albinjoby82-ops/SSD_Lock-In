/* Formula sheet page: exactly what the exam gives you (reader 1.8 and 1.9), then what you must learn. */
(function () {
  var GIVEN = [
    ['f(E)=\\dfrac{1}{1+\\exp\\!\\left(\\dfrac{E-E_F}{kT}\\right)}', 'Fermi distribution: chance that a state at energy $E$ is full', '1'],
    ['n_i=\\sqrt{N_V N_C}\\,\\exp\\!\\left(\\dfrac{-E_G}{2kT}\\right)', 'Intrinsic carrier concentration', '1'],
    ['n=N_C\\,e^{-(E_C-E_F)/kT}', 'Electron concentration from where $E_F$ sits', '1'],
    ['p=N_V\\,e^{-(E_F-E_V)/kT}', 'Hole concentration from where $E_F$ sits', '1'],
    ['\\dfrac{d\\mathcal{E}}{dx}=\\dfrac{\\rho(x)}{\\varepsilon}', 'Poisson equation in one dimension: charge gives field', '2'],
    ['J_n=e\\mu_n n\\,\\mathcal{E}+eD_n\\dfrac{dn}{dx}', 'Electron current: drift + diffusion', '1'],
    ['J_p=e\\mu_p p\\,\\mathcal{E}-eD_p\\dfrac{dp}{dx}', 'Hole current: drift + diffusion', '1'],
    ['D=\\dfrac{kT}{e}\\,\\mu', 'Einstein relation: links diffusion to mobility', '1'],
    ['V_{bi}=\\dfrac{kT}{e}\\ln\\!\\left(\\dfrac{N_A N_D}{n_i^{2}}\\right)', 'Built-in voltage of a pn junction ($V_0$)', '2'],
    ['c=c_0\\exp\\!\\left(\\dfrac{eV}{kT}\\right)', 'Minority carrier injection under bias $V$. $c$ is $p_n$ or $n_p$, $c_0$ is its value with no bias', '2'],
    ['J_n=\\dfrac{eD_n n_{p0}}{L_n}\\left(e^{eV/kT}-1\\right)', 'Electron current density in a pn junction with length $L_n$', '2'],
    ['J_p=\\dfrac{eD_p p_{n0}}{L_p}\\left(e^{eV/kT}-1\\right)', 'Hole current density in a pn junction with length $L_p$', '2'],
    ['w_n(V)=\\left[\\dfrac{2\\varepsilon(V_{bi}-V)N_A}{e(N_A+N_D)N_D}\\right]^{1/2}', 'Depletion width on the n side under bias $V$', '2'],
    ['w_p(V)=\\left[\\dfrac{2\\varepsilon(V_{bi}-V)N_D}{e(N_A+N_D)N_A}\\right]^{1/2}', 'Depletion width on the p side under bias $V$', '2'],
    ['I_{DS}=\\dfrac{\\mu C_{ox}W}{L}\\left((V_{GS}-V_{th})V_{DS}-\\dfrac{V_{DS}^{2}}{2}\\right)', 'MOSFET current (triode region)', '3'],
    ['W_{depl}^{max}=2\\left[\\dfrac{\\varepsilon kT\\ln\\!\\left(N_{substrate}/n_i\\right)}{e^{2}N_{substrate}}\\right]^{1/2}', 'Maximum depletion width under a MOS gate (at threshold)', '3']
  ];
  var CONST = [
    ['\\varepsilon_0=8.85\\times10^{-12}\\ \\text{F/m}', 'permittivity of free space'],
    ['n_i=1.45\\times10^{10}\\ \\text{cm}^{-3}', 'intrinsic carrier concentration of Si at 300 K'],
    ['\\varepsilon_{Si}=11', 'dielectric constant of Si'], ['\\varepsilon_{ox}=4', 'dielectric constant of SiO$_2$'],
    ['V_T=kT/e=0.026\\ \\text{V}', 'thermal voltage at 300 K'], ['e=1.6\\times10^{-19}\\ \\text{C}', 'charge of an electron'],
    ['E_G=1.12\\ \\text{eV}', 'bandgap of Si at 300 K'], ['N_C=3.2\\times10^{19}\\ \\text{cm}^{-3}', 'effective density of states, conduction band'],
    ['N_V=1.8\\times10^{19}\\ \\text{cm}^{-3}', 'effective density of states, valence band'], ['h=6.63\\times10^{-34}\\ \\text{Js}', 'Planck constant'],
    ['\\mu_0=4\\pi\\times10^{-7}\\ \\text{H/m}', 'permeability of free space']
  ];
  SSD.formula = function (page, api) {
    var h = api.h;
    page.appendChild(h('div', 'head', '<span class="sc">Formula sheet</span><span>What the exam gives you, and what it does not</span>'));
    page.appendChild(h('h1', '', 'Formula sheet'));
    page.appendChild(h('div', 'intro', api.md('The reader says this list of equations and constants **will be made available in the exams**.\n\nSo do not memorise these. Learn **what each one is for** and **when to use it**.\n\nA tutorial question can give its own values (for example $\\varepsilon_{Si}=11.8$). Always use the values in the question.')));
    page.appendChild(h('h3', '', 'Equations you are given'));
    page.appendChild(h('table', 'fs', GIVEN.map(function (r) { return '<tr><td>' + api.tex(r[0], true) + '</td><td>' + api.inl(r[1]) + ' <a href="#/s/' + r[2] + '">Stage ' + r[2] + '</a></td></tr>'; }).join('')));
    page.appendChild(h('h3', '', 'Constants you are given'));
    page.appendChild(h('table', 'fs', CONST.map(function (r) { return '<tr><td>' + api.tex(r[0], true) + '</td><td>' + api.inl(r[1]) + '</td></tr>'; }).join('')));
    page.appendChild(h('h3', '', 'Not on the sheet: learn these'));
    page.appendChild(h('div', 'intro', api.md('These come up in the lessons and are **not** given. Each one links back to the lesson that teaches it.')));
    var rows = '';
    Object.keys(SSD.lessons).sort(function (a, b) { var p = a.split('.'), q = b.split('.'); return (p[0] - q[0]) * 1000 + (p[1] - q[1]); }).forEach(function (id) {
      (SSD.lessons[id].cards || []).forEach(function (c) {
        if (c.t === 'eq' && !c.given) rows += '<tr><td>' + api.tex(c.tex, true) + '</td><td>' + api.inl(c.title || c.use || '') + ' <a href="#/l/' + id + '">Lesson ' + id + '</a></td></tr>';
      });
    });
    page.appendChild(h('table', 'fs', rows || '<tr><td>Loading lessons...</td><td></td></tr>'));
  };
})();
