export interface Project {
  id: number
  title: string
  description: string
  image: string
  technologies: string[]
  liveUrl?: string
  githubUrl?: string
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Smart Bookmark - Real-time Bookmark Manager",
    description:
      "A modern bookmark management application with Google authentication for secure access. Built with Next.js and Supabase for real-time data synchronization, allowing users to create, update, and delete bookmarks without page refresh. Features instant UI updates, organized bookmark collections, and seamless collaboration capabilities.",
    image: "/images/Screenshot9.png",
    technologies: ["Next.js", "Supabase", "Tailwind CSS", "Google OAuth", "Real-time Subscriptions"],
    liveUrl: "https://smart-bookmark-app-inky-nu.vercel.app",
    githubUrl: "https://github.com/hemanthgs/smart-bookmark"
  },
  {
    id: 2,
    title: "Multi Category Catalog",
    description:
      "A polished multi-category product catalog with search and responsive card layouts. Built to showcase a clean browsing experience with category filters, featured products, and modern UI design.",
    image: "/images/car_img.png",
    technologies: ["Next.js", "Tailwind CSS", "Responsive UI", "Product Catalog"],
    liveUrl: "https://multi-category-catalog-asi-egkw.vercel.app"
  }
]
