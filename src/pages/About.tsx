import { BookOpen, CheckCircle } from "lucide-react";
import { MarkdownBody } from "@/components/MarkdownBody";
import { Navigation } from "@/components/Navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import aboutDocument from "@/content/about.md";
import { contentIcon } from "@/lib/content-icons";
import type { ContentData, MarkdownDocument } from "@/lib/content-schema";

const { data: about, html: introduction } = aboutDocument as MarkdownDocument<ContentData<"about.md">>;

const journeyColors = {
  Beginner: "bg-emerald-100 text-emerald-700",
  Intermediate: "bg-amber-100 text-amber-700",
  Advanced: "bg-red-100 text-red-700",
  Expert: "bg-red-100 text-red-700",
};

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div className="bg-primary/10 p-4 rounded-full">
                <BookOpen className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">{about.title}</h1>
            <MarkdownBody html={introduction} className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" />
          </div>

          <div className="mb-16">
            <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold text-foreground mb-4">{about.mission.title}</CardTitle>
                <CardDescription className="text-lg text-muted-foreground max-w-4xl mx-auto">
                  {about.mission.description}
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">{about.featuresTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {about.features.map(({ icon, title, description }) => {
                const Icon = contentIcon(icon);
                return (
                  <Card key={title} className="text-center hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="bg-primary/10 p-3 rounded-full w-fit mx-auto mb-4">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <CardTitle className="text-lg font-semibold">{title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm">{description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          <div className="mb-16 bg-muted/30 rounded-xl p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {about.stats.map(({ number, label }) => (
                <div key={label} className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">{number}</div>
                  <div className="text-sm text-muted-foreground">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">{about.learning.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-6">{about.learning.topicsTitle}</h3>
                <div className="space-y-3">
                  {about.learning.topics.map((topic) => (
                    <div key={topic} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-6">{about.learning.approachTitle}</h3>
                <div className="space-y-4">
                  {about.learning.approaches.map(({ icon, title, description }) => {
                    const Icon = contentIcon(icon);
                    return (
                      <div key={title} className="flex items-start space-x-3">
                        <Icon className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="font-medium text-foreground">{title}</h4>
                          <p className="text-sm text-muted-foreground">{description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">{about.journey.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {about.journey.steps.map(({ title, description, difficulty }, index) => (
                <Card key={title} className="text-center">
                  <CardHeader>
                    <div className={`${journeyColors[difficulty]} rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4`}>
                      <span className="font-bold">{index + 1}</span>
                    </div>
                    <CardTitle className="text-lg">{title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">{description}</p>
                    <Badge variant="secondary" className="mt-2">{difficulty}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="text-center">
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-4">{about.callToAction.title}</h2>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">{about.callToAction.description}</p>
                <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors font-semibold">
                  {about.callToAction.label}
                </button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
