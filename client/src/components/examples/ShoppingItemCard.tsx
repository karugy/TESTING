import { ShoppingItemCard } from '../ShoppingItemCard';
import { CATEGORIES } from '@shared/schema';

export default function ShoppingItemCardExample() {
  const mockItem = {
    id: "1",
    userId: "user1",
    name: "Greek Yogurt",
    category: CATEGORIES.PROTEIN,
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  return (
    <div className="p-4 max-w-md">
      <ShoppingItemCard
        item={mockItem}
        onToggleComplete={(id) => console.log('Toggle:', id)}
        onEdit={(item) => console.log('Edit:', item)}
        onDelete={(id) => console.log('Delete:', id)}
      />
    </div>
  );
}