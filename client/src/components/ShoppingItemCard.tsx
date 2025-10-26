import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Trash2, Edit } from "lucide-react";
import { type ShoppingItem, CATEGORIES } from "@shared/schema";

interface ShoppingItemCardProps {
  item: ShoppingItem;
  onToggleComplete: (id: string) => void;
  onEdit: (item: ShoppingItem) => void;
  onDelete: (id: string) => void;
}

const getCategoryColor = (category: string) => {
  switch (category) {
    case CATEGORIES.PROTEIN:
      return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
    case CATEGORIES.GROCERIES:
      return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
    case CATEGORIES.VEGETABLES:
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
    case CATEGORIES.FRUITS:
      return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200";
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
  }
};

export function ShoppingItemCard({ item, onToggleComplete, onEdit, onDelete }: ShoppingItemCardProps) {
  return (
    <Card className="hover-elevate" data-testid={`card-item-${item.id}`}>
      <CardContent className="p-4 flex items-center gap-3">
        <Checkbox
          checked={item.completed || false}
          onCheckedChange={() => onToggleComplete(item.id)}
          data-testid={`checkbox-complete-${item.id}`}
        />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span 
              className={`text-base ${item.completed ? 'line-through text-muted-foreground' : ''}`}
              data-testid={`text-item-name-${item.id}`}
            >
              {item.name}
            </span>
            <Badge 
              variant="secondary" 
              className={`text-xs ${getCategoryColor(item.category)}`}
              data-testid={`badge-category-${item.id}`}
            >
              {item.category}
            </Badge>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => onEdit(item)}
            data-testid={`button-edit-${item.id}`}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-destructive hover:text-destructive"
            onClick={() => onDelete(item.id)}
            data-testid={`button-delete-${item.id}`}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}