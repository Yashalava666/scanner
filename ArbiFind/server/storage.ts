import {
  type User,
  type InsertUser,
  type Post,
  type InsertPost,
  type FilterConfig,
  type InsertFilterConfig,
  type BotStatus,
  type InsertBotStatus,
  type BotSettings,
  type InsertBotSettings,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getPosts(limit?: number): Promise<Post[]>;
  getPost(id: string): Promise<Post | undefined>;
  createPost(post: InsertPost): Promise<Post>;

  getFilterConfig(): Promise<FilterConfig>;
  updateFilterConfig(config: InsertFilterConfig): Promise<FilterConfig>;

  getBotStatus(): Promise<BotStatus>;
  updateBotStatus(status: Partial<InsertBotStatus>): Promise<BotStatus>;

  getBotSettings(): Promise<BotSettings>;
  updateBotSettings(settings: Partial<InsertBotSettings>): Promise<BotSettings>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private posts: Map<string, Post>;
  private filterConfig: FilterConfig;
  private botStatus: BotStatus;
  private botSettings: BotSettings;

  constructor() {
    this.users = new Map();
    this.posts = new Map();

    this.filterConfig = {
      id: randomUUID(),
      include: [],
      exclude: [],
      priceMin: null,
      priceMax: null,
      updatedAt: new Date(),
    };

    this.botStatus = {
      id: randomUUID(),
      running: false,
      lastCheckTs: null,
      alertsToday: 0,
      updatedAt: new Date(),
    };

    this.botSettings = {
      id: randomUUID(),
      baseUrl: null,
      telegramBotToken: null,
      telegramAdminChatId: null,
      mode: "rest",
      updatedAt: new Date(),
    };
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getPosts(limit: number = 50): Promise<Post[]> {
    const allPosts = Array.from(this.posts.values());
    return allPosts
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, limit);
  }

  async getPost(id: string): Promise<Post | undefined> {
    return this.posts.get(id);
  }

  async createPost(insertPost: InsertPost): Promise<Post> {
    const id = randomUUID();
    const post: Post = {
      ...insertPost,
      id,
      createdAt: new Date(),
    };
    this.posts.set(id, post);
    return post;
  }

  async getFilterConfig(): Promise<FilterConfig> {
    return this.filterConfig;
  }

  async updateFilterConfig(config: InsertFilterConfig): Promise<FilterConfig> {
    this.filterConfig = {
      ...this.filterConfig,
      ...config,
      updatedAt: new Date(),
    };
    return this.filterConfig;
  }

  async getBotStatus(): Promise<BotStatus> {
    return this.botStatus;
  }

  async updateBotStatus(status: Partial<InsertBotStatus>): Promise<BotStatus> {
    this.botStatus = {
      ...this.botStatus,
      ...status,
      updatedAt: new Date(),
    };
    return this.botStatus;
  }

  async getBotSettings(): Promise<BotSettings> {
    return this.botSettings;
  }

  async updateBotSettings(
    settings: Partial<InsertBotSettings>
  ): Promise<BotSettings> {
    this.botSettings = {
      ...this.botSettings,
      ...settings,
      updatedAt: new Date(),
    };
    return this.botSettings;
  }
}

export const storage = new MemStorage();
