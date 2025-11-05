import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertFilterConfigSchema, insertPostSchema } from "@shared/schema";
import { z } from "zod";
import { seedMockData } from "./seed-data";

export async function registerRoutes(app: Express): Promise<Server> {
  // Seed mock data on startup if no posts exist
  const existingPosts = await storage.getPosts(1);
  if (existingPosts.length === 0) {
    await seedMockData();
  }
  // GET /api/status
  app.get("/api/status", async (_req, res) => {
    try {
      const status = await storage.getBotStatus();
      res.json({
        running: status.running,
        lastCheckTs: status.lastCheckTs?.toISOString() || null,
        alertsToday: status.alertsToday,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch status" });
    }
  });

  // GET /api/alerts
  app.get("/api/alerts", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const posts = await storage.getPosts(limit);

      res.json(posts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch alerts" });
    }
  });

  // GET /api/filters
  app.get("/api/filters", async (_req, res) => {
    try {
      const filters = await storage.getFilterConfig();
      res.json({
        include: filters.include,
        exclude: filters.exclude,
        priceMin: filters.priceMin,
        priceMax: filters.priceMax,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch filters" });
    }
  });

  // POST /api/filters
  app.post("/api/filters", async (req, res) => {
    try {
      const validated = insertFilterConfigSchema.parse(req.body);
      await storage.updateFilterConfig(validated);
      res.status(204).send();
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid filter configuration", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to update filters" });
      }
    }
  });

  // POST /api/control
  app.post("/api/control", async (req, res) => {
    try {
      const { action } = req.body;

      if (!["start", "stop", "restart"].includes(action)) {
        return res.status(400).json({ error: "Invalid action" });
      }

      const currentStatus = await storage.getBotStatus();

      if (action === "start") {
        await storage.updateBotStatus({ running: true, lastCheckTs: new Date() });
      } else if (action === "stop") {
        await storage.updateBotStatus({ running: false });
      } else if (action === "restart") {
        await storage.updateBotStatus({ running: true, lastCheckTs: new Date(), alertsToday: 0 });
      }

      res.status(202).json({ message: `Bot ${action} initiated` });
    } catch (error) {
      res.status(500).json({ error: "Failed to control bot" });
    }
  });

  // GET /api/settings
  app.get("/api/settings", async (_req, res) => {
    try {
      const settings = await storage.getBotSettings();
      res.json({
        baseUrl: settings.baseUrl,
        mode: settings.mode,
        // Don't return sensitive tokens in GET
        hasToken: !!settings.telegramBotToken,
        hasChatId: !!settings.telegramAdminChatId,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch settings" });
    }
  });

  // POST /api/settings
  app.post("/api/settings", async (req, res) => {
    try {
      const { baseUrl, telegramBotToken, telegramAdminChatId, mode } = req.body;
      
      const updates: any = {};
      if (baseUrl !== undefined) updates.baseUrl = baseUrl;
      if (telegramBotToken !== undefined) updates.telegramBotToken = telegramBotToken;
      if (telegramAdminChatId !== undefined) updates.telegramAdminChatId = telegramAdminChatId;
      if (mode !== undefined) updates.mode = mode;

      await storage.updateBotSettings(updates);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to update settings" });
    }
  });

  // POST /api/posts (for testing/adding posts)
  app.post("/api/posts", async (req, res) => {
    try {
      const validated = insertPostSchema.parse(req.body);
      const post = await storage.createPost(validated);
      res.status(201).json(post);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid post data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create post" });
      }
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
