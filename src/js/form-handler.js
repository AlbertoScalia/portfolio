export const fields = /** @type {const} */ ([
  ['name', 'Name', 150, 'text', 'name'],
  ['email', 'Email', 254, 'email', 'email'],
  ['subject', 'Subject', 180, 'text', 'off'],
  ['message', 'Message', 5000, 'textarea', 'off'],
])
export const empty = { name: '', email: '', subject: '', message: '', website: '' }
export function validate(input) {
  /** @type {Record<string, string>} */
  const errors = {}
  /** @type {Record<string, string>} */
  const values = {}
  for (const [key, label, max] of fields) {
    const v = typeof input[key] === 'string' ? input[key].trim() : ''
    values[key] = v
    if (!v) errors[key] = 'Please fill in this field.'
    else if (v.length > max) errors[key] = label + ' must be ' + max + ' characters or fewer.'
    else if (key !== 'message' && /[\r\n]/.test(v)) errors[key] = 'Use a single line.'
    else if (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
      errors[key] = 'Enter a complete email address, including the domain.'
  }
  return { values, errors }
}
export const draft = (v) => [v.subject, '', v.message, '', v.name, v.email].join('\n')
