import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Climate Evidence Explorer – AI-Powered RAG Research Assistant",
    description:
      "Developing a full-stack RAG research assistant for German climate reports (2018–2025). Implemented hybrid retrieval combining keyword search and semantic vector search using Reciprocal Rank Fusion (RRF). Integrated PostgreSQL with pgvector for vector storage and locally hosted Qwen models through Ollama for embeddings and grounded answer generation. Provides source-linked citations referencing original PDF pages for transparent and verifiable responses.",
    tags: [
      "Java",
      "Spring Boot",
      "Spring AI",
      "RAG",
      "LLMs",
      "Ollama",
      "Qwen",
      "React",
      "PostgreSQL",
      "pgvector",
    ],
    status: "In Progress",
    // Add GitHub and demo URLs when available
  },
  {
    id: 2,
    title: "Semiconductor Manufacturing RAG Assistant",
    description:
      "Built a beginner-friendly document chatbot that chunks a semiconductor manufacturing guide by section, embeds text with all-MiniLM-L6-v2, retrieves relevant sections by cosine similarity, and generates grounded answers with Gemma 3 1B through Ollama. The Streamlit interface displays the answer and its source sections.",
    tags: ["Python", "RAG", "Streamlit", "Sentence Transformers", "Ollama", "Gemma"],
    githubUrl:
      "https://github.com/vishnu-thirunavukkarasu/semiconductor-rag-assistant",
    status: "Completed",
  },
  {
    id: 3,
    title: "Signal Processing Interface for Social Network",
    description:
      "Built a signal processing interface using Python, NumPy, and NetworkX to analyze and visualize communication signals.",
    tags: ["Python", "NumPy", "NetworkX"],
    githubUrl:
      "https://github.com/vishnu-thirunavukkarasu/Python_Numpy_Signal_Processing",
  },
  {
    id: 4,
    title: "Spring Boot + React Product Manager",
    description:
      "Built a full-stack product management application with Spring Boot REST APIs and React, including CRUD operations and image uploads.",
    tags: ["React", "JavaScript", "Spring Boot", "Spring Web"],
    githubUrl:
      "https://github.com/vishnu-thirunavukkarasu/springboot_project",
    status: "Completed",
  },
  {
    id: 5,
    title: "Custom Practice Website",
    description:
      "Developing a full-stack practice website to experiment with responsive UI components, frontend interactions, and backend integrations.",
    tags: ["HTML", "CSS", "JavaScript", "React", "Spring Boot"],
    githubUrl:
      "https://github.com/vishnu-thirunavukkarasu/Practice_website",
    status: "In Progress",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Explore my recent projects, showcasing my skills in full-stack development and embedded systems with a focus on user experience and technical innovation.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover p-6"
            >
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">
                {project.description}
              </p>
              <div className="flex justify-between items-center">
                <div className="flex space-x-3">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground/80 hover:text-primary transition-colors duration-300"
                  >
                    <ExternalLink size={20} />
                  </a>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/vishnu-thirunavukkarasu"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
