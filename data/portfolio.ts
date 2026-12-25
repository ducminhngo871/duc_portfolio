// Single source of truth for portfolio content.
// Every page, style and layout reads from here, so edit text once.

import type { ProjectCard } from "@/components/ProjectsList";
import type { EduPhoto } from "@/components/EducationPhotos";

export type CaseStudy = {
  id: string;
  title: string;
  subtitle: string;
  company: string;
  period: string;
  context: string;
  role: string;
  approach: string;
  impact: string;
  tools: string[];
  metrics: string[];
  image?: string;
  imageAlt?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "torilab-bi-dashboards",
    title: "Building BI Dashboards and LookML Models on GCP",
    subtitle: "Reduced report preparation time by 80% through Looker and SQL automation.",
    company: "TORILAB",
    period: "March 2025 – Present",
    context:
      "Business teams across Soulriza, AI Avatar, and Twomi needed faster, more reliable reporting on marketing, revenue, and product performance. Reporting was slow, manual, and inconsistent, making it hard for stakeholders to trust the data or act quickly.",
    role:
      "I led the development of 50+ Looker dashboards and LookML models on GCP, designed the semantic data model, wrote complex SQL queries, and built Python scripts to automate core BI workflows across all three products.",
    approach:
      "I audited existing reporting workflows to find the biggest time sinks, then modeled data in LookML to create a reusable, consistent semantic layer. Python automation handled repetitive data transformation and delivery tasks.",
    impact:
      "Report preparation time dropped by 80%. Business and product teams now access self-serve dashboards instead of waiting for manual reports. The LookML semantic layer ensures consistent metric definitions across all dashboards.",
    tools: ["Looker", "LookML", "GCP", "SQL", "Python", "BigQuery"],
    metrics: ["50+ dashboards", "80% time reduction", "Self-serve reporting"],
  },
  {
    id: "torilab-business-reporting",
    title: "Bi-Weekly Business Reporting that Launched a New Product",
    subtitle:
      "Discovered the AI Companion and personalization trend that led to the creation and launch of Twomi.",
    company: "TORILAB",
    period: "March 2025 – Present",
    context:
      "Senior stakeholders needed clear, recurring visibility into marketing performance, revenue, product growth, and competitive AI market trends, all in one place, presented bi-weekly. No structured framework existed for this.",
    role:
      "I created and owned the bi-weekly business reporting cycle, including data preparation, market trend analysis, visualization, and direct presentation to C-suite and senior stakeholders.",
    approach:
      "I connected marketing spend data, product engagement metrics, and revenue figures into a unified reporting framework. Each report told a clear story: what changed, why, and what to do next. I layered in competitive AI market analysis to identify emerging product opportunities.",
    impact:
      "The recurring reporting cadence contributed to a 15% uplift in marketing ROI and a 50% increase in Daily Active Users. Through the bi-weekly reports, I identified the emerging AI Companion and personalization trend, a discovery that directly informed the decision to create and launch Twomi.",
    tools: ["Looker", "SQL", "Python", "GCP", "Business Reporting", "Market Analysis"],
    metrics: ["15% marketing ROI uplift", "50% DAU increase", "Led to Twomi launch"],
  },
  {
    id: "torilab-event-tracking",
    title: "Designing Event Tracking for 60+ Product Features",
    subtitle:
      "Improved feature-adoption visibility by 40% across Soulriza, AI Avatar, and Twomi.",
    company: "TORILAB",
    period: "March 2025 – Present",
    context:
      "Product and engineering teams had limited visibility into which features users were actually adopting across all three products. Without tracking, it was impossible to measure feature impact or prioritize roadmap decisions.",
    role:
      "I championed end-to-end event tracking across 60+ product features, from defining key metrics with the design team through to aligning development instrumentation and validating data flowing into LookML dashboards.",
    approach:
      "I created a tracking taxonomy, aligned with design and engineering on instrumentation standards, wrote validation queries in GCP, and built LookML dashboards to surface adoption trends for product managers.",
    impact:
      "Feature-adoption visibility improved by 40% across all three apps. Product managers now have real-time dashboards to measure engagement for every shipped feature and use that data to inform roadmap prioritization.",
    tools: ["Product Analytics", "GCP", "LookML", "Looker", "SQL", "BigQuery"],
    metrics: ["60+ features tracked", "40% visibility boost", "Real-time adoption dashboards"],
  },
  {
    id: "vndirect-social-listening",
    title: "Building a Social Listening System for Market Intelligence",
    subtitle:
      "Monitored retail investor sentiment at scale to give VNDIRECT customers a broader view of the market.",
    company: "VNDIRECT",
    period: "February 2024 – March 2025",
    context:
      "VNDIRECT customers relied on price data and news headlines for investment decisions. Social forums like F319 contained valuable retail sentiment signals that were impossible to read at scale. The team needed a system to surface this signal reliably.",
    role:
      "I designed and led the Social Listening project from data collection through model deployment, building the crawling infrastructure, NLP pipeline, and customer-facing sentiment product.",
    approach:
      "I built a web scraping pipeline using Selenium and BeautifulSoup to collect and clean forum discussion data from Vietnamese financial communities. I then applied an LLM-based classifier to extract and aggregate sentiment signals, evaluated performance against labeled benchmarks, and tuned the pipeline for production.",
    impact:
      "The model reached 90% accuracy on financial sentiment classification and was integrated into VNDIRECT's analytics product, giving customers access to aggregated market sentiment alongside traditional price data.",
    tools: ["Python", "LLM", "Selenium", "BeautifulSoup", "NLP", "Sentiment Analysis"],
    metrics: ["90% accuracy", "Forum sentiment at scale", "Production deployment"],
    image: "/images/social-listening-banner.png",
    imageAlt: "VNDIRECT Social Listening banner",
  },
  {
    id: "vndirect-pdf-extraction",
    title: "Leading AI R&D for PDF Information Extraction",
    subtitle: "Achieved 95% accuracy and 90% faster extraction with a 5-person AI team.",
    company: "VNDIRECT",
    period: "February 2024 – March 2025",
    context:
      "VNDIRECT processes large volumes of financial PDF documents. Manual extraction was slow, error-prone, and couldn't scale. The team needed an automated solution that could reliably detect and extract structured text from complex financial PDFs.",
    role:
      "I led a team of 5 AI engineers, set the technical direction, coordinated model development, and ensured delivery on time. I also contributed directly to model architecture decisions and evaluation.",
    approach:
      "We used PaddleOCR for word detection combined with PyMuPDF for document parsing. I structured the project in phases: baseline evaluation, model fine-tuning on financial documents, post-processing for structured output, and production integration.",
    impact:
      "The model achieved 95% accuracy, extraction speed improved by 90%, and error rates dropped by 25%. The team delivered on schedule, and the model went into production use.",
    tools: ["Python", "PaddleOCR", "PyMuPDF", "OCR", "AI Model Development"],
    metrics: ["95% accuracy", "90% faster extraction", "25% error reduction"],
  },
  {
    id: "transactions-forecasting",
    title: "Forecasting Transaction Trends for 10,000+ Stores",
    subtitle:
      "90% forecast accuracy across 1M+ historical transactions to support a loyalty payment program.",
    company: "In4mation Insights",
    period: "July 2022 – November 2023",
    context:
      "A client was evaluating the costs and ROI of a new loyalty payment program. They needed reliable transaction forecasts for 10,000+ store locations to model the program's financial impact before launch.",
    role:
      "I built the forecasting workflow end-to-end: data cleaning, EDA, feature engineering, model development, and stakeholder presentation.",
    approach:
      "I analyzed 1M+ historical transactions from 2020 to 2022 using Python and SQL, performed extensive EDA to identify seasonal patterns and store-level trends, then built an interactive Python script that produced store-level transaction forecasts.",
    impact:
      "The model achieved 90% forecast accuracy. The cost analysis output directly informed the client's decision-making strategy around the loyalty program rollout.",
    tools: ["Python", "SQL", "EDA", "Predictive Modeling", "Stakeholder Reporting"],
    metrics: ["90% forecast accuracy", "10,000+ stores", "1M+ transactions analyzed"],
    image: "/images/sales-forecast-banner.png",
    imageAlt: "Sales forecast banner",
  },
];

export const projects: ProjectCard[] = [
  {
    title: "Quantitative Investment & Stock Selection",
    date: "March 2026 – Present",
    tools: ["Python", "Financial Modeling", "Portfolio Analysis", "Macroeconomic Analysis"],
    tags: ["Python", "Finance"],
    summary: "Team of 2: asset allocation and stock research",
    insight:
      "Built a dynamic asset-allocation framework for US equities, gold and crypto that emails weekly portfolio weights and trend signals, plus a research pipeline that ranks Vietnamese-listed companies. It combines market behavior, company fundamentals and macroeconomic conditions to identify market regimes.",
    color: "#EEF2FF",
    image: "/images/quant-trade-vietnam.jpg",
  },
  {
    title: "Stock Price Prediction",
    date: "July 2026 – October 2026",
    tools: ["Python", "scikit-learn", "statsmodels", "Streamlit", "pytest"],
    tags: ["Python", "Finance", "Machine Learning"],
    summary: "End-to-end forecasting with an interactive app",
    insight:
      "Combined Kaggle S&P 500 data with live yfinance data, and caught a stock-split adjustment error where the two sources join. Benchmarked naive, Ridge, random forest and ARIMA models on a chronological split to prevent leakage, with automated data-integrity tests.",
    color: "#F0FDF4",
    image: "/images/arima-stock.jpeg",
    link: "https://github.com/ducminhngo871/stock_price_prediction",
  },
  {
    title: "Soccer Spatial Analysis",
    date: "January 2022 – May 2022",
    tools: ["R", "ggsoccer", "gganimate", "Wyscout"],
    tags: ["R", "Sports", "Animation"],
    summary: "Academic Project: 5 European Leagues",
    insight:
      "Built 100+ animated graphs displaying passing tendencies, key passes and assists, and position zones for every match in five major European leagues in 2018.",
    color: "#F0F9FF",
    image: "/images/soccer-analysis.png",
    link: "https://nolan-meyer.github.io/correlated_capstone_proj/",
  },
  {
    title: "S&P 500 Stock Picking with ML",
    date: "March 2022 – May 2022",
    tools: ["Python", "Matplotlib", "Lasso", "Random Forest"],
    tags: ["Python", "Finance", "Machine Learning"],
    summary: "Academic Project: 47.35% return in 2021",
    insight:
      "Visualized feature importance, return distributions, and model comparisons for a machine learning stock-picking workflow. The top 20 picks returned 47.35% in 2021, compared with 29.19% for the S&P 500.",
    color: "#F5F7FA",
    image: "/images/stock-ml.png",
    link: "https://sp500predictionprofit.netlify.app/",
  },
  {
    title: "Bayesian Corporate Earnings Forecasting",
    date: "October 2021 – December 2021",
    tools: ["R", "Bayesian Modeling", "SARIMA", "bayesforecast"],
    tags: ["R", "Finance"],
    summary: "Academic Project: S&P 500 Earnings",
    insight:
      "Applied Bayesian hierarchical models and SARIMA to forecast S&P 500 company earnings, exploring how prior information improves prediction intervals.",
    color: "#FDF4FF",
    image: "/images/bayesian-forecast.png",
    link: "https://nolan-meyer.github.io/bayesian-finance/",
  },
  {
    title: "Rayshader 3D Terrain Maps",
    date: "March 2021 – May 2021",
    tools: ["R", "Rayshader", "OpenTopography"],
    tags: ["R", "Maps"],
    summary: "3D terrain rendering exploration",
    insight:
      "Explored rayshader's capabilities for 2D/3D data visualization in R, combining elevation data with raytracing, spherical texture mapping, and ambient occlusion to generate topographic maps.",
    color: "#FFF7ED",
    image: "/images/rayshader.png",
    link: "https://rayshader.netlify.app/",
  },
  {
    title: "Stock Change Before and After the Pandemic",
    date: "September 2020 – December 2020",
    tools: ["R", "Finance", "Data Visualization", "S&P 500"],
    tags: ["R", "Finance"],
    summary: "Academic Project: S&P 500 sector comparison",
    insight:
      "Compared the top three companies across every S&P 500 sector before and after COVID-19, tracking market capitalization, trading volume, and price per share to see which companies and sectors thrived or fell after the pandemic.",
    color: "#EFF6FF",
    image: "/images/stock-pandemic.png",
    link: "https://data-science-final-project.netlify.app/",
  },
];

export const projectFilterTags = [
  "All",
  "R",
  "Python",
  "Finance",
  "Machine Learning",
  "Sports",
  "Maps",
  "Animation",
];

export const experience = [
  {
    company: "TORILAB",
    role: "Senior Data / Business Intelligence Analyst",
    period: "March 2025 – Present",
    location: "Hanoi, Vietnam",
    bullets: [
      "Built monthly revenue forecasts for AI Avatar and Twomi, combining revenue from the same period in prior months with recent daily trends to support revenue planning.",
      "Ran the bi-weekly business review for the CEO, CTO and senior stakeholders. Spotted an emerging shift toward AI Companion and personalization products, which directly contributed to the decision to build and launch Twomi, and delivered insights that contributed to a 15% uplift in marketing ROI and a 50% increase in DAU.",
      "Designed end-to-end event tracking for 60+ features across all three apps with product, design and engineering, defining metrics and instrumentation standards, validating BigQuery data and building self-serve Looker dashboards.",
      "Developed 50+ Looker dashboards and reusable LookML models that standardized core metrics and cut report preparation time by 80%. Partnered with the CFO and a Data Engineer to automate daily Slack reporting of revenue and cash.",
    ],
  },
  {
    company: "VNDIRECT",
    role: "AI R&D Team Lead",
    period: "February 2024 – March 2025",
    location: "Hanoi, Vietnam",
    bullets: [
      "Led a team of 5 AI researchers, partnering directly with the CTO to turn company priorities into research initiatives and drive execution from problem selection to implementation.",
      "Designed and led a Social Listening system from research to production, combining Vietnamese financial forum discussions and news to detect sentiment on stocks, companies and market participants.",
      "Built and validated an LLM-based financial sentiment pipeline, reaching 90% classification accuracy before deployment to VNDIRECT's live analytics platform.",
      "Designed a document classification and extraction pipeline for securities disclosures with PaddleOCR and PyMuPDF. It reached 95% extraction accuracy, processed documents 90% faster and cut extraction errors by 25%.",
    ],
  },
  {
    company: "In4mation Insights",
    role: "Marketing Data Analyst",
    period: "July 2022 – November 2023",
    location: "Needham, Massachusetts, USA",
    bullets: [
      "Developed state-level pricing and market-sizing analyses across all 50 US states, applying predictive and price-elasticity models to 1M+ historical transactions to support localized pricing decisions.",
      "Designed customer segmentation across 4 behavioral groups, informing differentiated targeting across email, SMS and direct mail.",
      "Built transaction forecasting models for 10,000+ retail stores with 90% forecast accuracy, and improved Bayesian Dynamic Linear and ARIMA price-elasticity models from 70% to 76% accuracy.",
    ],
  },
];

export const teaching = [
  {
    company: "Independent Instructor & Workshop Lead",
    role: "Data Science Educator",
    period: "June 2026 – Present",
    location: "Hanoi, Vietnam",
    bullets: [
      "Led SIM-LSE Data Analytics Challenge 2026 workshops in Tableau for up to 65 students, and coached 7 teams on analysis, slide design and presentation. One team won Second Prize at the national level.",
      "Teach high school students Python and data analysis, and mentor them on end-to-end data projects for their university applications.",
    ],
  },
  {
    company: "Independent Mentor; Instructor at Kachiusa Vietnam since May 2025",
    role: "Academic Mentor & SAT / IELTS Instructor",
    period: "2019 – Present",
    location: "Hanoi, Vietnam",
    bullets: [
      "Mentored students for 7+ years on academic planning and university applications, including a student who won First Place at the National AI Competition and a Bronze Medal at the International AI Olympiad (VnExpress, 2024).",
      "Raised student scores from SAT Math 460 to 750 and IELTS 5.5 to 7.5 through targeted skill strategies and a structured problem-solving curriculum.",
    ],
  },
];

export const metrics = [
  "50+ Looker dashboards",
  "80% faster reporting",
  "15% marketing ROI uplift",
  "50% DAU increase",
  "60+ features tracked",
  "95% PDF accuracy",
  "10,000+ stores forecasted",
  "47.35% ML stock return",
];

export const skillGroups = [
  {
    category: "Business Intelligence & Analytics",
    skills: [
      "Looker", "LookML", "Power BI", "Tableau",
      "Business Reporting", "KPI Design", "Stakeholder Communication",
    ],
  },
  {
    category: "Data & Engineering",
    skills: [
      "SQL", "Python", "GCP", "BigQuery", "Azure Databricks",
      "Pandas", "Data Pipelines", "Automation",
    ],
  },
  {
    category: "Machine Learning & AI",
    skills: [
      "XGBoost", "CatBoost", "Lasso", "Random Forest", "Stacking",
      "LLM Sentiment Analysis", "OCR", "PaddleOCR", "PyMuPDF",
    ],
  },
  {
    category: "Visualization & Communication",
    skills: [
      "Matplotlib", "R", "R Studio", "ggsoccer", "gganimate",
      "Data Storytelling", "Dashboarding", "Geospatial Visualization",
    ],
  },
  {
    category: "Web & Data Collection",
    skills: [
      "BeautifulSoup", "Selenium", "Multiprocessing", "Web Scraping",
    ],
  },
];

export const interests = [
  "Data visualization experiments",
  "Building analytics systems from scratch",
  "Bayesian modeling and forecasting",
  "Soccer analytics and sports data",
  "Reading, especially on systems thinking, economics, and technology",
  "3D terrain mapping with Rayshader",
  "Playing piano",
];

export const principles = [
  {
    title: "Analytics systems, not just reports",
    desc: "I think the best analytics work creates infrastructure: semantic layers, tracking frameworks, and reliable pipelines. Not one-off answers.",
  },
  {
    title: "Business clarity through data",
    desc: "I care about making data useful for the people who make decisions, not just the people who analyze it. That means simplicity, storytelling, and context.",
  },
  {
    title: "Honest measurement",
    desc: "I'm skeptical of metrics that look good but don't measure anything real. I try to define metrics that are actionable, not just trackable.",
  },
  {
    title: "Continuous learning",
    desc: "BI, AI, and data are all moving fast. I read, experiment, and build side projects to stay current and build genuine understanding.",
  },
];

export const macalesterPhotos: EduPhoto[] = [
  {
    src: "/images/graduation-1.jpg",
    alt: "Duc at Macalester College graduation",
    caption: "Graduation Day · Macalester College, 2022",
  },
  {
    src: "/images/graduation-2.jpg",
    alt: "Duc graduating from Macalester",
    caption: "Commencement · Data Science, Class of 2022",
  },
  {
    src: "/images/macalester-pic1.jpeg",
    alt: "Duc with Macalester friends at dinner",
    caption: "Macalester College · with friends",
  },
  {
    src: "/images/macalester-group.jpeg",
    alt: "Duc with Macalester classmates",
    caption: "With friends at Macalester",
  },
];

export const highSchoolPhotos: EduPhoto[] = [
  {
    src: "/images/amsterdam-hs.jpg",
    alt: "Duc at Hanoi-Amsterdam High School",
    caption: "Hanoi-Amsterdam High School · Class of 2018",
  },
];

export const bio = [
  "I'm Duc, though I also go by Daniel. I'm a data scientist who enjoys turning messy business questions into systems that people can actually use.",
  "My work sits between analytics, product thinking, and business communication: defining metrics, building dashboards, validating data, creating models, and explaining what the numbers mean. Recently, I've worked on Looker and LookML dashboards on GCP, product event tracking, executive business reporting, and AI-powered data workflows.",
  "Before TORILAB, I led an AI R&D team at VNDIRECT, where we built production-grade PDF extraction models and LLM-based sentiment analysis tools for financial customers. Before that, I worked as a Marketing Data Analyst at In4mation Insights in Massachusetts, where I built forecasting models for retail transaction data and presented insights directly to stakeholders.",
  "I studied Data Science at Macalester College in Saint Paul, Minnesota, with a Computer Science minor. I graduated with a 3.9 GPA and won Best In-Show and Best Insight at the 2022 DataFest Competition. I'm now pursuing a Master of Science in Analytics at Georgia Tech.",
  "I also teach. I lead data analytics workshops, coach student teams, and mentor high school students on data projects and university applications.",
];

export const certifications = [
  "Google Data Analytics Certificate",
  "CFA Level I",
  "Machine Learning with Python",
  "Analyze Data with SQL",
];

export const education = [
  {
    school: "Georgia Institute of Technology",
    program: "Master of Science in Analytics (OMSA)",
    location: "Atlanta, Georgia",
    period: "August 2026 – September 2029 (expected)",
    highlights: [],
  },
  {
    school: "Macalester College",
    program: "Data Science Major, Computer Science Minor",
    location: "Saint Paul, Minnesota",
    period: "August 2018 – May 2022",
    highlights: [
      "GPA: 3.9 / 4.0, Magna Cum Laude",
      "Best In-Show & Best Insight, 2022 DataFest Competition",
      "#1, May 2021 Kaggle Tabular Playground",
      "Teaching Assistant for Machine Learning, Linear Algebra and Calculus III (2020–2022)",
    ],
  },
  {
    school: "Hanoi-Amsterdam High School for the Gifted",
    program: "Mathematics Specialized Class",
    location: "Hanoi, Vietnam",
    period: "August 2011 – May 2018",
    highlights: [],
  },
];

const RESUME_DRIVE_FILE_ID = "1dWvZtEEq3JHbZKd-qx45kmB24rlWsqUw";

export const resumeLinks = {
  download: `https://drive.google.com/uc?export=download&id=${RESUME_DRIVE_FILE_ID}`,
  view: `https://drive.google.com/file/d/${RESUME_DRIVE_FILE_ID}/view?usp=drive_link`,
};

export const profile = {
  name: "Duc (Daniel) Ngo",
  role: "Data Scientist, Product & Business Analytics",
  company: "TORILAB",
  location: "Hanoi, Vietnam",
  headline:
    "I connect analytics, BI, and AI to help teams measure performance, understand users, and make better decisions.",
  intro:
    "Data scientist with 4+ years building models and analytics that drive product and business decisions in consumer AI, fintech and US retail.",
  stack: ["Looker", "LookML", "GCP", "SQL", "Python", "BigQuery"],
  email: "ducminhngo871@gmail.com",
  links: [
    { label: "LinkedIn", href: "https://linkedin.com/in/duc-minh-ngo/" },
    { label: "GitHub", href: "https://github.com/ducminhngo871" },
    { label: "Substack", href: "https://stillhereduc.substack.com/" },
    { label: "YouTube", href: "https://www.youtube.com/@ducducngo98977" },
  ],
};
