import { useEffect, useState } from 'react'
import {
  CONCERN_OPTIONS,
  RESULT_LABELS,
  evaluateSuitability,
  hasAnyPreference,
} from '../lib/suitability.js'

const EMPTY_FORM = {
  concernIds: [],
  customConcern: '',
  sensitivities: '',
  avoided: '',
  avoidAnimalDerived: false,
}

function resultClass(category) {
  if (category === 'known') {
    return 'suitability-known'
  }
  if (category === 'potential') {
    return 'suitability-potential'
  }
  if (category === 'noNameMatch') {
    return 'suitability-none'
  }
  if (category === 'storedNo') {
    return 'suitability-stored'
  }
  return 'suitability-insufficient'
}

function ResultCard({ category, title, explanation, missing }) {
  return (
    <article className={`suitability-result ${resultClass(category)}`}>
      <p className={`status-badge ${category === 'known' ? 'status-partial' : 'status-unknown'}`}>
        {RESULT_LABELS[category] || RESULT_LABELS.insufficient}
      </p>
      {title ? <h4>{title}</h4> : null}
      <p>{explanation}</p>
      <p className="section-note">Missing: {missing}</p>
    </article>
  )
}

function TermResults({ heading, items }) {
  if (items.length === 0) {
    return null
  }
  return (
    <div className="suitability-group">
      <h3>{heading}</h3>
      {items.map((item) => (
        <div key={item.term} className="suitability-term">
          {item.matches.length === 0 ? (
            <ResultCard
              category={item.category}
              title={item.term}
              explanation={item.explanation}
              missing={item.missing}
            />
          ) : (
            item.matches.map((match) => (
              <ResultCard
                key={`${item.term}-${match.ingredientId}`}
                category={match.category}
                title={`${item.term} · ${match.displayOrder}. ${match.inciName}`}
                explanation={match.explanation}
                missing={match.missing}
              />
            ))
          )}
        </div>
      ))}
    </div>
  )
}

export default function SuitabilityGuidance({ productKey, ingredients }) {
  const [concernIds, setConcernIds] = useState(EMPTY_FORM.concernIds)
  const [customConcern, setCustomConcern] = useState(EMPTY_FORM.customConcern)
  const [sensitivities, setSensitivities] = useState(EMPTY_FORM.sensitivities)
  const [avoided, setAvoided] = useState(EMPTY_FORM.avoided)
  const [avoidAnimalDerived, setAvoidAnimalDerived] = useState(EMPTY_FORM.avoidAnimalDerived)
  const [result, setResult] = useState(null)
  const [formError, setFormError] = useState('')

  useEffect(() => {
    setConcernIds(EMPTY_FORM.concernIds)
    setCustomConcern(EMPTY_FORM.customConcern)
    setSensitivities(EMPTY_FORM.sensitivities)
    setAvoided(EMPTY_FORM.avoided)
    setAvoidAnimalDerived(EMPTY_FORM.avoidAnimalDerived)
    setResult(null)
    setFormError('')
  }, [productKey])

  function toggleConcern(id) {
    setConcernIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  function resetForm() {
    setConcernIds(EMPTY_FORM.concernIds)
    setCustomConcern(EMPTY_FORM.customConcern)
    setSensitivities(EMPTY_FORM.sensitivities)
    setAvoided(EMPTY_FORM.avoided)
    setAvoidAnimalDerived(EMPTY_FORM.avoidAnimalDerived)
    setResult(null)
    setFormError('')
  }

  function onSubmit(event) {
    event.preventDefault()
    const preferences = {
      concernIds,
      customConcern,
      sensitivities,
      avoided,
      avoidAnimalDerived,
    }
    if (!hasAnyPreference(preferences)) {
      setResult(null)
      setFormError(
        'Enter a concern, a sensitivity, an ingredient to avoid, or the animal-derived preference.',
      )
      return
    }
    setFormError('')
    setResult(evaluateSuitability(ingredients, preferences))
  }

  return (
    <section className="detail-section" aria-labelledby="suitability-heading">
      <h2 id="suitability-heading">Suitability guidance</h2>
      <p className="section-note">
        Compare your preferences with the names and animal-derived status stored for this product.
        This is an information tool, not medical advice. It does not replace consultation with a
        qualified clinician, and it does not say to stop a prescribed treatment.
      </p>

      <form className="suitability-form" onSubmit={onSubmit}>
        <fieldset>
          <legend>Skin or hair concerns</legend>
          <div className="check-list">
            {CONCERN_OPTIONS.map((option) => (
              <label key={option.id} className="check-row">
                <input
                  type="checkbox"
                  checked={concernIds.includes(option.id)}
                  onChange={() => toggleConcern(option.id)}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
          <label className="field">
            Other concern
            <input
              type="text"
              value={customConcern}
              onChange={(event) => setCustomConcern(event.target.value)}
              autoComplete="off"
            />
          </label>
        </fieldset>

        <label className="field">
          Known sensitivities
          <textarea
            value={sensitivities}
            onChange={(event) => setSensitivities(event.target.value)}
            rows={3}
          />
          <span className="field-hint">Separate names with commas. Only published ingredient names are compared.</span>
        </label>

        <label className="field">
          Ingredients to avoid
          <textarea
            value={avoided}
            onChange={(event) => setAvoided(event.target.value)}
            rows={3}
          />
          <span className="field-hint">Separate names with commas. The word fragrance checks Perfume, Fragrance, and IFRA Certified Fragrance only.</span>
        </label>

        <label className="check-row">
          <input
            type="checkbox"
            checked={avoidAnimalDerived}
            onChange={(event) => setAvoidAnimalDerived(event.target.checked)}
          />
          <span>I prefer to avoid animal-derived ingredients</span>
        </label>

        {formError ? (
          <p className="inline-error" role="alert">
            {formError}
          </p>
        ) : null}

        <div className="suitability-actions">
          <button type="submit">Check these preferences</button>
          <button type="button" className="button-quiet" onClick={resetForm}>
            Reset preferences
          </button>
        </div>
      </form>

      {result ? (
        <div className="suitability-results" aria-live="polite">
          <h3>Results</h3>
          {result.concerns.length > 0 ? (
            <div className="suitability-group">
              <h3>Concerns</h3>
              {result.concerns.map((item) => (
                <ResultCard
                  key={item.label}
                  category={item.category}
                  title={item.label}
                  explanation={item.explanation}
                  missing={item.missing}
                />
              ))}
            </div>
          ) : null}
          <TermResults heading="Sensitivities" items={result.sensitivities} />
          <TermResults heading="Ingredients to avoid" items={result.avoided} />
          {result.animal ? (
            <div className="suitability-group">
              <h3>Animal-derived ingredients</h3>
              {result.animal.yes.map((item) => (
                <ResultCard
                  key={item.ingredientId}
                  category={item.category}
                  title={item.inciName}
                  explanation={item.explanation}
                  missing={item.missing}
                />
              ))}
              {result.animal.no.map((item) => (
                <ResultCard
                  key={item.ingredientId}
                  category={item.category}
                  title={item.inciName}
                  explanation={item.explanation}
                  missing={item.missing}
                />
              ))}
              <ResultCard
                category={result.animal.unknown.category}
                explanation={result.animal.unknown.explanation}
                missing={result.animal.unknown.missing}
              />
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}
