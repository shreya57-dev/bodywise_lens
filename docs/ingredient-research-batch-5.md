# Ingredient research batch 5

Accessed 2026-12-05. This is the last research batch for the 61 stored ingredients. It updates seven existing rows. Nine other unresearched rows stay `unverified`, with empty research fields, because no source supported those exact stored names without copying a conclusion from a different ingredient.

The script does not change ingredient names or IDs, product links, product descriptions, or `animal_derived_status`.

All seven updated rows are `partially_verified`. None of the 61 ingredients is `verified`. `animal_derived_status` remains `unknown` for every row.

## Updated rows

| Stored name | ID | Products |
| --- | --- | --- |
| Glycerin (and) Aqua (and) Sodium Metabisulfite (and) Larix Europaea Wood Extract (and) Glycine (and) Zinc Chloride (and) Camellia Sinensis Leaf Extract (Redensyl) | `7f1fcdc9-8103-400b-8f16-e6d76385f8fc` | 2 |
| Pisum Sativum (Pea) Sprout Extract (and) Phenoxyethanol (and) Sodium Benzoate (and) Aqua (Anagain) | `fae0cfcc-f2bb-4dbd-9ec5-90597459aadd` | 2 |
| Propanediol (and) Aqua (and) Arginine (and) Lactic Acid (and) Glycine Soja (Soybean) Germ Extract (and) Triticum Vulgare (Wheat) Germ Extract (and) Scutellaria Baicalensis Root Extract (and) Sodium Benzoate (and) Gluconolactone (and) Calcium Gluconate (Baicapil) | `2f7195ed-b055-49b9-91c5-5f9ad072586a` | 2 |
| Lysolecithin (and) Sclerotium Gum (and) Xanthan Gum (and) Pullulan | `ad7c6815-3abf-42c1-8109-3a6b5bb96a98` | 1 |
| Saccharide Isomerate | `f029dc99-c693-4164-a973-ab14c63517ed` | 1 |
| Moringa Oleifera (Moringa) Leaf Extract | `cf83352b-31e2-463a-9685-960828cef49b` | 2 |
| Morus Alba (Mulberry) Extract | `6c41bbff-243b-4244-bec6-17397f14c24f` | 1 |

## Left unverified

These rows were not updated. Their function, explanation, and safety fields are still null.

| Stored name | ID | Why it was left empty |
| --- | --- | --- |
| Trigonella Foenum-Graecum (Fenugreek) Seed Extract | `b289ce57-477c-4503-b292-163f901065f0` | The final galactomannan conclusion does not list this seed extract. |
| Red Clover Extract | `bd53c18d-6216-4d28-a94f-8913064a1db3` | The stored name does not give the species or plant part. |
| Serenoa Serrulata (Saw Palmetto) Fruit Extract | `1f394d49-ae43-4b3a-97c0-3051759598d8` | No CIR or SCCS opinion was found for this exact name. |
| Acrylate Copolymer | `675066ea-b079-4b31-9afa-effb2c72ccc9` | The CIR name is Acrylates Copolymer. That plural name was not applied here. |
| Biodegradable Encapsulated Salicylic Acid Beads | `f940c493-ff4b-4925-ac1e-ef857c03adb4` | The bead carrier is unidentified. The salicylic acid assessment was not copied. |
| Encapsulated Blue Beads | `79f686cc-65c3-4d13-84f2-9fe391688771` | The colour and capsule material are unidentified. |
| Chamomile Extract | `0f9c3eba-5a72-48ad-80c6-f153bbaa531e` | The stored name gives no species or plant part. |
| Natural Perlite Beads | `9c1ca1a6-a7db-4c12-9a5c-7ccc460fb95c` | The glossary name Perlite does not describe beads. |
| Purified Water | `0b8a5688-6e04-45e8-885a-49a30be7380a` | This row was not treated as the Aqua row. |

## Database result

`npm run db:research:ingredients-5` was run twice from `server`.

| Check | First run | Second run |
| --- | --- | --- |
| Ingredient rows updated | 7 | 7, same text |
| Rows left unverified and empty | 9 | 9 |
| New research sources | 18 | 0 |
| Research sources already present | 0 | 18 |
| Duplicate source keys | 0 | 0 |
| Earlier researched rows still unchanged | 45 | 45 |
| Verified rows | 0 | 0 |
| Partially verified rows | 52 | 52 |
| Unverified rows | 9 | 9 |
| Animal-derived status other than unknown | 0 | 0 |
| Ingredient rows | 61 | 61 |
| Product links | 113 | 113 |
| Brand product-page sources | 113 | 113 |
| Ingredient sources in total | 199 | 199 |
| IDs and stored names | Unchanged | Unchanged |

## What the seven rows say

The Redensyl, Anagain, Baicapil, and lysolecithin rows are blends. Glycerin, water, sodium metabisulfite, phenoxyethanol, sodium benzoate, propanediol, lactic acid, lysolecithin, sclerotium gum, xanthan gum, and pullulan have component sources. Larch wood, glycine, tea leaf, pea sprout, arginine, soybean germ, gluconolactone, and calcium gluconate are glossary names only. Zinc chloride, wheat germ extract, and Scutellaria Baicalensis Root Extract have no retrieved safety source. No blend ratio was established, and no finished product was assessed.

Saccharide isomerate has a 24 September 2021 CIR report. The reported function is humectant skin conditioning. The conclusion is limited to the practices of use in that assessment. Marketed materials cover more than one molecular weight. A corn-derived supplier description was not applied to the stored wash.

Moringa leaf extract matches glossary entry 16897. Mulberry extract matches glossary entry 16925. Neither glossary entry states a function or a safety conclusion. The moringa seed-oil report and the more specific mulberry plant-part names were not copied onto these rows.

## What the catalogue can and cannot support

The database can show the stored ingredient name, the product it appears in, and, for 52 rows, a source-backed note with the limits recorded in that note. It cannot show that a finished product is safe, gentle, effective, vegan, or suitable for a person. It cannot show a concentration. Nine rows still have no research text. No row has a known animal-derived status.

Sources: [CIR saccharide isomerate, 24 September 2021](https://www.cir-safety.org/sites/default/files/saccha092021FR.pdf), [CIR phosphoglycerides, 2020](https://journals.sagepub.com/doi/full/10.1177/1091581820953123), [CIR microbial gums, 5 October 2012](https://www.cir-safety.org/sites/default/files/microb092012rep.pdf), [glossary Decision (EU) 2025/1175](https://eur-lex.europa.eu/eli/dec_impl/2025/1175/oj/eng), [Annex V](https://www.legislation.gov.uk/eur/2009/1223/annex/V), and the component reports already cited for glycerin, propanediol, lactic acid, phenoxyethanol, and Aqua. All were accessed 2026-12-05.
