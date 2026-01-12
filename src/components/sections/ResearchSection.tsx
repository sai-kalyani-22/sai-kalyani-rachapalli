import { FileText, ExternalLink, Calendar, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const publications = [
  {
    title: "Machine Learning Approaches for Real-Time Data Processing",
    venue: "International Conference on Machine Learning (ICML)",
    year: "2023",
    authors: ["Your Name", "Co-Author 1", "Co-Author 2"],
    abstract: "A comprehensive study on optimizing machine learning models for real-time data processing in distributed systems.",
    link: "#",
    type: "Conference Paper"
  },
  {
    title: "Scalable Microservices Architecture Patterns",
    venue: "IEEE Software Engineering Journal",
    year: "2022",
    authors: ["Your Name", "Co-Author 1"],
    abstract: "An analysis of modern microservices patterns and their impact on system scalability and maintainability.",
    link: "#",
    type: "Journal Article"
  },
  {
    title: "Efficient Algorithms for Graph-Based Recommendations",
    venue: "ACM RecSys Conference",
    year: "2021",
    authors: ["Your Name", "Co-Author 1", "Co-Author 2", "Co-Author 3"],
    abstract: "Novel graph algorithms for improving recommendation system performance and accuracy.",
    link: "#",
    type: "Conference Paper"
  }
];

export const ResearchSection = () => {
  return (
    <section id="research" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Research & Publications
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            My research focuses on software engineering, machine learning, and scalable systems.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {publications.map((pub, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between flex-wrap gap-2">
                  <div className="flex-1">
                    <Badge variant="secondary" className="mb-2">
                      <FileText className="h-3 w-3 mr-1" />
                      {pub.type}
                    </Badge>
                    <CardTitle className="text-xl leading-tight">
                      {pub.title}
                    </CardTitle>
                    <CardDescription className="mt-2 text-primary font-medium">
                      {pub.venue}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  {pub.abstract}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{pub.authors.join(", ")}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{pub.year}</span>
                  </div>
                </div>

                <Button variant="outline" size="sm" className="gap-2" asChild>
                  <a href={pub.link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4" />
                    View Publication
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
