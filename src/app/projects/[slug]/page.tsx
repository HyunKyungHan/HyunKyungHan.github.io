import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Calendar, User, Building2 } from "lucide-react";
import { PROJECTS, getProject, type Figure } from "@/src/data/projects";

export function generateStaticParams() {
  return PROJECTS.filter((p) => p.sections?.length).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return { title: p ? `${p.title} | Hyunkyung Han` : "Project | Hyunkyung Han", description: p?.summary };
}

function FigureBlock({ f }: { f: Figure }) {
  return (
    <figure className={`my-6 ${f.narrow ? "md:w-2/3 mx-auto" : ""}`}>
      <img src={f.src} alt={f.caption} loading="lazy" className="w-full rounded-lg border border-neutral-200 bg-white" />
      <figcaption className="mt-2 text-sm text-neutral-500 leading-relaxed">{f.caption}</figcaption>
    </figure>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p || !p.sections) notFound();

  // Prev/next only among pages listed in the Projects grid; publication-only pages link back to Papers.
  const detailed = PROJECTS.filter((x) => x.sections && !x.publicationOnly);
  const idx = detailed.findIndex((x) => x.slug === p.slug);
  const prev = idx >= 0 ? detailed[idx - 1] : undefined;
  const next = idx >= 0 ? detailed[idx + 1] : undefined;
  const back = p.publicationOnly ? { href: "/#publications", label: "Back to papers" } : { href: "/#projects", label: "All projects" };

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-neutral-200">
        <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
          <Link href="/" className="text-lg md:text-xl font-semibold tracking-tight">Hyunkyung Han</Link>
          <Link href={back.href} className="inline-flex items-center gap-1 text-[15px] hover:opacity-70">
            <ArrowLeft className="size-4" /> {back.label}
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-10 md:py-14">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {!p.publicationOnly && <span className="px-2 py-1 rounded-full bg-neutral-900 text-white">{p.category}</span>}
          {p.status && <span className="px-2 py-1 rounded-full border border-neutral-300">{p.status}</span>}
        </div>
        <h1 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight leading-tight">{p.title}</h1>
        {p.subtitle && <p className="mt-2 text-lg text-neutral-600">{p.subtitle}</p>}

        <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-1 text-sm text-neutral-600">
          <span className="inline-flex items-center gap-1"><Calendar className="size-4" /> {p.period}</span>
          <span className="inline-flex items-center gap-1"><User className="size-4" /> {p.role}</span>
          {p.partner && <span className="inline-flex items-center gap-1"><Building2 className="size-4" /> {p.partner}</span>}
        </div>

        {p.links?.length ? (
          <div className="mt-4 flex flex-wrap gap-3">
            {p.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm px-3 py-1.5 rounded-xl bg-black text-white hover:opacity-90">
                {l.label} <ExternalLink className="size-3" />
              </a>
            ))}
          </div>
        ) : null}

        {p.highlights?.length ? (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {p.highlights.map((h) => (
              <div key={h.label} className="rounded-2xl border border-neutral-200 p-4">
                <div className="text-2xl font-bold tracking-tight text-blue-700">{h.value}</div>
                <div className="mt-1 text-sm text-neutral-600 leading-snug">{h.label}</div>
              </div>
            ))}
          </div>
        ) : null}

        {p.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="text-xl font-semibold tracking-tight border-b border-neutral-200 pb-2">{s.heading}</h2>
            {s.paragraphs?.map((t, i) => (
              <p key={i} className="mt-3 leading-relaxed text-neutral-800">{t}</p>
            ))}
            {s.bullets?.length ? (
              <ul className="mt-3 list-disc pl-5 space-y-1.5 leading-relaxed text-neutral-800">
                {s.bullets.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            ) : null}
            {s.figures?.map((f) => <FigureBlock key={f.src} f={f} />)}
          </section>
        ))}

        {(prev || next) && (<nav className="mt-14 pt-6 border-t border-neutral-200 grid grid-cols-2 gap-4 text-sm">
          <div>
            {prev && (
              <Link href={`/projects/${prev.slug}/`} className="hover:opacity-70">
                <div className="text-neutral-500">← Previous</div>
                <div className="font-medium line-clamp-2">{prev.title}</div>
              </Link>
            )}
          </div>
          <div className="text-right">
            {next && (
              <Link href={`/projects/${next.slug}/`} className="hover:opacity-70">
                <div className="text-neutral-500">Next →</div>
                <div className="font-medium line-clamp-2">{next.title}</div>
              </Link>
            )}
          </div>
        </nav>)}
      </main>

      <footer className="border-t border-neutral-200 py-10">
        <p className="text-center text-sm text-neutral-600">© {new Date().getFullYear()} Hyunkyung Han. All rights reserved.</p>
      </footer>
    </div>
  );
}
