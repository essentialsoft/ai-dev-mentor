import { ExternalLink } from "lucide-react";
import { MarkdownBody } from "@/components/MarkdownBody";
import { Navigation } from "@/components/Navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import resourceDocument from "@/content/training-resources.md";
import { contentIcon } from "@/lib/content-icons";
import type { ContentData, MarkdownDocument } from "@/lib/content-schema";

const { data: resources, html: introduction } =
  resourceDocument as MarkdownDocument<ContentData<"training-resources.md">>;

function ContactHR() {
  return (
    <Button size="sm" variant="outline" asChild>
      <a href={resources.hr.href} aria-label={resources.hr.ariaLabel}>{resources.hr.label}</a>
    </Button>
  );
}

export default function TrainingResources() {
  const { freeTraining, licensedTraining, enterpriseTools, certification, support } = resources;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">{resources.title}</h1>
          <p className="text-2xl font-semibold text-primary mb-6">{resources.tagline}</p>
          <MarkdownBody html={introduction} className="text-lg text-muted-foreground" />
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8">{resources.actionsTitle}</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {resources.actions.map(({ title, description }) => (
              <Card key={title} className="border-2 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-xl">{title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8">{freeTraining.title}</h2>
          <h3 className="text-2xl font-semibold text-foreground mb-6">{freeTraining.subtitle}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {freeTraining.items.map((resource) => (
              <Card key={resource.name} className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">{resource.name}</CardTitle>
                  <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                    {resource.type}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{resource.description}</p>
                  <div className="mt-4">
                    <Button size="sm" variant="outline" asChild>
                      <a href={resource.link}>{freeTraining.startLabel}</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-4">{licensedTraining.title}</h2>
          <p className="text-muted-foreground mb-8">{licensedTraining.description}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {licensedTraining.items.map((platform) => (
              <Card key={platform.name} className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">{platform.name}</CardTitle>
                  <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                    {licensedTraining.licenseLabel}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{platform.description}</p>
                  <ContactHR />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8">{enterpriseTools.title}</h2>
          <p className="text-muted-foreground mb-8">{enterpriseTools.description}</p>
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b bg-muted/50">
                    <tr>
                      <th className="text-left p-4 font-semibold">Tool</th>
                      <th className="text-left p-4 font-semibold">Purpose</th>
                      <th className="text-left p-4 font-semibold">POC Contact</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enterpriseTools.tools.map((tool) => (
                      <tr key={tool.name} className="border-b hover:bg-muted/25">
                        <td className="p-4 font-medium">{tool.name}</td>
                        <td className="p-4 text-muted-foreground">{tool.purpose}</td>
                        <td className="p-4">
                          <Button size="sm" variant="outline">Contact {tool.contact}</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8">{certification.title}</h2>
          <p className="text-muted-foreground mb-8">{certification.description}</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {certification.steps.map(({ title, description, instructions }, index) => (
              <Card key={title} className="border-2 border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-4 text-xl">
                    <span className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold shrink-0">
                      {index + 1}
                    </span>
                    {title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="ml-10">
                  <p className="text-muted-foreground mb-4">{description}</p>
                  <ol className="list-decimal list-inside text-muted-foreground mb-4 space-y-2">
                    {instructions.map((instruction) => <li key={instruction}>{instruction}</li>)}
                  </ol>
                  <ContactHR />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="bg-primary/5 border border-primary/10 rounded-2xl p-12 mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-6 text-center">{support.title}</h2>
          <p className="text-xl text-center text-muted-foreground mb-8">{support.description}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {support.items.map(({ icon, title, description, action }) => {
              const Icon = contentIcon(icon);
              return (
                <Card key={title}>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Icon className="h-5 w-5 text-primary" />
                      <span>{title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{description}</p>
                    <Button size="sm" variant="outline" asChild>
                      <a href={action.href} aria-label={action.ariaLabel}>
                        <ExternalLink className="h-4 w-4 mr-2" />
                        {action.label}
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
