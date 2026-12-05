export function researchLabel(value) {
  if (value == null || String(value).trim() === '') {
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
  return 'Unknown'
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
