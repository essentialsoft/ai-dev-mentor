
import { ArrowRight, Sparkles } from "lucide-react";
import { MarkdownBody } from "@/components/MarkdownBody";
import homeDocument from "@/content/home.md";
import { contentIcon } from "@/lib/content-icons";
import type { ContentData, MarkdownDocument } from "@/lib/content-schema";

const { data: { hero }, html: introduction } = homeDocument as MarkdownDocument<ContentData<"home.md">>;

export const Hero = () => {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-primary/5 to-background">
      <div className="max-w-7xl mx-auto text-center">
        <div className="flex justify-center mb-6">
          <div className="flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm text-primary font-medium">{hero.badge}</span>
          </div>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
          {hero.lead}{" "}
          <span className="text-primary">{hero.emphasis}</span>
          <br />
          {hero.trailing}
        </h1>
        
        <MarkdownBody html={introduction} className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed" />
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <button className="bg-primary text-primary-foreground px-8 py-4 rounded-lg hover:bg-primary/90 transition-colors flex items-center space-x-2 font-semibold">
            <span>{hero.primaryAction}</span>
            <ArrowRight className="h-5 w-5" />
          </button>
          
          <button className="border border-border text-foreground px-8 py-4 rounded-lg hover:bg-muted transition-colors">
            {hero.secondaryAction}
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {hero.features.map(({ icon, title, description }) => {
            const Icon = contentIcon(icon);
            return (
              <div key={title} className="flex flex-col items-center space-y-4 p-6 bg-card rounded-lg border border-border hover:shadow-lg transition-shadow">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-card-foreground">{title}</h3>
                <p className="text-muted-foreground text-center text-sm">{description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
