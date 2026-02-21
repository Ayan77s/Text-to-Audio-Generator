import {
  type User,
  type InsertUser,
  type AudioGeneration,
  type TextGeneration,
} from "@shared/schema";
import { randomUUID } from "crypto";

interface AudioData {
  inputText: string;
  voice: string;
  speed: number;
  model: string;
}

interface TextData {
  prompt: string;
  model: string;
  temperature: number;
  maxTokens: number;
}

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Audio Generation methods
  createAudioGeneration(
    userId: string,
    data: AudioData
  ): Promise<AudioGeneration>;
  getAudioGeneration(id: string): Promise<AudioGeneration | undefined>;
  getUserAudioGenerations(userId: string): Promise<AudioGeneration[]>;
  updateAudioGeneration(id: string, data: Partial<AudioGeneration>): Promise<void>;

  // Text Generation methods
  createTextGeneration(
    userId: string,
    data: TextData
  ): Promise<TextGeneration>;
  getTextGeneration(id: string): Promise<TextGeneration | undefined>;
  getUserTextGenerations(userId: string): Promise<TextGeneration[]>;
  updateTextGeneration(id: string, data: Partial<TextGeneration>): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private audioGenerations: Map<string, AudioGeneration>;
  private textGenerations: Map<string, TextGeneration>;

  constructor() {
    this.users = new Map();
    this.audioGenerations = new Map();
    this.textGenerations = new Map();
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  // Audio Generation methods
  async createAudioGeneration(
    userId: string,
    data: AudioData
  ): Promise<AudioGeneration> {
    const id = randomUUID();
    const now = new Date();
    const audioGen: AudioGeneration = {
      id,
      userId,
      inputText: data.inputText,
      voice: data.voice || "alloy",
      speed: (data.speed || 1).toString(),
      model: data.model || "tts-1",
      audioUrl: null,
      duration: null,
      status: "pending",
      createdAt: now,
      updatedAt: now,
    };
    this.audioGenerations.set(id, audioGen);
    console.log(`Created audio generation ${id}:`, audioGen);
    return audioGen;
  }

  async getAudioGeneration(id: string): Promise<AudioGeneration | undefined> {
    const result = this.audioGenerations.get(id);
    console.log(`Retrieved audio generation ${id}:`, result);
    return result;
  }

  async getUserAudioGenerations(userId: string): Promise<AudioGeneration[]> {
    return Array.from(this.audioGenerations.values()).filter(
      (ag) => ag.userId === userId,
    );
  }

  async updateAudioGeneration(
    id: string,
    data: Partial<AudioGeneration>
  ): Promise<void> {
    const existing = this.audioGenerations.get(id);
    if (existing) {
      const updated = { ...existing, ...data, updatedAt: new Date() };
      this.audioGenerations.set(id, updated);
      console.log(`Updated audio generation ${id}:`, updated);
    } else {
      console.warn(`Audio generation ${id} not found for update`);
    }
  }

  // Text Generation methods
  async createTextGeneration(
    userId: string,
    data: TextData
  ): Promise<TextGeneration> {
    const id = randomUUID();
    const now = new Date();
    const textGen: TextGeneration = {
      id,
      userId,
      prompt: data.prompt,
      model: data.model || "gpt2",
      temperature: (data.temperature || 0.7).toString(),
      maxTokens: data.maxTokens || 256,
      generatedText: null,
      status: "pending",
      createdAt: now,
    };
    this.textGenerations.set(id, textGen);
    console.log(`Created text generation ${id}:`, textGen);
    return textGen;
  }

  async getTextGeneration(id: string): Promise<TextGeneration | undefined> {
    const result = this.textGenerations.get(id);
    console.log(`Retrieved text generation ${id}:`, result);
    return result;
  }

  async getUserTextGenerations(userId: string): Promise<TextGeneration[]> {
    return Array.from(this.textGenerations.values()).filter(
      (tg) => tg.userId === userId,
    );
  }

  async updateTextGeneration(
    id: string,
    data: Partial<TextGeneration>
  ): Promise<void> {
    const existing = this.textGenerations.get(id);
    if (existing) {
      this.textGenerations.set(id, { ...existing, ...data });
      console.log(`Updated text generation ${id}:`, { ...existing, ...data });
    }
  }
}

export const storage = new MemStorage();
