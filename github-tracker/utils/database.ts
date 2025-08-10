import { Database } from "node:sqlite";
import { join } from "@std/path";

const DB_FILE = "github_tracker.db";
let db: Database;

function getDb(): Database {
  if (db) {
    return db;
  }
  // In-memory database for now, will switch to file later
  // db = new Database(":memory:");
  // For persistence, let's use a file.
  const dbPath = join(Deno.cwd(), "data");
  Deno.mkdirSync(dbPath, { recursive: true });
  db = new Database(join(dbPath, DB_FILE));

  return db;
}

export function initDb() {
  const db = getDb();
  db.exec(`
    CREATE TABLE IF NOT EXISTS repositories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE
    );
    CREATE TABLE IF NOT EXISTS commits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      repo_id INTEGER NOT NULL,
      sha TEXT NOT NULL UNIQUE,
      message TEXT NOT NULL,
      author TEXT NOT NULL,
      date TEXT NOT NULL,
      FOREIGN KEY (repo_id) REFERENCES repositories (id)
    );
  `);
}

// Repository Functions
export function addRepository(name: string): void {
    const db = getDb();
    const stmt = db.prepare("INSERT OR IGNORE INTO repositories (name) VALUES (?)");
    stmt.run(name);
}

export function removeRepository(id: number): void {
    const db = getDb();
    // Also remove associated commits
    const repo = getRepository(id);
    if(repo) {
        const commitStmt = db.prepare("DELETE FROM commits WHERE repo_id = ?");
        commitStmt.run(id);
        const repoStmt = db.prepare("DELETE FROM repositories WHERE id = ?");
        repoStmt.run(id);
    }
}

export function getRepositories(): { id: number; name: string }[] {
    const db = getDb();
    const stmt = db.prepare("SELECT id, name FROM repositories ORDER BY name ASC");
    return stmt.all() as { id: number; name: string }[];
}

export function getRepository(id: number): { id: number; name: string } | null {
    const db = getDb();
    const stmt = db.prepare("SELECT id, name FROM repositories WHERE id = ?");
    return stmt.get(id) as { id: number; name: string } | null;
}


// Commit Functions
export interface Commit {
    id?: number;
    repo_id: number;
    sha: string;
    message: string;
    author: string;
    date: string;
}

export function addCommits(commits: Commit[]): void {
    const db = getDb();
    const stmt = db.prepare(
        "INSERT OR IGNORE INTO commits (repo_id, sha, message, author, date) VALUES (?, ?, ?, ?, ?)"
    );
    db.transaction(() => {
        for (const commit of commits) {
            stmt.run(commit.repo_id, commit.sha, commit.message, commit.author, commit.date);
        }
    })();
}

export interface CommitWithRepoName extends Commit {
    repoName: string;
}

export function getCommits(repoId?: number): CommitWithRepoName[] {
    const db = getDb();
    let query = `
        SELECT
            c.id, c.repo_id, c.sha, c.message, c.author, c.date, r.name as repoName
        FROM commits c
        JOIN repositories r ON c.repo_id = r.id
    `;
    if (repoId) {
        query += " WHERE c.repo_id = ?";
    }
    query += " ORDER BY c.date DESC";

    const stmt = db.prepare(query);
    const results = repoId ? stmt.all(repoId) : stmt.all();
    return results as CommitWithRepoName[];
}

// Initialize the database on module load
initDb();
