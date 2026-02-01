import { useState, useMemo } from "react";
import { Send } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import Lottie from "lottie-react";
import developerAnimation from "@/assets/animations/developer.json";
import emailAnimation from "@/assets/animations/lottieflow-social-networks-16-9-FF6B9D-easey.json";
import locationAnimation from "@/assets/animations/lottieflow-ecommerce-14-16-e06c92-easey.json";

// Encode email to prevent bot detection
const encodeEmail = (email: string): string => {
  // Split email into parts and encode
  const [local, domain] = email.split('@');
  return `${local}${String.fromCharCode(64)}${domain}`;
};

// Decode email for display
const decodeEmail = (encoded: string): string => {
  return encoded.replace(String.fromCharCode(64), '@');
};

// Encoded email parts (using character codes to obfuscate)
const emailLocal = String.fromCharCode(114, 115, 97, 105, 107, 97, 108, 121, 97, 110, 105); // rsaikalyani
const emailDomain = String.fromCharCode(103, 109, 97, 105, 108, 46, 99, 111, 109); // gmail.com
const emailAddress = `${emailLocal}${String.fromCharCode(64)}${emailDomain}`;
const emailHref = `mailto:${emailAddress}`;

export const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Decode email for display
  const decodedEmail = useMemo(() => decodeEmail(emailAddress), []);
  
  const contactInfo = useMemo(() => [
    { 
      type: "lottie", 
      animation: emailAnimation, 
      label: "Email", 
      value: decodedEmail, 
      href: emailHref 
    },
    { 
      type: "lottie", 
      animation: locationAnimation, 
      label: "Location", 
      value: "Charlotte, NC, USA", 
      href: null 
    }
  ], [decodedEmail]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission (replace with actual backend call later)
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: "Message sent!",
      description: "Thank you for reaching out. I'll get back to you soon."
    });

    setFormData({ name: "", email: "", message: "" });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-12 relative overflow-hidden">
      {/* Prominent Background Animations */}
      <div className="absolute top-10 left-10 w-80 h-80 opacity-15 pointer-events-none animate-float">
        <Lottie 
          animationData={developerAnimation} 
          loop={true}
          className="w-full h-full"
        />
      </div>
      <div className="absolute bottom-10 right-10 w-72 h-72 opacity-12 pointer-events-none animate-float" style={{ animationDelay: '1.5s' }}>
        <Lottie 
          animationData={developerAnimation} 
          loop={true}
          className="w-full h-full"
        />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-20 h-20 opacity-25">
              <Lottie 
                animationData={developerAnimation} 
                loop={true}
                className="w-full h-full"
              />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Get In Touch
            </h2>
            <div className="w-20 h-20 opacity-25">
              <Lottie 
                animationData={developerAnimation} 
                loop={true}
                className="w-full h-full"
              />
            </div>
          </div>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto text-sm">
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Send a Message</CardTitle>
              <CardDescription className="text-sm">
                Fill out the form and I'll get back to you as soon as possible.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Your message..."
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <Button type="submit" className="w-full gap-2" disabled={isSubmitting}>
                  <Send className="h-4 w-4" />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Contact Information</CardTitle>
                <CardDescription className="text-sm">
                  You can also reach me through these channels.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="flex items-center justify-center">
                      <Lottie 
                        animationData={item.animation} 
                        loop={true}
                        className="w-7 h-7"
                      />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{item.label}</p>
                      {item.href ? (
                        <a 
                          href={item.href} 
                          className="font-medium text-foreground hover:text-primary transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="font-medium text-foreground">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
