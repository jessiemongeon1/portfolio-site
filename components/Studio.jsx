const STUDIO_SITE = "https://scrapdogstudios.com";

const STUDIO_APPS = [
  {
    id: "s1",
    name: "GIFTSTITCH",
    sub: "Knitting & crochet organizer",
    headline: "Patterns, yarn stash, and gift projects in one place",
    excerpt: "An organizer for knitters and crocheters that keeps patterns, yarn, and handmade gifts together, with due dates and progress at a glance.",
    kind: "App",
    href: `${STUDIO_SITE}/giftstitch/`,
    accent: "green"
  },
  {
    id: "s2",
    name: "PICK N' PAW",
    sub: "Cozy treasure-hunting game",
    headline: "Dig through other people's junk and sell the treasure",
    excerpt: "Sort through piles of castoffs, spot the valuables, and sell them for a profit.",
    kind: "Game",
    href: `${STUDIO_SITE}/pick-n-paw/`,
    accent: "blue"
  },
  {
    id: "s3",
    name: "GLOAM",
    sub: "Small local groups & meetups",
    headline: "A social app for small groups, not endless scrolling",
    excerpt: "Gloam helps people find nearby meetups and keep up with small local groups, and it's designed to cut down on scrolling rather than feed it.",
    kind: "App",
    href: `${STUDIO_SITE}/gloam/`,
    accent: "green"
  },
  {
    id: "s4",
    name: "JUST LISTED",
    sub: "Jewelry resale game",
    headline: "Buy mystery jewelry lots and flip the gems",
    excerpt: "Spot the valuable pieces in each lot, style the product photos, and sell to buyers.",
    kind: "Game",
    href: `${STUDIO_SITE}/just-listed/`,
    accent: "blue"
  },
  {
    id: "s5",
    name: "STITCHWOOD",
    sub: "Woodland tailoring game",
    headline: "Run a tailor's shop inside a hollow tree",
    excerpt: "Hand-make sewn goods for the woodland critters who commission them.",
    kind: "Game",
    href: `${STUDIO_SITE}/stitchwood/`,
    accent: "green"
  },
  {
    id: "s6",
    name: "WITCHLET",
    sub: "Moon & Wheel of the Year companion",
    headline: "A gentle companion for the moon and the sabbats",
    excerpt: "Moon phases, the Wheel of the Year, altar setup, tarot card draws, and a private Book of Shadows for daily practice.",
    kind: "App",
    href: `${STUDIO_SITE}/witchlet/`,
    accent: "blue"
  }
];

function Studio() {
  const [filter, setFilter] = React.useState("All");
  const tags = ["All", "Games", "Apps"];
  const filtered = STUDIO_APPS.filter(a =>
    filter === "All" || `${a.kind}s` === filter
  );

  return (
    <section id="side-projects" className="studio portfolio container">
      <div className="portfolio-head">
        <span className="eyebrow">Side projects · Scrap Dog Studios</span>
        <h2>Games and apps I build on the <span className="swoosh">side
          <svg viewBox="0 0 200 20" preserveAspectRatio="none"><path d="M2,14 Q50,2 100,10 T198,8" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
        </span>.</h2>
        <p className="portfolio-sub">
          Outside my docs work, I run Scrap Dog Studios, a small mobile app studio that makes cozy games and everyday apps. These are the ones in production now.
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

      <div className="clippings">
        {filtered.map((a, i) => (
          <a
            key={a.id}
            className={`clipping clipping-${a.accent} studio-app`}
            style={{ "--i": i }}
            href={a.href}
            target="_blank"
            rel="noreferrer"
          >
            <div className="clipping-inner">
              <div className="masthead">
                <div className="masthead-top">{a.name}</div>
                <div className="masthead-sub">{a.sub}</div>
              </div>
              <h3 className="clipping-headline">{a.headline}</h3>
              <p className="clipping-excerpt">{a.excerpt}</p>
              <div className="clipping-foot">
                <span>{a.kind}</span>
                <span className="dot" />
                <span>In production</span>
                <span className="clipping-read">Visit the app page</span>
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="studio-more">
        <a className="btn" href={STUDIO_SITE} target="_blank" rel="noreferrer">Visit scrapdogstudios.com</a>
      </div>
    </section>
  );
}

window.Studio = Studio;
