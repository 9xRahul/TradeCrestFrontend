import './CourseFilterBar.css';

/**
 * Category filter tabs for the courses catalog.
 */
export function CourseFilterBar({
  categories,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <div className="tc-filter-bar">
      <div className="tc-filter-bar__tabs" role="tablist" aria-label="Course categories">
        {categories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`tc-filter-bar__tab ${isActive ? 'tc-filter-bar__tab--active' : ''}`}
              onClick={() => onSelectCategory(category)}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
}
