import PeakField from '../brand/PeakField.jsx'
import { DiagonalGrid, LayeredPeaks, PyramidTiers } from '../brand/BrandShapes.jsx'

/** Inner-page header: Paper ground, number/label, big headline, brand-element panel on the right. */
export default function PageHero({ eyebrow, title, lead, art = 'peaks', compact = false }) {
  return (
    <section className="relative overflow-hidden border-b border-cloud bg-paper">
      <div
        className={`container-brand grid items-center gap-10 ${compact ? 'py-12 lg:py-16' : 'py-14 lg:py-20'} lg:grid-cols-12 lg:gap-14`}
      >
        <div className="lg:col-span-8">
          <p className="label mb-5">{eyebrow}</p>
          <h1 className="max-w-4xl text-[2rem] leading-[1.1] sm:text-5xl lg:text-[3.25rem]">{title}</h1>
          {lead && (
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-slateblue sm:text-lg">{lead}</p>
          )}
        </div>

        <div className="hidden lg:col-span-4 lg:block" aria-hidden="true">
          <div className="relative isolate aspect-[5/4] overflow-hidden rounded-xl bg-cloud">
            {art === 'peaks' && <LayeredPeaks className="absolute inset-0 h-full w-full" />}
            {art === 'grid' && <DiagonalGrid id="hero-diag" className="absolute inset-0 opacity-90" />}
            {art === 'field' && (
              <>
                <div className="absolute inset-0 bg-navy" />
                <PeakField
                  cols={9}
                  rows={7}
                  seed={31}
                  density={0.7}
                  fade="top"
                  skipTop={0.4}
                  className="absolute inset-0 h-full w-full"
                  style={{ maskImage: 'linear-gradient(to bottom, transparent 0%, transparent 40%, #000 68%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, transparent 40%, #000 68%)' }}
                />
                <PyramidTiers className="absolute left-1/2 top-[8%] w-[42%] -translate-x-1/2" />
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
