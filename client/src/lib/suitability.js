import { isCombinedEntry, verificationLabel } from './labels.js'

export const CONCERN_OPTIONS = [
  { id: 'odour', label: 'Body odour' },
  { id: 'pigmentation', label: 'Underarm pigmentation' },
  { id: 'hair-fall', label: 'Hair fall or thinning' },
  { id: 'volume', label: 'Hair volume' },
  { id: 'acne', label: 'Body acne' },
  { id: 'texture', label: 'Rough texture or strawberry skin' },
  { id: 'dark-patches', label: 'Dark patches or the look of tanning' },
]

const FRAGRANCE_NAMES = ['perfume', 'fragrance', 'ifra certified fragrance']

export const RESULT_LABELS = {
  known: 'Known preference match',
  potential: 'Potential conflict',
  insufficient: 'Insufficient information',
  noNameMatch: 'No listed name matched',
  storedNo: 'Stored status says no',
}

export function normalizeTerm(value) {
  return String(value ?? '')
    .toLocaleLowerCase('en-US')
    .replace(/\s+/g, ' ')
    .trim()
}

export function parseTerms(text) {
  const terms = []
  const seen = new Set()
  for (const part of String(text ?? '').split(/[,;\n]+/)) {
    const term = normalizeTerm(part)
    if (term.length < 2 || seen.has(term)) {
      continue
    }
    seen.add(term)
    terms.push(term)
  }
  return terms
}

export function hasAnyPreference(preferences) {
  const concernIds = Array.isArray(preferences?.concernIds) ? preferences.concernIds : []
  return (
    concernIds.length > 0 ||
    normalizeTerm(preferences?.customConcern).length > 0 ||
    parseTerms(preferences?.sensitivities).length > 0 ||
    parseTerms(preferences?.avoided).length > 0 ||
    preferences?.avoidAnimalDerived === true
  )
}

function wholeWord(haystack, term) {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'i').test(haystack)
}

function termAsWritten(source, term) {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = String(source ?? '').match(new RegExp(`(?:^|[^A-Za-z0-9])(${escaped})(?=[^A-Za-z0-9]|$)`, 'i'))
  return match ? match[1] : term
}

function verificationSentence(status) {
  const label = verificationLabel(status)
  if (status === 'verified') {
    return `Verification is ${label}.`
  }
  return `Verification is ${label}. That is not fully verified.`
}

function nameMatch(ingredient, term) {
  const inci = normalizeTerm(ingredient?.inci_name)
  const common = normalizeTerm(ingredient?.common_name)
  const alias = term === 'fragrance' && FRAGRANCE_NAMES.includes(inci)
  const exactInci = inci.length > 0 && inci === term
  const exactCommon = common.length > 0 && common === term
  const wordInci = inci.length > 0 && wholeWord(inci, term)
  const wordCommon = common.length > 0 && wholeWord(common, term)

  if (!exactInci && !exactCommon && !wordInci && !wordCommon && !alias) {
    return null
  }

  const exactStoredName = exactInci || exactCommon || alias
  const category = !exactStoredName && isCombinedEntry(ingredient.inci_name) ? 'potential' : 'known'
  const name = ingredient.inci_name
  const verification = verificationSentence(ingredient.verification_status)

  if (alias) {
    return {
      category,
      explanation: `The word fragrance matches the stored name “${name}”. Only the stored names Perfume, Fragrance, and IFRA Certified Fragrance are used for that word. The product title was not used. ${verification}`,
      missing:
        'The materials inside this fragrance listing are not identified, and the amount in the product is not stored.',
    }
  }

  if (category === 'potential') {
    return {
      category,
      explanation: `The published entry “${name}” names more than one material and includes “${term}”. ${verification} A component name does not establish the whole entry.`,
      missing: 'The amount of this material in the combined entry is not stored.',
    }
  }

  if (!exactInci && !exactCommon) {
    const inTerm = wordInci ? termAsWritten(ingredient.inci_name, term) : ''
    const commonTerm = wordCommon ? termAsWritten(ingredient.common_name, term) : ''
    const shown = inTerm || commonTerm
    const where = inTerm
      ? `The published ingredient entry “${name}” contains the term “${shown}” in its name.`
      : `The stored common name “${ingredient.common_name}” contains the term “${shown}”. The published ingredient entry is “${name}”.`
    return {
      category,
      explanation: `${where} This does not establish the amount or whether it is present as a separately listed ingredient. ${verification}`,
      missing: 'A separate ingredient listing and a stored amount for this term.',
    }
  }

  return {
    category,
    explanation: `The stored name “${name}” matches “${term}”. ${verification} A name match is not a finding that the product is safe or suitable.`,
    missing: 'The amount in the product is not stored. This comparison does not show how a person will react.',
  }
}

function assessTerm(ingredients, term, kind) {
  const matches = []
  for (const ingredient of ingredients) {
    const match = nameMatch(ingredient, term)
    if (!match) {
      continue
    }
    matches.push({
      ingredientId: ingredient.id,
      inciName: ingredient.inci_name,
      displayOrder: ingredient.display_order,
      verificationStatus: ingredient.verification_status,
      category: match.category,
      explanation: match.explanation,
      missing: match.missing,
    })
  }

  matches.sort((left, right) => (left.displayOrder ?? 0) - (right.displayOrder ?? 0))

  if (matches.length === 0) {
    if (kind === 'avoid') {
      return {
        term,
        category: 'noNameMatch',
        matches,
        explanation: `No published ingredient name matched “${term}”. Product titles were not used.`,
        missing:
          'A stored ingredient name that matches this word. No match does not mean the product is safe, clear, or suitable.',
      }
    }
    return {
      term,
      category: 'insufficient',
      matches,
      explanation: `No published ingredient name matched “${term}”. Safety text was not used to guess a reaction.`,
      missing: 'A stored ingredient name that matches this sensitivity. A personal reaction is not established.',
    }
  }

  return { term, category: null, matches }
}

function concernResult(label) {
  return {
    label,
    category: 'insufficient',
    explanation: `“${label}” is recorded as a concern. No finished-product outcome in this catalogue establishes that this product addresses it. Ingredient functions and brand wording were not used.`,
    missing: 'A sourced finished-product outcome for this concern.',
  }
}

function assessAnimal(ingredients) {
  const yes = []
  const no = []
  let unknownCount = 0

  for (const ingredient of ingredients) {
    if (ingredient.animal_derived_status === 'yes') {
      yes.push({
        ingredientId: ingredient.id,
        inciName: ingredient.inci_name,
        displayOrder: ingredient.display_order,
        verificationStatus: ingredient.verification_status,
        category: 'known',
        explanation: `The stored animal-derived status for “${ingredient.inci_name}” is yes. ${verificationSentence(ingredient.verification_status)} The name was not used to decide origin.`,
        missing: 'This status is not a safety finding.',
      })
    } else if (ingredient.animal_derived_status === 'no') {
      no.push({
        ingredientId: ingredient.id,
        inciName: ingredient.inci_name,
        displayOrder: ingredient.display_order,
        verificationStatus: ingredient.verification_status,
        category: 'storedNo',
        explanation: `The stored animal-derived status for “${ingredient.inci_name}” is no. This is not a vegan claim and it is not a safety finding. The name was not used to decide origin.`,
        missing: 'A vegan conclusion is not stored.',
      })
    } else {
      unknownCount += 1
    }
  }

  yes.sort((left, right) => (left.displayOrder ?? 0) - (right.displayOrder ?? 0))
  no.sort((left, right) => (left.displayOrder ?? 0) - (right.displayOrder ?? 0))

  return {
    yes,
    no,
    unknownCount,
    unknown: {
      category: 'insufficient',
      explanation: `${unknownCount} listed ${unknownCount === 1 ? 'ingredient has' : 'ingredients have'} animal-derived status unknown. Origin was not inferred from ingredient names.`,
      missing:
        'A source that identifies the material actually used. Unknown origin is not a vegan finding and is not proof the product is free of animal-derived ingredients.',
    },
  }
}

export function evaluateSuitability(ingredients, preferences) {
  const rows = Array.isArray(ingredients) ? ingredients : []
  const selectedIds = new Set(Array.isArray(preferences?.concernIds) ? preferences.concernIds : [])
  const concerns = CONCERN_OPTIONS.filter((option) => selectedIds.has(option.id)).map((option) =>
    concernResult(option.label),
  )
  const custom = normalizeTerm(preferences?.customConcern)
  if (custom) {
    const customLabel = String(preferences.customConcern).replace(/\s+/g, ' ').trim()
    const alreadyListed = concerns.some((item) => normalizeTerm(item.label) === custom)
    if (!alreadyListed) {
      concerns.push(concernResult(customLabel))
    }
  }

  return {
    concerns,
    sensitivities: parseTerms(preferences?.sensitivities).map((term) => assessTerm(rows, term, 'sensitivity')),
    avoided: parseTerms(preferences?.avoided).map((term) => assessTerm(rows, term, 'avoid')),
    animal: preferences?.avoidAnimalDerived === true ? assessAnimal(rows) : null,
  }
}
