import { ArrowUpRight, Check, Copy as CopyIcon } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import config, { EMAIL, SOCIALS, intents } from '../utils/site'
import { Heading, Action } from '../components/ui/Actions'
import { useReady } from '../hooks/useReady'
import { empty, fields, validate, draft } from '../js/form-handler'

const mode = config.emailjs ? 'send' : EMAIL ? 'mail' : 'draft'
const labels = { send: 'Send message', mail: 'Open email app', draft: 'Prepare draft' }
const explanations = {
  draft: 'Prepare a draft you can copy on this device. Nothing is sent.',
  mail: 'Your email app will open with a draft for you to review and send.',
  send: 'EmailJS processes your details to deliver this message. Please leave out sensitive information.',
}

function CopyButton({ text, label, target }) {
  const [status, setStatus] = useState('')
  const operation = useRef(0)
  const ready = useReady()

  useEffect(() => {
    if (!status) return
    const timer = setTimeout(() => setStatus(''), 5000)
    return () => clearTimeout(timer)
  }, [status])

  useEffect(() => {
    setStatus('')
    return () => {
      operation.current += 1
    }
  }, [text])

  async function copy() {
    const current = ++operation.current
    setStatus('')
    try {
      await navigator.clipboard.writeText(text)
      if (current === operation.current) setStatus('Copied.')
    } catch {
      if (current !== operation.current) return
      const element = target.current
      if (element?.select) {
        element.focus()
        element.select()
      } else if (element) {
        const range = document.createRange()
        range.selectNodeContents(element)
        const selection = window.getSelection()
        selection?.removeAllRanges()
        selection?.addRange(range)
      }
      setStatus('Use your device’s Copy command to copy the selected text.')
    }
  }

  return (
    <div className="copy-control">
      {ready && (
        <button type="button" className="text-link" onClick={copy}>
          {status === 'Copied.' ? (
            <Check size={17} aria-hidden />
          ) : (
            <CopyIcon size={17} aria-hidden />
          )}
          {label}
        </button>
      )}
      <span className="block text-sm" role="status">
        {status}
      </span>
    </div>
  )
}

function DirectChannels() {
  const address = useRef(null)
  if (!EMAIL && !SOCIALS.length) return null
  return (
    <aside className="contact-sidebar on-dark" aria-labelledby="direct-channels">
      <h2 className="type-section" id="direct-channels">
        {EMAIL ? 'Direct channels' : 'Elsewhere'}
      </h2>
      {EMAIL && (
        <>
          <a ref={address} className="text-link contact-address" href={'mailto:' + EMAIL}>
            {EMAIL}
          </a>
          <CopyButton text={EMAIL} label="Copy email address" target={address} />
        </>
      )}
      {SOCIALS.map(({ name, href }) => (
        <a
          key={href}
          className="contact-social"
          target="_blank"
          rel="noopener noreferrer"
          href={href}
        >
          {name} <ArrowUpRight aria-hidden size={18} />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ))}
    </aside>
  )
}

function ContactField({ field, index, value, error, onChange }) {
  const [id, label, max, type, autoComplete] = field
  const multiline = type === 'textarea'
  const Tag = multiline ? 'textarea' : 'input'
  return (
    <div className={index > 1 || multiline ? 'wide' : undefined}>
      <div className="field-heading">
        <label htmlFor={id}>
          <span aria-hidden className="type-meta">
            {String(index + 1).padStart(2, '0')} /{' '}
          </span>
          {label}
        </label>
        {multiline && max > 0 && (
          <span className="type-meta field-count" id={id + '-count'}>
            {value.length} / {max}
            <span className="sr-only"> characters</span>
          </span>
        )}
      </div>
      <Tag
        className="contact-field"
        id={id}
        name={id}
        required
        maxLength={max}
        autoComplete={autoComplete}
        {...(multiline ? { rows: 6 } : { type })}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? id + '-error' : multiline && max > 0 ? id + '-count' : undefined}
      />
      {error && (
        <p className="field-error" id={id + '-error'}>
          {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  const { search } = useLocation()
  const ready = useReady()
  const requested = new URLSearchParams(search).get('intent')
  const intent = ready && intents.find(([value]) => value === requested)
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [copy, setCopy] = useState('')
  const formRef = useRef(null)
  const draftRef = useRef(null)
  const customSubject = useRef(false)
  const locked = useRef(false)
  const pending = status === 'sending'

  useEffect(() => {
    if (!ready || customSubject.current || locked.current) return
    const subject = intent?.[1] || ''
    setForm((previous) => (previous.subject === subject ? previous : { ...previous, subject }))
    setCopy('')
    setStatus('idle')
    setErrors({})
  }, [intent, ready])

  useEffect(() => {
    if (status === 'invalid') formRef.current?.querySelector('[aria-invalid="true"]')?.focus()
    if (status === 'draft' && mode === 'draft') draftRef.current?.focus()
  }, [errors, status])

  function edit(event) {
    const { name, value } = event.target
    if (name === 'subject') customSubject.current = true
    setForm((previous) => ({ ...previous, [name]: value }))
    if (errors[name]) {
      setErrors((previous) => {
        const next = { ...previous }
        delete next[name]
        return next
      })
    }
    setStatus('idle')
    setCopy('')
  }

  async function submit(event) {
    event.preventDefault()
    if (!ready || locked.current) return
    // Include values populated by the browser's autofill just before submission.
    const valuesFromForm = new FormData(event.currentTarget)
    const input = { ...form }
    for (const [name, value] of valuesFromForm) {
      if (Object.prototype.hasOwnProperty.call(input, name) && typeof value === 'string')
        input[name] = value
    }
    if (input.website) {
      setStatus('error')
      return
    }
    const { values, errors: next } = validate(input)
    setErrors(next)
    if (Object.keys(next).length) {
      setStatus('invalid')
      return
    }
    const body = draft(values)
    setCopy('')
    if (mode !== 'send') {
      setCopy(body)
      setStatus('draft')
      if (mode === 'mail') {
        window.location.href =
          'mailto:' +
          EMAIL +
          '?subject=' +
          encodeURIComponent(values.subject) +
          '&body=' +
          encodeURIComponent(body)
      }
      return
    }

    locked.current = true
    setStatus('sending')
    try {
      const { default: emailjs } = await import('@emailjs/browser')
      const [service, template, publicKey] = config.emailjs
      await emailjs.send(
        service,
        template,
        { ...values, current_time: new Date().toISOString() },
        { publicKey },
      )
      customSubject.current = false
      setForm({ ...empty, subject: intent?.[1] || '' })
      setStatus('success')
    } catch {
      setStatus('error')
      setCopy(body)
    } finally {
      locked.current = false
    }
  }

  return (
    <div className="site-container page-shell contact-page">
      <Heading title="Let’s talk" label="Contact / Enquiries">
        <p>
          {intent?.[2] ||
            'Have a project, a collaboration or a design role in mind? Tell me what you need and when you’d like to start.'}
        </p>
      </Heading>
      <div className="contact-grid">
        <DirectChannels />
        <section className="contact-form-panel" aria-labelledby="form-heading">
          <h2 className="type-section" id="form-heading">
            {mode === 'draft' ? 'Prepare a brief' : 'Write to me'}
          </h2>
          <p className="reading-copy" id="form-info">
            {explanations[mode]} All fields are required.{' '}
            <Link className="text-link" to="/legal/">
              Privacy &amp; credits
            </Link>
          </p>
          <noscript>Enable JavaScript to use this form.</noscript>
          <form
            id="contact-form"
            ref={formRef}
            onSubmit={submit}
            method="post"
            noValidate
            aria-busy={pending}
            aria-describedby="form-info"
          >
            <fieldset disabled={!ready || pending} className="form-grid">
              <legend className="sr-only">Your contact details and message</legend>
              {fields.map((field, index) => (
                <ContactField
                  key={field[0]}
                  field={field}
                  index={index}
                  value={form[field[0]] ?? ''}
                  error={errors[field[0]]}
                  onChange={edit}
                />
              ))}
              <div hidden>
                <label>
                  Website
                  <input
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website ?? ''}
                    onChange={edit}
                  />
                </label>
              </div>
            </fieldset>
            <Action
              id="submit-btn"
              type="submit"
              primary
              aria-disabled={pending}
              disabled={!ready || pending}
            >
              {pending ? 'Sending…' : labels[mode]}
            </Action>
          </form>
          <p role="status" className="form-status">
            {status === 'success' && 'Message accepted for delivery. Thank you.'}
            {pending && 'Sending your message…'}
            {status === 'draft' &&
              (mode === 'mail'
                ? 'Review and send the draft in your email app. A copy is available below.'
                : 'Draft prepared. No message has been sent.')}
          </p>
          {status === 'invalid' && <p role="alert">Check the marked fields.</p>}
          {status === 'error' && (
            <p role="alert">
              Delivery could not be confirmed. Keep a copy and check your connection before trying
              again.
            </p>
          )}
          {copy && (
            <div className="draft">
              <label htmlFor="draft">Your draft</label>
              <textarea
                ref={draftRef}
                className="contact-field"
                id="draft"
                readOnly
                wrap="soft"
                rows={8}
                value={copy}
              />
              <CopyButton text={copy} label="Copy draft" target={draftRef} />
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
