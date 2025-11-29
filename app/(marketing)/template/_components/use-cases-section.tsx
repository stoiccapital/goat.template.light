import { Container } from "../../_components/ui/container";
import { Sparkles, Zap, Target } from "lucide-react";

export function UseCasesSection() {
  const useCases = [
    {
      title: "[Use case name]",
      description:
        "[One-line description of how product solves this use case]",
      icon: Sparkles,
    },
    {
      title: "[Use case name]",
      description:
        "[One-line description of how product solves this use case]",
      icon: Zap,
    },
    {
      title: "[Use case name]",
      description:
        "[One-line description of how product solves this use case]",
      icon: Target,
    },
  ];

  return (
    <section className="py-20">
      <Container>
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12 tracking-tight">
          Built for [target audience]
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;
            return (
              <div
                key={index}
                className="p-6 rounded-xl border border-border bg-background shadow-sm hover:shadow-md transition-shadow ring-1 ring-border/40"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Icon className="w-4 h-4 text-muted-foreground" strokeWidth={2} />
                  <h3 className="text-lg font-medium text-foreground">{useCase.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  {useCase.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

