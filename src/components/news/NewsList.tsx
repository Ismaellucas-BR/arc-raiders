import { useState } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { ArrowRightIcon } from "@phosphor-icons/react";

import enNews from "../../i18n/locales/en/News.json";
import ptNews from "../../i18n/locales/pt/News.json";

export interface NewsItem {
  slug: string;
  thumb?: string;
  date?: string;
  items?: { type: string; value: any }[];
}

export interface NewsEntry {
  slug: string;
  thumb?: string;
  title: string;
  date: string;
  excerpt: string;
  /** Etiqueta traduzida; vazia para notícias genéricas. */
  tag: string;
}

interface Props {
  noticias?: NewsItem[];
  /** Mostra a linha "Veja mais artigos" no final (usado na Home). */
  seeMoreTo?: string;
  seeMoreLabel?: string;
}

type TagKey = "patchNotes" | "storeUpdate" | "update" | "news";

function getTagKey(slug: string): TagKey {
  if (slug.includes("patch-notes")) return "patchNotes";
  if (slug.includes("store")) return "storeUpdate";
  if (slug.includes("update")) return "update";
  return "news";
}

function getExcerpt(items: NewsItem["items"], max = 150) {
  const raw = items?.find((i) => i.type === "paragraph")?.value;
  if (typeof raw !== "string") return "";
  const clean = raw.replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max).trimEnd()}…` : clean;
}

/** Junta os dados originais com a tradução do idioma atual (título, data, resumo). */
export function useNewsEntries(noticias: NewsItem[]): NewsEntry[] {
  const { t, i18n } = useTranslation("common");
  const translations = (i18n.language === "en" ? enNews : ptNews) as NewsItem[];

  return noticias.map((n) => {
    const tr = translations.find((x) => x.slug === n.slug);
    const items = tr?.items ?? n.items ?? [];
    const tagKey = getTagKey(n.slug);
    return {
      slug: n.slug,
      thumb: n.thumb,
      title: items.find((i) => i.type === "title")?.value ?? n.slug,
      date: items.find((i) => i.type === "date")?.value ?? n.date ?? "",
      excerpt: getExcerpt(items),
      tag: tagKey === "news" ? "" : t(`NewsTags.${tagKey}`),
    };
  });
}

function Thumb({
  src,
  className,
  placeholderClass = "bg-dark-blue/80",
}: {
  src?: string;
  className: string;
  placeholderClass?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    // Placeholder com as cores do projeto quando a imagem não existe/carrega
    return <div className={`${className} ${placeholderClass}`} aria-hidden />;
  }

  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${className} object-cover`}
    />
  );
}

export function NewsRow({ entry }: { entry: NewsEntry }) {
  return (
    <Link
      to={`/news/${entry.slug}`}
      className="group flex items-center justify-between gap-4 border-l-4 border-transparent px-4 py-4 md:px-5 hover:bg-dark-blue/10 hover:border-yellow-arc transition-colors border-b border-b-dark-blue/15">
      <div className="flex flex-col items-start gap-2 min-w-0">
        {entry.tag && (
          <span className="font-barlow font-semibold text-xs text-white bg-dark-blue rounded-sm px-2 py-0.5">
            {entry.tag}
          </span>
        )}
        <h3 className="font-barlow font-semibold text-dark-blue text-[1.125rem] md:text-[1.5rem] leading-6 md:leading-7">
          {entry.title}
        </h3>
        <span className="font-barlow font-medium text-xs md:text-sm tracking-wider text-dark-blue/70">
          {entry.date}
        </span>
      </div>
      <Thumb
        src={entry.thumb}
        className="w-[110px] h-[60px] md:w-[300px] md:h-[100px] shrink-0"
      />
    </Link>
  );
}

export function SeeMoreRow({ to, label }: { to: string; label?: string }) {
  return (
    <Link
      to={to}
      className="group flex items-center justify-between px-4 md:px-5 py-5 font-barlow font-semibold uppercase text-sm tracking-widest text-dark-blue hover:text-yellow-arc transition-colors">
      {label}
      <ArrowRightIcon
        size={24}
        weight="regular"
        className="transition-transform group-hover:translate-x-1"
      />
    </Link>
  );
}

export default function NewsList({
  noticias = [],
  seeMoreTo,
  seeMoreLabel,
}: Props) {
  const lista = useNewsEntries(noticias);

  if (lista.length === 0) return null;

  const [featured, ...rest] = lista;

  return (
    <div className="w-full">
      {/* Destaque */}
      <Link
        to={`/news/${featured.slug}`}
        className="group flex flex-col gap-4 bg-dark-blue border-l-4 border-yellow-arc p-4 md:flex-row md:items-center md:gap-8 md:p-5">
        <Thumb
          src={featured.thumb}
          placeholderClass="bg-white/10"
          className="w-full h-[180px] md:w-[300px] md:h-[200px] md:shrink-0"
        />
        <div className="flex flex-col gap-2 text-left">
          <span className="font-barlow text-sm font-medium tracking-wider text-white/70">
            {featured.date}
          </span>
          <h3 className="font-barlow font-semibold text-white text-[1.5rem] leading-7 md:text-[2.25rem] md:leading-10 group-hover:text-yellow-arc transition-colors">
            {featured.title}
          </h3>
          {featured.excerpt && (
            <p className="font-barlow font-medium text-white/70 text-base md:text-lg leading-6 md:max-w-[34rem]">
              {featured.excerpt}
            </p>
          )}
        </div>
      </Link>

      {/* Lista */}
      <ul className="flex flex-col">
        {rest.map((n) => (
          <li key={n.slug}>
            <NewsRow entry={n} />
          </li>
        ))}
      </ul>

      {/* Ver mais */}
      {seeMoreTo && <SeeMoreRow to={seeMoreTo} label={seeMoreLabel} />}
    </div>
  );
}
