
'use client';

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { SidebarProvider, Sidebar, SidebarTrigger, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarFooter, SidebarInset } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Download, Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";

// The shape of the resume data
export type ResumeData = {
  name: string;
  title: string;
  location: string;
  initials: string;
  summary: string;
  contact: {
    email: string;
    phone: string;
    linkedin: string;
    github: string;
  };
  experience: Array<{
    company: string;
    role: string;
    period: string;
    description: string;
  }>;
  projects: Array<{
    name: string;
    description: string;
    techStack: string;
    year: string;
  }>;
  education: Array<{
    institution: string;
    degree: string;
    period: string;
    cgpa?: string;
    percentage?: string;
  }>;
  skills: {
    languages: string[];
    core: string[];
    frontend: string[];
    backend: string[];
    tools: string[];
  };
  certifications: Array<{
    name: string;
    issuer: string;
    year: string;
  }>;
  achievements: Array<{
    platform: string;
    details: string;
    link?: string;
  }>;
};


const initialResumeData: ResumeData = {
  name: "Hari Hara Sudhan J",
  title: "Full Stack Developer",
  location: "Tamil Nadu, India",
  initials: "HJ",
  summary: "A passionate and motivated developer with experience in building responsive web applications using the MERN stack. Strong foundation in both front-end and back-end development, with a focus on creating user-friendly interfaces and efficient, scalable solutions. Eager to contribute to challenging projects and continue learning new technologies.",
  contact: {
    email: "hariharasudhan.j2022ece@sece.ac.in",
    phone: "+91 8870600196",
    linkedin: "linkedin.com/in/hari-hara-sudhan-j",
    github: "github.com/HARIHARASUDHAN-J",
  },
  experience: [
    {
      company: "Better Tomorrow",
      role: "MERN Stack Intern",
      period: "2024",
      description: "Designed and developed a responsive personal portfolio website to showcase skills, education, and professional background. Implemented a clean and user-friendly interface with intuitive navigation, a contact section, and integrated GitHub and LinkedIn profile links. Optimized for all screen sizes to ensure accessibility and professional presentation.",
    },
    {
      company: "Octanet Services PVT LTD",
      role: "Web Development Intern",
      period: "2024",
      description: "Contributed and learned core concepts of front-end and back-end web development. Developed a responsive To-Do List web application with task creation, update and delete features. Gained practical experience in building interactive UIs and managing project workflows.",
    },
  ],
  projects: [
      {
        name: "Ultrasonic Animal Repellent",
        description: "Our project aims to develop an ultrasonic animal repellent device designed to deter unwanted animals from entering specific areas, such as gardens, yards, or farms. Ultrasonic sound waves, which are inaudible to humans but irritating to many animals, will be emitted by the device to discourage them from approaching.",
        techStack: "IOT, ML, MySQL",
        year: "2024"
      },
      {
        name: "Credit based Waste Management System",
        description: "Designed an IoT-based system that rewards waste disposal with redeemable credits. Utilized a webcam for waste identification, a load cell for weight measurement, and an RFID-based card to store points. Integrated machine learning for waste classification, embedded systems for sensor control, and a backend server for credit management.",
        techStack: "IOT, ML, FIREBASE",
        year: "2023"
      }
  ],
  education: [
    {
      institution: "Sri Eshwar College of Engineering",
      degree: "B.E. in Electronics and Communication Engineering",
      period: "2022 - 2026",
      cgpa: "7.5 (Up to 6th Sem)",
    },
    {
      institution: "Senthil Public School",
      degree: "HSC",
      period: "2019 - 2021",
      percentage: "79.4%",
    },
     {
      institution: "St. Joseph’s Academy",
      degree: "SSLC",
      period: "2018 - 2019",
      percentage: "73.6%",
    },
  ],
  skills: {
    languages: ["Java", "CSS", "HTML", "Python", "C++", "Embedded C"],
    core: ["Data Structures and Algorithm", "OOPs", "IOT"],
    frontend: ["HTML", "CSS", "Javascript", "ReactJS"],
    backend: ["SQL", "NodeJS"],
    tools: ["VS code", "Eclipse", "GitHub", "Canva", "MongoDB", "Google Colab", "Arduino IDE", "Figma"]
  },
  certifications: [
      { name: "Mastering Data Structures & Algorithms using C and C++", issuer: "Udemy", year: "2024" },
      { name: "Full Stack", issuer: "Coursera", year: "2024" },
      { name: "Cloud Computing", issuer: "NPTEL", year: "2023" },
      { name: "SQL(Intermediate)", issuer: "HackerRank", year: "2024" }
  ],
  achievements: [
    { platform: "Leetcode", details: "Solved 150+ problems | Global Ranking- 351,361 | Max Rating - 1,554", link: "https://leetcode.com/u/hariharasudhan2004/" },
    { platform: "Codechef", details: "Solved 250+ problems", link: "https://www.codechef.com/users/hari_sudhan_24" },
    { platform: "Hackerrank", details: "Badges-3 Star in C | 2 Star in Java", link: "https://www.hackerrank.com/profile/hariharasudhan_1" },
    { platform: "Project Expo", details: "Secured 3rd place in the Project Expo 2024 held in Sri Eshwar College of Engineering."}
  ]
};


export default function ProfolioPage() {
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <Sidebar>
          <SidebarContent className="flex flex-col">
            <div className="flex-1">
              <SidebarHeader>
                <div className="flex flex-col items-center text-center gap-4">
                  <Avatar className="h-24 w-24 border-2 border-sidebar-accent">
                    <AvatarImage src={"https://placehold.co/128x128.png"} alt={resumeData.name} data-ai-hint="person portrait"/>
                    <AvatarFallback>{resumeData.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h2 className="text-2xl font-semibold text-sidebar-foreground">{resumeData.name}</h2>
                    <p className="text-sm text-sidebar-foreground/80">{resumeData.title}</p>
                  </div>
                </div>
              </SidebarHeader>

              <Separator className="my-4" />

              <SidebarMenu className="px-4 space-y-2">
                <p className="px-2 pt-2 pb-1 text-xs font-semibold text-muted-foreground">CONTACT</p>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild variant="ghost" className="justify-start w-full">
                    <a href={`mailto:${resumeData.contact.email}`}>
                      <Mail />
                      <span>{resumeData.contact.email}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild variant="ghost" className="justify-start w-full">
                    <a href={`tel:${resumeData.contact.phone}`}>
                      <Phone />
                      <span>{resumeData.contact.phone}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <SidebarMenuButton asChild variant="ghost" className="justify-start w-full">
                    <a href={`https://${resumeData.contact.linkedin}`} target="_blank" rel="noopener noreferrer">
                      <Linkedin />
                      <span>LinkedIn</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild variant="ghost" className="justify-start w-full">
                    <a href={`https://${resumeData.contact.github}`} target="_blank" rel="noopener noreferrer">
                      <Github />
                      <span>GitHub</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                  <SidebarMenuButton variant="ghost" className="justify-start w-full cursor-default">
                      <MapPin />
                      <span>{resumeData.location}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </div>
            <SidebarFooter>
               <a href="/hari-hara-sudhan-j-resume.pdf" download className="w-full">
                  <Button variant="outline" className="w-full border-accent hover:bg-accent/50">
                    <Download className="mr-2" />
                    Download Resume
                  </Button>
               </a>
            </SidebarFooter>
          </SidebarContent>
        </Sidebar>

        <SidebarInset>
          <div className="p-4 sm:p-6 lg:p-10">
            <div className="flex justify-end mb-4 md:hidden">
              <SidebarTrigger />
            </div>
            
            <main className="space-y-12">
              <section id="summary">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold">About Me</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{resumeData.summary}</p>
                  </CardContent>
                </Card>
              </section>

              <section id="experience">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold">Internships</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    {resumeData.experience.map((job, index) => (
                      <div key={index} className="relative pl-6 before:absolute before:left-0 before:top-2 before:h-full before:w-px before:bg-border last:before:hidden">
                         <div className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-accent"></div>
                         <p className="text-sm text-muted-foreground">{job.period}</p>
                         <h3 className="mt-1 text-lg font-semibold text-foreground">{job.role} at {job.company}</h3>
                         <p className="mt-2 text-muted-foreground leading-relaxed">{job.description}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </section>

               <section id="projects">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold">Projects</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-8">
                    {resumeData.projects.map((project, index) => (
                      <div key={index} className="relative pl-6 before:absolute before:left-0 before:top-2 before:h-full before:w-px before:bg-border last:before:hidden">
                         <div className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-accent"></div>
                          <p className="text-sm text-muted-foreground">{project.year}</p>
                         <h3 className="mt-1 text-lg font-semibold text-foreground">{project.name}</h3>
                         <p className="mt-2 text-muted-foreground leading-relaxed">{project.description}</p>
                         <p className="mt-2 text-sm text-muted-foreground/80"><strong>Tech Stack:</strong> {project.techStack}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </section>

              <section id="education">
                 <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold">Education</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                     {resumeData.education.map((edu, index) => (
                      <div key={index}>
                         <p className="text-sm text-muted-foreground">{edu.period}</p>
                         <h3 className="mt-1 text-lg font-semibold text-foreground">{edu.degree}</h3>
                         <p className="text-muted-foreground">{edu.institution}</p>
                         {edu.cgpa && <p className="text-sm text-muted-foreground">CGPA: {edu.cgpa}</p>}
                         {edu.percentage && <p className="text-sm text-muted-foreground">Percentage: {edu.percentage}</p>}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </section>
              
              <section id="skills">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold">Skills</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                        <h4 className="font-semibold mb-2">Languages</h4>
                        <div className="flex flex-wrap gap-2">
                            {resumeData.skills.languages.map(skill => (
                            <Badge key={skill} variant="secondary" className="text-sm py-1 px-3">{skill}</Badge>
                            ))}
                        </div>
                    </div>
                     <div>
                        <h4 className="font-semibold mb-2">Core Concepts</h4>
                        <div className="flex flex-wrap gap-2">
                            {resumeData.skills.core.map(skill => (
                            <Badge key={skill} variant="secondary" className="text-sm py-1 px-3">{skill}</Badge>
                            ))}
                        </div>
                    </div>
                     <div>
                        <h4 className="font-semibold mb-2">Frontend</h4>
                        <div className="flex flex-wrap gap-2">
                            {resumeData.skills.frontend.map(skill => (
                            <Badge key={skill} variant="secondary" className="text-sm py-1 px-3">{skill}</Badge>
                            ))}
                        </div>
                    </div>
                     <div>
                        <h4 className="font-semibold mb-2">Backend</h4>
                        <div className="flex flex-wrap gap-2">
                            {resumeData.skills.backend.map(skill => (
                            <Badge key={skill} variant="secondary" className="text-sm py-1 px-3">{skill}</Badge>
                            ))}
                        </div>
                    </div>
                     <div>
                        <h4 className="font-semibold mb-2">Tools</h4>
                        <div className="flex flex-wrap gap-2">
                            {resumeData.skills.tools.map(skill => (
                            <Badge key={skill} variant="secondary" className="text-sm py-1 px-3">{skill}</Badge>
                            ))}
                        </div>
                    </div>
                  </CardContent>
                </Card>
              </section>

              <section id="certifications">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold">Certifications</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {resumeData.certifications.map((cert, index) => (
                      <div key={index}>
                        <p className="text-sm text-muted-foreground">{cert.year}</p>
                        <h3 className="mt-1 font-semibold text-foreground">{cert.name}</h3>
                        <p className="text-muted-foreground">{cert.issuer}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </section>

              <section id="achievements">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold">Achievements</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {resumeData.achievements.map((ach, index) => (
                       <div key={index}>
                        <h3 className="font-semibold text-foreground">{ach.platform}</h3>
                        <p className="text-muted-foreground">{ach.details}</p>
                        {ach.link && <a href={ach.link} target="_blank" rel="noopener noreferrer" className="text-sm text-accent-foreground/80 hover:underline">Profile Link</a>}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </section>
            </main>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
