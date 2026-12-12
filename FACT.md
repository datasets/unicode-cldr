# Fact check: unicode-cldr

Claims: description, README lede, "What stands out", caveats (40 million Traditional Chinese; counts), the chart title and description.

```sh
python3 - <<'PY'
import csv
T=list(csv.DictReader(open('data/territory-languages.csv'))); L=list(csv.DictReader(open('data/language-totals.csv')))
print(len(T), len({r['territory_code'] for r in T}), len(L)); print(L[:6])
en={r['territory_name']:int(r['speakers_estimate']) for r in T if r['language']=='en'}; print(len(en), en['India'], en['United Kingdom'], en['United States'], en['Pakistan'], en['Nigeria'])
PY
```

Cross-check against source: archive/territoryInfo.json, e.g. IN population and languagePopulation.en._populationPercent; or the live CLDR chart https://www.unicode.org/cldr/charts/latest/supplemental/territory_language_information.html (it is "latest", so may move past 49). Rebuild: `node scripts/build.mjs` leaves `data/` unchanged.
