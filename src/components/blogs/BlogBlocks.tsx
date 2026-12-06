import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info, Quote } from "lucide-react";
import type { BlogBlock } from "@/data/blogs";

const serif = { fontFamily: "var(--font-playfair-display), serif" };

function ActionLink({
  href,
  className,
  style,
  children,
}: {
  href: string;
  className: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className} style={style}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className} style={style}>
      {children}
    </a>
  );
}

export function BlogBlocks({
  blocks,
  accent = "#1B5E20",
}: {
  blocks: BlogBlock[];
  accent?: string;
}) {
  return (
    <div className="flex flex-col gap-7 text-[16px] leading-[1.85] text-zinc-600">
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;
        switch (block.type) {
          case "paragraph":
            return <p key={key}>{block.text}</p>;

          case "heading":
            return (
              <h2
                key={key}
                className="text-[26px] md:text-[30px] text-[#252A34] font-semibold leading-tight mt-6 flex items-center gap-4"
                style={serif}
              >
                <span
                  className="h-8 w-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: accent }}
                />
                {block.text}
              </h2>
            );

          case "quote":
            return (
              <figure
                key={key}
                className="relative my-4 bg-[#120609] text-white p-8 md:p-12 overflow-hidden"
              >
                <Quote
                  size={120}
                  className="absolute -top-4 -right-4 opacity-10"
                  style={{ color: accent }}
                  aria-hidden
                />
                <blockquote className="relative space-y-5">
                  {block.paragraphs.map((p, i) => (
                    <p
                      key={p}
                      className={
                        i === 0
                          ? "text-[20px] md:text-[23px] leading-snug italic text-white"
                          : "text-[15px] leading-relaxed text-white/75"
                      }
                      style={i === 0 ? serif : undefined}
                    >
                      {i === 0 ? `“${p}` : p}
                      {i === block.paragraphs.length - 1 ? "”" : ""}
                    </p>
                  ))}
                </blockquote>
                <figcaption className="relative mt-8 flex items-center gap-4">
                  <span
                    className="h-[2px] w-10"
                    style={{ backgroundColor: accent }}
                  />
                  <span>
                    <span className="block font-bold text-white text-[15px]">
                      {block.author}
                    </span>
                    <span className="block text-white/60 text-[13px]">
                      {block.role}
                    </span>
                  </span>
                </figcaption>
              </figure>
            );

          case "stats":
            return (
              <div
                key={key}
                className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200 my-2"
              >
                {block.items.map((item) => (
                  <div key={item.label} className="bg-white p-6 text-center">
                    <p
                      className="text-[34px] font-semibold leading-none mb-2"
                      style={{ ...serif, color: accent }}
                    >
                      {item.value}
                    </p>
                    <p className="text-[13px] text-zinc-500 leading-snug">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            );

          case "steps":
            return (
              <ol key={key} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {block.items.map((item, i) => (
                  <li
                    key={item.title}
                    className={`flex gap-4 border border-zinc-100 bg-[#fafafa] p-5 ${
                      i === block.items.length - 1 &&
                      block.items.length % 2 === 1
                        ? "sm:col-span-2"
                        : ""
                    }`}
                  >
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white font-bold text-[14px]"
                      style={{ backgroundColor: accent }}
                    >
                      {i + 1}
                    </span>
                    <span>
                      <span className="block text-[#252A34] font-bold text-[15px] leading-snug mb-1">
                        {item.title}
                      </span>
                      <span className="block text-[14px] leading-relaxed">
                        {item.description}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            );

          case "partners":
            return (
              <div
                key={key}
                className="flex flex-col items-center gap-4 border-y border-zinc-100 py-8"
              >
                <div className="flex items-center gap-6 sm:gap-10">
                  {block.logos.map((logo, i) => (
                    <div
                      key={logo.src}
                      className="flex items-center gap-6 sm:gap-10"
                    >
                      {i > 0 && (
                        <span
                          className="text-3xl font-light"
                          style={{ color: accent }}
                          aria-hidden
                        >
                          ×
                        </span>
                      )}
                      <div className="relative h-24 w-24 sm:h-28 sm:w-28">
                        <Image
                          src={logo.src}
                          alt={logo.alt}
                          fill
                          className="object-contain"
                          sizes="112px"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-zinc-400 text-center">
                  {block.caption}
                </p>
              </div>
            );

          case "image":
            return (
              <figure key={key} className="my-2">
                <div className="relative w-full aspect-4/5 sm:aspect-video bg-[#120609] overflow-hidden">
                  <Image
                    src={block.src}
                    alt={block.alt}
                    fill
                    className="object-contain"
                    sizes="(max-width: 1024px) 100vw, 800px"
                  />
                </div>
                {block.caption && (
                  <figcaption className="mt-3 text-[13px] text-zinc-400 text-center">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          case "cta":
            return (
              <section
                key={key}
                className="my-4 p-8 md:p-10 border-2"
                style={{ borderColor: accent }}
              >
                <h2
                  className="text-[28px] text-[#252A34] font-semibold mb-3"
                  style={serif}
                >
                  {block.title}
                </h2>
                <p className="mb-7">{block.text}</p>
                <div className="flex flex-wrap gap-3">
                  {block.actions.map((action) => (
                    <ActionLink
                      key={action.label}
                      href={action.href}
                      className={`inline-flex items-center gap-2 px-5 py-3 text-[13px] font-bold uppercase tracking-wider transition-opacity hover:opacity-85 ${
                        action.primary
                          ? "text-white"
                          : "border border-zinc-300 text-[#252A34]"
                      }`}
                      style={
                        action.primary ? { backgroundColor: accent } : undefined
                      }
                    >
                      {action.label}
                      <ArrowRight size={15} strokeWidth={2.5} />
                    </ActionLink>
                  ))}
                </div>
              </section>
            );

          case "note":
            return (
              <p
                key={key}
                className="flex gap-3 bg-zinc-50 border border-zinc-100 p-5 text-[13px] leading-relaxed text-zinc-500"
              >
                <Info size={18} className="shrink-0 mt-0.5 text-zinc-400" />
                {block.text}
              </p>
            );

          case "about":
            return (
              <div key={key} className="border-t border-zinc-100 pt-6">
                <p className="text-[#252A34] font-bold text-[13px] uppercase tracking-wider mb-2">
                  {block.title}
                </p>
                <p className="text-[14px] leading-relaxed">{block.text}</p>
              </div>
            );
        }
      })}
    </div>
  );
}
