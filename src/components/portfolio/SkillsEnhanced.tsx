import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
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
    title: "Data & Analytics",
    icon: Database,
    skills: [
      { name: "Python (Pandas, NumPy)", level: 90 },
      { name: "SQL", level: 85 },
      { name: "Apache Spark", level: 80 },
      { name: "Power BI", level: 85 },
      { name: "Excel", level: 95 },
      { name: "Kafka", level: 70 }
    ]
  },
  {
    title: "Programming & Software",
    icon: Code,
    skills: [
      { name: "Java (basic)", level: 60 },
      { name: "GitHub", level: 85 },
      { name: "SOLID principles", level: 75 }
    ]
  },
  {
    title: "IoT Development",
    icon: Cpu,
    skills: [
      { name: "Arduino", level: 90 },
      { name: "ESP8266", level: 85 }
    ]
  },
  {
    title: "Design & Visualization",
    icon: Palette,
    skills: [
      { name: "Adobe Illustrator", level: 80 },
      { name: "Autodesk Maya", level: 75 }
    ]
  },
  {
    title: "Blockchain",
    icon: Link,
    skills: [
      { name: "Solidity (basic)", level: 50 }
    ]
  },
  {
    title: "Languages",
    icon: Languages,
    skills: [
      { name: "Arabic (Native)", level: 100 },
      { name: "English (Very Good)", level: 85 }
    ]
  }
];

export const SkillsEnhanced = () => {
  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center section-slide-right">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Skills & Technologies
            </span>
          </h2>
          
          <p className="text-center text-foreground/70 mb-12 max-w-2xl mx-auto fade-slide-up">
            A comprehensive overview of my technical skills and proficiency levels
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skillCategories.map((category, index) => (
              <Card 
                key={category.title} 
                className={`card-gradient card-shadow hover-lift transition-elegant ${index % 2 === 0 ? 'section-slide-left' : 'section-slide-right'} stagger-drop`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-lg hover-scale transition-elegant">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center pulse-glow">
                      <category.icon className="w-5 h-5 text-primary icon-bounce" />
                    </div>
                    {category.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name} className="space-y-2 hover-lift transition-elegant drop-animation" style={{animationDelay: `${(index * 0.1) + (skillIndex * 0.05)}s`}}>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-foreground/80">
                          {skill.name}
                        </span>
                        <Badge 
                          variant="secondary"
                          className="bg-accent/10 text-accent text-xs pulse-glow hover-scale transition-elegant"
                        >
                          {skill.level}%
                        </Badge>
                      </div>
                      <Progress 
                        value={skill.level} 
                        className="h-2 hover-scale transition-elegant"
                        style={{ 
                          animationDelay: `${(index * 0.1) + (skillIndex * 0.05)}s` 
                        }}
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};