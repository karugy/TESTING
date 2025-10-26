import {
  users,
  shoppingItems,
  type User,
  type UpsertUser,
  type ShoppingItem,
  type InsertShoppingItem,
} from "@shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations - mandatory for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Shopping item operations
  getShoppingItems(userId: string): Promise<ShoppingItem[]>;
  createShoppingItem(userId: string, item: InsertShoppingItem): Promise<ShoppingItem>;
  updateShoppingItem(userId: string, itemId: string, updates: Partial<InsertShoppingItem>): Promise<ShoppingItem | undefined>;
  deleteShoppingItem(userId: string, itemId: string): Promise<boolean>;
  toggleShoppingItemComplete(userId: string, itemId: string): Promise<ShoppingItem | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User operations - mandatory for Replit Auth
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Shopping item operations
  async getShoppingItems(userId: string): Promise<ShoppingItem[]> {
    return await db
      .select()
      .from(shoppingItems)
      .where(eq(shoppingItems.userId, userId))
      .orderBy(shoppingItems.createdAt);
  }

  async createShoppingItem(userId: string, item: InsertShoppingItem): Promise<ShoppingItem> {
    const [newItem] = await db
      .insert(shoppingItems)
      .values({
        ...item,
        userId,
      })
      .returning();
    return newItem;
  }

  async updateShoppingItem(
    userId: string,
    itemId: string,
    updates: Partial<InsertShoppingItem>
  ): Promise<ShoppingItem | undefined> {
    const [updatedItem] = await db
      .update(shoppingItems)
      .set({
        ...updates,
        updatedAt: new Date(),
      })
      .where(and(eq(shoppingItems.id, itemId), eq(shoppingItems.userId, userId)))
      .returning();
    return updatedItem;
  }

  async deleteShoppingItem(userId: string, itemId: string): Promise<boolean> {
    const result = await db
      .delete(shoppingItems)
      .where(and(eq(shoppingItems.id, itemId), eq(shoppingItems.userId, userId)));
    return result.rowCount > 0;
  }

  async toggleShoppingItemComplete(
    userId: string,
    itemId: string
  ): Promise<ShoppingItem | undefined> {
    // First get the current item
    const [currentItem] = await db
      .select()
      .from(shoppingItems)
      .where(and(eq(shoppingItems.id, itemId), eq(shoppingItems.userId, userId)));

    if (!currentItem) {
      return undefined;
    }

    // Toggle the completed status
    const [updatedItem] = await db
      .update(shoppingItems)
      .set({
        completed: !currentItem.completed,
        updatedAt: new Date(),
      })
      .where(and(eq(shoppingItems.id, itemId), eq(shoppingItems.userId, userId)))
      .returning();

    return updatedItem;
  }
}

export const storage = new DatabaseStorage();