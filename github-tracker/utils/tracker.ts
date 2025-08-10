import { getRepositories, addCommits, Commit } from "./database.ts";
import { fetchCommits, ApiCommit } from "./github.ts";

const TRACKER_INTERVAL_MS = 5 * 60 * 1000; // 5 minutes

async function syncAllRepositories() {
  console.log("Tracker: Starting sync for all repositories...");
  const repos = getRepositories();
  if (repos.length === 0) {
    console.log("Tracker: No repositories to track.");
    return;
  }

  for (const repo of repos) {
    try {
      console.log(`Tracker: Fetching commits for ${repo.name}...`);
      const apiCommits: ApiCommit[] = await fetchCommits(repo.name);

      if (apiCommits.length > 0) {
        const newCommits: Commit[] = apiCommits.map((c) => ({
          repo_id: repo.id,
          sha: c.sha,
          message: c.commit.message,
          author: c.commit.author.name,
          date: c.commit.author.date,
        }));

        addCommits(newCommits);
        console.log(`Tracker: Synced ${newCommits.length} commits for ${repo.name}.`);
      } else {
        console.log(`Tracker: No new commits found for ${repo.name}.`);
      }
    } catch (error) {
      console.error(`Tracker: Error syncing repository ${repo.name}:`, error);
    }
  }
  console.log("Tracker: Sync finished.");
}

let intervalId: number | undefined;

export function startTracker() {
  if (intervalId) {
    console.log("Tracker is already running.");
    return;
  }

  console.log(`Starting GitHub commit tracker to run every ${TRACKER_INTERVAL_MS / 1000} seconds.`);

  // Run once immediately, then start the interval
  syncAllRepositories();
  intervalId = setInterval(syncAllRepositories, TRACKER_INTERVAL_MS);
}

export function stopTracker() {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = undefined;
    console.log("Tracker stopped.");
  }
}
