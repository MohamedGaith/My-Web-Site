import { Github, Linkedin, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-8 bg-primary/5 border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-foreground/70">
              © 2025 Mohamed Alaa Gaith. All rights reserved.
            </p>
            <p className="text-sm text-foreground/50">
              Built with passion for IoT and Data Science
            </p>
          </div>
          
          <div className="flex gap-4">
            <a
              href="https://linkedin.com/in/mohamed-alaa-6669672a4"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/60 hover:text-primary transition-smooth"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            
            <a
              href="https://github.com/MohamedGaith"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/60 hover:text-primary transition-smooth"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            
            <a
              href="mailto:mohamedlaa554@gmail.com"
              className="text-foreground/60 hover:text-primary transition-smooth"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};