
import { motion } from 'framer-motion'
import {
  Cloud, Code2, Server, Database, Terminal,
  GitBranch, BriefcaseBusiness, GraduationCap,
  Mail, Phone, MapPin, ExternalLink, ArrowUpRight,
  ShieldCheck, Globe, Layers, Menu, X
} from 'lucide-react'
import { useState } from 'react'
import './App.css'

const profilePic = '/profile.jpg'

const skills = [
  {
    title: 'AWS Cloud',
    icon: Cloud,
    items: ['EC2', 'S3', 'VPC', 'IAM', 'RDS', 'Route 53', 'CloudWatch', 'CloudTrail', 'Auto Scaling', 'ALB', 'Lambda', 'SNS', 'CloudFront', 'WAF', 'EFS', 'EBS', 'NAT Gateway', 'Transit Gateway']
  },
  {
    title: 'DevOps & CI/CD',
    icon: GitBranch,
    items: ['Jenkins', 'GitHub Actions', 'AWS CodePipeline', 'CodeBuild', 'CodeDeploy', 'ArgoCD', 'Git', 'GitHub']
  },
  {
    title: 'Infrastructure as Code',
    icon: Code2,
    items: ['Terraform', 'AWS CloudFormation', 'Ansible']
  },
  {
    title: 'Containers',
    icon: Layers,
    items: ['Docker', 'Kubernetes', 'Amazon EKS']
  },
  {
    title: 'Azure Cloud',
    icon: Cloud,
    items: ['Azure VMs', 'VNet', 'Subnets', 'NSGs', 'Blob Storage', 'App Service', 'Azure SQL', 'Azure Monitor', 'Microsoft Entra ID', 'Azure DevOps']
  },
  {
    title: 'Other Technologies',
    icon: Terminal,
    items: ['Linux', 'Ubuntu', 'Red Hat', 'CentOS', 'Nginx', 'MySQL', 'PostgreSQL', 'Networking', 'HTTP/HTTPS', 'TLS/SSL']
  }
]

const experiences = [
  {
    role: 'AWS Cloud Intern',
    company: 'SmartBridge',
    location: 'Hyderabad, India · On-site',
    duration: 'December 2026 – Present',
    description: [
      'Learning and working with AWS cloud services and infrastructure concepts.',
      'Participating in technical knowledge transfer sessions and practical learning activities.',
      'Building knowledge of cloud deployment, networking, storage and AWS services.'
    ]
  },
  {
    role: 'DevOps Engineer Intern',
    company: 'SkyOps',
    location: 'Nagpur, India · Remote',
    duration: 'September 2026 – November 2026',
    description: [
      'Evaluated Kubernetes hosting costs across AWS EKS, Azure AKS and Google GKE for 3 clusters and 15 nodes.',
      'Explored Kubernetes monitoring, AI-driven incident detection and AI-assisted troubleshooting.',
      'Used curl to investigate HTTP errors and connectivity issues and documented findings.'
    ]
  }
]

const projects = [
  {
    number: '01',
    title: 'Automated Zero-Downtime CI/CD Deployment Pipeline on AWS',
    description: 'Designed a CI/CD workflow to automate application build, testing and deployment. The pipeline uses AWS developer tools and deployment infrastructure to support reliable application releases.',
    technologies: ['AWS CodePipeline', 'CodeBuild', 'CodeDeploy', 'Docker', 'GitHub', 'EC2', 'ALB', 'Route 53', 'CloudWatch'],
    icon: GitBranch
  },
  {
    number: '02',
    title: 'Scalable & Secure Three-Tier Cloud Infrastructure on AWS',
    description: 'Designed a three-tier architecture using public and private subnets, load balancing, Auto Scaling and a managed database to improve availability, security and application scalability.',
    technologies: ['AWS EC2', 'VPC', 'RDS', 'Auto Scaling', 'ALB', 'Nginx', 'Node.js', 'MySQL', 'NAT Gateway'],
    icon: Server
  }
]

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="mb-12 text-center">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-4 max-w-2xl text-slate-600">
          {description}
        </p>
      )}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    ['Home', '#home'],
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Experience', '#experience'],
    ['Projects', '#projects'],
    ['Education', '#education'],
    ['Contact', '#contact']
  ]

  return (
    <div className="min-h-screen overflow-hidden bg-white text-slate-800">

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="text-xl font-extrabold tracking-tight text-slate-900">
            Ramzanbi<span className="text-blue-600">.</span>
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map(([name, link]) => (
              <a
                key={name}
                href={link}
                className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
              >
                {name}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 lg:inline-flex"
          >
            Let's Talk
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-slate-800 lg:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-slate-100 bg-white px-6 py-4 lg:hidden">
            {navLinks.map(([name, link]) => (
              <a
                key={name}
                href={link}
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-sm font-medium text-slate-700 hover:text-blue-600"
              >
                {name}
              </a>
            ))}
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section id="home" className="relative scroll-mt-24">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-28">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                Cloud & DevOps Engineer
              </p>

              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Hi, I'm <span className="text-blue-600">Ramzanbi Shaik</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                A Cloud and DevOps Engineer passionate about AWS, automation,
                cloud infrastructure and building reliable applications.
                Always learning and exploring new technologies.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
                >
                  View Projects <ArrowUpRight size={18} />
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-slate-300 px-7 py-3.5 font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
                >
                  Contact Me
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <MapPin size={17} className="text-blue-600" />
                  Hyderabad, India
                </span>
                <span className="flex items-center gap-2">
                  <ShieldCheck size={17} className="text-blue-600" />
                  Cloud & DevOps
                </span>
              </div>
            </motion.div>

            
<motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8 }}
  className="flex justify-center"
>
  <div className="relative">
    <div className="absolute inset-0 scale-105 rounded-full bg-blue-100 blur-2xl" />

    <div className="relative h-72 w-72 overflow-hidden rounded-full border-8 border-white shadow-2xl shadow-blue-200 sm:h-96 sm:w-96">
      <img
        src={profilePic}
        alt="Ramzanbi Shaik"
        className="h-full w-full object-cover object-center"
      />
    </div>

    <div className="absolute -bottom-4 -right-4 rounded-2xl bg-white px-5 py-3 shadow-lg">
      <p className="text-sm font-bold text-slate-900">Cloud & DevOps</p>
      <p className="text-xs text-blue-600">Engineer</p>
    </div>
  </div>
</motion.div>

          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-24 bg-slate-50 px-6 py-24">
          <div className="mx-auto max-w-5xl">
            <SectionTitle eyebrow="Get to know me" title="About Me" />
            <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm sm:p-12">
              <p className="text-lg leading-9 text-slate-600">
                I am a Cloud and DevOps Engineer fresher with hands-on project
                experience in AWS, Linux, Docker, Kubernetes, Jenkins, Git and
                Terraform. I have worked on cloud infrastructure concepts,
                CI/CD pipelines, containerization, automation, monitoring and
                networking.
              </p>
              <p className="mt-5 text-lg leading-9 text-slate-600">
                I enjoy learning new technologies, solving technical problems
                and understanding how scalable and secure cloud environments
                work. I am looking for an opportunity to grow as a Cloud
                Engineer or Junior DevOps Engineer.
              </p>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-24 px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              eyebrow="What I work with"
              title="Technical Skills"
              description="Technologies and tools I have learned and worked with through training, projects and practical experience."
            />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((skill, index) => {
                const Icon = skill.icon
                return (
                  <motion.div
                    key={skill.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50"
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Icon size={25} />
                    </div>
                    <h3 className="mb-5 text-xl font-bold text-slate-900">
                      {skill.title}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {skill.items.map(item => (
                        <span
                          key={item}
                          className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-600"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="scroll-mt-24 bg-slate-50 px-6 py-24">
          <div className="mx-auto max-w-5xl">
            <SectionTitle
              eyebrow="My journey"
              title="Internship Experience"
            />

            <div className="space-y-7">
              {experiences.map((experience, index) => (
                <motion.div
                  key={experience.company}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row">
                    <div>
                      <p className="mb-2 text-sm font-semibold text-blue-600">
                        {experience.company}
                      </p>
                      <h3 className="text-2xl font-bold text-slate-900">
                        {experience.role}
                      </h3>
                      <p className="mt-2 text-sm text-slate-500">
                        {experience.location}
                      </p>
                    </div>
                    <span className="h-fit rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                      {experience.duration}
                    </span>
                  </div>
                  <ul className="mt-6 space-y-3">
                    {experience.description.map(point => (
                      <li key={point} className="flex gap-3 text-slate-600">
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                        <span className="leading-7">{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-24 px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <SectionTitle
              eyebrow="What I've built"
              title="Featured Projects"
              description="Practical cloud and DevOps projects focused on automation, scalability and infrastructure."
            />

            <div className="grid gap-7 md:grid-cols-2">
              {projects.map(project => {
                const Icon = project.icon
                return (
                  <motion.div
                    key={project.number}
                    whileHover={{ y: -5 }}
                    className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-xl hover:shadow-blue-100/50"
                  >
                    <div className="mb-7 flex items-center justify-between">
                      <span className="text-4xl font-extrabold text-blue-100">
                        {project.number}
                      </span>
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                        <Icon size={29} />
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold leading-snug text-slate-900">
                      {project.title}
                    </h3>
                    <p className="mt-4 leading-8 text-slate-600">
                      {project.description}
                    </p>
                    <div className="mt-7 flex flex-wrap gap-2">
                      {project.technologies.map(tech => (
                        <span
                          key={tech}
                          className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="scroll-mt-24 bg-slate-50 px-6 py-24">
          <div className="mx-auto max-w-4xl">
            <SectionTitle eyebrow="Academic background" title="Education" />

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
              <div className="flex gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <GraduationCap size={30} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Bachelor of Science (MCC's)
                  </h3>
                  <p className="mt-2 text-slate-600">
                    Sir C. R. Reddy College for Women’s, Eluru
                  </p>
                  <p className="mt-2 text-sm text-slate-500">
                    2022 – 2025
                  </p>
                  <p className="mt-4 inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
                    CGPA: 7.58
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="mb-4 font-bold text-slate-900">Languages</h3>
              <div className="flex flex-wrap gap-3">
                {['English', 'Hindi', 'Telugu', 'Urdu'].map(language => (
                  <span key={language} className="rounded-full bg-slate-100 px-5 py-2 text-sm font-medium text-slate-600">
                    {language}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 px-6 py-24">
          <div className="mx-auto max-w-5xl">
            <SectionTitle
              eyebrow="Get in touch"
              title="Let's Connect"
              description="Have an opportunity or want to connect? Feel free to reach out."
            />

            <div className="grid gap-6 md:grid-cols-2">
              <a
                href="mailto:ramzanbi.devops@gmail.com"
                className="flex items-center gap-5 rounded-2xl border border-slate-200 p-6 transition hover:border-blue-300 hover:shadow-lg"
              >
                <div className="rounded-xl bg-blue-50 p-4 text-blue-600">
                  <Mail size={25} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Email</p>
                  <p className="break-all font-semibold text-slate-900">
                    ramzanbi.devops@gmail.com
                  </p>
                </div>
                <ArrowUpRight className="ml-auto text-slate-400" />
              </a>

              <a
                href="tel:+917794973478"
                className="flex items-center gap-5 rounded-2xl border border-slate-200 p-6 transition hover:border-blue-300 hover:shadow-lg"
              >
                <div className="rounded-xl bg-blue-50 p-4 text-blue-600">
                  <Phone size={25} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Phone</p>
                  <p className="font-semibold text-slate-900">
                    +91 7794973478
                  </p>
                </div>
                <ArrowUpRight className="ml-auto text-slate-400" />
              </a>

              <a
                href="https://github.com/Zoya-shaik"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-5 rounded-2xl border border-slate-200 p-6 transition hover:border-blue-300 hover:shadow-lg"
              >
                <div className="rounded-xl bg-blue-50 p-4 text-blue-600">
                  <GitBranch size={25} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">GitHub</p>
                  <p className="font-semibold text-slate-900">Zoya-shaik</p>
                </div>
                <ExternalLink className="ml-auto text-slate-400" />
              </a>

              <a
                href="https://www.linkedin.com/in/ramzanbi-shaik-3a3b7b408"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-5 rounded-2xl border border-slate-200 p-6 transition hover:border-blue-300 hover:shadow-lg"
              >
                <div className="rounded-xl bg-blue-50 p-4 text-blue-600">
                  <BriefcaseBusiness size={25} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">LinkedIn</p>
                  <p className="font-semibold text-slate-900">Ramzanbi Shaik</p>
                </div>
                <ExternalLink className="ml-auto text-slate-400" />
              </a>
            </div>

            <div className="mt-10 text-center">
              <p className="flex items-center justify-center gap-2 text-slate-500">
                <MapPin size={17} className="text-blue-600" />
                Hyderabad, Telangana, India
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row">
          <p className="font-bold text-slate-900">
            Ramzanbi<span className="text-blue-600">.</span>
          </p>
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Ramzanbi Shaik. All rights reserved.
          </p>
          <a href="#home" className="text-sm font-semibold text-blue-600 hover:text-blue-700">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
