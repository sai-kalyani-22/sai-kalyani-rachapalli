import { ArrowDown, Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import Lottie from "lottie-react";
import developerAnimation from "@/assets/animations/developer.json";

export const HeroSection = () => {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium animate-fade-in">
              Software Engineer
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight animate-fade-in">
              Hi, I'm{" "}
              <span className="text-primary">Your Name</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 animate-fade-in">
              A passionate software engineer crafting innovative solutions and building 
              impactful digital experiences. Specialized in full-stack development and 
              emerging technologies.
            </p>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start animate-fade-in">
              <Button size="lg" className="gap-2">
                <Download className="h-5 w-5" />
                Download Resume
              </Button>
              <Button size="lg" variant="outline" onClick={scrollToContact} className="gap-2">
                <Mail className="h-5 w-5" />
                Contact Me
              </Button>
            </div>
          </div>

          {/* Lottie Animation */}
          <div className="flex justify-center lg:justify-end animate-fade-in">
            <div className="w-full max-w-md lg:max-w-lg">
              <Lottie 
                animationData={developerAnimation} 
                loop={true}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <button 
          onClick={scrollToAbout}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer"
        >
          <ArrowDown className="h-6 w-6 text-muted-foreground" />
        </button>
      </div>
    </section>
  );
};
