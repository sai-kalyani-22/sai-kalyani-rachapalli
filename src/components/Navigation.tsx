import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import Lottie from "lottie-react";
import githubAnimation from "@/assets/animations/github.json";
import linkedinAnimation from "@/assets/animations/lottieflow-social-networks-15-6-0a66c2-easey.json";
import downloadAnimation from "@/assets/animations/download.json";

const navItems = [
  { label: "Experience", href: "#experience" },
  // { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Research", href: "#research" },
  { label: "Contact", href: "#contact" },
];

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="text-xl font-bold text-[rgb(74,74,74)] dark:text-white">
            Sai Kalyani Rachapalli
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.href)}
                className="text-muted-foreground hover:text-foreground dark:text-white dark:hover:text-white/90 transition-colors text-sm font-medium"
              >
                {item.label}
              </button>
            ))}
            <div className="flex items-center gap-2">
              <a
                href="https://www.linkedin.com/in/sai-kalyani-rachapalli/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="LinkedIn"
              >
                <Lottie 
                  animationData={linkedinAnimation} 
                  loop={true}
                  className="w-6 h-6"
                />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="GitHub"
              >
                <span className="block dark:invert w-11 h-11">
                  <Lottie 
                    animationData={githubAnimation} 
                    loop={true}
                    className="w-11 h-11"
                  />
                </span>
              </a>
            </div>
            <Button size="sm" className="gap-2 dark:text-white" asChild>
              <a href="/SaiKalyani_Resume.pdf" download className="dark:text-white">
                <span className="block invert w-4 h-4">
                  <Lottie
                    animationData={downloadAnimation}
                    loop={true}
                    className="w-4 h-4"
                  />
                </span>
                Resume
              </a>
            </Button>
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.href)}
                className="text-muted-foreground hover:text-foreground dark:text-white dark:hover:text-white/90 transition-colors py-2 text-left"
              >
                {item.label}
              </button>
              ))}
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://www.linkedin.com/in/sai-kalyani-rachapalli/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="LinkedIn"
                >
                  <Lottie 
                    animationData={linkedinAnimation} 
                    loop={true}
                    className="w-7 h-7"
                  />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="GitHub"
                >
                  <span className="block dark:invert w-11 h-11">
                    <Lottie 
                      animationData={githubAnimation} 
                      loop={true}
                      className="w-11 h-11"
                    />
                  </span>
                </a>
              </div>
              <Button size="sm" className="gap-2 mt-2 w-fit dark:text-white" asChild>
                <a href="/SaiKalyani_Resume.pdf" download className="dark:text-white">
                  <span className="block invert w-4 h-4">
                    <Lottie
                      animationData={downloadAnimation}
                      loop={true}
                      className="w-4 h-4"
                    />
                  </span>
                  Resume
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
