// Thông tin công khai của repo, lấy lúc build. GitHub không trả lời thì trả undefined, thẻ repo vẫn hiện phần nhập trong Sanity.
export type RepoInfo = { visibility: string; license?: string; stars: number; forks: number; pushedAt: string };
const cache = new Map<string, Promise<RepoInfo | undefined>>();

async function load(repo: string): Promise<RepoInfo | undefined> {
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) return undefined;
    const r = await res.json();
    const license = r.license?.spdx_id;
    return { visibility: r.visibility, license: license === 'NOASSERTION' ? undefined : license, stars: r.stargazers_count, forks: r.forks_count, pushedAt: r.pushed_at };
  } catch {
    return undefined;
  }
}
export function getRepoInfo(repo: string) {
  if (!cache.has(repo)) cache.set(repo, load(repo));
  return cache.get(repo)!;
}
