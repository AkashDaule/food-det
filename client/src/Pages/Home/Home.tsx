import React, { useMemo, useState, useContext, useEffect } from 'react';
import './Home.css';
import Header from '../../Components/Header/Header';
import ExploreMenu from '../../Components/ExploreMenu/ExploreMenu';
import FoodDisplay from '../../Components/FoodDisplay/FoodDisplay';
import AppDownload from '../../Components/AppDownload/AppDownload';
import FoodFilters, { SortOption } from '../../Components/FoodFilters/FoodFilters';
import { StoreContext } from '../../Context/StoreContext';
import { menu_list } from '../../assets/assets';

const Home: React.FC = () => {
  const [category, setCategory] = useState<string>('All');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [sortOption, setSortOption] = useState<SortOption>('recommended');
  const storeContext = useContext(StoreContext);

  const availableCategories = useMemo(() => menu_list.map((item) => item.menu_name), []);

  useEffect(() => {
    if (storeContext) {
      const params: { category?: string; sort?: string; search?: string } = {};
      if (category !== 'All') {
        params.category = category;
      }
      if (sortOption !== 'recommended') {
        params.sort = sortOption;
      }
      if (storeContext.searchQuery) {
        params.search = storeContext.searchQuery;
      }
      storeContext.fetchFoods(params);
    }
  }, [category, sortOption, storeContext?.searchQuery]);

  const toggleCategory = (categoryName: string) => {
    setSelectedCategories((prev) => {
      if (prev.includes(categoryName)) {
        return prev.filter((item) => item !== categoryName);
      }
      return [...prev, categoryName];
    });
  };

  return (
    <div>
      <Header />
      <ExploreMenu category={category} setCategory={setCategory} />
      <FoodFilters
        availableCategories={availableCategories}
        selectedCategories={selectedCategories}
        toggleCategory={toggleCategory}
        clearFilters={() => setSelectedCategories([])}
        sortOption={sortOption}
        setSortOption={setSortOption}
      />
      <FoodDisplay category={category} selectedCategories={selectedCategories} sortOption={sortOption} />
      <AppDownload />
    </div>
  );
};

export default Home;
