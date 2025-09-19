import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Calendar, MapPin, ChevronRight } from "lucide-react";

const ExperienceSection = () => {
  const experiences = [
    {
      title: "Mechanical Design Engineer",
      company: "Defence Research and Development Organisation (DRDO)",
      location: "Hyderabad",
      period: "16/01/2024 – 31/08/2025",
      type: "Full-time",
      responsibilities: [
        "Design & analysis of aerospace/defense components",
        "Multidisciplinary collaboration on critical projects",
        "Material selection for lightweight structures",
        "Simulation & optimization of engineering systems",
        "Technical documentation and reporting"
      ]
    },
    {
      title: "Intern",
      company: "Hero Automobiles",
      location: "Hyderabad",
      period: "01/2023 – 02/2023",
      type: "Internship",
      responsibilities: [
        "Exposure to automotive design processes",
        "Manufacturing and assembly operations",
        "Quality inspection procedures",
        "Lean manufacturing practices",
        "Process optimization techniques"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 text-primary border-primary/20">
            Experience
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Professional Journey
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto"></div>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="border-border shadow-card hover:shadow-engineering transition-shadow duration-300">
              <CardHeader className="pb-4">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex items-start space-x-4">
                    <div className="bg-gradient-primary text-primary-foreground p-3 rounded-lg mt-1">
                      <Briefcase className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-xl text-foreground mb-2">
                        {exp.title}
                      </CardTitle>
                      <p className="text-lg font-semibold text-primary mb-2">
                        {exp.company}
                      </p>
                      <div className="flex flex-wrap gap-4 text-muted-foreground">
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          <span className="text-sm">{exp.location}</span>
                        </div>
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          <span className="text-sm">{exp.period}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-accent/10 text-accent self-start lg:self-center">
                    {exp.type}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <h4 className="font-semibold text-foreground mb-4">Key Contributions:</h4>
                <ul className="space-y-3">
                  {exp.responsibilities.map((responsibility, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <ChevronRight className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;