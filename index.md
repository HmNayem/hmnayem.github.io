---
layout: default
title: Home
description: HM Nayem is a statistician and data scientist researching regularized estimation, count-data models, and transportation safety.
---

<div class="home-page">
  <section class="hero">
    <div class="hero-copy">
      <p class="eyebrow">Researcher · Statistician · Data Scientist</p>
      <h1>HM <span>Nayem</span></h1>
      <p class="hero-role">Turning complex data into clearer decisions.</p>
      <p class="hero-description">I develop statistical methods and machine-learning models for challenging data—from multicollinearity and zero-inflated counts to transportation safety and high-dimensional prediction. I’m a PhD candidate in Applied Mathematics (Statistics) at Florida International University.</p>
      <div class="hero-actions">
        <a class="button button-primary" href="{{ '/publications/' | relative_url }}">Explore my research <span aria-hidden="true">→</span></a>
        <a class="button" href="https://github.com/Nayem-Stat/portfolio/blob/main/README.md" target="_blank" rel="noreferrer">View my CV <span aria-hidden="true">↗</span></a>
      </div>
      <p class="hero-location">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"></path><circle cx="12" cy="10" r="2.2"></circle></svg>
        Miami, Florida · Florida International University
      </p>
    </div>
    <div class="hero-art" aria-label="Illustration of a statistical trend line">
      <div class="orbit"></div>
      <div class="chart-card">
        <div class="chart-card-top"><strong>Research in motion</strong><span>DATA → INSIGHT</span></div>
        <svg viewBox="0 0 340 190" role="img" aria-label="A rising trend line over a statistical chart">
          <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#75e0c1" stop-opacity=".25"></stop><stop offset="1" stop-color="#75e0c1" stop-opacity="0"></stop></linearGradient></defs>
          <path class="chart-grid" d="M15 35H325M15 80H325M15 125H325M15 170H325"></path>
          <path class="chart-fill" d="M15 150C45 138 48 128 75 132S113 112 139 121 173 91 199 99 235 59 258 72 292 36 325 31V175H15Z"></path>
          <path class="chart-line" d="M15 150C45 138 48 128 75 132S113 112 139 121 173 91 199 99 235 59 258 72 292 36 325 31"></path>
          <circle class="chart-dot" cx="258" cy="72" r="6"></circle>
        </svg>
        <div class="chart-label">Methodology · Modeling · Meaning</div>
      </div>
      <div class="floating-note"><strong>Evidence-led</strong><span>Reproducible research, real-world impact</span></div>
    </div>
  </section>

  <section class="stats-strip reveal" aria-label="Portfolio highlights">
    <div class="stat"><span class="stat-value">17</span><span class="stat-label">Publications</span></div>
    <div class="stat"><span class="stat-value">23</span><span class="stat-label">Presentations</span></div>
    <div class="stat"><span class="stat-value">10</span><span class="stat-label">Funded projects</span></div>
    <div class="stat"><span class="stat-value">7</span><span class="stat-label">Open research repositories</span></div>
  </section>

  <section class="section reveal" id="research">
    <div class="section-heading">
      <div><p class="eyebrow">What I work on</p><h2>Research with a practical edge.</h2><p>Statistical foundations, careful evaluation, and applications that help answer important questions.</p></div>
      <a class="text-link" href="{{ '/about/' | relative_url }}">More about me <span aria-hidden="true">→</span></a>
    </div>
    <div class="research-grid">
      <article class="research-card"><span class="card-icon" aria-hidden="true">ƒ</span><h3>Statistical methodology</h3><p>Regularization and shrinkage estimators, multicollinearity, simulation studies, and reliable statistical inference.</p></article>
      <article class="research-card"><span class="card-icon" aria-hidden="true">↗</span><h3>Count-data models</h3><p>Poisson, negative binomial, hurdle, and zero-inflated models for overdispersed and zero-heavy data.</p></article>
      <article class="research-card"><span class="card-icon" aria-hidden="true">⌁</span><h3>Applied data science</h3><p>Machine learning and explainable AI for transportation safety, high-dimensional prediction, and funded research.</p></article>
    </div>
  </section>

  <section class="section reveal" id="selected-work">
    <div class="section-heading">
      <div><p class="eyebrow">Selected work</p><h2>Recent publications</h2><p>A few examples from my work in statistical modeling and transportation research.</p></div>
      <a class="text-link" href="{{ '/publications/' | relative_url }}">Browse all 17 publications <span aria-hidden="true">→</span></a>
    </div>
    <div class="feature-grid">
      <article class="feature-card">
        <span class="feature-meta">2026 · Count-data modeling</span>
        <h3>A novel Ridge-Hurdle Poisson model for addressing multicollinearity in zero-inflated count data</h3>
        <p><em>Communications in Statistics – Simulation and Computation</em></p>
        <div class="card-links"><a href="https://doi.org/10.1080/03610918.2025.2610985" target="_blank" rel="noreferrer">Read paper ↗</a><a href="{{ '/papers/2026_1_Ridge-Hurdle_Poisson_Model.pdf' | relative_url }}">PDF ↓</a><a href="https://github.com/Nayem-Stat/Ridge-Hurdle-Poisson" target="_blank" rel="noreferrer">Code ↗</a></div>
      </article>
      <article class="feature-card">
        <span class="feature-meta">2025 · Regularized regression</span>
        <h3>Evaluating estimator performance under multicollinearity: A trade-off between MSE and accuracy</h3>
        <p><em>Stats</em>, 8(2), 45</p>
        <div class="card-links"><a href="https://doi.org/10.3390/stats8020045" target="_blank" rel="noreferrer">Read paper ↗</a><a href="{{ '/papers/2025_1_Estimator_Performance_Multicollinearity.pdf' | relative_url }}">PDF ↓</a><a href="https://github.com/Nayem-Stat/Binary-Ridge-MSE-Accuracy" target="_blank" rel="noreferrer">Code ↗</a></div>
      </article>
      <article class="feature-card">
        <span class="feature-meta">2026 · Applied transportation research</span>
        <h3>Predicting injury severity of work zone crashes along Florida freeways</h3>
        <p><em>Transportation Research Record</em>, 2680(1), 550–567</p>
        <div class="card-links"><a href="{{ '/papers/2026_3_Work_Zone_Injury_Severity.pdf' | relative_url }}">Read paper PDF ↓</a><a href="{{ '/projects/' | relative_url }}">Related projects →</a></div>
      </article>
    </div>
  </section>

  <section class="work-band reveal">
    <div><p class="eyebrow">Beyond the journal</p><h2>Sharing research, one conversation at a time.</h2><p>23 presentations at national and international meetings, including JSM, TRB, SDSS, QPRC, and MCA.</p></div>
    <a class="button button-primary" href="{{ '/presentations/' | relative_url }}">Explore presentations <span aria-hidden="true">→</span></a>
  </section>

  <section class="section reveal" id="projects">
    <div class="section-heading">
      <div><p class="eyebrow">Applied research</p><h2>Projects that connect methods to impact.</h2><p>Research collaborations spanning transportation safety, public health, and international development.</p></div>
      <a class="text-link" href="{{ '/projects/' | relative_url }}">See all projects <span aria-hidden="true">→</span></a>
    </div>
    <div class="project-grid">
      <article class="project-card"><span class="feature-meta">Transportation · FDOT</span><h3>Work zone safety</h3><p>Developing methods to reduce crashes and increase driver compliance in work zones.</p></article>
      <article class="project-card"><span class="feature-meta">Human factors · FDOT</span><h3>Managed lane behavior</h3><p>Using data and modeling to better understand driver behavior on managed lane facilities.</p></article>
      <article class="project-card"><span class="feature-meta">Open science · GitHub</span><h3>Reproducible methods</h3><p>Code and data repositories that make published statistical research easier to explore and build on.</p></article>
    </div>
  </section>

  <section class="connect-panel reveal">
    <div><p class="eyebrow">Let’s connect</p><h2>Have a research question or idea?</h2><p>I’m always glad to connect with collaborators, students, and fellow data enthusiasts.</p></div>
    <a class="button button-primary" href="mailto:hnayem@fiu.edu">Get in touch <span aria-hidden="true">↗</span></a>
  </section>
</div>
