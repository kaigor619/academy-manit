import { useState } from "react";
import { Leaf, Zap, Wrench, Recycle, Monitor, Heart } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const categories = [
  { id: "all", label: "All" },
  { id: "ecology", label: "Ecology", icon: Leaf },
  { id: "energy", label: "Energy", icon: Zap },
  { id: "engineering", label: "Engineering", icon: Wrench },
  { id: "recycling", label: "Recycling", icon: Recycle },
  { id: "it", label: "Information Technology", icon: Monitor },
  { id: "medicine", label: "Medicine", icon: Heart },
];

const projects = [
  { id: 1, title: "Smart Air Quality Monitoring Network", category: "ecology", desc: "IoT-based air quality sensors deployed across 12 cities for real-time environmental monitoring." },
  { id: 2, title: "Next-Gen Solar Panel Coatings", category: "energy", desc: "Nano-coating technology increasing photovoltaic efficiency by 18%." },
  { id: 3, title: "Autonomous Bridge Inspection Drones", category: "engineering", desc: "AI-powered drones for non-destructive structural analysis of bridges and tunnels." },
  { id: 4, title: "Plastic-to-Fuel Conversion System", category: "recycling", desc: "Pyrolysis-based reactor converting mixed plastic waste into clean fuel." },
  { id: 5, title: "Blockchain-Based Research Data Platform", category: "it", desc: "Decentralized platform ensuring integrity and traceability of scientific data." },
  { id: 6, title: "AI-Assisted Diagnostic Imaging", category: "medicine", desc: "Deep-learning models for early cancer detection from radiology scans." },
  { id: 7, title: "Urban Wetland Restoration Project", category: "ecology", desc: "Restoring urban wetlands to improve biodiversity and flood resilience." },
  { id: 8, title: "Hydrogen Fuel Cell Prototyping", category: "energy", desc: "Compact hydrogen fuel cells for portable and automotive applications." },
  { id: 9, title: "Robotic Welding Automation", category: "engineering", desc: "Vision-guided robotic welding systems for precision manufacturing." },
  { id: 10, title: "E-Waste Rare Metal Recovery", category: "recycling", desc: "Chemical-free extraction of gold and platinum group metals from circuit boards." },
  { id: 11, title: "Quantum-Safe Encryption Library", category: "it", desc: "Post-quantum cryptographic algorithms for secure communications." },
  { id: 12, title: "Wearable Cardiac Monitor", category: "medicine", desc: "Continuous ECG monitoring patch with AI-driven arrhythmia alerts." },
];

const categoryIcons: Record<string, typeof Leaf> = {
  ecology: Leaf, energy: Zap, engineering: Wrench, recycling: Recycle, it: Monitor, medicine: Heart,
};

const Catalogs = () => {
  const [active, setActive] = useState("all");
  const filtered = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Catalogs & Projects"
          subtitle="Explore developments, technologies, and research projects organized by field of innovation."
        />

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                active === c.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => {
            const Icon = categoryIcons[p.category];
            return (
              <div key={p.id} className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2 mb-3">
                  <Icon className="text-accent" size={18} />
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {categories.find((c) => c.id === p.category)?.label}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-semibold mb-2">{p.title}</h3>
                <p className="text-muted-foreground text-sm">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Catalogs;
