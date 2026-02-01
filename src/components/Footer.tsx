export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-6 border-t border-border bg-gradient-to-b from-background to-primary/3">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Sai Kalyani Rachapalli. All rights reserved.
          </p>
          
        </div>
      </div>
    </footer>
  );
};
