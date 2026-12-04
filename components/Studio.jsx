const STUDIO_SITE = "https://scrapdogstudios.com";

const STUDIO_APPS = [
  {
    id: "s1",
    appStore: "https://apps.apple.com/us/app/giftstitch-crochet-knitting/id6824755843",
    name: "GIFTSTITCH",
    sub: "Knitting & crochet planner",
    headline: "Patterns, yarn stash, and gift projects in one place",
    excerpt: "A planner for crocheters and knitters who make handmade gifts: pattern PDFs with a row counter, a yarn stash, project steps with daily targets, and reminders before birthdays and due dates.",
    kind: "App",
    page: `${STUDIO_SITE}/giftstitch/`,
    live: "https://hookbook.base44.app/",
    accent: "green"
  },
  {
    id: "s2",
    name: "PICK N' PAW",
    sub: "Cozy treasure-hunting game",
    headline: "Dig through other people's junk and sell the treasure",
    excerpt: "A scrappy dog digs through piles of castoffs for finds to keep or resell at a profit.",
    kind: "Game",
    page: `${STUDIO_SITE}/pick-n-paw/`,
    live: null,
    accent: "blue"
  },
  {
    id: "s3",
    appStore: "https://apps.apple.com/us/app/gloam-social-circles/id6809840971",
    name: "GLOAM",
    sub: "Small local groups & meetups",
    headline: "A social app for small groups, not endless scrolling",
    excerpt: "Join small local interest groups and RSVP to nearby meetups, in an app designed to cut down on scrolling rather than feed it.",
    kind: "App",
    page: `${STUDIO_SITE}/gloam/`,
    live: "https://gloam-social.com",
    liveLabel: "Visit gloam-social.com",
    accent: "green"
  },
  {
    id: "s4",
    appStore: "https://apps.apple.com/us/app/just-listed-jewelry-tycoon/id6826088039",
    name: "JUST LISTED",
    sub: "Jewelry resale game",
    headline: "Buy mystery jewelry lots and flip the gems",
    excerpt: "Sort mystery lots, find the valuable pieces, style the product photos, and sell to picky buyers.",
    kind: "Game",
    page: `${STUDIO_SITE}/just-listed/`,
    live: "https://curate-your-gem.base44.app/",
    accent: "blue"
  },
  {
    id: "s5",
    appStore: "https://apps.apple.com/us/app/stitchwood-cozy-sewing-shop/id6825630692",
    name: "STITCHWOOD",
    sub: "Woodland tailoring game",
    headline: "Run a tailor's shop inside a hollow tree",
    excerpt: "Hand-make outfits for the woodland critters who commission them.",
    kind: "Game",
    page: `${STUDIO_SITE}/stitchwood/`,
    live: "https://weave-wild-grow.base44.app/",
    accent: "green"
  },
  {
    id: "s6",
    appStore: "https://apps.apple.com/us/app/witchlet-daily-wicca/id6828905787",
    name: "WITCHLET",
    sub: "Moon & Wheel of the Year companion",
    headline: "A calm daily companion for the moon and the sabbats",
    excerpt: "Moon phases, sabbats, altar planning, tarot card draws, and a private Book of Shadows, with no ads.",
    kind: "App",
    page: `${STUDIO_SITE}/witchlet/`,
    live: "https://moonlit-grove.base44.app/",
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
    <section id="apps" className="studio portfolio container">
      <div className="portfolio-head">
        <span className="eyebrow">Apps · iPhone · On the App Store</span>
        <h2>Games and apps I <span className="swoosh">build
          <svg viewBox="0 0 200 20" preserveAspectRatio="none"><path d="M2,14 Q50,2 100,10 T198,8" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
        </span>.</h2>
        <p className="portfolio-sub">
          Cozy games and everyday apps I design and build myself. Every one is on the App Store for iPhone, and most can be tried in a browser too.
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
          <article
            key={a.id}
            className={`clipping clipping-${a.accent} studio-app`}
            style={{ "--i": i }}
          >
            <div className="clipping-inner">
              <div className="masthead">
                <div className="masthead-top">{a.name}</div>
                <div className="masthead-sub">{a.sub}</div>
              </div>
              <h3 className="clipping-headline">{a.headline}</h3>
              <p className="clipping-excerpt">{a.excerpt}</p>
              <div className="clipping-links">
                {a.appStore && <a href={a.appStore} target="_blank" rel="noreferrer">Download on the App Store</a>}
                {a.live && <a href={a.live} target="_blank" rel="noreferrer">{a.liveLabel || "Try it in a browser"}</a>}
                <a href={a.page} target="_blank" rel="noreferrer">App page</a>
              </div>
              <div className="clipping-foot">
                <span>{a.kind}</span>
                <span className="dot" />
                <span>iPhone</span>
                {a.appStore && <span className="dot" />}
                {a.appStore && <span>On the App Store</span>}
              </div>
            </div>
          </article>
        ))}
      </div>

    </section>
  );
}

window.Studio = Studio;
