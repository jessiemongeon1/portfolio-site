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
            I'm Jessie. For the last six years I've been embedded in Web3 &mdash; writing the docs, tutorials, and education that help developers actually build. Most recently I lead the Builder Education team at Mysten Labs; before that I owned all of developer documentation for the Internet Computer at DFINITY, racking up 5,000+ commits and redesigning the docs from the ground up.
          </p>
          <p>
            I also run <a href="https://scrapdogstudios.com" target="_blank" rel="noreferrer">Scrap Dog Studios</a>, a small mobile app studio where I design and build cozy games and everyday apps, from Giftstitch, a planner for crocheters and knitters, to Pick n' Paw and Stitchwood.
          </p>
          <p>
            I care about the full stack of developer experience: information architecture, onboarding flows, the sentence that makes a concept click. I've also published two books on Web3 and technical writing, because some ideas need more than a docs page.
          </p>
          <ul className="about-facts">
            <li><span className="k">Based</span><span className="v">Austin, TX</span></li>
            <li><span className="k">Currently</span><span className="v">Tech Lead Manager, Builder Education @ Mysten Labs</span></li>
            <li><span className="k">Specialty</span><span className="v">Developer docs, onboarding, information architecture, Web3 & AI</span></li>
            <li><span className="k">Studio</span><span className="v">Scrap Dog Studios: six games and apps for iPhone &amp; Android</span></li>
            <li><span className="k">Books</span><span className="v">The Ultimate Web3 Pocket Guide &amp; Mastering Web3 Documentation</span></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
window.About = About;
