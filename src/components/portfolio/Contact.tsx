import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Github, 
  Linkedin,
  Trophy
} from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "mohamedlaa554@gmail.com",
    href: "mailto:mohamedlaa554@gmail.com"
  },
  {
    icon: Phone,
    label: "WhatsApp",
    value: "01272052125",
    href: "https://wa.me/201272052125"
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Menoufia, Egypt",
    href: null
  }
];


export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create mailto link with form data
    const subject = encodeURIComponent(formData.subject || "Portfolio Contact");
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    const mailtoLink = `mailto:mohamedlaa554@gmail.com?subject=${subject}&body=${body}`;
    
    window.location.href = mailtoLink;
    
    toast({
      title: "Email client opened",
      description: "Your message has been prepared in your email client.",
    });
    
    // Reset form
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h2>
          
          <p className="text-center text-foreground/70 mb-12 max-w-2xl mx-auto">
            Let's collaborate on innovative IoT solutions and data-driven projects. I'm always excited to discuss new opportunities!
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Information */}
            <div className="slide-in-left">
              <Card className="card-gradient card-shadow hover-lift">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-primary floating" />
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <div key={info.label} className={`flex items-center gap-3 stagger-animation`} style={{animationDelay: `${index * 0.1}s`}}>
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover-scale">
                        <info.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-foreground/60">{info.label}</p>
                        {info.href ? (
                          <a 
                            href={info.href} 
                            target={info.label === "WhatsApp" ? "_blank" : undefined}
                            rel={info.label === "WhatsApp" ? "noopener noreferrer" : undefined}
                            className="text-foreground hover:text-primary transition-elegant hover-lift"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-foreground">{info.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  <div className="pt-4 border-t">
                    <div className="flex gap-4">
                      <Button
                        variant="outline"
                        size="icon"
                        className="hover-lift transition-elegant pulse-glow"
                        asChild
                      >
                        <a
                          href="https://linkedin.com/in/mohamed-alaa-6669672a4"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="LinkedIn Profile"
                        >
                          <Linkedin className="w-4 h-4" />
                        </a>
                      </Button>
                      
                      <Button
                        variant="outline"
                        size="icon"
                        className="hover-lift transition-elegant pulse-glow"
                        asChild
                      >
                        <a
                          href="https://github.com/MohamedGaith"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="GitHub Profile"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Contact Form */}
            <div className="slide-in-right">
              <Card className="card-gradient card-shadow hover-lift">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Send className="w-5 h-5 text-primary floating" />
                    Send a Message
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        placeholder="Your Name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="transition-elegant hover-lift"
                        required
                      />
                      <Input
                        type="email"
                        placeholder="Your Email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="transition-elegant hover-lift"
                        required
                      />
                    </div>
                    
                    <Input
                      placeholder="Subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="transition-elegant hover-lift"
                      required
                    />
                    
                    <Textarea
                      placeholder="Your message..."
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={5}
                      className="transition-elegant hover-lift"
                      required
                    />
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-primary hover:bg-primary/90 tech-shadow hover-lift transition-elegant pulse-glow"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};