import Image from "next/image";
import { getImageUrl } from "@/lib/api";
import SectionHeader from "./SectionHeader";

type CategoryCard = {
  id: number;
  title: string;
  subtitle: string;
  image: string;
};

type CategoriesSectionProps = {
  categories: CategoryCard[];
};

export default function CategoriesSection({ categories }: CategoriesSectionProps) {
  return (
    <section className="border-y border-line bg-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Categories"
          title="Popular Categories"
          description="Browse top product groups from leading electronics brands."
        />

        <div className="grid gap-4 sm:grid-cols-3">
          {categories.map((category) => (
            <article key={category.id} className="group overflow-hidden rounded-md border border-line bg-surface-strong/40">
              <div className="aspect-[5/3] overflow-hidden">
                <Image
                  src={getImageUrl(category.image)}
                  alt={category.title}
                  width={900}
                  height={720}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="text-base font-bold">{category.title}</h3>
                <p className="mt-1 text-xs leading-5 text-muted">{category.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
