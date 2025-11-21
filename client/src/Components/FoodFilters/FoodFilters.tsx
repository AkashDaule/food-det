import React from 'react';
import './FoodFilters.css';

export type SortOption = 'recommended' | 'priceLowHigh' | 'priceHighLow';

interface FoodFiltersProps {
  availableCategories: string[];
  selectedCategories: string[];
  toggleCategory: (category: string) => void;
  clearFilters: () => void;
  sortOption: SortOption;
  setSortOption: (option: SortOption) => void;
}

const FoodFilters: React.FC<FoodFiltersProps> = ({
  availableCategories,
  selectedCategories,
  toggleCategory,
  clearFilters,
  sortOption,
  setSortOption,
}) => {
  const hasActiveFilters = selectedCategories.length > 0;

  return (
    <div className="food-filters">
      <div className="food-filters-left">
        <p className="food-filters-title">Filter by category</p>
        <div className="food-filters-chips">
          {availableCategories.map((category) => {
            const isActive = selectedCategories.includes(category);
            return (
              <button
                type="button"
                key={category}
                className={`food-filters-chip ${isActive ? 'active' : ''}`}
                onClick={() => toggleCategory(category)}
              >
                {category}
              </button>
            );
          })}
          <button
            type="button"
            className="food-filters-clear"
            onClick={clearFilters}
            disabled={!hasActiveFilters}
          >
            Clear
          </button>
        </div>
      </div>
      <div className="food-filters-right">
        <label htmlFor="sort-select">Sort by</label>
        <select
          id="sort-select"
          value={sortOption}
          onChange={(event) => setSortOption(event.target.value as SortOption)}
        >
          <option value="recommended">Relevance</option>
          <option value="priceLowHigh">Price: Low to High</option>
          <option value="priceHighLow">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
};

export default FoodFilters;

