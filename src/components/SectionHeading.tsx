interface Props {
  title: string;
  subtitle?: string;
}

const SectionHeading = ({ title, subtitle }: Props) => (
  <div className="text-center mb-10">
    <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground">{title}</h2>
    <div className="section-divider mt-4 mb-4" />
    {subtitle && <p className="text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>}
  </div>
);

export default SectionHeading;
