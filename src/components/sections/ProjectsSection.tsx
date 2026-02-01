import { ExternalLink, Github, Folder } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-featured online shopping platform with real-time inventory, payment processing, and admin dashboard.",
    image: null,
    technologies: ["React", "Node.js", "PostgreSQL", "Stripe"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true
  },
  {
    title: "Task Management App",
    description: "Collaborative project management tool with real-time updates, team features, and analytics.",
    image: null,
    technologies: ["Next.js", "TypeScript", "Prisma", "WebSocket"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true
  },
  {
    title: "AI Content Generator",
    description: "AI-powered tool for generating marketing content, blog posts, and social media captions.",
    image: null,
    technologies: ["Python", "FastAPI", "OpenAI", "React"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true
  },
  {
    title: "Portfolio Website",
    description: "Personal portfolio website built with modern technologies and smooth animations.",
    image: null,
    technologies: ["React", "Tailwind", "Framer Motion"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false
  },
  {
    title: "Weather Dashboard",
    description: "Real-time weather tracking with forecasts, alerts, and location-based features.",
    image: null,
    technologies: ["Vue.js", "OpenWeather API", "Chart.js"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false
  },
  {
    title: "Chat Application",
    description: "Real-time messaging app with group chats, file sharing, and video calls.",
    image: null,
    technologies: ["React", "Socket.io", "WebRTC", "MongoDB"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false
  }
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-12 bg-gradient-to-b from-background to-primary/3">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto text-sm">
            Here are some of my recent projects. Each one was built with care and attention to detail.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              {/* Project Image Placeholder */}
              <div className="h-36 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                <Folder className="h-16 w-16 text-primary/40 group-hover:scale-110 transition-transform" />
              </div>

              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  {project.featured && (
                    <Badge className="bg-primary/10 text-primary">Featured</Badge>
                  )}
                </div>
                <CardDescription className="line-clamp-2">
                  {project.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <Badge key={i} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 gap-1" asChild>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4" />
                      Code
                    </a>
                  </Button>
                  <Button size="sm" className="flex-1 gap-1" asChild>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" />
                      Demo
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
