Angola has more than twice as many Portuguese speakers as Portugal: 25 million against 10 million. This dataset gives the Unicode Consortium's estimates for 257 countries and territories: 1,630 language entries with the share of people who can use each language, the number of speakers that implies and whether the language is official. It also has the "likely subtags" table that software uses to fill out a bare language code (`en` becomes `en-Latn-US`, `zh-TW` becomes `zh-Hant-TW`). Both come from the Common Locale Data Repository (CLDR), release 49 (October 2026), the locale data behind Android, iOS, Chrome and most programming languages.

## What stands out

- **English is the most widely spoken language: about 1.7 billion speakers in 153 territories**, counting people who speak it as a first or later language. Next are Chinese (1.3 billion), Hindi (580 million), Spanish (510 million) and Arabic (380 million).
- **India has four times as many English speakers as the UK**: about 270 million against 67 million. The United States has the most (330 million); Pakistan and Nigeria each have about 125 million, nearly twice the UK.
- **India lists the most languages: 82.** Canada lists 60 and Russia 49.

## Data

- `data/territory-languages.csv`: one row per country or territory and language (1,630 rows), with the share of the population that can use it, the speakers that implies, official status, and literacy and writing shares where CLDR gives them.
- `data/language-totals.csv`: each of 798 languages with its estimated speakers summed over territories, the number of territories that list it and where it is official.
- `data/territories.csv`: the population, GDP (purchasing power parity, US dollars) and literacy figures CLDR uses for each territory.
- `data/likely-subtags.csv`: 7,868 mappings from a partial locale to its most likely full form, language-Script-REGION, split into its parts.

## Caveats

- **Speakers are rough estimates, not a census.** The share is of people who can use the language in conversation; literacy and writing shares, where given, are separate columns. CLDR's overall goal is "the literate, functional population for each language in each territory", including people who use it as a second or third language. Its figures come from censuses, Ethnologue and other sources of different years, and Unicode notes they are "not all ... up-to-date or completely comparable".
- **Shares overlap.** People who speak several languages count once for each, so a territory's shares can add up to more than 100%, and world totals add up to more than the world's population. Small languages may be missing.
- **Some languages are split by script.** CLDR lists Chinese (`zh`) and Chinese (Traditional) (`zh-Hant`, another 40 million, mainly Taiwan, Hong Kong and Macao) as separate entries, and Punjabi in Pakistan as `pa-Arab`. They overlap (in Macao the two Chinese entries add up to 103%), so adding them does not count distinct people.
- **Likely subtags are a default, not a fact about people.** `und-IN` (unknown language, India) gives Hindi because that is the best guess for software, not because everyone in India speaks it.

## Source and licence

[Unicode Common Locale Data Repository](https://cldr.unicode.org/), release 49 (22 October 2026): `likelySubtags.json` and `territoryInfo.json` from [cldr-json 49.0.0](https://github.com/unicode-org/cldr-json/tree/49.0.0/cldr-json) (commit `a4b6724`), English language and territory names from `cldr-localenames-full`, and `supplementalData.xml` at tag `release-49` (commit `96e54b2`) for the English names of languages the display names lack. Definitions from CLDR's [Territory-Language Information](https://www.unicode.org/cldr/charts/latest/supplemental/territory_language_information.html) page. Retrieved 12 December 2026 and archived in `archive/`.

Licence: [Unicode License V3](https://www.unicode.org/license.txt) (`Unicode-3.0`), which allows use, copying, changes and redistribution provided the copyright and permission notice appears with copies or in their documentation. The notice:

> UNICODE LICENSE V3
>
> COPYRIGHT AND PERMISSION NOTICE
>
> Copyright © 2015-2024 Unicode, Inc.
>
> NOTICE TO USER: Carefully read the following legal agreement. BY
> DOWNLOADING, INSTALLING, COPYING OR OTHERWISE USING DATA FILES, AND/OR
> SOFTWARE, YOU UNEQUIVOCALLY ACCEPT, AND AGREE TO BE BOUND BY, ALL OF THE
> TERMS AND CONDITIONS OF THIS AGREEMENT. IF YOU DO NOT AGREE, DO NOT
> DOWNLOAD, INSTALL, COPY, DISTRIBUTE OR USE THE DATA FILES OR SOFTWARE.
> 
> Permission is hereby granted, free of charge, to any person obtaining a
> copy of data files and any associated documentation (the "Data Files") or
> software and any associated documentation (the "Software") to deal in the
> Data Files or Software without restriction, including without limitation
> the rights to use, copy, modify, merge, publish, distribute, and/or sell
> copies of the Data Files or Software, and to permit persons to whom the
> Data Files or Software are furnished to do so, provided that either (a)
> this copyright and permission notice appear with all copies of the Data
> Files or Software, or (b) this copyright and permission notice appear in
> associated Documentation.
> 
> THE DATA FILES AND SOFTWARE ARE PROVIDED "AS IS", WITHOUT WARRANTY OF ANY
> KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
> MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF
> THIRD PARTY RIGHTS.
> 
> IN NO EVENT SHALL THE COPYRIGHT HOLDER OR HOLDERS INCLUDED IN THIS NOTICE
> BE LIABLE FOR ANY CLAIM, OR ANY SPECIAL INDIRECT OR CONSEQUENTIAL DAMAGES,
> OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS,
> WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION,
> ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THE DATA
> FILES OR SOFTWARE.
> 
> Except as contained in this notice, the name of a copyright holder shall
> not be used in advertising or otherwise to promote the sale, use or other
> dealings in these Data Files or Software without prior written
> authorization of the copyright holder.
> 
> SPDX-License-Identifier: Unicode-3.0

Changes made here: JSON converted to CSV, language codes written with hyphens (CLDR's `zh_Hant` is `zh-Hant`), speakers computed as population times share, totals summed by language, and English names added. Unicode has not reviewed or endorsed them.

## Upkeep

Frozen snapshot of CLDR 49, retrieved 12 December 2026. CLDR publishes about two releases a year; `scripts/build.mjs` rebuilds every CSV from the archived files.
