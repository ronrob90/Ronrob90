type Source = { label: string; url: string };

type Note = {
  id: string;
  category: string;
  title: string;
  status: string;
  date: string;
  question: string;
  findings: string[];
  method: string;
  limits: string;
  sources: Source[];
};

const methodology = [
  "My research combines independent critical thinking, quantitative analysis, experimental testing, and evidence-based evaluation to investigate emerging financial, economic, and technological risks.",
  "I develop research hypotheses, evaluate competing explanations, challenge assumptions, and independently reproduce experiments and verify findings.",
  "Generative AI is incorporated into my research workflow to support information gathering, analytical development, experimental implementation, and technical documentation.",
  "Each study emphasizes methodological transparency, reproducibility, data integrity, and the objective evaluation of evidence.",
];
const disclaimer =
  "Research published on this website is independent, informational in nature, and does not constitute investment advice. Findings have not undergone formal academic peer review.";

const notes: Note[] = [
  {
    id: "too-strategic-to-fail",
    category: "Corporate governance / systemic risk",
    title: "Too Strategic to Fail",
    status: "Filing analysis / preliminary case study",
    date: "December 10, 2026",
    question:
      "Can the strategic importance of AI infrastructure create incentives to preserve operational continuity at the expense of corporate accountability?",
    findings: [
      "NVIDIA filed its delayed quarterly report on December 9. It identified material weaknesses in financial reporting and disclosure controls, including escalation and conflict-of-interest processes. The company said those weaknesses had not caused a misstatement of its reported financial statements.",
      "The December 3 Senate Banking Committee hearing examined export controls. On December 8, DOJ announced charges alleging diversion of NVIDIA-powered servers to China. Neither NVIDIA nor its CEO was charged in that announcement; the allegations are not findings of guilt.",
      "The November Federal Reserve financial stability report and Governor Barr's speech identify advanced-computing debt and circular financing as potential transmission channels. Corporate distress could affect customers, investment, collateral and lenders.",
      "Unlike globally systemic banks, semiconductor suppliers do not have an equivalent bank-specific capital and resolution framework. Strategic dependence is a hypothesis, not a formal designation or guarantee of support.",
      "The October 25 quarterly filing reports $118 billion in maximum gross guarantee exposure, with $105 billion attributable to SB Energy credit support. These are contingent maximums, not expected losses or current funded debt.",
      "Data-center sales represented 92.9% of quarterly revenue versus 89.8% a year earlier. Three disclosed direct customers represented 36% of quarterly revenue; two customers represented 35% of receivables. This identifies exposure concentrations, not a validated systemic-importance ranking.",
    ],
    method:
      "Completed first-pass filing analysis: divide data-center revenue by total revenue, sum disclosed major customer shares and divide SB Energy guarantees by total maximum gross guarantees. Inputs come from Notes 7, 10 and 13 of the quarterly filing. Future tests: benchmark-adjusted event returns, comparable enforcement timelines and a broader financing network.",
    limits:
      "The available evidence does not establish regulatory capture, government complicity, knowing wrongdoing by NVIDIA or a causal relationship between corporate governance and wider credit stress. Comparative and causal tests have not yet been completed.",
    sources: [
      {
        label: "SEC — NVIDIA quarterly report, December 9",
        url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm",
      },
      {
        label: "Senate Banking — December 3 oversight hearing",
        url: "https://www.banking.senate.gov/hearings/hearings-protecting-americas-ai-advantage-oversight-of-us-export-controls/",
      },
      {
        label: "DOJ — December 8 superseding indictment announcement",
        url: "https://www.justice.gov/opa/pr/three-defendants-charged-superseding-indictment-conspiring-divert-us-technology-china",
      },
      {
        label: "Federal Reserve — November financial stability report",
        url: "https://www.federalreserve.gov/publications/2026-november-financial-stability-report-near-term-risks-to-the-financial-system.htm",
      },
    ],
  },
  {
    id: "post-quantum",
    category: "Cybersecurity / financial stability",
    title: "Post-Quantum Cryptography and Financial Stability",
    status: "Measured experiment and repeat run",
    date: "Updated December 10, 2026",
    question:
      "Could accelerated cryptographic migration introduce operational friction, and could security anxiety create liquidity pressure without a confirmed breach?",
    findings: [
      "A local OpenSSL 3.5.5 component benchmark executed 24,000 signing and 24,000 verification operations across four algorithms. All valid verifications passed.",
      "ML-DSA-65 median round-mean signing latency was about 43.6 times ECDSA P-256 in this environment. Its mean signature size was 3,309 bytes versus about 71 bytes for ECDSA.",
      "Altered messages and incorrect keys were rejected in all 12 tests each; six legacy ECDSA-to-ML-DSA incompatibility tests rejected the signature as expected.",
      "In a separate synthetic bank stress model, a $100 billion deposit base, $15 billion cash buffer and $20 billion saleable assets discounted by 15% leave an $8 billion funding gap after 40% withdrawals and no emergency borrowing.",
      "Published central-bank research supports the plausibility of payment disruption and liquidity spillovers, while also documenting successful containment.",
      "On December 10, the AI-assisted benchmark was rerun on an Intel Xeon environment using OpenSSL 3.5.5. All 24,000 valid verifications and applicable negative checks again passed. Median signing latencies changed: ECDSA 36.334 µs, RSA 497.514 µs, ML-DSA-44 829.881 µs, and ML-DSA-65 1448.967 µs. The table documents the two AI-executed runs; my independent reproduction is not tabulated.",
    ],
    method:
      "Three rounds of 2,000 signs and 2,000 verifies per algorithm per round, using synthetic 256-byte messages. Median of round means includes context setup and teardown, excludes key generation. Verification repeats the last signature in each round. Separately, 54 deterministic liquidity scenarios vary withdrawals, asset discounts and borrowing.",
    limits:
      "Algorithms differ in security levels. Local latency is not production payment throughput. Liquidity scenarios are synthetic, omit inflows and capital requirements, and are not probability estimates. No bank run or practical cryptographic compromise was demonstrated. The preliminary benchmark code and the two tabulated runs were AI-generated and AI-executed. I independently reproduced the experiment and verified the findings; my separate timing data are not included.",
    sources: [
      {
        label: "NIST — approved post-quantum standards",
        url: "https://csrc.nist.gov/News/2024/postquantum-cryptography-fips-approved/",
      },
      {
        label: "BIS — Project Leap Phase 2",
        url: "https://www.bis.org/publications/project-leap-phase-2-quantum-proofing-payment-systems",
      },
      {
        label: "Federal Reserve — cyberattacks and financial stability",
        url: "https://www.federalreserve.gov/econres/feds/cyberattacks-and-financial-stability-evidence-from-a-natural-experiment.htm",
      },
      {
        label: "IMF — cyber threats and financial stability",
        url: "https://www.imf.org/en/blogs/articles/2024/04/09/rising-cyber-threats-pose-serious-concerns-for-financial-stability",
      },
    ],
  },
  {
    id: "ai-infrastructure-debt",
    category: "Corporate credit",
    title: "The Hidden Risks of the AI Infrastructure Debt Cycle",
    status: "Filing evidence / scenario analysis",
    date: "Updated December 21, 2026",
    question:
      "Could rising data-center debt and tighter refinancing conditions spread stress to banks, technology suppliers and employment?",
    findings: [
      "Governor Barr's November 16 speech identifies rapid debt growth, interconnected financing and complex obligations as possible financial stability risks.",
      "Discounted loan sales can reflect capital allocation or liquidity rather than borrower distress. Realized losses and covenant performance would provide stronger evidence.",
      "Illustrative debt-service coverage declines from 1.50x at $120 million cash flow and $80 million debt service to 0.75x at $75 million cash flow and $100 million debt service.",
      "Oracle case study (FY2027 Q2): Revenue rose 38% year over year to $22.1 billion and operating cash flow was positive $6.4 billion, but accelerated capital spending left quarterly free cash flow at negative $24.4 billion.",
      "Oracle signed $42 billion in new cloud infrastructure contracts, yet backlog fell $26 billion quarter over quarter to $638 billion. Management cited revenue recognition and contract removals following a new U.S. remote-access rule, and said replacement contracts made up the removed value by the December 14 call. Replacement bookings are not cash collected.",
      "Oracle disclosed an equipment-backed supplier facility of up to $15.7 billion, undrawn at November 30. That is a source of financing, not outstanding debt or an incremental amount to add to its broader vendor-financing plan.",
    ],
    method:
      "Proposed project-level panel of maturities, collateral, lenders, tenant quality and financing spreads; match comparable projects and distinguish debt from undrawn commitments and guarantees.",
    limits:
      "The Oracle case supports a funding-timing mechanism, not a conclusion about Oracle’s creditworthiness or systemic contagion. No post-earnings bond or CDS move is verified here. The coverage example is synthetic.",
    sources: [
      {
        label: "Federal Reserve — Governor Barr, November 16",
        url: "https://www.federalreserve.gov/newsevents/speech/barr20261116a.htm",
      },
      {
        label: "Federal Reserve — October FOMC minutes",
        url: "https://www.federalreserve.gov/monetarypolicy/fomcminutes20261028.htm",
      },
      {
        label: "SEC — Oracle Q2 FY2027 earnings release",
        url: "https://www.sec.gov/Archives/edgar/data/1341439/000119312526495937/orcl-ex99_1.htm",
      },
      {
        label: "Oracle — December 14 earnings call transcript (pp. 3, 11–12)",
        url: "https://s23.q4cdn.com/440135859/files/content_files/Oracle_Q2_FY2027_Transcript.pdf",
      },
      {
        label: "SEC — Oracle November 30 Form 10-Q",
        url: "https://www.sec.gov/Archives/edgar/data/1341439/000119312526497485/orcl-20261130.htm",
      },
    ],
  },
  {
    id: "labor-market",
    category: "Macroeconomics",
    title: "Is the US Labor Market Weaker Than Headline Data Suggests?",
    status: "Evidence review / proposed study",
    date: "Updated December 10, 2026",
    question:
      "Can headline unemployment and preliminary payroll estimates mask a slowing labor market?",
    findings: [
      "BLS reported November payrolls changed by minus 6,000; September and October were revised down by a combined 78,000.",
      "Unemployment was 4.0%, participation 61.8%, and the employment-population ratio 59.3%. Payroll and household surveys measure different concepts.",
      "Counterevidence: involuntary part-time employment fell by 384,000 and discouraged workers declined by 120,000 in November. One month of weak payrolls is not sufficient evidence of recession.",
    ],
    method:
      "Use point-in-time payroll vintages, claims, hours, temporary employment and participation to test whether revision patterns improve out-of-sample recession forecasts.",
    limits:
      "The historical revision study has not been performed. Aggregate participation changes do not identify individual worker transitions or prove deliberate data manipulation.",
    sources: [
      {
        label: "BLS — November employment situation, December 4",
        url: "https://www.bls.gov/news.release/archives/empsit_12042026.htm",
      },
      { label: "ALFRED — real-time economic data", url: "https://alfred.stlouisfed.org/" },
      { label: "BLS — Current Employment Statistics", url: "https://www.bls.gov/ces/" },
    ],
  },
  {
    id: "bitcoin-capitulation",
    category: "Digital asset research",
    title: "Bitcoin Capitulation: Temporary Bottom or Structural Decline?",
    status: "Evidence review / proposed event study",
    date: "December 3, 2026",
    question:
      "Does extreme forced selling reliably mark a durable bottom when demand and security risks remain unresolved?",
    findings: [
      "December 3 reporting documented a sharp Bitcoin decline and more than $2 billion in crypto liquidations amid cryptographic-security concerns.",
      "Forced liquidations may exhaust short-term selling without resolving macroeconomic, demand or security vulnerabilities. An oversold reading alone does not prove a reversal.",
      "A durable bottom is an empirical question: one proposed definition is no lower daily close over the next 30 days.",
    ],
    method:
      "Pre-register liquidation events relative to trailing 90-day distributions, normalize by open interest, and measure 1-, 7-, 30- and 90-day forward returns and drawdowns against matched control days.",
    limits:
      "The event study is not completed. Liquidation coverage differs by venue; contemporaneous news does not establish causation. No trading edge is claimed.",
    sources: [
      {
        label: "The Block — December 3 liquidation reporting",
        url: "https://www.theblock.co/news/markets/2026-12-03-bitcoin-plunges-15-amid-renewed-cryptography-warnings-as-liquidations-top-2-billion-449627",
      },
      { label: "Farside Investors — Bitcoin ETF flows", url: "https://farside.co.uk/btc/" },
      {
        label: "FRED — Coinbase Bitcoin price series",
        url: "https://fred.stlouisfed.org/series/CBBTCUSD",
      },
    ],
  },
  {
    id: "macro-outlook",
    category: "Cross-asset research",
    title: "2027 US Economic Outlook and Cross-Asset Forecast",
    status: "Conditional outlook",
    date: "Updated December 10, 2026",
    question:
      "How might credit stress, slower hiring and persistent inflation interact with technology equities and digital assets?",
    findings: [
      "On December 9, the Federal Reserve raised its target range by 25 basis points to 4.00–4.25%. Higher financing costs could challenge leveraged borrowers.",
      "Monitoring high-yield spreads by rating, loan standards, GDP, payroll revisions and household delinquencies can help distinguish localized stress from broader deterioration.",
      "The countercase is resilient growth, improving inflation, stable employment and normalization in credit spreads. Weakness in a single market is not sufficient to establish recession.",
    ],
    method:
      "Maintain dated data vintages, a forecast ledger and base, adverse and recovery scenarios. Test each signal against later outcomes rather than revising historical forecasts.",
    limits:
      "Scenarios are discretionary and not calibrated probabilities. This note does not claim predictive accuracy or recommend a trade.",
    sources: [
      {
        label: "Federal Reserve — December 9 FOMC statement",
        url: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm",
      },
      {
        label: "FRED — CCC and lower credit spreads",
        url: "https://fred.stlouisfed.org/series/BAMLH0A3HYC",
      },
      {
        label: "FRED — broad high-yield spread",
        url: "https://fred.stlouisfed.org/series/BAMLH0A0HYM2",
      },
      {
        label: "Atlanta Fed — GDPNow vintages",
        url: "https://www.atlantafed.org/research-and-data/data/gdpnow/current-and-past-gdpnow-commentaries",
      },
    ],
  },
  {
    id: "forecast-validation",
    category: "Model risk / financial technology",
    title: "Evaluating AI-Generated Financial Forecasts for Bias and Accuracy",
    status: "Proposed validation protocol",
    date: "December 3, 2026",
    question:
      "Does a forecasting model independently predict outcomes, or simply reproduce market-implied probabilities?",
    findings: [
      "The read-only Kalshi BRTI monitor illustrates the importance of contract identity, freshness checks and settlement-specific arithmetic.",
      "For exactly 60 equally weighted samples and threshold K, after n observed samples with sum S, the remaining average required to reach K is (60K − S) / (60 − n). Contract rules and official outcomes control.",
      "In a two-observation synthetic example, Brier loss was 0.26 for a market benchmark and 0.34 for the model. Higher confidence alone does not demonstrate skill.",
    ],
    method:
      "Compare quote-free, quote-aware and market-implied baselines on chronological holdouts. Preserve revisions and abstentions; assess calibration, Brier score, log loss and block-bootstrap uncertainty.",
    limits:
      "No out-of-sample backtest or profitability result is claimed. The worked example is synthetic. Regulatory guidance is conceptual context rather than a compliance claim.",
    sources: [
      {
        label: "Kalshi — crypto market settlement definitions",
        url: "https://help.kalshi.com/en/articles/13823838-crypto-markets",
      },
      {
        label: "Federal Reserve — SR 26-2 model risk guidance",
        url: "https://www.federalreserve.gov/supervisionreg/srletters/SR2602.htm",
      },
      {
        label: "Kalshi BRTI monitor source",
        url: "https://github.com/ronrob90/Ronrob90/tree/main/projects/kalshi-brti-monitor",
      },
    ],
  },
];

const measurements = [
  ["ECDSA P-256", "22.119", "63.337", "70.986"],
  ["RSA-2048", "259.021", "18.794", "256"],
  ["ML-DSA-44", "607.451", "118.076", "2420"],
  ["ML-DSA-65", "964.619", "179.920", "3309"],
];

function downloadNote(note: Note) {
  const body = [
    note.title,
    "Ronald Roberts | " + note.date + " | " + note.status,
    "",
    "Research question: " + note.question,
    "",
    "Findings",
    ...note.findings.map((finding) => "- " + finding),
    "",
    ...(note.id === "post-quantum"
      ? [
          "Benchmark: algorithm / sign us / verify us / signature bytes",
          ...measurements.map((row) => row.join(" / ")),
          "",
        ]
      : []),
    "Method: " + note.method,
    "Limitations: " + note.limits,
    "",
    ...methodology,
    disclaimer,
    "",
    "Sources",
    ...note.sources.map((source) => source.label + ": " + source.url),
  ].join("\n");
  const href = URL.createObjectURL(new Blob([body], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = href;
  link.download = note.id + ".txt";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(href), 1000);
}

function ResearchCard({ note }: { note: Note }) {
  return (
    <article className="card project-card research-card" id={note.id}>
      <p className="eyebrow">{note.category}</p>
      <h3 className="cardTitle">{note.title}</h3>
      <p className="cardText">{note.question}</p>
      <p className="research-meta">
        {note.date} · {note.status}
      </p>
      <div className="research-actions">
        <a className="btn" href={`/research/${note.id}.html`}>
          Read report
        </a>
        <a className="btn" href={`/research/${note.id}.pdf`} download>
          PDF download
        </a>
      </div>
      <details className="case-study">
        <summary>Read findings and methodology</summary>
        <h4>Key findings</h4>
        <ul>
          {note.findings.map((finding) => (
            <li key={finding}>{finding}</li>
          ))}
        </ul>
        {note.id === "post-quantum" && (
          <>
            <h4>Measured signature benchmark</h4>
            <div style={{ overflowX: "auto" }}>
              <table>
                <caption>
                  Median round-mean latencies in microseconds; mean signature size in bytes.
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Algorithm</th>
                    <th scope="col">Sign (µs)</th>
                    <th scope="col">Verify (µs)</th>
                    <th scope="col">Bytes</th>
                  </tr>
                </thead>
                <tbody>
                  {measurements.map((row) => (
                    <tr key={row[0]}>
                      <th scope="row">{row[0]}</th>
                      {row.slice(1).map((value, index) => (
                        <td key={index}>{value}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
        {note.id === "too-strategic-to-fail" && (
          <>
            <h4>Quantitative exposure exhibit</h4>
            <p>Quarter ended October 25, 2026 · Source: Form 10-Q, Notes 7, 10 and 13.</p>
            <div className="table-scroll">
              <table className="research-table">
                <thead>
                  <tr>
                    <th scope="col">Exposure metric</th>
                    <th scope="col">Calculated result</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Data-center revenue share</th>
                    <td>92.9%</td>
                  </tr>
                  <tr>
                    <th scope="row">Prior-year data-center revenue share</th>
                    <td>89.8%</td>
                  </tr>
                  <tr>
                    <th scope="row">Disclosed major direct customer revenue share</th>
                    <td>36%</td>
                  </tr>
                  <tr>
                    <th scope="row">Maximum gross guarantee exposure</th>
                    <td>$118B</td>
                  </tr>
                  <tr>
                    <th scope="row">SB Energy share of gross guarantees</th>
                    <td>89.0%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>Guarantees are conditional and must not be interpreted as realized losses.</p>
            <div className="linksRow project-links">
              <a href="/research/nvidia-exposures.csv" download>
                Download filing inputs (.csv)
              </a>
              <a href="/research/reproduce.mjs" download>
                Reproduce calculations (Node.js)
              </a>
            </div>
          </>
        )}
        {note.id === "post-quantum" && (
          <>
            <h4>Signing latency comparison</h4>
            <div className="research-bars" aria-label="Signing latency in microseconds">
              {measurements.map((row) => (
                <div key={row[0]}>
                  <div className="research-bar-label">
                    <span>{row[0]}</span>
                    <span>{row[1]} µs</span>
                  </div>
                  <div className="research-bar-track" aria-hidden="true">
                    <div style={{ width: `${(Number(row[1]) / 964.619) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <p>Local measurements at differing security levels; not payment-system throughput.</p>
            <div className="linksRow project-links">
              <a href="/research/benchmark-summary.csv" download>
                Download original benchmark summary (.csv)
              </a>
              <a href="/research/benchmark-rerun.csv" download>
                Download repeat-run data (.csv)
              </a>
              <a href="/research/pqc-methodology.html">
                Original source and replication instructions
              </a>
              <a href="/research/reproduce.mjs" download>
                Reproduce illustrative liquidity calculations
              </a>
            </div>
          </>
        )}
        <h4>Research method</h4>
        <p>{note.method}</p>
        <h4>Limitations</h4>
        <p>{note.limits}</p>
        <h4>Sources</h4>
        <ul>
          {note.sources.map((source) => (
            <li key={source.url}>
              <a className="text-link" href={source.url}>
                {source.label} ↗
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="btn"
          style={{ color: "inherit", cursor: "pointer" }}
          onClick={() => downloadNote(note)}
        >
          Download research note (.txt)
        </button>
      </details>
    </article>
  );
}

export function ResearchSection() {
  return (
    <section id="research" className="section" aria-labelledby="research-heading">
      <div className="sectionHead">
        <p className="eyebrow">Independent research</p>
        <h2 id="research-heading">Research &amp; Financial Intelligence</h2>
        <p className="muted">
          Exploring macroeconomic trends, financial stability, emerging technology and model risk.
          Each note distinguishes observed evidence, experimental results and proposed tests.
        </p>
      </div>
      <div className="ctaRow">
        <a className="btn" href="/research/research-dashboard.html">
          Financial intelligence dashboard
        </a>
        <a className="btn" href="/research/forecast-ledger.html">
          Forecast ledger
        </a>
      </div>
      <h3 className="section-subtitle">Featured evidence and research</h3>
      <div className="grid research-grid">
        <ResearchCard note={notes[1]} />
        <ResearchCard note={notes[0]} />
      </div>
      <h3 className="section-subtitle">Research agenda and evidence reviews</h3>
      <div className="grid research-grid">
        {notes.slice(2).map((note) => (
          <ResearchCard key={note.id} note={note} />
        ))}
      </div>
      <details className="card case-study contribution">
        <summary>Research Approach &amp; Methodology</summary>
        <div className="methodology-copy">
          {methodology.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </details>
      <section className="section" id="research-updates" aria-labelledby="updates-heading">
        <h2 id="updates-heading">Market Intelligence &amp; Research Updates</h2>
        <div className="grid">
          <article className="card">
            <p className="eyebrow">December 9, 2026 · Monetary policy</p>
            <h3 className="cardTitle">Fed raises policy rate by 25 basis points</h3>
            <p className="cardText">
              The new range is 4.00–4.25%. This warrants monitoring refinancing risk and labor
              demand, not assuming a recession.
            </p>
            <a
              className="text-link"
              href="https://www.federalreserve.gov/monetarypolicy/fomcpresconf20261209.htm"
            >
              FOMC materials ↗
            </a>
          </article>
          <article className="card">
            <p className="eyebrow">December 9, 2026 · Governance</p>
            <h3 className="cardTitle">NVIDIA files delayed quarterly report</h3>
            <p className="cardText">
              Material weaknesses remain disclosed. Management reports no resulting financial
              statement misstatement. The filing provides a new basis for monitoring remediation.
            </p>
            <a
              className="text-link"
              href="https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm"
            >
              SEC filing ↗
            </a>
          </article>
          <article className="card">
            <p className="eyebrow">December 4, 2026 · Employment</p>
            <h3 className="cardTitle">Payroll revisions warrant scrutiny</h3>
            <p className="cardText">
              November payrolls were essentially unchanged and prior estimates were revised lower.
              Improvement in several household indicators provides important counterevidence.
            </p>
            <a
              className="text-link"
              href="https://www.bls.gov/news.release/archives/empsit_12042026.htm"
            >
              BLS release ↗
            </a>
          </article>
          <article className="card">
            <p className="eyebrow">December 3, 2026 · Experiment</p>
            <h3 className="cardTitle">Post-quantum benchmark</h3>
            <p className="cardText">
              Component-level signing and verification measurements are available above, with
              explicit methodological limitations.
            </p>
            <a className="text-link" href="#post-quantum">
              Read benchmark findings →
            </a>
          </article>
        </div>
      </section>
    </section>
  );
}
