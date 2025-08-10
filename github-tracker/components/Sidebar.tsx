import { Partial } from "fresh/runtime";
import { type Repository } from "../utils/database.ts";

interface SidebarProps {
  repositories: Repository[];
  filteredRepoId?: number;
}

export function Sidebar({ repositories, filteredRepoId }: SidebarProps) {
  return (
    <aside class="w-64 bg-base-200 p-4 space-y-4 flex flex-col">
      <h1 class="text-2xl font-bold">Tracked Repos</h1>
      <ul class="menu flex-1">
        {repositories.map((repo) => (
          <li key={repo.id} class={`group ${filteredRepoId === repo.id ? 'bordered' : ''}`}>
            <div class="flex justify-between items-center">
                <a href={filteredRepoId === repo.id ? "/" : `/?repoId=${repo.id}`} class="flex-1">
                  {repo.name}
                </a>
                <form action="/delete-repo" method="POST" class="hidden group-hover:block">
                    <input type="hidden" name="repoId" value={repo.id} />
                    <button type="submit" class="btn btn-xs btn-ghost">🗑️</button>
                </form>
            </div>
          </li>
        ))}
      </ul>

      <form action="/add-repo" method="POST">
        <div class="join w-full">
            <input
                type="text"
                name="repoName"
                required
                class="input input-bordered join-item w-full"
                placeholder="owner/repo"
            />
            <button type="submit" class="btn btn-primary join-item">+</button>
        </div>
      </form>
    </aside>
  );
}
