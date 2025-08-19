import { Card, CardContent } from "@/components/ui/card";
import { Briefcase, Calendar, TrendingUp, BarChart3 } from "lucide-react";

export const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Work Experience
            </span>
          </h2>
          
          <Card className="card-gradient card-shadow hover-lift transition-smooth">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <Briefcase className="w-8 h-8 text-primary" />
                  </div>
                </div>
                
                <div className="flex-grow">
                  <h3 className="text-xl md:text-2xl font-bold mb-2">Data Analysis Intern</h3>
                  
                  <h4 className="text-lg text-primary font-semibold mb-3">
                    Digital Egypt Initiative
                  </h4>
                  
                  <div className="flex items-center gap-2 text-foreground/70 mb-6">
                    <Calendar className="w-4 h-4" />
                    <span>Jul 2025 – Present</span>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <TrendingUp className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-foreground/80">
                          Processed <span className="font-bold text-accent">1M+ data records daily</span> using PySpark
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <BarChart3 className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-foreground/80">
                          Built Power BI dashboards reducing analysis time by <span className="font-bold text-accent">40%</span>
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