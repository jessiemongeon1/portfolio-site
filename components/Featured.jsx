function Featured({ onOpen }) {
  const report = JOURNAL_POSTS.find(p => p.id === "p8");
  return (
    <section id="featured" className="featured container">
      <span className="eyebrow">Featured work · Docs, a benchmark, an app</span>
      <div className="featured-pair featured-trio">
        <article className="featured-card featured-docs">
          <div className="featured-body">
            <div className="featured-meta">
              <span>Docs</span><span>·</span><span>Mysten Labs</span><span>·</span><span>2026</span>
            </div>
            <h2 className="featured-title">
              <em>Walrus Memory</em>: SDK docs and API reference
            </h2>
            <p className="featured-dek">
              Launch documentation for Walrus Memory, persistent and private memory for AI agents: the SDK guides, the full API reference, and a deployable chat-agent template.
            </p>
            <div className="featured-actions">
              <a className="btn primary" href="https://docs.wal.app/walrus-memory/sdk/overview" target="_blank" rel="noreferrer">Read the SDK docs</a>
              <a className="featured-pub" href="https://docs.sui.io/" target="_blank" rel="noreferrer">Also mine: the <em>Sui</em> developer docs</a>
            </div>
          </div>
        </article>
        <article className="featured-card featured-ai">
          <div className="featured-body">
            <div className="featured-meta">
              <span>AI evaluation</span><span>·</span><span>Report</span><span>·</span><span>2026</span>
            </div>
            <h2 className="featured-title">
              <em>Agent skills</em>: how to evaluate one
            </h2>
            <p className="featured-dek">
              What the SKILL.md standard says, what three benchmarks found, and a year of my own eval data on whether a skill file actually helps an agent build.
            </p>
            <div className="featured-actions">
              <button type="button" className="btn primary" onClick={() => onOpen(report)}>Read the report</button>
              <a className="featured-pub" href="https://agentskills.io/" target="_blank" rel="noreferrer">The Agent Skills standard</a>
            </div>
          </div>
        </article>
        <article className="featured-card featured-app">
          <div className="featured-body">
            <div className="featured-meta">
              <span>Apps</span><span>·</span><span>iPhone</span><span>·</span><span>On the App Store</span>
            </div>
            <h2 className="featured-title">
              <em>Giftstitch</em>: a planner for handmade gifts
            </h2>
            <p className="featured-dek">
              For crocheters and knitters who make gifts: pattern PDFs with a row counter, a yarn stash, project steps with daily targets, and reminders before birthdays and due dates. No account on iPhone, works offline, no ads or tracking.
            </p>
            <div className="featured-actions">
              <a className="btn primary" href="https://apps.apple.com/us/app/giftstitch-crochet-knitting/id6824755843" target="_blank" rel="noreferrer">Download on the App Store</a>
              <a className="featured-pub" href="https://scrapdogstudios.com/giftstitch/" target="_blank" rel="noreferrer">More about <em>Giftstitch</em></a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
window.Featured = Featured;
