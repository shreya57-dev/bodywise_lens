import { ExternalLink } from 'lucide-react'
import {
  accessedLabel,
  animalLabel,
  isCombinedEntry,
  isNotYetResearched,
  researchLabel,
  sourceTypeLabel,
  verificationLabel,
} from '../lib/labels.js'

function statusClass(ingredient) {
  if (ingredient.verification_status === 'partially_verified') {
    return 'status-partial'
  }
  if (ingredient.verification_status === 'verified') {
    return 'status-verified'
  }
  if (isNotYetResearched(ingredient)) {
    return 'status-gap'
  }
  if (ingredient.verification_status === 'unverified') {
    return 'status-unverified'
  }
  return 'status-unknown'
}

function statusText(ingredient) {
  if (isNotYetResearched(ingredient)) {
    return 'Not yet researched'
  }
  return verificationLabel(ingredient.verification_status)
}

export default function IngredientItem({ ingredient }) {
  const sources = Array.isArray(ingredient.sources) ? ingredient.sources : []
  const combined = isCombinedEntry(ingredient.inci_name)
  const partial = ingredient.verification_status === 'partially_verified'

  return (
    <li className="ingredient-item">
      <div className="ingredient-heading">
        <span className="order">{ingredient.display_order}</span>
        <div>
          <h3>{ingredient.inci_name}</h3>
          <ul className="status-row">
            <li>
              <span className={`status-badge ${statusClass(ingredient)}`}>{statusText(ingredient)}</span>
            </li>
            <li>
              <span
                className={`status-badge ${
                  ingredient.animal_derived_status === 'unknown' || !ingredient.animal_derived_status
                    ? 'status-unknown'
                    : 'status-known'
                }`}
              >
                {animalLabel(ingredient.animal_derived_status)}
              </span>
            </li>
          </ul>
        </div>
      </div>

      {combined && (
        <p className="blend-note">
          This published entry names more than one material. A source about one named component
          does not establish the function, safety, ratio, or origin of the whole entry.
        </p>
      )}

      {partial && (
        <p className="partial-note">
          Partially verified means some statements have a source. It does not mean this ingredient
          is safe, approved, or fully verified.
        </p>
      )}

      <dl>
        <div>
          <dt>Common name</dt>
          <dd>{researchLabel(ingredient.common_name)}</dd>
        </div>
        <div>
          <dt>Function</dt>
          <dd>{researchLabel(ingredient.function)}</dd>
        </div>
        <div className="span-all">
          <dt>Plain-language explanation</dt>
          <dd>{researchLabel(ingredient.plain_language_explanation)}</dd>
        </div>
        <div className="span-all">
          <dt>Safety information</dt>
          <dd>{researchLabel(ingredient.safety_information)}</dd>
        </div>
        <div>
          <dt>Animal-derived status</dt>
          <dd>{animalLabel(ingredient.animal_derived_status)}</dd>
        </div>
        <div>
          <dt>Verification</dt>
          <dd>{verificationLabel(ingredient.verification_status)}</dd>
        </div>
      </dl>

      <h4>Sources</h4>
      {sources.length === 0 ? (
        <p className="source-empty">No source reference is stored for this ingredient.</p>
      ) : (
        <ul className="source-list">
          {sources.map((source) => {
            const accessed = accessedLabel(source.accessed_at)
            return (
              <li key={source.id}>
                <a href={source.source_url} target="_blank" rel="noreferrer">
                  {source.source_title || 'Source'}
                  <ExternalLink aria-hidden="true" size={14} />
                </a>
                <p className="source-meta">
                  {sourceTypeLabel(source.source_type)}
                  {accessed ? ` · Accessed ${accessed}` : ''}
                </p>
                {!isBlankNote(source.notes) && <p className="source-note">{source.notes}</p>}
              </li>
            )
          })}
        </ul>
      )}
    </li>
  )
}

function isBlankNote(value) {
  return value == null || String(value).trim() === ''
}
