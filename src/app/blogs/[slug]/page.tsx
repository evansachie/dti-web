import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import type { Metadata } from "next";
import { allBlogPosts, categoryColors } from "@/data/blogs";
import { createPageMetadata } from "@/lib/seo";
import { NewsletterForm } from "@/components/newsletter/NewsletterForm";
import { BlogBlocks } from "@/components/blogs/BlogBlocks";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return allBlogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = allBlogPosts.find((p) => p.slug === slug);

  if (!post) {
    return createPageMetadata({
      title: "Post Not Found",
      description: "The requested blog post could not be found.",
      path: "/blogs",
    });
  }

  return createPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blogs/${post.slug}`,
    image: post.image,
  });
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = allBlogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = allBlogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  const categories = Array.from(new Set(allBlogPosts.map((p) => p.category)));

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans">
      <PageHero title="Blog & News" breadcrumb="Blogs" />

      <div className="max-w-[1200px] mx-auto px-6 w-full py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-16 items-start">
          <article>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-zinc-500 hover:text-[#1B5E20] text-[13px] font-semibold uppercase tracking-wider transition-colors mb-8 group"
            >
              <ArrowLeft
                size={14}
                className="group-hover:-translate-x-1 transition-transform"
              />
              Back to Blogs
            </Link>

            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span
                className={`${categoryColors[post.category]} text-[11px] font-bold px-3 py-1.5 uppercase tracking-widest rounded-full`}
              >
                {post.category}
              </span>
              <span className="flex items-center gap-1.5 text-zinc-400 text-[13px]">
                <Calendar size={13} /> {post.date}
              </span>
              <span className="flex items-center gap-1.5 text-zinc-400 text-[13px]">
                <Clock size={13} /> {post.readTime}
              </span>
            </div>

            <h1
              className="text-[32px] md:text-[42px] leading-[1.2] text-[#252A34] font-medium mb-8"
              style={{ fontFamily: "var(--font-playfair-display), serif" }}
            >
              {post.title}
            </h1>

            {post.poster ? (
              <div className="relative w-full aspect-4/5 sm:aspect-[4/3] overflow-hidden mb-10 bg-[#120609]">
                <Image
                  src={post.poster}
                  alt={post.title}
                  fill
                  className="object-contain py-6"
                  sizes="(max-width: 1024px) 100vw, 800px"
                  preload
                />
              </div>
            ) : (
              <div className="relative w-full aspect-video overflow-hidden mb-10 bg-zinc-50 border border-zinc-100 rounded-sm">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-contain p-4"
                  preload
                />
              </div>
            )}

            <div className="prose prose-zinc max-w-none text-[15px] leading-[1.85] text-zinc-600">
              <p
                className="text-xl font-medium text-[#252A34] mb-8 leading-relaxed border-l-4 pl-5"
                style={{ borderColor: post.accent ?? "transparent" }}
              >
                {post.excerpt}
              </p>

              {post.blocks ? (
                <div className="not-prose">
                  <BlogBlocks blocks={post.blocks} accent={post.accent} />
                </div>
              ) : post.content ? (
                post.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))
              ) : (
                <>
                  <p>
                    For many communities across rural Ghana, traditional
                    classroom education has long been inaccessible — limited by
                    underfunded schools, high dropout rates, and a persistent
                    disconnect between formal curricula and lived, local
                    realities.{" "}
                    {post.category === "Education"
                      ? "DTI is working to bridge that gap"
                      : "DTI works directly with community members"}{" "}
                    — not with textbooks alone, but with the transformative
                    power of participatory theatre.
                  </p>

                  <h2
                    style={{
                      fontFamily: "var(--font-playfair-display), serif",
                      color: "#252A34",
                      fontSize: "26px",
                      fontWeight: "600",
                      margin: "2rem 0 1rem",
                    }}
                  >
                    Driving Real Community Change
                  </h2>
                  <p>
                    Using the Theatre for Development (TfD) methodology, DTI
                    facilitators work directly with community members —
                    including youth, parents, chiefs, and local leaders — to
                    co-create performances that speak truth to their specific
                    situation. This is not scripted entertainment imposed from
                    outside. It is collaborative storytelling that emerges from
                    the community itself.
                  </p>

                  <p>
                    The results are measurable. Following our recent
                    interventions, we have seen increased community mobilization
                    and securing direct commitments from local authorities to
                    address the core social issues highlighted during our
                    performances. Theatre, in this case, directly catalyzes
                    political will and civic action.
                  </p>

                  <h2
                    style={{
                      fontFamily: "var(--font-playfair-display), serif",
                      color: "#252A34",
                      fontSize: "26px",
                      fontWeight: "600",
                      margin: "2rem 0 1rem",
                    }}
                  >
                    Future Outlook
                  </h2>
                  <p>
                    DTI is expanding its participatory models to new community
                    sites in 2026, with funding support from partner
                    institutions. Each site receives a tailored programme
                    including needs assessment, performance development, and
                    post-performance dialogue facilitation. We are actively
                    seeking institutional partners and individual donors to
                    scale this work further.
                  </p>
                </>
              )}
            </div>

            <div className="mt-12 pt-8 border-t border-zinc-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#FFF8E1] flex items-center justify-center text-[#1B5E20] font-black text-xl">
                  E
                </div>
                <div>
                  <p className="text-[#252A34] font-bold text-[15px]">
                    Enoch Aggrey
                  </p>
                  <p className="text-zinc-400 text-[13px]">
                    Founder & Executive Director, DTI
                  </p>
                </div>
              </div>
            </div>
          </article>

          <aside className="lg:sticky lg:top-28 flex flex-col gap-10">
            <div>
              <h3 className="text-[16px] font-bold text-[#252A34] uppercase tracking-wider mb-6 pb-3 border-b border-zinc-100">
                Related Articles
              </h3>
              <div className="flex flex-col gap-6">
                {relatedPosts.map((rPost, i) => (
                  <Link
                    key={i}
                    href={`/blogs/${rPost.slug}`}
                    className="flex gap-4 group items-start"
                  >
                    <div className="relative w-20 h-20 shrink-0 overflow-hidden">
                      <Image
                        src={rPost.image}
                        alt={rPost.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div>
                      <span className="text-[#1B5E20] text-[10px] font-bold uppercase tracking-widest">
                        {rPost.category}
                      </span>
                      <p className="text-[#252A34] text-[13px] font-semibold leading-snug group-hover:text-[#1B5E20] transition-colors line-clamp-2 mt-0.5">
                        {rPost.title}
                      </p>
                      <p className="text-zinc-400 text-[12px] mt-1">
                        {rPost.date}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[16px] font-bold text-[#252A34] uppercase tracking-wider mb-6 pb-3 border-b border-zinc-100">
                Categories
              </h3>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <Link
                    key={cat}
                    href="/blogs"
                    className="px-4 py-2 border border-zinc-200 text-zinc-600 text-[12px] font-semibold hover:border-[#1B5E20] hover:text-[#1B5E20] transition-colors"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-[#252A34] p-7 text-white">
              <p className="text-[#1B5E20] text-[11px] font-bold uppercase tracking-widest mb-3">
                Newsletter
              </p>
              <p className="text-white font-semibold text-[16px] mb-3 leading-snug">
                Get updates on our latest stories & projects
              </p>
              <NewsletterForm
                variant="sidebar"
                placeholder="Your email address"
              />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
