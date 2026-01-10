import { AnimatedSection } from './AnimatedSection';

interface SectionHeaderProps {
  subtitle?: string;
  title: string;
  highlightedWord?: string;
  description?: string;
  centered?: boolean;
}

export const SectionHeader = ({
  subtitle,
  title,
  highlightedWord,
  description,
  centered = true,
}: SectionHeaderProps) => {
  const renderTitle = () => {
    if (!highlightedWord) {
      return <span>{title}</span>;
    }

    const parts = title.split(highlightedWord);
    return (
      <>
        {parts[0]}
        <span className="text-primary">{highlightedWord}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <AnimatedSection className={centered ? 'text-center' : ''}>
      {subtitle && (
        <p className="text-primary text-sm font-medium font-['Inter'] tracking-widest uppercase mb-4">
          {subtitle}
        </p>
      )}
      <h2 className="font-['Inter'] text-3xl md:text-4xl lg:text-5xl font-semibold mb-6">
        {renderTitle()}
      </h2>
      {description && (
        <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      )}
    </AnimatedSection>
  );
};
