import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Lottie from "lottie-react";
import developerAnimation from "@/assets/animations/developer.json";
import scrollDownAnimation from "@/assets/animations/lottieflow-scroll-down-06-677e6f-easey.json";
import locationAnimation from "@/assets/animations/lottieflow-ecommerce-14-16-e06c92-easey.json";
import domainsAnimation from "@/assets/animations/lottieflow-multimedia-8-4-e06c92-easey.json";
import experienceAnimation from "@/assets/animations/lottieflow-ecommerce-14-11-e06c92-easey.json";
import emailAnimation from "@/assets/animations/lottieflow-social-networks-16-9-FF6B9D-easey.json";
import downloadAnimation from "@/assets/animations/download.json";

export const HeroSection = () => {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToExperience = () => {
    document.querySelector("#experience")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-[85vh] flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Background gradient - Lemonade style */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/3" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
          {/* Text Content */}
          <div className="space-y-4 text-center lg:text-left">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full text-sm font-medium animate-fade-in text-[rgb(74,74,74)] dark:text-primary">
              Senior Data Engineer & Researcher
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight animate-fade-in">
              Hi, I'm{" "}
              <span className="text-primary">Sai Kalyani Rachapalli</span>
            </h1>
            
            <div className="space-y-3 text-base text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 animate-fade-in">
              <p>
                I'm a Senior Data Engineer & Researcher with 10+ years of experience delivering high-impact data solutions across finance, manufacturing, and healthcare. I specialize in building scalable ETL pipelines, real-time streaming systems, and analytics platforms using Informatica, SQL, Python, Snowflake, Spark, Kafka, and Power BI.
              </p>
              
              <p>
                I have a strong foundation in data integration, automation, performance tuning, and data warehousing, and I focus on improving reporting accuracy, reducing latency, and optimizing enterprise workflows. I'm also an active researcher with 18+ published papers, strong peer-review contributions (including IEEE journals), and professional memberships including IEEE Senior Member, ACM Member, and Sigma Xi Full Member.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-3 pt-2 animate-fade-in">
              <Card className="bg-background/50 border-border/50">
                <CardContent className="p-3 text-center">
                  <div className="flex items-center justify-center mb-1.5">
                    <Lottie 
                      animationData={locationAnimation} 
                      loop={true}
                      className="w-6 h-6"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">Location</p>
                  <p className="font-medium text-foreground text-sm">Charlotte, USA</p>
                </CardContent>
              </Card>
              
              <Card className="bg-background/50 border-border/50">
                <CardContent className="p-3 text-center">
                  <div className="flex items-center justify-center mb-1.5">
                    <Lottie 
                      animationData={experienceAnimation} 
                      loop={true}
                      className="w-6 h-6"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">Experience</p>
                  <p className="font-medium text-foreground text-sm">10+ Years</p>
                </CardContent>
              </Card>
              
              <Card className="bg-background/50 border-border/50">
                <CardContent className="p-3 text-center">
                  <div className="flex items-center justify-center mb-1.5">
                    <Lottie 
                      animationData={domainsAnimation} 
                      loop={true}
                      className="w-6 h-6"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">Domains</p>
                  <p className="font-medium text-foreground text-sm">Finance, Manufacturing, Healthcare</p>
                </CardContent>
              </Card>
            </div>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start animate-fade-in pt-2">
              <Button size="lg" className="gap-2 dark:text-white" asChild>
                <a href="/SaiKalyani_Resume.pdf" download className="dark:text-white">
                  <span className="block invert w-5 h-5">
                    <Lottie
                      animationData={downloadAnimation}
                      loop={true}
                      className="w-5 h-5"
                    />
                  </span>
                  Download Resume
                </a>
              </Button>
              <Button size="lg" variant="outline" onClick={scrollToContact} className="gap-2 dark:text-white dark:border-white/30 dark:hover:bg-white/10">
                <Lottie
                  animationData={emailAnimation}
                  loop={true}
                  className="w-6 h-6"
                />
                Contact Me
              </Button>
            </div>
          </div>

          {/* Profile Image with Animation */}
          <div className="flex justify-center lg:justify-end animate-fade-in">
            <div className="relative">
              <div className="w-96 h-96 md:w-[450px] md:h-[450px] lg:w-[600px] lg:h-[600px] rounded-2xl overflow-hidden relative">
                <img 
                  src="/profile-picture.jpg" 
                  alt="Sai Kalyani Rachapalli" 
                  className="w-full h-full rounded-2xl object-contain relative z-10"
                />
                {/* Animated background overlay */}
                <div className="absolute inset-0 z-0 opacity-20">
                  <Lottie 
                    animationData={developerAnimation} 
                    loop={true}
                    className="w-full h-full"
                  />
                </div>
              </div>
              {/* Decorative animated elements */}
              <div className="absolute -top-4 -right-4 w-32 h-32 opacity-30 animate-float">
                <Lottie 
                  animationData={developerAnimation} 
                  loop={true}
                  className="w-full h-full"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-40 h-40 opacity-20 animate-float" style={{ animationDelay: '1s' }}>
                <Lottie 
                  animationData={developerAnimation} 
                  loop={true}
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <button 
          onClick={scrollToExperience}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
        >
          <Lottie 
            animationData={scrollDownAnimation} 
            loop={true}
            className="w-12 h-12"
          />
        </button>
      </div>
    </section>
  );
};
