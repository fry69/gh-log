const GITHUB_API_URL = "https://api.github.com";
const GITHUB_PAT = Deno.env.get("GITHUB_PAT");

if (!GITHUB_PAT) {
  console.warn("WARN: GITHUB_PAT environment variable not set. API requests may be rate-limited.");
}

const headers = {
  "Authorization": `token ${GITHUB_PAT}`,
  "Accept": "application/vnd.github.v3+json",
};

export interface ApiCommit {
  sha: string;
  commit: {
    author: {
      name: string;
      date: string;
    };
    message: string;
  };
}

export async function fetchCommits(repoName: string): Promise<ApiCommit[]> {
  // Fetches the last 100 commits, as requested
  const url = `${GITHUB_API_URL}/repos/${repoName}/commits?per_page=100`;
  try {
    const response = await fetch(url, { headers });
    if (!response.ok) {
      console.error(`Error fetching commits for ${repoName}: ${response.statusText}`);
      return [];
    }
    return await response.json();
  } catch (error) {
    console.error(`Network error fetching commits for ${repoName}:`, error);
    return [];
  }
}

export interface ApiRepo {
    id: number;
    full_name: string;
}

export async function searchRepositories(query: string): Promise<ApiRepo[]> {
    if (!query) return [];
    const url = `${GITHUB_API_URL}/search/repositories?q=${encodeURIComponent(query)}&per_page=10`;
    try {
        const response = await fetch(url, { headers });
        if (!response.ok) {
            console.error(`Error searching repositories: ${response.statusText}`);
            return [];
        }
        const data = await response.json();
        return data.items || [];
    } catch (error) {
        console.error(`Network error searching repositories:`, error);
        return [];
    }
}
