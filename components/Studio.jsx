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
    site: "https://gloam-social.com",
    siteLabel: "Visit gloam-social.com",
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
    accent: "green"
  },
  {
    id: "s6",
    name: "WITCHLET",
    sub: "Daily practice companion",
    headline: "A gentle daily companion for Wiccan and pagan practice",
    excerpt: "Follow the moon and the Wheel of the Year, set up an altar, draw a tarot card, and keep a private Book of Shadows, all in one calm place.",
    kind: "App",
    page: `${STUDIO_SITE}/witchlet/`,
    accent: "blue"
  },
  {
    id: "s7",
    comingSoon: true,
    name: "PATCHBOOK",
    sub: "Quilt planner",
    headline: "Every quilt, from first cut to last stitch",
    excerpt: "Plan every quilt in one place: patterns, fabric stash, cutting lists, and due dates, plus backing, batting, and binding yardage for any bed size in seconds.",
    kind: "App",
    platform: "iPhone & iPad",
    page: `${STUDIO_SITE}/patchbook/`,
    accent: "green"
  },
  {
    id: "s8",
    comingSoon: true,
    name: "EARLY BIRD",
    sub: "Yard sale card game",
    headline: "Dig through yard sales, flip your finds, make rent",
    excerpt: "A card roguelite: hit the weekend sales, build lots from your finds, and flip them for profit before the weekends run out.",
    kind: "Game",
    page: `${STUDIO_SITE}/early-bird/`,
    accent: "blue"
  },
  {
    id: "s9",
    comingSoon: true,
    name: "SCRAP HAPPY",
    sub: "Patchwork puzzle game",
    headline: "Stitch a quilt one patch at a time",
    excerpt: "A cozy block puzzle: drag fabric patches onto the quilt where the colors match and stitch 150 handmade blocks. Plays offline, no account.",
    kind: "Game",
    page: `${STUDIO_SITE}/scrap-happy/`,
    accent: "green"
  },
  {
    id: "s10",
    comingSoon: true,
    name: "PEEKPOST",
    sub: "Progress updates for artists",
    headline: "Share commission progress without the DMs piling up",
    excerpt: "Post a progress peek in two taps, and each client follows along on their own private page. No client accounts, no \"any update?\" messages.",
    kind: "App",
    platform: "iPhone & iPad",
    page: `${STUDIO_SITE}/peekpost/`,
    accent: "blue"
  },
  {
    id: "s11",
    comingSoon: true,
    name: "HEARTHREADY",
    sub: "Home emergency prep",
    headline: "Emergency kits and weather alerts for your household",
    excerpt: "Builds an emergency kit sized to your household, shows what's still missing, and warns you before bad weather hits. Free, with no account.",
    kind: "App",
    platform: "iPhone & iPad",
    page: `${STUDIO_SITE}/hearthready/`,
    accent: "green"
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
        <span className="eyebrow">Apps · iPhone · Scrap Dog Studios</span>
        <h2>Games and apps I <span className="swoosh">build
          <svg viewBox="0 0 200 20" preserveAspectRatio="none"><path d="M2,14 Q50,2 100,10 T198,8" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
        </span>.</h2>
        <p className="portfolio-sub">
          Cozy games and everyday apps I design and build myself under Scrap Dog Studios, all for iPhone. The newest are on their way to the App Store.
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
                {a.site && <a href={a.site} target="_blank" rel="noreferrer">{a.siteLabel}</a>}
                <a href={a.page} target="_blank" rel="noreferrer">App page</a>
              </div>
              <div className="clipping-foot">
                <span>{a.kind}</span>
                <span className="dot" />
                <span>{a.platform || "iPhone"}</span>
                {(a.appStore || a.comingSoon) && <span className="dot" />}
                {a.appStore && <span>On the App Store</span>}
                {a.comingSoon && <span>Coming soon to the App Store</span>}
              </div>
            </div>
          </article>
        ))}
      </div>

    </section>
  );
}

window.Studio = Studio;
