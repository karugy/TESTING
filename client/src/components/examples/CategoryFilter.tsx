import { CategoryFilter } from '../CategoryFilter';
import { CATEGORIES } from '@shared/schema';

export default function CategoryFilterExample() {
  const mockItemCounts = {
    [CATEGORIES.PROTEIN]: 3,
    [CATEGORIES.GROCERIES]: 5,
    [CATEGORIES.VEGETABLES]: 2,
    [CATEGORIES.FRUITS]: 4,
  };

  return (
    <div className="p-4">
      <CategoryFilter
        selectedCategory={null}
        onCategoryChange={(category) => console.log('Filter:', category)}
        itemCounts={mockItemCounts}
      />
    </div>
  );
}