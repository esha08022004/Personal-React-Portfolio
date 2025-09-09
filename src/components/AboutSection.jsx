import { Briefcase, Code, Server, User } from 'lucide-react'
import React from 'react'

const AboutSection = () => {
  return (
    <section id="about" className='py-24 px-4 relative'>
      {" "}
      <div className='container mx-auto max-w-5xl'>
        <h2 className="font-huninn text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>

        <div className="grid grid-cols-3 md:grid-cols-2 gap-12 items-center font-lato">
          <div className="space-y-6">
            <h3 className='text-2xl font-semibold text-primary'>Turning Ideas Into Scalable Solutions</h3>

            <p className='text-muted-foreground'>
              I’m a Full Stack Web Developer with a passion for building scalable, high-performance applications that deliver both functionality and great user experiences. Skilled in modern technologies across the stack, I enjoy turning complex problems into simple, elegant solutions.
            </p>

            <p className='text-muted-foreground'>
              Beyond coding, I’m someone who’s always curious — learning new tools, exploring creative ideas, and pushing myself to grow as a developer. My goal is to craft digital products that not only work flawlessly but also leave a lasting impact.
            </p>

            <div className="flex flex-col sm:flex-rowgap-4 justify-center">
              <a href='#contact' className='cosmic-button font-huninn'>
                {" "}
                Get In Touch
              </a>
              <a href='/Esha_Fullstack_developer_CV.pdf' className='font-huninn px-5 py-2 mt-4 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300'>
                Download CV
              </a>
            </div>
          </div>

          <div className="grid  grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className='h-6 w-6 text-primary' />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Web Development</h4>
                  <p className="text-muted-foreground">
                    Turning Ideas into Scalable, Secure, and Modern Applications.
                  </p>
                </div>
              </div>
            </div>

            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className='h-6 w-6 text-primary' />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">UI/UX Design</h4>
                  <p className="text-muted-foreground">
                    Transforming complex ideas into simple, beautiful, and engaging designs.
                  </p>
                </div>
              </div>
            </div>

            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Server className='h-6 w-6 text-primary' />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Backend & Databases</h4>
                  <p className="text-muted-foreground">
                    Experienced in building secure APIs and managing data with MongoDB & MySQL.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
