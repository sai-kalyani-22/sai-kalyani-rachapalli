import { FileText, ExternalLink, Calendar, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Lottie from "lottie-react";
import developerAnimation from "@/assets/animations/developer.json";

const publications = [
  {
    title: "AI-Driven Drug Discovery: Machine Learning for Predicting Molecular Interactions",
    venue: "IJIRCT",
    year: "2020",
    authors: ["Sai Kalyani Rachapalli"],
    abstract: "Research on machine learning applications for predicting molecular interactions in drug discovery.",
    link: "https://www.ijirct.org/viewPaper.php?paperId=2505015",
    type: "Journal Article",
    volume: "Volume 6, Issue 3",
    doi: "https://doi.org/10.5281/zenodo.15349648"
  },
  {
    title: "Privacy-Preserving Predictive Analytics for Healthcare Risk Stratification",
    venue: "IJLRP",
    year: "2020",
    authors: ["Sai Kalyani Rachapalli"],
    abstract: "Exploring privacy-preserving techniques for predictive analytics in healthcare risk stratification.",
    link: "https://www.ijlrp.com/research-paper.php?id=1540",
    type: "Journal Article",
    volume: "Volume 1, Issue 1",
    doi: "10.70528/IJLRP.v1.i1.1540"
  },
  {
    title: "Quantum Computing Threats to Traditional Encryption Algorithms",
    venue: "IJFMR",
    year: "2021",
    authors: ["Sai Kalyani Rachapalli"],
    abstract: "Analysis of quantum computing threats and their impact on traditional encryption methods.",
    link: "https://www.ijfmr.com/research-paper.php?id=43943",
    type: "Journal Article",
    volume: "Volume 3, Issue 2",
    doi: "https://doi.org/10.36948/ijfmr.2021.v03i02.43943"
  },
  {
    title: "Federated Learning & Distributed Databases – Enhancing Data Privacy",
    venue: "IJSREM",
    year: "2021",
    authors: ["Sai Kalyani Rachapalli"],
    abstract: "Investigating federated learning and distributed databases for enhanced data privacy.",
    link: "https://ijsrem.com/download/federated-learning-distributed-databases-enhancing-data-privacy/",
    type: "Journal Article",
    volume: "Volume 5, Issue 7",
    doi: "10.55041/IJSREM9796"
  },
  {
    title: "Real-Time Quality Control in Automotive Assembly Lines Through Deep Learning",
    venue: "IJCEM",
    year: "2022",
    authors: ["Sai Kalyani Rachapalli"],
    abstract: "Deep learning applications for real-time quality control in automotive manufacturing.",
    link: "https://ijcem.in/wp-content/uploads/REAL-TIME-QUALITY-CONTROL-IN-AUTOMOTIVE-ASSEMBLY-LINES-THROUGH-DEEPLEARNING.pdf",
    type: "Journal Article",
    volume: "Volume 7, Issue 01",
    doi: "https://doi.org/10.5281/zenodo.15853957"
  },
  {
    title: "Assessing Quality of Synthetic Data Compared to Real-World Datasets",
    venue: "IJLRP",
    year: "2022",
    authors: ["Sai Kalyani Rachapalli"],
    abstract: "Comparative analysis of synthetic data quality against real-world datasets.",
    link: "https://www.ijlrp.com/research-paper.php?id=1570",
    type: "Journal Article",
    volume: "Volume 3, Issue 6",
    doi: "https://doi.org/10.70528/IJLRP.v3.i6.1570"
  },
  {
    title: "Building AI Pipelines That Comply with GDPR, HIPAA, and Industry Standards",
    venue: "ISJEM",
    year: "2022",
    authors: ["Sai Kalyani Rachapalli"],
    abstract: "Framework for building compliant AI pipelines adhering to GDPR, HIPAA, and industry standards.",
    link: "https://isjem.com/download/building-ai-pipelines-that-comply-with-gdpr-hipaa-and-industry-standards/",
    type: "Journal Article",
    volume: "Volume 1, Issue 1",
    doi: "10.55041/ISJEM00141"
  },
  {
    title: "End-to-End Automation of Machine Learning Workflows: Bridging MLOps and DevOps for Enterprise AI",
    venue: "ISJEM",
    year: "2022",
    authors: ["Sai Kalyani Rachapalli"],
    abstract: "Comprehensive approach to automating machine learning workflows by integrating MLOps and DevOps practices for enterprise AI solutions.",
    link: "https://isjem.com/download/end-to-end-automation-of-machine-learning-workflows-bridging-mlops-and-devops-for-enterprise-ai/",
    type: "Journal Article",
    volume: "Volume 1, Issue 4",
    doi: "10.55041/ISJEM00119"
  },
  {
    title: "Adaptive Snapshot Frequency Optimization Using AI",
    venue: "IJSREM",
    year: "2023",
    authors: ["Sai Kalyani Rachapalli"],
    abstract: "AI-driven optimization of snapshot frequency for improved system performance and resource utilization.",
    link: "https://ijsrem.com/download/adaptive-snapshot-frequency-optimization-using-ai/",
    type: "Journal Article",
    volume: "Volume 7, Issue 4",
    doi: "10.55041/IJSREM18861"
  },
  {
    title: "Integration of AI Systems in Routine Clinical Practice",
    venue: "ISJEM",
    year: "2023",
    authors: ["Sai Kalyani Rachapalli"],
    abstract: "Exploring the integration and implementation of AI systems in routine clinical healthcare practices.",
    link: "https://isjem.com/download/integration-of-ai-systems-in-routine-clinical-practice/",
    type: "Journal Article",
    volume: "Volume 8, Issue 2",
    doi: "10.55041/ISJEM01251"
  },
  {
    title: "Cybersecurity Risks in Connected Vehicles",
    venue: "IJIRMPS",
    year: "2023",
    authors: ["Sai Kalyani Rachapalli"],
    abstract: "Analysis of cybersecurity risks and vulnerabilities in connected and autonomous vehicles.",
    link: "https://www.ijirmps.org/research-paper.php?id=232510",
    type: "Journal Article",
    volume: "Volume 11, Issue 5",
    doi: "https://doi.org/10.37082/IJIRMPS.v11.i5.232510"
  },
  {
    title: "Hybrid AI-Edge Architectures for Mission-Critical Decision Systems",
    venue: "IJSAT",
    year: "2023",
    authors: ["Sai Kalyani Rachapalli"],
    abstract: "Design and implementation of hybrid AI-edge architectures for mission-critical systems.",
    link: "https://www.ijsat.org/research-paper.php?id=5505",
    type: "Journal Article",
    volume: "Volume 14, Issue 4",
    doi: "https://doi.org/10.71097/IJSAT.v14.i4.5505"
  },
  {
    title: "Self-Healing Databases: Automating DB Maintenance with AI",
    venue: "IJSAT",
    year: "2024",
    authors: ["Sai Kalyani Rachapalli"],
    abstract: "AI-driven approaches for automating database maintenance and self-healing capabilities.",
    link: "https://www.ijsat.org/research-paper.php?id=4679",
    type: "Journal Article",
    volume: "Volume 15, Issue 1",
    doi: "https://doi.org/10.71097/IJSAT.v15.i1.4679"
  },
  {
    title: "Exploring the Use of Synthetic Data in AV or Healthcare Diagnostics",
    venue: "IJMRGE",
    year: "2024",
    authors: ["Sai Kalyani Rachapalli"],
    abstract: "Exploration of synthetic data applications in autonomous vehicles and healthcare diagnostics.",
    link: "https://www.allmultidisciplinaryjournal.com/uploads/archives/20250607164158_F-24-288.1.pdf",
    type: "Journal Article",
    volume: "Volume 05, Issue 03",
    doi: "https://doi.org/10.54660/.IJMRGE.2024.5.3.1059-1063"
  },
  {
    title: "Scalable Infrastructure for AI-Driven Credit Scoring in Microfinance",
    venue: "IJIRCT",
    year: "2024",
    authors: ["Sai Kalyani Rachapalli"],
    abstract: "Infrastructure design for AI-driven credit scoring systems in microfinance.",
    link: "https://www.ijirct.org/viewPaper.php?paperId=2505033",
    type: "Journal Article",
    volume: "Volume 10, Issue 4",
    doi: "https://doi.org/10.5281/zenodo.15564464"
  },
  {
    title: "AI and IoT Integration for Risk Mitigation in Autonomous Vehicle Production",
    venue: "IJCEM",
    year: "2024",
    authors: ["Sai Kalyani Rachapalli"],
    abstract: "Integration of AI and IoT technologies for risk mitigation in autonomous vehicle manufacturing processes.",
    link: "https://ijcem.in/wp-content/uploads/AI-AND-IOT-INTEGRATION-FOR-RISK-MITIGATION-IN-AUTONOMOUS-VEHICLE-PRODUCTION.pdf",
    type: "Journal Article",
    volume: "Volume 7, Issue 12",
    doi: "doi.org/10.5281/zenodo.15697341"
  },
  {
    title: "Quantum Computing and Its Implications for Database Management",
    venue: "IJIRCT",
    year: "2025",
    authors: ["Sai Kalyani Rachapalli"],
    abstract: "Analysis of quantum computing implications and challenges for database management systems.",
    link: "https://www.ijirct.org/viewPaper.php?paperId=2505012",
    type: "Journal Article",
    volume: "Volume 11, Issue 1",
    doi: "https://doi.org/10.5281/zenodo.15349611"
  },
  {
    title: "AI-Powered Early Diagnosis Systems Using Multi-Modal Healthcare Data",
    venue: "IJIRMPS",
    year: "2025",
    authors: ["Sai Kalyani Rachapalli"],
    abstract: "Development of AI-powered early diagnosis systems leveraging multi-modal healthcare data.",
    link: "https://www.ijirmps.org/research-paper.php?id=232445",
    type: "Journal Article",
    volume: "Volume 13, Issue 2",
    doi: "https://doi.org/10.37082/ijirmps.v13.i2.232445"
  },
  {
    title: "AI-Driven Predictive Maintenance in Automotive Manufacturing Using Edge Analytics",
    venue: "IJCEM",
    year: "2025",
    authors: ["Sai Kalyani Rachapalli"],
    abstract: "Implementation of AI-driven predictive maintenance systems using edge analytics in automotive manufacturing.",
    link: "https://ijcem.in/wp-content/uploads/AI-DRIVEN-PREDICTIVE-MAINTENANCE-IN-AUTOMOTIVE-MANUFACTURING-USING-EDGE-ANALYTICS.pdf",
    type: "Journal Article",
    volume: "Volume 13, Issue 2",
    doi: "https://doi.org/10.5281/zenodo.16956658"
  }
];

export const ResearchSection = () => {
  return (
    <section id="research" className="py-12 bg-gradient-to-b from-primary/3 to-background relative overflow-hidden">
      {/* Prominent Background Animations */}
      <div className="absolute top-20 right-20 w-96 h-96 opacity-12 pointer-events-none animate-float">
        <Lottie 
          animationData={developerAnimation} 
          loop={true}
          className="w-full h-full"
        />
      </div>
      <div className="absolute bottom-20 left-20 w-80 h-80 opacity-10 pointer-events-none animate-float" style={{ animationDelay: '1s' }}>
        <Lottie 
          animationData={developerAnimation} 
          loop={true}
          className="w-full h-full"
        />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-24 h-24 opacity-20">
              <Lottie 
                animationData={developerAnimation} 
                loop={true}
                className="w-full h-full"
              />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Research & Publications
            </h2>
            <div className="w-24 h-24 opacity-20">
              <Lottie 
                animationData={developerAnimation} 
                loop={true}
                className="w-full h-full"
              />
            </div>
          </div>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto text-sm">
            My research focuses on AI-driven solutions, machine learning, data privacy, healthcare analytics, 
            and distributed systems across multiple domains including finance, healthcare, and manufacturing.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-4">
          {publications.map((pub, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:scale-105 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between flex-wrap gap-2">
                  <div className="flex-1">
                    <Badge variant="secondary" className="mb-1.5 text-xs">
                      <FileText className="h-3 w-3 mr-1" />
                      {pub.type}
                    </Badge>
                    <CardTitle className="text-lg leading-tight">
                      {pub.title}
                    </CardTitle>
                    <CardDescription className="mt-1.5 text-primary font-medium text-sm">
                      {pub.venue} {pub.volume && `• ${pub.volume}`}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-3 pt-0">
                <p className="text-muted-foreground text-sm">
                  {pub.abstract}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{pub.authors.join(", ")}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{pub.year}</span>
                  </div>
                  {pub.doi && (
                    <div className="flex items-center gap-1">
                      <span className="text-xs">DOI: </span>
                      <a 
                        href={pub.doi.startsWith('http') ? pub.doi : `https://doi.org/${pub.doi}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        {pub.doi.replace('https://doi.org/', '')}
                      </a>
                    </div>
                  )}
                </div>

                <Button variant="outline" size="sm" className="gap-2" asChild>
                  <a href={pub.link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4" />
                    View Publication
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
