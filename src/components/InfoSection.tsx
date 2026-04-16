interface InfoSectionProps {
  title: string;
  children: React.ReactNode;
}

const InfoSection = ({ title, children }: InfoSectionProps) => (
  <section className="rounded-2xl border border-border bg-card p-6 md:p-8">
    <h2 className="mb-4 text-xl font-bold text-foreground">{title}</h2>
    <div className="text-sm leading-relaxed text-muted-foreground space-y-3">
      {children}
    </div>
  </section>
);

export default InfoSection;
