import { notFound } from "next/navigation";
import { CatalogPage } from "@/components/filters/CatalogPage";
import { categoryOptions } from "@/data/catalog";

export function generateStaticParams() {
  return categoryOptions.map((c) => ({ kategori: c.value }));
}

const findCategory = (slug) => categoryOptions.find((c) => c.value === slug);

export async function generateMetadata({ params }) {
  const category = findCategory((await params).kategori);
  return category ? { title: `${category.title} · Esans Satış`, description: category.text } : {};
}

export default async function CategoryPage({ params, searchParams }) {
  const { kategori } = await params;
  const category = findCategory(kategori);
  if (!category) notFound();

  return (
    <CatalogPage
      searchParams={searchParams}
      pathname={`/esanslar/${category.value}`}
      breadcrumb={[{ label: category.label }]}
      eyebrow="Kategori"
      title={category.title}
      text={category.text}
      preset={{ kategori: [category.value] }}
      hiddenGroups={["kategori", ...(category.hiddenFilters ?? [])]}
      groupOptions={category.filterOptions}
    />
  );
}
