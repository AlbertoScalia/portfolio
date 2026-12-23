import { ArrowDown } from '@phosphor-icons/react'
import { Heading } from '../components/ui/Actions'
import config, { NAME, EMAIL, VAT } from '../utils/site'
import privacy from '../data/privacy.json'

const sections = [
  ['site-use', 'Using this site'],
  ['privacy', 'Contact and privacy'],
  ['credits', 'Design and licences'],
]

const licences = [
  ['inter-license.txt', 'Inter · SIL Open Font License 1.1'],
  ['phosphor-license.txt', 'Phosphor icons · MIT'],
  ['licenses.txt', 'Software licences'],
]

function LegalSection({ index, children }) {
  const [id, title] = sections[index]
  return (
    <section className="case-section" id={id} aria-labelledby={id + '-title'} tabIndex={-1}>
      <h2 className="type-project" id={id + '-title'}>
        {title}
      </h2>
      <div className="reading-copy">{children}</div>
    </section>
  )
}

export default function Legal() {
  const base = (config.base || '/').replace(/\/*$/, '/')
  return (
    <article className="site-container page-shell legal-page">
      <Heading title="Privacy & credits" label="Site information">
        <p>
          {NAME} · Visual Designer
          {VAT && (
            <>
              <br />
              P.IVA {VAT}
            </>
          )}
        </p>
        {EMAIL && (
          <a href={'mailto:' + EMAIL} className="text-link">
            {EMAIL}
          </a>
        )}
      </Heading>
      <nav className="legal-index" aria-label="On this page">
        {sections.map(([id, title]) => (
          <a key={id} href={'#' + id}>
            {title} <ArrowDown size={16} aria-hidden />
          </a>
        ))}
      </nav>
      <LegalSection index={0}>
        <p>
          This portfolio uses no advertising or analytics cookies. It saves your theme choice and
          the “Reduce motion” setting in this browser when local storage is available. Turning
          “Reduce motion” off removes that preference. Your device’s motion setting still applies.
        </p>
        <p>
          The host receives technical request data such as an IP address to serve each page.
          External sites process visits under their own privacy policies when you follow a link.
        </p>
      </LegalSection>
      <LegalSection index={1}>
        <p>
          {config.emailjs
            ? 'On submission, EmailJS receives your name, email, subject, message and submission time for delivery.'
            : EMAIL
              ? 'The form prepares a message in your email app. Sending it uses your email provider.'
              : 'The preview creates a draft in this page only. The site does not send your form data to a recipient.'}{' '}
          Copying text places it on your device clipboard.
        </p>
        {privacy.reviewed && privacy.paragraphs?.length ? (
          privacy.paragraphs.map((text, i) => <p key={i}>{text}</p>)
        ) : (
          <p>
            This is a preview. The full privacy notice is pending confirmation of the hosting and
            contact arrangements.
          </p>
        )}
      </LegalSection>
      <LegalSection index={2}>
        <p>
          Portfolio of Alberto Scalia. Project names, marks and artwork belong to their respective
          rights holders. Collaborators are credited in the project notes. Geometric index graphics
          identify entries and are separate from the original artwork.
        </p>
        <ul className="licence-links">
          {licences.map(([file, label]) => (
            <li key={file}>
              <a className="text-link" href={base + 'generated/' + file}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </LegalSection>
    </article>
  )
}
