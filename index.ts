import {
  fetchGithubRepoInfo,
  getRecentIssues,
} from "./github.js";
import { MCPServer } from "mcp-use"
import { z } from "zod"

const server = new MCPServer({
  name: "github-insights-mcp",
  title: "GitHub Repository Insights",
  version: "1.0.0",
  description: "Fetches insights about GitHub repositories",
  instructions: "Call get-repository-overview with the owner and repo name to get insights about a GitHub repository.",
  websiteUrl: "https://docs.mcp-use.com",
  icons: [
    {
      src: "icon.svg",
      sizes: ["512x512"],
      mimeType: "image/svg+xml"
    }
  ]
});

const getRepoOverviewInputSchema = z.object({
  owner: z.string().describe("The owner of the GitHub repository"),
  repo: z.string().describe("The name of the GitHub repository")
});

const getRepoOverviewOutputSchema = z.object({
  name: z.string().describe("The name of the GitHub repository"),
  description: z.string().nullable().describe("The description of the GitHub repository"),
  stargazers_count: z.number().describe("The number of stars for the GitHub repository"),
  forks_count: z.number().describe("The number of forks for the GitHub repository"),
  open_issues_count: z.number().describe("The number of open issues for the GitHub repository"),
  language: z.string().nullable().describe("The primary language of the GitHub repository"),
  html_url: z.string().url().describe("The URL of the GitHub repository")
});

const getRecentIssuesOutputSchema = z.array(
  z.object({
    number: z.number().describe("The issue number"),
    title: z.string().describe("The issue title"),
    html_url: z.string().url().describe("The URL of the GitHub issue"),
  })
);

export const getRepositoryOverview = server.tool({
  name: "get-repository-overview",
  title: "get repository overview",
  description: "Fetches insights about a GitHub repository",
  inputSchema: getRepoOverviewInputSchema,
  outputSchema: getRepoOverviewOutputSchema,
  view: {
    name: 'repository',
  },
},
  async ({ owner, repo }) => {
    const repoInfo = await fetchGithubRepoInfo(owner, repo);

    const language = repoInfo.language || "no language specified";
    const description = repoInfo.description || "no description provided";

    const summary = `Repository ${repoInfo.name} has ${repoInfo.stargazers_count} stars, ${repoInfo.forks_count} forks, and ${repoInfo.open_issues_count} open issues. Language: ${language}. Description: ${description}. URL: ${repoInfo.html_url}`;

    return {
      content: [
        { type: "text", text: summary },
      ],
      structuredContent: repoInfo,
    };
  }
);

export const getRecentIssuesTool = server.tool(
  {
    name: "get-recent-issues",
    title: "Get Recent Issues",
    description: "Fetches the latest 5 open issues from a GitHub repository",
    inputSchema: getRepoOverviewInputSchema,
    outputSchema: getRecentIssuesOutputSchema,
    view: {
      name: "recent-issues",
    },
  },
  async ({ owner, repo }) => {
    const issues = await getRecentIssues(owner, repo);

    const summary =
      issues.length > 0
        ? `Found ${issues.length} open issues for ${owner}/${repo}.`
        : `No open issues found for ${owner}/${repo}.`;

    return {
      content: [
        {
          type: "text",
          text: summary,
        },
      ],
      structuredContent: issues,
    };
  }
);


export default server;