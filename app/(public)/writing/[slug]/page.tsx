import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { dataService } from "@/lib/dataService";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const revalidate = 0;

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await dataService.getArticleBySlug(slug);
  if (!article) return {};

  return {
    title: `${article.title} | Sarmishtha Singh Chauhan Journal`,
    description: article.content.replace(/<[^>]*>/g, "").slice(0, 160),
  };
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await dataService.getArticleBySlug(slug);
  if (!article || !article.published) {
    notFound();
  }

  const formattedDate = new Date(article.publishedAt || article.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  return (
    <div className="pb-24 space-y-12">
      {/* Top Navigation Row */}
      <section className="mx-auto max-w-4xl px-6 md:px-12 pt-12">
        <Link
          href="/writing"
          className="inline-flex items-center space-x-2 text-xs tracking-[0.2em] uppercase font-light text-muted-foreground hover:text-foreground transition-colors duration-300"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Journal Index</span>
        </Link>
      </section>

      {/* Article Header */}
      <header className="mx-auto max-w-4xl px-6 md:px-12 space-y-6">
        <div className="flex flex-wrap items-center gap-4 text-xs font-light text-muted-foreground uppercase tracking-wider">
          <span>{formattedDate}</span>
          <span>&bull;</span>
          <span>{article.readTime || "5 min read"}</span>
        </div>
        
        <h1 className="font-serif text-4xl md:text-6xl font-light leading-tight text-foreground">
          {article.title}
        </h1>

        {article.tags && article.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {article.tags.map((tag: string, idx: number) => (
              <span key={idx} className="bg-zinc-100 dark:bg-zinc-900 border border-border px-3 py-1 text-xs tracking-wider text-muted-foreground font-light uppercase">
                {tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Hero Image */}
      <section className="relative w-full h-[50vh] md:h-[60vh] bg-zinc-100 border-y border-border">
        <Image
          src={article.coverImage}
          alt={article.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </section>

      {/* Article Content */}
      <section className="mx-auto max-w-3xl px-6 md:px-12 py-8">
        <div 
          className="prose dark:prose-invert font-light text-foreground"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </section>
    </div>
  );
}
