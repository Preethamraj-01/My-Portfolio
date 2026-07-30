'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Container from '../../components/ui/Container'
import SectionHeading from '../../components/ui/SectionHeading'
import Button from '../../components/ui/Button'

export default function About() {
  return (
    <section id="about" className="section-padding bg-white dark:bg-gray-900">
      <Container>
        <SectionHeading
          title="About Me"
          subtitle="Get to know me better"
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative w-full h-[400px] rounded-2xl overflow-hidden">
              <Image
                src="/images/netimg.png"
                alt="About me"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-4">
              Full-Stack Developer | Software Engineer
            </h3>
            
            <div className="space-y-4 text-gray-600 dark:text-gray-300">
              <p>
                I'm a Full-Stack .NET Developer with 3+ years of experience at West Pharmaceutical Services, specializing in building scalable enterprise applications using ASP.NET Core, C#, React.js, .NET MAUI, Azure, and SQL Server. My expertise includes developing RESTful and OData APIs, designing microservices, integrating Azure AI Search, and building AI-powered workflow automation for enterprise business applications.
              </p>
              <p>
                I started my career as a Graduate Software Trainee, where I gained hands-on experience in full-stack development, Agile methodologies, and cloud-based application development while contributing to real-world enterprise solutions. This strong foundation enabled my transition to an Associate Software Engineer, where I developed OCR-based finance solutions, AI-driven conversational workflows, cross-platform approval applications, and scalable HR systems using Azure Logic Apps, Application Insights, and modern cloud technologies.
              </p>
              <p>
                I hold a B.E in Computer Science Engineering from Bangalore Institute of Technology 
                with a 8.71 CGPA.
              </p>
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold mb-2">Name:</h4>
                <p className="text-gray-600 dark:text-gray-400">G R Preetham</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Email:</h4>
                <p className="text-gray-600 dark:text-gray-400">grpreetham632@gmail.com</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Location:</h4>
                <p className="text-gray-600 dark:text-gray-400">Bengaluru, Karnataka, India</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Education:</h4>
                <p className="text-gray-600 dark:text-gray-400">B.E CSE, CGPA - 8.71 (2019-2023)</p>
              </div>
            </div>
        
          </motion.div>
        </div>
      </Container>
    </section>
  )
}