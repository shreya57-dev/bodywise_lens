import { useEffect, useId, useRef, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { ApiError, askAssistant } from '../api/catalogue.js'
import { sourceTypeLabel } from '../lib/labels.js'

const MAX_QUESTION_LENGTH = 2000
const MAX_TURNS = 6

function suggestedQuestions(ingredients) {
  const named = Array.isArray(ingredients)
    ? ingredients.find((ingredient) => String(ingredient?.inci_name || '').trim())
    : null
  const ingredientQuestion = named
    ? `What does ${named.inci_name} do?`
    : 'What does [ingredient] do?'

  return [
    'What ingredients does this product contain?',
    ingredientQuestion,
    'Does this product help with pigmentation?',
    'What precautions should I know?',
    'Is the animal-derived origin of its ingredients verified?',
  ]
}

function recentTurnsFrom(messages) {
  return messages.slice(-MAX_TURNS).map((message) => ({
    role: message.role === 'assistant' ? 'assistant' : 'user',
    text: message.text,
  }))
}

function safeSourceUrl(value) {
  if (typeof value !== 'string') {
    return ''
  }
  try {
    const url = new URL(value)
    if (url.protocol === 'https:' || url.protocol === 'http:') {
      return url.href
    }
  } catch {
    return ''
  }
  return ''
}

function citationIdentity(citation) {
  const url = safeSourceUrl(citation?.sourceUrl).replace(/\/+$/, '').toLowerCase()
  const text = (value) => String(value ?? '').replace(/\s+/g, ' ').trim().toLowerCase()
  return [url, text(citation?.sourceType), text(citation?.sourceTitle), text(citation?.notes)].join('\n')
}

function citationList(value) {
  if (!Array.isArray(value)) {
    return []
  }
  const seen = new Set()
  const citations = []
  for (const citation of value) {
    if (!citation || typeof citation !== 'object') {
      continue
    }
    const identity = citationIdentity(citation)
    if (seen.has(identity)) {
      continue
    }
    seen.add(identity)
    citations.push(citation)
  }
  return citations
}

function unavailableList(value) {
  if (!Array.isArray(value)) {
    return []
  }
  const seen = new Set()
  const items = []
  for (const item of value) {
    if (typeof item !== 'string') {
      continue
    }
    const text = item.trim()
    if (!text || seen.has(text)) {
      continue
    }
    seen.add(text)
    items.push(text)
  }
  return items
}

function gapsBeyondAnswer(answer, gaps) {
  const spoken = String(answer || '').toLowerCase().replace(/\s+/g, ' ')
  return gaps.filter((gap) => {
    const compact = gap.toLowerCase().replace(/\s+/g, ' ')
    return !spoken.includes(compact.slice(0, Math.min(compact.length, 48)))
  })
}

export default function AssistantChat({ slug, ingredients }) {
  const questionId = useId()
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const [pending, setPending] = useState(false)
  const [requestError, setRequestError] = useState(null)
  const requestId = useRef(0)
  const pendingRef = useRef(false)
  const suggestions = suggestedQuestions(ingredients)

  useEffect(() => {
    requestId.current += 1
    pendingRef.current = false
    setMessages([])
    setDraft('')
    setPending(false)
    setRequestError(null)
  }, [slug])

  async function sendQuestion(rawQuestion) {
    const question = rawQuestion.trim()
    if (pendingRef.current) {
      return
    }
    if (!question) {
      setRequestError({ status: 400, message: 'Enter a question.' })
      return
    }
    if (question.length > MAX_QUESTION_LENGTH) {
      setRequestError({ status: 400, message: 'Question is too long.' })
      return
    }

    const turns = recentTurnsFrom(messages)
    const currentRequest = requestId.current + 1
    requestId.current = currentRequest
    pendingRef.current = true
    setPending(true)
    setRequestError(null)
    setMessages((current) => [
      ...current,
      { id: `customer-${currentRequest}`, role: 'customer', text: question },
    ])
    setDraft('')

    try {
      const data = await askAssistant({ slug, question, recentTurns: turns })
      if (requestId.current !== currentRequest) {
        return
      }
      setMessages((current) => [
        ...current,
        {
          id: `assistant-${currentRequest}`,
          role: 'assistant',
          text: data.answer,
          citations: citationList(data.citations),
          unavailable: unavailableList(data.unavailable),
        },
      ])
    } catch (error) {
      if (requestId.current !== currentRequest) {
        return
      }
      const status = error instanceof ApiError ? error.status : 0
      const message = error instanceof ApiError ? error.message : 'The assistant request failed.'
      setRequestError({ status, message })
    } finally {
      if (requestId.current === currentRequest) {
        pendingRef.current = false
        setPending(false)
      }
    }
  }

  function onSubmit(event) {
    event.preventDefault()
    sendQuestion(draft)
  }

  function onKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      sendQuestion(draft)
    }
  }

  return (
    <section className="detail-section assistant-panel" aria-labelledby="assistant-heading">
      <h2 id="assistant-heading">Bodywise Lens AI Assistant</h2>
      <p className="section-note">
        Answers are based on the Bodywise Lens records for this product. They can be incomplete.
        This assistant does not diagnose a condition, and it does not say that a product is safe,
        vegan, hypoallergenic, or suitable for you.
      </p>

      {messages.length === 0 && (
        <p className="assistant-empty">Ask a question about this product. The conversation stays on this page only.</p>
      )}

      <div className="assistant-log" aria-live="polite">
        {messages.map((message) =>
          message.role === 'customer' ? (
            <article className="assistant-message assistant-customer" key={message.id}>
              <h3>You</h3>
              <p>{message.text}</p>
            </article>
          ) : (
            <article className="assistant-message assistant-reply" key={message.id}>
              <h3>Bodywise Lens AI Assistant</h3>
              <p>{message.text}</p>
              {gapsBeyondAnswer(message.text, message.unavailable).length > 0 && (
                <div>
                  <h4>Not confirmed from these records</h4>
                  <ul>
                    {gapsBeyondAnswer(message.text, message.unavailable).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
              {message.citations.length > 0 && (
                <div>
                  <h4>Sources</h4>
                  <ul className="assistant-citations">
                    {message.citations.map((citation) => {
                      const href = safeSourceUrl(citation.sourceUrl)
                      const title = citation.sourceTitle || 'Stored source'
                      return (
                        <li key={`${message.id}-${citation.sourceId || title}`}>
                          {href ? (
                            <a href={href} target="_blank" rel="noopener noreferrer">
                              {title}
                              <ExternalLink aria-hidden="true" size={16} />
                              <span className="visually-hidden"> Opens in a new tab</span>
                            </a>
                          ) : (
                            <p>{title}</p>
                          )}
                          <p className="source-meta">{sourceTypeLabel(citation.sourceType)}</p>
                          {citation.notes ? <p className="source-note">{citation.notes}</p> : null}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )}
            </article>
          ),
        )}
        {pending && (
          <p className="status" role="status">
            Looking through the Bodywise Lens records for this product.
          </p>
        )}
      </div>

      {requestError && (
        <p className={requestError.status === 503 ? 'assistant-config' : 'inline-error'} role="alert">
          {requestError.status === 503
            ? 'The assistant is not configured on the server, so it cannot answer yet.'
            : requestError.message}
        </p>
      )}

      <form className="assistant-form" onSubmit={onSubmit}>
        <label htmlFor={questionId}>Question</label>
        <textarea
          id={questionId}
          value={draft}
          rows={3}
          maxLength={MAX_QUESTION_LENGTH}
          disabled={pending}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={onKeyDown}
        />
        <div className="assistant-actions">
          <button type="submit" disabled={pending}>
            {pending ? 'Sending' : 'Send'}
          </button>
        </div>
      </form>

      <div className="assistant-suggestions">
        <h3>Suggested questions</h3>
        <div className="chip-row">
          {suggestions.map((question) => (
            <button
              key={question}
              type="button"
              className="chip"
              disabled={pending}
              onClick={() => sendQuestion(question)}
            >
              {question}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
