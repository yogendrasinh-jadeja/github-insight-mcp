
import { useToolContext } from "mcp-use/react";

interface GithubIssue {
  number: number;
  title: string;
  html_url: string;
}

export default function RecentIssuesView() {
  const { status, toolOutput, toolInput, error } =
    useToolContext<"get-recent-issues">();

  if (status === "pending") {
    return (
      <div style={{ padding: 24 }}>
        <h2>Loading recent issues...</h2>
        <p>
          Fetching issues for {toolInput?.owner}/{toolInput?.repo}
        </p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div style={{ padding: 24, color: "red" }}>
        <h2>Unable to load issues</h2>
        <p>{error.message}</p>
      </div>
    );
  }

  const issues = toolOutput as GithubIssue[];

  return (
    <main
      style={{
        maxWidth: 850,
        margin: "0 auto",
        padding: 24,
        fontFamily: "Inter, Arial, sans-serif",
        color: "#24292f",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: 24,
          background: "#161b22",
          color: "white",
          borderRadius: 14,
          marginBottom: 20,
        }}
      >
        <div style={{ fontSize: 13, color: "#8b949e" }}>
          GITHUB INSIGHTS / ISSUES
        </div>

        <h1 style={{ margin: "12px 0 6px", fontSize: 26 }}>
          Recent Issues
        </h1>

        <p style={{ margin: 0, color: "#c9d1d9" }}>
          {toolInput?.owner}/{toolInput?.repo}
        </p>
      </div>

      {/* Issue Summary */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          marginBottom: 16,
          flexWrap: "wrap",
        }}
      >
        <h2 style={{ fontSize: 17, margin: 0 }}>
          Open Issues
        </h2>

        <span
          style={{
            padding: "6px 12px",
            background: "#dafbe1",
            color: "#116329",
            borderRadius: 20,
            fontSize: 12,
            fontWeight: 700,
          }}
        >
          {issues.length} Issues
        </span>
      </div>

      {/* Empty State */}
      {issues.length === 0 ? (
        <div
          style={{
            padding: 35,
            textAlign: "center",
            border: "1px solid #d0d7de",
            borderRadius: 12,
          }}
        >
          <div style={{ fontSize: 35 }}>🎉</div>
          <h3>No open issues!</h3>
          <p style={{ color: "#656d76" }}>
            This repository currently has no open issues.
          </p>
        </div>
      ) : (
        /* Issue List */
        <div
          style={{
            border: "1px solid #d0d7de",
            borderRadius: 12,
            overflow: "hidden",
          }}
        >
          {issues.map((issue) => (
            <div
              key={issue.number}
              style={{
                padding: "17px 20px",
                borderBottom: "1px solid #d8dee4",
                display: "flex",
                gap: 14,
                alignItems: "flex-start",
              }}
            >
              <span style={{ fontSize: 20 }}>🟢</span>

              <div style={{ flex: 1, minWidth: 0 }}>
                <a
                  href={issue.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: 14,
                    fontWeight: 650,
                    color: "#0969da",
                    textDecoration: "none",
                    overflowWrap: "anywhere",
                  }}
                >
                  {issue.title}
                </a>

                <div
                  style={{
                    fontSize: 12,
                    color: "#656d76",
                    marginTop: 7,
                  }}
                >
                  #{issue.number} · Open issue
                </div>
              </div>

              <a
                href={issue.html_url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#656d76",
                  fontSize: 18,
                  textDecoration: "none",
                }}
                aria-label={`Open issue ${issue.number}`}
              >
                ↗
              </a>
            </div>
          ))}
        </div>
      )}

      <p
        style={{
          textAlign: "center",
          fontSize: 11,
          color: "#656d76",
          marginTop: 20,
        }}
      >
        Powered by GitHub Issues API
      </p>
    </main>
  );
}
