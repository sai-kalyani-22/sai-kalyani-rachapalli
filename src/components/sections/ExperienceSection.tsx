import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Lottie from "lottie-react";
import developerAnimation from "@/assets/animations/developer.json";
import calendarAnimation from "@/assets/animations/calendar.json";

const experiences = [
  {
    title: "Sr. ETL Developer",
    company: "Everbank",
    period: "05/2025 – Present",
    location: "Charlotte, NC, United States",
    description: "Engineered and maintained robust ETL pipelines to support FIS domestic deposit systems, ensuring high-availability data feeds for real-time reconciliation, compliance tracking, and financial reporting.",
    achievements: [
      "FIS Domestic Deposits: Engineered and maintained robust ETL pipelines to support FIS domestic deposit systems, ensuring high-availability data feeds for real-time reconciliation, compliance tracking, and financial reporting across internal banking applications",
      "Contact Center WFM: Designed scalable data integration solutions for Contact Center Workforce Management platforms, enabling predictive staffing by aggregating historical call volumes, agent metrics, and scheduling data across multi-channel systems",
      "Contact Center Analytics: Developed automated ETL workflows to consolidate and cleanse interaction logs, reducing manual reporting efforts by 60% and enhancing executive visibility into call resolution KPIs"
    ],
    technologies: ["ETL Pipelines", "FIS Systems", "Data Integration", "Workforce Management", "Contact Center Analytics", "Real-time Reconciliation"]
  },
  {
    title: "Software Engineer III",
    company: "Wells Fargo",
    period: "12/2024 – 05/2025",
    location: "Charlotte, NC, United States",
    description: "Optimized ETL workflows using Informatica PowerCenter, improving processing speed by 30% and reducing job failures by 20%.",
    achievements: [
      "ETL Development: Optimized ETL workflows using Informatica PowerCenter, improving processing speed by 30% and reducing job failures by 20%",
      "Real-Time Data Streaming: Built Apache Kafka pipelines handling 500K+ events/day, reducing data latency by 40%",
      "Data Transformation & Analysis: Processed 100M+ records via advanced SQL queries, enhancing reporting accuracy by 25%",
      "Automation & Scheduling: Automated ETL job scheduling with Autosys and Unix shell scripting, cutting manual efforts by 60% and batch time by 35%",
      "Version Control & Collaboration: Maintained code versioning with GitHub, resolving 95% of merge conflicts and streamlining workflows in cross-functional teams"
    ],
    technologies: ["Informatica PowerCenter", "Apache Kafka", "SQL", "Autosys", "Unix Shell Scripting", "GitHub"]
  },
  {
    title: "Data Engineer III",
    company: "Volkswagen Credit Inc",
    period: "08/2023 – 11/2024",
    location: "Charlotte, NC, United States",
    description: "Developed Informatica mappings for HDFS, integrating with Spark and AWS AI/ML services for large-scale data processing, optimizing data pipelines.",
    achievements: [
      "ETL & AI-Driven Data Analytics: Developed Informatica mappings for HDFS, integrating with Spark and AWS AI/ML services for large-scale data processing, optimizing data pipelines",
      "Machine Learning & Cloud AI Solutions: Deployed ML models on AWS for predictive analytics, improving operational efficiency by 20%",
      "Big Data Management: Proficient in Hue, Hive, & Impala for HDFS-based querying and large-scale data processing, enhancing AI model training workflows",
      "SQL & NoSQL Database Administration: Managed SQL & NoSQL databases, optimizing AI/ML data pipelines with performance tuning, backup, recovery, & security, reducing query latency by 40%",
      "AI-Integrated Data Transformation: Applied ML-driven data transformation, automating feature engineering and real-time data processing, improving report generation speed by 35%",
      "Cloud Data Warehousing: Optimized Snowflake and AWS performance, query tuning, and implemented AI/ML model deployment strategies"
    ],
    technologies: ["Informatica", "HDFS", "Spark", "AWS AI/ML", "Hue", "Hive", "Impala", "Snowflake", "SQL", "NoSQL", "Machine Learning"]
  },
  {
    title: "ETL Developer",
    company: "Volkswagen Group of America",
    period: "03/2022 – 07/2023",
    location: "Auburn Hills, MI, USA",
    description: "Designed and maintained scalable data pipelines for real-time & batch processing, reducing data latency by 40%.",
    achievements: [
      "Data Pipeline Development: Designed and maintained scalable data pipelines for real-time & batch processing, reducing data latency by 40%",
      "Complex Data Analysis: Extracted large datasets for reporting & actionable insights, improving decision-making speed by 30%",
      "Automated Testing: Implemented automated tests, ensuring 99% pipeline accuracy & reliability",
      "Data Modeling & Integration: Integrated Oracle, MySQL, and CSV into a Data Warehouse using Informatica, reducing query response time by 35%",
      "Data Migration: Migrated MySQL to Oracle efficiently using Informatica, improving data consistency by 25%",
      "Storage Optimization: Managed data partitioning & bucketing, optimizing storage & retrieval performance by 40%",
      "ETL Architecture & Mapping: Developed ETL workflows, source-to-target mappings, contributing to an ETL architecture that improved data processing speed by 30%",
      "File Conversion: Designed processes to convert flat files to XML, enhancing system compatibility and reducing errors by 20%",
      "Testing & Quality Assurance: Executed unit & system testing, ensuring 99.9% data accuracy & integrity",
      "Agile Team Collaboration: Worked within an Agile team, collaborating with Business Analysts on source-to-target mapping, accelerating development cycles by 25%"
    ],
    technologies: ["Informatica PowerCenter", "Oracle", "MySQL", "SQL", "XML", "ETL Architecture", "Data Modeling", "Agile"]
  },
  {
    title: "ETL Developer",
    company: "Cancer Treatment Centers of America",
    period: "06/2015 – 04/2018",
    location: "Goodyear, AZ, USA",
    description: "Analyzed business models & processes to define ETL design & implementation strategies.",
    achievements: [
      "Requirement Gathering: Analyzed business models & processes to define ETL design & implementation strategies",
      "ETL Development: Mapped and developed Informatica Developer applications for processing data in HDFS",
      "Documentation & Testing: Created design documents, unit test cases, and performed unit testing for ETL workflows",
      "Big Data Management: Utilized Hue, Hive, and Impala for Big Data querying & management",
      "Hadoop Integration: Enhanced ETL workflows by integrating Hadoop for processing structured & unstructured data",
      "Performance Optimization: Tuned ETL workflows and Hadoop queries, improving processing efficiency by 30%, reducing job execution time, and enhancing system reliability"
    ],
    technologies: ["Informatica Developer", "Hadoop", "HDFS", "Hive", "Impala", "Hue", "SQL", "Unix"]
  },
  {
    title: "Teaching Assistant",
    company: "Eastern Michigan University",
    period: "01/2014 – 04/2014",
    location: "Ypsilanti, MI, USA",
    description: "Assisted in delivering lectures and tutorials for undergraduate Statistical Methods courses, clarifying key concepts such as hypothesis testing, regression analysis, and probability distributions.",
    achievements: [
      "Instruction Support: Assisted in delivering lectures and tutorials for undergraduate Statistical Methods courses, clarifying key concepts such as hypothesis testing, regression analysis, and probability distributions",
      "Grading & Feedback: Evaluated assignments, quizzes, and exams for 50+ students, providing timely and constructive feedback to improve academic performance",
      "Student Mentorship: Conducted weekly office hours and one-on-one sessions to support students with coursework through personalized academic guidance"
    ],
    technologies: ["Statistical Methods", "Hypothesis Testing", "Regression Analysis", "Probability Distributions", "Teaching"]
  }
];

export const ExperienceSection = () => {
  const [expandedAchievements, setExpandedAchievements] = useState<Record<number, boolean>>({});

  const toggleAchievements = (index: number) => {
    setExpandedAchievements(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <section id="experience" className="py-8 md:py-12 relative overflow-hidden">
      {/* Prominent Background Animations */}
      <div className="absolute top-20 left-10 w-72 h-72 opacity-12 pointer-events-none animate-float hidden md:block">
        <Lottie 
          animationData={developerAnimation} 
          loop={true}
          className="w-full h-full"
        />
      </div>
      <div className="absolute bottom-20 right-10 w-60 h-60 opacity-10 pointer-events-none animate-float hidden md:block" style={{ animationDelay: '2s' }}>
        <Lottie 
          animationData={developerAnimation} 
          loop={true}
          className="w-full h-full"
        />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-6 md:mb-8">
          <div className="flex items-center justify-center gap-2 md:gap-4 mb-3 md:mb-4">
            <div className="w-10 h-10 md:w-16 md:h-16 opacity-25">
              <Lottie 
                animationData={developerAnimation} 
                loop={true}
                className="w-full h-full"
              />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2">
              Work Experience
            </h2>
            <div className="w-10 h-10 md:w-16 md:h-16 opacity-25">
              <Lottie 
                animationData={developerAnimation} 
                loop={true}
                className="w-full h-full"
              />
            </div>
          </div>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-4">
            {experiences.map((exp, index) => {
              const showAllAchievements = expandedAchievements[index];
              const achievementsToShow = showAllAchievements ? exp.achievements : exp.achievements.slice(0, 4);
              const hasMoreAchievements = exp.achievements.length > 4;

              return (
                <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:scale-105 animate-fade-in flex flex-col" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardHeader className="pb-3 md:pb-4">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-3">
                      <div className="flex-1 min-w-0">
                        <CardTitle className="text-base sm:text-lg leading-tight">{exp.title}</CardTitle>
                        <p className="text-primary font-medium mt-1 text-sm sm:text-base">{exp.company}</p>
                        {exp.location && (
                          <p className="text-xs sm:text-sm text-muted-foreground mt-1 break-words">{exp.location}</p>
                        )}
                      </div>
                      <Badge variant="secondary" className="flex items-center gap-1 text-xs w-fit sm:w-auto mt-2 sm:mt-0">
                        <span className="w-3 h-3 flex-shrink-0 inline-block">
                          <Lottie animationData={calendarAnimation} loop={true} className="w-3 h-3" />
                        </span>
                        <span className="whitespace-nowrap">{exp.period}</span>
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3 flex-1 flex flex-col pt-0">
                    <p className="text-xs sm:text-sm text-muted-foreground line-clamp-3 leading-relaxed">{exp.description}</p>
                    
                    <div className="flex-1 min-h-0">
                      <p className="font-medium text-foreground mb-2 text-xs sm:text-sm">Key Achievements:</p>
                      <ul className="list-disc list-inside text-muted-foreground space-y-1.5 text-xs sm:text-sm leading-relaxed">
                        {achievementsToShow.map((achievement, i) => (
                          <li key={i} className={!showAllAchievements && i === 3 ? "line-clamp-2" : "break-words"}>
                            {achievement}
                          </li>
                        ))}
                        {hasMoreAchievements && (
                          <li className="list-none">
                            <button
                              onClick={() => toggleAchievements(index)}
                              className="text-primary hover:text-primary/80 underline cursor-pointer font-medium text-xs sm:text-sm"
                            >
                              {showAllAchievements 
                                ? "Show less" 
                                : `+${exp.achievements.length - 4} more`}
                            </button>
                          </li>
                        )}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                      {exp.technologies.map((tech, i) => (
                        <Badge key={i} variant="outline" className="text-[10px] sm:text-xs px-2 py-0.5">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
