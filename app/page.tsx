const projects = [
  {
    index: "01",
    title: "Equalizer: Sound and Video",
    category: "Audio & video",
    summary:
      "A customizable equalizer and built-in player that brings sound controls, presets, saved profiles, and local or supported online video playback into one streamlined Android app.",
    outcome: "5K+ downloads on Google Play",
    tags: ["Android", "Audio effects", "Video player"],
    tone: "violet",
    icon: "/app-equalizer.webp",
    mark: null,
    badge: "Google Play",
    storeUrl:
      "https://play.google.com/store/apps/details?id=com.voidsz.equalizer&hl=en_IN",
    linkLabel: "View on Google Play",
  },
  {
    index: "02",
    title: "Paamalai: Tamil church hymns",
    category: "Books & reference",
    summary:
      "A focused hymn reader with Tamil and Roman-English lyrics, title and number search, reading progress, word meanings, text scaling, themes, and precise paragraph sharing.",
    outcome: "Published on Google Play",
    tags: ["Android", "Tamil", "Reading experience"],
    tone: "blue",
    icon: "/app-paamalai.webp",
    mark: null,
    badge: "Google Play",
    storeUrl:
      "https://play.google.com/store/apps/details?id=com.voidsz.hymns&hl=en_IN",
    linkLabel: "View on Google Play",
  },
  {
    index: "03",
    title: "Money Manager: Expense Tracker",
    category: "Finance",
    summary:
      "A privacy-first expense tracker that detects bank, card, and UPI transactions from SMS, supports manual entries, and groups related spending into custom sessions.",
    outcome: "Published on Google Play",
    tags: ["Android", "On-device", "Personal finance"],
    tone: "cyan",
    icon: "/app-money-manager.webp",
    mark: null,
    badge: "Google Play",
    storeUrl:
      "https://play.google.com/store/apps/details?id=com.voidsz.costtracker&hl=en_IN",
    linkLabel: "View on Google Play",
  },
  {
    index: "04",
    title: "Voyager",
    category: "ML developer tooling",
    summary:
      "An ML-powered dashboard for Zomato developers that takes a UI screenshot and suggests reusable legacy UI classes, reducing the time required to find existing code.",
    outcome: "83% accuracy with ResNet50 image embeddings",
    tags: ["Python", "ResNet50", "Computer vision"],
    tone: "teal",
    icon: null,
    mark: "83%",
    badge: "Internal tool",
    storeUrl: null,
    linkLabel: null,
  },
];

const capabilities = [
  {
    number: "01",
    title: "Android engineering",
    text: "End-to-end mobile product development, from architecture and user flows through release health and iteration.",
    tags: ["Kotlin", "Java", "Android"],
  },
  {
    number: "02",
    title: "Performance & reliability",
    text: "Improving startup and interaction performance while monitoring crashes, ANRs, and non-fatal issues in production.",
    tags: ["Profiling", "Release health", "On-call"],
  },
  {
    number: "03",
    title: "Cross-platform delivery",
    text: "Building practical experiences across Android and Compose Multiplatform, with supporting backend and frontend work when needed.",
    tags: ["Compose Multiplatform", "React", "APIs"],
  },
  {
    number: "04",
    title: "ML-powered tools",
    text: "Applying computer vision and image embeddings to reduce developer effort and make large codebases easier to navigate.",
    tags: ["Python", "ResNet50", "Developer tools"],
  },
];

export default function Home() {
  return (
    <main>
      <div className="ambient ambientOne" />
      <div className="ambient ambientTwo" />

      <header className="siteHeader">
        <a className="brand" href="#top" aria-label="Mcmillon Walton, home">
          <span className="monogram">MW</span>
          <span className="brandCopy">
            <strong>Mcmillon Walton</strong>
            <span>Android Developer</span>
          </span>
          <span className="statusDot" aria-label="Available" />
        </a>

        <nav className="desktopNav" aria-label="Primary navigation">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#stack">Stack</a>
        </nav>

        <a className="headerCta" href="#contact">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>

        <details className="mobileMenu">
          <summary aria-label="Open navigation">Menu</summary>
          <nav aria-label="Mobile navigation">
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#stack">Stack</a>
            <a href="#contact">Contact</a>
          </nav>
        </details>
      </header>

      <section className="hero" id="top">
        <div className="heroCopy">
          <div className="eyebrow">
            <span className="statusDot" />
            Android · Mobile · Product engineering
          </div>
          <p className="intro">Hello, I&apos;m Mcmillon Walton.</p>
          <h1>
            I build Android products
            <span> used at real scale.</span>
          </h1>
          <p className="heroText">
            I&apos;m an Android Developer at Zomato / District (Eternal), focused
            on reliable consumer experiences, performance, accessibility, and
            taking products from idea to production.
          </p>
          <div className="heroActions">
            <a className="primaryButton" href="#work">
              See selected work <span aria-hidden="true">↓</span>
            </a>
            <a className="textLink" href="#contact">
              Start a conversation <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="heroVisual" aria-hidden="true">
          <div className="orbit orbitOne" />
          <div className="orbit orbitTwo" />
          <div className="portraitCard">
            <img
              className="portraitPhoto"
              src="/mcmillon-walton.jpg?v=2"
              alt="Mcmillon Walton"
            />
            <div className="portraitMeta">
              <span>Based in Noida</span>
              <strong>Working in Gurugram</strong>
            </div>
          </div>
          <div className="floatingChip chipOne">
            <span>⌘</span> Build with intent
          </div>
          <div className="floatingChip chipTwo">
            <span>✦</span> Ship with care
          </div>
        </div>

        <div className="heroStats">
          <div>
            <strong>Zomato / District</strong>
            <span>Current company</span>
          </div>
          <div>
            <strong>53M users</strong>
            <span>Production scale</span>
          </div>
          <div>
            <strong>IIT Ropar</strong>
            <span>B.Tech (Hons.)</span>
          </div>
        </div>
      </section>

      <section className="section aboutSection" id="about">
        <div className="sectionLabel">01 / About</div>
        <div className="aboutGrid">
          <h2>A problem solver, not constrained to a single platform.</h2>
          <div className="aboutCopy">
            <p>
              I work across product, performance, reliability, and developer
              tooling. At Zomato and District, I&apos;ve owned Android products
              end-to-end, improved high-traffic journeys, and handled production
              issues before they reached millions of users.
            </p>
            <p>
              Alongside my professional work, I publish my own Android apps and
              explore Compose Multiplatform, backend integrations, React, and
              ML-powered tools that help developers work faster.
            </p>
          </div>
        </div>
      </section>

      <section className="section workSection" id="work">
        <div className="sectionHeading">
          <div>
            <div className="sectionLabel">02 / Selected work</div>
            <h2>Apps built and shipped.</h2>
          </div>
          <p>
            Three Android products published on Google Play under voidsz, plus
            an ML-powered developer tool built to navigate legacy UI code.
          </p>
        </div>

        <div className="projectGrid">
          {projects.map((project) => (
            <article className={`projectCard ${project.tone}`} key={project.title}>
              <div className="projectVisual">
                <span className="projectNumber">{project.index}</span>
                <div className="appArtwork">
                  <span className="appHalo" />
                  {project.icon ? (
                    <img src={project.icon} alt={`${project.title} app icon`} />
                  ) : (
                    <div className="projectGlyph">
                      <strong>{project.mark}</strong>
                      <span>accuracy</span>
                    </div>
                  )}
                  <span className="playBadge">{project.badge}</span>
                </div>
              </div>
              <div className="projectBody">
                <div className="projectTopline">
                  <span>{project.category}</span>
                  <span>{project.storeUrl ? "Published app" : "Developer tool"}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="projectOutcome">
                  <span>↗</span> {project.outcome}
                </div>
                {project.storeUrl && project.linkLabel ? (
                  <a
                    className="storeLink"
                    href={project.storeUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.title} on Google Play`}
                  >
                    {project.linkLabel} <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section experienceSection" id="experience">
        <div className="sectionHeading">
          <div>
            <div className="sectionLabel">03 / Experience</div>
            <h2>Experience and foundation.</h2>
          </div>
          <p>
            Product ownership at Zomato / District, grounded in an
            interdisciplinary engineering education at IIT Ropar.
          </p>
        </div>

        <div className="timeline">
          <article>
            <div className="timelineMarker">2021</div>
            <div className="timelineBody">
              <span>July 2021 — Present</span>
              <h3>Android Developer — Zomato / District (Eternal)</h3>
              <p>
                Owning Android products end-to-end across two of India&apos;s
                largest consumer platforms, with a focus on speed, reliability,
                accessibility, and scalable product delivery.
              </p>
              <div className="impactGrid">
                <div><strong>1 sec</strong><span>faster menu loading</span></div>
                <div><strong>53M</strong><span>users protected</span></div>
                <div><strong>10M+</strong><span>District app users</span></div>
              </div>
              <ul className="timelineList">
                <li>Revamped Zomato&apos;s menu, search, and home page; delivered Highway, Gold, Referral, Everyday, and Intercity flows.</li>
                <li>Led vernacular and accessibility initiatives and implemented voice search wherever text input is supported.</li>
                <li>Improved menu loading by a full second by removing legacy code and redundant computations.</li>
                <li>Led District&apos;s Play flow from scratch, including the Partner App used by venue owners to manage bookings.</li>
                <li>Built the Greening India Field app with Compose Multiplatform for farmer surveyors supporting carbon-credit work.</li>
              </ul>
              <div className="experienceLinks">
                <a href="https://play.google.com/store/apps/details?id=com.application.zomato&hl=en_IN" target="_blank" rel="noreferrer">Zomato ↗</a>
                <a href="https://play.google.com/store/apps/details?id=com.application.zomato.district&hl=en_IN" target="_blank" rel="noreferrer">District ↗</a>
                <a href="https://play.google.com/store/apps/details?id=com.eternal.district.play.partner&hl=en_IN" target="_blank" rel="noreferrer">Play Partner ↗</a>
                <a href="https://play.google.com/store/apps/details?id=org.eternal.gi&hl=en_IN" target="_blank" rel="noreferrer">Greening India ↗</a>
              </div>
            </div>
            <div className="timelineMeta">Gurugram · India</div>
          </article>
          <article>
            <div className="timelineMarker">IIT</div>
            <div className="timelineBody">
              <span>2017 — 2021 · B.Tech (Hons.)</span>
              <h3>Indian Institute of Technology Ropar</h3>
              <p>
                Major in Chemical Engineering with a Minor in Computer Science
                and Engineering. Graduated with a CGPA of 8.6 and ranked second
                in the batch.
              </p>
            </div>
            <div className="timelineMeta">IIT Ropar · Punjab</div>
          </article>
        </div>
      </section>

      <section className="section stackSection" id="stack">
        <div className="sectionHeading">
          <div>
            <div className="sectionLabel">04 / Capabilities</div>
            <h2>Tools change. Good judgment compounds.</h2>
          </div>
          <p>
            Experienced in Python, Java, Kotlin, and C++, with working knowledge
            across JavaScript, Go, PHP, Android, Git, and React.
          </p>
        </div>

        <div className="capabilityGrid">
          {capabilities.map((item) => (
            <article key={item.title}>
              <span className="capNumber">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <div className="tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="languageStrip">
          <span className="capNumber">Languages</span>
          <div><strong>Native</strong><span>English · Hindi</span></div>
          <div><strong>Fluent</strong><span>Tamil</span></div>
          <div><strong>Beginner</strong><span>Spanish · German</span></div>
        </div>
      </section>

      <section className="contactSection" id="contact">
        <div className="contactGlow" />
        <div className="sectionLabel">05 / Contact</div>
        <p className="contactKicker">Have a problem worth solving?</p>
        <h2>Let&apos;s make something useful.</h2>
        <p className="contactCopy">
          I&apos;m always interested in thoughtful mobile products, hard technical
          problems, and conversations with people who care about craft.
        </p>
        <a className="emailLink" href="mailto:mcmillon12watson@gmail.com">
          mcmillon12watson@gmail.com <span aria-hidden="true">↗</span>
        </a>
        <div className="socialRow">
          <a href="https://www.linkedin.com/in/mcmillon-walton-0478ba190/" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>
          <a href="https://github.com/Mcmillon-W" target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
          <a href="#top">Back to top <span>↑</span></a>
        </div>
      </section>

      <footer>
        <div className="footerBrand">
          <span className="monogram small">MW</span>
          <span>Mcmillon Walton</span>
        </div>
        <p>Designed and built with intention.</p>
        <span>© 2026</span>
      </footer>
    </main>
  );
}
