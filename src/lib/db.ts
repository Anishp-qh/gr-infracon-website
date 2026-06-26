import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'src/data/db.json');

export interface Project {
  id: string;
  title: string;
  category: string;
  type: 'ongoing' | 'completed';
  location: string;
  area: string;
  value: string;
  units: string;
  startDate: string;
  completionDate: string;
  progress: number;
  contractType: string;
  description: string;
  challenges: string;
  solutions: string;
  concreteVolume?: string;
  steelQty?: string;
  towers?: string;
  images: string[];
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  project: string;
  message: string;
  status: 'new' | 'contacted' | 'archived';
  createdAt: string;
}

export interface MachineryItem {
  name: string;
  count: number;
}

export interface MachineryCategory {
  category: string;
  items: MachineryItem[];
}

export interface ManpowerItem {
  role: string;
  count: number;
}

export interface TeamMember {
  name: string;
  role: string;
  email: string;
  phone: string;
}

export interface DBData {
  projects: Project[];
  inquiries: Inquiry[];
  machinery: MachineryCategory[];
  manpower: ManpowerItem[];
  team: TeamMember[];
}

// Read database contents
export function readDB(): DBData {
  try {
    if (!fs.existsSync(DB_PATH)) {
      // Return default empty structure if file does not exist
      return { projects: [], inquiries: [], machinery: [], manpower: [], team: [] };
    }
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(raw);
  } catch (error) {
    console.error('Error reading database file:', error);
    return { projects: [], inquiries: [], machinery: [], manpower: [], team: [] };
  }
}

// Write database contents
export function writeDB(data: DBData): boolean {
  try {
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing to database file:', error);
    return false;
  }
}

// API helper functions
export function getProjects(): Project[] {
  return readDB().projects;
}

export function getProjectById(id: string): Project | undefined {
  return readDB().projects.find(p => p.id === id);
}

export function getInquiries(): Inquiry[] {
  return readDB().inquiries;
}

export function getMachinery(): MachineryCategory[] {
  return readDB().machinery;
}

export function getManpower(): ManpowerItem[] {
  return readDB().manpower;
}

export function getTeam(): TeamMember[] {
  return readDB().team;
}

// Operations
export function addInquiry(inquiryData: Omit<Inquiry, 'id' | 'status' | 'createdAt'>): Inquiry {
  const db = readDB();
  const newInquiry: Inquiry = {
    ...inquiryData,
    id: `inq-${Date.now()}`,
    status: 'new',
    createdAt: new Date().toISOString(),
  };
  db.inquiries.unshift(newInquiry); // Add to the top
  writeDB(db);
  return newInquiry;
}

export function updateInquiryStatus(id: string, status: Inquiry['status']): boolean {
  const db = readDB();
  const inquiry = db.inquiries.find(inq => inq.id === id);
  if (inquiry) {
    inquiry.status = status;
    return writeDB(db);
  }
  return false;
}

export function deleteInquiry(id: string): boolean {
  const db = readDB();
  const index = db.inquiries.findIndex(inq => inq.id === id);
  if (index !== -1) {
    db.inquiries.splice(index, 1);
    return writeDB(db);
  }
  return false;
}

export function saveProject(project: Project): boolean {
  const db = readDB();
  const index = db.projects.findIndex(p => p.id === project.id);
  if (index !== -1) {
    db.projects[index] = project;
  } else {
    db.projects.push(project);
  }
  return writeDB(db);
}

export function deleteProject(id: string): boolean {
  const db = readDB();
  const index = db.projects.findIndex(p => p.id === id);
  if (index !== -1) {
    db.projects.splice(index, 1);
    return writeDB(db);
  }
  return false;
}
