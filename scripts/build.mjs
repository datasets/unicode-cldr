// Builds data/*.csv from the CLDR 49 JSON in archive/. No dependencies.
// node scripts/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const read = (f) => JSON.parse(readFileSync(`archive/${f}`, 'utf8'));
const cell = (v) => {
  if (v === undefined || v === null) return '';
  const s = String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const write = (path, header, rows) =>
  writeFileSync(path, [header, ...rows].map((r) => r.map(cell).join(',')).join('\n') + '\n');
const byKey = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

const likely = read('likelySubtags.json').supplemental;
const info = read('territoryInfo.json').supplemental;
if (likely.version._cldrVersion !== '49' || info.version._cldrVersion !== '49') throw new Error('not CLDR 49');
const langNames = read('languages.json').main.en.localeDisplayNames.languages;
const terrNames = read('territories.json').main.en.localeDisplayNames.territories;
const scriptNames = read('scripts.json').main.en.localeDisplayNames.scripts;
// English names for languages CLDR's display names lack (Hazaragi, Sylheti...): the
// comment CLDR writes beside each languagePopulation in supplementalData.xml.
const commentNames = {};
for (const m of readFileSync('archive/supplementalData.xml', 'utf8').matchAll(/<languagePopulation type="([^"]+)"[^>]*\/>\s*<!--(.*?)-->/g)) {
  commentNames[m[1].replace(/_/g, '-')] = m[2].trim();
}

// CLDR writes territoryInfo language codes with underscores (zh_Hant); BCP 47 uses hyphens.
const bcp = (code) => code.replace(/_/g, '-');
function langName(code) {
  if (langNames[code]) return langNames[code];
  const [lang, script] = code.split('-');
  if (!langNames[lang]) return commentNames[code] ?? '';
  return script && scriptNames[script] ? `${langNames[lang]} (${scriptNames[script]})` : langNames[lang];
}

// Likely subtags: source key -> its most likely full form language-Script-REGION.
const ls = Object.entries(likely.likelySubtags).sort(([a], [b]) => byKey(a, b));
write(
  'data/likely-subtags.csv',
  ['locale', 'likely_locale', 'language', 'script', 'region'],
  ls.map(([from, to]) => {
    const [lang, script, region] = to.split('-');
    if (!lang || !/^[A-Z][a-z]{3}$/.test(script) || !/^([A-Z]{2}|\d{3})$/.test(region)) throw new Error(`unexpected ${from} -> ${to}`);
    return [from, to, lang, script, region];
  }),
);

const terr = Object.entries(info.territoryInfo).filter(([code]) => code !== 'ZZ').sort(([a], [b]) => byKey(a, b));
write(
  'data/territories.csv',
  ['territory_code', 'territory_name', 'population', 'gdp_ppp_usd', 'literacy_percent'],
  terr.map(([code, t]) => [code, terrNames[code] ?? '', Number(t._population), Number(t._gdp), Number(t._literacyPercent)]),
);

const rows = [];
for (const [code, t] of terr) {
  const pop = Number(t._population);
  const langs = Object.entries(t.languagePopulation ?? {}).sort(
    ([, a], [, b]) => Number(b._populationPercent) - Number(a._populationPercent),
  );
  for (const [lc, l] of langs) {
    const pct = Number(l._populationPercent);
    rows.push([
      code, terrNames[code] ?? '', bcp(lc), langName(bcp(lc)), pct, Math.round((pop * pct) / 100),
      l._officialStatus ?? '', l._literacyPercent ?? '', l._writingPercent ?? '',
    ]);
  }
}
write(
  'data/territory-languages.csv',
  ['territory_code', 'territory_name', 'language', 'language_name', 'population_percent', 'speakers_estimate', 'official_status', 'literacy_percent', 'writing_percent'],
  rows,
);

// World totals by language: the sum of the territory estimates. Script variants
// (zh-Hant, pa-Arab) are kept separate, as CLDR lists them.
const totals = new Map();
for (const r of rows) {
  const t = totals.get(r[2]) ?? { name: r[3], speakers: 0, territories: 0, official: 0 };
  t.speakers += r[5];
  t.territories += 1;
  if (r[6] === 'official' || r[6] === 'de_facto_official') t.official += 1;
  totals.set(r[2], t);
}
const lt = [...totals.entries()].sort(([a, x], [b, y]) => y.speakers - x.speakers || byKey(a, b));
write(
  'data/language-totals.csv',
  ['language', 'language_name', 'speakers_estimate', 'speakers_millions', 'territories', 'territories_official'],
  lt.map(([code, t]) => [code, t.name, t.speakers, Math.round(t.speakers / 1e5) / 10, t.territories, t.official]),
);
console.log(`likely ${ls.length}, territories ${terr.length}, territory-languages ${rows.length}, languages ${lt.length}`);
