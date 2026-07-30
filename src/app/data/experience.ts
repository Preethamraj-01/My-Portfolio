export interface Experience {
  id: number
  position: string
  company: string
  period: string
  description: string
  technologies: string[]
}

export const experiences: Experience[] = [
  {
    id: 1,
    position: "Associate Software Engineer",
    company: "West Pharmaceutical Services",
    period: "May 2024 - Present",
    description: "Contributed to the development of enterprise-grade finance and HR solutions by building scalable ASP.NET Core microservices, REST and OData APIs, and AI-powered workflow automation. Developed cross-platform applications with .NET MAUI, integrated Azure services such as Logic Apps, AI Search, and Application Insights, optimized backend performance, and ensured reliable, maintainable solutions using C#, SQL Server, and modern cloud-based architecture",
    technologies: ["C#", "Azure AI Search","ASP.NET Core", "REST API", "OData", "MS SQL Server", "Azure", ".NET MAUI"]
  },
  {
    id: 2,
    position: "Graduate Software Trainee",
    company: "West Pharmaceutical Services",
    period: "July 2023 - April 2024",
    description: " Gained hands-on experience in full-stack development by contributing to enterprise web applications using ASP.NET Core, React.js, C#, and SQL Server. Collaborated in an Agile environment to develop REST APIs, implement business workflows, integrate Azure services for automation, and build scalable, maintainable solutions while following industry best practices",
    technologies: ["React.js", "HTML", "CSS", "JavaScript", "C#", "ASP.NET Core", "MS SQL Server", "Azure", "Java"]
  }
]