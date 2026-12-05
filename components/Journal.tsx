
"use client";

import { useState } from "react";

const categories = ["All", "Design", "Tech", "Strategy", "Culture"];


const articles = [
  {
    number: "01",
    category: "Design",
    title: "Why your design system needs a story, not just tokens",
    date: "Sep 18, 2026",
    read: "6 min read",
    description:
      "A great design system is more than a collection of reusable components. It needs a clear story, a shared language and a purpose that connects every decision.",
  },
  {
    number: "02",
    category: "Tech",
    title: "Headless WordPress in 2026: When it's actually worth it",
    date: "Sep 04, 2026",
    read: "9 min read",
    description:
      "Headless architecture promises flexibility and speed, but is it always the right choice? We explore when the extra complexity is worth the investment.",
  },
  {
    number: "03",
    category: "Strategy",
    title: "The 90-minute workshop that saves most rebrands",
    date: "Aug 21, 2026",
    read: "5 min read",
    description:
      "Most rebrands fail in the first meeting. Here's the exact 90-minute workshop agenda we run to get every stakeholder aligned.",
  },
  {
    number: "04",
    category: "Design",
    title: "Motion with meaning: 7 rules we animate by",
    date: "Aug 07, 2026",
    read: "7 min read",
    description:
      "Animation should never exist just to look impressive. These are the principles we use to make motion purposeful, expressive and useful.",
  },
  {
    number: "05",
    category: "Culture",
    title: "How (and why) we stay a small studio on purpose",
    date: "Jul 24, 2026",
    read: "4 min read",
    description:
      "We believe great work comes from close collaboration, curiosity and intention. Here's why staying small is a deliberate part of our identity.",
  },
];

export default function Journal() {

  const [activeCategory, setActiveCategory] = useState("All");
  const [previewArticle, setPreviewArticle] = useState<(typeof articles)[number] | null>(null);

  const filteredArticles =
    activeCategory === "All"
      ? articles
      : articles.filter(
          (article) => article.category === activeCategory
        );

  const displayedArticle = previewArticle ?? articles[2];

  const categoryCounts = {
    All: articles.length,
    Design: articles.filter((article) => article.category === "Design").length,
    Tech: articles.filter((article) => article.category === "Tech").length,
    Strategy: articles.filter((article) => article.category === "Strategy").length,
    Culture: articles.filter((article) => article.category === "Culture").length,
  };


  return (
    <section
      id="journal"
      className="relative overflow-hidden bg-[#050505] px-6 py-24 text-[#f5f0df] md:px-12 lg:px-[6%] lg:py-32"
    >
      {/* Section header */}
      <div className="flex items-center gap-5 text-[10px] font-medium tracking-[0.25em] text-white/60 md:text-xs">
        <span className="text-[#cc5500]">(07)</span>
        <span>JOURNAL</span>
        <span className="h-px flex-1 bg-white/15" />
        <span className="hidden md:block">THOUGHTS, PROCESS & PLAYBOOKS</span>
      </div>



      {/* Heading */}
      <div className="flex flex-col gap-8 pb-12 pt-12 md:pb-16 md:pt-16">
          <h2 className="font-[var(--font-heading)] text-5xl font-medium leading-[0.95] tracking-[-0.055em] sm:text-5xl  md:text-5xl lg:text-7xl xl:text-[80px]">
            Notes from the{" "}
            <span className="font-serif font-normal italic text-[#cc5500]">
              House
            </span>
          </h2>



        {/* Category filters */}
        <div className="flex flex-wrap items-center gap-2 md:gap-3">

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setActiveCategory(category);
                setPreviewArticle(null);
              }}
              className={`group flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs transition-all duration-300 ${
                activeCategory === category
                  ? "border-[#f5f0df] bg-[#f5f0df] text-[#050505]"
                  : "border-white/20 text-white/65 hover:border-[#cc5500] hover:text-[#cc5500]"
              }`}
            >
              <span>{category}</span>
              <span
                className={`text-[10px] transition-colors ${
                  activeCategory === category
                    ? "text-[#cc5500]"
                    : "text-white/35 group-hover:text-[#cc5500]"
                }`}
              >
                {categoryCounts[category as keyof typeof categoryCounts]}
              </span>
            </button>
          ))}
        </div>
      </div>



      {/* Editorial layout */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

        {/* Featured article — left */}
        <article className="flex flex-col">
          {/* Featured image placeholder */}

          <div className="group relative mb-7 aspect-[1.45/1] overflow-hidden rounded-[22px] bg-[#17100c]">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(204,85,0,0.45),transparent_50%),linear-gradient(135deg,#24130b,#080808_65%)] transition-transform duration-700 group-hover:scale-105" />

            <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8">
              <span className="w-fit rounded-full border border-white/20 bg-black/20 px-4 py-2 text-[10px] uppercase tracking-widest text-white/80 backdrop-blur-md">
                {displayedArticle.category} / FEATURED STORY
              </span>

              <span className="font-serif text-5xl italic text-[#cc5500]/60 md:text-7xl">
                Createco.
              </span>
            </div>

            <span className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#cc5500] text-xl text-white transition-transform duration-300 group-hover:rotate-45">
              ↗
            </span>
          </div>


          <div className="mb-5 flex items-center gap-5 text-[11px] text-white/45">
            <span>{displayedArticle.date}</span>
            <span>{displayedArticle.read}</span>
          </div>

          <h3
            key={displayedArticle.number}
            className="max-w-2xl text-2xl font-medium leading-tight tracking-[-0.04em] transition-all duration-300 md:text-4xl"
          >
            {displayedArticle.title}
          </h3>

          <p
            key={`${displayedArticle.number}-description`}
            className="mt-5 max-w-xl text-sm leading-7 text-white/55 md:text-base"
          >
            {displayedArticle.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-5 pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#cc5500]/50 bg-[#cc5500]/15 text-xs text-[#ff9a65]">
                AK
              </div>
              <span className="text-xs font-medium">Aisha Kapoor</span>
            </div>

            <a
              href="#"
              className="group flex items-center gap-3 border-b border-[#cc5500]/60 pb-1 text-sm transition-colors hover:text-[#cc5500]"
            >
              Read article
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </article>

        {/* Article list — right */}
        <div className="flex flex-col">
          {filteredArticles.map((article) => (

            <article
              key={article.number}
              onMouseEnter={() => setPreviewArticle(article)}
              onMouseLeave={() => setPreviewArticle(null)}
              onFocus={() => setPreviewArticle(article)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                  setPreviewArticle(null);
                }
              }}
              className={`group grid grid-cols-[35px_1fr_42px] items-center gap-3 border-b py-6 transition-all duration-300 md:grid-cols-[45px_1fr_48px] md:gap-5 md:py-5 ${
                previewArticle?.number === article.number
                  ? "border-[#cc5500]/60 bg-[#cc5500]/[0.06] px-3"
                  : "border-white/15"
              }`}
            >
              <span className="text-xs font-medium text-[#cc5500]">
                {article.number}
              </span>

              <div>
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#cc5500]">
                  {article.category}
                </span>

                <h3 className="mt-2 text-base font-medium leading-snug tracking-[-0.025em] transition-colors duration-300 group-hover:text-[#ff9a65] md:text-xl">
                  {article.title}
                </h3>

                <div className="mt-2 flex flex-wrap gap-3 text-[10px] text-white/40">
                  <span>{article.date}</span>
                  <span>·</span>
                  <span>{article.read}</span>
                </div>
              </div>

              <a
                href="#"
                aria-label={`Read ${article.title}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-sm transition-all duration-300 group-hover:border-[#cc5500] group-hover:bg-[#cc5500] group-hover:text-white md:h-12 md:w-12"
              >
                ↗
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
