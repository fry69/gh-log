import { define, type State } from "../utils.ts";
import { Partial } from "fresh/runtime";
import {
  getRepositories,
  getCommits,
  addRepository,
  removeRepository,
  type CommitWithRepoName,
  type Repository,
} from "../utils/database.ts";
import { Sidebar } from "../components/Sidebar.tsx";
import { CommitList } from "../components/CommitList.tsx";

interface PageData {
  repositories: Repository[];
  commits: CommitWithRepoName[];
  filteredRepoId?: number;
}

export default define.page<PageData>(function Home({ data, url }) {
  const { repositories, commits, filteredRepoId } = data;
  return (
    <div class="flex h-full">
      <Sidebar repositories={repositories} filteredRepoId={filteredRepoId} />
      <div class="flex-1 p-4 overflow-y-auto">
        <Partial name="commit-list">
          <CommitList commits={commits} />
        </Partial>
      </div>
    </div>
  );
});

export const handler = define.handler({
  async GET(ctx) {
    const repoIdParam = ctx.url.searchParams.get("repoId");
    const repoId = repoIdParam ? parseInt(repoIdParam, 10) : undefined;

    const repositories = getRepositories();
    const commits = getCommits(repoId);

    return ctx.render({
      repositories,
      commits,
      filteredRepoId: repoId,
    });
  },
  "POST /add-repo": async (ctx) => {
    const form = await ctx.req.formData();
    const repoName = form.get("repoName") as string;

    if (repoName && /^[a-zA-Z0-9-]+\/[a-zA-Z0-9-._]+$/.test(repoName)) {
      addRepository(repoName);
    } else {
      // Handle invalid repo name format
      console.warn("Invalid repository name format:", repoName);
    }

    return Response.redirect(ctx.req.headers.get("referer") ?? "/", 303);
  },
  "POST /delete-repo": async (ctx) => {
    const form = await ctx.req.formData();
    const repoId = form.get("repoId") as string;

    if (repoId) {
      removeRepository(parseInt(repoId, 10));
    }

    return Response.redirect(ctx.req.headers.get("referer") ?? "/", 303);
  }
});
