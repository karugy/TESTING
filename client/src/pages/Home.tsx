import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { ShoppingItemCard } from "@/components/ShoppingItemCard";
import { AddItemDialog } from "@/components/AddItemDialog";
import { EditItemDialog } from "@/components/EditItemDialog";
import { CategoryFilter } from "@/components/CategoryFilter";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LogOut, ShoppingBag } from "lucide-react";
import { type ShoppingItem, type InsertShoppingItem } from "@shared/schema";

export default function Home() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [editingItem, setEditingItem] = useState<ShoppingItem | null>(null);

  // Fetch shopping items
  const { data: items = [], isLoading } = useQuery<ShoppingItem[]>({
    queryKey: ["/api/shopping-items"],
    enabled: !!user,
  });

  // Create item mutation
  const createItemMutation = useMutation({
    mutationFn: async (newItem: InsertShoppingItem) => {
      return await apiRequest("POST", "/api/shopping-items", newItem);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/shopping-items"] });
      toast({
        title: "Success",
        description: "Item added to your shopping list!",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized", 
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to add item. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Update item mutation
  const updateItemMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<InsertShoppingItem> }) => {
      return await apiRequest("PATCH", `/api/shopping-items/${id}`, updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/shopping-items"] });
      toast({
        title: "Success",
        description: "Item updated successfully!",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to update item. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Toggle complete mutation
  const toggleCompleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("PATCH", `/api/shopping-items/${id}/toggle`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/shopping-items"] });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to update item. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Delete item mutation
  const deleteItemMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/shopping-items/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/shopping-items"] });
      toast({
        title: "Success",
        description: "Item removed from your shopping list!",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to delete item. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleAddItem = (newItem: InsertShoppingItem) => {
    createItemMutation.mutate(newItem);
  };

  const handleToggleComplete = (id: string) => {
    toggleCompleteMutation.mutate(id);
  };

  const handleUpdateItem = (id: string, updates: Partial<InsertShoppingItem>) => {
    updateItemMutation.mutate({ id, updates });
  };

  const handleDeleteItem = (id: string) => {
    deleteItemMutation.mutate(id);
  };

  const filteredItems = selectedCategory 
    ? items.filter((item: ShoppingItem) => item.category === selectedCategory)
    : items;

  const itemCounts = items.reduce((acc: Record<string, number>, item: ShoppingItem) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  const completedCount = filteredItems.filter((item: ShoppingItem) => item.completed).length;
  const totalCount = filteredItems.length;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="h-8 w-8 mx-auto text-primary mb-4 animate-pulse" />
          <p className="text-muted-foreground">Loading your shopping list...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-semibold" data-testid="text-app-title">
              ShopList
            </h1>
          </div>
          
          <div className="flex items-center gap-2">
            <ThemeToggle />
            {user && (
              <>
                <Avatar className="h-8 w-8" data-testid="avatar-user">
                  <AvatarImage src={(user as any).profileImageUrl || undefined} />
                  <AvatarFallback>
                    {((user as any).firstName?.[0] || (user as any).email?.[0] || "U").toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    window.location.href = "/api/logout";
                  }}
                  data-testid="button-logout"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 pb-24">
        {/* Progress Summary */}
        <div className="py-6">
          <h2 className="text-2xl font-bold mb-2" data-testid="text-welcome">
            Welcome back{(user as any)?.firstName ? `, ${(user as any).firstName}` : ''}!
          </h2>
          <p className="text-muted-foreground" data-testid="text-progress">
            {totalCount === 0 
              ? "Your shopping list is empty. Add some items to get started!"
              : `${completedCount} of ${totalCount} items completed`
            }
          </p>
        </div>

        {/* Category Filter */}
        <CategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          itemCounts={itemCounts}
        />

        {/* Shopping Items */}
        <div className="space-y-3 py-4">
          {filteredItems.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">
                {selectedCategory ? `No ${selectedCategory.toLowerCase()} items` : "No items yet"}
              </h3>
              <p className="text-muted-foreground">
                {selectedCategory 
                  ? `Add some ${selectedCategory.toLowerCase()} to your list`
                  : "Start building your shopping list by adding items"
                }
              </p>
            </div>
          ) : (
            filteredItems
              .sort((a: ShoppingItem, b: ShoppingItem) => {
                // Sort by completion status (incomplete first), then by creation date
                if (a.completed !== b.completed) {
                  return a.completed ? 1 : -1;
                }
                return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
              })
              .map((item: ShoppingItem) => (
                <ShoppingItemCard
                  key={item.id}
                  item={item}
                  onToggleComplete={handleToggleComplete}
                  onEdit={setEditingItem}
                  onDelete={handleDeleteItem}
                />
              ))
          )}
        </div>
      </main>

      {/* Add Item FAB */}
      <AddItemDialog onAddItem={handleAddItem} />

      {/* Edit Item Dialog */}
      <EditItemDialog
        item={editingItem}
        open={!!editingItem}
        onOpenChange={(open) => !open && setEditingItem(null)}
        onUpdateItem={handleUpdateItem}
      />
    </div>
  );
}