'use server';

import { heroImageSuggestion } from '@/ai/flows/hero-image-suggestion';
import { z } from 'zod';
import nodemailer from 'nodemailer';

// Store environment variables in constants at the module level
const VIDEO_PASSWORD = process.env.VIDEO_PASSWORD;
const PROTOTYPE_PASSWORD = process.env.PROTOTYPE_PASSWORD;


interface SuggestionInput {
  companyBrand: string;
  homepageElements: string;
}

export async function getHeroSuggestion({ companyBrand, homepageElements }: SuggestionInput) {
  try {
    const result = await heroImageSuggestion({
      companyBrand,
      homepageElements,
    });
    return { suggestion: result.suggestion, error: null };
  } catch (error) {
    console.error(error);
    return { suggestion: null, error: 'Failed to get suggestion. Please try again.' };
  }
}

const applicationSchema = z.object({
  firstName: z.string().min(1, { message: 'First name is required' }),
  lastName: z.string().min(1, { message: 'Last name is required' }),
  email: z.string().email({ message: 'Invalid email address' }),
  phone: z.string().min(1, { message: 'Phone number is required' }),
  location: z.string().min(1, { message: 'Please select a location' }),
  linkedin: z.string().url({ message: 'Please enter a valid URL' }).optional().or(z.literal('')),
  jobRoles: z.string().min(1, { message: 'Job roles are required' }),
});

export async function submitApplication(values: unknown) {
  try {
    const validatedData = applicationSchema.parse(values);
    
    // Create a transporter object using the default SMTP transport
    // You need to set up your email provider's credentials in environment variables
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT),
      secure: process.env.EMAIL_SECURE === 'true', // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Construct email content
    const emailHtml = `
      <h1>New Job Application</h1>
      <p><strong>First Name:</strong> ${validatedData.firstName}</p>
      <p><strong>Last Name:</strong> ${validatedData.lastName}</p>
      <p><strong>Email:</strong> ${validatedData.email}</p>
      <p><strong>Phone:</strong> ${validatedData.phone}</p>
      <p><strong>Location:</strong> ${validatedData.location}</p>
      <p><strong>LinkedIn:</strong> <a href="${validatedData.linkedin}">${validatedData.linkedin}</a></p>
      <p><strong>Job Roles:</strong> ${validatedData.jobRoles}</p>
    `;

    // Send mail with defined transport object
    await transporter.sendMail({
      from: `"INERA Careers" <${process.env.EMAIL_FROM}>`,
      to: 'inerasoftware@gmail.com', // The recipient email address
      subject: 'New Job Application Received',
      html: emailHtml,
    });

    console.log('New application received and email sent:', validatedData);

    return { success: true, error: null };
  } catch (error) {
    console.error('Application submission error:', error);
    if (error instanceof z.ZodError) {
      return { success: false, error: 'Please check your form for errors.' };
    }
    // Provide a more specific error if email fails
    if (error instanceof Error && 'code' in error && (error as any).code === 'ECONNREFUSED') {
       return { success: false, error: 'Email service is not configured. Please contact support.' };
    }
    return { success: false, error: 'An unexpected error occurred. Please try again.' };
  }
}

export async function verifyPassword(type: 'video' | 'prototype', passwordAttempt: string) {
  let correctPassword;

  if (type === 'video') {
    correctPassword = VIDEO_PASSWORD;
  } else if (type === 'prototype') {
    correctPassword = PROTOTYPE_PASSWORD;
  }

  if (!correctPassword) {
    // This will now log on the Vercel server, helping debug if the variables aren't set
    console.error(`Password for ${type} is not set in environment variables.`);
    return false;
  }

  return passwordAttempt === correctPassword;
}