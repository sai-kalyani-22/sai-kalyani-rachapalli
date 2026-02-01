import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Lottie from "lottie-react";
import developerAnimation from "@/assets/animations/developer.json";
import mobileDevelopmentAnimation from "@/assets/animations/mobile-development.json";
import approvedServerAnimation from "@/assets/animations/approved-server.json";
import cloudAnimation from "@/assets/animations/cloud.json";
import toolAnimation from "@/assets/animations/tool.json";
import documentCertificateAnimation from "@/assets/animations/document-certificate.json";

const skillCategories = [
  {
    title: "Programming Languages",
    lottie: mobileDevelopmentAnimation,
    skills: ["Python", "SQL", "PL/SQL", "Unix Shell Scripting", "SQL Loader"],
  },
  {
    title: "Data Warehousing & ETL",
    lottie: approvedServerAnimation,
    skills: [
      "Informatica PowerCenter",
      "Informatica BDM",
      "Informatica IDQ",
      "Talend",
      "Snowflake",
      "Data Validation",
    ],
  },
  {
    title: "Python Data Libraries",
    lottie: mobileDevelopmentAnimation,
    skills: ["Pandas", "NumPy", "Seaborn", "Matplotlib"],
  },
  {
    title: "Big Data Technologies",
    lottie: cloudAnimation,
    skills: [
      "Hadoop",
      "HDFS",
      "Hive",
      "Impala",
      "Spark",
      "Kafka",
      "HBase",
      "Pig",
      "Sqoop",
      "Flume",
      "Cassandra",
      "Oozie",
      "HUE",
      "YARN",
      "Cloudera Manager",
    ],
  },
  {
    title: "Databases",
    lottie: approvedServerAnimation,
    skills: ["Oracle 12C/10g/11g", "MS SQL Server", "Teradata", "MySQL"],
  },
  {
    title: "BI & Visualization Tools",
    lottie: toolAnimation,
    skills: ["Tableau", "Power BI", "SAS"],
  },
  {
    title: "Tools & Methodologies",
    lottie: toolAnimation,
    skills: [
      "GitHub",
      "Autosys",
      "Talend",
      "Agile/Scrum",
      "Data Modeling",
      "Performance Tuning",
      "Data Governance",
    ],
  },
];

const certifications = [
  {
    name: "Master of Science",
    issuer: "Eastern Michigan University",
    year: "2015",
  },
  {
    name: "Bachelor of Science",
    issuer: "Acharya Nagarjuna University",
    year: "2012",
  },
  { name: "IEEE — Senior Member", issuer: "IEEE", year: "" },
  { name: "Sigma Xi — Full Member", issuer: "Sigma Xi", year: "" },
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-12 relative overflow-hidden">
      {/* Prominent Background Animation */}
      <div className="absolute top-10 right-10 w-80 h-80 opacity-15 pointer-events-none animate-float">
        <Lottie
          animationData={developerAnimation}
          loop={true}
          className="w-full h-full"
        />
      </div>
      <div
        className="absolute bottom-10 left-10 w-64 h-64 opacity-10 pointer-events-none animate-float"
        style={{ animationDelay: "1.5s" }}
      >
        <Lottie
          animationData={developerAnimation}
          loop={true}
          className="w-full h-full"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-20 h-20 opacity-20">
              <Lottie
                animationData={developerAnimation}
                loop={true}
                className="w-full h-full"
              />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Skills & Certifications
            </h2>
            <div className="w-20 h-20 opacity-20">
              <Lottie
                animationData={developerAnimation}
                loop={true}
                className="w-full h-full"
              />
            </div>
          </div>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto mb-10">
          {skillCategories.map((category, index) => (
            <Card
              key={index}
              className="hover:shadow-lg transition-all duration-300 hover:scale-105 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  {"lottie" in category && category.lottie ? (
                    <span
                      className={`inline-flex shrink-0 w-9 h-9 text-primary ${
                        category.lottie === cloudAnimation
                          ? "lottie-outline-bold"
                          : category.lottie === toolAnimation
                          ? "lottie-outline-medium"
                          : category.lottie === mobileDevelopmentAnimation
                          ? "lottie-outline-thin"
                          : "lottie-outline-only"
                      }`}
                    >
                      <Lottie
                        animationData={category.lottie}
                        loop={true}
                        className="w-9 h-9"
                      />
                    </span>
                  ) : (
                    <category.icon className="h-5 w-5 text-primary" />
                  )}
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <Badge
                      key={i}
                      variant="secondary"
                      className="hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Certifications */}
        <div className="max-w-6xl mx-auto">
          <h3 className="text-xl font-bold text-foreground mb-4 text-center">
            Certifications
          </h3>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-3">
            {certifications.map((cert, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-shadow"
              >
                <CardContent className="pt-6">
                  <div className="w-[144px] h-[144px] mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="inline-flex shrink-0 w-[128px] h-[128px] text-primary lottie-outline-only">
                      <Lottie
                        animationData={documentCertificateAnimation}
                        loop={true}
                        className="w-[128px] h-[128px]"
                      />
                    </span>
                  </div>
                  <h4 className="font-semibold text-foreground">{cert.name}</h4>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                  <Badge variant="outline" className="mt-2">
                    {cert.year}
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
