import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, CheckCircle, Copy, WarningCircle } from '@phosphor-icons/react';
import Reveal from '../components/Reveal';
import Magnetic from '../components/Magnetic';
import RollText from '../components/RollText';
import usePageTitle from '../hooks/usePageTitle';
import { EMAIL, SOCIALS } from '../utils/site';
import { contactPageLd } from '../utils/seo';

// Se definisci le variabili VITE_EMAILJS_* in .env vengono usate quelle; altrimenti restano i valori attuali
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID ?? 'service_7lo9nij';
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? 'template_79tdtxs';
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? 'UFPDLKi81rCshxD1I';

const empty = { name: '', email: '', subject: '', message: '', website: '' };

function Field({ label, number, as: Tag = 'input', ...props }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={props.id} className="type-meta">
        <span aria-hidden="true" className="mr-3 font-medium">{number}</span>
        {label}
      </label>
      <Tag
        {...props}
        required
        className={`contact-field ${Tag === 'textarea' ? 'resize-y' : ''}`}
      />
    </div>
  );
}

export default function Contact() {
  usePageTitle('Contact — Alberto Scalia', 'Get in touch with Alberto Scalia for freelance projects and full-time roles in visual, brand and interface design.', { jsonLd: contactPageLd() });
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('idle'); // idle | sending | success | invalid | error
  const sending = useRef(false);

  // Copia l'indirizzo negli appunti (il link mailto resta disponibile)
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(null);
  useEffect(() => () => clearTimeout(copyTimer.current), []);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      /* appunti non disponibili: si può usare il link */
    }
  };

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (status !== 'sending') setStatus('idle');
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (sending.current) return;
    if (form.website) return setStatus('success'); // honeypot: i bot compilano il campo nascosto
    if ([form.name, form.email, form.subject, form.message].some(value => !value.trim())) {
      setStatus('invalid');
      return;
    }
    sending.current = true;
    setStatus('sending');
    try {
      // La libreria di invio si carica solo quando serve: la pagina parte più leggera
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        { name: form.name.trim(), email: form.email.trim(), subject: form.subject.trim(), message: form.message.trim(), current_time: new Date().toLocaleString('en-US') },
        PUBLIC_KEY
      );
      setForm(empty);
      setStatus('success');
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
    } finally {
      sending.current = false;
    }
  };

  return (
    <main id="main" className="site-container page-shell contact-page">
      <header className="page-header">
        <Reveal className="md:col-span-8"><p className="type-meta section-index">Contact / New opportunities</p><h1 className="type-display mt-4">Let's talk<span className="hero-period">.</span></h1></Reveal>
        <Reveal as="p" delay={0.1} className="reading-copy md:col-span-4 md:col-start-9">
          I'm open to freelance projects and full-time roles, especially where design and strategy overlap. Use the form
          {EMAIL ? ' or write to me directly' : ''}.
        </Reveal>
      </header>

      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
        <Reveal as="aside" delay={0.15} className="contact-sidebar lg:col-span-4">
          <h2 className="type-section mb-6">
            Direct channels
          </h2>
          <div className="border-t border-[color:rgb(var(--site-red-rgb)/0.15)]">
            <dl className="divide-y divide-[color:rgb(var(--site-red-rgb)/0.15)]">
              {EMAIL && (
                <div className="py-5">
                  <dt className="mb-1 text-sm text-[color:var(--site-red)]">Email</dt>
                  <dd className="flex flex-wrap items-center gap-3 text-lg">
                    <a href={`mailto:${EMAIL}`} className="min-w-0 break-all underline underline-offset-4">{EMAIL}</a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      className="copy-action"
                    >
                      {copied ? <Check size={14} weight="bold" aria-hidden="true" /> : <Copy size={14} weight="bold" aria-hidden="true" />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                    <span role="status" aria-live="polite" className="sr-only">{copied ? 'Email address copied' : ''}</span>
                  </dd>
                </div>
              )}
              <div className="py-5">
                <dt className="mb-3 text-sm text-[color:var(--site-red)]">Elsewhere</dt>
                <dd>
                  <ul className="flex flex-col gap-2">
                    {SOCIALS.map(({ name, href }) => (
                      <li key={name}>
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${name} (opens in a new tab)`}
                          className="group inline-flex items-center gap-2 text-lg transition-colors hover:text-[color:var(--site-red)]"
                        >
                          <RollText>{name}</RollText>
                          <ArrowUpRight size={16} weight="bold" aria-hidden="true" className="transition-transform duration-300 group-hover:rotate-45" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
        </Reveal>

        <Reveal as="section" aria-label="Contact form" delay={0.25} className="contact-form-panel lg:col-span-8">
          <h2 className="type-section mb-6">
            Send a message
          </h2>
          <form aria-busy={status === 'sending'} onSubmit={onSubmit} className="flex flex-col gap-8 border-t border-[color:rgb(var(--site-red-rgb)/0.2)] pt-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <Field disabled={status === 'sending'} number="01" label="Name" id="name" name="name" type="text" maxLength={150} autoComplete="name" value={form.name} onChange={onChange} placeholder="Your name or company" />
              <Field disabled={status === 'sending'} number="02" label="Email" id="email" name="email" type="email" maxLength={254} autoComplete="email" value={form.email} onChange={onChange} placeholder="Where can I reply?" />
            </div>
            <Field disabled={status === 'sending'} number="03" label="Subject" id="subject" name="subject" type="text" maxLength={180} value={form.subject} onChange={onChange} placeholder="What do you want to talk about?" />
            <Field disabled={status === 'sending'} number="04" label="Message" id="message" name="message" as="textarea" rows={5} maxLength={5000} value={form.message} onChange={onChange} placeholder="Tell me about your project" />

            {/* Honeypot anti-spam: invisibile a chi usa il sito */}
            <div aria-hidden="true" className="absolute -left-[9999px]">
              <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} /></label>
            </div>

            <div className="flex flex-col items-start gap-4">
              <button
                type="submit"
                disabled={status === 'sending'}
                aria-busy={status === 'sending'}
                className="site-action primary-action disabled:cursor-wait"
              >
                <span className="inline-flex">
                  <RollText>{status === 'sending' ? 'Sending…' : 'Send message'}</RollText>
                </span>
                <Magnetic>
                  <span className="action-icon">
                    <ArrowUpRight size={20} weight="bold" aria-hidden="true" className="transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </Magnetic>
              </button>
              <p aria-live="polite" className="flex items-center gap-2 text-[color:var(--site-red)]">
                {status === 'success' && (
                  <>
                    <CheckCircle size={22} weight="fill" aria-hidden="true" className="shrink-0 text-[color:var(--site-red)]" />
                    Message sent. Thank you, I will get back to you.
                  </>
                )}
              </p>
              {status === 'invalid' && <p role="alert">Please complete all fields before sending your message.</p>}
              {status === 'error' && (
                <p role="alert" className="flex items-start gap-2">
                  <WarningCircle size={22} weight="bold" aria-hidden="true" className="shrink-0" />
                  {`Your message wasn't sent. Check your connection and try again${EMAIL ? `, or write to ${EMAIL}` : ''}.`}
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </main>
  );
}