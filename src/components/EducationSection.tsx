import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Calendar, Award } from "lucide-react";

const EducationSection = () => {
  const education = [
    {
      degree: "B.Tech (Mechanical Engineering)",
      institution: "Raghu Engineering College",
      period: "2020 – 2023",
      grade: "8.71/10",
      germanGrade: "1.64 in German grading system",
      icon: <GraduationCap className="h-6 w-6" />
    },
    {
      degree: "Diploma (Mechanical Engineering)",
      institution: "Aditya Polytechnic College",
      period: "2017 – 2020",
      grade: "Distinction",
      icon: <Award className="h-6 w-6" />
    },
    {
      degree: "Matriculation (Class X)",
      institution: "Z.P.P. High School",
      period: "2016-2017",
      grade: "First Class",
      icon: <Award className="h-6 w-6" />
    }
  ];

  return (
    <section id="education" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 text-primary border-primary/20">
            Education
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Academic Foundation
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {education.map((edu, index) => (
            <Card key={index} className="border-border shadow-card hover:shadow-engineering transition-all duration-300 hover:-translate-y-2">
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-gradient-primary text-primary-foreground p-2 rounded-lg">
                    {edu.icon}
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span className="text-sm">{edu.period}</span>
                  </div>
                </div>
                <CardTitle className="text-xl text-foreground leading-tight">
                  {edu.degree}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground font-medium mb-4">
                  {edu.institution}
                </p>
                <div className="space-y-2">
                  <Badge variant="secondary" className="bg-accent/10 text-accent">
                    {edu.grade}
                  </Badge>
                  {edu.germanGrade && (
                    <p className="text-sm text-muted-foreground">
                      {edu.germanGrade}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;