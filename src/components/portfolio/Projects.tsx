import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink, Droplets, Shield, BarChart3, Building, Box, Image } from "lucide-react";
import smart_system from '../../assets/smart-system3.jpg';
import smart_home from '../../assets/smart_home.png';
import dataAnalysis from '../../assets/dataAnalysis.jpg';
import hospital from '../../assets/hosipatal.png';
import salesdashboard from '../../assets/salesdashboard.jpg';
const projects = [
  {     
  title: "Sales Dashboard",     
  description: "Developed an interactive dashboard to track and analyze sales performance",     
  tech: "SQL , Power BI ",     
  img: salesdashboard,     
  icon: Box,     
  github: "https://github.com/MohamedGaith",     
  highlights: ["Real-time analytics", "Data visualization", "Customizable filters"]   
} ,{
    title: "Suicide Data Analysis",
    description: "Analyzed global suicide trends and social factors",
    tech: "MongoDB + Power BI",
    img: dataAnalysis,
    icon: BarChart3,
    github: "https://github.com/MohamedGaith",
    highlights: ["Global trends analysis", "Social factor correlation", "Interactive dashboards"]
  },

  {
    title: "Smart Irrigation System",
    description: "Reduced water consumption by 35% using soil sensors",
    tech: "ESP8266",
    img: smart_system,
    icon: Droplets,
    github: "https://github.com/MohamedGaith",
    highlights: ["35% water reduction", "Automated irrigation", "Soil moisture monitoring"]
  },
  {
    title: "Home Safety System",
    description: "Fire/gas detection with automatic response",
    tech: "ESP8266",
    img: smart_home,
    icon: Shield,
    github: "https://github.com/MohamedGaith",
    highlights: ["Real-time alerts", "Automatic response", "Multi-sensor detection"]
  },
  {
    title: "Hospital Management System",
    description: "Patient & appointment management (University Project)",
    tech: "SQL",
    img: hospital,
    icon: Building,
    github: "https://github.com/MohamedGaith",
    highlights: ["Patient management", "Appointment scheduling", "Database optimization"]
  },
  
];

export const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          
          <p className="text-center text-foreground/70 mb-12 max-w-2xl mx-auto">
            A collection of innovative solutions showcasing my expertise in IoT, data analysis, and software development
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <Card 
                key={project.title}
                className={`card-gradient card-shadow hover-lift transition-smooth animate-scale-in group`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="pb-4">
                  {/* Project Thumbnail Placeholder */}
                  <div className="w-full h-80 bg-primary/5 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-smooth">
                    <div className="text-center">
                      <img src={project.img} alt=""  />
                    </div>
                  </div>
                  
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <project.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg leading-tight">
                          {project.title}
                        </CardTitle>
                        <Badge variant="outline" className="mt-1">
                          {project.tech}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-smooth"
                        asChild
                      >
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} on GitHub`}
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <p className="text-foreground/80 mb-4">{project.description}</p>
                  
                  <div className="space-y-2">
                    {project.highlights.map((highlight) => (
                      <div key={highlight} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                        <span className="text-sm text-foreground/70">{highlight}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button
                    className="w-full mt-6 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
                    asChild
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      View on GitHub
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};