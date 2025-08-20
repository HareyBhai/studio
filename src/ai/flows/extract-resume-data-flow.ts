
'use server';
/**
 * @fileOverview An AI agent for extracting structured data from a resume.
 *
 * - extractResumeData - A function that handles the resume data extraction process.
 * - ExtractResumeDataInput - The input type for the extractResumeData function.
 * - ResumeData - The return type for the extractResumeData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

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


const ExtractResumeDataInputSchema = z.object({
  resumeDataUri: z
    .string()
    .describe(
      "The resume file (image or PDF) as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ExtractResumeDataInput = z.infer<typeof ExtractResumeDataInputSchema>;


export async function extractResumeData(input: ExtractResumeDataInput): Promise<ResumeData> {
  return extractResumeDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractResumeDataPrompt',
  input: {schema: ExtractResumeDataInputSchema},
  output: {schema: ResumeDataSchema},
  prompt: `You are an expert resume parser. Extract all the information from the provided resume.
The user's resume is provided as an image or document.
Carefully extract all the sections: name, title, location, summary, contact information, work experience, education, and skills.
For the initials, use the first letter of the first name and the first letter of the last name.
For linkedin and github, just provide the username or the relevant part of the URL, not the full URL.

Resume: {{media url=resumeDataUri}}`,
});

const extractResumeDataFlow = ai.defineFlow(
  {
    name: 'extractResumeDataFlow',
    inputSchema: ExtractResumeDataInputSchema,
    outputSchema: ResumeDataSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
