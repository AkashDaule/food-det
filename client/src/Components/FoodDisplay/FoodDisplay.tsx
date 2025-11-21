import React, { useContext, useMemo } from 'react';
import './FoodDisplay.css';
import { StoreContext } from '../../Context/StoreContext';
import FoodItem from '../FoodItem/FoodItem';
import { SortOption } from '../FoodFilters/FoodFilters';

interface FoodDisplayProps {
  category: string;
  selectedCategories: string[];
  sortOption: SortOption;
}

const FoodDisplay: React.FC<FoodDisplayProps> = ({ category, selectedCategories, sortOption }) => {
  const storeContext = useContext(StoreContext);

  if (!storeContext) {
    throw new Error('StoreContext must be used within StoreContextProvider');
  }

  const { food_list, searchQuery } = storeContext;

  const sortedFood = useMemo(() => {
    // If there's a search query, the API already filtered the results
    // So we just need to apply category and sort filters
    const filtered = food_list.filter((item) => {
      const matchesExploreCategory = category === 'All' || category === item.category;
      const matchesFilterSelection =
        selectedCategories.length === 0 || selectedCategories.includes(item.category);
      return matchesExploreCategory && matchesFilterSelection;
    });

    if (sortOption === 'priceLowHigh') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }

    if (sortOption === 'priceHighLow') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [category, food_list, selectedCategories, sortOption]);

  return (
    <div className="food-display" id="food-display">
      {searchQuery ? (
        <h2>
          Search results for &quot;{searchQuery}&quot; ({sortedFood.length} found)
        </h2>
      ) : (
        <h2>Top dishes near you.</h2>
      )}
      <div className="food-display-list">
        {sortedFood.length > 0 ? (
          sortedFood.map((item) => (
            <FoodItem
              key={item._id}
              id={item._id}
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.image}
            />
          ))
        ) : (
          <div className="no-results">
            <p>No food items found.</p>
            {searchQuery && <p>Try searching for something else.</p>}
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodDisplay;
