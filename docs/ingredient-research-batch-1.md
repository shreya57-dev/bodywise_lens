# Ingredient research batch 1

Accessed 2026-12-05. This batch updates five existing ingredient rows. It does not change ingredient names, product links, product descriptions, or `animal_derived_status`.

Independent sources are separate from the brand product-page sources already stored for each ingredient. A brand page shows that the ingredient name appears on a product list. It is not the evidence for the function or safety text added here.

All five rows are `partially_verified`. A source supports part of the record, and other attributes remain unknown. None is marked `verified`. `animal_derived_status` remains `unknown` for all five because no source identified the material used in these products.

## Database result

The update script was run twice.

| Check | First run | Second run |
| --- | --- | --- |
| Ingredient rows updated | 5 | 5, same text |
| New research sources | 9 | 0 |
| Research sources already present | 0 | 9 |
| Ingredients with research text outside these five | 0 | 0 |
| Rows with animal-derived status other than unknown | 0 | 0 |
| Product-ingredient links | 113 | 113 |
| Brand product-page sources | 113 | 113 |
| Products | 6 | 6 |

Brand sources still attached to the five rows: Salicylic Acid 4, Lactic Acid 3, Glycerin 5, Propylene Glycol 4, Perfume 3.

## Salicylic Acid

Common name stored: 2-hydroxybenzoic acid. Verification: partially verified.

| Source | Accessed | What it supports | What it does not support |
| --- | --- | --- | --- |
| [SCCS/1646/22](https://health.ec.europa.eu/publications/salicylic-acid-cas-no-69-72-7-ec-no-200-712-3_en) | 2026-12-05 | Preservative use at 0.5% under the restrictions then in place. Stated non-preservative limits of 3.0% for rinse-off hair products, 2.0% for other products except listed categories, and 0.5% for body lotion, eye makeup, lipstick, oral products, and non-spray deodorant. Eye irritation with potential for serious eye damage. Exclusion of sprayable products that may expose the lungs. Concern for ages 3–10 because exposure data were absent. The opinion covers salicylic acid, not other salicylates or salts. | The concentration, pH, or safety of any finished product in this catalogue. |
| [CIR tentative assessment, December 2018](https://www.cir-safety.org/sites/default/files/salicy122018tent.pdf) | 2026-12-05 | Reported functions include hair and skin conditioning, and less often preservative or fragrance use. The draft conclusion is conditional: safe in the practices of use and concentration described when formulated to be non-irritating and non-sensitizing, which may use a quantitative risk assessment. | A final CIR conclusion. The file was a draft open for comment. It also does not assess these products. |

Still unknown: the source of the salicylic acid used in these products, the concentration and pH in each formula, and whether any formula meets the irritation, sensitization, spray, or age conditions.

## Lactic Acid

Common name stored: lactic acid. Verification: partially verified.

| Source | Accessed | What it supports | What it does not support |
| --- | --- | --- | --- |
| [FDA AHA labeling guidance, January 2005](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/guidance-industry-labeling-cosmetics-containing-alpha-hydroxy-acids) | 2026-12-05 | Lactic acid is an alpha hydroxy acid used in cosmetics. FDA recommends a sunburn-alert label because AHA cosmetics may increase sun sensitivity during use and for up to a week afterward. FDA quotes a 1998 CIR conclusion: glycolic and lactic acid, their common salts, and simple esters are safe at up to 10% and final pH of at least 3.5 when sun sensitivity is avoided or daily sun protection is directed, and salon products at up to 30% and pH of at least 3.0 for brief professional use with sun protection. The guidance says it is a recommendation, not a binding rule, and that much of the clinical evidence used glycolic acid. | A measurement of lactic acid concentration or pH in any stored product. Proof that these products increase sun sensitivity. |
| [CIR alpha hydroxy acid panel page](https://www.cir-safety.org/panelbook/safety-assessment-alpha-hydroxy-acids-used-cosmetics) | 2026-12-05 | The page title identifies a CIR assessment of alpha hydroxy acids. | The assessment text. The page did not return the report, so the CIR conclusion above is taken from FDA's quotation. |

Still unknown: animal, plant, or synthetic origin; concentration; pH; and whether sun-protection directions apply to each product.

## Glycerin

Common name stored: glycerin. Verification: partially verified.

| Source | Accessed | What it supports | What it does not support |
| --- | --- | --- | --- |
| [PubMed 31840548](https://pubmed.ncbi.nlm.nih.gov/31840548/) | 2026-12-05 | Reported functions: denaturant, fragrance ingredient, hair conditioning agent, humectant, oral care agent, oral health-care drug, skin protectant, skin-conditioning humectant, and viscosity-decreasing agent. The CIR panel concluded glycerin is safe in the practices of use and concentration described in that assessment. | Safety outside those described practices. The concentration in these products. The raw-material source. |
| [Journal page, DOI 10.1177/1091581819883820](https://journals.sagepub.com/doi/10.1177/1091581819883820) | 2026-12-05 | The same CIR assessment and the same qualified conclusion. | A separate study. This is the published article behind the PubMed record. |

Still unknown: which of the reported functions applies in each product, the concentration used, and whether the glycerin is plant, animal, or synthetic.

## Propylene Glycol

Common name stored: propylene glycol. Verification: partially verified.

| Source | Accessed | What it supports | What it does not support |
| --- | --- | --- | --- |
| [PubMed 23064775](https://pubmed.ncbi.nlm.nih.gov/23064775/) | 2026-12-05 | Reported functions: skin-conditioning agent, viscosity-decreasing agent, solvent, and fragrance ingredient. The abstract says propylene glycol is generally nontoxic and noncarcinogenic, that clinical studies did not show dermal sensitization at use concentrations, and that irritation concerns remained. The conclusion covers propylene glycol, tripropylene glycol, and polypropylene glycols of three or more units when formulated to be non-irritating. | The full paper. Whether these products are formulated to be non-irritating. The raw-material source. |
| Journal page, DOI 10.1177/1091581812461381 | 2026-12-05 | Nothing was taken from this page. | The page timed out and was not used as evidence. It was not added as a source row. |

Still unknown: concentration, irritation potential in these formulas, and material origin.

## Perfume

Common name stored: fragrance mixture. Verification: partially verified. The word mixture describes the kind of ingredient IFRA discusses. It is not a decoded formula.

| Source | Accessed | What it supports | What it does not support |
| --- | --- | --- | --- |
| [IFRA Standards](https://ifrafragrance.org/initiatives-positions/safe-use-fragrance-science/ifra-standards) | 2026-12-05 | IFRA Standards are a risk-management system that can limit, restrict, or ban certain fragrance materials when there is a concern. Companies remain responsible for the safety of products they place on the market. | The materials inside a listing named Perfume. Compliance of these products. A fragrance-free claim. |
| [Understanding the IFRA Standards](https://ifrafragrance.org/understanding-standards) | 2026-12-05 | A conformity certificate applies to a fragrance mixture, does not replace a safety assessment, and is not issued by IFRA itself. The standards are voluntary and do not replace national or local law. | The composition of Perfume in this catalogue, or proof that a product titled fragrance-free contains no fragrance materials. |

The two underarm products are still titled as fragrance-free while their stored lists include Perfume. These IFRA pages do not resolve that conflict.

Still unknown: every fragrance material in the listing, whether any material is restricted, whether a supplier certificate exists, and the material origin.
