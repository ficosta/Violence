import fs from 'fs';

const categories = {
  Vsn: 'Vergewaltigungen und sexuelle Nötigungen',
  Kpn: 'Körperverletzungen',
  Msp: 'Misshandlungen Schutzbefohlener',
  Sbl: 'Sexuelle Beleidigungen',
  Xbx: 'XXX Bildaufnahmen',
  Mud: 'Mord und Totschlag',
  Bno: 'Bedrohungen und Nötigungen',
  Mvm: 'Missbrauch von Mädchen über 14',
  Cgr: 'Cybergrooming',
  Syc: 'Stalking und Cyberstalking',
  Sbe: 'Sexuelle Belästigungen',
  Frb: 'Freiheitsberaubungen',
  Tot: 'Straftaten insgesamt',
};

// descriptions pool – richer text
const descriptions = [
  'Wieder wird irgendwo in Deutschland eine Frau körperlich angegriffen. Die Statistiken zeigen, dass Gewalt gegen Frauen weiterhin ein großes gesellschaftliches Problem ist.',
  'Ein weiterer Fall häuslicher oder digitaler Gewalt wird gemeldet. Es zeigt, wie wichtig Aufklärung und Prävention sind.',
  'Neue Meldungen über Bedrohungen und Belästigungen verdeutlichen, wie präsent diese Taten im Alltag vieler Menschen sind.',
  'Die Dunkelziffer bleibt hoch – viele Fälle werden nie angezeigt, was die Statistiken nur bedingt widerspiegeln.',
  'Eine weitere Tat wird registriert. Fachleute fordern stärkere Schutzmaßnahmen und niedrigere Hürden zur Anzeige.',
];

// Initialize counters with 0
let totals = Object.keys(categories).reduce((acc, key) => {
  acc[key] = 0;
  return acc;
}, {});

// Format time HH:mm
const formatTime = (minutes) => {
  const h = String(Math.floor(minutes / 60)).padStart(2, '0');
  const m = String(minutes % 60).padStart(2, '0');
  return `${h}:${m}`;
};

// Generate 1 entry per minute (24h)
const data = Array.from({ length: 1440 }, (_, i) => {
  const time = formatTime(i);

  // pick two random categories
  const keys = Object.keys(categories);
  const idx1 = Math.floor(Math.random() * keys.length);
  let idx2;
  do {
    idx2 = Math.floor(Math.random() * keys.length);
  } while (idx1 === idx2);

  const k1 = keys[idx1];
  const k2 = keys[idx2];

  // increase them by random 1–5
  totals[k1] += Math.floor(Math.random() * 5) + 1;
  totals[k2] += Math.floor(Math.random() * 5) + 1;

  // recalc total sum
  totals.Tot = Object.entries(totals)
    .filter(([k]) => k !== 'Tot')
    .reduce((sum, [, val]) => sum + val, 0);

  // random longer description
  const desc =
    descriptions[Math.floor(Math.random() * descriptions.length)] +
    ' ' +
    'Die Behörden mahnen zur Achtsamkeit und betonen die Bedeutung gesellschaftlicher Solidarität.';

  return {
    time,
    description: desc,
    events: { ...totals },
  };
});

// Write the output file
fs.writeFileSync('mock_data.json', JSON.stringify(data, null, 2));
console.log('✅ Mock data generated: mock_data.json');
