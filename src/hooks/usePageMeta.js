import { useEffect } from 'react'

const ORIGIN = 'https://www.trimida.net'

function setTag(selector, create, value) {
  let el = document.querySelector(selector)
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  el.setAttribute(el.tagName === 'LINK' ? 'href' : 'content', value)
}

/** Sets title, description, canonical URL and Open Graph tags for the current page. */
export default function usePageMeta({ title, description }) {
  useEffect(() => {
    document.title = title
    const url = ORIGIN + (window.location.pathname === '/' ? '/' : window.location.pathname.replace(/\/$/, ''))
    const meta = (attr, name) => () => {
      const m = document.createElement('meta')
      m.setAttribute(attr, name)
      return m
    }
    if (description) {
      setTag('meta[name="description"]', meta('name', 'description'), description)
      setTag('meta[property="og:description"]', meta('property', 'og:description'), description)
    }
    setTag('meta[property="og:title"]', meta('property', 'og:title'), title)
    setTag('meta[property="og:url"]', meta('property', 'og:url'), url)
    setTag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), url)
  }, [title, description])
}
