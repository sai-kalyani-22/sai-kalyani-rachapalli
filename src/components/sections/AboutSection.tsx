import { MapPin, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Lottie from "lottie-react";
import calendarAnimation from "@/assets/animations/calendar.json";

export const AboutSection = () => {
  return (
    <section id="about" className="py-12 bg-gradient-to-b from-background to-primary/3">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            About Me
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
          {/* Profile Image */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-56 h-56 md:w-64 md:h-64 rounded-2xl overflow-hidden">
                <img 
                  src="/profile-picture.jpg" 
                  alt="Sai Kalyani Rachapalli" 
                  className="w-full h-full rounded-2xl object-contain"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/10 rounded-full blur-xl" />
            </div>
          </div>

          {/* About Content */}
          <div className="space-y-4">
            <p className="text-base text-muted-foreground leading-relaxed">
              I'm Sai Kalyani Rachapalli, a Senior Data Engineer & Researcher with 10+ years of experience delivering high-impact data solutions across finance, manufacturing, and healthcare. I specialize in building scalable ETL pipelines, real-time streaming systems, and analytics platforms using Informatica, SQL, Python, Snowflake, Spark, Kafka, and Power BI.
            </p>
            
            <p className="text-base text-muted-foreground leading-relaxed">
              I have a strong foundation in data integration, automation, performance tuning, and data warehousing, and I focus on improving reporting accuracy, reducing latency, and optimizing enterprise workflows. I'm also an active researcher with 18+ published papers, strong peer-review contributions (including IEEE journals), and professional memberships including IEEE Senior Member, ACM Member, and Sigma Xi Full Member.
            </p>

            <div className="grid sm:grid-cols-3 gap-3 pt-2">
              <Card className="bg-background/50 border-border/50">
                <CardContent className="p-4 text-center">
                  <MapPin className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium text-foreground">Charlotte, USA</p>
                </CardContent>
              </Card>
              
              <Card className="bg-background/50 border-border/50">
                <CardContent className="p-4 text-center">
                  <Calendar className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <p className="text-sm text-muted-foreground">Experience</p>
                  <p className="font-medium text-foreground">10+ Years</p>
                </CardContent>
              </Card>
              
              <Card className="bg-background/50 border-border/50">
                <CardContent className="p-4 text-center">
                  <div className="flex justify-center mb-2">
                    <Lottie animationData={calendarAnimation} loop={true} className="w-6 h-6" />
                  </div>
                  <p className="text-sm text-muted-foreground">Domains</p>
                  <p className="font-medium text-foreground">Finance, Manufacturing, Healthcare</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
