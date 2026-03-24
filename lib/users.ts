// Simple file-based user store for development.
// In production, replace with a real database.
import fs from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "data", "users.json");

export interface StoredUser {
  id: string;
  email: string;
  passwordHash: string;
}

function readUsers(): StoredUser[] {
  try {
    if (!fs.existsSync(DB_PATH)) return [];
    return JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
  } catch {
    return [];
  }
}

function writeUsers(users: StoredUser[]) {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(DB_PATH, JSON.stringify(users, null, 2));
}

export function getUser(email: string): StoredUser | undefined {
  return readUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function createUser(user: StoredUser) {
  const users = readUsers();
  users.push(user);
  writeUsers(users);
}
