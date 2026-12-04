function Featured({ onOpen }) {
  const report = JOURNAL_POSTS.find(p => p.id === "p8");
  return (
    <section id="featured" className="featured container">
      <span className="eyebrow">Featured work · A book, a benchmark, an app</span>
      <div className="featured-pair featured-trio">
        <article className="featured-card">
          <div className="featured-body">
            <div className="featured-meta">
              <span>Writing</span><span>·</span><span>Book</span><span>·</span><span>2026 Edition</span>
            </div>
            <h2 className="featured-title">
              The Ultimate Web3 <em>Pocket Guide</em>: 2026 edition
            </h2>
            <p className="featured-dek">
              The fully revised second edition of the field guide to the Web3 stack — protocols, wallets, consensus, storage, and the mental models that make it click. Rewritten and expanded to cover the current landscape.
            </p>
            <div className="featured-actions">
              <a className="btn primary" href="https://www.amazon.com/Ultimate-Web3-Pocket-Guide-Second-ebook/dp/B0GZWHD6DZ" target="_blank" rel="noreferrer">View on Amazon</a>
              <a className="featured-pub" href="https://www.amazon.com/Mastering-Web3-Documentation-Jessie-Mongeon/dp/B0D48FP8T1" target="_blank" rel="noreferrer">Also by Jessie: <em>Mastering Web3 Documentation</em></a>
            </div>
          </div>
        </article>
        <article className="featured-card featured-ai">
          <div className="featured-body">
            <div className="featured-meta">
              <span>AI evaluation</span><span>·</span><span>Report</span><span>·</span><span>{report.date}</span>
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
              <a className="featured-pub" href="https://hookbook.base44.app/" target="_blank" rel="noreferrer">Or try <em>Giftstitch</em> in a browser</a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
window.Featured = Featured;
