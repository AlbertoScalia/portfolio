import { useEffect } from 'react'
import { headData } from '../utils/seo'

export default function usePageTitle(page) {
  useEffect(() => {
    const { siteOrigin, shareImage, shareAlt } = document.documentElement.dataset
    const data = headData(page, { origin: siteOrigin, shareImage, shareAlt })
    document.title = data.title
    const fragment = document.createDocumentFragment()
    function add(tag, attrs, text = '') {
      const el = document.createElement(tag)
      el.dataset.portfolio = ''
      for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value)
      el.textContent = text
      fragment.append(el)
    }
    for (const [key, value, content] of data.items) add('meta', { [key]: value, content })
    if (data.canonical) add('link', { rel: 'canonical', href: data.canonical })
    if (data.ld) add('script', { type: 'application/ld+json' }, data.ld)
    document.head
      .querySelectorAll('[data-portfolio],[data-portfolio-head]')
      .forEach((node) => node.remove())
    document.head.append(fragment)
  }, [page])
}
