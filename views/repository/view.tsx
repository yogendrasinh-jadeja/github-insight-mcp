
import { useToolContext } from "mcp-use/react";

interface RepositoryInfo {
  name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  language: string | null;
  html_url: string;
}

const styles = `
  * { box-sizing: border-box; }

  .dashboard {
    max-width: 900px;
    margin: 0 auto;
    padding: 24px;
    color: var(--color-text-primary, #24292f);
    font-family: Inter, system-ui, sans-serif;
  }

  .hero {
    padding: 28px;
    border-radius: 16px;
    background: #161b22;
    color: white;
    margin-bottom: 22px;
    border: 1px solid #30363d;
  }

  .hero-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 25px;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 13px;
    color: #c9d1d9;
    font-weight: 600;
  }

  .github-icon {
    width: 34px;
    height: 34px;
    display: grid;
    place-items: center;
    border-radius: 10px;
    background: #30363d;
    font-size: 20px;
  }

  .live {
    font-size: 11px;
    padding: 6px 10px;
    border-radius: 20px;
    background: #123c2a;
    color: #3fb950;
    border: 1px solid #238636;
    letter-spacing: .4px;
    font-weight: 700;
  }

  .repo-title {
    font-size: clamp(24px, 5vw, 34px);
    font-weight: 750;
    letter-spacing: -1px;
    margin: 0 0 12px;
    overflow-wrap: anywhere;
  }

  .repo-description {
    color: #aab4c0;
    font-size: 14px;
    line-height: 1.7;
    max-width: 650px;
    margin: 0 0 24px;
  }

  .repo-link {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: white;
    background: #238636;
    text-decoration: none;
    padding: 10px 15px;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 650;
    transition: background .2s;
  }

  .repo-link:hover { background: #2ea043; }

  .section-heading {
    font-size: 16px;
    font-weight: 700;
    margin: 28px 0 14px;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 14px;
  }

  .stat-card {
    padding: 20px;
    border: 1px solid var(--color-border, #d0d7de);
    border-radius: 13px;
    background: var(--color-background-secondary, #f6f8fa);
    transition: transform .2s, box-shadow .2s;
    min-width: 0;
  }

  .stat-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 5px 18px rgba(0,0,0,.08);
  }

  .stat-icon {
    width: 38px;
    height: 38px;
    display: grid;
    place-items: center;
    border-radius: 10px;
    background: var(--color-background-primary, white);
    font-size: 19px;
    margin-bottom: 16px;
  }

  .stat-label {
    color: var(--color-text-secondary, #656d76);
    font-size: 12px;
    font-weight: 600;
    margin-bottom: 7px;
  }

  .stat-value {
    font-size: clamp(21px, 4vw, 28px);
    font-weight: 750;
    letter-spacing: -1px;
    overflow-wrap: anywhere;
  }

  .details {
    margin-top: 22px;
    border: 1px solid var(--color-border, #d0d7de);
    border-radius: 13px;
    overflow: hidden;
  }

  .details-heading {
    padding: 17px 20px;
    font-size: 14px;
    font-weight: 700;
    border-bottom: 1px solid var(--color-border, #d0d7de);
  }

  .detail-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    padding: 16px 20px;
    font-size: 13px;
    border-bottom: 1px solid var(--color-border, #d0d7de);
  }

  .detail-row:last-child { border-bottom: 0; }

  .detail-label {
    color: var(--color-text-secondary, #656d76);
  }

  .detail-value {
    font-weight: 650;
    text-align: right;
    overflow-wrap: anywhere;
  }

  .language-dot {
    display: inline-block;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: #f1e05a;
    margin-right: 7px;
  }

  .footer {
    text-align: center;
    color: var(--color-text-secondary, #656d76);
    font-size: 11px;
    margin-top: 22px;
  }

  .loading {
    padding: 45px 20px;
    text-align: center;
    color: var(--color-text-secondary, #656d76);
  }

  .error {
    padding: 24px;
    border-radius: 12px;
    border: 1px solid #da3633;
    background: #fff1f0;
    color: #cf222e;
  }

  @media (max-width: 600px) {
    .dashboard { padding: 14px; }
    .hero { padding: 20px; }
    .stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .stat-card { padding: 15px; }
    .detail-row { align-items: flex-start; }
  }
`;

function StatCard({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string | number;
}) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">
        {typeof value === "number"
          ? value.toLocaleString("en-US")
          : value}
      </div>
    </div>
  );
}

export default function RepositoryView() {
  const { status, toolOutput, toolInput, error } =
    useToolContext<"get-repository-overview">();

  if (status === "pending") {
    return (
      <>
        <style>{styles}</style>
        <div className="dashboard">
          <div className="loading">
            <div style={{ fontSize: 35 }}>🐙</div>
            <h2>Analyzing repository...</h2>
            <p>
              Fetching {toolInput?.owner ?? "GitHub"}/
              {toolInput?.repo ?? "repository"} insights.
            </p>
          </div>
        </div>
      </>
    );
  }

  if (status === "error") {
    return (
      <>
        <style>{styles}</style>
        <div className="dashboard">
          <div className="error">
            <h3>Unable to load repository</h3>
            <p>{error.message}</p>
          </div>
        </div>
      </>
    );
  }

  const repo = toolOutput as RepositoryInfo;

  return (
    <>
      <style>{styles}</style>

      <main className="dashboard">

        {/* Repository Header */}
        <section className="hero">
          <div className="hero-top">
            <div className="brand">
              <div className="github-icon">🐙</div>
              <span>GITHUB INSIGHTS</span>
            </div>

            <span className="live">● LIVE DATA</span>
          </div>

          <h1 className="repo-title">
            {repo.name}
          </h1>

          <p className="repo-description">
            {repo.description ||
              "No description has been provided for this repository."}
          </p>

          <a
            className="repo-link"
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Repository <span>↗</span>
          </a>
        </section>

        {/* Statistics */}
        <h2 className="section-heading">
          Repository Overview
        </h2>

        <section className="stats-grid">
          <StatCard
            icon="⭐"
            label="TOTAL STARS"
            value={repo.stargazers_count}
          />

          <StatCard
            icon="🍴"
            label="TOTAL FORKS"
            value={repo.forks_count}
          />

          <StatCard
            icon="📌"
            label="OPEN ISSUES"
            value={repo.open_issues_count}
          />
        </section>

        {/* Repository Details */}
        <section className="details">
          <div className="details-heading">
            Repository Details
          </div>

          <div className="detail-row">
            <span className="detail-label">
              Repository Name
            </span>
            <span className="detail-value">
              {repo.name}
            </span>
          </div>

          <div className="detail-row">
            <span className="detail-label">
              Primary Language
            </span>
            <span className="detail-value">
              {repo.language ? (
                <>
                  <span className="language-dot" />
                  {repo.language}
                </>
              ) : (
                "Not specified"
              )}
            </span>
          </div>

          <div className="detail-row">
            <span className="detail-label">
              Repository URL
            </span>
            <span className="detail-value">
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#0969da" }}
              >
                GitHub ↗
              </a>
            </span>
          </div>
        </section>

        <footer className="footer">
          Powered by GitHub API · GitHub Repository Insights
        </footer>
      </main>
    </>
  );
}
