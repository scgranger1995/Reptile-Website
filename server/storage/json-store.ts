import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '..', 'data');

export class JsonStore<T extends { id: string }> {
  private filePath: string;

  constructor(fileName: string) {
    this.filePath = path.join(DATA_DIR, fileName);
  }

  private async readFile(): Promise<T[]> {
    try {
      const raw = await fs.readFile(this.filePath, 'utf-8');
      return JSON.parse(raw) as T[];
    } catch (err: any) {
      if (err.code === 'ENOENT') {
        return [];
      }
      throw err;
    }
  }

  private async writeFile(data: T[]): Promise<void> {
    await fs.mkdir(path.dirname(this.filePath), { recursive: true });
    await fs.writeFile(this.filePath, JSON.stringify(data, null, 2), 'utf-8');
  }

  async getAll(): Promise<T[]> {
    return this.readFile();
  }

  async getById(id: string): Promise<T | undefined> {
    const data = await this.readFile();
    return data.find((item) => item.id === id);
  }

  async create(item: Omit<T, 'id'> & { id?: string }): Promise<T> {
    const data = await this.readFile();
    const newItem = { ...item, id: item.id || uuidv4() } as T;
    data.push(newItem);
    await this.writeFile(data);
    return newItem;
  }

  async update(id: string, updates: Partial<T>): Promise<T | undefined> {
    const data = await this.readFile();
    const index = data.findIndex((item) => item.id === id);
    if (index === -1) return undefined;
    data[index] = { ...data[index], ...updates, id };
    await this.writeFile(data);
    return data[index];
  }

  async delete(id: string): Promise<boolean> {
    const data = await this.readFile();
    const index = data.findIndex((item) => item.id === id);
    if (index === -1) return false;
    data.splice(index, 1);
    await this.writeFile(data);
    return true;
  }
}
