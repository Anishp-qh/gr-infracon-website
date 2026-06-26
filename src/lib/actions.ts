'use server';

import { revalidatePath } from 'next/cache';
import { addInquiry, updateInquiryStatus, deleteInquiry, saveProject, deleteProject, Project } from './db';
import fs from 'fs/promises';
import path from 'path';

export async function submitInquiryAction(prevState: any, formData: FormData) {
  try {
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const subject = formData.get('subject') as string;
    const project = formData.get('project') as string;
    const message = formData.get('message') as string;
    
    // Spam protection: honeypot field
    const honeypot = formData.get('website_url') as string;
    if (honeypot) {
      return { success: true, message: 'Inquiry submitted successfully.', error: '' }; // Silently reject bots
    }
    
    // Basic server-side validation
    if (!name || !email || !phone || !message) {
      return { success: false, message: '', error: 'Please fill in all required fields.' };
    }

    addInquiry({
      name,
      email,
      phone,
      subject: subject || 'General Contracting Request',
      project: project || 'General Inquiry',
      message
    });

    revalidatePath('/admin');
    return { success: true, message: 'Thank you. Your inquiry has been submitted and registered. Our team will contact you shortly.', error: '' };
  } catch (error) {
    console.error('Error submitting inquiry server action:', error);
    return { success: false, message: '', error: 'An unexpected error occurred. Please try again.' };
  }
}

export async function updateInquiryStatusAction(id: string, status: 'new' | 'contacted' | 'archived') {
  try {
    const res = updateInquiryStatus(id, status);
    revalidatePath('/admin');
    return { success: res };
  } catch (error) {
    console.error('Error updating inquiry status:', error);
    return { success: false };
  }
}

export async function deleteInquiryAction(id: string) {
  try {
    const res = deleteInquiry(id);
    revalidatePath('/admin');
    return { success: res };
  } catch (error) {
    console.error('Error deleting inquiry:', error);
    return { success: false };
  }
}

export async function saveProjectAction(project: Project) {
  try {
    const res = saveProject(project);
    revalidatePath('/');
    revalidatePath('/projects');
    revalidatePath(`/projects/${project.id}`);
    revalidatePath('/admin');
    revalidatePath('/about');
    revalidatePath('/services');
    return { success: res };
  } catch (error) {
    console.error('Error saving project:', error);
    return { success: false };
  }
}

export async function deleteProjectAction(id: string) {
  try {
    const res = deleteProject(id);
    revalidatePath('/');
    revalidatePath('/projects');
    revalidatePath(`/projects/${id}`);
    revalidatePath('/admin');
    revalidatePath('/about');
    revalidatePath('/services');
    return { success: res };
  } catch (error) {
    console.error('Error deleting project:', error);
    return { success: false };
  }
}

export async function uploadImagesAction(formData: FormData) {
  try {
    const files = formData.getAll('files') as unknown as File[];
    if (!files || files.length === 0) {
      return { success: false, urls: [], error: 'No files provided' };
    }

    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    
    // Ensure upload directory exists
    await fs.mkdir(uploadDir, { recursive: true });

    const urls: string[] = [];

    for (const file of files) {
      if (!file || !file.name || !file.type || !file.type.startsWith('image/')) {
        continue;
      }
      
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      // Create unique filename
      const fileExt = path.extname(file.name) || '.jpg';
      const cleanBaseName = path.basename(file.name, fileExt).replace(/[^a-zA-Z0-9_-]/g, '_');
      const fileName = `${cleanBaseName}-${Date.now()}${fileExt}`;
      const filePath = path.join(uploadDir, fileName);

      await fs.writeFile(filePath, buffer);
      urls.push(`/uploads/${fileName}`);
    }

    return { success: true, urls };
  } catch (error: any) {
    console.error('Upload error in server action:', error);
    return { success: false, urls: [], error: error.message || 'Failed to upload images' };
  }
}
