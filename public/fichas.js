/* Opo ATC · Esquemas para memorizar (fichas pasadas a dibujo digital).
   Todo lo marcado con la clase «d» es un dato que se puede tapar en el modo «Tapar datos». */
(function () {
'use strict';
const d = (t, c = '') => `<b class="d ${c}">${t}</b>`;                 // dato (se tapa)
const m = (t, c) => `<mark class="hl ${c}">${t}</mark>`;               // subrayador (no se tapa)
const md = (t, c) => `<b class="d hl ${c}">${t}</b>`;                  // dato subrayado
const T = (t) => `<div class="fxt">${t}</div>`;                         // título de la ficha
// texto SVG: s = dato (se tapa)
const st = (x, y, t, o = {}) => `<text x="${x}" y="${y}" class="${o.d ? 'd ' : ''}${o.c || ''}" text-anchor="${o.a || 'middle'}" font-size="${o.fs || 11}"${o.w ? ` font-weight="${o.w}"` : ''}${o.r ? ` transform="rotate(${o.r} ${x} ${y})"` : ''}>${t}</text>`;
const hlr = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" class="hlr ${c}"/>`;

const F = [];

/* 1 · ILS */
const ilsCol = (head, rows) => `<div class="ilsc"><div class="ilsh">${m(head, 'p')}</div>
  ${rows.map(([cat, col, val, note, big]) => `<div class="ilsr"><div class="ilsl ${big ? 'big' : ''}">${cat}</div>
    <div class="ilsline"><i class="${col}"></i><span class="ilsv">${val ? d(val) : ''}</span>${note ? `<span class="ilsn">${d(note)}</span>` : ''}</div></div>`).join('')}</div>`;
F.push({ id: 'ils', t: 'ILS: categorías (RVR y DH)', html: `${T('ILS')}
  <div class="ils">${ilsCol('RVR', [['CAT 1', 't', '550 m', '¡incluido! (CAT 1)', 1], ['CAT 2', 'g', '300 m', '', 1], ['CAT 3A', 'o', '175 m'], ['CAT 3B', 'o', '50 m'], ['CAT 3C', 'o', '0 m']])}
  ${ilsCol('DH', [['CAT 1', 't', '60 m / 200 ft', '¡incluido! (CAT 1)', 1], ['CAT 2', 'g', '30 m / 100 ft', '', 1], ['CAT 3A', 'o', ''], ['CAT 3B', 'o', ''], ['CAT 3C', 'o', '0 m / ft']])}</div>` });

/* 2 · Nubes */
const nrow = (grp, c, est, clouds, alt) => `<tr class="nb-${c}"><th>${m(grp, c)}</th><td class="est">${est ? d(est) : ''}</td>
  <td>${clouds.map(([ab, n]) => `<div>${d('(' + ab + ')')} ${md(n, c)}</div>`).join('')}</td>
  ${alt ? alt.map(a => `<td class="alt">${md(a, c)}</td>`).join('') : '<td class="hatch"></td><td class="hatch"></td><td class="hatch"></td>'}</tr>`;
F.push({ id: 'nubes', t: 'Nubes: grupos y alturas', html: `${T('Nubes')}
  <div class="fxs"><table class="nbt"><thead><tr><th></th><th></th><th></th><th>Polar</th><th>Templada</th><th>Tropical</th></tr></thead><tbody>
  ${nrow('ALTAS', 'p', 'cristales de hielo', [['CI', 'cirros'], ['CS', 'cirrostratos'], ['CC', 'cirrocúmulos']], ['3-8 km', '5-13 km', '6-18 km'])}
  ${nrow('MEDIAS', 't', 'gotas agua subfundida', [['AC', 'altocúmulos'], ['AS', 'altostratos'], ['NS', 'nimboestratos']], ['2-4 km', '2-7 km', '2-8 km'])}
  ${nrow('BAJAS', 'g', 'agua líquida', [['SC', 'estratocúmulos'], ['ST', 'estratos']], ['0-2 km', '0-2 km', '0-2 km'])}
  ${nrow('DES. VERT.', 'o', '', [['CB', 'cumulonimbos'], ['CU', 'cúmulos']])}
  </tbody></table></div>` });

/* 3 · Nivel de nubosidad */
const okta = (code, c, a, b) => `<div class="nvr"><span class="nvc">${m(code, c)}</span>${md(a, c)}${b ? ` <span class="arr">→</span> ${md(b, c)}` : ''}</div>`;
F.push({ id: 'nubosidad', t: 'Nivel de nubosidad (octas, NSC, CAVOK)', html: `${T('Nivel de nubosidad')}
  <div class="nv">${okta('OVC', 'o', '8/8')}${okta('BKN', 'p', '5/8', '7/8')}${okta('SCT', 't', '3/8', '4/8')}${okta('FEW', 'g', '1/8', '2/8')}</div>
  <div class="kv"><span class="box">NSC</span><span>${d('No Significant Clouds')}</span></div>
  <div class="kv"><span class="box">CAVOK</span><span>${d('Ceiling And Visibility OK')}<br>${d('(+10 km visibilidad)')}</span></div>
  <div class="kv"><span>${m('Techo nubes', 'g')}</span><span>${d('Base de las nubes que cubren más de la mitad del cielo, la más baja (&lt; 20.000 ft)')}</span></div>
  <div class="kv"><span>${m('Nube de importancia', 'g')}</span><span>${d('Altura de la base &lt; 5.000 ft (1.500 m)')}<br>${d('o &lt; altitud mínima del sector más alta')}<br>${d('o CU / CB')}</span></div>` });

/* 4 · Meteorología · Anexo 3 OACI */
const cn = (n, c) => `<span class="cnum hl ${c}">${d(n)}</span>`;
F.push({ id: 'anexo3', t: 'Meteorología · Anexo 3 OACI (centros)', html: `${T('Meteorología <span class="arr">→</span> ' + m('Anexo 3 OACI', 'o'))}
  <div class="ctr">${cn('2', 'g')}<b class="ac">WAFC</b><span>${d('(Londres + Washington)')}</span></div>
  <div class="sep"></div>
  <div class="ctr">${cn('9', 'p')}<b class="ac">VAAC</b><span>${d('(cenizas volcánicas)')}</span></div>
  <div class="ctr">${cn('7', 'p')}<b class="ac">TCAC</b><span>${d('(viento)')}</span></div>
  <div class="ctr">${cn('8', 'p')}<b class="ac">CMRE</b><span>${d('(radiactividad)')}</span></div>
  <div class="sep"></div>
  <div class="ctr">${cn('5', 't')}<b class="ac">OFI. MET.</b><span class="brace">${['Madrid', 'Valencia', 'Sevilla', 'Gran Canaria', 'Santander'].map(x => d(x)).join('')}</span></div>
  <div class="note">↳ ${d('2 son de AEMET')}</div>` });

/* 5 · Mensajes AFTN */
F.push({ id: 'aftn', t: 'Mensajes AFTN (prioridades)', html: `${T('Mensajes <span class="box">AFTN</span>')}
  <table class="aftn"><thead><tr><th>Nombre</th><th>Prioridad</th><th>Tipo</th></tr></thead><tbody>
  <tr><td>${m('SS', 'o')}</td><td>${d('1.º')}</td><td>${md('Socorro', 'o')}</td></tr>
  <tr class="g1"><td>${m('DD', 'p')}</td><td>${d('2.º')}</td><td>${md('Urgencia', 'p')}</td></tr>
  <tr class="g1b"><td>${m('FF', 'p')}</td><td>${d('2.º')}</td><td>${md('Interés inmediato', 'p')}</td></tr>
  <tr class="g1"><td>${m('GG', 'g')}</td><td>${d('3.º')}</td><td>${md('Pronósticos, info, observaciones…', 'g')}</td></tr>
  <tr class="g1b"><td>${m('KK', 'g')}</td><td>${d('3.º')}</td><td>${md('Administrativos', 'g')}</td></tr></tbody></table>` });

/* 6 · Circulación general atmosférica */
{
  const cx = 200, cy = 205, R = 140, y = lat => Math.round(cy - R * Math.sin(lat * Math.PI / 180));
  const band = (y1, y2, side = -1) => { // «rodillo» de la célula, por fuera del globo (izquierda)
    const x1 = cx - Math.sqrt(R * R - (y1 - cy) ** 2), x2 = cx - Math.sqrt(R * R - (y2 - cy) ** 2), bx = Math.min(x1, x2) - 22;
    return `<path d="M${x1} ${y1} Q${bx} ${(y1 + y2) / 2} ${x2} ${y2}" class="roll"/>`; };
  const lab = (yy, t, c, fs = 10, dd = true) => { const w = t.length * fs * 0.58; return `${c ? hlr(cx - w / 2 - 3, yy - fs, w + 6, fs + 4, c) : ''}${st(cx, yy, t, { d: dd, fs, w: c ? 700 : 500 })}`; };
  const deg = (yy, t, c) => `${hlr(cx + Math.sqrt(R * R - (yy - cy) ** 2) + 6, yy - 10, 30, 15, c)}${st(cx + Math.sqrt(R * R - (yy - cy) ** 2) + 21, yy + 1, t, { d: 1, fs: 11, w: 700 })}`;
  const svg = `<svg viewBox="0 36 400 345" class="fxsvg">
    <defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" class="hl-line"/></pattern></defs>
    ${band(y(90) + 2, y(60))}${band(y(60), y(30))}${band(y(30), y(0))}${band(y(0), y(-30))}${band(y(-30), y(-60))}${band(y(-60), y(-90) - 2)}
    <circle cx="${cx}" cy="${cy}" r="${R}" class="globe"/>
    ${[60, 30, 0, -30, -60].map(l => `<line x1="${cx - Math.sqrt(R * R - (y(l) - cy) ** 2)}" y1="${y(l)}" x2="${cx + Math.sqrt(R * R - (y(l) - cy) ** 2)}" y2="${y(l)}" class="lat"/>`).join('')}
    ${lab(cy - R - 6, 'C. POLAR', 'o')}${lab(y(60) + 12, 'z. baja pres. subpolar', '', 8)}
    ${lab(y(45) + 2, 'C. FERREL', 'p')}${lab(y(30) + 12, 'zona alta pres. subtropical', '', 8)}
    ${lab(y(15) + 2, 'CÉLULA HADLEY', 'g', 13)}${lab(y(0) + 12, 'zona baja pres. · vaguada ecuatorial', '', 8)}
    ${lab(y(-15) + 4, 'CÉLULA HADLEY', 'g', 13)}${lab(y(-30) + 12, 'zona alta pres. subtropical', '', 8)}
    ${lab(y(-42), 'C. FERREL', 'p')}${lab(y(-60) - 5, 'z. baja pres. subpolar', '', 8)}
    ${lab(cy + R + 16, 'C. POLAR', 'o')}
    ${deg(y(60), '60°', 'o')}${deg(y(30), '30°', 'p')}${deg(y(0), '0°', 'g')}${deg(y(-30), '30°', 'p')}${deg(y(-60), '60°', 'o')}
    ${st(28, y(48), 'Vientos oeste', { d: 1, fs: 10, r: -60 })}${st(26, cy, 'Vientos alisios', { d: 1, fs: 10, r: -90 })}${st(28, y(-48), 'Vientos oeste', { d: 1, fs: 10, r: -60 })}
  </svg>`;
  const spiral = (cw, c) => { let p = ''; for (let a = 0; a < 6 * Math.PI; a += 0.2) { const r = 1.5 + a * 1.35, x = 30 + r * Math.cos(cw ? a : -a), yy = 30 + r * Math.sin(cw ? a : -a); p += (p ? 'L' : 'M') + x.toFixed(1) + ' ' + yy.toFixed(1); } return `<svg viewBox="0 0 60 60" class="spi ${c}"><path d="${p}"/></svg>`; };
  F.push({ id: 'circulacion', t: 'Circulación general atmosférica y Coriolis', html: `${T('Circulación general atmosférica')}${svg}
    <div class="cor"><div class="cort">Coriolis</div><div class="corc">${spiral(true, 't')}<div>Norte</div>${md('Desvía a la dcha. (fachas)', 't')}</div><div class="corc">${spiral(false, 'p')}<div>Sur</div>${md('Desvía a la izq. (rojos)', 'p')}</div></div>` });
}

/* 7 · Frentes */
const cb = `<svg viewBox="0 0 90 70" class="mini"><path d="M20 12 Q45 2 75 10 L68 14 Q60 12 58 20 Q66 26 58 34 Q64 44 52 48 L30 48 Q20 44 26 36 Q18 28 26 22 Q22 16 30 14 Z" class="cloud"/><path d="M34 52 l-3 7 M44 52 l-3 7 M54 52 l-3 7" class="rain"/></svg>`;
const ns = `<svg viewBox="0 0 120 50" class="mini"><path d="M10 28 Q14 18 26 20 Q32 8 48 12 Q58 4 72 12 Q86 8 92 20 Q106 20 110 28 Z" class="cloud"/><path d="M30 34 l-2 5 M42 34 l-2 5 M54 34 l-2 5 M66 34 l-2 5 M78 34 l-2 5 M90 34 l-2 5" class="rain"/></svg>`;
const ac = `<svg viewBox="0 0 120 40" class="mini"><g class="cloud"><ellipse cx="20" cy="22" rx="10" ry="6"/><ellipse cx="44" cy="16" rx="12" ry="7"/><ellipse cx="70" cy="24" rx="11" ry="6"/><ellipse cx="96" cy="15" rx="10" ry="6"/></g></svg>`;
F.push({ id: 'frentes', t: 'Frentes', html: `${T('Frentes')}
  <div class="frh"><span class="box g">Ocluido</span><span>${d('El frente frío alcanza al cálido o viceversa')}</span></div>
  <div class="fr"><div class="frh"><span class="box t">Frío</span><span>${d('(el frío desplaza al cálido)')}</span></div>
    <div class="frb"><ul><li>${md('Cumulonimbos', 't')} ${d('(desarrollo vert.)')}</li><li>${md('Precipitaciones', 't')}</li></ul>${cb}</div></div>
  <div class="fr"><div class="frh"><span class="box p">Cálido</span><span>${d('(el caliente desplaza al frío)')}</span></div>
    <div class="frb"><ul><li>${md('Nimboestratos', 'p')}</li><li>${md('Precipitaciones', 'p')}</li></ul>${ns}</div></div>
  <div class="fr"><div class="frh"><span class="box o">Estacionario</span><span>${d('(no hay desplazamiento)')}</span></div>
    <div class="frb"><ul><li>${md('Altocúmulos', 'o')}</li><li>${md('Precip. prolongadas', 'o')}</li><li>${md('Viento sopla hacia el frente y en sentidos opuestos', 'o')}</li></ul>${ac}</div></div>` });

/* 8 · Capas de la atmósfera */
{
  const W = 450, layers = [[40, 'EXOSFERA'], [118, 'TERMOSFERA'], [212, 'MESOSFERA'], [306, 'ESTRATOSFERA'], [404, 'TROPOSFERA']];
  const pause = (yy, name, temp, km, kmc) => `<rect x="62" y="${yy - 9}" width="292" height="18" fill="url(#hatchL)" class="pause"/>
    <line x1="62" y1="${yy - 9}" x2="354" y2="${yy - 9}" class="pl"/><line x1="62" y1="${yy + 9}" x2="354" y2="${yy + 9}" class="pl"/>
    ${st(208, yy + 4, name, { d: 1, fs: 10, w: 600 })}
    <circle cx="36" cy="${yy}" r="22" class="tc ${kmc || ''}"/>${st(36, yy + 4, temp, { d: 1, fs: 11, w: 700 })}
    ${km ? st(364, yy + 4, km, { d: 1, fs: 11, w: 700, a: 'start' }) : ''}`;
  const svg = `<svg viewBox="0 0 ${W} 520" class="fxsvg">
    <defs><pattern id="hatchL" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-40)"><line x1="0" y1="0" x2="0" y2="7" class="hl-line"/></pattern></defs>
    <path d="M10 14 H390" class="dash"/>
    ${layers.map(([yy, n]) => st(208, yy, n, { fs: 14, w: 600 })).join('')}
    ${pause(78, 'TERMOPAUSA', '1.100°', '500 km', 'r')}${pause(170, 'MESOPAUSA', '-95°', '80 km')}${pause(262, 'ESTRATOPAUSA', '-5°', '50 km', 'r')}${pause(356, 'TROPOPAUSA', '-56,5°', '')}${st(364, 342, '18 km', { d: 1, fs: 11, w: 700, a: 'start' })}${st(364, 360, '12 km', { d: 1, fs: 11, w: 700, a: 'start' })}${st(364, 378, '8 km', { d: 1, fs: 11, w: 700, a: 'start' })}
    <path d="M36 452 V380 M36 334 V286 M36 240 V194 M36 148 V102" class="arrow"/>
    ${st(300, 300, '↗ 20/30 km', { d: 1, fs: 10, a: 'start' })}
    <path d="M26 395 q8 -10 18 0 q8 -8 16 0 q6 6 -2 10 h-30 q-8 -4 -2 -10z M290 398 q6 -12 18 -4 q10 -8 18 2 q8 2 2 10 h-36 q-6 -4 -2 -8z" class="cl"/>
    <path d="M20 500 L70 470 L95 482 L130 466 L170 486 L215 476 L262 440 L285 456 L312 420 L345 470 L385 488 L385 515 L20 515 Z" fill="url(#hatchL)" class="mount"/>
    <path d="M110 470 v-14 M104 460 q6 -14 12 0 z" class="tree"/>
  </svg>`;
  F.push({ id: 'capas', t: 'Capas de la atmósfera', html: `${T('Capas de la atmósfera')}${svg}
    <div class="note">Temperaturas en °C a la izquierda · altitudes a la derecha</div>` });
}

/* 9 · Esfera terrestre */
const orb = `<svg viewBox="0 0 300 120" class="fxsvg" style="max-width:420px">
  <ellipse cx="150" cy="60" rx="135" ry="34" class="orbit"/>
  <g class="sun">${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<line x1="${70 + 30 * Math.cos(a)}" y1="${60 + 30 * Math.sin(a)}" x2="${70 + 40 * Math.cos(a)}" y2="${60 + 40 * Math.sin(a)}"/>`; }).join('')}<circle cx="70" cy="60" r="24"/></g>
  <circle cx="22" cy="60" r="9" class="earth"/><circle cx="283" cy="60" r="7" class="earth"/></svg>`;
F.push({ id: 'esfera', t: 'Esfera terrestre y órbita', html: `${T('Esfera terrestre')}
  <div class="kvs"><div>${m('Radio', 'o')}</div><div>${md('6.371 km', 'o')}</div>
  <div>${m('Perímetro', 'g')}</div><div>${md('40.076 km', 'g')}</div>
  <div>${m('Superficie', 't')}</div><div>${md('510·10<sup>6</sup> km²', 't')}</div>
  <div>Rotación</div><div>${md('23 h', 'p')} ${md('56 min', 'p')} ${md('4 s', 'p')}</div>
  <div>Eclíptica</div><div>→ es una ${d('<u>ELIPSE</u>')}</div></div>
  ${orb}
  <div class="peri"><div>${m('Perihelio', 'o')}<br>${d('4 de enero')}</div><div style="text-align:right">${m('Afelio', 'g')}<br>${d('4 de julio')}<br><span class="small">${d('Ⓐfelio → Ⓐlejado · 4 julio → Ⓐmérica')}</span></div></div>` });

/* 10 · Fórmulas */
F.push({ id: 'formulas', t: 'Fórmulas de meteorología', html: `${T('<span class="box">Fórmulas</span> Meteorología')}
  <div class="kvs f"><div>Presión</div><div>${d('P = F / S')}</div>
  <div>P. hidrostática</div><div>${d('P = ρ · g · h')}</div>
  <div>Densidad</div><div>${d('ρ = m / V')}</div>
  <div>Gases ideales</div><div>${d('P = d · R · T')} <span class="small">${d('(R → de gases ideales)')}</span></div></div>
  <div class="eqs"><div>${m('1 atm', 'o')} = ${md('1013,25 hPa', 'o')} = ${md('760 mmHg', 'o')}</div>
  <div>${m('0 °C', 't')} = ${md('273,15 K', 't')} = ${md('32 °F', 't')}</div>
  <div>${m('100 °C', 'g')} = ${md('373,15 K', 'g')} = ${md('212 °F', 'g')}</div></div>` });

/* 11 · Proyecciones */
const lambert = `<svg viewBox="0 0 300 120" class="mini" style="width:300px">
  <path d="M70 20 L70 108 Q120 120 160 104 L200 20 Z" class="cone"/><path d="M70 20 A90 90 0 0 1 200 20" class="arcp"/>
  <path d="M70 52 Q130 70 186 52 M70 82 Q130 102 172 84" class="par"/>
  ${st(36, 56, 'Secante →', { d: 1, fs: 10 })}${st(206, 50, 'paralelos', { d: 1, fs: 10, a: 'start' })}${st(206, 62, 'estándar', { d: 1, fs: 10, a: 'start' })}</svg>`;
F.push({ id: 'proyecciones', t: 'Proyecciones (clasificación)', html: `${T('Proyecciones')}
  <ul class="tree">
    <li>${m('PURAS', 'g')}<ul>
      <li>${md('Según POV', 'o')}<ul><li>${d('Ortográficas')}</li><li>${d('Escenográficas')}</li><li>${d('Estereográficas')}</li><li>${d('Gnomónicas')}</li></ul></li>
      <li>${md('Según plano', 'o')}<ul><li>${d('Polares')}</li><li>${d('Ecuatoriales')}</li><li>${d('Horizontales')}</li></ul></li></ul></li>
    <li>${m('POR DESARROLLO', 'p')}<ul>
      <li>${md('Cónicas', 't')}<ul><li>${d('Directas')}</li><li>${d('Transversales')}</li><li>${d('Oblicuas')}</li></ul></li>
      <li>${md('Cilíndricas', 't')}<ul><li>${d('Directas')}</li><li>${d('Transversales')}</li><li>${d('Oblicuas')}</li></ul></li></ul></li>
    <li>${m('MODIFICADAS', 'v')}<ul><li>${d('Cónica de Lambert')}</li></ul></li>
  </ul>
  <div class="lam">${lambert}<ul><li>${d('Secante')}</li><li>${d('−50 % distorsiones')}</li><li>${d('Mide rumbos y distancias con precisión')}</li></ul></div>` });

/* 12 · Proyecciones según magnitud */
F.push({ id: 'magnitud', t: 'Proyecciones según la magnitud que conservan', html: `${T('Proyecciones según tipo de magnitud geométrica')}
  <div class="kvs two"><div class="hd">Nombre</div><div class="hd">Conservan</div>
  <div>${m('Conformes', 'g')}</div><div>→ ${md('Ángulo', 'g')}</div>
  <div>${m('Equivalentes', 't')}</div><div>→ ${md('Proporción', 't')}</div>
  <div>${m('Equidistantes', 'p')}</div><div>→ ${md('Distancias', 'p')}</div>
  <div>${m('Afilácticas', 'o')}</div><div>→ ${md('Ninguna', 'o')}</div></div>` });

/* 13 · Fases del sueño */
const fase = (n, name, c, items) => `<div class="fase"><span class="fn ${c}">${n}</span><div>${m(name, c)}<ul>${items.map(i => `<li>${d(i)}</li>`).join('')}</ul></div></div>`;
F.push({ id: 'sueno', t: 'Fases del sueño', html: `${T('Fases del sueño')}
  ${fase(1, 'Ligero', 't', ['Estímulos aud. y tact.', 'Mov. oculares lentos', 'Poco reparador'])}
  ${fase(2, 'Desconexión entorno', 'g', ['50 % tiempo', 'No mov. oculares', 'Parcialmente reparador'])}
  ${fase(3, 'Profundo', 'o', ['Delta', 'No sueños'])}
  ${fase(4, 'Más profundo', 'p', ['Rep. física y psíquica', 'Sueños solo imágenes'])}
  ${fase(5, 'REM', 't', ['Sueños con hilo argumental'])}` });

/* 14 · Aire · ISA · radiación */
F.push({ id: 'isa', t: 'Composición del aire, atmósfera ISA y radiación', html: `
  <div class="air"><div>${m('Aire seco', 'g')}</div><div class="apc">${d('78 %')}<small>${d('nitrógeno')}</small></div><div class="apc">${d('21 %')}<small>${d('oxígeno')}</small></div><div class="apc">${d('1 %')}<small>${d('otros')}</small></div></div>
  <div class="air"><div>${m('Aire real', 't')}</div><div class="apc wide">${d('0,2 % — 3 %')}<small>${d('vapor de agua')}</small></div></div>
  <div class="sep"></div>
  <div style="text-align:center"><span class="box t">Atmósfera ISA</span></div>
  <div class="isa"><div class="isal">Nivel del mar:</div><ul><li>${md('15 °C', 'p')}</li><li>${md('1013,25 hPa', 'p')}</li><li>${md('1,225 kg/m³', 'p')}</li></ul></div>
  <div class="grad"><div>↓ ${md('−2°', 'o')} cada ${md('1.000 ft', 'o')}</div><div>↓ ${md('−1 mb', 'g')} cada ${md('30 ft (9 m)', 'g')}</div></div>
  <div class="sep"></div>
  <div class="rad"><div class="radt">Radiación ☼ absorbida</div>
  <div class="radc"><div><b>${d('36 %')}</b><small>${d('nubes')}</small></div><div><b>${d('20 %')}</b><small>${d('gases atm.')}</small></div><div><b>${d('4 %')}</b><small>${d('reflejado sup. terrestre')}</small></div></div></div>` });

/* 15 · Cartas aeronáuticas OACI */
const cat = (name, c, groups) => `<div class="cart"><div class="carth">${m(name, c)} <span class="small">OACI</span></div>${groups.map(([g, items]) => `<div class="cartg"><span>${g}</span><ul>${items.map(i => `<li>${md(i, c)}</li>`).join('')}</ul></div>`).join('')}</div>`;
F.push({ id: 'cartas', t: 'Cartas y planos aeronáuticos OACI', html: `${T('Cartas aeronáuticas')}
  ${cat('Obligatorias', 'o', [['Planos', ['Obstáculos de aeródromo TIPO A', 'Aeródromo']], ['Cartas', ['Topográfica para APP de precisión', 'Navegación en ruta', 'APP por instrumentos', 'Aeronáutica mundial 1:1.000.000']]])}
  ${cat('Opcionales', 'g', [['Planos', ['Obstáculos de aeródromo TIPO B', 'Movimiento en tierra', 'Estacionamiento y atraque']], ['Cartas', ['Aeronáutica 1:500.000', 'Navegación aeronáutica a escala pequeña', 'Posición']]])}
  ${cat('Condicionales', 't', [['', ['Área', 'Salida normalizada', 'Llegada normalizada', 'Aproximación visual', 'Altitud mínima de vigilancia']]])}` });


/* 16 · Normativa: factores humanos, fatiga, PBN y cartas */
const nr = (doc, c, desc, sub) => `<div class="nr"><div>${m(doc, c)}</div><div>${desc}</div></div>${sub ? `<div class="nr sub"><div>↳ ${m(sub[0], c)}</div><div>${sub[1]}</div></div>` : ''}`;
F.push({ id: 'normativa', t: 'Normativa: FFHH, fatiga, PBN y cartas', html: `${T('Normativa')}
  ${nr('Doc 10151', 'y', d('FFHH (factores humanos)'))}
  ${nr('UE 2017/373', 'o', `${d('Sustancias psicoactivas')}<br>${d('Gestión de la fatiga')}`, ['Anexo IV', d('Requisitos FFHH')])}
  ${nr('Doc 9966/2016 OACI', 'y', d('Manual de enfoques de gestión de la fatiga'))}
  ${nr('UE 2015/1018', 'o', d('Sucesos de notificación obligatoria'), ['Anexo III', d('Obligación de notificar la fatiga')])}
  ${nr('Doc 9613 OACI', 'y', d('Prestaciones PBN'))}
  <div class="nr"><div>${m('Anexo IV OACI', 'o')}<br>${m('Doc 8697', 'y')}</div><div class="brk">${d('Desarrollan las cartas aeronáuticas')}</div></div>
  ${nr('Anexo XV', 'o', '→ ' + d('Índice: responsable de producción'))}` });

/* 17 · Línea de turbonada, microrreventón y tornado */
{
  const cloud = `<svg viewBox="0 0 420 110" class="fxsvg">
    <path d="M60 30 q10 -18 34 -12 q14 -16 38 -6 q16 -14 40 -4 q18 -14 42 -2 q20 -12 40 0 q22 -10 36 4 q22 2 18 22 q14 18 -8 26 q-6 14 -30 10 q-18 12 -40 4 q-20 12 -42 2 q-22 12 -44 2 q-20 10 -40 0 q-22 8 -36 -6 q-22 -2 -16 -20 q-10 -16 8 -20z" class="cloud"/>
    ${hlr(118, 36, 154, 20, 'y')}${st(195, 51, 'LÍNEA TURBONADA', { fs: 13, w: 700 })}
    <path d="M44 22 V86 M38 22 H50 M38 86 H50" class="dim"/>${st(20, 50, '20-50', { d: 1, fs: 10, w: 700 })}${st(20, 62, 'km', { d: 1, fs: 10, w: 700 })}
    <path d="M60 100 H350 M60 94 V106 M350 94 V106" class="dim"/>
    <path d="M362 30 h34 m-6 -5 l6 5 -6 5 M362 72 h34 m-6 -5 l6 5 -6 5" class="dim"/>${st(392, 55, '25 kt', { d: 1, fs: 11, w: 700 })}
  </svg><div class="cap">${md('Cientos de km', 'o')} de longitud</div>`;
  const micro = `<svg viewBox="0 0 420 200" class="fxsvg">
    <path d="M150 40 C150 110 140 140 110 160 M190 40 C190 110 200 140 230 160" class="flow"/>
    <path d="M110 160 C60 150 50 110 80 100 C100 92 115 120 100 140 M230 160 C280 150 290 110 260 100 C240 92 225 120 240 140" class="flow"/>
    <path d="M60 172 H290" class="ground"/>
    <path d="M160 10 v24 m-5 -6 l5 6 5 -6 M172 10 v24 m-5 -6 l5 6 5 -6 M184 10 v24 m-5 -6 l5 6 5 -6" class="dim"/>${st(222, 26, '60 kt', { d: 1, fs: 12, w: 700 })}
    ${st(258, 132, '150 kt', { d: 1, fs: 11, w: 700, r: -50 })}
    <path d="M318 90 V172 M312 90 H324 M312 172 H324" class="dim"/>${st(346, 136, '1 km', { d: 1, fs: 12, w: 700 })}
    <path d="M40 188 H300 M40 182 V194 M300 182 V194" class="dim"/>
    <circle cx="350" cy="40" r="14" class="clock"/><path d="M350 32 v8 l6 4" class="dim"/>
  </svg>
  <div class="tw"><div>${m('MICRORREVENTÓN', 'y')}</div><div>Diámetro: ${md('5 km', 'o')} · Duración: ${md('1-5 min', 'o')} ${d('(máx. 15 min)')}</div></div>`;
  let spi = ''; for (let i = 0; i < 9; i++) { const rx = 70 - i * 7, cy = 40 + i * 13; spi += `<ellipse cx="${110 + i * 2}" cy="${cy}" rx="${rx}" ry="${7 - i * 0.4}" class="tor"/>`; }
  const torn = `<svg viewBox="0 0 420 190" class="fxsvg">${spi}
    <path d="M150 16 H70 m6 -5 l-6 5 6 5" class="dim"/>${st(140, 12, '270 kt', { d: 1, fs: 12, w: 700, a: 'start' })}
    <path d="M220 90 h36 m-6 -5 l6 5 -6 5 M220 130 h36 m-6 -5 l6 5 -6 5" class="dim"/>${st(270, 114, '25 kt', { d: 1, fs: 12, w: 700, a: 'start' })}
    <path d="M50 176 H170 M50 170 V182 M170 170 V182" class="dim"/></svg>
  <div class="tw"><div>${m('TORNADO', 'y')}</div><div>Diámetro: ${md('1-10 km', 'o')}</div></div>`;
  F.push({ id: 'turbonada', t: 'Línea de turbonada, microrreventón y tornado', html: `${T('Línea de turbonada · microrreventón · tornado')}${cloud}<div class="sep"></div>${micro}<div class="sep"></div>${torn}` });
}

/* 18 · Sistemas hiperbólicos y ALS */
const lights = (n, gap, bars, red) => { let s = ''; for (let i = 0; i < n; i++) { const x = 20 + i * gap; s += `<circle cx="${x}" cy="40" r="4" class="lt"/>`; } bars.forEach(b => { const x = 20 + b * gap; for (let k = -3; k <= 3; k++) if (k) s += `<circle cx="${x}" cy="${40 + k * 9}" r="3.4" class="lt"/>`; }); if (red) for (let i = n - 4; i < n; i++) { const x = 20 + i * gap; [-16, -24, 16, 24].forEach(o => s += `<circle cx="${x}" cy="${40 + o}" r="3.4" class="lt red"/>`); } return s; };
const rwy = x => `<rect x="${x}" y="22" width="74" height="36" class="rwy"/><path d="M${x + 8} 32 h22 M${x + 8} 40 h22 M${x + 8} 48 h22" class="dim"/>`;
F.push({ id: 'hiperbolicos', t: 'Sistemas hiperbólicos y ALS (luces de aproximación)', html: `${T('Sistemas hiperbólicos')}
  <table class="aftn hip"><thead><tr><th>Sistema</th><th>Mide</th><th>Banda</th></tr></thead><tbody>
  <tr><td>${m('DECCA', 'p')}</td><td>${md('Fases', 'p')}</td><td>${md('LF', 'p')}</td></tr>
  <tr><td>${m('LORAN-A', 'o')}</td><td>${md('Tiempos', 'o')}</td><td>${md('MF', 'o')}</td></tr>
  <tr><td>${m('LORAN-C', 't')}</td><td>${md('Tiempos', 't')}</td><td>${md('LF', 't')}</td></tr>
  <tr><td>${m('OMEGA', 'g')}</td><td>${md('Fases', 'g')}</td><td>${md('VLF', 'g')}</td></tr></tbody></table>
  <div class="sep"></div><div class="fxt" style="font-size:15px">ALS</div>
  <div class="als"><span class="box g">Sencillo</span><ul><li>${d('1 luz, mín. 420 m, 1 barreta a 300 m')}</li><li>${d('APP visuales / de no precisión')}</li></ul></div>
  <svg viewBox="0 0 420 96" class="fxsvg">${lights(9, 30, [3])}${rwy(300)}<path d="M20 74 H290 M20 68 V80 M290 68 V80" class="dim"/>${st(155, 92, '420 m mín.', { d: 1, fs: 11, w: 700 })}</svg>
  <div class="als"><span class="box g">CAT I</span><ul><li>${d('Línea de 1 luz / 2 luces / 3 luces')}</li><li>${d('Barreta cada 150 m')}</li><li>${d('900 m mín.')}</li></ul></div>
  <svg viewBox="0 0 420 96" class="fxsvg">${lights(16, 17, [3, 7, 11, 15])}${rwy(300)}<path d="M20 74 H290 M20 68 V80 M290 68 V80" class="dim"/>${st(155, 92, '900 m mín.', { d: 1, fs: 11, w: 700 })}</svg>
  <div class="als"><span class="box g">CAT II / III</span><ul><li>${d('Igual que CAT I, pero con luces rojas a ambos lados en los últimos 300 m')}</li></ul></div>
  <svg viewBox="0 0 420 80" class="fxsvg">${lights(16, 17, [3, 7, 11, 15], 1)}${rwy(300)}</svg>` });

/* 19 · Sistemas de vigilancia */
F.push({ id: 'vigilancia', t: 'Sistemas de vigilancia (PSR, SSR, MLAT, ADS)', html: `${T('Sistemas de vigilancia')}
  <ul class="tree">
    <li><span class="box">${m('Independiente', 'g')} ${m('No cooperativo', 'p')}</span><ul>
      <li>${md('PSR', 'p')}: ${d('banda L (1-2 GHz)')} · ${d('banda S (2-4 GHz)')}</li>
      <li>${md('SMR', 'p')}: ${d('banda X (8-12 GHz)')}</li></ul></li>
    <li><span class="box">${m('Independiente', 'g')} ${m('Cooperativo', 'o')}</span><ul>
      <li>${md('SSR', 'o')}<ul><li>Modo 3/A: ${d('código SSR')}</li><li>Modo C: ${d('callsign + ALT')}</li><li>Modo S: ${d('todo + broadcast + llamada selectiva')}</li></ul></li>
      <li>${md('MLAT', 'o')}<ul><li>${d('TDOA: Time Difference Of Arrival')}</li></ul></li></ul></li>
    <li><span class="box">${m('Dependiente', 't')}</span><ul>
      <li>${md('ADS', 't')} ${d('(Automatic Dependent Surveillance)')}<ul><li>${d('↳ Enlace de datos')}</li><li>${md('ADS-C', 't')} ${d('(contrato)')}</li><li>${md('ADS-B', 't')} ${d('(broadcast)')}</li></ul></li></ul></li>
  </ul>` });

/* 20 · Velocidades de despegue y aterrizaje */
const vr = (v, txt) => `<div>${m(v, 'g')}</div><div>${txt}</div>`;
F.push({ id: 'velocidades', t: 'Velocidades de despegue y aterrizaje', html: `${T('Velocidades de despegue')}
  <div class="kvs vel">${vr('V<sub>S</sub>', d('Pérdida'))}
  ${vr('V<sub>MCG</sub>', d('Mínima de control en suelo, usando solo el timón de dirección'))}
  ${vr('V<sub>MCA</sub>', `${d('Mínima de control en aire')} (${md('V<sub>S</sub> × 1,2', 'p')})`)}
  ${vr('V<sub>1</sub>', d('Decisión'))}
  ${vr('V<sub>R</sub>', `${d('Rotación')} (${md('&gt; V<sub>1</sub> y V<sub>MCA</sub> × 1,5', 't')})`)}
  ${vr('V<sub>LOF</sub>', d('Lift-off'))}
  ${vr('V<sub>2</sub>', `${d('Seguridad')} (${md('+35 ft', 'o')} ${d('al final de la pista')})`)}</div>
  <div class="fxt" style="font-size:15px">Velocidades de aterrizaje</div>
  <div class="kvs vel">${vr('V<sub>S0</sub>', d('Pérdida en configuración de aterrizaje'))}
  ${vr('V<sub>REF</sub>', `${md('V<sub>S0</sub> × 1,3', 'p')} a ${md('50 ft', 'p')} ${d('de la pista')}`)}
  ${vr('V<sub>TD</sub>', md('V<sub>S0</sub> × 1,15', 'p'))}
  ${vr('Ascenso APROX', `${d('Mejor ascenso con')} ${md('1 motor', 'p')} ${d('en config. de aproximación')}`)}
  ${vr('Ascenso ATT', d('Mejor ascenso en config. de despegue'))}</div>` });

window.OPO_FICHAS = F;
})();
