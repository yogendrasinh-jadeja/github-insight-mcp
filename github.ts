export type GithubRepoInfo = {
    name: string;
    description: string | null;
    stargazers_count: number;
    language: string | null;
    forks_count: number;
    open_issues_count: number;
    html_url: string;
};

export type GithubIssue = {
    number: number;
    title: string;
    html_url: string;
}

export async function fetchGithubRepoInfo(owner: string, repo: string): Promise<GithubRepoInfo> {
    const trimmedOwner = owner.trim();
    const trimmedRepo = repo.trim();
    if(!trimmedOwner || !trimmedRepo) {
        throw new Error('Owner and repo must be non-empty strings');
    }
    const apiUrl = `https://api.github.com/repos/${encodeURIComponent(trimmedOwner)}/${encodeURIComponent(trimmedRepo)}`;
    const response = await fetch(apiUrl, {
        headers: {
            'Accept': 'application/vnd.github+json',
            'User-Agent': 'github-repo-info-fetcher',

        }
    });
    if (response.status === 404) {
        throw new Error(`Repository not found for ${trimmedOwner}/${trimmedRepo}`);
    }
    if (!response.ok) {
        throw new Error(`Failed to fetch GitHub repo info for ${trimmedOwner}/${trimmedRepo}: ${response.status} ${response.statusText} `);
    }
    const data = (await response.json()) as GithubRepoInfo;
    const output: GithubRepoInfo = {
        name: data.name,
        description: data.description,
        stargazers_count: data.stargazers_count,
        language: data.language,
        forks_count: data.forks_count,
        open_issues_count: data.open_issues_count,
        html_url: data.html_url
    }
    return output;
}


export async function getRecentIssues(
  owner: string,
  repo: string
): Promise<GithubIssue[]> {
  const trimmedOwner = owner.trim();
  const trimmedRepo = repo.trim();

  if (!trimmedOwner || !trimmedRepo) {
    throw new Error("Owner and repo must be non-empty strings");
  }

  const apiUrl = `https://api.github.com/repos/${encodeURIComponent(trimmedOwner)}/${encodeURIComponent(trimmedRepo)}/issues?per_page=5&state=open`;

  const response = await fetch(apiUrl, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "github-repo-info-fetcher",
    },
  });

  if (response.status === 404) {
    throw new Error(
      `Repository not found for ${trimmedOwner}/${trimmedRepo}`
    );
  }

  if (!response.ok) {
    throw new Error(
      `Failed to fetch GitHub issues: ${response.status} ${response.statusText}`
    );
  }

  const data = (await response.json()) as GithubIssue[];

  const output: GithubIssue[] = data
    .filter((issue) => !("pull_request" in issue))
    .map((issue) => ({
      number: issue.number,
      title: issue.title,
      html_url: issue.html_url,
    }));

  return output;
}
