import Link from "next/link";
import { Wordmark } from "./Wordmark";
import { Container } from "../ui/bits";
import { SITE } from "@/lib/content";

export function Footer() {
  return (
    <footer className="on-ink mt-16 bg-[#1d2b1e] text-white">
      <Container className="grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-6">
          <Wordmark className="text-5xl" light />
          <p className="font-display mt-4 max-w-[26ch] text-2xl font-light leading-snug text-white/70">{SITE.tagline}</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 md:col-span-6">
          <div>
            <p className="eyebrow mb-4 text-white/70">Archive</p>
            <ul className="space-y-2.5 text-[0.95rem]">
              <li><Link className="link-u" href="/archive">Browse photographs</Link></li>
              <li><Link className="link-u" href="/series">Series</Link></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-4 text-white/70">Photographer</p>
            <ul className="space-y-2.5 text-[0.95rem]">
              <li><Link className="link-u" href="/contact">Contact</Link></li>
              <li><a className="link-u" href="https://petrus-atelier-site.vercel.app">← Petrus Atelier</a></li>
              <li><a className="link-u" href={SITE.instagram} rel="noopener noreferrer" target="_blank">Instagram {SITE.instagramHandle}</a></li>
            </ul>
          </div>
        </nav>
      </Container>
      <Container className="flex flex-col gap-2 py-8 text-[0.8rem] text-white/70 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Pietro Sacchelli</p>
        <p>All photographs by Pietro Sacchelli.</p>
      </Container>
    </footer>
  );
}
