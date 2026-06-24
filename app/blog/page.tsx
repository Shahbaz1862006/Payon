import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Reveal } from "@/components/animations/reveal";
import { Badge } from "@/components/ui/badge";
import { BLOG_POSTS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on hospitality technology, payments and the business of dining — from the PayOn team.",
};

export default function BlogPage() {
  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Notes from the floor"
        subtitle="Ideas on hospitality technology, payments and the business of dining."
      />

      <section className="py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
          {BLOG_POSTS.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.06}>
              <Link
                href={`/blog/${post.slug}`}
                className="group glass flex h-full flex-col p-7 transition-transform hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <Badge>{post.category}</Badge>
                  <span className="text-xs text-fg/45">{post.readTime}</span>
                </div>
                <h2 className="mt-4 flex items-start gap-2 font-heading text-h3 text-fg">
                  {post.title}
                </h2>
                <p className="mt-3 flex-1 text-fg/65">{post.excerpt}</p>
                <span className="mt-5 flex items-center gap-1.5 text-sm font-medium text-brand-400">
                  Read article
                  <ArrowUpRight
                    size={16}
                    strokeWidth={2}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
