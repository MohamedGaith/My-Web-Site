import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Code, 
  Database, 
  Palette, 
  Cpu, 
  Link, 
  Languages 
} from "lucide-react";

const skillCategories = [
  {
    title: "Technical",
    icon: Database,
    skills: ["Python (Pandas, NumPy)", "SQL", "Apache Spark", "Kafka", "Excel", "Power BI"]
  },
  {
    title: "Programming",
    icon: Code,
    skills: ["Java (basic)", "GitHub", "SOLID principles"]
  },
  {
    title: "Design",
    icon: Palette,
    skills: ["Adobe Illustrator", "Autodesk Maya"]
  },
  {
    title: "IoT",
    icon: Cpu,
    skills: ["Arduino", "ESP8266"]
  },
  {
    title: "Blockchain",
    icon: Link,
    skills: ["Solidity (basic)"]
  },
  {
    title: "Languages",
    icon: Languages,
    skills: ["Arabic (Native)", "English (Very Good)"]
  }
];

export const Skills = () => {
  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Skills & Technologies
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <Card 
                key={category.title} 
                className={`card-gradient card-shadow hover-lift transition-smooth animate-scale-in`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-lg">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <category.icon className="w-5 h-5 text-primary" />
                    </div>
                    {category.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge 
                        key={skill} 
                        variant="secondary"
                        className="bg-accent/10 text-accent hover:bg-accent/20 transition-smooth"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};