import { TrendingUp, DollarSign, BarChart3 } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { Link } from "react-router-dom";

const investmentProjects = [
  {
    title: "GreenGrid — Smart Energy Distribution",
    investment: "$2.5M",
    roi: "~22% over 5 years",
    stage: "Series A",
    desc: "AI-optimized power distribution network reducing energy loss by 35% in urban grids.",
  },
  {
    title: "AquaPure — Water Purification Tech",
    investment: "$1.8M",
    roi: "~18% over 4 years",
    stage: "Seed",
    desc: "Portable nanofiltration system providing clean water in disaster-affected regions.",
  },
  {
    title: "MedScan AI — Clinical Decision Support",
    investment: "$4M",
    roi: "~30% over 5 years",
    stage: "Series B",
    desc: "Machine-learning platform assisting radiologists with 97% diagnostic accuracy.",
  },
  {
    title: "RecycloBot — Automated Waste Sorting",
    investment: "$1.2M",
    roi: "~20% over 3 years",
    stage: "Pre-Seed",
    desc: "Robotic sorting systems improving recycling plant throughput by 60%.",
  },
  {
    title: "SecureComm — Quantum-Safe Messaging",
    investment: "$3M",
    roi: "~25% over 5 years",
    stage: "Series A",
    desc: "Enterprise communication platform with post-quantum cryptographic security.",
  },
  {
    title: "BioHarvest — Algae Biofuel Production",
    investment: "$5M",
    roi: "~15% over 7 years",
    stage: "Series A",
    desc: "Industrial-scale microalgae cultivation for sustainable aviation fuel production.",
  },
];

const Commercial = () => (
  <section className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <SectionHeading
        title="Investment Opportunities"
        subtitle="High-impact scientific and technological projects seeking strategic investment partners."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {investmentProjects.map((p) => (
          <div key={p.title} className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
            <div className="bg-primary text-primary-foreground px-6 py-3 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider">{p.stage}</span>
              <DollarSign size={16} className="text-accent" />
            </div>
            <div className="p-6">
              <h3 className="font-heading text-lg font-semibold mb-2">{p.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{p.desc}</p>
              <div className="flex items-center gap-4 text-sm">
                <span className="flex items-center gap-1 text-accent font-medium">
                  <TrendingUp size={14} /> {p.roi}
                </span>
                <span className="flex items-center gap-1 text-foreground font-medium">
                  <BarChart3 size={14} /> {p.investment}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-14">
        <p className="text-muted-foreground mb-4">Interested in partnership or investment?</p>
        <Link
          to="/contacts"
          className="inline-block px-8 py-3 bg-accent text-accent-foreground font-semibold rounded hover:bg-gold-dark transition-colors"
        >
          Contact Us
        </Link>
      </div>
    </div>
  </section>
);

export default Commercial;
