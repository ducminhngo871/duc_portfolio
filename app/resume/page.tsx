import type { Metadata } from "next";
import { certifications, experience, profile, resumeLinks, teaching } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Resume | Duc (Daniel) Ngo",
  description:
    "Resume for Duc (Daniel) Ngo, Data Scientist in product and business analytics.",
};

const projects = [
  {
    title: "Quantitative Investment & Stock Selection",
    team: "Team of 2",
    bullets: [
      "Built a dynamic asset-allocation framework for US equities, gold and crypto using rolling weekly and monthly correlations, delivering weekly portfolio weights and trend signals by email.",
      "Constructed a fundamental research pipeline for Vietnamese-listed companies from quarterly and annual financial statements, ranking candidates and flagging unusual patterns.",
    ],
  },
  {
    title: "Stock Price Prediction",
    team: "",
    bullets: [
      "Built an end-to-end forecasting project combining Kaggle S&P 500 data (2013–2018) with live yfinance data, and caught a stock-split adjustment error at the point where the two sources join.",
      "Benchmarked naive, Ridge, random forest and ARIMA models on a chronological train/test split to prevent leakage, with an interactive Streamlit app and automated data-integrity tests.",
    ],
  },
  {
    title: "Soccer Spatial Analysis",
    team: "Team of 3",
    bullets: [
      "Modeled spatial passing patterns across the top 5 European leagues with linear mixed-effects and global-slope models on 2018 Wyscout event data.",
      "Produced 100+ animated match visualizations of passing tendencies, key passes, assists and positional zones.",
    ],
  },
  {
    title: "Stock Picking with Machine Learning",
    team: "Team of 3",
    bullets: [
      "Engineered an ensemble stock-selection model (Lasso, Random Forest, Stacking) whose top 20 picks returned 47.35% in 2021, compared with 29.19% for the S&P 500.",
      "Assembled a 1999–2021 dataset of S&P 500 fundamentals, automating large-scale data collection with Selenium, BeautifulSoup and multiprocessing.",
    ],
  },
];

const skills = {
  "Data Science & ML": "Python, SQL, R, Pandas, Scikit-learn, XGBoost, CatBoost, LLMs, NLP, time-series forecasting, segmentation",
  "Statistics & Modeling": "Bayesian modeling, mixed-effects models, price elasticity, ensemble methods",
  "Product & BI": "Looker, LookML, Tableau, Power BI, event tracking, product analytics, financial analytics",
  "Cloud & Tools": "GCP BigQuery, Azure Databricks, Streamlit, Selenium, BeautifulSoup, PyMuPDF, PaddleOCR",
  Certifications: certifications.join(", "),
};

const RESUME_DRIVE_FOLDER =
  "https://drive.google.com/drive/folders/19AXPcVM8b1pyYCRckwlrnlWafOgEk21E?usp=drive_link";

export default function ResumePage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      {/* Page header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-text mb-2">
            Resume
          </h1>
          <p className="text-muted">
            {profile.role}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 self-start">
          <a
            href={resumeLinks.download}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-accent-dark transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M8 1v9M5 7l3 3 3-3M2 12v1a1 1 0 001 1h10a1 1 0 001-1v-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Download PDF
          </a>
          <a
            href={resumeLinks.view}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-sm text-accent hover:underline"
          >
            Preview on Drive →
          </a>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        {/* Main resume */}
        <div className="md:col-span-2 space-y-12">
          {/* Work and teaching */}
          {[
            { heading: "Work Experience", items: experience },
            { heading: "Teaching & Mentorship", items: teaching },
          ].map((group) => (
            <section key={group.heading}>
            <h2 className="text-xs font-semibold text-muted uppercase tracking-widest mb-6 pb-2 border-b border-border">
              {group.heading}
            </h2>
            <div className="space-y-10">
              {group.items.map((job) => (
                <div key={job.company}>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1 mb-3">
                    <div>
                      <p className="font-semibold text-text">{job.role}</p>
                      <p className="text-accent text-sm font-medium">{job.company}</p>
                      <p className="text-xs text-muted">{job.location}</p>
                    </div>
                    <span className="text-xs text-muted shrink-0 md:text-right">
                      {job.period}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {job.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-text leading-relaxed">
                        <span className="text-accent mt-1 shrink-0">·</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
          ))}

          {/* Projects */}
          <section>
            <h2 className="text-xs font-semibold text-muted uppercase tracking-widest mb-6 pb-2 border-b border-border">
              Projects
            </h2>
            <div className="space-y-8">
              {projects.map((proj) => (
                <div key={proj.title}>
                  <div className="flex items-baseline gap-2 mb-2">
                    <p className="font-semibold text-text">{proj.title}</p>
                    <span className="text-xs text-muted">{proj.team}</span>
                  </div>
                  <ul className="space-y-2">
                    {proj.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-text leading-relaxed">
                        <span className="text-accent mt-1 shrink-0">·</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-8">
          {/* Contact */}
          <div>
            <h2 className="text-xs font-semibold text-muted uppercase tracking-widest mb-4 pb-2 border-b border-border">
              Contact
            </h2>
            <ul className="space-y-2 text-sm text-text">
              <li>
                <a href="mailto:ducminhngo871@gmail.com" className="hover:text-accent transition-colors">
                  ducminhngo871@gmail.com
                </a>
              </li>
              <li>
                <a href="https://linkedin.com/in/duc-minh-ngo/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                  linkedin.com/in/duc-minh-ngo
                </a>
              </li>
              <li>
                <span className="text-muted">(+84) 812-458-898</span>
              </li>
            </ul>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-semibold text-muted uppercase tracking-widest mb-4 pb-2 border-b border-border">
              Education
            </h2>
            <p className="font-semibold text-text text-sm">Georgia Institute of Technology</p>
            <p className="text-xs text-accent">M.S. in Analytics (OMSA)</p>
            <p className="text-xs text-muted mb-4">2026 – 2029 (expected)</p>
            <p className="font-semibold text-text text-sm">Macalester College</p>
            <p className="text-xs text-accent">Data Science, CS Minor</p>
            <p className="text-xs text-muted">2018 – 2022 · GPA 3.9, Magna Cum Laude</p>
            <ul className="mt-3 space-y-1 text-xs text-muted">
              <li>Best In-Show & Best Insight, 2022 DataFest</li>
              <li>#1 May 2021 Kaggle Tabular Playground</li>
            </ul>
          </div>

          {/* Skills */}
          <div>
            <h2 className="text-xs font-semibold text-muted uppercase tracking-widest mb-4 pb-2 border-b border-border">
              Skills
            </h2>
            <div className="space-y-4">
              {Object.entries(skills).map(([label, value]) => (
                <div key={label}>
                  <p className="text-xs font-medium text-muted mb-1">{label}</p>
                  <p className="text-xs text-text leading-relaxed">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Download CTA again */}
          <div className="p-5 rounded-xl bg-bg border border-accent/20">
            <p className="text-sm text-accent font-medium mb-3">
              Want the full PDF?
            </p>
            <div className="flex flex-col gap-2">
              <a
                href={resumeLinks.download}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 text-sm bg-accent text-white px-4 py-2 rounded-lg hover:bg-accent-dark transition-colors"
              >
                Download resume
              </a>
              <a
                href={RESUME_DRIVE_FOLDER}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-accent hover:underline text-center"
              >
                Browse the resume folder →
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
