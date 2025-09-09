import { ArrowRight, ExternalLink } from 'lucide-react';
import { SiGithub } from 'react-icons/si';

const projects = [
  {
    id: 1,
    title: "Wishwell - MERN E-Commerce App",
    description:
      "A full-featured e-commerce platform built with the MERN stack, featuring product browsing, secure authentication, cart management, Stripe payments, and an admin dashboard.",
    image: "/projects/Project1.png",
    tags: ["MongoDB", "Express.js", "React", "Node.js", "Stripe", "JWT"],
    demoUrl: "https://wishwell-e-commerce-webapp.onrender.com/",
    githubUrl: "https://github.com/esha08022004/MERN-WishWell-E-commerce-webapp",
  },
  {
    id: 2,
    title: "Texto - MERN Chat Application",
    description:
      "A real-time chat application with private and group messaging, online status, and instant notifications. Built using MERN stack, Socket.io, and JWT authentication.",
    image: "/projects/Project2.png",
    tags: ["MongoDB", "Express.js", "React", "Node.js", "Socket.io", "JWT"],
    demoUrl: "https://texto-realtime-mern-chatapp.onrender.com/login",
    githubUrl: "https://github.com/esha08022004/Texto-realtime-mern-chatapp",
  },
  {
    id: 3,
    title: "Task Manager Web App",
    description:
      "A productivity-focused task manager that allows users to create, update, prioritize, and track tasks with responsive UI and persistent storage.",
    image: "/projects/Project3.png",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "Redux", "TailwindCSS"],
    demoUrl: "https://task-manager-webappp.netlify.app/",
    githubUrl: "https://github.com/esha08022004/Task-Manager-Web-App",
  },
];


const ProjectsSection = () => {
  return (
    <section id="projects" className='px-4 py-24 relative font-lato'>
      <div className="container mx-auto max-w-5xl">
        <h2 className='text-3xl md:text-4xl font-bold mb-4 text-center font-huninn'>
          {" "}
          Featured <span className='text-primary'>Projects </span>
        </h2>

        <p className='text-center text-muted-foreground mb-12 max-w-2xl mx-auto'>
          A showcase of my most impactful projects that highlight my skills in full-stack development, problem-solving, and building user-centric applications. Each project reflects my focus on clean code, scalability, and great user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110' />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span className='px-2 py-2 text-xs font-medium rounded-full border bg-primary/20 text-secondary-foreground'>{tag}</span>
                  ))}
                </div>


                <h3 className='text-xl font-semibold mb-1'>{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target='_blank'
                      className='text-foreground/80 hover:text-primary transition-colors duration-300'
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target='_blank'
                      className='text-foreground/80 hover:text-primary transition-colors duration-300'
                    >
                      <SiGithub size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
          target='_blank'
          className='cosmic-button w-fit flex items-center mx-auto gap-2 font-huninn'
          href='https://github.com/esha08022004'
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>

      </div>
    </section>
  )
}

export default ProjectsSection
