import { Sun } from "lucide-react";
import Lottie from "lottie-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/useTheme";
import lowBrightnessAnimation from "@/assets/animations/low-brightness.json";

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="rounded-full"
    >
      {theme === "dark" ? (
        <Sun className="h-5 w-5 transition-all" />
      ) : (
        <Lottie
          animationData={lowBrightnessAnimation}
          loop={true}
          className="h-12 w-12"
        />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
};
