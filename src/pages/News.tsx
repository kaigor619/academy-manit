import { Calendar } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const articles = [
  { date: "2026-02-18", title: "MANIT Welcomes 5 New Member Nations", excerpt: "Delegations from Southeast Asia join the Academy, expanding reach to 45 countries.", tag: "Announcement" },
  { date: "2026-02-10", title: "Annual Symposium on Sustainable Energy", excerpt: "The 12th International Symposium convened experts on hydrogen and solar technologies.", tag: "Event" },
  { date: "2026-01-28", title: "AI Diagnostic Tool Receives CE Marking", excerpt: "MedScan AI's clinical platform approved for use across European healthcare systems.", tag: "Achievement" },
  { date: "2026-01-15", title: "Partnership with Global Health Initiative", excerpt: "MANIT and GHI sign a memorandum of understanding to advance telemedicine research.", tag: "Partnership" },
  { date: "2025-12-20", title: "RecycloBot Pilot Achieves 95% Sorting Accuracy", excerpt: "Field trials at Munich recycling facility exceed performance targets.", tag: "R&D" },
  { date: "2025-12-05", title: "Call for Papers: Engineering Frontiers 2026", excerpt: "Submit original research for the upcoming conference in Tokyo, June 2026.", tag: "Event" },
];

const tagColors: Record<string, string> = {
  Announcement: "bg-primary text-primary-foreground",
  Event: "bg-accent text-accent-foreground",
  Achievement: "bg-gold-dark text-primary-foreground",
  Partnership: "bg-navy-light text-primary-foreground",
  "R&D": "bg-secondary text-secondary-foreground",
};

const News = () => (
  <section className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <SectionHeading title="News & Events" subtitle="Stay updated on the latest from MANIT." />

      <div className="max-w-3xl mx-auto space-y-6">
        {articles.map((a) => (
          <article key={a.title} className="bg-card border border-border rounded-lg p-6 hover:shadow-sm transition-shadow">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className={`text-xs font-semibold px-3 py-1 rounded-full ${tagColors[a.tag] || "bg-muted text-muted-foreground"}`}>
                {a.tag}
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar size={12} /> {a.date}
              </span>
            </div>
            <h3 className="font-heading text-xl font-semibold mb-2">{a.title}</h3>
            <p className="text-muted-foreground text-sm">{a.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default News;
