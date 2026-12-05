const SOURCE_TYPE_LABELS = {
  brand_product_page: 'Brand product page',
  published_safety_assessment: 'Published safety assessment',
  ingredient_inventory: 'Ingredient inventory',
  cosmetics_regulation_annex: 'Cosmetics regulation annex',
  labeling_glossary: 'Labeling glossary',
  scientific_committee_opinion: 'Scientific committee opinion',
  regulatory_guidance: 'Regulatory guidance',
  draft_safety_assessment: 'Draft safety assessment',
  assessment_index: 'Assessment index',
  industry_standard: 'Industry standard',
  color_additive_regulation: 'Color additive regulation',
}

export function isBlank(value) {
  return value == null || String(value).trim() === ''
}

export function researchLabel(value) {
  if (isBlank(value)) {
    return 'Not yet researched'
  }
  return value
}

export function animalLabel(value) {
  if (value === 'yes') {
    return 'Yes'
  }
  if (value === 'no') {
    return 'No'
  }
  return 'Origin not verified'
}

export function verificationLabel(value) {
  if (value === 'verified') {
    return 'Verified'
  }
  if (value === 'partially_verified') {
    return 'Partially verified'
  }
  if (value === 'unverified') {
    return 'Unverified'
  }
  return 'Unknown'
}

export function isNotYetResearched(ingredient) {
  return (
    ingredient?.verification_status === 'unverified' &&
    isBlank(ingredient.common_name) &&
    isBlank(ingredient.function) &&
    isBlank(ingredient.plain_language_explanation) &&
    isBlank(ingredient.safety_information)
  )
}

export function isCombinedEntry(name) {
  const text = String(name || '')
  return /\(and\)/i.test(text) || /\s&\s/.test(text)
}

export function sourceTypeLabel(value) {
  if (isBlank(value)) {
    return 'Source'
  }
  return SOURCE_TYPE_LABELS[value] || String(value).replaceAll('_', ' ')
}

export function accessedLabel(value) {
  if (isBlank(value)) {
    return ''
  }
  const match = String(value).match(/^(\d{4}-\d{2}-\d{2})/)
  return match ? match[1] : String(value)
}
