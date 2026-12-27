import { ArrowUpRight } from "lucide-react";

const CREDLY_PROFILE_URL = "https://www.credly.com/users/taufik-ali.49ab4cf1/badges";

type Badge = { title: string; issued: string; url?: string };

const badges: Badge[] = [
  { title: "Analyze Speech and Language with Google APIs", issued: "Oct 31, 2025" },
  { title: "App Building with AppSheet", issued: "Oct 24, 2025" },
  { title: "Build a Website on Google Cloud", issued: "Oct 27, 2025" },
  { title: "Build Serverless Applications with Cloud Run Functions", issued: "Oct 30, 2025" },
  { title: "Deploy and Manage Applications on Google App Engine", issued: "Oct 31, 2025" },
  { title: "Deploy and Secure Serverless APIs with API Gateway", issued: "Oct 21, 2025" },
  { title: "Develop GenAI Apps with Gemini and Streamlit", issued: "Oct 31, 2025" },
  { title: "Develop with Apps Script and AppSheet", issued: "Oct 25, 2025" },
  { title: "Get Started with Dataplex", issued: "Oct 23, 2025" },
  { title: "Get Started with Looker", issued: "Oct 22, 2025" },
  { title: "Implement Cloud Collaboration and Productivity Workflows", issued: "Oct 24, 2025" },
  { title: "Implement Cloud Storage and Data Protection Solutions", issued: "Oct 21, 2025" },
  { title: "Implement Event-Driven Messaging and Automation Workflows", issued: "Oct 19, 2025" },
  { title: "Implement Speech and Language Solutions with Pre-trained APIs", issued: "Nov 2, 2025" },
  { title: "Monitoring in Google Cloud", issued: "Oct 31, 2025" },
  { title: "Prompt Design in Vertex AI", issued: "Oct 31, 2025" },
  { title: "Set Up a Google Cloud Network", issued: "Oct 28, 2025" },
  { title: "Store, Process, and Manage Data on Google Cloud - Console", issued: "Oct 30, 2025" },
  { title: "The Basics of Google Cloud Compute", issued: "Oct 20, 2025" },
];

export default function CredlyBadges() {
  return (
    <div className="gb-root">
      <div className="gb-head">
        <div>
          <p className="gb-kicker">GOOGLE CLOUD · CREDLY</p>
          <h3 className="gb-title">
            Skill Badges <span>({badges.length})</span>
          </h3>
        </div>
        <a className="gb-cta" href={CREDLY_PROFILE_URL} target="_blank" rel="noreferrer">
          View all on Credly <ArrowUpRight aria-hidden="true" size={14} />
        </a>
      </div>

      <div className="gb-grid">
        {badges.map((badge, index) => (
          <a
            key={badge.title}
            className="gb-card"
            href={badge.url ?? CREDLY_PROFILE_URL}
            target="_blank"
            rel="noreferrer"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <span className="gb-index">{String(index + 1).padStart(2, "0")}</span>
            <span className="gb-name">{badge.title}</span>
            <span className="gb-date">Issued {badge.issued}</span>
          </a>
        ))}
      </div>
    </div>
  );
}