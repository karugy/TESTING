import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertShoppingItemSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Shopping list API routes
  app.get('/api/shopping-items', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const items = await storage.getShoppingItems(userId);
      res.json(items);
    } catch (error) {
      console.error("Error fetching shopping items:", error);
      res.status(500).json({ message: "Failed to fetch shopping items" });
    }
  });

  app.post('/api/shopping-items', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Validate request body
      const validatedItem = insertShoppingItemSchema.parse(req.body);
      
      const newItem = await storage.createShoppingItem(userId, validatedItem);
      res.status(201).json(newItem);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid request data", errors: error.errors });
      } else {
        console.error("Error creating shopping item:", error);
        res.status(500).json({ message: "Failed to create shopping item" });
      }
    }
  });

  app.patch('/api/shopping-items/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const itemId = req.params.id;
      
      // Validate request body for partial updates
      const updateSchema = insertShoppingItemSchema.partial();
      const validatedUpdates = updateSchema.parse(req.body);
      
      const updatedItem = await storage.updateShoppingItem(userId, itemId, validatedUpdates);
      
      if (!updatedItem) {
        return res.status(404).json({ message: "Shopping item not found" });
      }
      
      res.json(updatedItem);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid request data", errors: error.errors });
      } else {
        console.error("Error updating shopping item:", error);
        res.status(500).json({ message: "Failed to update shopping item" });
      }
    }
  });

  app.patch('/api/shopping-items/:id/toggle', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const itemId = req.params.id;
      
      const updatedItem = await storage.toggleShoppingItemComplete(userId, itemId);
      
      if (!updatedItem) {
        return res.status(404).json({ message: "Shopping item not found" });
      }
      
      res.json(updatedItem);
    } catch (error) {
      console.error("Error toggling shopping item:", error);
      res.status(500).json({ message: "Failed to toggle shopping item" });
    }
  });

  app.delete('/api/shopping-items/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const itemId = req.params.id;
      
      const deleted = await storage.deleteShoppingItem(userId, itemId);
      
      if (!deleted) {
        return res.status(404).json({ message: "Shopping item not found" });
      }
      
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting shopping item:", error);
      res.status(500).json({ message: "Failed to delete shopping item" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}