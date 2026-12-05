# Ingredient research batch 3

Accessed 2026-12-05. This batch updates ten existing ingredient rows. It does not change ingredient names or IDs, product links, product descriptions, or `animal_derived_status`.

Independent sources are separate from the brand product-page sources already stored for each ingredient. A brand page shows that the name appears on a product list. It is not the evidence for the function or safety text added here.

All ten rows are `partially_verified`. None is marked `verified`. `animal_derived_status` remains `unknown` for every ingredient. Definitions that mention coconut oil, coconut alcohol, or shea fruit were not used to mark a row as not animal-derived, because the material in the stored products was not identified.

## Why these ten

Every unresearched ingredient that appears in two products was considered. These ten are single stored names with a CIR report, an SCCS opinion, or an official inventory or colorant listing. Combined `(and)` entries at the same frequency were left for a later batch, because one assessment would not describe the whole stored blend. No new rows were created, and similar names were not merged.

| Stored name | ID | Products | Why selected |
| --- | --- | --- | --- |
| Alpha Arbutin | `6af2961f-382f-4f90-94ef-d9510bb3de84` | 2 | SCCS opinions on alpha-arbutin. Both underarm products list it. |
| Mandelic Acid | `59b49e67-231f-4ec3-9a2b-a9099925d559` | 2 | Named on both underarm products. Identity is documented. A dedicated safety opinion was not found. |
| Cocamidopropyl Betaine | `67cf1251-b411-4450-8400-71af955b7010` | 2 | CIR surfactant assessment. Both body washes list it. |
| Coco-Glucoside | `4a8eba45-fb88-4b85-ad0d-7ac5df986525` | 2 | CIR alkyl-glucoside assessment. Both body washes list it. |
| Butylene Glycol | `42016f56-67c4-4b3b-9018-f0e62891ed39` | 2 | CIR glycol assessment. Both hair products list it. |
| Propanediol | `3b45c23e-dadc-49a2-9757-b1dd26505dfc` | 2 | CIR alkane-diol assessment. Kept separate from propylene glycol. |
| Triethanolamine | `cc84eef8-1e86-49f4-9c40-81288cb94090` | 2 | CIR assessment with a nitrosamine restriction. Both body washes list it. |
| Ethylenediaminetetraacetic Acid | `3cdbe3b5-f04d-462a-8f86-21671a5a5117` | 2 | Named in the CIR EDTA assessment. Kept separate from the EDTA salt rows. |
| Butyrospermum Parkii (Shea) Butter | `eafbbf07-1fda-4253-a95a-2b1648555c1a` | 2 | CIR shea assessment. Both underarm products list it. |
| CI 19140 | `596841a4-1517-43c3-b88e-04a29503b983` | 2 | Annex IV colorant and FDA color table. Both hair products list it. |

## Database result

The update script was run twice. It compared the first two research files with the database and compared every ingredient ID and name before and after the update.

| Check | First run | Second run |
| --- | --- | --- |
| Ingredient rows updated | 10 | 10, same text |
| New research sources | 13 | 0 |
| Research sources already present | 0 | 13 |
| Duplicate source keys | 0 | 0 |
| Earlier researched rows still unchanged | 15 | 15 |
| Ingredients with research text outside the 25 researched rows | 0 | 0 |
| Rows with animal-derived status other than unknown | 0 | 0 |
| Ingredient rows | 61 | 61 |
| Partially verified rows | 25 | 25 |
| Unverified rows | 36 | 36 |
| Product-ingredient links | 113 | 113 |
| Brand product-page sources | 113 | 113 |
| Ingredient sources in total | 151 | 151 |
| Products | 6 | 6 |
| Ingredient IDs and names | Unchanged | Unchanged |

Each of these ten rows still has 2 brand product-page sources.

## Alpha Arbutin

Common name stored: alpha-arbutin. Verification: partially verified.

The SCCS reports antioxidant, skin-bleaching, and skin-conditioning functions. The 31 January 2023 opinion says alpha-arbutin is safe in face creams up to 2% and in body lotions up to 0.5%, including when those uses are considered together. Hydroquinone should stay at unavoidable traces. The 2015 opinion used the same concentrations and said combined use with other hydroquinone-releasing substances was not evaluated then.

Those categories are face cream and body lotion. The stored products are underarm roll-ons. Their concentrations were not measured.

Sources: [SCCS/1642/22](https://health.ec.europa.eu/system/files/2023-02/sccs_o_264.pdf) and [SCCS/1552/15](https://health.ec.europa.eu/publications/arbutin_en), both accessed 2026-12-05.

## Mandelic Acid

Common name stored: mandelic acid. Verification: partially verified.

The 2006 EU inventory identifies it as benzeneacetic acid, alpha-hydroxy, CAS 90-64-2, and lists the function antimicrobial. That function is inventory text, not a current authorisation. The FDA alpha hydroxy acid guidance does not name mandelic acid, so the glycolic and lactic acid concentration and pH conclusion was not applied. No CIR or SCCS opinion for mandelic acid was retrieved. Safety for the stored products remains unassessed.

Sources: [Commission Decision 2006/257/EC](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:32006D0257) and the [FDA alpha hydroxy acid guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/guidance-industry-labeling-cosmetics-containing-alpha-hydroxy-acids), both accessed 2026-12-05.

## Cocamidopropyl Betaine

Common name stored: cocamidopropyl betaine. Verification: partially verified.

CIR defines it as a coconut-oil fatty-acid zwitterion and reports surfactant, foam-booster, conditioning, antistatic, and viscosity functions. The 2012 conclusion is safe in the practices of use and concentration in that assessment when formulated to be nonsensitizing, which may use a quantitative risk assessment. DMAPA and amidoamine impurities are identified as sensitizers. The older 1991 leave-on limit was not stored as the current conclusion.

Source: [CIR, 2012](https://journals.sagepub.com/doi/full/10.1177/1091581812447202), accessed 2026-12-05.

## Coco-Glucoside

Common name stored: coco-glucoside. Verification: partially verified.

CIR defines it as coconut alcohol condensed with glucose and reports a cleansing-surfactant function. The conclusion requires non-irritating formulation. The panel also cautioned that alkyl glucosides can increase penetration of other ingredients. A 1% active patch test was not irritating or sensitizing. That figure is not the concentration in a stored wash.

Source: [CIR, 19 December 2011](https://www.cir-safety.org/sites/default/files/decylg122011FRx.pdf), accessed 2026-12-05.

## Butylene Glycol

Common name stored: butylene glycol. Verification: partially verified.

The 1985 abstract reports humectant, emulsifier, plasticizer, and solvent uses for the glycol group, and concludes that butylene glycol is safe as presently used in cosmetics. It also says undiluted butylene glycol irritated human eyes. The full paper and a later reaffirmation were not read. The longer butylene glycol blend row was not updated.

Source: [CIR abstract, 1985](https://journals.sagepub.com/doi/10.3109/10915818509078692), accessed 2026-12-05.

## Propanediol

Common name stored: 1,3-propanediol. Verification: partially verified.

The 2018 CIR report identifies propanediol, CAS 504-63-2, as 1,3-propanediol, with solvent and viscosity-decreasing functions. Its conclusion is limited to the practices of use and concentration in that assessment. The report treats propylene glycol as the different isomer, 1,2-propanediol. The stored row `1,2- Propandiol` was not changed.

Source: [CIR, 13 June 2018](https://www.cir-safety.org/sites/default/files/aldiol032018FR.pdf), accessed 2026-12-05.

## Triethanolamine

Common name stored: triethanolamine. Verification: partially verified.

CIR reports surfactant and pH-adjuster functions. The conclusion requires nonirritating formulation and limits free diethanolamine to the practices of use already assessed for diethanolamine. The ingredients should not be used where N-nitroso compounds can be formed. Those conditions were not checked for the stored washes.

Source: [CIR, 2013](https://journals.sagepub.com/doi/full/10.1177/1091581813488804), accessed 2026-12-05.

## Ethylenediaminetetraacetic Acid

Common name stored: EDTA. Verification: partially verified.

The 2002 CIR abstract says EDTA and its salts are chelating agents and finds them safe as used, with qualifications about weak genotoxicity, oral reproductive and developmental effects in animals, limited skin absorption of a salt, changed absorption of other chemicals, and an inhalation estimate. The full paper was not read. Disodium EDTA and Sodium EDTA remain separate rows. The Disodium EDTA research text was not changed.

Source: [CIR abstract, 2002](https://journals.sagepub.com/doi/10.1080/10915810290096522), accessed 2026-12-05.

## Butyrospermum Parkii (Shea) Butter

Common name stored: shea butter. Verification: partially verified.

CIR defines it as a fat from the fruit of Butyrospermum parkii, also named Vitellaria paradoxa, and reports skin-conditioning and nonaqueous viscosity functions. The conclusion requires non-sensitizing formulation and warns that botanical mixtures can add up to the same constituent. The report does not have irritation data for shea butter at the maximum reported leave-on use. Animal-derived status stays unknown.

Source: [CIR, 5 October 2017](https://www.cir-safety.org/sites/default/files/shea092017final.pdf), accessed 2026-12-05.

## CI 19140

Common name stored: colour index 19140. Verification: partially verified.

Annex IV, entry 44, lists colour index 19140 as a yellow colorant, EC number 217-699-5, with E 102 purity criteria and no maximum concentration in the entry that was read. FDA's cosmetics color table lists FD&C Yellow No. 5 as a certified color permitted for eye-area, general, and external cosmetic use, and points to 21 CFR 74.2705. The regulation text did not load. Neither source shows that a stored hair product meets the purity criteria or uses a certified batch.

Sources: [Annex IV](https://www.legislation.gov.uk/eur/2009/1223/annex/IV) and the [FDA color table](https://www.fda.gov/cosmetics/cosmetic-ingredient-names/color-additives-permitted-use-cosmetics), both accessed 2026-12-05.

## Research limitations

- Mandelic acid has an inventory identity and function, and no retrieved CIR or SCCS safety conclusion.
- Butylene glycol and EDTA conclusions were taken from published abstracts. The full papers were not read.
- The eCFR page for FD&C Yellow No. 5 did not load.
- The 2006 inventory functions are historical. The later glossary does not carry function text.
- No source supplied a concentration, formulation pH, impurity level, or finished-product result for a product in this catalogue.
- Coconut, shea, and fermentation-style definitions were not converted into animal-derived status.
