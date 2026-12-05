# Ingredient research batch 2

Accessed 2026-12-05. This batch updates ten existing ingredient rows. It does not change ingredient names or IDs, product links, product descriptions, or `animal_derived_status`.

Independent sources are separate from the brand product-page sources already stored for each ingredient. A brand page shows that the ingredient name appears on a product list. It is not the evidence for the function or safety text added here.

All ten rows are `partially_verified`. A source supports part of the record, and other attributes remain unknown. None is marked `verified`. `animal_derived_status` remains `unknown` for every ingredient. No source established the origin of the material used in these products. The xanthan gum report describes fermentation with *Xanthomonas campestris*, and the older inventory identifies Aqua as water, but those statements were not used to set animal-derived status.

## Records inspected before the update

| Stored name | ID | Products | Action |
| --- | --- | --- | --- |
| Tocopheryl Acetate | `1e3c28a3-aaaf-4690-9216-b4cc2c0f8b0c` | 3 | Updated |
| Polysorbate 20 | `b8ea8f2b-9e51-4273-8132-8b07a1d9d8cc` | 3 | Updated |
| CI 42090 | `e6228318-afdd-4dde-a41a-337f9c0f545a` | 3 | Updated |
| Phenoxyethanol (and) Ethylhexylglycerin | `35717b23-72c2-41c2-a15e-ccfcd2eeabe2` | 3 | Updated |
| Fragrance | `c0192852-b46b-4822-b0a1-8cb4ceb13eff` | 2 | Updated |
| Xanthan Gum | `eebdac10-a832-43eb-b008-4ba4fa22a1e1` | 1 | Updated |
| D-Panthanol | `2fca0ea1-fc19-47e5-a243-b1ce5bdd9c46` | 2 | Updated |
| Sodium Lactate | `637434e6-1524-4ee1-956f-de20bc3b258d` | 2 | Updated |
| Disodium EDTA | `0fdbb2cc-535e-4fc4-8323-8466f90f2d5f` | 1 | Updated |
| Aqua | `76585a9b-4877-4942-a548-85ad1f6e99fc` | 5 | Substitute |

Allantoin is not an ingredient row. It was not created. There is also no row named Panthenol or D-Panthenol. D-Panthanol was researched as its own record and was not renamed or merged.

Aqua is the substitute because it is the most frequent remaining single ingredient, on 5 products. Blend rows and spelling variants were not used as substitutes. Brilliant Blue FCF C.I. No. 42090, Phenoxyethanol & Ethylhexylglycerin, Perfume, IFRA Certified Fragrance, Purified Water, Sodium EDTA, and Ethylenediaminetetraacetic Acid remain separate rows.

## Database result

The update script was run twice. The second run compared the first research batch with `database/ingredient-research-batch-1.json` and compared every ingredient ID and name before and after the update.

| Check | First run | Second run |
| --- | --- | --- |
| Ingredient rows updated | 10 | 10, same text |
| New research sources | 16 | 0 |
| Research sources already present | 0 | 16 |
| Duplicate source keys | 0 | 0 |
| Batch 1 rows still partially verified and unchanged | 5 | 5 |
| Ingredients with research text outside these 15 | 0 | 0 |
| Rows with animal-derived status other than unknown | 0 | 0 |
| Ingredient rows | 61 | 61 |
| Product-ingredient links | 113 | 113 |
| Brand product-page sources | 113 | 113 |
| Products | 6 | 6 |
| Ingredient IDs and names | Unchanged | Unchanged |

Brand sources still attached to the ten rows: Tocopheryl Acetate 3, Polysorbate 20 3, CI 42090 3, Phenoxyethanol (and) Ethylhexylglycerin 3, Fragrance 2, Xanthan Gum 1, D-Panthanol 2, Sodium Lactate 2, Disodium EDTA 1, Aqua 5.

## Tocopheryl Acetate

Common name stored: tocopheryl acetate. Verification: partially verified.

| Source | Accessed | What it supports | What it does not support |
| --- | --- | --- | --- |
| [CIR final amended report, 4 April 2014](https://www.cir-safety.org/sites/default/files/tocoph032014FR.pdf) | 2026-12-05 | Reported functions are antioxidant and skin conditioning. The conclusion says the named tocopherols and tocotrienols, including tocopheryl acetate, are safe in the present practices of use and concentration described in that assessment. | The concentration or plant, synthetic, or other origin of the material in a stored product. A finished-product safety conclusion. |

## Polysorbate 20

Common name stored: polysorbate 20. Verification: partially verified.

| Source | Accessed | What it supports | What it does not support |
| --- | --- | --- | --- |
| [CIR final amended report, 10 July 2015](https://cir-safety.org/sites/default/files/PSorba_062015_FR_0.pdf) | 2026-12-05 | Definition as a laurate ester mixture condensed with about 20 moles of ethylene oxide. Reported functions: fragrance ingredient, surfactant emulsifying agent, and surfactant solubilizing agent. Conclusion: safe when formulated to be non-irritating. Cautions cover enhanced dermal absorption, infant formulations, 1,4-dioxane and ethylene oxide impurities, and pesticide or heavy-metal residues in coconut-derived material. | Whether a stored product is non-irritating, what concentration it uses, or where its laurate portion came from. |

## CI 42090

Common name stored: colour index 42090. Verification: partially verified.

| Source | Accessed | What it supports | What it does not support |
| --- | --- | --- | --- |
| [Regulation (EC) No 1223/2009, Annex IV, as published by legislation.gov.uk](https://www.legislation.gov.uk/eur/2009/1223/annex/IV) | 2026-12-05 | Entry 63 lists colour index 42090 as a blue colorant, EC number 223-339-8, with purity criteria from Commission Directive 95/45/EC for E 133. | A maximum concentration in the entry that was read. Proof that a stored product meets the purity criteria. |
| [21 CFR 74.2101](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-74/subpart-C/section-74.2101) | 2026-12-05 | FD&C Blue No. 1 may be used to color cosmetics generally, including the eye area, in amounts consistent with current good manufacturing practice, and batches must be certified. | Proof that a stored product uses a certified batch. |

The EUR-Lex consolidated HTML for the regulation did not load. The annex entry was read from the UK publication of the same regulation. CosIng ingredient pages returned no text, so they were not used.

## Phenoxyethanol (and) Ethylhexylglycerin

Common name stored: phenoxyethanol and ethylhexylglycerin blend. Verification: partially verified. The row remains one combined entry.

| Source | Accessed | What it supports | What it does not support |
| --- | --- | --- | --- |
| [SCCS/1575/16](https://health.ec.europa.eu/publications/phenoxyethanol_en) | 2026-12-05 | 2-Phenoxyethanol is a preservative. The opinion says it is safe as a preservative at a maximum of 1.0% on the information provided, gives a child margin of safety of about 50 against a minimum of 25, and excludes non-cosmetic exposure. | Ethylhexylglycerin, the blend ratio, or the concentration in a stored product. |
| [CIR alkyl glyceryl ethers report, 19 December 2011](https://www.cir-safety.org/sites/default/files/ethylh122011finalx.pdf) | 2026-12-05 | Ethylhexylglycerin is reported as a deodorant agent and a miscellaneous skin-conditioning agent. The conclusion is limited to the practices of use and concentration in that assessment. The panel said a penetration effect reported for isostearyl glyceryl ether should be considered for products containing alkyl glyceryl ethers. | The amount of either substance in this stored entry. A test of the ampersand-spelled row, which was left unchanged. |

## Fragrance

Common name stored: fragrance mixture. Verification: partially verified. This row was not merged with Perfume or IFRA Certified Fragrance.

| Source | Accessed | What it supports | What it does not support |
| --- | --- | --- | --- |
| [IFRA Standards](https://ifrafragrance.org/initiatives-positions/safe-use-fragrance-science/ifra-standards) | 2026-12-05 | The Standards can limit, restrict, or ban fragrance materials. Companies remain responsible for placing safe products on the market. | The materials inside a stored Fragrance listing. Proof that a product is fragrance-free. |
| [IFRA: understanding the Standards](https://ifrafragrance.org/understanding-standards) | 2026-12-05 | A conformity certificate does not replace a safety assessment. The Standards are voluntary and do not replace national or local regulations. | Proof that a stored product has a certificate or meets the Standards. |

## Xanthan Gum

Common name stored: xanthan gum. Verification: partially verified. Blend rows that contain the words xanthan gum were not updated.

| Source | Accessed | What it supports | What it does not support |
| --- | --- | --- | --- |
| [CIR microbial polysaccharide gums report, 5 October 2012](https://www.cir-safety.org/sites/default/files/microb092012rep.pdf) | 2026-12-05 | Definition as a heteropolysaccharide from fermentation with *Xanthomonas campestris*. Reported functions include binder, emulsion stabilizer, skin conditioning, emulsifying surfactant, and aqueous viscosity increasing. The conclusion is limited to the practices of use and concentration in the assessment. The panel did not treat one poorly documented 5% irritation report as evidence that xanthan gum is an irritant. | The production method or concentration of the material in the stored product. Animal-derived status. |

## D-Panthanol

Common name stored: stored spelling; not renamed to panthenol. Verification: partially verified.

| Source | Accessed | What it supports | What it does not support |
| --- | --- | --- | --- |
| [CIR panthenol report, 9 March 2018](https://www.cir-safety.org/sites/default/files/pants122017FR.pdf) | 2026-12-05 | Reported panthenol functions are hair conditioning, humectant skin conditioning, and solvent. The conclusion is limited to the practices of use and concentration in the assessment, with a caution about residual amines that could form N-nitroso compounds. The report uses the spelling D-Panthenol. | Chemical identity of the stored spelling D-Panthanol. A concentration in a stored product. |
| [Commission Implementing Decision (EU) 2022/677](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:32022D0677) | 2026-12-05 | The glossary lists PANTHENOL as entry 18923. D-PANTHANOL was not found. The glossary is a labelling-name list, not an authorisation list. | A function or safety conclusion, and a reason to rename the stored row. |

## Sodium Lactate

Common name stored: sodium lactate. Verification: partially verified. This row was not merged with Lactic Acid.

| Source | Accessed | What it supports | What it does not support |
| --- | --- | --- | --- |
| [FDA alpha hydroxy acid labeling guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/guidance-industry-labeling-cosmetics-containing-alpha-hydroxy-acids) | 2026-12-05 | Sodium lactate is one of the lactic acid salts included in the reviews discussed. FDA recommends a sunburn alert and says the guidance is not legally enforceable. FDA quotes the 1998 CIR conclusion for glycolic and lactic acid, their common salts, and their simple esters, which depends on concentration, pH, and sun protection. | The concentration or pH of sodium lactate in a stored product. A separate statement that every salt behaves like glycolic acid; FDA says it believes other alpha hydroxy acids may have a similar sun-sensitivity effect. |
| [Commission Decision 2006/257/EC](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:32006D0257) | 2026-12-05 | Inventory identity sodium lactate, with the functions buffering and humectant. | A current function list. The 2022 glossary still lists the name and does not carry this function text. Not a finished-product assessment. |

## Disodium EDTA

Common name stored: disodium EDTA. Verification: partially verified. Sodium EDTA and Ethylenediaminetetraacetic Acid were not updated.

| Source | Accessed | What it supports | What it does not support |
| --- | --- | --- | --- |
| [CIR EDTA report abstract, 2002](https://journals.sagepub.com/doi/10.1080/10915810290096522) | 2026-12-05 | Chelating function. The named salts, including disodium EDTA, were found safe as used in cosmetic formulations. The abstract also reports weak genotoxicity without carcinogenicity, adverse reproductive and developmental effects from oral animal exposure, little skin absorption of an EDTA salt, a caution that chelation can change absorption of other chemicals, and an inhalation estimate below the dose that produced those reproductive effects. | The full paper, which was not read. A 2023 re-review, which was not retrieved. The concentration in the stored product. |

## Aqua

Common name stored: water. Verification: partially verified. Purified Water was not updated.

| Source | Accessed | What it supports | What it does not support |
| --- | --- | --- | --- |
| [Commission Decision 2006/257/EC](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:32006D0257) | 2026-12-05 | Aqua is identified as water, CAS 7732-18-5, EC 231-791-2, with the function solvent. | Treatment, purity, or microbiological quality of the water in a stored product. A current authorisation. |
| [Commission Implementing Decision (EU) 2022/677](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:32022D0677) | 2026-12-05 | Aqua remains common ingredient name entry 2344. The [Commission glossary notice](https://single-market-economy.ec.europa.eu/sectors/cosmetics/cosmetic-ingredient-database/cosing-glossary-ingredients_en) says the glossary is not a list of authorised ingredients. | A function or a safety conclusion. |

## Source limits

- CosIng detail pages for individual ingredients returned no text.
- The EUR-Lex HTML consolidation of Regulation (EC) No 1223/2009 timed out. Annex IV, entry 63, was read from the UK publication of that regulation.
- The 2006 inventory functions for Aqua and sodium lactate come from a decision that the later glossary replaced for labelling. The stored text says so.
- The disodium EDTA conclusion was taken from the published abstract. The full 2002 paper and the 2023 re-review were not read.
- No source supplied a concentration, formulation pH, or finished-product safety result for a product in this catalogue.
