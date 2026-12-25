// @ts-check
import { useEffect, useState, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight } from '@phosphor-icons/react/ArrowUpRight'
import { Check } from '@phosphor-icons/react/Check'
import { Copy as CopyIcon } from '@phosphor-icons/react/Copy'
import config, { intents, contactEmail as EMAIL, socials as SOCIALS } from '../utils/site'
import { ExternalLink } from '../components/Navbar'
import { Heading, Action } from '../components/ui/Actions'
import { useReady } from '../hooks/useReady'
import { empty, fields, validate, draft } from '../js/form-handler'

/** @typedef {readonly [ service: string, template: string, publicKey: string ]} MailKeys */

/** @typedef {(typeof fields)[number]} Field */

/** @typedef {Record<string, string> & { subject: string; website: string }} Values */

/** @typedef {Partial<Record<string, string>>} Errors */

// Load the transport only when the configured channel needs it.

/** @typedef {{ mode: 'draft' } | { mode: 'mail'; email: string } | { mode: 'send'; keys: MailKeys }} Delivery */

/** @returns {Delivery} */
function chooseDelivery() {
  const keys = /** @type {readonly string[] | null | undefined} */ (config.emailjs)
  if (Array.isArray(keys) && keys.length === 3) {
    const [service, template, publicKey] = keys
    if (
      typeof service === 'string' && service.trim() &&
      typeof template === 'string' && template.trim() &&
      typeof publicKey === 'string' && publicKey.trim()
    ) {
      return { mode: 'send', keys: [service.trim(), template.trim(), publicKey.trim()] }
    }
  }
  return EMAIL ? { mode: 'mail', email: EMAIL } : { mode: 'draft' }
}
const delivery = chooseDelivery()
const labels = { send: 'Send message', mail: 'Continue to email', draft: 'Prepare draft' }
const explanations = {
  draft: 'You can copy your draft here. Nothing is sent from this page.',
  mail: 'You’ll review and send your message in your email app.',
  send: 'EmailJS processes your details to deliver your message. Please leave out sensitive information.',
}

/** @typedef {typeof import('@emailjs/browser')} Client */

/** @type {Promise<Client> | undefined} */
let client
function loadClient() {
  client ??= import('@emailjs/browser').catch(
    /** @param {unknown} error */
    (error) => {
      client = undefined
      throw error
    },
  )
  return client
}
function prepareClient() {
  if (delivery.mode === 'send' && !client) void loadClient().catch(() => {})
}
/**
 * @param {MailKeys} keys
 * @param {Record<string, string>} values
 */
async function sendMessage(keys, values) {
  const [service, template, publicKey] = keys
  const { default: emailjs } = await loadClient()
  return emailjs.send(
    service,
    template,
    { ...values, current_time: new Date().toISOString() },
    { publicKey },
  )
}
/**
 * @param {string} email
 * @param {string} subject
 * @param {string} body
 */
function composeMail(email, subject, body) {
  const url =
    'mailto:' +
    email +
    '?subject=' +
    encodeURIComponent(subject.replace(/[\r\n]/g, ' ')) +
    '&body=' +
    encodeURIComponent(body)
  window.location.assign(url)
}

// Form state and delivery lifecycle.

/** @typedef {{ status: 'idle' | 'sending' | 'success' } | { status: 'invalid'; errors: Errors } | { status: 'draft' | 'error'; copy: string }} Outcome */

const names = new Set(Object.keys(empty))

/**
 * @param {HTMLFormElement} element
 * @param {Values} base
 * @returns {Values}
 */
function readForm(element, base) {
  // Include autofill even if it did not dispatch an input event.
  const data = new FormData(element)
  const input = { ...base }
  for (const name of names) {
    const value = data.get(name)
    if (typeof value === 'string') input[name] = value
  }
  return input
}
function useContact() {
  const { search } = useLocation()
  const ready = useReady()
  const requested = new URLSearchParams(search).get('intent')
  const intent = ready ? intents.find(([value]) => value === requested) : undefined
  const subject = intent?.[1] ?? ''
  const [form, setForm] = useState(/** @type {Values} */ (empty))
  const [custom, setCustom] = useState(false)
  const [result, setResult] = useState(/** @type {Outcome} */ ({ status: 'idle' }))
  const focusInvalid = useRef(false)
  const locked = useRef(false)
  const revision = useRef(0)
  const formRef = useRef(/** @type {HTMLFormElement | null} */ (null))
  const draftRef = useRef(/** @type {HTMLTextAreaElement | null} */ (null))
  const statusRef = useRef(/** @type {HTMLParagraphElement | null} */ (null))
  const values = custom ? form : { ...form, subject }
  const previous = useRef(subject)
  useEffect(() => {
    if (previous.current !== subject && !custom && !locked.current) setResult({ status: 'idle' })
    previous.current = subject
  }, [subject, custom])
  useEffect(
    () => () => {
      revision.current++
    },
    [],
  )
  useEffect(() => {
    if (result.status === 'invalid' && focusInvalid.current) {
      focusInvalid.current = false
      const invalidField = /** @type {HTMLElement|null|undefined} */ (
        formRef.current?.querySelector('[aria-invalid=true]')
      )
      invalidField?.focus()
    }
    if (result.status === 'draft' && delivery.mode === 'draft') draftRef.current?.focus()
    else if (['draft', 'success', 'error'].includes(result.status)) statusRef.current?.focus()
  }, [result])
  /** @param {import('react').ChangeEvent<HTMLInputElement | HTMLTextAreaElement>} event */
  function edit(event) {
    const { name, value } = event.currentTarget
    if (locked.current || !names.has(name)) return
    if (name === 'subject') setCustom(true)
    setForm((prev) => ({ ...prev, [name]: value }))
    setResult((prev) => {
      if (prev.status === 'idle') return prev
      if (prev.status !== 'invalid') return { status: 'idle' }
      if (!prev.errors[name]) return prev
      const errors = { ...prev.errors }
      delete errors[name]
      return Object.keys(errors).length ? { status: 'invalid', errors } : { status: 'idle' }
    })
  }
  /** @param {import('react').FormEvent<HTMLFormElement>} event */
  async function submit(event) {
    event.preventDefault()
    if (!ready || locked.current) return
    const input = readForm(event.currentTarget, values)
    if (input.website?.trim()) {
      setResult({ status: 'error', copy: '' })
      return
    }
    const current = ++revision.current
    let body = ''
    try {
      const checked = validate(input)
      const { errors } = checked
      if (input.subject !== subject) setCustom(true)
      setForm(input)
      if (Object.keys(errors).length) {
        focusInvalid.current = true
        setResult({ status: 'invalid', errors })
        return
      }
      body = draft(checked.values)
      if (delivery.mode !== 'send') {
        setResult({ status: 'draft', copy: body })
        if (delivery.mode === 'mail') composeMail(delivery.email, checked.values.subject, body)
        return
      }
      locked.current = true
      setResult({ status: 'sending' })
      // Wait for acknowledgement before clearing personal input.
      await sendMessage(delivery.keys, checked.values)
      if (current !== revision.current) return
      setForm({ ...empty })
      setCustom(false)
      setResult({ status: 'success' })
    } catch {
      if (current === revision.current) setResult({ status: 'error', copy: body })
    } finally {
      if (current === revision.current) locked.current = false
    }
  }
  /** @type {Errors} */
  const errors = result.status === 'invalid' ? result.errors : {}
  return {
    ready,
    intent,
    form: values,
    formRef,
    draftRef,
    statusRef,
    edit,
    submit,
    errors,
    status: result.status,
    copy: 'copy' in result ? result.copy : '',
    pending: result.status === 'sending',
  }
}

/** @param {{ text: string; label: string; target: { readonly current: HTMLAnchorElement | HTMLTextAreaElement | null } }} props */
function CopyButton({ text, label, target }) {
  const [status, setStatus] = useState(
    /** @type {'idle' | 'copying' | 'copied' | 'manual'} */ ('idle'),
  )
  const operation = useRef(0)
  const ready = useReady()

  useEffect(() => {
    if (status === 'idle' || status === 'copying') return
    const timer = setTimeout(() => setStatus('idle'), 5000)
    return () => clearTimeout(timer)
  }, [status])

  useEffect(() => {
    setStatus('idle')
    return () => {
      operation.current += 1
    }
  }, [text])

  async function copy() {
    if (status === 'copying') return
    const current = ++operation.current
    setStatus('copying')
    try {
      await navigator.clipboard.writeText(text)
      if (current === operation.current) setStatus('copied')
    } catch {
      if (current !== operation.current) return
      const element = target.current
      if (element instanceof HTMLTextAreaElement) {
        element.focus()
        element.select()
      } else if (element) {
        const range = document.createRange()
        range.selectNodeContents(element)
        const selection = window.getSelection()
        selection?.removeAllRanges()
        selection?.addRange(range)
      }
      setStatus('manual')
    }
  }

  const messages = {
    idle: '',
    copying: 'Copying…',
    copied: 'Copied.',
    manual: 'Use your device’s Copy command to copy the selected text.',
  }
  const Icon = status === 'copied' ? Check : CopyIcon
  return (
    <div className="copy-control">
      {ready && (
        <button type="button" className="text-link" onClick={copy} disabled={status === 'copying'}>
          <Icon size={17} aria-hidden />
          {label}
        </button>
      )}
      <span className="block text-sm" role="status" aria-atomic="true">
        {messages[status]}
      </span>
    </div>
  )
}

function DirectChannels() {
  const address = useRef(/** @type {HTMLAnchorElement | null} */ (null))
  if (!EMAIL && !SOCIALS.length) return null
  return (
    <aside className="contact-sidebar" aria-labelledby="direct-channels">
      <h2 className="type-meta" id="direct-channels">
        {EMAIL ? 'Email me directly' : 'Elsewhere'}
      </h2>
      {EMAIL && (
        <>
          <a ref={address} className="text-link contact-address" href={'mailto:' + EMAIL}>
            {EMAIL}
          </a>
          <CopyButton text={EMAIL} label="Copy email address" target={address} />
        </>
      )}
      {SOCIALS.length > 0 && (
        <ul className="contact-socials" role="list">
          {SOCIALS.map(({ name, href }) => (
            <li key={href}>
              <ExternalLink href={href} className="contact-social">
                {name} <ArrowUpRight size={18} aria-hidden />
              </ExternalLink>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}

/** @param {{ field: Field; index: number; value: string; error?: string | undefined; onChange: import('react').ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement> }} props */
function ContactField({ field, index, value, error, onChange }) {
  const [id, label, max, type, autoComplete] = field
  const multiline = type === 'textarea'
  const described = [multiline && max > 0 && id + '-count', error && id + '-error']
    .filter(Boolean)
    .join(' ')
  const props = {
    className: 'contact-field',
    id,
    name: id,
    required: true,
    maxLength: max > 0 ? max : undefined,
    autoComplete,
    autoCapitalize: type === 'email' ? 'none' : undefined,
    spellCheck: type === 'email' ? false : undefined,
    value,
    onChange,
    'aria-invalid': Boolean(error),
    'aria-describedby': described || undefined,
  }
  return (
    <div className={index > 1 || multiline ? 'form-field wide' : 'form-field'}>
      <div className="field-heading">
        <label htmlFor={id}>{label}</label>
        {multiline && max > 0 && (
          <span className="type-meta field-count" id={id + '-count'}>
            {value.length} / {max}
            <span className="sr-only"> characters</span>
          </span>
        )}
      </div>
      {multiline ? <textarea {...props} rows={6} /> : <input {...props} type={type || 'text'} />}
      {error && (
        <p className="field-error" id={id + '-error'}>
          {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  const { mode } = delivery
  const {
    ready,
    intent,
    form,
    formRef,
    draftRef,
    statusRef,
    edit,
    submit,
    errors,
    status,
    copy,
    pending,
  } = useContact()
  return (
    <article className="site-container page-shell contact-page">
      <Heading title="Let’s talk" label="Contact">
        <p>
          {intent?.[2] || 'Tell me about your project, who it’s for and when you’d like to start.'}
        </p>
      </Heading>
      <div className="contact-grid">
        <DirectChannels />
        <section className="contact-form-panel" aria-labelledby="form-heading">
          <h2 className="sr-only" id="form-heading">
            {mode === 'draft' ? 'Prepare a brief' : 'Write to me'}
          </h2>
          <p className="reading-copy" id="form-info">
            All fields are required. {explanations[mode]}{' '}
            <Link className="text-link" to="/legal/">
              Privacy &amp; credits
            </Link>
          </p>
          <noscript>Enable JavaScript to use this form.</noscript>
          <form
            id="contact-form"
            ref={formRef}
            onSubmit={submit}
            onFocus={prepareClient}
            method="post"
            noValidate
            aria-busy={pending}
            aria-labelledby="form-heading"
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
              aria-disabled={!ready || pending}
              disabled={!ready || pending}
            >
              {pending ? 'Sending…' : labels[mode]}
            </Action>
          </form>
          <p
            role="status"
            aria-atomic="true"
            ref={statusRef}
            tabIndex={-1}
            className="form-status"
            data-status={status}
          >
            {status === 'success' && 'Thanks. Your message was accepted for delivery.'}
            {status === 'error' &&
              (mode === 'send'
                ? 'Delivery wasn’t confirmed. Keep a copy of your message before trying again.'
                : 'Your draft couldn’t open. Your message is still here.')}
            {pending && 'Sending your message…'}
            {status === 'draft' &&
              (mode === 'mail'
                ? 'Review and send the draft in your email app. A copy is available below.'
                : 'Draft prepared. No message has been sent.')}
          </p>
          {status === 'invalid' && <p role="alert">Check the marked fields.</p>}
          {copy && (
            <div className="draft">
              <label htmlFor="draft">Your draft</label>
              <textarea
                ref={draftRef}
                className="contact-field"
                id="draft"
                readOnly
                spellCheck={false}
                wrap="soft"
                rows={8}
                value={copy}
              />
              <CopyButton text={copy} label="Copy draft" target={draftRef} />
            </div>
          )}
        </section>
      </div>
    </article>
  )
}
