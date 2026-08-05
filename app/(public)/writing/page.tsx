import React from "react";
import Link from "next/link";
import Image from "next/image";
import { dataService } from "@/lib/dataService";

export const revalidate = 0;

export default async function WritingPage() {
  const articles = await dataService.getArticles();
  const publishedArticles = articles.filter((a: any) => a.published);

  return (
    <div className="pb-24">
      {/* Page Header */}
      <section className="mx-auto max-w-7xl px-6 md:px-12 py-16 md:py-24 space-y-4">
        <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted-foreground">Journal</span>
        <h1 className="font-serif text-4xl md:text-6xl font-light">Writing & Thoughts</h1>
        <p className="max-w-xl text-sm md:text-base font-light text-muted-foreground leading-relaxed">
          Essays on architectural materiality, spaces, structural histories, and travel sketches from the field.
        </p>
      </section>

      {/* Articles List */}
      <section className="mx-auto max-w-4xl px-6 md:px-12">
        {publishedArticles.length > 0 ? (
          <div className="space-y-16 md:space-y-24 divide-y divide-border">
            {publishedArticles.map((article: any, index: number) => {
              const formattedDate = new Date(article.publishedAt || article.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric"
              });
              
              return (
                <article key={article.id || article._id} className={`pt-12 ${index === 0 ? "pt-0" : ""} space-y-6 group`}>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-light text-muted-foreground uppercase tracking-wider">
                    <span>{formattedDate}</span>
                    <span>&bull;</span>
                    <span>{article.readTime || "5 min read"}</span>
                    {article.tags && article.tags.length > 0 && (
                      <>
                        <span>&bull;</span>
                        <span className="text-foreground font-medium">{article.tags[0]}</span>
                      </>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                    <div className="md:col-span-8 space-y-4">
                      <h2 className="font-serif text-3xl md:text-4xl font-light leading-snug group-hover:text-muted-foreground transition-colors duration-300">
                        <Link href={`/writing/${article.slug}`}>
                          {article.title}
                        </Link>
                      </h2>
                      {/* Short excerpt from content */}
                      <p className="text-sm font-light text-muted-foreground leading-relaxed line-clamp-3">
                        {article.content.replace(/<[^>]*>/g, "")}
                      </p>
                      <div className="pt-2">
                        <Link 
                          href={`/writing/${article.slug}`}
                          className="inline-flex items-center space-x-2 text-xs tracking-widest uppercase hover:underline"
                        >
                          <span>Read Essay</span>
                        </Link>
                      </div>
                    </div>
                    
                    <div className="md:col-span-4 relative aspect-[16/10] md:aspect-square bg-zinc-100 overflow-hidden border border-border/20">
                      <Image
                        src={article.coverImage}
                        alt={article.title}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                        sizes="(max-w-768px) 100vw, 250px"
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-24 border border-dashed border-border/40">
            <p className="text-sm font-light text-muted-foreground uppercase tracking-widest">
              No essays published yet
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
