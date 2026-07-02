"use client";

import { ExternalLink } from "lucide-react";
import {
  CardBody,
  CardContainer,
  CardItem,
} from "./ui/3d-card";
export default function Projects() {
  const projects = [
    {
      image: "/images/voyex.png",
      title: "VOYEX — Smart Trip Planner",
      description:
        "Full-stack travel planning app with curated packages, a multi-step booking wizard, payment flow, and a personal dashboard. Features PDF ticket export, canvas image download, and Web Share API.",
      tech: [
        "React 18",
        "TypeScript",
        "Java Servlet",
        "MySQL",
        "Docker",
        "Tailwind",
      ],
      link: "https://voyex-bay.vercel.app/",
    },
    {
      image: "/images/visionx.png",
      title: "VisionX E-Certificate Verification",
      description:
        "Full-stack certificate verification platform with QR-code-based fraud prevention and real-time validation. Automated bulk certificate generation.",
      tech: ["React", "Node.js", "MongoDB", "Express", "QR Code"],
      link: "https://github.com/noureen-aslam/visionx-e-certificate",
    },
    {
      image: "/images/sentiment.png",
      title: "Sentiment Classification Research",
      description:
        "Published research on advanced sentiment analysis using machine learning techniques.",
      tech: ["Python", "TensorFlow", "NLP", "Research"],
      link: "https://doi.org/10.5281/zenodo.17474067",
    },
    {
      image: "/images/phishing.png",
      title: "LLM-Augmented Phishing Simulation",
      description:
        "Advanced cybersecurity project using Large Language Models for phishing detection and simulation.",
      tech: ["LLM", "Security", "Python", "AI"],
    },
    {
      image: "/images/calorie.png",
      title: "Smart Calorie Counter",
      description:
        "Computer vision application using OCR and OpenCV for automatic calorie tracking from food images.",
      tech: ["OpenCV", "OCR", "Python", "CV"],
    },
    {
      image: "/images/iot.png",
      title: "MSME IoT Support System",
      description:
        "IoT-based solution for MSMEs with Raspberry Pi integration.",
      tech: ["IoT", "Raspberry Pi", "Python", "Hardware"],
    },
    {
      image: "/images/shophera.png",
      title: "Shophera E-Commerce Platform",
      description:
        "Modern e-commerce platform with authentication, cart, orders, and responsive UI.",
      tech: ["Next.js", "Firebase", "Tailwind"],
    },
    {
      image: "/images/prime.png",
      title: "PrimeProperties Website",
      description:
        "Professional real estate website with listings and advanced property search.",
      tech: ["React", "Node.js", "MongoDB"],
      link: "https://www.primepropertiesbangalore.in/",
    },
    {
      image: "/images/coolworld.png",
      title: "CoolWorld Website",
      description:
        "Modern business website with responsive design and interactive UI.",
      tech: ["HTML", "CSS", "JavaScript"],
      link: "https://cool-world.in/",
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 bg-gradient-to-br from-gray-950 via-blue-950/30 to-black"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-white mb-16">
          Research & Technical Projects
        </h2>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">

          {projects.map((project, index) => (
            <CardContainer key={index} className="inter-var">

              <CardBody className="group/card relative h-full rounded-3xl border border-cyan-500/20 bg-white/5 backdrop-blur-xl p-6 transition-all duration-500 hover:border-cyan-400/50">

                <CardItem
                  translateZ={120}
                  className="w-full overflow-hidden rounded-2xl"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-56 w-full rounded-2xl object-cover transition duration-500 group-hover/card:scale-110"
                  />
                </CardItem>

                <CardItem
                  translateZ={70}
                  className="mt-6"
                >
                  <h3 className="text-2xl font-bold text-white">
                    {project.title}
                  </h3>
                </CardItem>

                <CardItem
                  translateZ={60}
                  as="p"
                  className="mt-4 text-sm leading-7 text-gray-300"
                >
                  {project.description}
                </CardItem>

                <CardItem
                  translateZ={80}
                  className="mt-6 flex flex-wrap gap-2"
                >
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </CardItem>

                {project.link && (
                  <CardItem
                    translateZ={90}
                    as="a"
                    
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2 text-cyan-400 transition hover:gap-3 hover:text-white"
                  >
                    {project.link.includes("doi.org")
                      ? "View Research"
                      : project.link.includes("github.com")
                      ? "View on GitHub"
                      : "Visit Website"}

                    <ExternalLink size={18} />
                  </CardItem>
                )}

              </CardBody>

            </CardContainer>
          ))}

        </div>
      </div>
    </section>
  );
}