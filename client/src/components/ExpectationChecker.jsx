const NOT_ESTABLISHED = 'Not independently established from the sources currently available.'

function recordedText(value, emptyMessage) {
  if (value == null || String(value).trim() === '') {
    return emptyMessage
  }
  return value
}

export default function ExpectationChecker({ product }) {
  return (
    <section className="detail-section" aria-labelledby="expectation-heading">
      <h2 id="expectation-heading">Expectation checker</h2>
      <p className="section-note">
        A benefit written on the product page is the brand&apos;s statement. It is not automatically
        an independently proven result. This checker does not diagnose a condition, and it does not
        promise that a product is safe or effective for you.
      </p>

      <div className="expectation-list">
        <article className="expectation-block expectation-brand">
          <p className="status-badge status-partial">Brand statement</p>
          <h3>Intended benefits</h3>
          <p>
            {recordedText(
              product.intended_benefits,
              'No brand-stated benefit has been recorded for this product.',
            )}
          </p>
        </article>

        <article className="expectation-block expectation-published">
          <p className="status-badge status-known">Published on the product page</p>
          <h3>Usage</h3>
          <p>
            {recordedText(
              product.usage_instructions,
              'No usage instructions have been recorded for this product.',
            )}
          </p>
          <h3>Precautions</h3>
          <p>
            {recordedText(
              product.precautions,
              'No precautions have been recorded for this product.',
            )}
          </p>
        </article>

        <article className="expectation-block expectation-unknown">
          <p className="status-badge status-unknown">Unknown</p>
          <h3>Independent evidence</h3>
          <p>{NOT_ESTABLISHED}</p>
          <p className="section-note">
            The sources stored for this product are the brand page and ingredient-level references.
            They do not include a finished-product study, so they do not establish the results named
            in the brand statement. No extra result or harm has been added here.
          </p>
        </article>
      </div>
    </section>
  )
}
