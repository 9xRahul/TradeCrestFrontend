import { Search } from 'lucide-react';
import './CourseFilterBar.css';

/**
 * Category filter tabs and text search input for the courses catalog.
 */
export function CourseFilterBar({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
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

      <div className="tc-filter-bar__search">
        <Search size={16} aria-hidden="true" className="tc-filter-bar__search-icon" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search courses (e.g., candlestick, risk, options)..."
          aria-label="Search trading courses"
        />
      </div>
    </div>
  );
}
