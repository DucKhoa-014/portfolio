import type {
  HeroeType,
  JobType,
  PostType,
  ProfileType,
  ProjectType,
} from "@/types";
import type { PortableTextBlock } from "sanity";

let keyCounter = 0;
const k = (prefix = "b") => `${prefix}_${++keyCounter}`;

function p(
  text: string,
  style: "normal" | "h2" | "h3" | "h4" | "blockquote" = "normal"
): PortableTextBlock {
  return {
    _type: "block",
    _key: k("blk"),
    style,
    markDefs: [],
    children: [{ _type: "span", _key: k("sp"), text, marks: [] }],
  };
}

function richP(
  segments: Array<{
    text: string;
    strong?: boolean;
    em?: boolean;
    code?: boolean;
    href?: string;
  }>,
  style: "normal" | "blockquote" = "normal"
): PortableTextBlock {
  const markDefs: any[] = [];
  const children = segments.map((seg) => {
    const marks: string[] = [];
    if (seg.strong) marks.push("strong");
    if (seg.em) marks.push("em");
    if (seg.code) marks.push("code");
    if (seg.href) {
      const linkKey = k("lnk");
      markDefs.push({ _key: linkKey, _type: "link", href: seg.href });
      marks.push(linkKey);
    }
    return { _type: "span", _key: k("sp"), text: seg.text, marks };
  });
  return {
    _type: "block",
    _key: k("blk"),
    style,
    markDefs,
    children,
  };
}

function bullets(
  items: Array<
    Array<{
      text: string;
      strong?: boolean;
      em?: boolean;
      code?: boolean;
      href?: string;
    }>
  >
): PortableTextBlock[] {
  return items.map((segments) => {
    const block = richP(segments, "normal") as any;
    block.listItem = "bullet";
    block.level = 1;
    return block as PortableTextBlock;
  });
}

function imgBlock(url: string, alt: string, caption: string): any {
  return {
    _type: "image",
    _key: k("img"),
    url,
    alt,
    caption,
  };
}

export const profileData: ProfileType = {
  _id: "profile-ngo-duc-khoa",
  fullName: "Ngo Duc Khoa",
  headline: "Data & Business Analyst turning raw data into actionable insights.",
  profileImage: {
    image: "/khoa-profile.png",
    lqip: "",
    alt: "Ngo Duc Khoa - Data & Business Analyst",
  },
  shortBio:
    "I'm Ngo Duc Khoa, a Business Administration graduate based in Ho Chi Minh City, Vietnam, open to local and international opportunities. I combine SQL, Python, Excel, and Power BI with structured business analysis to diagnose operational problems and deliver clear, practical recommendations.",
  email: "duckhoa014@gmail.com",
  location: "Ho Chi Minh City, Vietnam",
  // Place your public-safe résumé PDF at public/resume.pdf (or paste a share link here)
  resumeURL: "/resume.pdf",
  og: "/khoa-profile.png",
  fullBio: [
    richP([
      {
        text: "I am a Business Administration graduate specializing in International Business who works at the intersection of ",
      },
      { text: "data analytics", strong: true },
      { text: " and ", },
      { text: "business requirements engineering", strong: true },
      {
        text: ". I focus on turning messy operational and survey datasets into dashboards, build-ready specifications, and recommendations teams can act on.",
      },
    ]),
    p("Soft Skills", "h2"),
    ...bullets([
      [
        { text: "Attention to detail: ", strong: true },
        { text: "Validates data quality, cross-checks results, and documents requirements precisely so analyses and specifications hold up under review." },
      ],
      [
        { text: "Cross-team communication: ", strong: true },
        { text: "Translates between business stakeholders and technical teams through clear dashboards, user stories, and written recommendations." },
      ],
      [
        { text: "Problem solving & ownership: ", strong: true },
        { text: "Breaks ambiguous operational problems into structured, testable questions and follows them through to practical recommendations." },
      ],
    ]),
  ],
  usage: [
    p("Data Analysis & Modeling", "h3"),
    ...bullets([
      [
        { text: "Python (pandas)", href: "https://pandas.pydata.org" },
        { text: " - Data cleaning, multi-select reshaping, and IQR outlier filtering" },
      ],
      [
        { text: "SQL Server", href: "https://www.microsoft.com/sql-server" },
        { text: " - Relational schema preparation, indexing, and analytical queries" },
      ],
      [
        { text: "Microsoft Excel (MOS Certified)", href: "https://www.microsoft.com/microsoft-365/excel" },
        { text: " - Pivot cross-checks, quantitative modeling, and spreadsheet analysis" },
      ],
      [
        { text: "Star Schema Data Modeling", href: "https://learn.microsoft.com/power-bi/guidance/star-schema" },
        { text: " - Fact and dimension modeling for consistent KPI reporting" },
      ],
    ]),
    p("Business Intelligence & Visualization", "h3"),
    ...bullets([
      [
        { text: "Power BI", href: "https://powerbi.microsoft.com" },
        { text: " - Interactive multi-page executive and operational dashboards" },
      ],
      [
        { text: "Power Query", href: "https://learn.microsoft.com/power-query/" },
        { text: " - Automated ETL, null handling, and category standardization" },
      ],
      [
        { text: "DAX", href: "https://learn.microsoft.com/dax/" },
        { text: " - KPI measures, YoY/MoM time intelligence, and sample-size guards" },
      ],
    ]),
    p("Business Analysis & Product Design", "h3"),
    ...bullets([
      [
        { text: "Jira", href: "https://www.atlassian.com/software/jira" },
        { text: " - Epics, user stories, Gherkin acceptance criteria, and 38-case RTMs" },
      ],
      [
        { text: "Figma", href: "https://www.figma.com" },
        { text: " - Interactive UI prototypes for self-service patient and staff workflows" },
      ],
      [
        { text: "draw.io", href: "https://www.drawio.com" },
        { text: " - AS-IS and TO-BE business process mapping" },
      ],
    ]),
    p("Analytical Thinking & Languages", "h3"),
    ...bullets([
      [
        { text: "Statistical & Survey Analysis", href: "https://github.com/DucKhoa-014" },
        { text: " - Observational confounding checks, descriptive statistics, and practical recommendations" },
      ],
      [
        { text: "English Proficiency", href: "/about" },
        { text: " - IELTS 7.0 · TOEIC 950 (comfortable working with international teams)" },
      ],
    ]),
  ],
};

export const jobsData: JobType[] = [
  {
    _id: "job-vpbank",
    name: "VPBank - Thu Duc Branch",
    jobTitle: "Business Development Intern (SME Department)",
    logo: "/icons/vpbank.svg",
    url: "https://www.vpbank.com.vn",
    description:
      "Analyzed financial data of 20+ SME clients to identify 5+ potential business opportunities, managed 25+ SME accounts in the CRM system to improve client retention, and maintained 100% regulatory compliance.",
    startDate: "2025-06-01",
    endDate: "2025-09-30",
  },
];

export const educationData = [
  {
    _id: "edu-iu",
    name: "International University – Vietnam National University, HCMC",
    degree: "Bachelor of Business Administration, Major in International Business",
    period: "Sep 2022 – Nov 2026",
    notes: [] as string[],
  },
  {
    _id: "edu-esb",
    name: "ESB Business School, Reutlingen University, Germany",
    degree: "Exchange semester in International Business",
    period: "Sep 2025 – Feb 2026",
    notes: ["TL-Stiftung Scholarship"],
  },
];

export const extracurricularData: JobType[] = [
  {
    _id: "extra-incubator",
    name: "Project Incubator for Young Social Entrepreneurs",
    jobTitle: "Survey & Program Analyst",
    logo: "/icons/incubator.svg",
    url: "https://github.com/DucKhoa-014",
    description:
      "Developed and analyzed quantitative surveys to evaluate mentee growth across cohorts and translate findings into actionable program improvements.",
    startDate: "2026-04-01",
    endDate: "",
  },
  {
    _id: "extra-gsc",
    name: "Green Sustainable Community",
    jobTitle: "Strategic Planning Team",
    logo: "/icons/gsc.svg",
    url: "https://github.com/DucKhoa-014",
    description:
      "Anticipated program execution challenges and coordinated outreach to media and sponsorship partners for community sustainability initiatives.",
    startDate: "2025-04-01",
    endDate: "",
  },
];

export const projectsData: ProjectType[] = [
  {
    _id: "proj-noshow",
    name: "Patient Appointment No-Show Reduction",
    slug: "patient-appointment-no-show",
    tagline: "110,527 appointments analyzed · SQL, Power BI & self-service system",
    projectUrl:
      "https://github.com/DucKhoa-014/Patient-Appointment-No-Show-Reduction-Self-Service-Management-System/blob/main/Report.pdf",
    repository:
      "https://github.com/DucKhoa-014/Patient-Appointment-No-Show-Reduction-Self-Service-Management-System",
    logo: "/icons/noshow.svg",
    coverImage: {
      image: "/dashboards/case1-overview.jpg",
      alt: "Power BI Patient Appointment Overview: 110,527 records and 20.19% no-show rate",
      lqip: "",
    },
    description: [
      p("Challenge", "h2"),
      richP([
        {
          text: "Across ",
        },
        { text: "110,527 scheduled medical appointments", strong: true },
        {
          text: ", 22,319 visits were missed - a historical baseline no-show rate of ",
        },
        { text: "20.19%", strong: true },
        {
          text: " (roughly one in five appointments). The objective was to diagnose when and why drop-offs occur and design a practical, low-friction digital self-service workflow for patients and clinic staff.",
        },
      ]),
      p("Action & Methodology", "h2"),
      ...bullets([
        [
          { text: "SQL Server & Excel Analysis: ", strong: true },
          {
            text: "Assessed data quality (filtering 5 invalid negative waiting-day records for lead-time grouping while preserving full counts), segmented attendance by waiting time, SMS receipt, and weekday, and cross-checked results with Excel pivot summaries.",
          },
        ],
        [
          { text: "4-Page Power BI Dashboard: ", strong: true },
          {
            text: "Built Appointment Overview, Waiting Time Analysis, SMS Reminder Analysis, and Appointment Scheduling Patterns views.",
          },
        ],
        [
          { text: "Requirements Engineering & Prototyping: ", strong: true },
          {
            text: "Mapped the AS-IS patient journey and authored a build-ready specification featuring ",
          },
          { text: "12 Jira user stories", strong: true },
          { text: " with " },
          { text: "Gherkin acceptance criteria", strong: true },
          { text: ", a " },
          { text: "Requirements Traceability Matrix (RTM) with 38 test scenarios", strong: true },
          { text: ", and " },
          { text: "Figma prototypes", strong: true },
          { text: " for both patient SMS links and staff monitoring views." },
        ],
      ]),
      imgBlock(
        "/dashboards/case1-waiting.jpg",
        "Waiting Time Analysis Power BI page",
        "Power BI Page 2 of 4 - Waiting Time Analysis: no-show rate climbs from 4.65% same-day to 34.15% at 31–60 days."
      ),
      p("Key Findings & Proposed Solution", "h2"),
      ...bullets([
        [
          { text: "Waiting time strongly drives missed visits: ", strong: true },
          {
            text: "Same-day bookings had a ",
          },
          { text: "4.65%", strong: true },
          {
            text: " no-show rate, rising sharply to ",
          },
          { text: "34.15%", strong: true },
          { text: " when booked 31–60 days ahead." },
        ],
        [
          { text: "Careful observational reading of SMS data: ", strong: true },
          {
            text: "Appointments with an SMS recorded showed a 27.57% no-show rate versus 16.70% without SMS - because reminders were sent predominantly to longer-wait bookings. Flagged explicitly so stakeholders do not misinterpret correlation as causation.",
          },
        ],
        [
          { text: "Weekday demand patterns: ", strong: true },
          {
            text: "Wednesday carried the highest volume (25,867 visits), while Thursday recorded the lowest weekday no-show rate (19.35%).",
          },
        ],
      ]),
      imgBlock(
        "/dashboards/case1-sms.jpg",
        "SMS Reminder Analysis Power BI page",
        "Power BI Page 3 of 4 - SMS Reminder Analysis comparing attendance volume and waiting-time confounding."
      ),
      richP(
        [
          { text: "Proposed Pilot Target (Not an Achieved Result): ", strong: true },
          {
            text: "Reduce the historical no-show baseline from 20.19% to 18.19% within the first three months of a pilot launch. Because this is an analysis, requirements, and prototype project, the system has not yet been deployed in a live clinic.",
          },
        ],
        "blockquote"
      ),
    ],
  },
  {
    _id: "proj-sales",
    name: "Omnichannel Sales Analysis",
    slug: "omnichannel-sales-analysis",
    tagline: "8-page Power BI report analyzing $1.07B sales across 18 categories",
    projectUrl:
      "https://github.com/DucKhoa-014/Sales-Analysis/blob/main/outcome/Outcome.pdf",
    repository: "https://github.com/DucKhoa-014/Sales-Analysis",
    logo: "/icons/sales.svg",
    coverImage: {
      image: "/dashboards/case2-executive.jpg",
      alt: "Power BI Executive Overview: $1.07B total revenue and 42.2% gross profit margin",
      lqip: "",
    },
    description: [
      p("Challenge", "h2"),
      richP([
        {
          text: "A multi-country retailer selling ",
        },
        { text: "18 product categories", strong: true },
        {
          text: " across online and offline channels accumulated three years of transactional records (2016–2018, ",
        },
        { text: "$1.07B total revenue", strong: true },
        {
          text: " across 72,743 orders) without a unified analytical view of channel risk, margin drivers, or true regional manager performance.",
        },
      ]),
      p("Action & Data Modeling", "h2"),
      ...bullets([
        [
          { text: "Power Query ETL: ", strong: true },
          {
            text: "Cleaned raw multi-year retail tables, handled nulls and duplicates, and standardized formats across 18 product lines and order methods.",
          },
        ],
        [
          { text: "Star Schema Architecture: ", strong: true },
          {
            text: "Modeled 1:N relationships linking Fact Sales to Dim Products, Dim Channels, and Dim Date for fast interactive cross-filtering.",
          },
        ],
        [
          { text: "DAX & 8-Page Reporting Suite: ", strong: true },
          {
            text: "Authored DAX measures for Revenue, Gross Profit ($450.97M), Gross Margin (42.2%), Order Count, Average Selling Price ($81.42), and YoY/MoM time intelligence across 8 pages (Executive Overview, Revenue Trends, Product Deep-Dive, Profitability, Channels, Geography, Sales Managers, and Business Opportunities).",
          },
        ],
      ]),
      imgBlock(
        "/dashboards/case2-margin.jpg",
        "Profitability Analysis Power BI page",
        "Power BI Page 4 of 8 - Profitability Analysis showing small home categories leading gross margin (~51.2%–51.7%)."
      ),
      p("Key Findings & Recommendations", "h2"),
      ...bullets([
        [
          { text: "Channel concentration risk: ", strong: true },
          {
            text: "83.3% of revenue ($890.3M) flowed through the Web channel, whereas the offline Local Store logged a single $34,928 order in three years - operating in practice as a web-only business.",
          },
        ],
        [
          { text: "Decelerating growth masked by basket size: ", strong: true },
          {
            text: "Revenue growth slowed from +27.9% (2017) to +17.4% (2018) while total orders fell each year (25,060 → 23,915 → 23,768). Recommended customer acquisition and repeat-order programs rather than relying on rising order values alone.",
          },
        ],
        [
          { text: "Revenue rank is not margin rank: ", strong: true },
          {
            text: "Games led revenue ($200.3M) at 42.6% margin, while smaller lines - Bedding & Bath (51.7%), Home Décor (51.3%), and Home Improvement (51.2%) - delivered the highest profitability per dollar. Recommended bundling high-margin home categories and reviewing pricing on low-margin electronics (38.3–38.5%).",
          },
        ],
        [
          { text: "Fairer sales manager evaluation: ", strong: true },
          {
            text: "Because each manager covers one country, absolute revenue rankings simply mirror market size. Evaluated on YoY in-market growth instead, India (+46.3%) and Mexico (+41.3%) outperformed the top absolute-revenue markets.",
          },
        ],
      ]),
      imgBlock(
        "/dashboards/case2-channels.jpg",
        "Channel Performance Power BI page",
        "Power BI Page 5 of 8 - Channel Performance breakdown highlighting 83.3% Web reliance."
      ),
    ],
  },
  {
    _id: "proj-stackoverflow",
    name: "Stack Overflow Developer Survey 2025",
    slug: "stackoverflow-survey-2025",
    tagline: "Python, SQL & Power BI analysis of 49,191 developers in 176 countries",
    projectUrl:
      "https://github.com/DucKhoa-014/StackOverflow-Analysis-2025/blob/main/so2025_dashboard.pdf",
    repository: "https://github.com/DucKhoa-014/StackOverflow-Analysis-2025",
    logo: "/icons/stackoverflow.svg",
    coverImage: {
      image: "/dashboards/case3-tech.jpg",
      alt: "Stack Overflow 2025 Technology Trends: Used vs Wanted share across top languages",
      lqip: "",
    },
    description: [
      p("Challenge", "h2"),
      richP([
        {
          text: "How are technology demand, developer compensation, and daily AI adoption shifting globally? Starting from the raw 2025 Stack Overflow survey (",
        },
        { text: "49,191 respondents", strong: true },
        { text: " across " },
        { text: "176 countries", strong: true },
        {
          text: " and 172 columns with heavy multi-select fields and skipped questions), I built an end-to-end Python → SQL Server → Power BI analytical pipeline.",
        },
      ]),
      p("Action & End-to-End Pipeline", "h2"),
      ...bullets([
        [
          { text: "Python (pandas) Data Engineering: ", strong: true },
          {
            text: "Standardized labels, built tenure bands, removed extreme salary outliers using the IQR upper bound ($1,000 to $244,234, retaining 22,161 clean compensation rows), and exploded semicolon-separated multi-select answers into normalized long tables (921,671 technology rows and 43,680 role rows).",
          },
        ],
        [
          { text: "SQL Server Modeling: ", strong: true },
          {
            text: "Bulk-loaded three indexed tables into a dedicated SQL Server database and wrote 9 analytical queries covering usage vs want-to-use gaps, pay by country/role/tenure, and daily AI habits.",
          },
        ],
        [
          { text: "Power BI & Methodological Guards: ", strong: true },
          {
            text: "Designed a 4-page dashboard (Overview, Technology Trends, Compensation, AI Adoption) using question-specific respondent denominators and a DAX guard requiring at least 100 responses before displaying country median salaries.",
          },
        ],
      ]),
      imgBlock(
        "/dashboards/case3-ai.jpg",
        "AI Adoption Power BI page",
        "Power BI Page 4 of 4 - AI Adoption: 47.1% daily AI usage overall, peaking at 51.1% among developers aged 25–34."
      ),
      p("Key Findings & Workforce Recommendations", "h2"),
      ...bullets([
        [
          { text: "Current leaders vs emerging demand gaps: ", strong: true },
          {
            text: "JavaScript (66.3%), HTML/CSS (62.2%), SQL (58.8%), and Python (58.1%) lead active usage, whereas ",
          },
          { text: "Rust (14.9% used vs 34.2% wanted)", strong: true },
          { text: " and " },
          { text: "Go (16.5% used vs 27.4% wanted)", strong: true },
          { text: " post the widest current-versus-wanted growth gaps." },
        ],
        [
          { text: "Daily AI tool adoption: ", strong: true },
          {
            text: "47.1% of answering developers use AI tools daily (51.1% for ages 25–34 vs 22.3% for 65+), with ~60% reporting favorable sentiment.",
          },
        ],
        [
          { text: "Global compensation benchmarks: ", strong: true },
          {
            text: "Overall median annual pay is $74,249, climbing from $25.3K (0–2 years) to $104.4K (20+ years), led by the USA ($139K), Israel ($137.7K), and Switzerland ($136.4K).",
          },
        ],
      ]),
      imgBlock(
        "/dashboards/case3-pay.jpg",
        "Compensation Power BI page",
        "Power BI Page 3 of 4 - Median yearly compensation by developer role, experience band, and country (n ≥ 100)."
      ),
    ],
  },
];

export const heroesData: HeroeType[] = [
  {
    _id: "cred-1",
    _createdAt: "2026-01-01",
    name: "Google Business Intelligence Certificate",
    url: "https://www.coursera.org/professional-certificates/google-business-intelligence",
    met: true,
  },
  {
    _id: "cred-2",
    _createdAt: "2026-02-01",
    name: "Google AI Professional Certificate",
    url: "https://www.coursera.org",
    met: true,
  },
  {
    _id: "cred-3",
    _createdAt: "2025-05-01",
    name: "MOS (Excel, Word, PowerPoint)",
    url: "https://learn.microsoft.com/credentials/",
    met: true,
  },
  {
    _id: "cred-4",
    _createdAt: "2025-06-01",
    name: "IELTS 7.0 & TOEIC 950",
    url: "/about",
    met: true,
  },
  {
    _id: "cred-5",
    _createdAt: "2025-09-01",
    name: "TL-Stiftung Scholarship (Germany)",
    url: "https://www.esb-business-school.de",
    met: true,
  },
  {
    _id: "cred-6",
    _createdAt: "2025-09-15",
    name: "SEED Scholarship (2025–2026)",
    url: "/about",
    met: true,
  },
  {
    _id: "cred-7",
    _createdAt: "2026-10-01",
    name: "IRENA Hackathon - Top 4 SEA",
    url: "https://www.irena.org",
    met: true,
  },
  {
    _id: "cred-8",
    _createdAt: "2026-11-01",
    name: "ICMMBI - 2 Conference Papers",
    url: "/about#conference-research",
    met: true,
  },
];

const khoaAuthor = {
  name: "Ngo Duc Khoa",
  photo: {
    image: "/khoa-profile.png",
    alt: "Ngo Duc Khoa",
  },
  twitterUrl: "https://github.com/DucKhoa-014",
};

export const postsData: PostType[] = [
  {
    _id: "post-sms-confounding",
    _createdAt: "2026-11-12",
    date: "2026-11-12",
    title: "Why Raw SMS Comparisons Mislead in Appointment No-Show Analysis",
    slug: "sms-confounding-in-appointment-no-shows",
    description:
      "How waiting-time distributions skew naive SMS reminder comparisons across 110,527 clinic appointments - and how to communicate observational limits clearly to stakeholders.",
    coverImage: {
      image: "/dashboards/case1-sms.jpg",
      lqip: "",
      alt: "Power BI SMS Reminder Analysis dashboard view",
    },
    tags: ["SQL Server", "Power BI", "Business Analysis", "Healthcare Analytics"],
    author: khoaAuthor,
    featured: true,
    isPublished: true,
    body: [
      p("The Trap in the Top-Line Numbers", "h2"),
      richP([
        {
          text: "When analyzing ",
        },
        { text: "110,527 medical appointment records", strong: true },
        {
          text: " (overall no-show baseline: 20.19%), one of the first comparisons stakeholders ask for is attendance with an SMS reminder versus without one. At face value, the raw aggregate looks alarming: appointments with an SMS recorded had a ",
        },
        { text: "27.57% no-show rate", strong: true },
        {
          text: ", compared with ",
        },
        { text: "16.70%", strong: true },
        { text: " when no SMS was recorded." },
      ]),
      p("Checking the Confounder: Booking Lead Time", "h2"),
      richP([
        {
          text: "Stopping at that single chart would lead to the wrong business conclusion - that reminders hurt attendance. Segmenting the dataset in SQL Server by ",
        },
        { text: "waiting days between scheduling and appointment", strong: true },
        {
          text: " reveals why the aggregate is skewed: same-day visits have only a 4.65% no-show rate (and rarely receive advance SMS reminders), whereas appointments booked 31–60 days ahead reach a 34.15% no-show rate and make up a much larger share of the SMS-eligible pool.",
        },
      ]),
      imgBlock(
        "/dashboards/case1-waiting.jpg",
        "Waiting Time Analysis Power BI view",
        "No-show rates climb sevenfold from same-day bookings (4.65%) to 31–60 day lead times (34.15%)."
      ),
      p("Translating Honest Analysis into Product Requirements", "h2"),
      richP([
        {
          text: "Furthermore, the historical dataset only logs SMS receipt - not reminder timestamp, read status, or whether the patient had an easy way to reschedule. That insight directly shaped the proposed self-service specification (12 Jira user stories, Gherkin criteria, and 38 RTM test cases): giving long-lead patients a one-tap link to confirm, reschedule, or release slots early, paired with a realistic ",
        },
        { text: "18.19% proposed pilot target", strong: true },
        { text: " to validate post-launch." },
      ]),
    ],
  },
  {
    _id: "post-revenue-vs-margin",
    _createdAt: "2026-10-18",
    date: "2026-10-18",
    title: "Revenue Rank Is Not Margin Rank: Lessons from $1.07B in Retail Sales",
    slug: "revenue-rank-is-not-margin-rank",
    description:
      "Why evaluating product lines and country sales managers purely on top-line revenue hides your most profitable categories and fastest-growing markets.",
    coverImage: {
      image: "/dashboards/case2-margin.jpg",
      lqip: "",
      alt: "Power BI Profitability Analysis across 18 retail product types",
    },
    tags: ["Power BI", "DAX", "Star Schema", "Retail Analytics"],
    author: khoaAuthor,
    featured: true,
    isPublished: true,
    body: [
      p("Looking Past Top-Line Revenue", "h2"),
      richP([
        {
          text: "Across three years of omnichannel retail data ($1.07B total revenue, $450.97M gross profit, 42.2% margin), ranking the 18 product categories by total sales puts ",
        },
        { text: "Games ($200.3M)", strong: true },
        { text: ", " },
        { text: "Consoles ($146.7M)", strong: true },
        { text: ", and " },
        { text: "Samsung ($139.5M)", strong: true },
        { text: " firmly at the top." },
      ]),
      p("What Gross Margin % Reveals", "h2"),
      richP([
        {
          text: "Switching the DAX ranking lens from gross dollars to ",
        },
        { text: "Gross Profit Margin %", strong: true },
        {
          text: " flips the catalogue: smaller home categories - Bedding & Bath (51.7%), Home Décor (51.3%), and Home Improvement (51.2%) - are the highest-margin lines per dollar sold, whereas large mobile/hardware lines (Samsung 38.3%, Headphone 38.4%, iPhone 38.5%) trail the company average by nearly four percentage points.",
        },
      ]),
      p("Separating Market Size from Manager Performance", "h2"),
      richP([
        {
          text: "A similar distortion appeared in the Sales Manager leaderboard: because each manager owns a single country, top revenue rankings simply reflected the size of the US ($211.93M) and Japanese ($98.99M) markets. Evaluating managers on ",
        },
        { text: "in-market YoY growth", strong: true },
        {
          text: " surfaced standout execution in India (+46.3%) and Mexico (+41.3%), giving leadership a fairer benchmark for incentives and playbook sharing.",
        },
      ]),
    ],
  },
  {
    _id: "post-icmmbi-research",
    _createdAt: "2026-09-25",
    date: "2026-09-25",
    title: "ICMMBI Conference Research Notes: Live-Streaming Commerce & AI Resistance",
    slug: "icmmbi-conference-research-notes",
    description:
      "An overview of two consumer-behavior studies presented at the International Conference on Marketing, Management and Business Innovation.",
    coverImage: {
      image: "/dashboards/case3-ai.jpg",
      lqip: "",
      alt: "AI Adoption and sentiment analysis visualization",
    },
    tags: ["Quantitative Research", "E-Commerce", "AI Adoption", "Vietnam"],
    author: khoaAuthor,
    featured: false,
    isPublished: true,
    body: [
      p("Bridging Academic Research and Practical Analytics", "h2"),
      richP([
        {
          text: "Alongside SQL and Power BI projects, quantitative survey research during my BBA at International University (VNU-HCM) trained me to test behavioral hypotheses rigorously rather than taking surface correlations at face value. Two papers from this work were accepted at the ",
        },
        {
          text: "International Conference on Marketing, Management and Business Innovation (ICMMBI)",
          strong: true,
        },
        { text: ":" },
      ]),
      ...bullets([
        [
          {
            text: "Virtual Streamers & Live-Streaming E-Commerce (First Author): ",
            strong: true,
          },
          {
            text: "How Virtual Streamers’ Characteristics Drive Purchase Intention Through Immersion and Parasocial Relationship in Live-Streaming E-Commerce.",
            em: true,
          },
        ],
        [
          {
            text: "AI Recommendation Resistance in Vietnam (Co-Author): ",
            strong: true,
          },
          {
            text: "AI Recommendation Resistance in Online Personal Care Shopping: An Innovation Resistance Theory Study in Vietnam.",
            em: true,
          },
        ],
      ]),
      p("Why Consumer Context Matters for Data Analysts", "h2"),
      richP([
        {
          text: "Whether diagnosing why patients miss clinic visits or why shoppers hesitate on automated recommendations, effective business analysis combines clean quantitative measurement with a clear model of human friction and trust.",
        },
      ]),
    ],
  },
];
