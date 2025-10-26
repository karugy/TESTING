import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CATEGORIES } from "@shared/schema";

interface CategoryFilterProps {
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
  itemCounts: Record<string, number>;
}

const getCategoryColor = (category: string) => {
  switch (category) {
    case CATEGORIES.PROTEIN:
      return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 hover:bg-red-200 dark:hover:bg-red-800";
    case CATEGORIES.GROCERIES:
      return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 hover:bg-blue-200 dark:hover:bg-blue-800";
    case CATEGORIES.VEGETABLES:
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 hover:bg-green-200 dark:hover:bg-green-800";
    case CATEGORIES.FRUITS:
      return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 hover:bg-purple-200 dark:hover:bg-purple-800";
    default:
      return "";
  }
};

export function CategoryFilter({ selectedCategory, onCategoryChange, itemCounts }: CategoryFilterProps) {
  const categories = Object.values(CATEGORIES);
  const totalItems = Object.values(itemCounts).reduce((sum, count) => sum + count, 0);

  return (
    <div className="flex flex-wrap gap-2 p-4">
      <Button
        variant={selectedCategory === null ? "default" : "outline"}
        onClick={() => onCategoryChange(null)}
        className="flex items-center gap-2"
        data-testid="button-filter-all"
      >
        All
        <Badge variant="secondary" className="ml-1">
          {totalItems}
        </Badge>
      </Button>
      
      {categories.map((category) => (
        <Button
          key={category}
          variant={selectedCategory === category ? "default" : "outline"}
          onClick={() => onCategoryChange(category)}
          className={`flex items-center gap-2 ${selectedCategory === category ? '' : getCategoryColor(category)}`}
          data-testid={`button-filter-${category.toLowerCase()}`}
        >
          {category}
          <Badge variant="secondary" className="ml-1">
            {itemCounts[category] || 0}
          </Badge>
        </Button>
      ))}
    </div>
  );
}