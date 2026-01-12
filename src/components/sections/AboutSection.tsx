import { MapPin, Calendar, Briefcase } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Profile Image */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 p-1">
                <div className="w-full h-full rounded-2xl bg-muted flex items-center justify-center text-muted-foreground">
                  <span className="text-lg">Your Photo</span>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/10 rounded-full blur-xl" />
            </div>
          </div>

          {/* About Content */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a passionate software engineer with expertise in building scalable 
              web applications and innovative solutions. With a strong foundation in 
              computer science and years of hands-on experience, I thrive on solving 
              complex problems and creating impactful digital experiences.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              My journey in tech has been driven by curiosity and a commitment to 
              continuous learning. I enjoy working with modern technologies and 
              contributing to projects that make a difference.
            </p>

            <div className="grid sm:grid-cols-3 gap-4 pt-4">
              <Card className="bg-background/50 border-border/50">
                <CardContent className="p-4 text-center">
                  <MapPin className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium text-foreground">Your City</p>
                </CardContent>
              </Card>
              
              <Card className="bg-background/50 border-border/50">
                <CardContent className="p-4 text-center">
                  <Calendar className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <p className="text-sm text-muted-foreground">Experience</p>
                  <p className="font-medium text-foreground">5+ Years</p>
                </CardContent>
              </Card>
              
              <Card className="bg-background/50 border-border/50">
                <CardContent className="p-4 text-center">
                  <Briefcase className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <p className="text-sm text-muted-foreground">Projects</p>
                  <p className="font-medium text-foreground">20+ Done</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
