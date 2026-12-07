function About() {
  return (
    <section id="about" className="about container">
      <div className="about-grid">
        <div className="about-photo">
          <div className="photo-frame">
            <img className="portrait-placeholder" src="portrait.jpeg" alt="Portrait of Jessie Mongeon" />
          </div>

        </div>
        <div className="about-copy">
          <span className="eyebrow">About</span>
          <h2>A technical writer with a <em>builder's</em> instinct.</h2>
          <p>
            I'm Jessie. For the last six years I've been embedded in Web3 &mdash; writing the docs, tutorials, and education that help developers actually build. Today I'm a Senior Tech Writer and AI Evaluation Engineer at Mysten Labs, measuring whether AI agents and developers can actually build on Sui with our docs, after leading its Builder Education team. Before that I owned all of developer documentation for the Internet Computer at DFINITY, racking up 5,000+ commits and redesigning the docs from the ground up.
          </p>
          <p>
            Most of my work now is AI evaluation: sandboxed benchmarks that test what agents build with our docs and skill files, an oracle review that classifies every failure, and AEO/GEO research into which sources models cite and recommend. I use what it finds to write for agentic readers as well as human ones.
          </p>
          <p>
            I also design and build my own mobile games and apps, from Giftstitch, a planner for crocheters and knitters, to Pick n' Paw and Stitchwood.
          </p>
          <p>
            I care about the full stack of developer experience: information architecture, onboarding flows, the sentence that makes a concept click. I've also published two books on Web3 and technical writing, because some ideas need more than a docs page.
          </p>
          <ul className="about-facts">
            <li><span className="k">Based</span><span className="v">Austin, TX</span></li>
            <li><span className="k">Currently</span><span className="v">Senior Tech Writer &amp; AI Evaluation Engineer (AEO/GEO/SEO) @ Mysten Labs</span></li>
            <li><span className="k">Specialty</span><span className="v">Developer docs, AI evaluation, AEO/GEO, information architecture, Web3</span></li>
            <li><span className="k">AI evaluation</span><span className="v">Agent benchmarks, oracle review, AEO/GEO competitive analysis</span></li>
            <li><span className="k">Apps</span><span className="v">Giftstitch, Pick n' Paw, Gloam, Just Listed, Stitchwood, Patchbook, Early Bird, Scrap Happy, Peekpost and Hearthready</span></li>
            <li><span className="k">Books</span><span className="v">The Ultimate Web3 Pocket Guide &amp; Mastering Web3 Documentation</span></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
window.About = About;
