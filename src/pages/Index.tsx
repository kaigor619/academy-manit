import { Link } from "react-router-dom";
import { Users, Building2, Globe, Handshake, Lightbulb, GraduationCap } from "lucide-react";
import heroImage from "@/assets/hero-academy.jpg";
import SectionHeading from "@/components/SectionHeading";

const stats = [
{ label: "Member Countries", value: "40+" },
{ label: "Research Projects", value: "200+" },
{ label: "Academic Members", value: "500+" },
{ label: "Years of Excellence", value: "25+" }];


const boardMembers = [
{ name: "Prof. Dr. Alexander Petrov", role: "President", area: "Information Technologies" },
{ name: "Dr. Maria Gonzalez", role: "Vice President", area: "Ecology & Environment" },
{ name: "Prof. Hiroshi Tanaka", role: "Secretary General", area: "Engineering Sciences" },
{ name: "Dr. Elena Fischer", role: "Treasurer", area: "Medicine & Biotechnology" }];


const partners = [
"European Research Council",
"UNESCO Science Division",
"World Federation of Engineering",
"International Energy Agency",
"Global Health Initiative",
"Digital Innovation Alliance"];


const offices = [
{ city: "Vienna", country: "Austria" },
{ city: "Berlin", country: "Germany" },
{ city: "Tokyo", country: "Japan" },
{ city: "São Paulo", country: "Brazil" },
{ city: "New York", country: "USA" },
{ city: "Nairobi", country: "Kenya" }];


const Index = () => {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[75vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <img src={heroImage} alt="MANIT Academy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative z-10 text-center px-4 max-w-4xl animate-fade-in">
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-primary-foreground leading-tight mb-6">International Academy of Sciences and Innovative Technologies

          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/85 mb-8 max-w-2xl mx-auto">
            Uniting scientists, engineers, and innovators worldwide to drive technological progress and sustainable development.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/catalogs"
              className="px-8 py-3 bg-accent text-accent-foreground font-semibold rounded hover:bg-gold-dark transition-colors">

              Explore Catalogs
            </Link>
            <Link
              to="/contacts"
              className="px-8 py-3 border-2 border-primary-foreground/50 text-primary-foreground font-semibold rounded hover:bg-primary-foreground/10 transition-colors">

              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary text-primary-foreground py-10">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s) =>
          <div key={s.label}>
              <div className="text-3xl md:text-4xl font-heading font-bold text-accent">{s.value}</div>
              <div className="text-sm mt-1 text-primary-foreground/70">{s.label}</div>
            </div>
          )}
        </div>
      </section>

      {/* About */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="About the Academy"
            subtitle="MANIT is a leading international non-governmental scientific organization dedicated to advancing new information technologies, fostering cross-border research, and promoting innovation." />

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
            { icon: GraduationCap, title: "Academic Excellence", desc: "Bringing together top-tier scientists and researchers across disciplines." },
            { icon: Lightbulb, title: "Innovation & R&D", desc: "Developing cutting-edge technologies for ecology, energy, medicine, and IT." },
            { icon: Globe, title: "Global Impact", desc: "Operating through representative offices and partnerships across 6 continents." }].
            map((item) =>
            <div key={item.title} className="bg-card rounded-lg p-8 shadow-sm border border-border text-center hover:shadow-md transition-shadow">
                <item.icon className="mx-auto mb-4 text-accent" size={36} />
                <h3 className="font-heading text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Board of Directors */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <SectionHeading title="Board of Directors" subtitle="Leadership guiding MANIT's strategic vision and scientific mission." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {boardMembers.map((m) =>
            <div key={m.name} className="bg-card rounded-lg p-6 text-center shadow-sm border border-border">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary flex items-center justify-center">
                  <Users className="text-primary-foreground" size={24} />
                </div>
                <h4 className="font-heading font-semibold">{m.name}</h4>
                <p className="text-accent text-sm font-medium mt-1">{m.role}</p>
                <p className="text-muted-foreground text-xs mt-1">{m.area}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading title="Partners & Collaborators" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {partners.map((p) =>
            <div key={p} className="flex items-center gap-3 bg-card border border-border rounded-lg px-5 py-4">
                <Handshake className="text-accent shrink-0" size={20} />
                <span className="text-sm font-medium">{p}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Representative Offices */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <SectionHeading title="Representative Offices" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {offices.map((o) =>
            <div key={o.city} className="flex items-center gap-3 bg-card border border-border rounded-lg px-5 py-4">
                <Building2 className="text-accent shrink-0" size={20} />
                <span className="text-sm font-medium">{o.city}, {o.country}</span>
              </div>
            )}
          </div>
        </div>
      </section>
    </>);

};

export default Index;