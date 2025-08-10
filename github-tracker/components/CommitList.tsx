import { type CommitWithRepoName } from "../utils/database.ts";

function linkify(text: string, repoName: string) {
    const linkedText = text.replace(/#(\d+)/g, (match, issueNumber) => {
        return `<a href="https://github.com/${repoName}/issues/${issueNumber}" target="_blank" rel="noopener noreferrer" class="link link-primary">${match}</a>`;
    });
    return <span dangerouslySetInnerHTML={{ __html: linkedText }} />;
}

export function CommitList({ commits }: { commits: CommitWithRepoName[] }) {
  if (commits.length === 0) {
    return <div class="text-center p-8">No commits to display. Try adding a repository!</div>;
  }

  return (
    <div class="space-y-4">
      {commits.map((commit) => (
        <div key={commit.sha} class="card bg-base-200 shadow-xl">
          <div class="card-body p-4">
            <h2 class="card-title text-sm font-mono">
              <a href={`https://github.com/${commit.repoName}/commit/${commit.sha}`} target="_blank" rel="noopener noreferrer" class="link">
                {commit.repoName} @ {commit.sha.substring(0, 7)}
              </a>
            </h2>
            <p class="text-lg">{linkify(commit.message, commit.repoName)}</p>
            <div class="card-actions justify-between items-center text-xs text-gray-400">
              <span>by {commit.author}</span>
              <span>{new Date(commit.date).toLocaleString()}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
