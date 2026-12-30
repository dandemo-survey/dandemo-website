import image_ChatGPT_Image_Jul_22__2026__03_15_14_PM_1 from '@/imports/ChatGPT_Image_Jul_22__2026__03_15_14_PM-1.png'
import image_ChatGPT_Image_Jul_22__2026__03_15_14_PM from '@/imports/ChatGPT_Image_Jul_22__2026__03_15_14_PM.png'
import { Fragment, useEffect, useRef, useState } from "react";
import { Menu, X, ArrowRight, ChevronDown, ChevronUp, Check, Users, Sprout, User, TrendingUp, Linkedin, Building2, Landmark, HeartHandshake, Briefcase, ExternalLink } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import heroImage from "@/imports/home-cover.webp";
import dandemoLogo from "@/imports/DandeMo_logo_web_transparent_clean.png";
import linaLamHeadshot from "@/imports/lina-lam-headshot.jpg";
import cathyWeiHeadshot from "@/imports/cathy-wei-headshot.jpg";
import avelineTehHeadshot from "@/imports/aveline-teh-headshot.jpg";
import { content, format, LANG_META } from "@/app/i18n";
import type { Content, Lang } from "@/app/i18n";

// Typography: CSS variables fall back from Playfair/Jost to Noto Serif/Sans KR for Hangul.
const SERIF = "var(--font-serif)";
const SANS = "var(--font-sans)";

// Media and outbound profile links for the team, aligned by index with the copy in i18n.
const TEAM_MEDIA = [
  { photo: linaLamHeadshot, linkedin: "https://www.linkedin.com/in/linalam/" },
  { photo: cathyWeiHeadshot, linkedin: "https://www.linkedin.com/in/mao-wen-cathy-wei-02aa98406/" },
  { photo: avelineTehHeadshot, linkedin: "https://www.linkedin.com/in/aveline-teh-34ab122b/" },
];

type SectionProps = { lang: Lang };

// Flip to true to bring back the old NURI Circle pricing tiers in place of the Community section.
// The “membership” copy in src/app/i18n/en.ts and ko.ts is kept intact for that purpose.
const SHOW_MEMBERSHIP_PRICING = false;

// Flip to true to bring back the Certificate banner in Programs and the Certificate tab in Resources.
// All certificate copy in src/app/i18n/en.ts and ko.ts is kept intact for that purpose.
const SHOW_CERTIFICATE = false;

function LanguageSwitch({ lang, className = "" }: { lang: Lang; className?: string }) {
  const c = content[lang];
  const order: Lang[] = ["en", "ko"];
  return (
    <div
      className={`flex items-center whitespace-nowrap ${className}`}
      role="group"
      aria-label={c.common.langGroupLabel}
    >
      {order.map((code, i) => {
        const meta = LANG_META[code];
        const active = code === lang;
        return (
          <Fragment key={code}>
            {i > 0 && (
              <span aria-hidden="true" className="mx-0.5 select-none text-foreground/25 md:mx-1">
                |
              </span>
            )}
            <a
              href={meta.href}
              lang={meta.htmlLang}
              aria-current={active ? "page" : undefined}
              onClick={(e) => {
                if (active) {
                  e.preventDefault();
                  return;
                }
                if (window.location.hash) {
                  e.preventDefault();
                  window.location.href = meta.href + window.location.hash;
                }
              }}
              className={`inline-flex min-h-11 items-center justify-center px-1.5 text-[13px] tracking-wide transition-colors md:text-sm ${
                active
                  ? "text-primary underline decoration-primary/60 underline-offset-4"
                  : "text-foreground/60 hover:text-accent"
              }`}
              style={{ fontFamily: SANS, fontWeight: active ? 500 : 400 }}
            >
              {meta.label}
            </a>
          </Fragment>
        );
      })}
    </div>
  );
}

type NavBarProps = SectionProps & {
  activeTrack: OrgTrack | null;
  onOpenTrack: (track: OrgTrack) => void;
  onGoToGateway: () => void;
};

function NavBar({ lang, activeTrack, onOpenTrack, onGoToGateway }: NavBarProps) {
  const c = content[lang];
  const [open, setOpen] = useState(false);
  const [orgMenuOpen, setOrgMenuOpen] = useState(false);
  const orgMenuRef = useRef<HTMLDivElement>(null);
  const orgTracks: OrgTrack[] = ["corporate", "partnerships"];

  useEffect(() => {
    if (!orgMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOrgMenuOpen(false);
    };
    const handlePointer = (e: MouseEvent) => {
      if (orgMenuRef.current && !orgMenuRef.current.contains(e.target as Node)) {
        setOrgMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handlePointer);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handlePointer);
    };
  }, [orgMenuOpen]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-28 flex items-center justify-between gap-4">
        <a href="#" className="flex min-w-0 items-center">
          <img
            src={dandemoLogo}
            alt="DandeMo"
            className="h-11 w-auto object-contain sm:h-14 lg:h-[72px] xl:h-[92px]"
            style={{ mixBlendMode: "multiply" }}
          />
        </a>

        <div className="hidden xl:flex items-center gap-6">
          {c.nav.links.map((link) =>
            link.href === "#corporate" ? (
              <div
                key={link.href}
                ref={orgMenuRef}
                className="relative"
                onMouseEnter={() => setOrgMenuOpen(true)}
                onMouseLeave={() => setOrgMenuOpen(false)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOrgMenuOpen(false);
                }}
              >
                <a
                  href="#corporate"
                  aria-haspopup="true"
                  aria-expanded={orgMenuOpen}
                  aria-controls="org-nav-menu"
                  onClick={(e) => {
                    e.preventDefault();
                    setOrgMenuOpen(true);
                    onGoToGateway();
                  }}
                  className="inline-flex items-center gap-1 py-2 text-sm tracking-wide text-foreground/70 hover:text-accent transition-colors duration-200 whitespace-nowrap"
                  style={{ fontFamily: SANS, fontWeight: 400 }}
                >
                  {link.label}
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${orgMenuOpen ? "rotate-180" : ""}`}
                  />
                </a>
                {orgMenuOpen && (
                  <div className="absolute left-0 top-full z-50 pt-1">
                    <div
                      id="org-nav-menu"
                      className="min-w-[240px] bg-background border border-border shadow-sm py-2"
                    >
                      {orgTracks.map((track) => {
                        const item = c.corporate.gateway[track];
                        const isActive = activeTrack === track;
                        return (
                          <button
                            key={track}
                            type="button"
                            onClick={() => {
                              setOrgMenuOpen(false);
                              onOpenTrack(track);
                            }}
                            className={`flex w-full items-center justify-between gap-4 px-5 py-3 text-left text-sm tracking-wide transition-colors ${
                              isActive ? "text-primary bg-card" : "text-foreground/75 hover:text-accent hover:bg-card"
                            }`}
                            style={{ fontFamily: SANS, fontWeight: isActive ? 500 : 400 }}
                          >
                            <span className="whitespace-nowrap">{item.title}</span>
                            {isActive ? (
                              <ChevronUp size={14} aria-hidden="true" className="shrink-0 text-accent" />
                            ) : (
                              <ArrowRight size={14} aria-hidden="true" className="shrink-0 text-accent/60" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="text-sm tracking-wide text-foreground/70 hover:text-accent transition-colors duration-200 whitespace-nowrap"
                style={{ fontFamily: SANS, fontWeight: 400 }}
              >
                {link.label}
              </a>
            )
          )}
          <a
            href="#contact"
            className="ml-4 px-5 py-2 bg-primary text-primary-foreground text-sm tracking-wide hover:bg-accent transition-colors duration-200 whitespace-nowrap"
            style={{ fontFamily: SANS, fontWeight: 500 }}
          >
            {c.nav.cta}
          </a>
          <LanguageSwitch lang={lang} className="ml-1" />
        </div>

        <div className="flex shrink-0 items-center gap-0.5 xl:hidden">
          <LanguageSwitch lang={lang} />
          <button
            className="inline-flex h-11 w-11 items-center justify-center text-foreground"
            onClick={() => setOpen(!open)}
            aria-label={open ? c.common.menuToggleClose : c.common.menuToggleOpen}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="xl:hidden bg-background px-6 py-6 flex flex-col gap-5">
          {c.nav.links.map((link) =>
            link.href === "#corporate" ? (
              <div key={link.href} className="flex flex-col gap-3">
                <a
                  href="#corporate"
                  onClick={(e) => {
                    e.preventDefault();
                    setOpen(false);
                    onGoToGateway();
                  }}
                  className="text-base text-foreground/80 hover:text-accent transition-colors"
                  style={{ fontFamily: SANS }}
                >
                  {link.label}
                </a>
                <div className="flex flex-col gap-2 pl-4 text-sm text-foreground/70">
                  {orgTracks.map((track) => (
                    <button
                      key={track}
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        onOpenTrack(track);
                      }}
                      className={`text-left transition-colors hover:text-accent ${
                        activeTrack === track ? "text-primary" : ""
                      }`}
                      style={{ fontFamily: SANS, fontWeight: activeTrack === track ? 500 : 400 }}
                    >
                      {c.corporate.gateway[track].title}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-base text-foreground/80 hover:text-accent transition-colors"
                style={{ fontFamily: SANS }}
              >
                {link.label}
              </a>
            )
          )}
          <a
            href="#contact"
            className="mt-2 px-5 py-3 bg-primary text-primary-foreground text-center text-sm tracking-wide"
            style={{ fontFamily: SANS, fontWeight: 500 }}
          >
            {c.nav.cta}
          </a>
        </div>
      )}
    </nav>
  );
}

function Hero({ lang }: SectionProps) {
  const c = content[lang];
  return (
    <section className="pt-28 min-h-screen grid grid-cols-1 lg:grid-cols-[1fr_42%]">
      <div className="flex flex-col justify-center px-8 lg:px-16 xl:px-24 py-20 lg:py-32">
        <h1
          className="text-5xl lg:text-6xl xl:text-7xl text-primary leading-[1.08] mb-6"
          style={{ fontFamily: SERIF, fontWeight: 400 }}
        >
          {c.hero.titleLines.map((line, i) => (
            <Fragment key={i}>
              {i > 0 && <br />}
              {line}
            </Fragment>
          ))}
          {c.hero.titleEm && (
            <>
              <br />
              <em>{c.hero.titleEm}</em>
            </>
          )}
        </h1>

        <p
          className="text-foreground/70 max-w-md leading-relaxed mb-6 text-[20px] text-left"
          style={{ fontFamily: SANS, fontWeight: 300 }}
        >{c.hero.lede1}</p>
        <p
          className="text-foreground/70 max-w-lg leading-relaxed mb-12 text-[20px] text-left"
          style={{ fontFamily: SANS, fontWeight: 300 }}
        >{c.hero.lede2}</p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#corporate"
            className="inline-flex items-center gap-3 px-7 py-4 bg-primary text-primary-foreground text-sm tracking-wide hover:bg-accent transition-colors duration-300 group"
            style={{ fontFamily: SANS, fontWeight: 500 }}
          >{c.hero.ctaPrimary}<ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></a>
          <a
            href="#programs"
            className="inline-flex items-center gap-3 px-7 py-4 border border-primary text-primary text-sm tracking-wide hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
            style={{ fontFamily: SANS, fontWeight: 500 }}
          >
            {c.hero.ctaSecondary}
          </a>
        </div>

        <div className="mt-8 pt-12 border-t border-border flex flex-row items-start gap-10">
          {c.hero.highlights.map(({ title, label }) => (
            <div key={label}>
              <p
                className="text-primary mb-1.5 leading-snug text-[14px]"
                style={{ fontFamily: SERIF, fontWeight: 500 }}
              >
                {title}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[14px] leading-snug text-primary" style={{ fontFamily: SERIF, fontWeight: 500 }}>
          {c.hero.foundedPrefix}English · <span lang="ko">한국어</span> · <span lang="zh">中文</span> · <span lang="vi">Tiếng Việt</span>
          {lang === "ko" ? null : "."}
        </p>
      </div>

      {/* Image side */}
      <div className="relative hidden lg:block bg-muted">
        <ImageWithFallback
          src={heroImage}
          alt={c.hero.imageAlt}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/15 mix-blend-multiply" />
        <div className="absolute bottom-10 left-8 right-8 bg-background/88 backdrop-blur-sm p-6">
          <p
            className="text-foreground/80 italic leading-relaxed text-[20px]"
            style={{ fontFamily: SERIF }}
          >
            {c.hero.quote}
          </p>
          <p
            className="mt-3 text-sm leading-relaxed text-foreground/80"
            style={{ fontFamily: SANS, fontWeight: 400 }}
          >{c.hero.quoteSub}</p>
        </div>
      </div>
    </section>
  );
}

function Services({ lang }: SectionProps) {
  const c = content[lang];
  const [active, setActive] = useState(0);
  return (
    <section id="services" className="bg-card py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_44%] gap-12 lg:gap-24 mb-16">
          <div>
            <p
              className="text-xs tracking-[0.3em] text-accent uppercase mb-4"
              style={{ fontFamily: SANS, fontWeight: 500 }}
            >{c.services.eyebrow}</p>
            <h2
              className="text-4xl lg:text-5xl text-primary leading-tight"
              style={{ fontFamily: SERIF, fontWeight: 400 }}
            >{c.services.titleLine}<br /><em>{c.services.titleEm}</em></h2>
          </div>
          <div className="flex items-end">
            <p
              className="text-foreground/70 leading-relaxed text-[20px]"
              style={{ fontFamily: SANS, fontWeight: 300 }}
            >{c.services.intro}</p>
          </div>
        </div>

        {/* Desktop: side-by-side */}
        <div className="hidden lg:grid grid-cols-3 gap-0 border border-border">
          {c.services.items.map((s, i) => (
            <div
              key={s.label}
              className={`p-10 cursor-pointer transition-colors duration-300 border-r border-border last:border-r-0 ${
                active === i ? "bg-primary text-primary-foreground" : "bg-background hover:bg-muted"
              }`}
              onClick={() => setActive(i)}
            >
              <span
                className={`text-xs tracking-[0.25em] uppercase mb-6 block transition-colors ${
                  active === i ? "text-primary-foreground/60" : "text-accent"
                }`}
                style={{ fontFamily: SANS, fontWeight: 500 }}
              >
                0{i + 1}
              </span>
              <h3
                className={`text-2xl mb-4 transition-colors ${
                  active === i ? "text-primary-foreground" : "text-primary"
                }`}
                style={{ fontFamily: SERIF, fontWeight: 400 }}
              >
                {s.label}
              </h3>
              <p
                className={`italic mb-5 transition-colors ${ active === i ? "text-primary-foreground/80" : "text-accent" } text-[18px]`}
                style={{ fontFamily: SERIF }}
              >
                {s.tagline}
              </p>
              <p
                className={`leading-relaxed mb-8 transition-colors ${ active === i ? "text-primary-foreground/80" : "text-foreground/70" } text-[18px]`}
                style={{ fontFamily: SANS, fontWeight: 300 }}
              >
                {s.body}
              </p>
              <p
                className={`leading-loose transition-colors ${ active === i ? "text-primary-foreground/50" : "text-muted-foreground" } text-[16px]`}
                style={{ fontFamily: SANS }}
              >
                {s.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile: stacked */}
        <div className="lg:hidden flex flex-col gap-4">
          {c.services.items.map((s, i) => (
            <div key={s.label} className="border border-border overflow-hidden">
              <button
                className="w-full text-left p-6 flex items-center justify-between bg-background"
                onClick={() => setActive(active === i ? -1 : i)}
              >
                <span
                  className="text-lg text-primary"
                  style={{ fontFamily: SERIF }}
                >
                  {s.label}
                </span>
                <ChevronDown
                  size={18}
                  className={`text-accent transition-transform ${active === i ? "rotate-180" : ""}`}
                />
              </button>
              {active === i && (
                <div className="px-6 pb-6 bg-card border-t border-border">
                  <p
                    className="text-sm italic text-accent mt-4 mb-3"
                    style={{ fontFamily: SERIF }}
                  >
                    {s.tagline}
                  </p>
                  <p
                    className="text-sm leading-relaxed text-foreground/70"
                    style={{ fontFamily: SANS, fontWeight: 300 }}
                  >
                    {s.body}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <p
          className="mt-10 text-center text-sm text-muted-foreground"
          style={{ fontFamily: SANS, fontWeight: 300 }}
        >
          {c.services.closingLead}{" "}
          <a
            href="#contact"
            className="text-accent hover:text-primary transition-colors no-underline"
            style={{ fontWeight: 400 }}
          >
            {c.services.closingLink}
          </a>
        </p>
      </div>
    </section>
  );
}

function TeamProfile({ member, c }: { member: Content["about"]["team"][number]; c: Content }) {
  const media = TEAM_MEDIA[c.about.team.indexOf(member)] ?? TEAM_MEDIA[0];
  return (
    <li className="min-w-0 border-t border-border pt-6" style={{ fontFamily: SANS }}>
      <div className="mb-5 grid size-28 place-items-center overflow-hidden rounded-full border border-border bg-primary/5 text-primary">
        {media.photo ? (
          <ImageWithFallback src={media.photo} alt="" className="size-full object-cover" />
        ) : (
          <span aria-hidden="true" className="text-2xl" style={{ fontFamily: SERIF }}>
            {member.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}
          </span>
        )}
      </div>
      <h4 className="text-xl text-primary" style={{ fontFamily: SERIF }}>
        {member.name}
      </h4>
      <p className="mt-1 text-sm font-medium text-foreground">{member.title}</p>
      <div className="mt-3 space-y-2 text-sm leading-relaxed whitespace-pre-line text-foreground/80">
        {member.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      {member.languages && (
        <p className="mt-3 text-sm text-primary"><span className="sr-only">{c.about.languagesLabel}</span>{member.languages}</p>
      )}
      {media.linkedin && (
        <a
          href={media.linkedin}
          aria-label={format(c.about.linkedinAria, { name: member.name })}
          className="mt-2 inline-flex size-11 items-center justify-center border border-border text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Linkedin size={18} aria-hidden="true" />
        </a>
      )}
    </li>
  );
}

function About({ lang }: SectionProps) {
  const c = content[lang];
  return (
    <section id="about" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_40%] lg:gap-16">
          <div>
            <p
              className="text-xs tracking-[0.3em] text-accent uppercase mb-4"
              style={{ fontFamily: SANS, fontWeight: 500 }}
            >
              {c.about.eyebrow}
            </p>
            <h2
              className="text-4xl lg:text-5xl text-primary leading-tight mb-8"
              style={{ fontFamily: SERIF, fontWeight: 400 }}
            >
              {c.about.titleLine}<br />
              <em>{c.about.titleEm}</em>
            </h2>
            <div
              className="space-y-5 text-foreground/70 text-base leading-relaxed"
              style={{ fontFamily: SANS, fontWeight: 300 }}
            >
              <p className="text-primary"><strong>{c.about.leadStrong}</strong></p>
              <p>{c.about.paragraphs[0]}</p>
              <p>{c.about.paragraphs[1]}</p>
              <div>
                <p>{c.about.paragraphs[2]}</p>
                <p className="mt-2 text-primary italic font-normal" style={{ fontFamily: SERIF }}>{c.about.signature}</p>
              </div>
            </div>

          </div>

            {/* Experience behind DandeMo */}
            <div className="self-end">
              <p
                className="text-xs tracking-[0.25em] text-accent uppercase mb-2"
                style={{ fontFamily: SANS, fontWeight: 500 }}
              >
                {c.about.experienceEyebrow}
              </p>
              <p
                className="text-foreground/60 text-[16px] mb-8"
                style={{ fontFamily: SANS, fontWeight: 300 }}
              >
                {c.about.experienceLead}
              </p>
              <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-1">
                {c.about.dimensions.map(({ label, items }) => (
                  <div key={label}>
                    <p
                      className="text-sm tracking-wide text-primary uppercase mb-1"
                      style={{ fontFamily: SANS, fontWeight: 500 }}
                    >
                      {label}
                    </p>
                    <p
                      className="text-foreground/60 text-[15px] leading-snug"
                      style={{ fontFamily: SANS, fontWeight: 300 }}
                    >
                      {items}
                    </p>
                  </div>
                ))}
              </div>
            </div>
        </div>
        <div className="mt-14 lg:mt-20">
          <h3 className="mb-3 text-3xl text-primary" style={{ fontFamily: SERIF }}>
            {c.about.teamHeading}
          </h3>
          <div className="mb-6 max-w-3xl space-y-3" style={{ fontFamily: SANS }}>
            <p className="text-base italic text-accent" style={{ fontFamily: SERIF }}>{c.about.teamTagline}</p>
            <p className="text-base font-light leading-relaxed text-foreground/80">{c.about.teamIntro}</p>
          </div>
          <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {c.about.team.map((member) => <TeamProfile key={member.name} member={member} c={c} />)}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Programs({ lang }: SectionProps) {
  const c = content[lang];
  return (
    <section id="programs" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center">
          <p
            className="text-xs tracking-[0.3em] text-accent uppercase mb-4"
            style={{ fontFamily: SANS, fontWeight: 500 }}
          >{c.programs.eyebrow}</p>
          <h2
            className="text-4xl lg:text-5xl text-primary"
            style={{ fontFamily: SERIF, fontWeight: 400 }}
          >
            {c.programs.heading}
          </h2>
          <p
            className="mx-auto max-w-3xl mt-5 text-[19px] lg:text-[21px] text-primary/90 leading-relaxed italic"
            style={{ fontFamily: SERIF }}
          >
            {c.programs.introQuote}
          </p>
          <p
            className="mx-auto max-w-2xl mt-3 mb-12 text-sm text-foreground/65"
            style={{ fontFamily: SANS, fontWeight: 400 }}
          >
            {c.programs.introSub}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {c.programs.items.map((prog, i) => {
            const featured = i === 1;
            return (
            <div
              key={prog.name}
              className={`relative flex flex-col p-10 border transition-shadow duration-300 hover:shadow-lg ${
                featured
                  ? "bg-primary border-primary text-primary-foreground"
                  : "bg-background border-border"
              }`}
            >
              <div className="flex-1 flex flex-col">
                <h3
                  className={`text-2xl mb-2 ${featured ? "text-primary-foreground" : "text-primary"}`}
                  style={{ fontFamily: SERIF, fontWeight: 400 }}
                >
                  {prog.name}
                </h3>
                <p
                  className={`leading-relaxed mb-6 flex-1 ${featured ? "text-primary-foreground/80" : "text-foreground/70"} text-[18px]`}
                  style={{ fontFamily: SANS, fontWeight: 300 }}
                >
                  {prog.description}
                </p>
                <div
                  className={`flex flex-wrap gap-x-2 gap-y-1 text-xs pb-6 border-b ${featured ? "text-primary-foreground/50 border-primary-foreground/20" : "text-muted-foreground border-border"}`}
                  style={{ fontFamily: SANS, fontWeight: 300 }}
                >
                  <span>{prog.duration}</span>
                  <span>·</span>
                  <span>{prog.format}</span>
                </div>
              </div>

              <div className="mt-4 flex items-end justify-end">
                <a
                  href="#contact"
                  className={`inline-flex items-center gap-2 text-sm tracking-wide group transition-colors ${
                    featured
                      ? "text-primary-foreground/80 hover:text-primary-foreground"
                      : "text-accent hover:text-primary"
                  }`}
                  style={{ fontFamily: SANS, fontWeight: 500 }}
                >
                  {c.programs.enquire}
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
            );
          })}
        </div>

        <p
          className="mt-8 text-center text-sm text-muted-foreground"
          style={{ fontFamily: SANS, fontWeight: 300 }}
        >{c.programs.groupNoteLead}<a href="#contact" className="text-accent"><strong>{c.programs.groupNoteLink}</strong></a></p>

        {/* Certificate banner */}
        {SHOW_CERTIFICATE && (
        <div className="mt-12 border border-border bg-card overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-0">
            <div className="p-10 lg:bor.der-r border-border">
              <p
                className="text-xs tracking-[0.3em] text-accent uppercase mb-3"
                style={{ fontFamily: SANS, fontWeight: 500 }}
              >
                {c.programs.certEyebrow}
              </p>
              <h3
                className="text-2xl lg:text-3xl text-primary mb-3"
                style={{ fontFamily: SERIF, fontWeight: 400 }}
              >
                {c.programs.certTitleLine}<br />
                <em>{c.programs.certTitleEm}</em>
              </h3>
              <p
                className="text-foreground/70 leading-relaxed max-w-xl text-[18px]"
                style={{ fontFamily: SANS, fontWeight: 300 }}
              >{c.programs.certDesc}</p>
              <div
                className="mt-5 flex gap-6 text-xs text-muted-foreground"
                style={{ fontFamily: SANS }}
              >
                <span className="text-[15px] text-[16px]">{c.programs.certMeta[0]}</span>
                <span>·</span>
                <span className="text-[15px] text-[16px]">{c.programs.certMeta[1]}</span>
                <span>·</span>
                <span className="text-[16px]">{c.programs.certMeta[2]}</span>
              </div>
            </div>
            <div className="p-10 flex items-center justify-center bg-background lg:bg-card">
              <a
                href="#resources"
                className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground text-sm tracking-wide hover:bg-accent transition-colors duration-300 group whitespace-nowrap"
                style={{ fontFamily: SANS, fontWeight: 500 }}
              >
                {c.programs.certCta}
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
        )}
      </div>
    </section>
  );
}

function Membership({ lang }: SectionProps) {
  const c = content[lang];
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");

  const annualMultiplier = 0.83;

  const formatPrice = (price: string) => {
    if (billing === "annual") {
      const num = parseInt(price.replace(/[₩,]/g, ""), 10);
      const annual = Math.round((num * annualMultiplier) / 1000) * 1000;
      return `₩${annual.toLocaleString()}`;
    }
    return price;
  };

  return (
    <section id="membership" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-6 text-center">
          <p
            className="text-xs tracking-[0.3em] text-accent uppercase mb-4"
            style={{ fontFamily: SANS, fontWeight: 500 }}
          >
            {c.membership.eyebrow}
          </p>
          <h2
            className="text-4xl lg:text-5xl text-primary mb-4"
            style={{ fontFamily: SERIF, fontWeight: 400 }}
          >
            {c.membership.titleLine}<br />
            <em>{c.membership.titleEm}</em>
          </h2>
          <p
            className="text-base text-muted-foreground max-w-lg mx-auto leading-relaxed"
            style={{ fontFamily: SANS, fontWeight: 300 }}
          >{c.membership.intro}</p>
        </div>

        {/* Billing toggle */}
        <div className="flex justify-center mb-14">
          <div className="inline-flex items-center border border-border bg-card p-1 gap-1">
            {(["monthly", "annual"] as const).map((b) => (
              <button
                key={b}
                onClick={() => setBilling(b)}
                className={`px-6 py-2 text-sm tracking-wide transition-colors duration-200 ${
                  billing === b
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                style={{ fontFamily: SANS, fontWeight: 500 }}
              >
                {b === "monthly" ? c.membership.monthly : c.membership.annual}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border border-border">
          {c.membership.tiers.map((tier, i) => {
            const accent = i === 1;
            return (
            <div
              key={tier.name}
              className={`relative flex flex-col border-r border-border last:border-r-0 ${
                accent ? "bg-primary text-primary-foreground" : "bg-background"
              }`}
            >
              {accent && (
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-accent text-accent-foreground text-xs tracking-[0.15em] uppercase whitespace-nowrap"
                  style={{ fontFamily: SANS, fontWeight: 500 }}
                >
                  {c.membership.recommended}
                </div>
              )}

              <div className="p-10 flex-1">
                <p
                  className={`text-xs tracking-[0.25em] uppercase mb-3 ${accent ? "text-primary-foreground/50" : "text-accent"}`}
                  style={{ fontFamily: SANS, fontWeight: 500 }}
                >
                  0{i + 1}
                </p>
                <h3
                  className={`text-3xl mb-1 ${accent ? "text-primary-foreground" : "text-primary"}`}
                  style={{ fontFamily: SERIF, fontWeight: 400 }}
                >
                  {tier.name}
                </h3>
                <p
                  className={`text-sm italic mb-6 ${accent ? "text-primary-foreground/70" : "text-accent"}`}
                  style={{ fontFamily: SERIF }}
                >
                  {tier.tagline}
                </p>

                <div className="flex items-baseline gap-1 mb-2">
                  <span
                    className={`text-4xl ${accent ? "text-primary-foreground" : "text-primary"}`}
                    style={{ fontFamily: SERIF }}
                  >
                    {formatPrice(tier.price)}
                  </span>
                  <span
                    className={`text-sm ${accent ? "text-primary-foreground/60" : "text-muted-foreground"}`}
                    style={{ fontFamily: SANS, fontWeight: 300 }}
                  >
                    {c.membership.period}
                  </span>
                </div>
                {billing === "annual" && (
                  <p
                    className={`text-xs mb-6 ${accent ? "text-primary-foreground/50" : "text-muted-foreground"}`}
                    style={{ fontFamily: SANS, fontWeight: 300 }}
                  >
                    {c.membership.billedAnnually}
                  </p>
                )}

                <p
                  className={`leading-relaxed mb-8 ${accent ? "text-primary-foreground/80" : "text-foreground/70"} text-[17px]`}
                  style={{ fontFamily: SANS, fontWeight: 300 }}
                >
                  {tier.description}
                </p>

                <ul className="space-y-3">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <Check
                        size={14}
                        className={`mt-0.5 flex-shrink-0 ${accent ? "text-primary-foreground/70" : "text-accent"}`}
                      />
                      <span
                        className={`text-sm ${accent ? "text-primary-foreground/80" : "text-foreground/70"}`}
                        style={{ fontFamily: SANS, fontWeight: 300 }}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-10 pt-0">
                <a
                  href="#contact"
                  className={`w-full py-4 flex items-center justify-center gap-3 text-sm tracking-wide transition-colors duration-300 group ${
                    accent
                      ? "bg-primary-foreground text-primary hover:bg-accent hover:text-accent-foreground"
                      : "bg-primary text-primary-foreground hover:bg-accent"
                  }`}
                  style={{ fontFamily: SANS, fontWeight: 500 }}
                >
                  {tier.cta}
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
            );
          })}
        </div>

        <p
          className="mt-8 text-center text-sm text-muted-foreground"
          style={{ fontFamily: SANS, fontWeight: 300 }}
        >
          {c.membership.onboardingLead}{" "}
          <a href="#contact" className="text-accent">
            <strong>{c.membership.onboardingLink}</strong>
          </a>
        </p>
      </div>
    </section>
  );
}

function Community({ lang }: SectionProps) {
  const c = content[lang];
  return (
    <section id="community" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_56%] lg:gap-20 lg:items-stretch">
          <div className="flex flex-col">
            <p
              className="text-xs tracking-[0.3em] text-accent uppercase mb-4"
              style={{ fontFamily: SANS, fontWeight: 500 }}
            >
              {c.community.eyebrow}
            </p>
            <h2
              className="text-4xl lg:text-5xl text-primary leading-tight"
              style={{ fontFamily: SERIF, fontWeight: 400 }}
            >
              {c.community.titleLine}<br />
              <em>{c.community.titleEm}</em>
            </h2>
            <p
              className="mt-6 max-w-md text-[18px] lg:text-[19px] leading-relaxed text-foreground/70"
              style={{ fontFamily: SANS, fontWeight: 300 }}
            >
              {c.community.intro}
            </p>
            <p
              className="mt-10 lg:mt-auto lg:pt-12 max-w-sm text-xl lg:text-2xl italic text-primary/80 leading-snug"
              style={{ fontFamily: SERIF, fontWeight: 400 }}
            >
              {c.community.closing}
            </p>
          </div>

          <div>
            <p
              className="mb-3 text-[0.7rem] tracking-[0.1em] sm:text-xs sm:tracking-[0.2em] text-accent uppercase"
              style={{ fontFamily: SANS, fontWeight: 500 }}
            >
              {c.community.itemsLead}
            </p>
            <ul className="border-t border-border">
              {c.community.items.map((item, i) => (
                <li key={item.title} className="flex gap-5 sm:gap-8 border-b border-border py-6">
                  <span
                    aria-hidden="true"
                    className="w-7 shrink-0 pt-1.5 text-xs tracking-[0.2em] text-accent"
                    style={{ fontFamily: SANS, fontWeight: 500 }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3
                      className="text-xl lg:text-2xl text-primary leading-snug"
                      style={{ fontFamily: SERIF, fontWeight: 400 }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="mt-1.5 text-[16px] leading-relaxed text-foreground/70"
                      style={{ fontFamily: SANS, fontWeight: 300 }}
                    >
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 lg:mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3">
          {c.community.ctas.map((cta, i) => {
            const external = /^https?:\/\//.test(cta.href);
            const primary = i === 0;
            return (
              <a
                key={cta.label}
                href={cta.href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`inline-flex w-full sm:w-auto items-center justify-center gap-3 px-7 py-4 text-sm tracking-wide whitespace-nowrap transition-colors duration-300 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                  primary
                    ? "bg-primary text-primary-foreground hover:bg-accent"
                    : "border border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                }`}
                style={{ fontFamily: SANS, fontWeight: 500 }}
              >
                {cta.label}
                {primary && (
                  <ArrowRight size={16} aria-hidden="true" className="shrink-0 group-hover:translate-x-1 transition-transform" />
                )}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Mission({ lang }: SectionProps) {
  const c = content[lang];
  return (
    <section className="py-24 lg:py-32 bg-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Mission statement */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_52%] gap-16 lg:gap-24 mb-20 pb-20 border-b border-primary-foreground/20">
          <div>
            <p
              className="text-xs tracking-[0.3em] text-primary-foreground/50 uppercase mb-4"
              style={{ fontFamily: SANS, fontWeight: 500 }}
            >
              {c.mission.eyebrow}
            </p>
            <h2
              className="text-4xl lg:text-5xl text-primary-foreground leading-tight"
              style={{ fontFamily: SERIF, fontWeight: 400 }}
            >
              {c.mission.titleLine}<br />
              <em>{c.mission.titleEm}</em>
            </h2>
          </div>
          <div className="flex items-center">
            <p
              className="text-base lg:text-lg text-primary-foreground/80 leading-relaxed"
              style={{ fontFamily: SANS, fontWeight: 300 }}
            >{c.mission.body}</p>
          </div>
        </div>

        {/* SDG grid */}
        <div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {c.mission.sdgs.map((sdg) => (
              <div
                key={sdg.num}
                className="flex flex-col items-center justify-center p-4 text-center group cursor-default transition-transform hover:scale-105 duration-200"
                style={{ backgroundColor: sdg.color }}
              >
                <span
                  className="text-xs text-white/80 mb-1 block"
                  style={{ fontFamily: SANS }}
                >
                  {sdg.num}
                </span>
                <span
                  className="text-xs text-white leading-snug font-medium"
                  style={{ fontFamily: SANS, fontWeight: 500 }}
                >
                  {sdg.label}
                </span>
              </div>
            ))}
          </div>
          <p
            className="mt-8 text-primary-foreground/50 leading-relaxed max-w-2xl text-[18px] text-left"
            style={{ fontFamily: SANS, fontWeight: 300 }}
          >
            {c.mission.impactNote}
          </p>
        </div>
      </div>
    </section>
  );
}

type OrgTrack = "corporate" | "partnerships";

type CorporateProps = SectionProps & {
  activeTrack: OrgTrack | null;
  onOpenTrack: (track: OrgTrack) => void;
  onCloseTrack: () => void;
};

function Corporate({ lang, activeTrack, onOpenTrack, onCloseTrack }: CorporateProps) {
  const c = content[lang];
  const g = c.corporate.gateway;
  const p = c.corporate.partnerships;
  const familiarIcons = [<Users size={22} />, <Sprout size={22} />, <User size={22} />, <TrendingUp size={22} />];
  const challengeIcons = [<Users size={22} />, <HeartHandshake size={22} />, <Briefcase size={22} />, <TrendingUp size={22} />];
  const gatewayTracks = [
    { key: "corporate" as const, icon: <Building2 size={22} />, copy: g.corporate, activeLabel: g.viewingCorporate },
    { key: "partnerships" as const, icon: <Landmark size={22} />, copy: g.partnerships, activeLabel: g.viewingPartnerships },
  ];

  const handleSelect = (track: OrgTrack) => {
    if (activeTrack === track) onCloseTrack();
    else onOpenTrack(track);
  };

  const closeButton = (
    <button
      type="button"
      onClick={onCloseTrack}
      className="inline-flex items-center gap-1.5 border border-border px-3 py-1.5 text-[11px] tracking-[0.2em] text-foreground/55 uppercase hover:border-primary/40 hover:text-primary transition-colors"
      style={{ fontFamily: SANS, fontWeight: 500 }}
    >
      {c.common.close}
      <X size={13} aria-hidden="true" />
    </button>
  );

  return (
    <section id="corporate" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Two-pathway gateway */}
        <div>
          <p
            className="text-xs tracking-[0.3em] text-accent uppercase mb-4"
            style={{ fontFamily: SANS, fontWeight: 500 }}
          >
            {g.eyebrow}
          </p>
          <h2
            className="text-4xl lg:text-5xl text-primary leading-tight mb-6"
            style={{ fontFamily: SERIF, fontWeight: 400 }}
          >
            {g.title}
          </h2>
          <p
            className="text-foreground/70 leading-relaxed text-[19px] max-w-3xl mb-10"
            style={{ fontFamily: SANS, fontWeight: 300 }}
          >
            {g.intro}
          </p>
          <div className="border-t border-border">
            <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch gap-6 lg:gap-8 pt-8 lg:pt-10">
              {gatewayTracks.map(({ key, icon, copy, activeLabel }) => {
                const isActive = activeTrack === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={`org-panel-${key}`}
                    onClick={() => handleSelect(key)}
                    className={`group flex h-full w-full flex-col border p-7 lg:p-9 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 ${
                      isActive
                        ? "border-primary bg-card shadow-sm"
                        : "border-border bg-background hover:border-primary/40 hover:bg-card hover:shadow-sm"
                    }`}
                  >
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-full mb-5 transition-colors duration-300 ${
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                      }`}
                    >
                      {icon}
                    </span>
                    <h3
                      className="text-2xl text-primary mb-3"
                      style={{ fontFamily: SERIF, fontWeight: 400 }}
                    >
                      {copy.title}
                    </h3>
                    <p
                      className="text-foreground/70 leading-relaxed text-[17px] mb-8 flex-grow"
                      style={{ fontFamily: SANS, fontWeight: 300 }}
                    >
                      {copy.body}
                    </p>
                    <span
                      className={`inline-flex items-center gap-2 self-start border-b pb-1 text-sm tracking-wide transition-colors ${
                        isActive
                          ? "border-primary text-primary"
                          : "border-primary/30 text-primary group-hover:border-accent group-hover:text-accent"
                      }`}
                      style={{ fontFamily: SANS, fontWeight: 500 }}
                    >
                      {isActive ? activeLabel : copy.cta}
                      {isActive ? (
                        <ChevronUp size={16} aria-hidden="true" />
                      ) : (
                        <ArrowRight
                          size={16}
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Panel A: Corporate Solutions */}
        {activeTrack === "corporate" && (
          <div
            id="org-panel-corporate"
            className="mt-10 lg:mt-14 border border-border bg-background scroll-mt-32 animate-in fade-in-0 slide-in-from-top-2 duration-300 motion-reduce:animate-none"
          >
            <div className="flex items-center justify-between gap-4 px-6 lg:px-12 pt-7 lg:pt-9">
              <p
                className="text-xs tracking-[0.3em] text-accent uppercase"
                style={{ fontFamily: SANS, fontWeight: 500 }}
              >
                {g.corporate.title}
              </p>
              {closeButton}
            </div>
            <div className="px-6 lg:px-12 pt-6 lg:pt-8 pb-10 lg:pb-12">
              {/* Header */}
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_44%] gap-12 lg:gap-24 mb-20 items-end">
                <div>
                  <h2
                    className="text-4xl lg:text-5xl text-primary leading-tight"
                    style={{ fontFamily: SERIF, fontWeight: 400 }}
                  >{c.corporate.titleLine}<br /><em>{c.corporate.titleEm}</em></h2>
                </div>
                <div>
                  <p
                    className="text-foreground/70 leading-relaxed text-[19px]"
                    style={{ fontFamily: SANS, fontWeight: 300 }}
                  >{c.corporate.intro}</p>
                </div>
              </div>

              {/* Does this sound familiar? */}
              <div className="mb-20 -mx-6 lg:-mx-12 px-6 lg:px-16 py-14 border-t border-b border-border">
                <div className="flex flex-col lg:flex-row gap-0">
                  <div className="lg:pr-14 lg:border-r border-border flex-shrink-0 lg:w-80 mb-10 lg:mb-0">
                    <div className="w-8 h-0.5 bg-accent mb-5" />
                    <h3
                      className="text-3xl text-primary mb-4"
                      style={{ fontFamily: SERIF, fontWeight: 400 }}
                    >
                      {c.corporate.familiarHeading}
                    </h3>
                    <p
                      className="text-foreground/60 text-[16px] leading-relaxed"
                      style={{ fontFamily: SANS, fontWeight: 300 }}
                    >
                      {c.corporate.familiarLead}
                    </p>
                    <p className="mt-4" />
                  </div>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:pl-14 flex-1">
                    {c.corporate.familiarItems.map((text, i) => (
                      <div key={i}>
                        <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center text-primary mb-4">
                          {familiarIcons[i]}
                        </div>
                        <p
                          className="text-foreground/70 leading-relaxed text-[16px]"
                          style={{ fontFamily: SANS, fontWeight: 300 }}
                        >
                          {text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="text-center pt-8 border-t border-border">
                  <p
                    className="text-xl text-primary mb-2 not-italic"
                    style={{ fontFamily: SERIF, fontWeight: 400 }}
                  >
                    {c.corporate.connectedHeading}
                  </p>
                  <p
                    className="italic text-accent text-[17px]"
                    style={{ fontFamily: SERIF }}
                  >
                    {c.corporate.connectedLine}
                  </p>
                </div>
              </div>

              {/* Four offerings */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-border">
                {c.corporate.offers.map((offer, i) => (
                  <div
                    key={offer.icon}
                    className={`p-10 border-border hover:bg-card transition-colors duration-300 group flex flex-col ${
                      i % 2 === 0 ? "border-r" : ""
                    } ${i < 2 ? "border-b" : ""}`}
                  >
                    <span
                      className="text-xs tracking-[0.25em] text-accent uppercase mb-5 block"
                      style={{ fontFamily: SANS, fontWeight: 500 }}
                    >
                      {offer.icon}
                    </span>
                    <h3
                      className="text-xl text-primary mb-4"
                      style={{ fontFamily: SERIF, fontWeight: 400 }}
                    >
                      {offer.title}
                    </h3>
                    <p
                      className="text-foreground/70 leading-relaxed mb-6 text-[18px] flex-grow"
                      style={{ fontFamily: SANS, fontWeight: 300 }}
                    >
                      {offer.body}
                    </p>
                    <div className="mt-auto">
                      <p
                        className="text-muted-foreground text-[16px]"
                        style={{ fontFamily: SANS }}
                      >
                        {offer.tags}
                      </p>
                      {"featuredProgram" in offer && (
                        <div className="mt-5 border-t border-border pt-4">
                          <p
                            className="text-xs tracking-[0.2em] text-muted-foreground uppercase mb-1.5"
                            style={{ fontFamily: SANS, fontWeight: 500 }}
                          >
                            {offer.featuredLabel}
                          </p>
                          <p
                            className="text-[18px] leading-snug text-primary"
                            style={{ fontFamily: SANS, fontWeight: 500 }}
                          >
                            {offer.featuredProgram}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Measure what matters box */}
              <div className="mt-0 border border-border border-t-0 p-10 lg:p-12 bg-background">
                <h3
                  className="text-2xl text-primary mb-3"
                  style={{ fontFamily: SERIF, fontWeight: 400 }}
                >
                  {c.corporate.measureHeading}
                </h3>
                <p
                  className="italic text-accent mb-5 text-[17px]"
                  style={{ fontFamily: SERIF }}
                >
                  {c.corporate.measureLine1}
                </p>
                <p
                  className="text-foreground/70 leading-relaxed mb-6 text-[18px] max-w-3xl"
                  style={{ fontFamily: SANS, fontWeight: 300 }}
                >
                  {c.corporate.measurePara1}
                </p>
                <p
                  className="italic text-accent mb-5 text-[17px]"
                  style={{ fontFamily: SERIF }}
                >
                  {c.corporate.measureLine2}
                </p>
                <p
                  className="text-foreground/70 leading-relaxed mb-6 text-[18px] max-w-3xl"
                  style={{ fontFamily: SANS, fontWeight: 300 }}
                >
                  {c.corporate.measurePara2}
                </p>
                <p
                  className="text-muted-foreground text-[16px]"
                  style={{ fontFamily: SANS }}
                >
                  {c.corporate.measureTags}
                </p>
              </div>
              {/* Corporate CTA */}
              <p
                className="mt-6 text-foreground/70 text-[17px] text-center"
                style={{ fontFamily: SANS, fontWeight: 300 }}
              >
                {c.corporate.ctaLead}{" "}
                <a href="#contact" className="text-accent">
                  <strong>{c.corporate.ctaLink}</strong>
                </a>
              </p>
            </div>
          </div>
        )}

        {/* Panel B: Institutional Partnerships */}
        {activeTrack === "partnerships" && (
          <div
            id="org-panel-partnerships"
            className="mt-10 lg:mt-14 border border-border bg-background scroll-mt-32 animate-in fade-in-0 slide-in-from-top-2 duration-300 motion-reduce:animate-none"
          >
            <div className="px-6 lg:px-12 pb-10 lg:pb-12">
              {/* Panel header */}
              <div className="flex items-center justify-between gap-4 pt-7 lg:pt-9">
                <p
                  className="text-xs tracking-[0.3em] text-accent uppercase"
                  style={{ fontFamily: SANS, fontWeight: 500 }}
                >
                  {p.eyebrow}
                </p>
                {closeButton}
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_44%] gap-8 lg:gap-24 mt-8 lg:mt-10 mb-20 items-end">
                <h2
                  className="text-4xl lg:text-5xl text-primary leading-tight"
                  style={{ fontFamily: SERIF, fontWeight: 400 }}
                >
                  {p.heading}
                  {lang === "ko" ? <br /> : " "}
                  <em style={lang === "ko" ? { fontStyle: "normal", fontWeight: 700 } : undefined}>
                    {p.headingEm}
                  </em>
                </h2>
                <div>
                  <p
                    className="text-foreground/70 leading-relaxed text-[19px]"
                    style={{ fontFamily: SANS, fontWeight: 300 }}
                  >
                    {p.intro}
                  </p>
                </div>
              </div>

              {/* Where greater impact is needed */}
              <div className="mb-20 -mx-6 lg:-mx-12 px-6 lg:px-16 py-14 border-t border-b border-border">
                <div className="flex flex-col lg:flex-row gap-0">
                  <div className="lg:pr-14 lg:border-r border-border flex-shrink-0 lg:w-80 mb-10 lg:mb-0">
                    <div className="w-8 h-0.5 bg-accent mb-5" />
                    <h3
                      className="text-3xl text-primary mb-4"
                      style={{ fontFamily: SERIF, fontWeight: 400 }}
                    >
                      {p.challengesHeading}
                    </h3>
                    <p
                      className="text-foreground/60 text-[16px] leading-relaxed"
                      style={{ fontFamily: SANS, fontWeight: 300 }}
                    >
                      {p.challengesLead}
                    </p>
                    <p className="mt-4" />
                  </div>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:pl-14 flex-1">
                    {p.challengesItems.map((text, i) => (
                      <div key={i}>
                        <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center text-primary mb-4">
                          {challengeIcons[i]}
                        </div>
                        <p
                          className="text-foreground/70 leading-relaxed text-[16px]"
                          style={{ fontFamily: SANS, fontWeight: 300 }}
                        >
                          {text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="text-center pt-8 border-t border-border">
                  <p
                    className="text-xl text-primary mb-2 not-italic"
                    style={{ fontFamily: SERIF, fontWeight: 400 }}
                  >
                    {p.connectedHeading}
                  </p>
                  <p
                    className="italic text-accent text-[17px]"
                    style={{ fontFamily: SERIF }}
                  >
                    {p.connectedLine}
                  </p>
                </div>
              </div>

              {/* Four focus areas — no images */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-border">
                {p.focusCards.map((card, i) => (
                  <div
                    key={card.num}
                    className={`p-10 border-border hover:bg-card transition-colors duration-300 group flex flex-col ${
                      i % 2 === 0 ? "lg:border-r" : ""
                    } ${i < 2 ? "border-b" : i === 2 ? "border-b lg:border-b-0" : ""}`}
                  >
                    <span
                      className="text-xs tracking-[0.25em] text-accent uppercase mb-5 block"
                      style={{ fontFamily: SANS, fontWeight: 500 }}
                    >
                      {card.num}
                    </span>
                    <h3
                      className="text-xl text-primary mb-4"
                      style={{ fontFamily: SERIF, fontWeight: 400 }}
                    >
                      {card.title}
                    </h3>
                    <p
                      className="text-foreground/70 leading-relaxed text-[18px]"
                      style={{ fontFamily: SANS, fontWeight: 300 }}
                    >
                      {card.body}
                    </p>
                  </div>
                ))}
              </div>

              {/* Create impact that lasts box */}
              <div className="mt-0 border border-border border-t-0 p-10 lg:p-12 bg-background">
                <h3
                  className="text-2xl text-primary mb-3"
                  style={{ fontFamily: SERIF, fontWeight: 400 }}
                >
                  {p.outcomesHeading}
                </h3>
                <p
                  className="italic text-accent mb-5 text-[17px]"
                  style={{ fontFamily: SERIF }}
                >
                  {p.outcomesLine1}
                </p>
                <p
                  className="text-foreground/70 leading-relaxed mb-6 text-[18px] max-w-3xl"
                  style={{ fontFamily: SANS, fontWeight: 300 }}
                >
                  {p.outcomesPara1}
                </p>
                <p
                  className="italic text-accent mb-5 text-[17px]"
                  style={{ fontFamily: SERIF }}
                >
                  {p.outcomesLine2}
                </p>
                <p
                  className="text-foreground/70 leading-relaxed mb-6 text-[18px] max-w-3xl"
                  style={{ fontFamily: SANS, fontWeight: 300 }}
                >
                  {p.outcomesPara2}
                </p>
                <p
                  className="text-muted-foreground text-[16px]"
                  style={{ fontFamily: SANS }}
                >
                  {p.outcomesTags}
                </p>
              </div>
              {/* Partnerships CTA */}
              <p
                className="mt-6 text-foreground/70 text-[17px] text-center"
                style={{ fontFamily: SANS, fontWeight: 300 }}
              >
                {p.ctaLead}{" "}
                <a href="#contact" className="text-accent">
                  <strong>{p.ctaLink}</strong>
                </a>
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Resources({ lang }: SectionProps) {
  const c = content[lang];
  // Assessment state
  const allQuestions = [
    ...c.resources.resilienceQuestions.map((q) => ({ q, category: "resilience" })),
    ...c.resources.adaptabilityQuestions.map((q) => ({ q, category: "adaptability" })),
  ];
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = (category: string) => {
    const qs = allQuestions.filter((q) => q.category === category);
    return qs.reduce((acc, q) => {
      const idx = allQuestions.indexOf(q);
      return acc + (answers[idx] ?? 0);
    }, 0);
  };

  const maxScore = 5 * 5;

  const label = (s: number) => {
    const pct = s / maxScore;
    if (pct >= 0.8) return { text: c.resources.resultLabelStrong, color: "text-green-600" };
    if (pct >= 0.5) return { text: c.resources.resultLabelDeveloping, color: "text-accent" };
    return { text: c.resources.resultLabelNeedsSupport, color: "text-primary" };
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length < allQuestions.length) return;
    setSubmitted(true);
  };

  // Cert tab
  const [activeModule, setActiveModule] = useState<number | null>(null);

  // Resources tab
  const [activeTab, setActiveTab] = useState<"newsletter" | "assessment" | "certificate" | "links">("newsletter");

  const tabKeys = (SHOW_CERTIFICATE ? ["newsletter", "assessment", "certificate", "links"] : ["newsletter", "assessment", "links"]) as readonly ("newsletter" | "assessment" | "certificate" | "links")[];

  return (
    <section id="resources" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-12">
          <p
            className="text-xs tracking-[0.3em] text-accent uppercase mb-4"
            style={{ fontFamily: SANS, fontWeight: 500 }}
          >{c.resources.eyebrow}</p>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_44%] gap-12 lg:gap-24">
            <h2
              className="text-4xl lg:text-5xl text-primary leading-tight"
              style={{ fontFamily: SERIF, fontWeight: 400 }}
            >{c.resources.titleLine}<br /><em>{c.resources.titleEm}</em></h2>
            <div className="flex items-end">
              <p
                className="text-muted-foreground leading-relaxed text-[20px]"
                style={{ fontFamily: SANS, fontWeight: 300 }}
              >{c.resources.intro}</p>
            </div>
          </div>
        </div>

        {/* Tab navigation */}
        <div className="flex border-b border-border mb-12 gap-0 overflow-x-auto">
          {tabKeys.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 sm:px-6 py-4 text-[13px] sm:text-sm tracking-wide border-b-2 transition-colors duration-200 shrink-0 whitespace-nowrap ${
                  activeTab === tab
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
                style={{ fontFamily: SANS, fontWeight: activeTab === tab ? 500 : 400 }}
              >
                {c.resources.tabs[tab]}
              </button>
          ))}
        </div>

        {/* ── Newsletter ── */}
        {activeTab === "newsletter" && (
          <div className="rounded-lg bg-primary text-primary-foreground p-8 lg:p-12">
            <p
              className="text-xs tracking-[0.25em] uppercase text-primary-foreground/75 mb-4"
              style={{ fontFamily: SANS, fontWeight: 500 }}
            >
              {c.resources.newsletter.eyebrow}
            </p>
            <h3
              className="text-3xl lg:text-4xl font-semibold mb-4"
              style={{ fontFamily: SANS, fontWeight: 600 }}
            >
              {c.resources.newsletter.title}
            </h3>
            <p
              className="italic text-lg text-primary-foreground/90 mb-5"
              style={{ fontFamily: SERIF }}
            >
              {c.resources.newsletter.subtitle}
            </p>
            <p
              className="text-primary-foreground/85 leading-relaxed max-w-3xl mb-8"
              style={{ fontFamily: SANS, fontWeight: 300 }}
            >
              {c.resources.newsletter.body}
            </p>
            <a
              href={c.resources.newsletter.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded bg-background text-primary font-medium py-3.5 px-4 sm:px-6 whitespace-nowrap hover:bg-card transition-colors"
              style={{ fontFamily: SANS, fontWeight: 500 }}
            >
              {c.resources.newsletter.cta}
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
        )}

        {/* ── Assessments ── */}
        {activeTab === "assessment" && (
          <div>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-y-5">
              {/* Resilience Assessment */}
              <div className="lg:col-start-1 lg:row-start-1 lg:row-end-[span_6] lg:grid lg:grid-rows-subgrid">
                <div className="mb-6 lg:mb-1">
                  <span
                    className="text-xs tracking-[0.2em] text-accent uppercase"
                    style={{ fontFamily: SANS }}
                  >
                    {c.resources.assessment1Label}
                  </span>
                  <h3
                    className="text-2xl text-primary mt-2"
                    style={{ fontFamily: SERIF, fontWeight: 400 }}
                  >
                    {c.resources.resilienceTitle}
                  </h3>
                  <p
                    className="text-muted-foreground mt-2 leading-relaxed text-[17px]"
                    style={{ fontFamily: SANS, fontWeight: 300 }}
                  >
                    {c.resources.rateInstruction}
                  </p>
                </div>
                <div className="space-y-5 lg:contents lg:space-y-0">
                  {c.resources.resilienceQuestions.map((q, i) => (
                    <div key={i} className="flex flex-col bg-card border border-border p-5">
                      <p
                        className="text-sm text-foreground mb-4 leading-relaxed"
                        style={{ fontFamily: SANS, fontWeight: 300 }}
                      >
                        {q}
                      </p>
                      <div className="mt-auto flex gap-2">
                        {[1, 2, 3, 4, 5].map((v) => (
                          <button
                            key={v}
                            onClick={() => !submitted && setAnswers((a) => ({ ...a, [i]: v }))}
                            disabled={submitted}
                            className={`w-9 h-9 text-sm border transition-colors duration-150 ${
                              answers[i] === v
                                ? "bg-primary text-primary-foreground border-primary"
                                : "border-border text-muted-foreground hover:border-accent hover:text-accent"
                            } ${submitted ? "cursor-default" : "cursor-pointer"}`}
                            style={{ fontFamily: SANS }}
                          >
                            {v}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cultural Adaptability */}
              <div className="lg:col-start-2 lg:row-start-1 lg:row-end-[span_6] lg:grid lg:grid-rows-subgrid">
                <div className="mb-6 lg:mb-1">
                  <span
                    className="text-xs tracking-[0.2em] text-accent uppercase"
                    style={{ fontFamily: SANS }}
                  >
                    {c.resources.assessment2Label}
                  </span>
                  <h3
                    className="text-2xl text-primary mt-2"
                    style={{ fontFamily: SERIF, fontWeight: 400 }}
                  >
                    {c.resources.adaptabilityTitle}
                  </h3>
                  <p
                    className="text-muted-foreground mt-2 leading-relaxed text-[17px]"
                    style={{ fontFamily: SANS, fontWeight: 300 }}
                  >
                    {c.resources.rateInstruction}
                  </p>
                </div>
                <div className="space-y-5 lg:contents lg:space-y-0">
                  {c.resources.adaptabilityQuestions.map((q, localIdx) => {
                    const globalIdx = c.resources.resilienceQuestions.length + localIdx;
                    return (
                      <div key={localIdx} className="flex flex-col bg-card border border-border p-5">
                        <p
                          className="text-sm text-foreground mb-4 leading-relaxed"
                          style={{ fontFamily: SANS, fontWeight: 300 }}
                        >
                          {q}
                        </p>
                        <div className="mt-auto flex gap-2">
                          {[1, 2, 3, 4, 5].map((v) => (
                            <button
                              key={v}
                              onClick={() => !submitted && setAnswers((a) => ({ ...a, [globalIdx]: v }))}
                              disabled={submitted}
                              className={`w-9 h-9 text-sm border transition-colors duration-150 ${
                                answers[globalIdx] === v
                                  ? "bg-primary text-primary-foreground border-primary"
                                  : "border-border text-muted-foreground hover:border-accent hover:text-accent"
                              } ${submitted ? "cursor-default" : "cursor-pointer"}`}
                              style={{ fontFamily: SANS }}
                            >
                              {v}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <p
              className="mt-6 text-sm leading-relaxed text-muted-foreground"
              style={{ fontFamily: SANS, fontWeight: 300 }}
            >
              {c.resources.assessmentScopeNote}
            </p>

            {/* Submit / Results */}
            <div className="mt-10">
              {!submitted ? (
                <div className="flex items-center gap-6">
                  <button
                    onClick={handleSubmit}
                    disabled={Object.keys(answers).length < allQuestions.length}
                    className="px-8 py-4 bg-primary text-primary-foreground text-sm tracking-wide hover:bg-accent transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ fontFamily: SANS, fontWeight: 500 }}
                  >
                    {c.resources.submit}
                  </button>
                  <p
                    className="text-xs text-muted-foreground"
                    style={{ fontFamily: SANS, fontWeight: 300 }}
                  >
                    {format(c.resources.answeredTemplate, { n: Object.keys(answers).length, m: allQuestions.length })}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {[
                    { title: c.resources.resultResilience, s: score("resilience") },
                    { title: c.resources.resultAdaptability, s: score("adaptability") },
                  ].map(({ title, s }) => {
                    const l = label(s);
                    const pct = Math.round((s / maxScore) * 100);
                    const name = lang === "en" ? title.toLowerCase() : title;
                    return (
                      <div key={title} className="bg-card border border-border p-8">
                        <p
                          className="text-xs tracking-[0.2em] text-muted-foreground uppercase mb-3"
                          style={{ fontFamily: SANS }}
                        >
                          {title}
                        </p>
                        <div className="flex items-baseline gap-3 mb-4">
                          <span
                            className="text-4xl text-primary"
                            style={{ fontFamily: SERIF }}
                          >
                            {s}/{maxScore}
                          </span>
                          <span className={`text-sm font-medium ${l.color}`} style={{ fontFamily: SANS }}>
                            {l.text}
                          </span>
                        </div>
                        <div className="w-full bg-muted h-2 mb-5">
                          <div
                            className="bg-primary h-2 transition-all duration-700"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <p
                          className="text-sm text-foreground/70 leading-relaxed"
                          style={{ fontFamily: SANS, fontWeight: 300 }}
                        >
                          {format(
                            pct >= 80
                              ? c.resources.resultStrong
                              : pct >= 50
                              ? c.resources.resultDeveloping
                              : c.resources.resultNeeds,
                            { title: name },
                          )}
                        </p>
                        <a
                          href="#contact"
                          className="mt-5 inline-flex items-center gap-2 text-sm text-accent hover:text-primary transition-colors group"
                          style={{ fontFamily: SANS, fontWeight: 500 }}
                        >
                          {c.resources.discussLink}
                          <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                      </div>
                    );
                  })}
                </div>
              )}
              <p className="mt-4 text-sm font-normal leading-relaxed text-foreground/80" style={{ fontFamily: SANS }}>
                {c.resources.availableLead}<span lang="ko">한국어</span>{c.resources.availableMid}
                {lang === "ko" ? <span lang="ko">중국어</span> : <span lang="zh">中文</span>}
                {c.resources.availableTail}{" "}
                <a
                  href="https://tools.dandemo.page/"
                  className="inline-flex min-h-11 items-center text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {c.resources.toolsLink}
                </a>
              </p>
            </div>
          </div>
        )}

        {/* ── Career Enhancement Certificate ── */}
        {SHOW_CERTIFICATE && activeTab === "certificate" && (
          <div>
            <div className="mb-10 grid grid-cols-1 lg:grid-cols-[1fr_40%] gap-8 items-end">
              <div>
                <h3
                  className="text-3xl text-primary mb-3"
                  style={{ fontFamily: SERIF, fontWeight: 400 }}
                >{c.resources.certHeading}</h3>
                <p
                  className="text-base text-foreground/70 leading-relaxed"
                  style={{ fontFamily: SANS, fontWeight: 300 }}
                >{c.resources.certIntro}</p>
              </div>
              <div className="lg:text-right">
                <div
                  className="inline-block border border-primary px-6 py-3 text-sm text-primary"
                  style={{ fontFamily: SANS }}
                >{c.resources.certMeta}</div>
              </div>
            </div>

            <div className="space-y-3">
              {c.resources.certModules.map((mod, i) => (
                <div key={mod.code} className="border border-border overflow-hidden">
                  <button
                    className={`w-full text-left p-6 flex items-center justify-between transition-colors ${
                      activeModule === i ? "bg-primary text-primary-foreground" : "bg-background hover:bg-card"
                    }`}
                    onClick={() => setActiveModule(activeModule === i ? null : i)}
                  >
                    <div className="flex items-center gap-6">
                      <span
                        className={`text-xs w-14 flex-shrink-0 ${activeModule === i ? "text-primary-foreground/50" : "text-accent"}`}
                        style={{ fontFamily: SANS }}
                      >
                        {mod.code}
                      </span>
                      <span
                        className={`text-base ${activeModule === i ? "text-primary-foreground" : "text-primary"}`}
                        style={{ fontFamily: SERIF, fontWeight: 400 }}
                      >
                        {mod.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 flex-shrink-0 ml-4">
                      <span
                        className={`hidden sm:block text-xs ${activeModule === i ? "text-primary-foreground/50" : "text-muted-foreground"}`}
                        style={{ fontFamily: SANS }}
                      >
                        {mod.duration}
                      </span>
                      <span
                        className={`hidden sm:block text-xs px-2 py-0.5 border ${
                          activeModule === i
                            ? "border-primary-foreground/30 text-primary-foreground/60"
                            : "border-border text-muted-foreground"
                        }`}
                        style={{ fontFamily: SANS, fontWeight: 400 }}
                      >
                        {mod.level}
                      </span>
                      <ChevronDown
                        size={17}
                        className={`transition-transform ${activeModule === i ? "rotate-180 text-primary-foreground/70" : "text-muted-foreground"}`}
                      />
                    </div>
                  </button>
                  {activeModule === i && (
                    <div className="px-6 pb-6 bg-card border-t border-border">
                      <p
                        className="text-sm text-foreground/70 leading-relaxed mt-5 max-w-2xl"
                        style={{ fontFamily: SANS, fontWeight: 300 }}
                      >
                        {mod.desc}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <a
                          href="#programs"
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-sm tracking-wide hover:bg-accent transition-colors group"
                          style={{ fontFamily: SANS, fontWeight: 500 }}
                        >
                          {c.resources.moduleEnroll}
                          <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a
                          href="#contact"
                          className="inline-flex items-center px-5 py-2.5 border border-primary text-primary text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                          style={{ fontFamily: SANS, fontWeight: 400 }}
                        >
                          {c.resources.moduleQuestion}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-10 bg-primary p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <p
                  className="text-xl text-primary-foreground mb-1"
                  style={{ fontFamily: SERIF, fontStyle: "italic" }}
                >
                  {c.resources.certCompleteHeading}
                </p>
                <p
                  className="text-sm text-primary-foreground/70"
                  style={{ fontFamily: SANS, fontWeight: 300 }}
                >{c.resources.certCompleteText}</p>
              </div>
              <a
                href="#contact"
                className="flex-shrink-0 inline-flex items-center gap-3 px-7 py-4 bg-primary-foreground text-primary text-sm tracking-wide hover:bg-accent hover:text-accent-foreground transition-colors group"
                style={{ fontFamily: SANS, fontWeight: 500 }}
              >{c.resources.startFull}<ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" /></a>
            </div>
          </div>
        )}

        {/* ── External Resources ── */}
        {activeTab === "links" && (
          <div>
            <div className="mb-10">
              <h3
                className="text-3xl text-primary mb-3"
                style={{ fontFamily: SERIF, fontWeight: 400 }}
              >
                {c.resources.linksHeading}
              </h3>
              <p
                className="text-base text-foreground/70 leading-relaxed max-w-2xl"
                style={{ fontFamily: SANS, fontWeight: 300 }}
              >
                {c.resources.linksIntro}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {c.resources.externalCategories.map((cat) => (
                <div key={cat.category} className="border border-border">
                  <div className="px-7 py-5 border-b border-border bg-card flex items-center gap-3">
                    <span className="text-lg">{cat.icon}</span>
                    <h4
                      className="text-base text-primary"
                      style={{ fontFamily: SERIF, fontWeight: 400 }}
                    >
                      {cat.category}
                    </h4>
                  </div>
                  <ul className="divide-y divide-border">
                    {cat.links.map((link) => (
                      <li key={link.label} className="px-7 py-5 hover:bg-card transition-colors group">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-primary hover:text-accent transition-colors font-medium flex items-center gap-2 group-hover:gap-3 duration-200"
                              style={{ fontFamily: SANS, fontWeight: 500 }}
                            >
                              {link.label}
                              <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                            </a>
                            <p
                              className="text-xs text-muted-foreground mt-1 leading-relaxed"
                              style={{ fontFamily: SANS, fontWeight: 300 }}
                            >
                              {link.desc}
                            </p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-10 bg-card border border-border p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p
                className="text-sm text-foreground/70 leading-relaxed"
                style={{ fontFamily: SANS, fontWeight: 300 }}
              >
                {c.resources.suggestLead}
              </p>
              <a
                href="#contact"
                className="flex-shrink-0 inline-flex items-center gap-2 text-sm text-accent hover:text-primary transition-colors group"
                style={{ fontFamily: SANS, fontWeight: 500 }}
              >
                {c.resources.suggestLink}
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Stories({ lang }: SectionProps) {
  const c = content[lang];
  return (
    <section id="stories" className="py-24 lg:py-32 bg-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-16">
          <p
            className="text-xs tracking-[0.3em] text-primary-foreground/50 uppercase mb-4"
            style={{ fontFamily: SANS, fontWeight: 500 }}
          >
            {c.stories.eyebrow}
          </p>
          <h2
            className="text-4xl lg:text-5xl text-primary-foreground mb-4"
            style={{ fontFamily: SERIF, fontWeight: 400 }}
          >
            {c.stories.titleLine}<br />
            <em>{c.stories.titleEm}</em>
          </h2>
          <p
            className="text-primary-foreground/50 text-[15px] max-w-xl"
            style={{ fontFamily: SANS, fontWeight: 300 }}
          >
            {c.stories.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border-t border-primary-foreground/20">
          {c.stories.testimonials.map((t, i) => (
            <div
              key={i}
              className="flex flex-col py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0 border-b lg:border-b-0 lg:border-r border-primary-foreground/20 last:border-r-0"
            >
              <p
                className="text-base lg:text-lg text-primary-foreground/90 leading-relaxed italic mb-8"
                style={{ fontFamily: SERIF, fontWeight: 400 }}
              >
                "{t.quote}"
              </p>
              <div className="mt-auto">
                <p
                  className="text-sm text-primary-foreground"
                  style={{ fontFamily: SANS, fontWeight: 500 }}
                >
                  {t.name}
                </p>
                <p
                  className="text-sm text-primary-foreground mt-1"
                  style={{ fontFamily: SANS, fontWeight: 300 }}
                >
                  {t.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-16 mt-8 border-t border-primary-foreground/20">
          <p
            className="text-primary-foreground text-2xl mb-3 italic"
            style={{ fontFamily: SERIF, fontWeight: 400 }}
          >
            {c.stories.closingHeading}
          </p>
          <p
            className="text-primary-foreground/60 text-[17px]"
            style={{ fontFamily: SANS, fontWeight: 300 }}
          >
            {c.stories.closingText}
          </p>
        </div>
      </div>
    </section>
  );
}

function FAQ({ lang }: SectionProps) {
  const c = content[lang];
  return (
    <section id="faq" className="py-24 lg:py-32 bg-background scroll-mt-28">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <div className="bg-card border border-border rounded-2xl p-8 sm:p-10 lg:p-12 shadow-sm">
          <p
            className="text-xs tracking-[0.3em] text-accent uppercase mb-3"
            style={{ fontFamily: SANS, fontWeight: 500 }}
          >
            {c.faq.eyebrow}
          </p>
          <h2
            className="text-3xl sm:text-4xl text-primary mb-8"
            style={{ fontFamily: SERIF, fontWeight: 400 }}
          >
            {c.faq.heading}
          </h2>
          <dl className="divide-y divide-border">
            {c.faq.items.map((item) => (
              <div key={item.q} className="py-6 first:pt-0 last:pb-0">
                <dt
                  className="text-foreground text-base sm:text-lg mb-2"
                  style={{ fontFamily: SANS, fontWeight: 600 }}
                >
                  {item.q}
                </dt>
                <dd
                  className="text-muted-foreground text-sm sm:text-[15px] leading-relaxed"
                  style={{ fontFamily: SANS, fontWeight: 400 }}
                >
                  {item.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Contact({ lang }: SectionProps) {
  const c = content[lang];
  const cards = [
    {
      ...c.contact.card1,
      style: "border border-primary bg-primary text-primary-foreground hover:bg-transparent hover:text-primary active:bg-transparent active:text-primary",
    },
    {
      ...c.contact.card2,
      style: "border border-primary text-primary hover:bg-primary hover:text-primary-foreground",
    },
  ];
  return (
    <section id="contact" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_56%] gap-16 lg:gap-24">
          <div>
            <p
              className="text-xs tracking-[0.3em] text-accent uppercase mb-4"
              style={{ fontFamily: SANS, fontWeight: 500 }}
            >
              {c.contact.eyebrow}
            </p>
            <h2
              className="text-4xl lg:text-5xl text-primary leading-tight mb-8"
              style={{ fontFamily: SERIF, fontWeight: 400 }}
            >
              {c.contact.titleLine}<br />
              <em>{c.contact.titleEm}</em>
            </h2>
            <div className="space-y-4 text-foreground/70 leading-relaxed text-[18px]" style={{ fontFamily: SANS, fontWeight: 300 }}>
              <p>{c.contact.paragraphs[0]}</p>
              <p>{c.contact.paragraphs[1]}</p>
              <p>{c.contact.paragraphs[2]}</p>
            </div>
          </div>

          <div className="border-t border-border lg:border-t-0 lg:border-l pt-8 lg:pt-0 lg:pl-12" style={{ fontFamily: SANS }}>
            <h3 className="text-sm tracking-[0.2em] uppercase text-primary font-medium mb-6">{c.contact.connectHeading}</h3>
            {cards.map(({ title, description, label, href, style }) => (
              <div key={title} className="max-w-lg last:mt-8 last:border-t last:border-border last:pt-8">
                <h4 className="text-lg text-primary font-normal mb-2">{title}</h4>
                <p className="text-base text-foreground/70 leading-relaxed mb-4">{description}</p>
                <a
                  href={href}
                  className={`inline-flex min-h-11 items-center gap-3 px-6 py-3 text-sm font-medium tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${style}`}
                >
                  {label}
                  <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
                </a>
              </div>
            ))}
          </div>
        </div>
        <dl className="mt-12 grid gap-6 border-t border-border pt-8 sm:grid-cols-3" style={{ fontFamily: SANS }}>
          {[
            { label: c.contact.metaLabels.email, value: "hello@dandemo.page" },
            { label: c.contact.metaLabels.basedIn, value: c.contact.basedInValue },
            {
              label: c.contact.metaLabels.languages,
              value: (
                <>
                  {c.contact.languagesValue[0]} · <span lang="ko" style={{ fontFamily: "'Noto Sans KR', sans-serif" }}>{c.contact.languagesValue[1]}</span> · <span lang="zh" style={{ fontFamily: "'Noto Sans SC', sans-serif" }}>{c.contact.languagesValue[2]}</span> · <span lang="vi">{c.contact.languagesValue[3]}</span>.
                </>
              ),
            },
          ].map(({ label, value }) => (
            <div key={label}>
              <dt className="text-sm font-normal text-accent">{label}</dt>
              <dd className="mt-1 text-sm text-foreground/70">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

type LegalModalCopy = Content["footer"]["modals"]["privacy"];

function LegalModal({ modal, onClose, closeLabel }: { modal: LegalModalCopy; onClose: () => void; closeLabel: string }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-background max-w-2xl w-full max-h-[80vh] overflow-y-auto p-10 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-5 right-5 text-muted-foreground hover:text-foreground transition-colors" aria-label={closeLabel}>
          <X size={20} />
        </button>
        <p className="text-xs tracking-[0.3em] text-accent uppercase mb-4" style={{ fontFamily: SANS, fontWeight: 500 }}>{modal.eyebrow}</p>
        <h2 className="text-2xl text-primary mb-6" style={{ fontFamily: SERIF, fontWeight: 400 }}>{modal.heading}</h2>
        <div className="space-y-5 text-foreground/70 text-[16px] leading-relaxed" style={{ fontFamily: SANS, fontWeight: 300 }}>
          {modal.items.map((item) => (
            <p key={item.title}><strong className="text-foreground" style={{ fontWeight: 500 }}>{item.title}</strong><br />{item.body}</p>
          ))}
          <p className="text-muted-foreground text-[14px]">{modal.updated}</p>
        </div>
      </div>
    </div>
  );
}

function Footer({ lang }: SectionProps) {
  const c = content[lang];
  const [openModal, setOpenModal] = useState<"privacy" | "disclaimer" | "terms" | null>(null);
  return (
    <><footer className="bg-foreground text-primary-foreground py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-10 mb-12 pb-12 border-b border-primary-foreground/10">
          <div>
            <p
              className="text-2xl mb-1"
              style={{ fontFamily: SERIF, fontStyle: "italic" }}
            >
              DandeMo
            </p>
            <p
              className="text-xs tracking-[0.15em] text-primary-foreground/40 uppercase mb-4"
              style={{ fontFamily: SANS, fontWeight: 300 }}
            >
              {c.footer.tagline}
            </p>
            <p
              className="text-sm text-primary-foreground/50 leading-relaxed max-w-xs"
              style={{ fontFamily: SANS, fontWeight: 300 }}
            >
              {c.footer.description}
            </p>
          </div>
          {c.footer.columns.map(({ heading, links }) => (
            <div key={heading}>
              <p
                className="text-xs tracking-[0.2em] text-primary-foreground/40 uppercase mb-4"
                style={{ fontFamily: SANS, fontWeight: 500 }}
              >
                {heading}
              </p>
              <ul className="space-y-2">
                {links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                      style={{ fontFamily: SANS, fontWeight: 300 }}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p
            className="text-xs text-primary-foreground/30"
            style={{ fontFamily: SANS, fontWeight: 300 }}
          >
            {c.footer.copyrightLine1}<br />{c.footer.copyrightLine2}
          </p>
          <p
            className="text-xs text-primary-foreground/30"
            style={{ fontFamily: SANS, fontWeight: 300 }}
          >
            <button onClick={() => setOpenModal("privacy")} className="text-primary-foreground/30 underline underline-offset-2 hover:text-primary-foreground/60 transition-colors text-xs">{c.footer.privacyPolicy}</button> · <button onClick={() => setOpenModal("disclaimer")} className="text-primary-foreground/30 underline underline-offset-2 hover:text-primary-foreground/60 transition-colors text-xs">{c.footer.disclaimer}</button> · <button onClick={() => setOpenModal("terms")} className="text-primary-foreground/30 underline underline-offset-2 hover:text-primary-foreground/60 transition-colors text-xs">{c.footer.termsOfUse}</button>
          </p>
        </div>
      </div>
    </footer>
      {openModal && (
        <LegalModal
          modal={c.footer.modals[openModal]}
          onClose={() => setOpenModal(null)}
          closeLabel={c.common.close}
        />
      )}
    </>
  );
}

export default function App({ lang = "en" }: { lang?: Lang }) {
  const [activeTrack, setActiveTrack] = useState<OrgTrack | null>(null);

  const scrollToId = (id: string) => {
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const openOrgTrack = (track: OrgTrack) => {
    setActiveTrack(track);
    scrollToId(`org-panel-${track}`);
  };

  const goToGateway = () => {
    setActiveTrack(null);
    scrollToId("corporate");
  };

  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <NavBar
        lang={lang}
        activeTrack={activeTrack}
        onOpenTrack={openOrgTrack}
        onGoToGateway={goToGateway}
      />
      <Hero lang={lang} />
      <Mission lang={lang} />
      <Services lang={lang} />
      <Corporate
        lang={lang}
        activeTrack={activeTrack}
        onOpenTrack={openOrgTrack}
        onCloseTrack={() => setActiveTrack(null)}
      />
      <Programs lang={lang} />
      {SHOW_MEMBERSHIP_PRICING ? <Membership lang={lang} /> : <Community lang={lang} />}
      <Resources lang={lang} />
      <About lang={lang} />
      <Stories lang={lang} />
      <FAQ lang={lang} />
      <Contact lang={lang} />
      <Footer lang={lang} />
    </div>
  );
}
