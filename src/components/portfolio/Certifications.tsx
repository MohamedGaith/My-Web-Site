import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Calendar } from "lucide-react";

const certifications = [
  {
    title: "Data Analysis",
    issuer: "Digital Egypt Initiative",
    year: "2025",
    category: "Data Science"
  },
  {
    title: "Adobe Illustrator",
    issuer: "Graphic Town",
    year: "2024",
    category: "Design"
  },
  {
    title: "Blockchain Fundamentals",
    issuer: "Online Course",
    year: "2025",
    category: "Blockchain"
  }
];

export const Certifications = () => {
  return (
    <section id="certifications" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <Card 
                key={cert.title}
                className={`card-gradient card-shadow hover-lift transition-smooth animate-scale-in`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8 text-primary" />
                  </div>
                  
                  <h3 className="text-lg font-bold mb-2">{cert.title}</h3>
                  
                  <p className="text-foreground/80 mb-3">{cert.issuer}</p>
                  
                  <div className="flex items-center justify-center gap-2 mb-4 text-sm text-foreground/60">
                    <Calendar className="w-4 h-4" />
                    <span>{cert.year}</span>
                  </div>
                  
                  <Badge 
                    variant="secondary"
                    className="bg-accent/10 text-accent"
                  >
                    {cert.category}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};