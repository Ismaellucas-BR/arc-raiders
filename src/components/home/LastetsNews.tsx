import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import NewsList from "../news/NewsList";
import NewsSkeleton from "../NewsSkeleton";
import jsonNoticias from "../../data/News.json";

export default function LastetsNews() {
  const { t } = useTranslation("home");
  const [noticias, setNoticias] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setNoticias(jsonNoticias.slice(0, 4)); // 1 destaque + 3 na lista
      setLoading(false);
    }, 300);
  }, []);

  return (
    <section
      id="news"
      className="flex flex-col items-center gap-6 md:gap-8 bg-bege w-full max-w-[100rem] py-10 lg:py-20 px-4 md:px-8 xl:px-12">
      <div className="w-full max-w-[86rem] flex flex-col gap-6 md:gap-8">
        <h2 className="text-dark-blue font-barlow font-bold text-left text-[2rem] md:text-[2.5rem] uppercase leading-none">
          {t("LatestNews")}
        </h2>

        {loading ? (
          <NewsSkeleton count={4} />
        ) : (
          <NewsList
            noticias={noticias}
            seeMoreTo="/news"
            seeMoreLabel={t("SeeMoreArticles")}
          />
        )}
      </div>
    </section>
  );
}
