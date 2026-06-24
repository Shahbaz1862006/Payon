import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Tag } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Reveal } from "@/components/animations/reveal";
import { CtaBanner } from "@/components/sections/cta-banner";
import { BLOG_POSTS } from "@/lib/constants";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

const ARTICLE_BODY: Record<string, string[]> = {
  "qr-ordering-table-turns": [
    "In the restaurant industry, margin is measured in minutes. Every minute a table sits empty, or worse, sits occupied by diners who have finished eating but are waiting for a menu or the check, is lost potential. This is the table turn problem.",
    "Consider the standard hospitality flow: a group sits down, waits for physical menus, waits for the server to return to take their order, waits for food, eats, flags down the server for the check, waits for the check, splits the bill using manual math, and finally pays. In a busy environment, these operational delays total 15 to 20 minutes per table.",
    "By shifting to QR-first ordering, these bottlenecks disappear. Diners browse the menu immediately upon sitting down. Orders route directly to the kitchen, shaving off another 5 minutes of transcription and wait time. At the end of the meal, the bill splitting is handled entirely by the diners on their phones.",
    "The math is simple: if you save 15 minutes per table across a 3-hour dinner rush, a table that typically serves 2 covers can now easily serve 3. That is a 50% capacity lift on your busiest nights, translating directly to higher top-line revenue without adding a single waiter to the floor."
  ],
  "bill-splitting-psychology": [
    "Few moments in hospitality are as tense as the arrival of the bill. It is the friction point where a social experience turns into a financial transaction. When a large group asks to 'split it twelve ways,' the energy in the room shifts. Diners start doing napkin math, servers shuttle back and forth with credit card terminals, and other tables are left waiting.",
    "Why is the split check so problematic? It is a psychological bottleneck. Guests feel self-conscious about requesting complex splits, yet resent paying for items they did not order. Waiters feel overwhelmed by the task of manually splitting a POS check item-by-item, which often takes up to 10 minutes of screen time at the terminal.",
    "PayOn solves this friction by transferring control to the guests. With smart bill splitting, any diner can scan the QR code and instantly divide the check—either equally or dish-by-dish. Each person pays from their own device using their preferred method, such as Apple Pay or credit card.",
    "The psychology changes completely: the payment becomes an effortless, silent background process rather than a loud, frustrating negotiation. Guests leave happy, and tables turn instantly because the transaction occurs exactly when the group is ready to leave, not when the waiter is free."
  ],
  "payments-mena-hospitality": [
    "The Middle East, Turkey, and South Asia (METASA) represent some of the most dynamic yet fragmented payment landscapes in the world. For hospitality brands operating across Dubai, Istanbul, or Mumbai, understanding these regional payment preferences is key to capturing guest spend.",
    "In Dubai and the wider UAE, digital wallets rule. Diners expect seamless support for Apple Pay, Google Pay, and credit cards. However, regional merchants also require integration with platforms like PayTabs and Telr to handle local debit and credit networks. In Turkey, payment systems like Iyzico are essential for securing local card transactions, while in India, UPI and UPI-based micro-payments dominate.",
    "International tourists bring another layer of complexity: currency conversion. When tourist-heavy restaurants force diners to pay in local currencies without transparent exchange rates, it creates purchase friction. PayOn handles this by supporting 12+ currencies, allowing international visitors to see the exact amount in their home currency while settling via tokenized cards or Apple Pay.",
    "For HoReCa operators, security is non-negotiable. Tokenized cards, 3D Secure, and PCI-DSS compliance are not just checkboxes; they are the foundation of guest trust. Deploying a platform that unifies all these regional methods under a single QR code simplifies bookkeeping, reduces merchant fees, and maximizes conversions."
  ]
};

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  const paragraphs = ARTICLE_BODY[slug];

  if (!post || !paragraphs) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  return (
    <>
      <article className="relative overflow-hidden pb-16 pt-32">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Back button */}
          <Reveal>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-fg/60 hover:text-brand transition-colors"
            >
              <ArrowLeft size={16} />
              Back to blog
            </Link>
          </Reveal>

          {/* Header */}
          <div className="mt-8 border-b border-white/10 pb-8">
            <Reveal>
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-widest text-brand-300">
                <span className="flex items-center gap-1">
                  <Tag size={12} />
                  {post.category}
                </span>
                <span className="text-fg/30">•</span>
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  {post.readTime}
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-4 font-heading text-h1 text-fg leading-tight">
                {post.title}
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-4 text-lead text-fg/75">
                {post.excerpt}
              </p>
            </Reveal>
          </div>

          {/* Body */}
          <div className="prose prose-invert mt-10 max-w-none text-fg/80 space-y-6 leading-relaxed">
            {paragraphs.map((para, idx) => (
              <Reveal key={idx} delay={idx * 0.05 + 0.2}>
                <p className="text-base sm:text-lg">{para}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </article>

      {/* Related articles */}
      <section className="border-t border-white/10 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-h2 text-fg">Other articles you might like</h2>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {related.map((item, i) => (
              <Reveal key={item.slug} delay={i * 0.06}>
                <Link
                  href={`/blog/${item.slug}`}
                  className="group glass flex h-full flex-col p-7 transition-transform hover:-translate-y-1"
                >
                  <span className="inline-block self-start rounded-chip border border-brand/20 bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand-300">
                    {item.category}
                  </span>
                  <h3 className="mt-4 font-heading text-h3 text-fg leading-snug group-hover:text-brand transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-grow text-sm text-fg/60">
                    {item.excerpt}
                  </p>
                  <span className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand-400 group-hover:text-brand transition-colors">
                    Read article →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
