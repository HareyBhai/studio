
'use client';

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { SidebarProvider, Sidebar, SidebarTrigger, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarFooter, SidebarInset } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Download, Github, Linkedin, Mail, Phone, MapPin, Upload, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { extractResumeData } from "@/ai/flows/extract-resume-data-flow";
import { z } from "zod";

const ResumeDataSchema = z.object({
  name: z.string().describe('The full name of the person.'),
  title: z.string().describe('The professional title, like "Senior Software Engineer".'),
  location: z.string().describe('The city and state, like "San Francisco, CA".'),
  initials: z.string().describe('The initials of the name.'),
  summary: z.string().describe('A 1-2 paragraph summary of the person\'s professional background.'),
  contact: z.object({
    email: z.string().describe('The email address.'),
    phone: z.string().describe('The phone number.'),
    linkedin: z.string().describe('The LinkedIn profile URL or username.'),
    github: z.string().describe('The GitHub profile username.'),
  }),
  experience: z.array(z.object({
    company: z.string().describe('The name of the company.'),
    role: z.string().describe('The role or title at the company.'),
    period: z.string().describe('The start and end dates of the employment.'),
    description: z.string().describe('A description of the responsibilities and achievements.'),
  })),
  education: z.array(z.object({
    institution: z.string().describe('The name of the educational institution.'),
    degree: z.string().describe('The degree obtained.'),
    period: z.string().describe('The start and end dates of the education.'),
  })),
  skills: z.array(z.string()).describe('A list of skills.'),
});
export type ResumeData = z.infer<typeof ResumeDataSchema>;


const initialResumeData: ResumeData = {
  name: "Alex Doe",
  title: "Senior Software Engineer",
  location: "San Francisco, CA",
  initials: "AD",
  summary: "A passionate and creative senior software engineer with over 10 years of experience in building and scaling web applications. Expertise in JavaScript, React, Node.js, and cloud architectures. Proven ability to lead projects and mentor junior developers to achieve technical excellence.",
  contact: {
    email: "alex.doe@example.com",
    phone: "+1 (123) 456-7890",
    linkedin: "linkedin.com/in/alexdoe",
    github: "github.com/alexdoe",
  },
  experience: [
    {
      company: "Tech Solutions Inc.",
      role: "Senior Software Engineer",
      period: "2018 - Present",
      description: "Led the development of a high-traffic e-commerce platform using Next.js and TypeScript. Architected and implemented a microservices-based backend on AWS. Improved application performance by 40% through code optimization and infrastructure upgrades. Mentored a team of 5 junior engineers.",
    },
    {
      company: "Innovate Co.",
      role: "Software Engineer",
      period: "2015 - 2018",
      description: "Developed and maintained features for a large-scale social media application. Worked extensively with React, Redux, and Node.js. Contributed to CI/CD pipeline improvements, reducing deployment times by 50%.",
    },
    {
      company: "Web Crafters",
      role: "Junior Web Developer",
      period: "2013 - 2015",
      description: "Built responsive websites for various clients using HTML, CSS, and jQuery. Gained foundational knowledge in web development and agile methodologies.",
    },
  ],
  education: [
    {
      institution: "State University",
      degree: "M.S. in Computer Science",
      period: "2011 - 2013",
    },
    {
      institution: "City College",
      degree: "B.S. in Information Technology",
      period: "2007 - 2011",
    },
  ],
  skills: [
    "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Express",
    "Python", "GraphQL", "REST APIs", "PostgreSQL", "MongoDB", "Docker",
    "Kubernetes", "AWS", "CI/CD", "Agile Methodologies", "Git", "Figma"
  ],
};


export default function ProfolioPage() {
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const resumeDataUri = e.target?.result as string;
        if (resumeDataUri) {
          setIsLoading(true);
          try {
            const extractedData = await extractResumeData({ resumeDataUri });
            setResumeData(extractedData);
            toast({
              title: "Success",
              description: "Your resume has been parsed and the information updated.",
            });
          } catch (error) {
            console.error(error);
            toast({
              variant: "destructive",
              title: "Error",
              description: "There was an error parsing your resume. Please try again.",
            });
          } finally {
            setIsLoading(false);
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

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
               <a href="/alex-doe-resume.pdf" download className="w-full">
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
              <section id="uploader">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold">Upload Your Resume</CardTitle>
                    <CardDescription>
                      Upload your resume (PDF or image) and we'll use AI to automatically fill in your details.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4">
                      <label htmlFor="resume-upload" className="w-full">
                        <Button asChild className="w-full cursor-pointer">
                          {isLoading ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              <span>Parsing...</span>
                            </>
                          ) : (
                            <>
                              <Upload className="mr-2" />
                              <span>Upload Resume</span>
                            </>
                          )}
                        </Button>
                      </label>
                      <Input id="resume-upload" type="file" className="hidden" onChange={handleFileChange} accept="application/pdf,image/*" disabled={isLoading} />
                    </div>
                  </CardContent>
                </Card>
              </section>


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
                    <CardTitle className="text-2xl font-bold">Work Experience</CardTitle>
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
                  <CardContent className="flex flex-wrap gap-2">
                    {resumeData.skills.map(skill => (
                      <Badge key={skill} variant="secondary" className="text-sm py-1 px-3">{skill}</Badge>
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
