import Link from "next/link";
import { articleTypes, readingMinutes } from "@/data/articles";

// Yazı kapağı: görsel gelene kadar başlıklı sade bir zemin (3:2)
export function ArticleCover({ article, className = "" }) {
  return (
    <div data-theme="light" className={`relative flex aspect-3/2 items-end bg-placeholder p-6 ${className}`}>
      <span className="eyebrow">{article.cover}</span>
    </div>
  );
}

// Yazı kartı. `large`: rehber sayfasında öne çıkan yazı (görsel solda, metin sağda)
export function ArticleCard({ article, large = false }) {
  const meta = (
    <p className="text-small text-fg-muted">
      <time dateTime={article.date.iso}>{article.date.label}</time> · <span className="data">{readingMinutes(article)}</span> dk okuma
    </p>
  );

  if (large) {
    return (
      <article className="relative grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-6">
        <ArticleCover article={article} className="lg:col-span-7" />
        <div className="flex flex-col gap-3 lg:col-span-5">
          <p className="eyebrow text-primary">{articleTypes[article.type]}</p>
          <h2 className="text-h2">
            <Link href={`/rehber/${article.slug}`} className="transition-colors duration-150 ease-enter after:absolute after:inset-0 hover:text-primary">
              {article.title}
            </Link>
          </h2>
          <p className="text-body-lg text-fg-secondary">{article.excerpt}</p>
          {meta}
          <span className="pt-2 text-small text-primary">Yazıyı oku</span>
        </div>
      </article>
    );
  }

  return (
    <article className="relative flex flex-col gap-4">
      <ArticleCover article={article} />
      <div className="flex flex-col gap-2">
        <p className="eyebrow text-primary">{articleTypes[article.type]}</p>
        <h3 className="text-h3">
          <Link href={`/rehber/${article.slug}`} className="transition-colors duration-150 ease-enter after:absolute after:inset-0 hover:text-primary">
            {article.title}
          </Link>
        </h3>
        <p className="text-body text-fg-secondary">{article.excerpt}</p>
        {meta}
      </div>
    </article>
  );
}
