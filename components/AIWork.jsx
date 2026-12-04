const AI_WORK = [
  {
    id: "a1",
    pub: "INTEGRATION SUCCESS",
    sub: "Mysten Labs · Data dashboard",
    headline: "Measuring whether agents and developers can actually build on Sui",
    excerpt: "An internal dashboard that measures whether AI agents and developers can integrate Sui using our docs and tooling, and moved the team's metrics from page views to integration success.",
    kicker: "Benchmark · Dashboard",
    year: "2026",
    accent: "blue",
    post: "p7"
  },
  {
    id: "a2",
    pub: "AGENT UX TESTING",
    sub: "Sandboxed task runs · Three modes",
    headline: "End-to-end testing of what agents build with the docs",
    excerpt: "Tasks across building apps, integration, migration and the Sui stack, each run in a sandbox three ways: baseline, with skills, and oracle-assisted, so the value of every skill file shows up as a number.",
    kicker: "Benchmark · Pipeline",
    year: "2026",
    accent: "green",
    post: "p8",
    links: [
      { label: "The Agent Skills standard", href: "https://agentskills.io/" }
    ]
  },
  {
    id: "a3",
    pub: "ORACLE REVIEW",
    sub: "Frontier-model code review · Counterfactual A/B",
    headline: "Every agent-built codebase, reviewed against the skills and docs",
    excerpt: "A frontier model reviews each produced codebase and classifies what it finds as a skill gap, an unclear skill, a deprecated pattern or doc-consistent, then replays the run to show what a given fix would have saved.",
    kicker: "Benchmark · Review",
    year: "2026",
    accent: "blue",
    post: "p8"
  },
  {
    id: "a4",
    pub: "AEO / GEO",
    sub: "Unbranded prompt analysis · Competitive benchmark",
    headline: "Which chains models recommend, and which sources they cite",
    excerpt: "Unbranded competitive prompts run across models with enforced citations, tracking recommendations, cited sources and run-over-run drift, then turned into a ranked list of content actions benchmarking the Sui docs against competitors.",
    kicker: "AEO/GEO · Research",
    year: "2026",
    accent: "green"
  },
  {
    id: "a5",
    pub: "DRIFT MONITOR",
    sub: "Release notes · Slack",
    headline: "A monitor that flags docs impact before a release ships",
    excerpt: "Watches Sui release-note workflows, triages pull requests for documentation impact, and posts its assessment straight into the release thread in Slack.",
    kicker: "Pipeline · Automation",
    year: "2026",
    accent: "blue",
    links: [
      { label: "Docs drift alert on GitHub", href: "https://github.com/jessiemongeon1/sui-docs-drift-alert" }
    ]
  },
  {
    id: "a6",
    pub: "DOCS QUALITY SIGNALS",
    sub: "Open source · Cross-signal prioritization",
    headline: "One ranked view of where the docs fail people and agents",
    excerpt: "Pipelines for SDK API coverage, staleness, cross-references, per-page LLM quality audits, code example freshness and agent readability, combined with developer questions, eval failures and traffic into one prioritized list.",
    kicker: "Pipeline · Quality",
    year: "2025–present",
    accent: "green",
    post: "p7",
    links: [
      { label: "Code example validator", href: "https://github.com/jessiemongeon1/sui-docs-example-validator" },
      { label: "Style guide checker", href: "https://github.com/jessiemongeon1/style-guide-checker" },
      { label: "Agent-friendly docs check", href: "https://github.com/jessiemongeon1/af-docs-check" }
    ]
  }
];

function AIWork({ onOpen }) {
  const [filter, setFilter] = React.useState("All");
  const tags = ["All", "Benchmark", "AEO/GEO", "Pipeline", "Writing"];
  const posts = JOURNAL_POSTS.filter(p => p.tag === "Evaluation" || p.section === "ai");
  const findPost = id => JOURNAL_POSTS.find(p => p.id === id);
  const cards = filter === "Writing" ? [] : AI_WORK.filter(c =>
    filter === "All" || c.kicker.startsWith(filter)
  );
  const showWriting = filter === "All" || filter === "Writing";

  return (
    <section id="ai" className="ai-work portfolio container">
      <div className="portfolio-head">
        <span className="eyebrow">AI evaluation · AEO / GEO</span>
        <h2>Docs, tested on the <span className="swoosh">agents
          <svg viewBox="0 0 200 20" preserveAspectRatio="none"><path d="M2,14 Q50,2 100,10 T198,8" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
        </span>.</h2>
        <p className="portfolio-sub">
          Benchmarks and pipelines that measure whether AI agents and developers can actually build with the docs, and the research that tunes content for the models and answer engines that now read it first.
        </p>
        <div className="portfolio-filters">
          {tags.map(t => (
            <button
              key={t}
              className={`filter ${filter === t ? "on" : ""}`}
              onClick={() => setFilter(t)}
            >{t}</button>
          ))}
        </div>
      </div>

      {showWriting && (
        <div className="ai-writing">
          {posts.map(p => (
            <button key={p.id} className={`ai-post lift ai-post-${p.accent}`} onClick={() => onOpen(p)}>
              <span className="ai-post-meta">Writing · {p.date} · {p.read}</span>
              <span className="ai-post-title">{p.title}</span>
              <span className="ai-post-dek">{p.dek}</span>
              <span className="j-cta">Read the report <span className="arrow">→</span></span>
            </button>
          ))}
        </div>
      )}

      <div className="clippings">
        {cards.map((c, i) => (
          <article
            key={c.id}
            className={`clipping clipping-${c.accent}`}
            style={{ "--i": i }}
          >
            <div className="clipping-inner">
              <div className="masthead">
                <div className="masthead-top">{c.pub}</div>
                <div className="masthead-sub">{c.sub}</div>
              </div>
              <h3 className="clipping-headline">{c.headline}</h3>
              <p className="clipping-excerpt">{c.excerpt}</p>
              {((c.links && c.links.length > 0) || c.post) && (
                <div className="clipping-links">
                  {c.post && findPost(c.post) && (
                    <button type="button" className="clipping-read" onClick={() => onOpen(findPost(c.post))}>Read the write-up</button>
                  )}
                  {(c.links || []).map(l => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
                  ))}
                </div>
              )}
              <div className="clipping-foot">
                <span>{c.kicker}</span>
                <span className="dot" />
                <span>{c.year}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

window.AIWork = AIWork;
