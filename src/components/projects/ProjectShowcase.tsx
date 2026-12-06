import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CalendarDays,
  Mail,
  Phone,
  Quote,
} from "lucide-react";
import type { ProjectShowcase } from "@/data/projects";
import { ProjectGallery } from "@/components/projects/ProjectGallery";

const serif = { fontFamily: "var(--font-playfair-display), serif" };
const DEFAULT_ACCENT = "#1B5E20";

/** Stat strip that overlaps the bottom of the hero. */
export function ShowcaseStats({ showcase }: { showcase: ProjectShowcase }) {
  if (!showcase.stats?.length) return null;
  const accent = showcase.accent ?? DEFAULT_ACCENT;
  return (
    <div className="relative z-10 -mt-12 px-6">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-3 bg-[#120609] text-white shadow-xl">
        {showcase.stats.map((stat) => (
          <div
            key={stat.label}
            className="px-8 py-7 border-b sm:border-b-0 sm:border-r last:border-0 border-white/10"
          >
            <p
              className="text-[34px] md:text-[40px] font-semibold leading-none mb-2"
              style={{ ...serif, color: accent }}
            >
              {stat.value}
            </p>
            <p className="text-white/70 text-[13px] leading-snug">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Numbered programme elements, used in place of a plain component list. */
export function ShowcaseHowItWorks({
  showcase,
}: {
  showcase: ProjectShowcase;
}) {
  if (!showcase.howItWorks) return null;
  const accent = showcase.accent ?? DEFAULT_ACCENT;
  return (
    <section>
      <h2 className="text-3xl text-[#252A34] font-medium mb-4" style={serif}>
        How It Works
      </h2>
      <p className="text-zinc-600 leading-relaxed text-[16px] mb-8">
        {showcase.howItWorks.intro}
      </p>
      <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {showcase.howItWorks.items.map((item, idx) => (
          <li
            key={item.title}
            className="relative bg-white p-6 border border-zinc-100 shadow-sm overflow-hidden"
          >
            <span
              className="absolute -right-2 -top-4 text-[80px] font-bold leading-none opacity-10 select-none"
              style={{ ...serif, color: accent }}
              aria-hidden
            >
              {idx + 1}
            </span>
            <h3 className="text-[#252A34] font-bold text-[15px] mb-2 flex items-center gap-3">
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white text-[12px]"
                style={{ backgroundColor: accent }}
              >
                {idx + 1}
              </span>
              {item.title}
            </h3>
            <p className="text-zinc-600 text-[14px] leading-relaxed">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ShowcasePilot({ showcase }: { showcase: ProjectShowcase }) {
  const pilot = showcase.pilot;
  if (!pilot) return null;
  const accent = showcase.accent ?? DEFAULT_ACCENT;
  return (
    <section className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
      <div className="md:col-span-2 relative aspect-4/5 bg-black overflow-hidden shadow-lg">
        <Image
          src={pilot.image}
          alt={pilot.heading}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 320px"
        />
      </div>
      <div className="md:col-span-3">
        <span
          className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest mb-3"
          style={{ color: accent }}
        >
          <CalendarDays size={14} /> {pilot.date}
        </span>
        <h2
          className="text-3xl text-[#252A34] font-medium mb-5 leading-tight"
          style={serif}
        >
          {pilot.heading}
        </h2>
        <div className="space-y-4 text-zinc-600 leading-relaxed text-[15px]">
          {pilot.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Full-width sections rendered after the main two-column layout. */
export function ShowcaseFullWidth({ showcase }: { showcase: ProjectShowcase }) {
  const accent = showcase.accent ?? DEFAULT_ACCENT;
  const { partner, timeline, getInvolved, posters } = showcase;

  return (
    <>
      {partner && (
        <section className="bg-white border-y border-zinc-100 px-6 py-20">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 flex items-center justify-center gap-6 sm:gap-10">
              <div className="relative h-28 w-28 sm:h-36 sm:w-36">
                <Image
                  src="/logo.png"
                  alt="Developmental Theatre Initiative"
                  fill
                  className="object-contain"
                  sizes="144px"
                />
              </div>
              <span
                className="text-4xl font-light"
                style={{ color: accent }}
                aria-hidden
              >
                ×
              </span>
              <div className="relative h-32 w-32 sm:h-44 sm:w-44">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  fill
                  className="object-contain"
                  sizes="176px"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <span
                className="text-[12px] font-bold uppercase tracking-widest"
                style={{ color: accent }}
              >
                Strategic Partnership
              </span>
              <h2
                className="text-3xl md:text-4xl text-[#252A34] font-medium mt-3 mb-2"
                style={serif}
              >
                In partnership with {partner.name}
              </h2>
              {partner.tagline && (
                <p className="text-zinc-400 text-[13px] font-bold uppercase tracking-[0.25em] mb-6">
                  {partner.tagline}
                </p>
              )}
              <div className="space-y-4 text-zinc-600 leading-relaxed text-[15px]">
                {partner.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {partner.link && (
                <Link
                  href={partner.link.href}
                  className="mt-8 inline-flex items-center gap-2 font-bold text-[13px] uppercase tracking-wider text-[#252A34] hover:opacity-80 group"
                >
                  {partner.link.label}
                  <ArrowRight
                    size={16}
                    strokeWidth={2.5}
                    className="group-hover:translate-x-1 transition-transform"
                    style={{ color: accent }}
                  />
                </Link>
              )}
            </div>
          </div>
        </section>
      )}

      {timeline && timeline.length > 0 && (
        <section className="px-6 py-20 bg-[#fafafa]">
          <div className="max-w-[900px] mx-auto">
            <h2
              className="text-3xl md:text-4xl text-[#252A34] font-medium mb-12 text-center"
              style={serif}
            >
              The Journey So Far
            </h2>
            <ol className="relative border-l-2 border-zinc-200 ml-3 space-y-10">
              {timeline.map((step) => (
                <li key={step.title} className="pl-8 relative">
                  <span
                    className="absolute -left-[11px] top-1 h-5 w-5 rounded-full border-4 border-[#fafafa]"
                    style={{
                      backgroundColor:
                        step.state === "next" ? "#d4d4d8" : accent,
                    }}
                  />
                  <p
                    className="text-[12px] font-bold uppercase tracking-widest mb-1"
                    style={{
                      color: step.state === "next" ? "#71717a" : accent,
                    }}
                  >
                    {step.date}
                    {step.state === "current" && (
                      <span className="ml-2 rounded-full bg-[#1B5E20] px-2 py-0.5 text-[10px] text-white">
                        In progress
                      </span>
                    )}
                    {step.state === "next" && (
                      <span className="ml-2 rounded-full bg-zinc-200 px-2 py-0.5 text-[10px] text-zinc-600">
                        Coming up
                      </span>
                    )}
                  </p>
                  <h3 className="text-[#252A34] font-semibold text-[18px] mb-1">
                    {step.title}
                  </h3>
                  <p className="text-zinc-600 text-[15px] leading-relaxed">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {getInvolved && (
        <section className="relative overflow-hidden bg-[#120609] text-white px-6 py-24">
          <div
            className="absolute -top-32 -right-32 h-96 w-96 rounded-full blur-3xl opacity-20"
            style={{ backgroundColor: accent }}
            aria-hidden
          />
          <div className="relative max-w-[1200px] mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span
                className="text-[12px] font-bold uppercase tracking-[0.3em]"
                style={{ color: accent }}
              >
                Be part of the journey
              </span>
              <h2
                className="text-4xl md:text-5xl font-medium mt-4 mb-5"
                style={serif}
              >
                {getInvolved.heading}
              </h2>
              <p className="text-white/70 leading-relaxed">
                {getInvolved.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="border border-white/10 bg-white/[0.03] p-8">
                <h3 className="text-2xl font-semibold mb-1">
                  Call for Volunteers
                </h3>
                <p className="text-white/60 text-[14px] mb-6">
                  We are welcoming passionate individuals to join the team.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {getInvolved.volunteerRoles.map((role) => (
                    <div
                      key={role.title}
                      className="border border-white/10 p-4"
                    >
                      <p
                        className="font-bold uppercase tracking-wider text-[13px] mb-1"
                        style={{ color: accent }}
                      >
                        {role.title}
                      </p>
                      <p className="text-white/70 text-[13px] leading-snug">
                        {role.description}
                      </p>
                    </div>
                  ))}
                  {getInvolved.volunteerPerk && (
                    <div
                      className="p-4 text-[#120609] flex gap-3 items-start"
                      style={{ backgroundColor: accent }}
                    >
                      <Award size={20} className="shrink-0 mt-0.5" />
                      <p className="text-[13px] font-semibold leading-snug">
                        {getInvolved.volunteerPerk}
                      </p>
                    </div>
                  )}
                </div>
                <Link
                  href="/volunteer"
                  className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 font-bold text-[13px] uppercase tracking-wider text-[#120609] hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: accent }}
                >
                  Volunteer with us <ArrowRight size={16} strokeWidth={2.5} />
                </Link>
              </div>

              <div className="border border-white/10 bg-white/[0.03] p-8">
                <h3 className="text-2xl font-semibold mb-1">
                  Become a Sponsor
                </h3>
                <p className="text-white/60 text-[14px] mb-6">
                  Your financial contribution, professional expertise or in-kind
                  support can help make this initiative possible.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {getInvolved.sponsorWays.map((way) => (
                    <div key={way.title} className="border border-white/10 p-4">
                      <p
                        className="font-bold uppercase tracking-wider text-[13px] mb-1"
                        style={{ color: accent }}
                      >
                        {way.title}
                      </p>
                      <p className="text-white/70 text-[13px] leading-snug">
                        {way.description}
                      </p>
                    </div>
                  ))}
                </div>
                <a
                  href={
                    getInvolved.contacts.find((c) => c.label === "Partnerships")
                      ?.href ?? "/contact"
                  }
                  className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 font-bold text-[13px] uppercase tracking-wider border-2 hover:bg-white/5 transition-colors"
                  style={{ borderColor: accent, color: accent }}
                >
                  Sponsor the programme{" "}
                  <ArrowRight size={16} strokeWidth={2.5} />
                </a>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
              {getInvolved.contacts.map((contact) => (
                <a
                  key={contact.label}
                  href={contact.href}
                  className="flex items-start gap-3 border border-white/10 p-5 hover:border-white/30 transition-colors"
                >
                  {contact.href.startsWith("tel:") ? (
                    <Phone
                      size={18}
                      className="shrink-0 mt-0.5"
                      style={{ color: accent }}
                    />
                  ) : (
                    <Mail
                      size={18}
                      className="shrink-0 mt-0.5"
                      style={{ color: accent }}
                    />
                  )}
                  <span className="min-w-0">
                    <span className="block text-white/50 text-[11px] font-bold uppercase tracking-widest mb-1">
                      {contact.label}
                    </span>
                    <span className="block text-white text-[14px] break-words">
                      {contact.value}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {posters && posters.length > 0 && (
        <section className="px-6 py-20 bg-white">
          <div className="max-w-[1200px] mx-auto">
            <ProjectGallery
              images={posters}
              title="Campaign Posters"
              variant="portrait"
            />
          </div>
        </section>
      )}

      {(showcase.closingLine || showcase.disclaimer) && (
        <section className="px-6 pb-24 pt-4 bg-white">
          <div className="max-w-[900px] mx-auto text-center">
            {showcase.closingLine && (
              <>
                <Quote
                  size={36}
                  className="mx-auto mb-4"
                  style={{ color: accent }}
                />
                <p
                  className="text-2xl md:text-3xl text-[#252A34] leading-snug italic"
                  style={serif}
                >
                  {showcase.closingLine}
                </p>
              </>
            )}
            {showcase.disclaimer && (
              <p className="mt-10 text-zinc-400 text-[13px] leading-relaxed border-t border-zinc-100 pt-6">
                <strong className="text-zinc-500">Please note: </strong>
                {showcase.disclaimer}
              </p>
            )}
          </div>
        </section>
      )}
    </>
  );
}
