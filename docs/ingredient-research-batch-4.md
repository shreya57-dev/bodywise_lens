# Ingredient research batch 4

Accessed 2026-12-05. This batch updates 20 existing ingredient rows. It does not change ingredient names or IDs, product links, product descriptions, or `animal_derived_status`.

Independent sources are separate from the brand product-page sources already stored for each ingredient. A brand page shows that the name appears on a product list. It is not the evidence for the function or safety text added here.

All 20 rows are `partially_verified`. None is marked `verified`. `animal_derived_status` remains `unknown` for every ingredient, including rosemary, aloe, and acacia. A plant definition does not identify the material used in a stored product.

## Why these twenty

The database had 36 unresearched rows before this batch. These 20 were approved before the update. Rows were chosen for product frequency, customer questions about exfoliation, pigmentation, cleansing, preservation, fragrance, and colour, and a retrievable CIR, SCCS, Commission, or FDA source. Similar names were not merged. Combined rows stay combined. Component findings are not a conclusion for the whole mixture.

| Stored name | ID | Products |
| --- | --- | --- |
| Diaminopyrim-idine Oxide (Aminexil ) | `09130517-c5e9-40c8-8352-91e44423647a` | 2 |
| Erythritol | `d9d6836e-a152-458d-a00a-c48fcf52eb48` | 2 |
| Silica | `db231a6b-d8ef-433f-85ab-d64a3be8d98a` | 2 |
| Rosmarinus Officinalis (Rosemary) Leaf Extract | `197758eb-fcb8-48dc-929f-bd2be19fb85d` | 2 |
| Aqua (and) Sodium Benzoate (and) Potassium Sorbate | `76939723-977d-4ad8-ac32-6eed6f007de8` | 2 |
| Glycolic Acid | `2d011908-757d-4979-86b2-a675a746913c` | 1 |
| Citric Acid | `48e366cd-cdf1-4615-abfd-579967037b3d` | 1 |
| Sodium Citrate | `ca70414a-2acd-4d96-b07a-770399827afb` | 1 |
| Kojic Acid | `fe11b274-4327-49ca-8d35-35d44572dfc0` | 1 |
| Sodium Lauroyl Sarcosinate | `8a3e2622-fc24-406d-a2e2-8bc05394665b` | 1 |
| PEG-40 Hydrogenated Castor Oil | `7b5f240c-691c-4e83-973a-0efc880a9d15` | 1 |
| Acrylates/C10-30 Alkyl Acrylate Crosspolymer | `febca22b-9920-4a27-a3ee-16754db1f5e6` | 1 |
| Aloe Barbadensis (Aloevera) Leaf Extract | `567cbf70-b5e6-40ec-9495-6fca376de431` | 1 |
| Sodium EDTA | `d9dca63a-6293-41cb-b615-9701e0c8ea5a` | 1 |
| Brilliant Blue FCF C.I. No. 42090 | `94f86818-992d-45e6-b0fb-90b5f9388077` | 1 |
| Phenoxyethanol & Ethylhexylglycerin | `ea1676ff-3e0b-415e-afce-708d0b385701` | 1 |
| IFRA Certified Fragrance | `f5ccd6a7-d048-4529-aced-ac4a9acaf8ff` | 1 |
| 1,2- Propandiol | `e9136040-15bc-4337-b3f8-2dcbf421711d` | 1 |
| Acacia Senegal Gum (and) Xanthan Gum | `7bd9ba50-857a-4137-96bb-1b58316efbc4` | 1 |
| Butylene Glycol (and) Aqua (and) PPG-26-Buteth-26 (and) PEG-40 Hydrogenated Castor Oil (and) Apigenin (and) Oleanolic Acid (and) Biotinoyl Tripeptide-1 (Procapil) | `717b700b-9534-436d-8cff-16b1da36d95c` | 2 |

## Database result

`npm run db:research:ingredients-4` was run twice from `server`. The script compared the first three research files with the database and compared every ingredient ID and name before and after the update.

| Check | First run | Second run |
| --- | --- | --- |
| Ingredient rows updated | 20 | 20, same text |
| New research sources | 30 | 0 |
| Research sources already present | 0 | 30 |
| Duplicate source keys | 0 | 0 |
| Earlier researched rows still unchanged | 25 | 25 |
| Ingredients with research text outside those 45 rows | 0 | 0 |
| Rows with animal-derived status other than unknown | 0 | 0 |
| Ingredient rows | 61 | 61 |
| Partially verified rows | 45 | 45 |
| Unverified rows | 16 | 16 |
| Product links | 113 | 113 |
| Brand product-page sources | 113 | 113 |
| Ingredient sources in total | 181 | 181 |
| IDs and stored names | Unchanged | Unchanged |

## Diaminopyrim-idine Oxide (Aminexil )

Common name stored: diaminopyrimidine oxide. Verification: partially verified.

The current EUR-Lex consolidation, dated on the page as 18 May 2026, still lists Annex III entry 93 as 2,4-pyrimidinediamine, 3-oxide, glossary name Diaminopyrimidine oxide, CAS 74638-76-9. The restriction is hair products at a maximum of 1.5%. The row has no extra condition and no warning text. That maximum was not measured in either stored hair product. The stored spelling was not corrected.

Source: [current consolidated Regulation 1223/2009](https://eur-lex.europa.eu/eli/reg/2009/1223/oj/eng), accessed 2026-12-05.

## Erythritol

Common name stored: erythritol. Verification: partially verified.

The 2006 inventory lists butane-1,2,3,4-tetrol, CAS 7541-59-5 as printed, EC 231-418-3, and the function humectant/moisturising. That inventory is no longer the labelling glossary. Decision (EU) 2025/1175, entry 9966, is the name ERYTHRITOL only. No CIR or SCCS safety opinion was found. Another CAS number was not substituted.

Sources: [Decision 2006/257/EC](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32006D0257) and [Decision (EU) 2025/1175](https://eur-lex.europa.eu/eli/dec_impl/2025/1175/oj/eng), accessed 2026-12-05.

## Silica

Common name stored: silica. Verification: partially verified.

The 2019 CIR report covers only synthetically manufactured amorphous silica and hydrated silica, with abrasive, absorbent, anticaking, bulking, and opacifying functions. The conclusion requires non-irritating formulation and does not apply to a material the report does not name. The stored name does not say which form of silica is used.

Source: [CIR, 7 October 2019](https://www.cir-safety.org/sites/default/files/silica092019FR.pdf), accessed 2026-12-05.

## Rosmarinus Officinalis (Rosemary) Leaf Extract

Common name stored: rosemary leaf extract. Verification: partially verified.

CIR defines this as the leaf extract of Rosmarinus officinalis and reports antimicrobial, antioxidant, fragrance, and skin-conditioning functions. The conclusion requires non-sensitizing formulation and warns that botanical mixtures can add the same constituent. The plant definition was not used to set animal-derived status.

Source: [CIR, 23 June 2014](https://www.cir-safety.org/sites/default/files/rosmar062014FR.pdf), accessed 2026-12-05.

## Aqua (and) Sodium Benzoate (and) Potassium Sorbate

Common name stored: water, sodium benzoate, and potassium sorbate blend. Verification: partially verified.

Annex V entry 1 limits sodium benzoate to 2.5% as acid in rinse-off products except oral products, 1.7% as acid in oral products, and 0.5% as acid in leave-on products. Entry 4 limits potassium sorbate to 0.6% as acid. The 2006 inventory identifies the Aqua name as water. The ratio of the three names is unknown, and the limits were not checked in either roll-on.

Sources: [Annex V](https://www.legislation.gov.uk/eur/2009/1223/annex/V) and [Decision 2006/257/EC](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:32006D0257), accessed 2026-12-05.

## Glycolic Acid

Common name stored: glycolic acid. Verification: partially verified.

The CIR panel reaffirmed in December 2013 that glycolic and lactic acid, their common salts, and their simple esters are safe at 10% or less and pH 3.5 or higher when sun sensitivity is avoided or daily sun protection is directed. Salon use has a separate 30% and pH 3.0 limit. The FDA sunburn-alert guidance is not legally binding. Those conditions were not measured in the stored body wash.

Sources: [FDA alpha hydroxy acid guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/guidance-industry-labeling-cosmetics-containing-alpha-hydroxy-acids) and [CIR announcement, 13 December 2013](https://www.cir-safety.org/sites/default/files/Dec2013%20postmeeting%20announcement_ljg%20-%20final%20for%20posting.pdf), accessed 2026-12-05.

## Citric Acid

Common name stored: citric acid. Verification: partially verified.

CIR reports pH-adjuster, chelating, and fragrance functions. It treats citric acid as chemically distinct from glycolic and lactic acid, so that alpha hydroxy acid conclusion was not copied here. The group conclusion is limited to the practices of use and concentration in the 2012 assessment.

Source: [CIR, 27 March 2012](https://cir-safety.org/sites/default/files/citric032012FR.pdf), accessed 2026-12-05.

## Sodium Citrate

Common name stored: sodium citrate. Verification: partially verified.

The same CIR report defines sodium citrate as the trisodium salt of citric acid and reports pH-adjuster, chelating, and fragrance functions. CAS 68-04-2 is the anhydrous salt and CAS 6132-04-3 is the dihydrate. The stored name does not say which form is used. This row was not merged with citric acid.

Source: [CIR, 27 March 2012](https://cir-safety.org/sites/default/files/citric032012FR.pdf), accessed 2026-12-05.

## Kojic Acid

Common name stored: kojic acid. Verification: partially verified.

SCCS/1637/21 says kojic acid is safe as a skin-lightening agent at up to 1%, taking account of possible endocrine-disrupting properties. It also says that when kojic acid is added to peeling agents, a weakened skin barrier may increase dermal absorption. Only topical cosmetic use was assessed. The 1% figure was not measured in the stored underarm roll-on.

Source: [SCCS corrigendum](https://health.ec.europa.eu/system/files/2023-08/sccs_o_259.pdf), accessed 2026-12-05.

## Sodium Lauroyl Sarcosinate

Common name stored: sodium lauroyl sarcosinate. Verification: partially verified.

CIR reports hair-conditioning and cleansing-surfactant functions for this group. The conclusion requires non-irritating formulation and says the ingredients should not be used where N-nitroso compounds can be formed. A penetration comment in the report is specifically about lauroyl sarcosine, the free acid, and was not copied onto this salt.

Source: [CIR, 14 November 2016](https://www.cir-safety.org/sites/default/files/sarcos092016FAR.pdf), accessed 2026-12-05.

## PEG-40 Hydrogenated Castor Oil

Common name stored: PEG-40 hydrogenated castor oil. Verification: partially verified.

CIR defines it as a polyethylene glycol derivative of hydrogenated castor oil with an average of 40 moles of ethylene oxide, used as an emulsifying or solubilizing surfactant. The conclusion requires non-irritating formulation and says ethylene oxide and trace 1,4-dioxane should be removed. The castor-oil definition was not used to set animal-derived status. The Procapil blend is a separate row.

Source: [CIR, 18 January 2013](https://www.cir-safety.org/sites/default/files/pegoil122012final_faa-final%20for%20posting.pdf), accessed 2026-12-05.

## Acrylates/C10-30 Alkyl Acrylate Crosspolymer

Common name stored: acrylates/C10-30 alkyl acrylate crosspolymer. Verification: partially verified.

The 2019 report's common functions for this copolymer family are film former and viscosity-increasing agent. The conclusion requires non-irritating formulation. This crosspolymer is covered only when it is not polymerized in benzene. The solvent used for the stored material is unknown. Undiluted material was a borderline irritant in unrinsed rabbit eyes. The separate `Acrylate Copolymer` row was not updated.

Source: [CIR, 23 January 2019](https://www.cir-safety.org/sites/default/files/acryco122018FAR.pdf), accessed 2026-12-05.

## Aloe Barbadensis (Aloevera) Leaf Extract

Common name stored: aloe barbadensis leaf extract. Verification: partially verified.

The 2007 abstract says these ingredients function primarily as skin-conditioning agents. It says anthraquinone levels should not exceed 50 ppm, records phototoxicity of anthraquinones, and records case reports of eczema, urticaria, and dermatitis. The full paper was not read. The stored parenthetical spelling Aloevera was kept. The plant description was not used to set animal-derived status.

Source: [CIR abstract, 2007](https://journals.sagepub.com/doi/10.1080/10915810701351186), accessed 2026-12-05.

## Sodium EDTA

Common name stored: sodium EDTA. Verification: partially verified.

The 2002 abstract describes EDTA and its salts as chelating agents and says they are safe as used, with cytotoxicity, weak genotoxicity, oral reproductive findings, a skin-absorption qualification, and a chelation caution. The full paper was not read. Disodium EDTA and the free acid were not changed.

Source: [CIR abstract, 2002](https://journals.sagepub.com/doi/10.1080/10915810290096522), accessed 2026-12-05.

## Brilliant Blue FCF C.I. No. 42090

Common name stored: brilliant blue FCF, colour index 42090. Verification: partially verified.

Annex IV entry 63 lists colour index 42090 as a blue colorant subject to E 133 purity criteria. FDA 21 CFR 74.2101 allows FD&C Blue No. 1 in cosmetics, including the eye area, when batches are certified. Neither source shows that the stored body wash meets those conditions. This row was not merged with CI 42090.

Sources: [Annex IV](https://www.legislation.gov.uk/eur/2009/1223/annex/IV) and [21 CFR 74.2101](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-74/subpart-C/section-74.2101), accessed 2026-12-05.

## Phenoxyethanol & Ethylhexylglycerin

Common name stored: phenoxyethanol and ethylhexylglycerin blend. Verification: partially verified.

SCCS/1575/16 limits 2-phenoxyethanol as a preservative to 1.0% and records a child margin of safety. CIR reports deodorant and skin-conditioning functions for ethylhexylglycerin and requires the practices of use in that assessment. The ampersand row was not merged with the `(and)` row. The ratio and the finished blend were not assessed.

Sources: [SCCS/1575/16](https://health.ec.europa.eu/publications/phenoxyethanol_en) and [CIR, 19 December 2011](https://www.cir-safety.org/sites/default/files/ethylh122011finalx.pdf), accessed 2026-12-05.

## IFRA Certified Fragrance

Common name stored: fragrance mixture. Verification: partially verified.

IFRA Standards can limit, restrict, or ban fragrance materials. A certificate does not replace a safety assessment, and the Standards do not replace local law. The stored words IFRA Certified were not treated as proof that the body wash holds a certificate. This row was not merged with Perfume or Fragrance.

Sources: [IFRA Standards](https://ifrafragrance.org/initiatives-positions/safe-use-fragrance-science/ifra-standards) and [Understanding the Standards](https://ifrafragrance.org/understanding-standards), accessed 2026-12-05.

## 1,2- Propandiol

Common name stored: stored spelling; nearest identity 1,2-propanediol. Verification: partially verified.

The 2018 CIR alkane-diol report identifies propylene glycol as 1,2-propanediol and identifies propanediol as 1,3-propanediol. The stored spelling has a space and omits the e in propanediol. It was not renamed and was not merged with either existing row. The 2012 abstract supplies the propylene glycol functions and the non-irritating conclusion. That abstract does not itself print the synonym 1,2-propanediol, and it does not analyse the stored body wash.

Sources: [CIR alkane diols, 13 June 2018](https://www.cir-safety.org/sites/default/files/aldiol032018FR.pdf) and [PubMed 23064775](https://pubmed.ncbi.nlm.nih.gov/23064775/), accessed 2026-12-05.

## Acacia Senegal Gum (and) Xanthan Gum

Common name stored: acacia senegal gum and xanthan gum blend. Verification: partially verified.

The 2026 acacia report's conclusion applies to Acacia Senegal Gum and Acacia Senegal Gum Extract, not to this blend. The 2012 xanthan report applies to the xanthan component. The ratio is unknown, and the plant definition was not used to set animal-derived status.

Sources: [CIR acacia report, 12 August 2026](https://www.cir-safety.org/sites/default/files/FAR_AcaciaSenegal_062026.pdf) and [CIR microbial gums, 5 October 2012](https://www.cir-safety.org/sites/default/files/microb092012rep.pdf), accessed 2026-12-05.

## Procapil blend

Common name stored: Procapil blend. Verification: partially verified.

The stored name is one combined entry. Component sources cover butylene glycol, Aqua, and PEG-40 hydrogenated castor oil only. No assessment was retrieved for PPG-26-Buteth-26, apigenin, oleanolic acid, or biotinoyl tripeptide-1. The mixture ratio and the finished blend were not established.

Sources: [CIR butylene glycol abstract, 1985](https://journals.sagepub.com/doi/10.3109/10915818509078692), [Decision 2006/257/EC](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:32006D0257), and [CIR PEGylated oils, 18 January 2013](https://www.cir-safety.org/sites/default/files/pegoil122012final_faa-final%20for%20posting.pdf), accessed 2026-12-05.

## Limitations

No stored product concentration was inferred from ingredient order. No finished-product safety conclusion was made. Annex and CIR limits are ingredient-level conditions, not proof that a catalogue product meets them. Erythritol has no retrieved CIR or SCCS safety opinion. The aloe and EDTA texts are abstracts. The propylene glycol safety wording is an abstract, and the identity link depends on a spelling that is close to 1,2-propanediol rather than a laboratory match. The Procapil row leaves four named components without a retrieved assessment. Sixteen ingredient rows remain unresearched.
