type PublicationFiltersProps = {
  query: string;
  year: string;
  category: string;
  years: string[];
  resultCount: number;
  totalCount: number;
  onQueryChange: (value: string) => void;
  onYearChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onReset: () => void;
};

export default function PublicationFilters({
  query,
  year,
  category,
  years,
  resultCount,
  totalCount,
  onQueryChange,
  onYearChange,
  onCategoryChange,
  onReset,
}: PublicationFiltersProps) {
  return (
    <div className="publication-browser">
      <div className="publication-filters" role="search" aria-label="تصفية المنشورات">
        <label className="publication-filter publication-filter--search">
          <span>ابحث في المنشورات</span>
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="عنوان المنشور أو اسم المجلة"
            dir="rtl"
          />
        </label>

        <label className="publication-filter">
          <span>السنة</span>
          <select value={year} onChange={(event) => onYearChange(event.target.value)}>
            <option value="all">جميع السنوات</option>
            {years.map((publicationYear) => (
              <option value={publicationYear} key={publicationYear}>
                {publicationYear}
              </option>
            ))}
          </select>
        </label>

        <label className="publication-filter">
          <span>تصنيف النشر</span>
          <select
            value={category}
            onChange={(event) => onCategoryChange(event.target.value)}
          >
            <option value="all">جميع التصنيفات</option>
            <option value="وطنية">منشورات وطنية</option>
            <option value="دولية">منشورات دولية</option>
          </select>
        </label>
      </div>

      <div className="publication-results">
        <p aria-live="polite" role="status">
          عدد النتائج: <strong>{resultCount}</strong> من {totalCount}
        </p>
        <button
          className="publication-reset"
          type="button"
          onClick={onReset}
          disabled={!query && year === "all" && category === "all"}
        >
          إعادة ضبط المرشّحات
        </button>
      </div>
    </div>
  );
}
