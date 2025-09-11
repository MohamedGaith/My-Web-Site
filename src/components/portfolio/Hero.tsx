import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export const Hero = () => {
  return (
    <section 
      id="hero" 
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="absolute inset-0 bg-background/20 hero-gradient"></div>
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="text-center section-slide-right">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 zoom-in-animation">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Mohamed Alaa Gaith
            </span>
          </h1>
          
          <h2 className="text-xl md:text-2xl lg:text-3xl text-foreground/80 mb-2 font-light fade-slide-up">
  IoT & Data Science Engineer | Python & Power BI Enthusiast
</h2>
<p className="text-base md:text-lg text-foreground/60 italic mb-6 fade-slide-up">
  I transform IoT data into smart solutions that save resources and accelerate decision-making.
</p>

          
          <div className="flex flex-wrap justify-center items-center gap-6 mb-12 text-foreground/70 fade-slide-down">
            <div className="flex items-center gap-2 stagger-drop">
              <MapPin className="w-4 h-4 icon-drop" />
              <span>Menoufia, Egypt</span>
            </div>
            <div className="flex items-center gap-2 stagger-drop">
              <Phone className="w-4 h-4 icon-drop" />
              <a href="https://wa.me/201272052125" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-elegant">
                01272052125
              </a>
            </div>
            <div className="flex items-center gap-2 stagger-drop">
              <Mail className="w-4 h-4 icon-drop" />
              <a href="mailto:mohamedlaa554@gmail.com" className="hover:text-primary transition-elegant">
                mohamedlaa554@gmail.com
              </a>
            </div>
          </div>
          
          <div className="flex justify-center gap-4 mb-12 section-slide-left">
            <Button
              variant="outline"
              size="icon"
              className="w-12 h-12 rounded-full hover-lift transition-elegant pulse-glow stagger-drop"
              asChild
            >
              <a
                href="https://linkedin.com/in/mohamed-alaa-6669672a4"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5 icon-bounce" />
              </a>
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              className="w-12 h-12 rounded-full hover-lift transition-elegant pulse-glow stagger-drop"
              asChild
            >
              <a
                href="https://github.com/MohamedGaith"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
              >
                <Github className="w-5 h-5 icon-bounce" />
              </a>
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              className="w-12 h-12 rounded-full hover-lift transition-elegant pulse-glow stagger-drop"
              asChild
            >
              <a href="mailto:mohamedlaa554@gmail.com" aria-label="Send Email">
                <Mail className="w-5 h-5 icon-bounce" />
              </a>
            </Button>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center rotate-in-animation">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground tech-shadow hover-lift transition-elegant pulse-glow"
              asChild
            >
              <a href="#projects">View My Work</a>
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="hover-lift transition-elegant hover-rotate"
              asChild
            >
              <a href="#contact">Get In Touch</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};