import { Card, CardContent } from "@/components/ui/card";
import { Target, Zap, Code2, Brain, User } from "lucide-react";
// import personal_img from '../../assets/images/personal.png';
import personal_img from "../../assets/personal2.png"
export const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center section-slide-left">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          
          <Card className="card-gradient card-shadow hover-lift transition-elegant mb-12 section-slide-right">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                <div className="flex justify-center zoom-in-animation">
                    <img src={personal_img} alt="Personal Image" className="rounded-full w-64 object-cover h-70" />
                </div>
                
                {/* About Content */}
                <div className="lg:col-span-2 fade-slide-up">
                  <div className="mb-8">
                    <p className="text-lg text-foreground/80 leading-relaxed mb-4 stagger-drop">
                      IoT and Data Science Engineer specialized in building smart systems using Arduino and ESP32. 
                      Passionate about analyzing data and building innovative tech solutions using Python and Power BI.
                    </p>
                    <p className="text-foreground/70 leading-relaxed stagger-drop">
                      Currently pursuing my Bachelor's in Computer Science & AI with a specialization in Internet of Things. 
                      I combine technical expertise with creative problem-solving to develop solutions that make a real impact.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-start gap-4 stagger-drop hover-lift transition-elegant">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center pulse-glow">
                        <Target className="w-6 h-6 text-primary icon-bounce" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Mission-Driven</h3>
                        <p className="text-foreground/70 text-sm">
                          Building innovative solutions that solve real-world problems through technology.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4 stagger-drop hover-lift transition-elegant">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center pulse-glow">
                        <Zap className="w-6 h-6 text-primary icon-bounce" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Innovation Focus</h3>
                        <p className="text-foreground/70 text-sm">
                          Always exploring cutting-edge technologies in IoT and data science.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4 stagger-drop hover-lift transition-elegant">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center pulse-glow">
                        <Code2 className="w-6 h-6 text-primary icon-bounce" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Technical Excellence</h3>
                        <p className="text-foreground/70 text-sm">
                          Committed to writing clean, efficient code and following best practices.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4 stagger-drop hover-lift transition-elegant">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center pulse-glow">
                        <Brain className="w-6 h-6 text-primary icon-bounce" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Continuous Learning</h3>
                        <p className="text-foreground/70 text-sm">
                          Always learning new technologies and improving existing skills.
                        </p>
                      </div>
                    </div>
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