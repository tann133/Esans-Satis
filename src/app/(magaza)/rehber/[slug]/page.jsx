import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { ArticleBody, TableOfContents } from "@/components/articles/ArticleBody";
import { ArticleCard, ArticleCover } from "@/components/articles/ArticleCard";
import { articles, articleTypes, readingMinutes } from "@/data/articles";
import { notes as allNotes } from "@/data/notes";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

const findArticle = (slug) => articles.find((a) => a.slug === slug);

export async function generateMetadata({ params }) {
  const article = findArticle((await params).slug);
  return article ? { title: `${article.title} · Rehber · Esans Satış`, description: article.excerpt, keywords: article.keywords } : {};
}

// Okuma modu. Mobilde tek sütun; geniş ekranda başlık ile kapak yan yana, gövdede solda sabit içindekiler ve sağda geniş yazı alanı.
export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) notFound();

  const mentioned = article.notes.map((s) => allNotes.find((n) => n.slug === s)).filter(Boolean);
  const others = articles.filter((a) => a.slug !== article.slug);

  return (
    <>
      <div className="site-container">
        <Breadcrumb items={[{ label: "Ana sayfa", href: "/" }, { label: "Rehber", href: "/rehber" }, { label: article.title }]} />
      </div>

      <article className="site-container flex flex-col gap-12 pt-8 pb-16 lg:pb-24">
        {/* Başlık bloğu: mobilde üstte, geniş ekranda kapakla yan yana */}
        <header className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-6">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <p className="eyebrow text-primary">{articleTypes[article.type]}</p>
            <h1 className="text-h1">{article.title}</h1>
            <p className="text-body-lg text-fg-secondary">{article.excerpt}</p>
            <p className="text-small text-fg-muted">
              <time dateTime={article.date.iso}>{article.date.label}</time> · <span className="data">{readingMinutes(article)}</span> dk okuma
            </p>
          </div>
          <ArticleCover article={article} className="lg:col-span-7" />
        </header>

        {/* Gövde: geniş ekranda solda sabit içindekiler, sağda geniş yazı alanı */}
        <div className="grid grid-cols-1 gap-10 border-t border-line pt-12 lg:grid-cols-12 lg:gap-6">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-(--sticky-top)">
              <TableOfContents blocks={article.blocks} />
            </div>
          </aside>

          <div className="flex min-w-0 flex-col gap-12 lg:col-span-9 lg:pl-6">
            <ArticleBody blocks={article.blocks} />

            {/* Yazıda geçen notalar */}
            {mentioned.length > 0 && (
              <section className="flex flex-col gap-4 border-t border-line pt-10">
                <h2 className="text-h3">Yazıda geçen notalar</h2>
                <ul className="flex flex-wrap gap-x-3 gap-y-1 text-body">
                  {mentioned.map((n, i) => (
                    <li key={n.slug}>
                      {i > 0 && <span aria-hidden className="pr-3 text-fg-secondary">·</span>}
                      <Link href={`/nota/${n.slug}`} className="text-primary underline decoration-1 underline-offset-4 transition-colors duration-150 ease-enter hover:text-primary-hover">
                        {n.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </article>

      {/* Diğer yazılar */}
      {others.length > 0 && (
        <section className="border-t border-line">
          <div className="site-container section-y flex flex-col gap-10">
            <h2 className="text-h2">Diğer yazılar</h2>
            <div className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {others.map((a) => <ArticleCard key={a.slug} article={a} />)}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-line bg-surface-subtle">
        <div className="site-container flex flex-col gap-6 py-16 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2">
            <h2 className="text-h2">Okuduklarınızı kendi parfümünüze taşıyın</h2>
            <p className="max-w-prose text-body text-fg-secondary">Notaları keşfedin, esansınızı seçin ve oranları hesaplayıcıyla kolayca bulun.</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Button href="/notalar">Notaları keşfet</Button>
            <Button href="/karisim-hesaplayici" variant="secondary">Karışım hesaplayıcı</Button>
          </div>
        </div>
      </section>
    </>
  );
}
