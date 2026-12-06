import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import type { BlogPost } from "@/data/blogs";

const serif = { fontFamily: "var(--font-playfair-display), serif" };

/** Large campaign-style card for the newest announcement. */
export function BlogSpotlight({ post }: { post: BlogPost }) {
  const accent = post.accent ?? "#1B5E20";

  return (
    <div className="mb-24">
      <div className="flex items-center gap-4 mb-8">
        <div className="h-[2px] w-[30px] bg-zinc-300"></div>
        <span
          className="text-[13px] font-bold uppercase tracking-wider"
          style={{ color: accent }}
        >
          Just Announced
        </span>
      </div>

      <Link
        href={`/blogs/${post.slug}`}
        className="group relative grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] overflow-hidden bg-[#120609] text-white shadow-xl"
      >
        <div
          className="absolute -bottom-40 -right-40 h-[420px] w-[420px] rounded-full blur-3xl opacity-25"
          style={{ backgroundColor: accent }}
          aria-hidden
        />
        <div className="relative h-[420px] lg:h-auto lg:min-h-[560px]">
          <Image
            src={post.poster ?? post.image}
            alt={post.title}
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-contain p-6 lg:p-8 group-hover:scale-[1.02] transition-transform duration-700"
            preload
          />
        </div>
        <div className="relative p-10 lg:p-14 flex flex-col justify-center">
          <span
            className="self-start text-[11px] font-bold px-3 py-1.5 uppercase tracking-widest rounded-full text-[#120609] mb-6"
            style={{ backgroundColor: accent }}
          >
            {post.category}
          </span>
          <h2
            className="text-[28px] md:text-[38px] leading-[1.2] font-medium mb-6"
            style={serif}
          >
            {post.title}
          </h2>
          <p className="text-white/70 text-[15px] leading-relaxed mb-8">
            {post.excerpt}
          </p>
          <div className="flex items-center gap-5 text-white/50 text-[12px] font-medium mb-10">
            <span className="flex items-center gap-1.5">
              <Calendar size={13} />
              {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={13} />
              {post.readTime}
            </span>
          </div>
          <span
            className="inline-flex items-center gap-2 font-bold text-[13px] uppercase tracking-wider"
            style={{ color: accent }}
          >
            Read the announcement
            <ArrowRight
              size={16}
              strokeWidth={2.5}
              className="group-hover:translate-x-1 transition-transform"
            />
          </span>
        </div>
      </Link>
    </div>
  );
}
