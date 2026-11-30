import { useTranslation } from "react-i18next";
import Data from "../../data/News.json";
import { NewsRow, SeeMoreRow, useNewsEntries } from "./NewsList";

interface Props {
  /** Slug do post aberto — ele não aparece na lista. */
  currentSlug?: string;
  limit?: number;
}

export default function MoreArticles({ currentSlug, limit = 4 }: Props) {
  const { t } = useTranslation("common");
  const { t: tHome } = useTranslation("home");

  const outros = Data.filter((n) => n.slug !== currentSlug).slice(0, limit);
  const entries = useNewsEntries(outros);

  if (entries.length === 0) return null;

  return (
    <section className="mt-10 mb-6">
      <h2 className="font-barlow font-bold uppercase text-dark-blue text-[1.5rem] md:text-[2rem] px-4 md:px-5 pb-3 border-b-2 border-dark-blue">
        {t("MoreArticles")}
      </h2>

      <ul className="flex flex-col">
        {entries.map((n) => (
          <li key={n.slug}>
            <NewsRow entry={n} />
          </li>
        ))}
      </ul>

      <SeeMoreRow to="/news" label={tHome("SeeMoreArticles")} />
    </section>
  );
}
