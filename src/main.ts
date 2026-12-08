import "./style.css";

const LINKEDIN = "https://www.linkedin.com/in/youssef-elsheikh25/";
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2400&q=80";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <div class="site">
    <header class="hero">
      <div class="hero__media" aria-hidden="true">
        <img
          src="${HERO_IMAGE}"
          alt=""
          width="2400"
          height="1600"
          fetchpriority="high"
        />
      </div>
      <div class="hero__shade" aria-hidden="true"></div>
      <div class="hero__inner">
        <h1 class="hero__brand">Youssef Elsheikh</h1>
        <p class="hero__headline">Business development that opens the right doors.</p>
        <p class="hero__lede">
          Consultative selling and B2B growth at KF Agency in New Cairo —
          pairing analytical rigor with partnerships that move.
        </p>
        <div class="hero__actions">
          <a class="btn btn--primary" href="${LINKEDIN}" target="_blank" rel="noopener noreferrer">
            Connect on LinkedIn
          </a>
          <a class="btn btn--ghost" href="#about">About Youssef</a>
        </div>
      </div>
    </header>

    <main>
      <section class="section" id="about" aria-labelledby="about-title">
        <h2 class="section__title" id="about-title">About</h2>
        <p class="section__copy">
          Youssef is a Business Development Specialist at KF Agency, an advertising
          partner that helps companies set goals and reach them through digital
          marketing. He works through consultative selling, B2B sales, and strategic
          planning — building connections that turn into durable growth.
        </p>
        <p class="section__copy">
          A B.Sc. in Biology from Tanta University sharpened the analytical habits
          he brings to complex commercial conversations: listen closely, map the
          problem, then design a path that sticks.
        </p>
      </section>

      <section class="section" id="path" aria-labelledby="path-title">
        <h2 class="section__title" id="path-title">Path</h2>
        <div class="path">
          <article>
            <p class="path__label">Now</p>
            <h3 class="path__role">Business Development Specialist</h3>
            <p class="path__meta">KF Agency · New Cairo, Egypt · Jan 2026 – Present</p>
            <p class="path__detail">
              Driving agency growth with consultative B2B outreach, strategic planning,
              and partnership work across digital marketing engagements.
            </p>
          </article>
          <article>
            <p class="path__label">Education</p>
            <h3 class="path__role">B.Sc. Biology</h3>
            <p class="path__meta">Tanta University · 2021 – 2025</p>
            <p class="path__detail">
              Biological sciences foundation that fuels structured thinking and
              clear problem-solving in commercial settings.
            </p>
          </article>
        </div>
      </section>
    </main>

    <footer class="footer">
      <span>Youssef Elsheikh · Egypt</span>
      <a href="${LINKEDIN}" target="_blank" rel="noopener noreferrer">linkedin.com/in/youssef-elsheikh25</a>
    </footer>
  </div>
`;
