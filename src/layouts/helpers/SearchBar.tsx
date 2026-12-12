import React, { useEffect, useRef, useState } from "react";
import Fuse from "fuse.js";
import { IoSearch, IoClose } from "react-icons/io5";
import { withAssetVersion } from "@/lib/utils/imageUrl";
import { localizePath, type Locale } from "@/i18n/locales";
import { getUI } from "@/i18n/ui";

export type SearchItem = {
  slug: string;
  data: any;
  content?: string;
};

interface Props {
  searchList: SearchItem[];
  locale?: Locale;
}

export default function SearchBar({ searchList, locale = "en" }: Props) {
  const ui = getUI(locale);
  const inputRef = useRef<HTMLInputElement>(null);
  const [inputVal, setInputVal] = useState("");
  const [results, setResults] = useState<SearchItem[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const fuse = new Fuse(searchList, {
    keys: [
      { name: "data.title", weight: 0.4 },
      { name: "data.description", weight: 0.25 },
      { name: "data.category", weight: 0.2 },
      { name: "data.tags", weight: 0.15 },
    ],
    includeScore: true,
    threshold: 0.35,
    ignoreLocation: true,
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q) {
      setInputVal(q);
    }
  }, []);

  useEffect(() => {
    const trimmed = inputVal.trim();
    if (trimmed.length >= 2) {
      const fuseResults = fuse.search(trimmed);
      setResults(fuseResults.map((r) => r.item));
      setHasSearched(true);
      
      const params = new URLSearchParams(window.location.search);
      params.set("q", trimmed);
      window.history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`);
    } else {
      setResults([]);
      setHasSearched(false);
      if (window.location.search) {
        window.history.replaceState(null, "", window.location.pathname);
      }
    }
  }, [inputVal]);

  const handleClear = () => {
    setInputVal("");
    setResults([]);
    setHasSearched(false);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className="w-full">
      {/* Search Input Bar */}
      <div className="relative max-w-2xl mx-auto mb-10">
        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-[#0D9488]">
          <IoSearch className="w-5 h-5 text-[#0D9488]" />
        </div>
        <input
          ref={inputRef}
          type="search"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder={ui.search.placeholder}
          aria-label={ui.header.searchAria}
          className="w-full pl-14 pr-12 py-4 rounded-full bg-white border-2 border-[#E2E8F0] text-[#1E293B] placeholder:text-[#1E293B]/50 text-base md:text-lg focus:outline-none focus:border-[#0D9488] focus:ring-4 focus:ring-[#0D9488]/15 shadow-sm transition-all"
        />
        {inputVal && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute inset-y-0 right-0 pr-5 flex items-center text-[#1E293B]/60 hover:text-[#1E293B] cursor-pointer"
            aria-label={ui.search.clear}
          >
            <IoClose className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Suggested Quick Search Chips */}
      {!hasSearched && (
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#1E293B]/70 block mb-3">
            {ui.search.quickTopics}
          </span>
          <div className="flex flex-wrap justify-center gap-2">
            {ui.search.quickTerms.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setInputVal(term)}
                className="min-h-[40px] px-4 py-2 rounded-full text-xs font-semibold bg-white border border-[#E2E8F0] text-[#1E293B] hover:bg-[#F1F5F9] hover:border-[#0D9488] transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results Header */}
      {hasSearched && (
        <div className="text-center mb-8">
          <p className="text-sm font-semibold text-[#1E293B]/80">
            {ui.search.showingResults(results.length, inputVal)}
          </p>
        </div>
      )}

      {/* Results Grid */}
      {results.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {results.map((item) => (
            <article
              key={item.slug}
              className="group flex flex-col bg-white rounded-[20px] border border-[#E2E8F0] overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-1 transition-all"
            >
              {item.data.featuredImage?.src && (
                <a href={item.slug} className="h-[270px] sm:h-auto sm:aspect-[4/5] bg-[#FFFFFF] p-3 border-b border-[#E2E8F0] overflow-hidden block">
                  <img
                    src={withAssetVersion(item.data.featuredImage.src)}
                    alt={item.data.title}
                    width={item.data.featuredImage.width || 560}
                    height={item.data.featuredImage.height || 840}
                    className="w-full h-full object-contain rounded-xl group-hover:scale-[1.02] transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                </a>
              )}
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-xs font-mono text-[#0D9488] font-bold uppercase mb-2">
                  {item.data.categoryName || item.data.category}
                </span>
                <h3 className="font-display font-bold text-lg text-[#1E293B] group-hover:text-[#0D9488] transition-colors mb-2 line-clamp-2">
                  <a href={item.slug}>{item.data.title}</a>
                </h3>
                <p className="text-xs text-[#1E293B]/75 line-clamp-2 mb-4 leading-relaxed flex-grow">
                  {item.data.description}
                </p>
                <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-bold text-[#1E293B]">
                  <span className="group-hover:text-[#0D9488] transition-colors">{ui.common.viewAndPrint} &rarr;</span>
                  <span className="text-[#1E293B]/60 font-normal font-mono">
                    {item.data.pageCount ? `${item.data.pageCount} ${ui.common.sheets}` : ui.common.freePrintable}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Empty State */}
      {hasSearched && results.length === 0 && (
        <div className="text-center py-14 px-6 bg-white rounded-[20px] border border-[#E2E8F0] max-w-lg mx-auto shadow-xs">
          <div className="max-w-[160px] mx-auto mb-4">
            <img
              src="/images/ui/empty-search.svg"
              alt={ui.search.noResultsTitle}
              className="w-full h-auto"
              width="160"
              height="120"
            />
          </div>
          <h3 className="font-display font-bold text-2xl text-[#1E293B] mb-2">
            {ui.search.noResultsTitle}
          </h3>
          <p className="text-sm text-[#1E293B]/75 mb-6 leading-relaxed max-w-sm mx-auto">
            {ui.search.noResultsBody(inputVal)}
          </p>
          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={handleClear}
              className="btn btn-primary text-xs py-2 px-6"
            >
              {ui.search.resetSearch}
            </button>
            <a href={localizePath("/#categories", locale)} className="btn btn-outline text-xs py-2 px-6">
              {ui.about.ctaBrowse}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
