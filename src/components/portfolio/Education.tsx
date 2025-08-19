import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Calendar } from "lucide-react";

export const Education = () => {
  return (
    <section id="education" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center section-slide-left">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Education
            </span>
          </h2>
          
          <Card className="card-gradient card-shadow hover-lift transition-elegant section-slide-right">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0 zoom-in-animation">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center pulse-glow floating">
                    <GraduationCap className="w-8 h-8 text-primary icon-bounce" />
                  </div>
                </div>
                
                <div className="flex-grow fade-slide-up">
                  <h3 className="text-xl md:text-2xl font-bold mb-2 stagger-drop">
                    Bachelor's Degree in Computer Science and Artificial Intelligence
                  </h3>
                  
                  <h4 className="text-lg text-primary font-semibold mb-3 stagger-drop">
                    Faculty of Computers and Information, Menoufia National University
                  </h4>
                  
                  <div className="flex flex-col md:flex-row gap-4 mb-4">
                    <div className="flex items-center gap-2 text-foreground/70 stagger-drop hover-lift transition-elegant">
                      <Calendar className="w-4 h-4 icon-drop" />
                      <span>Expected Graduation: 2026 (Currently in 4th year)</span>
                    </div>
                  </div>
                  
                  <div className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold rotate-in-animation hover-scale transition-elegant">
                    Specialization: Internet of Things (IoT)
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};