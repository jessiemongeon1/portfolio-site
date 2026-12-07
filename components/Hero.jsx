const { useState, useEffect, useRef } = React;
function Hero() {
  const sentence = "I write the docs for protocols building what's next, test whether AI agents can actually build with them, and make my own iPhone games and apps.";
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    let i = 0;
    let cancelled = false;
    const tick = () => {
      if (cancelled) return;
      i++;
      setTyped(sentence.slice(0, i));
      if (i < sentence.length) {
        const ch = sentence[i - 1];
        const delay = ch === "," || ch === "." ? 260 : (Math.random() * 20 + 34);
        setTimeout(tick, delay);
      } else {
        setDone(true);
      }
    };
    const kickoff = setTimeout(tick, 600);
    return () => { cancelled = true; clearTimeout(kickoff); };
  }, []);
  return (
    <header className="hero" id="top">
      <nav className="hero-nav container">
        <a className="wordmark" href="#top">
          <span className="wm-j">J</span>essie&nbsp;Mongeon
        </a>
        <ul className="hero-links">
          <li><a href="#portfolio">Writing</a></li>
          <li><a href="#ai">AI evaluation</a></li>
          <li><a href="#apps">Apps</a></li>
          <li><a href="#journal">Journal</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
      <div className="container hero-inner">
        <div className="hero-eyebrow">
          <span className="dot" /> <span className="eyebrow">Technical Writer · AI Evaluation · App Builder ·&nbsp;est.&nbsp;2021</span>
        </div>
        <h1 className="hero-headline">
          I write the docs. I <em>test</em> them on agents. I <em>build</em> the apps.
        </h1>
        <p className="hero-sentence">
          {typed}
          <span className={`caret ${done ? "done" : ""}`}>▍</span>
        </p>
        <div className="hero-meta">
          <div className="meta-cards">
            <div className="meta-card">
              <span className="eyebrow">Writing</span>
              <span>Senior Tech Writer @ Mysten Labs, owning the Sui docs.</span>
            </div>
            <div className="meta-card">
              <span className="eyebrow">AI evaluation</span>
              <span>Agent benchmarks and AEO/GEO research for agentic readers.</span>
            </div>
            <div className="meta-card">
              <span className="eyebrow">Building</span>
              <span>Giftstitch, Pick n' Paw, Gloam, Just Listed, Stitchwood, Patchbook, Early Bird, Scrap Happy, Peekpost and Hearthready.</span>
            </div>
          </div>
          <div className="meta-actions">
            <a className="btn primary" href="#portfolio">See the writing</a>
            <a className="btn primary" href="#ai">See the AI work</a>
            <a className="btn primary" href="#apps">See the apps</a>
          </div>
        </div>
      </div>
    </header>
  );
}
window.Hero = Hero;
