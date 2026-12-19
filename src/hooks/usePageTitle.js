import { useEffect } from 'react'
import { headData } from '../utils/seo'
export default function usePageTitle(page) {
  useEffect(() => {
    const data = headData(page)
    document.title = data.title
    document.head.querySelectorAll('[data-portfolio]').forEach((node) => node.remove())
    const add = (tag, attrs, text = '') => {
      const el = document.createElement(tag)
      el.dataset.portfolio = ''
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
      el.textContent = text
      document.head.append(el)
    }
    for (const [key, value, content] of data.items) add('meta', { [key]: value, content })
    if (data.canonical) add('link', { rel: 'canonical', href: data.canonical })
    if (data.ld) add('script', { type: 'application/ld+json' }, data.ld)
  }, [page])
}
