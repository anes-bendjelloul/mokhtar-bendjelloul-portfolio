import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import PublicationFilters from "../components/PublicationFilters";
import { publications } from "../data/publications";

const publicationYear = (date: string | null): string | null =>
  date?.match(/\d{4}/)?.[0] ?? null;

const availableYears: string[] = Array.from(
  new Set(publications.map(({ date }) => publicationYear(date))),
)
  .filter((year): year is string => year !== null)
  .sort((first, second) => Number(second) - Number(first));

export default function Publications() {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("all");
  const [category, setCategory] = useState("all");
  const reduceMotion = useReducedMotion();

  const filteredPublications = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("ar");

    return publications.filter((publication) => {
      const matchesQuery =
        !normalizedQuery ||
        [
          publication.title,
          publication.venue,
          publication.date,
          publication.category,
          ...("coauthors" in publication ? publication.coauthors : []),
        ]
          .filter((value) => typeof value === "string")
          .some((value) => value.toLocaleLowerCase("ar").includes(normalizedQuery));

      const matchesYear =
        year === "all" || publicationYear(publication.date) === year;
      const matchesCategory = category === "all" || publication.category === category;

      return matchesQuery && matchesYear && matchesCategory;
    });
  }, [category, query, year]);

  const resetFilters = () => {
    setQuery("");
    setYear("all");
    setCategory("all");
  };

  return (
    <section
      className="publications-section section"
      id="publications"
      tabIndex={-1}
      aria-labelledby="publications-title"
      data-nav-section
    >
      <div className="container">
        <motion.header
          className="section-heading publications-section__heading"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
        >
          <span className="section-heading__eyebrow">الإنتاج العلمي</span>
          <h2 className="section-heading__title" id="publications-title">
            المنشورات العلمية
          </h2>
          <p className="section-heading__description">
            فهرس للمنشورات الوطنية والدولية الواردة في السيرة الذاتية.
          </p>
        </motion.header>

        <PublicationFilters
          query={query}
          year={year}
          category={category}
          years={availableYears}
          resultCount={filteredPublications.length}
          totalCount={publications.length}
          onQueryChange={setQuery}
          onYearChange={setYear}
          onCategoryChange={setCategory}
          onReset={resetFilters}
        />

        <AnimatePresence mode="wait" initial={false}>
          {filteredPublications.length > 0 ? (
            <motion.ol
              className="publication-list"
              aria-label="نتائج المنشورات العلمية"
              key="publication-results"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              layout
              transition={{
                duration: reduceMotion ? 0 : 0.22,
                ease: "easeOut",
              }}
            >
              <AnimatePresence initial={false} mode="popLayout">
                {filteredPublications.map((publication, index) => (
                  <motion.li
                    className="publication-entry"
                    key={`${publication.category}-${publication.title}`}
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                    whileHover={reduceMotion ? undefined : { y: -2 }}
                    layout
                    transition={{
                      duration: reduceMotion ? 0 : 0.22,
                      delay: reduceMotion ? 0 : Math.min(index * 0.015, 0.09),
                      ease: "easeOut",
                    }}
                  >
                    <span className="publication-entry__index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="publication-entry__content">
                      <div className="publication-entry__meta">
                        <span
                          className={`publication-entry__category publication-entry__category--${publication.category === "وطنية" ? "national" : "international"}`}
                        >
                          {publication.category === "وطنية"
                            ? "منشور وطني"
                            : "منشور دولي"}
                        </span>
                        {publication.date && (
                          <time className="publication-entry__date">
                            {publication.date}
                          </time>
                        )}
                      </div>
                      <h3>{publication.title}</h3>
                      <p className="publication-entry__venue">{publication.venue}</p>
                      {"coauthors" in publication && publication.coauthors.length > 0 && (
                        <p className="publication-entry__authors">
                          المؤلفون: {publication.coauthors.join("، ")}
                        </p>
                      )}
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ol>
          ) : (
            <motion.div
              className="publication-empty"
              role="status"
              key="publication-empty"
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.18 }}
            >
              <h3>لا توجد منشورات مطابقة</h3>
              <p>جرّب تغيير عبارة البحث أو تعديل المرشّحات.</p>
              <button
                className="button button--secondary"
                type="button"
                onClick={resetFilters}
              >
                عرض جميع المنشورات
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
