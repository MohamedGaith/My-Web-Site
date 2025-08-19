import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Users, Target } from "lucide-react";

const achievements = [
  {
    title: "Programming Excellence",
    achievement: "1st Place – University Programming Competitions",
    icon: Trophy,
    category: "Academic",
    year: "2024",
    description: "Demonstrated exceptional problem-solving skills in competitive programming"
  },
  {
    title: "Leadership Role",
    achievement: "Orientation Team Member – Faculty of Computers & AI",
    icon: Users,
    category: "Leadership",
    year: "2024",
    description: "Guided new students and facilitated their integration into university life"
  },
  {
    title: "Sports Champion",
    achievement: "Football Tournament Champion – University Level",
    icon: Medal,
    category: "Sports",
    year: "2024",
    description: "Led team to victory in university-wide football tournament"
  }
];

export const Achievements = () => {
  return (
    <section id="achievements" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Achievements & Recognition
            </span>
          </h2>
          
          <p className="text-center text-foreground/70 mb-12 max-w-2xl mx-auto">
            Highlights of my accomplishments across academics, leadership, and extracurricular activities
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <Card 
                key={achievement.title}
                className={`card-gradient card-shadow hover-lift transition-smooth animate-scale-in group`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-smooth">
                    <achievement.icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-lg leading-tight">
                    {achievement.title}
                  </CardTitle>
                  <div className="flex justify-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {achievement.category}
                    </Badge>
                    <Badge variant="secondary" className="bg-accent/10 text-accent text-xs">
                      {achievement.year}
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="text-center pt-0">
                  <h3 className="font-semibold text-foreground/90 mb-3 leading-snug">
                    {achievement.achievement}
                  </h3>
                  
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    {achievement.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};