interface InfoSectionProps {
  title: string;
  children: React.ReactNode;
}

const InfoSection = ({ title, children }: InfoSectionProps) => (
  <section className="rounded-[2rem] border border-white bg-white/60 backdrop-blur-xl p-8 md:p-10 shadow-[0_25px_50px_-20px_hsl(var(--accent)/0.18)]">
    <h2 className="mb-5 text-2xl md:text-3xl font-bold text-primary">{title}</h2>
    <div className="text-base leading-relaxed text-foreground/70 space-y-4">
      {children}
    </div>
  </section>
);

export default InfoSection;
