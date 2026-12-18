import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUp,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";

import cvPdf from "@/assets/CV_Farhan_Hanafi.pdf.asset.json";
import { Button } from "@/components/ui/button";
import { cv, cvEditorial, cvNavigation, type CvPageKey } from "@/data/cv";

const pageHeadings: Partial<Record<CvPageKey, string>> = {
  profil: "Profil Singkat",
  informasi: "Informasi Pribadi",
  pendidikan: "Riwayat Pendidikan",
  organisasi: "Pengalaman Organisasi",
  kemampuan: "Kemampuan",
  pengalaman: "Pengalaman Kerja",
  sertifikat: "Sertifikat yang Diperoleh",
};

function ContactDetails({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "grid gap-3 text-sm" : "grid gap-4 text-base"}>
      <p className="flex items-start gap-3 text-muted-foreground">
        <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
        <span>{cv.location}</span>
      </p>
      <a className="flex items-start gap-3 text-muted-foreground transition-colors hover:text-foreground" href={`tel:${cv.phone}`}>
        <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
        <span>{cv.phone}</span>
      </a>
      <a className="flex items-start gap-3 break-all text-muted-foreground transition-colors hover:text-foreground" href={`mailto:${cv.email}`}>
        <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
        <span>{cv.email}</span>
      </a>
    </div>
  );
}

function NavLinks({
  page,
  mobile = false,
  onNavigate,
}: {
  page: CvPageKey;
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <>
      {cvNavigation.map((item, index) => (
        <Link
          key={item.key}
          to={item.to}
          onClick={onNavigate}
          aria-current={page === item.key ? "page" : undefined}
          className={`group flex items-center gap-2 rounded-full px-3 py-2 text-sm transition-all duration-200 ${
            page === item.key
              ? "bg-secondary text-primary"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          } ${mobile ? "w-full justify-between" : ""}`}
        >
          <span>{item.label}</span>
          {mobile ? (
            <span className="font-serif text-xs text-muted-foreground">0{index + 1}</span>
          ) : null}
        </Link>
      ))}
    </>
  );
}

function PageIntro({ page }: { page: Exclude<CvPageKey, "home"> }) {
  const heading = pageHeadings[page];

  return (
    <div className="mb-12 border-b border-border pb-7 md:mb-16 md:pb-9">
      <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
        {String(cvNavigation.findIndex((item) => item.key === page) + 1).padStart(2, "0")} / 08 · CURRICULUM VITAE
      </p>
      <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-[-0.045em] text-foreground md:text-6xl">{heading}</h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground md:text-xl">
        {cvEditorial.pageIntros[page]}
      </p>
    </div>
  );
}

function HomeContent() {
  return (
    <>
      <section className="cv-hero editorial-enter my-8 grid gap-10 px-6 py-9 sm:my-10 sm:px-10 sm:py-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-14 lg:px-14 lg:py-16">
        <div className="relative z-10">
          <p className="mb-5 flex items-center gap-2 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-primary sm:text-xs">
            <span aria-hidden="true" className="size-2 rounded-full bg-primary shadow-[0_0_0_4px_color-mix(in_oklch,var(--primary)_14%,transparent)]" />
            {cvEditorial.homeEyebrow}
          </p>
          <h1 className="mb-6 text-5xl font-bold leading-[0.94] tracking-[-0.065em] text-foreground sm:text-7xl md:text-8xl">
            FARHAN
            <br />
            HANAFI<span className="text-primary">.</span>
          </h1>
          <p className="mb-4 max-w-xl text-lg font-semibold leading-relaxed text-foreground sm:text-xl">
            Teknologi web, pengalaman pengguna, dan ketelitian operasional.
          </p>
          <p className="max-w-xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            {cvEditorial.homeSummary}
          </p>
          <ul aria-label="Fokus pengalaman" className="mt-7 flex flex-wrap gap-2">
            {cvEditorial.homeFocusAreas.map((area) => (
              <li key={area} className="rounded-full border border-border bg-background/70 px-3 py-1.5 text-xs font-semibold text-secondary-foreground">
                {area}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 grid content-center gap-7 rounded-2xl border border-border bg-card/85 p-5 shadow-sm backdrop-blur-sm sm:p-7 lg:justify-self-end">
          <div>
            <p className="mb-4 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Terhubung</p>
            <ContactDetails compact />
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <Button asChild className="shadow-sm transition-transform duration-200 hover:-translate-y-0.5" size="lg">
              <a href={cvPdf.url} download="CV_Farhan_Hanafi.pdf">
                <ArrowDownToLine aria-hidden="true" />
                Unduh CV PDF
              </a>
            </Button>
            <Button asChild className="transition-transform duration-200 hover:-translate-y-0.5" size="lg" variant="outline">
              <a href={`mailto:${cv.email}`}>Hubungi Saya</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="grid gap-8 border-y border-border py-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:py-12">
        <div>
          <p className="mb-3 text-xs font-bold uppercase text-primary">{cvEditorial.approachLabel}</p>
          <h2 className="max-w-md text-3xl font-bold leading-tight text-foreground md:text-4xl">
            {cvEditorial.approachTitle}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {cvEditorial.approachDescription}
          </p>
        </div>
        <ul className="cv-stagger grid gap-3 sm:grid-cols-3">
          {cvEditorial.highlights.map((highlight, index) => (
            <li
              key={highlight.title}
              className="cv-card grid content-start gap-4 p-5 sm:p-5"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-secondary font-mono text-xs font-bold text-primary">
                0{index + 1}
              </span>
              <h3 className="text-base font-bold text-foreground">
                {highlight.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{highlight.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cv-index-title" className="border-t border-border py-12 md:py-16">
        <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="cv-index-title" className="text-2xl font-bold text-foreground md:text-3xl">
            Curriculum Vitae
          </h2>
          <p className="text-sm text-muted-foreground">Jelajahi setiap bagian</p>
        </div>
        <div className="cv-stagger grid gap-3 sm:grid-cols-2">
          {cvNavigation.slice(1).map((item, index) => (
            <Link
              key={item.key}
              to={item.to}
              className="cv-card group flex min-h-20 items-center gap-4 p-4 transition-colors hover:text-primary sm:p-5"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-secondary font-mono text-xs font-semibold text-primary">0{index + 2}</span>
              <span className="min-w-0 flex-1 text-sm font-bold text-foreground sm:text-base">{item.label}</span>
              <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary" />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

function ProfileContent() {
  return (
    <div className="max-w-4xl">
      <p className="text-2xl leading-relaxed text-foreground md:text-4xl md:leading-relaxed">{cv.profile}</p>
    </div>
  );
}

function PersonalInformationContent() {
  return (
    <dl className="grid max-w-4xl border-t border-border md:grid-cols-2 md:gap-x-14">
      {cv.personalInformation.map((item, index) => (
        <div key={item.label} className="grid gap-2 border-b border-border py-5 md:py-7">
          <dt className="text-sm text-muted-foreground">0{index + 1} / {item.label}</dt>
          <dd className="text-xl font-bold text-foreground md:text-2xl">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function EducationContent() {
  return (
    <article className="max-w-5xl">
      <div className="mb-9 grid gap-5 border-b border-border pb-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">{cv.education.school}</h2>
          <p className="mt-3 text-lg text-muted-foreground">{cv.education.major}</p>
        </div>
        <p className="text-sm font-bold text-primary">{cv.education.graduated}</p>
      </div>
      <ul className="grid gap-6">
        {cv.education.descriptions.map((description, index) => (
          <li key={description} className="grid gap-3 sm:grid-cols-[3rem_1fr]">
            <span className="font-serif text-sm text-primary">0{index + 1}</span>
            <p className="text-base leading-relaxed text-foreground md:text-lg">{description}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}

function OrganizationsContent() {
  return (
    <div className="grid max-w-5xl gap-12">
      {cv.organizations.map((organization, index) => (
        <article key={organization.name} className="grid gap-6 border-t border-border pt-6 md:grid-cols-[0.75fr_1.25fr] md:gap-12">
          <div>
            <p className="mb-3 text-sm font-bold text-primary">0{index + 1} / {organization.period}</p>
            <h2 className="text-2xl font-bold text-foreground md:text-3xl">{organization.name}</h2>
            <p className="mt-2 text-base text-muted-foreground">{organization.position}</p>
          </div>
          <ul className="grid gap-3">
            {organization.descriptions.map((description) => (
              <li key={description} className="relative pl-5 text-base leading-relaxed text-foreground before:absolute before:left-0 before:top-[0.75em] before:h-1 before:w-1 before:rounded-full before:bg-primary">
                {description}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

function SkillList({ title, skills }: { title: string; skills: readonly string[] }) {
  return (
    <section>
      <h2 className="mb-5 text-xl font-bold text-primary">{title}</h2>
      <ul className="border-t border-border">
        {skills.map((skill, index) => (
          <li key={skill} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-border py-4 text-base leading-relaxed text-foreground md:text-lg">
            <span className="font-serif text-sm text-muted-foreground">0{index + 1}</span>
            <span>{skill}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function SkillsContent() {
  return (
    <div className="grid max-w-5xl gap-12 md:grid-cols-2 md:gap-16">
      <SkillList title="Hard Skill" skills={cv.skills.hard} />
      <SkillList title="Soft Skill" skills={cv.skills.soft} />
    </div>
  );
}

function ExperienceContent() {
  return (
    <ol className="relative grid max-w-5xl gap-12 border-l border-border pl-6 sm:pl-8">
      {cv.experience.map((experience, index) => (
        <li key={experience.title} className="relative grid gap-5 before:absolute before:-left-[calc(1.5rem+5px)] before:top-1 before:size-2.5 before:rounded-full before:border before:border-primary before:bg-background sm:before:-left-[calc(2rem+5px)] md:grid-cols-[0.7fr_1.3fr] md:gap-12">
          <div>
            <p className="mb-3 text-sm font-bold text-primary">0{index + 1} / {experience.period}</p>
            <h2 className="text-2xl font-bold leading-tight text-foreground md:text-3xl">{experience.title}</h2>
            {experience.company ? <p className="mt-3 text-base text-muted-foreground">{experience.company}</p> : null}
            <p className="mt-2 text-sm text-muted-foreground">{experience.sector}</p>
          </div>
          <ul className="grid gap-3">
            {experience.descriptions.map((description) => (
              <li key={description} className="relative pl-5 text-base leading-relaxed text-foreground before:absolute before:left-0 before:top-[0.75em] before:h-1 before:w-1 before:rounded-full before:bg-primary">
                {description}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

function CertificatesContent() {
  return (
    <ol className="grid max-w-5xl border-t border-border">
      {cv.certificates.map((certificate, index) => (
        <li key={certificate} className="grid gap-4 border-b border-border py-6 sm:grid-cols-[4rem_1fr] md:py-8">
          <span className="font-serif text-sm text-primary">0{index + 1}</span>
          <p className="text-xl font-bold leading-relaxed text-foreground md:text-2xl">{certificate}</p>
        </li>
      ))}
    </ol>
  );
}

function PageContent({ page }: { page: Exclude<CvPageKey, "home"> }) {
  switch (page) {
    case "profil":
      return <ProfileContent />;
    case "informasi":
      return <PersonalInformationContent />;
    case "pendidikan":
      return <EducationContent />;
    case "organisasi":
      return <OrganizationsContent />;
    case "kemampuan":
      return <SkillsContent />;
    case "pengalaman":
      return <ExperienceContent />;
    case "sertifikat":
      return <CertificatesContent />;
  }
}

export function CvSite({ page }: { page: CvPageKey }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const heading = page === "home" ? undefined : pageHeadings[page];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header id="top" className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
          <Link to="/" aria-label="Farhan Hanafi — Home" className="flex shrink-0 items-center gap-3 rounded-xl outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-sm font-bold tracking-tight text-primary-foreground shadow-sm">FH.</span>
            <span className="hidden text-sm font-bold tracking-tight sm:inline">Farhan Hanafi</span>
          </Link>

          <nav aria-label="Navigasi utama" className="hidden flex-1 justify-end gap-x-4 xl:flex">
            <NavLinks page={page} />
          </nav>

          <div className="flex items-center gap-2">
            {page === "home" ? (
              <Button asChild className="hidden sm:inline-flex" size="sm" variant="outline">
                <a href={cvPdf.url} download="CV_Farhan_Hanafi.pdf">
                  <ArrowDownToLine aria-hidden="true" />
                  Download PDF
                </a>
              </Button>
            ) : null}
            <Button
              aria-label={menuOpen ? "Tutup navigasi" : "Buka navigasi"}
              aria-expanded={menuOpen}
              className="xl:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              size="icon"
              title={menuOpen ? "Tutup navigasi" : "Buka navigasi"}
              variant="ghost"
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>
        <nav aria-label="Navigasi utama" className="hidden border-t border-border bg-card/60 px-5 md:block xl:hidden">
          <div className="mx-auto flex max-w-6xl flex-wrap gap-1 py-2">
            <NavLinks page={page} />
          </div>
        </nav>
        {menuOpen ? (
          <nav aria-label="Navigasi utama" className="border-t border-border bg-card/80 px-5 md:hidden">
            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-3 gap-y-1 py-3">
              <NavLinks page={page} mobile onNavigate={() => setMenuOpen(false)} />
            </div>
          </nav>
        ) : null}
      </header>

      <main className="mx-auto min-h-[60svh] max-w-6xl px-5 md:px-8">
        {page === "home" ? (
          <HomeContent />
        ) : (
          <section className="editorial-enter py-12 md:py-16">
            <PageIntro page={page} />
            <PageContent page={page} />
          </section>
        )}
        {heading ? <span className="sr-only">{heading}</span> : null}
      </main>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-10 md:grid-cols-[1fr_1fr] md:px-8 md:py-12">
          <div>
            <p className="text-lg font-bold uppercase">Farhan Hanafi</p>
            <p className="mt-2 text-sm text-muted-foreground">{cv.location}</p>
            <div className="mt-5">
              <ContactDetails compact />
            </div>
          </div>
          <div className="md:justify-self-end">
            <p className="mb-3 text-xs font-bold uppercase text-primary">Navigasi</p>
            <nav aria-label="Navigasi footer" className="flex flex-wrap gap-x-5 gap-y-2">
              {[cvNavigation[0], cvNavigation[3], cvNavigation[6], cvNavigation[7]].map((item) => (
                <Link key={item.key} to={item.to} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
        <div className="border-t border-border">
          <p className="mx-auto max-w-6xl px-5 py-4 text-xs text-muted-foreground md:px-8">
            © {new Date().getFullYear()} Farhan Hanafi
          </p>
        </div>
      </footer>

      <Button
        aria-label="Kembali ke atas"
        className="fixed bottom-5 right-5 z-20 size-11 rounded-full bg-card/90 shadow-md backdrop-blur-sm transition-transform duration-200 hover:-translate-y-1"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        size="icon"
        title="Kembali ke atas"
        variant="outline"
      >
        <ArrowUp aria-hidden="true" />
      </Button>
    </div>
  );
}