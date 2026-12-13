import { ButtonLink, Container, SectionHeading } from "@/components/ui/bits";
import { Reveal } from "@/components/ui/Reveal";
import { PhotoGrid } from "@/components/gallery/PhotoGrid";
import { SeriesTile } from "@/components/gallery/SeriesTile";
import { SITE, getFeaturedSeries, getPhotos, getSeriesTitles } from "@/lib/content";

const FULL = "w-full px-[clamp(1.25rem,4vw,3rem)]";

export default function Home() {
  const featured = getFeaturedSeries();
  const photos = getPhotos();

  return (
    <>
      <section className={`${FULL} pb-10 pt-12 sm:pt-20`}>
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <h1 className="display-xl lg:col-span-8">Architecture through observation.</h1>
          <div className="lg:col-span-4">
            <p className="max-w-[44ch] text-mute">
              An independent architectural photography and visual archive by Pietro Sacchelli: composition, geometry, light, texture and spatial relationships.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
              <ButtonLink href="/archive">Browse the archive</ButtonLink>
              <ButtonLink href={SITE.instagram}>Instagram {SITE.instagramHandle}</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className={FULL} aria-label="Photographs">
        <PhotoGrid photos={photos} titles={getSeriesTitles()} wide />
      </section>

      <section className="mt-16 bg-[#1d2b1e] py-16 text-white sm:py-20" aria-label="Keystone">
        <Container className="grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="mb-5 inline-block rounded-full border border-[#b7c6ab] px-4 py-1.5 text-[#dfe7d8]">In the making</p>
            <h2 className="display-band">Keystone: one system for stone and joinery jobs.</h2>
            <p className="mt-5 max-w-[56ch] text-white/80">
              Alongside the photographs, Pietro Sacchelli is building Keystone: quotes, projects and finance in one place, from the first enquiry to the final invoice.
            </p>
            <a href="https://petrus-atelier-site.vercel.app/keystone/" className="mt-8 inline-block bg-[#a85d3f] px-7 py-3.5 text-white transition-colors hover:bg-[#8d4a31]">
              See what it is about →
            </a>
          </div>
          <div className="flex flex-col items-center gap-5 bg-[#eef1ec] px-10 py-12 md:col-span-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/psgallery/images/brand/keystone-arch.png" alt="" width={480} height={513} className="h-auto w-28" />
            <span className="keystone-word">KEYSTONE</span>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-20">
        <Container>
          <SectionHeading eyebrow="Featured series" title="Places, studied closely" href="/series" linkLabel="All series" />
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((s, i) => (
              <li key={s.slug}>
                <Reveal delay={(i % 3) * 90}><SeriesTile s={s} /></Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
