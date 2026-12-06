import { partnersData, partnershipTypesData } from "@/data/home";
import {
  ArrowRight,
  Building2,
  Check,
  Church,
  Crown,
  Globe,
  GraduationCap,
  HandHeart,
  Heart,
  Landmark,
  Leaf,
  Lightbulb,
  Megaphone,
  Shield,
  Users,
  type LucideIcon,
} from "lucide-react";

const PARTNERSHIP_EMAIL = "partnership@developmentaltheatreinitiative.com";

const whyPartnerReasons: { icon: LucideIcon; title: string }[] = [
  { icon: Lightbulb, title: "Innovative Theatre for Development Approach" },
  { icon: Users, title: "Strong Community Engagement Model" },
  { icon: Heart, title: "Youth-Led and Community-Centered" },
  { icon: Shield, title: "Commitment to Accountability and Impact" },
  { icon: Globe, title: "Growing National Reach" },
  { icon: Leaf, title: "Focus on Sustainable Behavioural Change" },
];

const partnerIcons: Record<string, LucideIcon> = {
  "Government Institutions": Landmark,
  "Development Agencies": Globe,
  NGOs: HandHeart,
  "Corporate Organizations": Building2,
  "Educational Institutions": GraduationCap,
  "Faith-Based Organizations": Church,
  "Traditional Authorities": Crown,
  "Media Organizations": Megaphone,
};

const serif = { fontFamily: "var(--font-playfair-display), serif" };

export function PartnersSection() {
  return (
    <section className="py-24 px-6 bg-white border-t border-zinc-100">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col items-center text-center mb-14">
          <div className="flex items-center gap-4 mb-5">
            <div className="h-[2px] w-[30px] bg-zinc-300"></div>
            <span className="text-[#1B5E20] text-[13px] font-bold uppercase tracking-wider">
              Partnership Opportunities
            </span>
            <div className="h-[2px] w-[30px] bg-zinc-300"></div>
          </div>
          <h2
            className="text-[34px] md:text-[42px] leading-[1.2] text-[#252A34] font-medium"
            style={serif}
          >
            Let&apos;s Create Change Together
          </h2>
          <p className="text-zinc-500 text-[15px] mt-4 max-w-2xl leading-relaxed">
            We work with institutions, organisations and communities that
            believe in theatre as a tool for social change.
          </p>
        </div>

        <h3
          className="text-[#252A34] text-[24px] font-medium mb-6 text-center"
          style={serif}
        >
          Why Partner With DTI
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {whyPartnerReasons.map((reason, index) => (
            <div
              key={reason.title}
              className="group relative flex items-center gap-4 p-5 bg-[#f8fafa] border border-zinc-100 hover:border-[#1B5E20]/30 hover:bg-white hover:shadow-md transition-all duration-300"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#eaf5f2] text-[#1B5E20] group-hover:bg-[#1B5E20] group-hover:text-white transition-colors duration-300">
                <reason.icon size={20} />
              </span>
              <span className="text-[#252A34] text-[15px] font-semibold leading-snug pr-6">
                {reason.title}
              </span>
              <span
                className="absolute top-3 right-4 text-[11px] font-bold text-zinc-300"
                aria-hidden
              >
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>

        <div className="relative overflow-hidden bg-[#252A34] text-white p-8 md:p-12">
          <div
            className="absolute -top-32 -right-24 h-72 w-72 rounded-full bg-[#1B5E20] opacity-30 blur-3xl"
            aria-hidden
          />
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-[#F9A825] text-[12px] font-bold uppercase tracking-[0.2em] mb-5">
                Who We Work With
              </p>
              <ul className="flex flex-wrap gap-2">
                {partnersData.map((partner) => {
                  const Icon = partnerIcons[partner.name] ?? HandHeart;
                  return (
                    <li
                      key={partner.name}
                      className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-[13px] text-white/85"
                    >
                      <Icon size={14} className="text-[#F9A825] shrink-0" />
                      {partner.name}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-white/10 lg:pl-12">
              <p className="text-[#F9A825] text-[12px] font-bold uppercase tracking-[0.2em] mb-5">
                Ways to Partner
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {partnershipTypesData.map((type) => (
                  <li
                    key={type}
                    className="flex items-center gap-2.5 text-[14px] text-white/85"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1B5E20]">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {type}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 lg:border-l lg:border-white/10 lg:pl-12 flex flex-col justify-center">
              <p
                className="text-[24px] leading-snug font-medium mb-3"
                style={serif}
              >
                Ready to make an impact with us?
              </p>
              <p className="text-white/60 text-[14px] leading-relaxed mb-7">
                Tell us about your organisation and how you&apos;d like to
                collaborate.
              </p>
              <a
                href={`mailto:${PARTNERSHIP_EMAIL}?subject=Partnership%20enquiry`}
                className="inline-flex items-center justify-center gap-2 self-start whitespace-nowrap bg-[#F9A825] hover:bg-[#ffb92e] text-[#252A34] px-6 py-3.5 text-[13px] font-bold uppercase tracking-wider transition-colors group"
              >
                Become a Partner
                <ArrowRight
                  size={16}
                  strokeWidth={2.5}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
