import Hero from '../components/sections/Hero.jsx'
import Intro from '../components/sections/Intro.jsx'
import ServicesGrid from '../components/sections/ServicesGrid.jsx'
import Why from '../components/sections/Why.jsx'
import Approach from '../components/sections/Approach.jsx'
import CtaBand from '../components/sections/CtaBand.jsx'
import usePageMeta from '../hooks/usePageMeta.js'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function Home() {
  const { t } = useLang()
  usePageMeta(t.meta.home)
  return (
    <>
      <Hero />
      <Intro />
      <ServicesGrid />
      <Why number="03" />
      <Approach number="04" />
      <CtaBand />
    </>
  )
}
