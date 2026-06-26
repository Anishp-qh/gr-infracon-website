'use client';

import { useState } from 'react';
import { Project, Inquiry } from '@/lib/db';
import { 
  updateInquiryStatusAction, 
  deleteInquiryAction, 
  saveProjectAction, 
  deleteProjectAction,
  uploadImagesAction
} from '@/lib/actions';
import { 
  Inbox, 
  Building2, 
  Plus, 
  Lock, 
  Eye, 
  Check, 
  Archive, 
  Trash2, 
  X, 
  Settings,
  AlertCircle,
  Upload,
  Image as ImageIcon,
  Loader2
} from 'lucide-react';

interface AdminDashboardProps {
  initialProjects: Project[];
  initialInquiries: Inquiry[];
}

const CURATED_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800&auto=format&fit=crop',
    label: 'High-Rise Residential'
  },
  {
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop',
    label: 'Glass Office Commercial'
  },
  {
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
    label: 'Luxury Villa / Mansion'
  },
  {
    url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop',
    label: 'Under Construction Site'
  },
  {
    url: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?q=80&w=800&auto=format&fit=crop',
    label: 'Concrete Foundation'
  },
  {
    url: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop',
    label: 'Steel & Concrete structure'
  },
  {
    url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop',
    label: 'Luxe Residential Facade'
  },
  {
    url: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=800&auto=format&fit=crop',
    label: 'Site Excavation & Crane'
  }
];

export default function AdminDashboard({ initialProjects, initialInquiries }: AdminDashboardProps) {
  // Simple Authentication Gate
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');

  // Active Tab
  const [activeTab, setActiveTab] = useState<'inquiries' | 'projects'>('inquiries');

  // Local state for live updates
  const [inquiries, setInquiries] = useState<Inquiry[]>(initialInquiries);
  const [projects, setProjects] = useState<Project[]>(initialProjects);

  // Modal / Form state for Project editing
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);

  // Form inputs
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Residential');
  const [type, setType] = useState<'ongoing' | 'completed'>('ongoing');
  const [location, setLocation] = useState('');
  const [area, setArea] = useState('');
  const [value, setValue] = useState('');
  const [units, setUnits] = useState('');
  const [startDate, setStartDate] = useState('');
  const [completionDate, setCompletionDate] = useState('');
  const [progress, setProgress] = useState(0);
  const [contractType, setContractType] = useState('Shell and core works');
  const [description, setDescription] = useState('');
  const [challenges, setChallenges] = useState('');
  const [solutions, setSolutions] = useState('');
  const [towers, setTowers] = useState('');
  const [concreteVolume, setConcreteVolume] = useState('');
  const [steelQty, setSteelQty] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [externalUrl, setExternalUrl] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === 'infracon2026') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Access denied: Invalid corporate passcode.');
    }
  };

  const handleStatusUpdate = async (id: string, newStatus: 'new' | 'contacted' | 'archived') => {
    const res = await updateInquiryStatusAction(id, newStatus);
    if (res.success) {
      setInquiries(prev => 
        prev.map(inq => inq.id === id ? { ...inq, status: newStatus } : inq)
      );
    }
  };

  const handleInquiryDelete = async (id: string) => {
    if (confirm('Are you sure you want to permanently delete this inquiry?')) {
      const res = await deleteInquiryAction(id);
      if (res.success) {
        setInquiries(prev => prev.filter(inq => inq.id !== id));
      }
    }
  };

  const handleEditClick = (project: Project) => {
    setEditingProject(project);
    setTitle(project.title);
    setCategory(project.category);
    setType(project.type);
    setLocation(project.location);
    setArea(project.area);
    setValue(project.value);
    setUnits(project.units);
    setStartDate(project.startDate);
    setCompletionDate(project.completionDate);
    setProgress(project.progress);
    setContractType(project.contractType);
    setDescription(project.description);
    setChallenges(project.challenges);
    setSolutions(project.solutions);
    setTowers(project.towers || '');
    setConcreteVolume(project.concreteVolume || '');
    setSteelQty(project.steelQty || '');
    setImages(project.images || []);
    setExternalUrl('');
  };

  const handleOpenCreateModal = () => {
    setEditingProject(null);
    setTitle('');
    setCategory('Residential');
    setType('ongoing');
    setLocation('');
    setArea('');
    setValue('');
    setUnits('');
    setStartDate('');
    setCompletionDate('');
    setProgress(0);
    setContractType('Shell and core works');
    setDescription('');
    setChallenges('');
    setSolutions('');
    setTowers('');
    setConcreteVolume('');
    setSteelQty('');
    setImages([]);
    setExternalUrl('');
    setIsNewProjectModalOpen(true);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanImages = images.filter(Boolean);
    const projectId = editingProject ? editingProject.id : title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    const projectData: Project = {
      id: projectId,
      title,
      category,
      type,
      location,
      area,
      value,
      units,
      startDate,
      completionDate,
      progress: Number(progress),
      contractType,
      description,
      challenges,
      solutions,
      towers: towers || undefined,
      concreteVolume: concreteVolume || undefined,
      steelQty: steelQty || undefined,
      images: cleanImages,
    };

    const res = await saveProjectAction(projectData);
    if (res.success) {
      if (editingProject) {
        setProjects(prev => prev.map(p => p.id === projectId ? projectData : p));
        setEditingProject(null);
      } else {
        setProjects(prev => [...prev, projectData]);
        setIsNewProjectModalOpen(false);
      }
    } else {
      alert('Error saving project to database.');
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append('files', files[i]);
    }

    try {
      const res = await uploadImagesAction(formData);
      if (res.success && res.urls && res.urls.length > 0) {
        setImages(prev => [...prev, ...res.urls]);
      } else {
        alert(res.error || 'Failed to upload images.');
      }
    } catch (err) {
      console.error(err);
      alert('An error occurred during file upload.');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const handleAddExternalUrl = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!externalUrl.trim()) return;
    if (!externalUrl.startsWith('http://') && !externalUrl.startsWith('https://') && !externalUrl.startsWith('/')) {
      alert('Please enter a valid URL (starting with http://, https://, or a local path).');
      return;
    }
    setImages(prev => [...prev, externalUrl.trim()]);
    setExternalUrl('');
  };

  const handleRemoveImage = (indexToRemove: number) => {
    setImages(prev => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleProjectDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this project from the database?')) {
      const res = await deleteProjectAction(id);
      if (res.success) {
        setProjects(prev => prev.filter(p => p.id !== id));
      }
    }
  };

  // 1. Password Gating screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-matte-black flex flex-col items-center justify-center p-6 font-sans">
        <div className="w-full max-w-md bg-graphite-gray border border-charcoal-border p-8 rounded-sm text-center shadow-2xl">
          <div className="w-12 h-12 rounded-full border border-gold-500/30 bg-gold-500/10 text-gold-500 flex items-center justify-center mx-auto mb-6">
            <Lock className="w-5 h-5" />
          </div>
          
          <h2 className="font-serif text-2xl font-bold text-white mb-2">GR Infracon Portal</h2>
          <p className="text-xs text-neutral-400 leading-relaxed mb-6">
            Protected internal administration console. Please provide credentials.
          </p>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5 text-left">
              <label htmlFor="pass" className="text-[9px] uppercase tracking-widest text-neutral-400 font-semibold">
                Access Passcode
              </label>
              <input
                type="password"
                id="pass"
                value={passcode}
                onChange={e => setPasscode(e.target.value)}
                placeholder="Enter password..."
                className="w-full bg-matte-black border border-charcoal-border focus:border-gold-500 px-4 py-3 text-xs text-white placeholder-neutral-600 focus:outline-none transition-colors rounded-sm text-center"
              />
              <span className="text-[10px] text-neutral-500 text-center mt-1">Hint: use `infracon2026` to test</span>
            </div>
            
            {authError && (
              <p className="text-[10px] text-rose-400 flex items-center justify-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {authError}
              </p>
            )}

            <button
              type="submit"
              className="mt-2 w-full py-3 text-xs uppercase tracking-widest font-semibold bg-gold-500 hover:bg-gold-400 text-matte-black transition-colors rounded-sm cursor-pointer"
            >
              Verify Credentials
            </button>
          </form>
        </div>
      </div>
    );
  }

  // 2. Authenticated Dashboard screen
  return (
    <div className="min-h-screen bg-matte-black text-white font-sans flex flex-col">
      {/* Header bar */}
      <div className="border-b border-charcoal-border bg-graphite-gray py-4 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Settings className="w-5 h-5 text-gold-500" />
            <h1 className="font-serif text-lg font-bold">GR Infracon Control Panel</h1>
          </div>
          <button 
            onClick={() => setIsAuthenticated(false)}
            className="text-[10px] uppercase tracking-widest text-neutral-400 hover:text-white border border-charcoal-border px-3 py-1.5 rounded-sm transition-colors"
          >
            Log Out
          </button>
        </div>
      </div>

      {/* Main Panel Content */}
      <div className="max-w-7xl w-full mx-auto px-6 lg:px-8 py-10 flex-grow">
        {/* Navigation tabs */}
        <div className="flex border-b border-charcoal-border mb-8">
          <button
            onClick={() => setActiveTab('inquiries')}
            className={`px-6 py-3 border-b-2 text-xs uppercase tracking-widest font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'inquiries'
                ? 'border-gold-500 text-gold-500'
                : 'border-transparent text-neutral-400 hover:text-white'
            }`}
          >
            <Inbox className="w-4 h-4" /> Inquiries Inbox ({inquiries.length})
          </button>
          <button
            onClick={() => setActiveTab('projects')}
            className={`px-6 py-3 border-b-2 text-xs uppercase tracking-widest font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'projects'
                ? 'border-gold-500 text-gold-500'
                : 'border-transparent text-neutral-400 hover:text-white'
            }`}
          >
            <Building2 className="w-4 h-4" /> Projects Manager ({projects.length})
          </button>
        </div>

        {/* Tab 1: Inquiries Inbox */}
        {activeTab === 'inquiries' && (
          <div className="flex flex-col gap-6">
            {inquiries.map((inq) => (
              <div 
                key={inq.id} 
                className={`border border-charcoal-border p-6 rounded-sm flex flex-col gap-4 transition-colors ${
                  inq.status === 'new' ? 'bg-gold-500/[0.02] border-gold-500/20' : 'bg-graphite-gray'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-border/50 pb-3">
                  <div>
                    <h3 className="font-serif text-base font-bold text-white flex items-center gap-2">
                      {inq.name}
                      {inq.status === 'new' && (
                        <span className="text-[8px] uppercase tracking-wider bg-gold-500/10 text-gold-400 px-1.5 py-0.5 rounded-sm border border-gold-500/20">
                          New
                        </span>
                      )}
                    </h3>
                    <p className="text-[10px] text-neutral-400 mt-1">
                      {inq.email} &bull; {inq.phone} &bull; {new Date(inq.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  
                  {/* Inquiry status toggle buttons */}
                  <div className="flex items-center gap-2">
                    {inq.status !== 'contacted' && (
                      <button
                        onClick={() => handleStatusUpdate(inq.id, 'contacted')}
                        className="px-2.5 py-1 text-[9px] uppercase tracking-wider text-emerald-400 hover:bg-emerald-500/10 border border-emerald-500/20 rounded-sm transition-colors flex items-center gap-1 cursor-pointer"
                        title="Mark Contacted"
                      >
                        <Check className="w-3 h-3" /> Mark Contacted
                      </button>
                    )}
                    {inq.status !== 'archived' && (
                      <button
                        onClick={() => handleStatusUpdate(inq.id, 'archived')}
                        className="px-2.5 py-1 text-[9px] uppercase tracking-wider text-neutral-400 hover:bg-neutral-500/10 border border-neutral-600 rounded-sm transition-colors flex items-center gap-1 cursor-pointer"
                        title="Archive Inquiry"
                      >
                        <Archive className="w-3 h-3" /> Archive
                      </button>
                    )}
                    <button
                      onClick={() => handleInquiryDelete(inq.id)}
                      className="p-1 text-rose-400 hover:bg-rose-500/10 rounded-sm transition-colors cursor-pointer"
                      title="Delete inquiry"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="text-xs text-neutral-300 font-light flex flex-col gap-2.5 font-sans leading-relaxed">
                  <p>
                    <strong className="text-white text-[10px] uppercase tracking-wider block mb-0.5">Subject Scope:</strong>
                    {inq.subject} &ndash; Referenced Project: <span className="text-gold-400">{inq.project}</span>
                  </p>
                  <p>
                    <strong className="text-white text-[10px] uppercase tracking-wider block mb-0.5">Message / Details:</strong>
                    {inq.message}
                  </p>
                </div>
              </div>
            ))}
            
            {inquiries.length === 0 && (
              <div className="text-center py-20 border border-dashed border-charcoal-border text-neutral-500 rounded-sm">
                Inquiries inbox is empty.
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Projects Manager */}
        {activeTab === 'projects' && (
          <div className="flex flex-col gap-6">
            <div className="flex justify-end mb-2">
              <button
                onClick={handleOpenCreateModal}
                className="px-4 py-2.5 text-xs uppercase tracking-widest font-semibold bg-gold-500 hover:bg-gold-400 text-matte-black transition-colors rounded-sm flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add New Project
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {projects.map((project) => (
                <div key={project.id} className="border border-charcoal-border bg-graphite-gray p-4 rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img 
                      src={project.images?.[0] || 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=800&auto=format&fit=crop'} 
                      alt="" 
                      className="w-16 h-12 object-cover rounded-sm border border-charcoal-border" 
                    />
                    <div>
                      <h3 className="font-serif text-sm font-bold text-white">{project.title}</h3>
                      <p className="text-[10px] text-neutral-400 font-sans mt-0.5">
                        {project.category} &bull; {project.location} &bull; {project.value}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEditClick(project)}
                      className="px-3 py-1.5 text-[10px] uppercase tracking-wider border border-charcoal-border hover:border-gold-500 text-neutral-300 hover:text-gold-500 transition-colors rounded-sm cursor-pointer"
                    >
                      Edit specs
                    </button>
                    <button
                      onClick={() => handleProjectDelete(project.id)}
                      className="p-2 text-rose-400 hover:bg-rose-500/10 rounded-sm transition-colors cursor-pointer"
                      title="Delete Project"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Project Form Modal (Add / Edit) */}
      {(editingProject || isNewProjectModalOpen) && (
        <div className="fixed inset-0 z-50 bg-matte-black/80 backdrop-blur-xs flex items-center justify-center p-6 overflow-y-auto">
          <div className="bg-graphite-gray border border-charcoal-border w-full max-w-3xl p-8 rounded-sm relative max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => {
                setEditingProject(null);
                setIsNewProjectModalOpen(false);
              }}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h2 className="font-serif text-xl font-bold text-white mb-6">
              {editingProject ? `Edit Project: ${editingProject.title}` : 'Add New Project'}
            </h2>
            
            <form onSubmit={handleSaveProject} className="flex flex-col gap-5 text-xs text-sans">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] uppercase tracking-wider text-neutral-400 font-semibold">Title *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    className="bg-matte-black border border-charcoal-border px-3 py-2 text-xs text-white focus:border-gold-500 focus:outline-none rounded-sm"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] uppercase tracking-wider text-neutral-400 font-semibold">Category</label>
                    <select
                      value={category}
                      onChange={e => setCategory(e.target.value)}
                      className="bg-matte-black border border-charcoal-border px-3 py-2 text-xs text-white focus:border-gold-500 focus:outline-none rounded-sm appearance-none cursor-pointer"
                    >
                      <option value="Residential">Residential</option>
                      <option value="Residential (Villas)">Residential (Villas)</option>
                      <option value="Commercial">Commercial</option>
                      <option value="Infrastructure">Infrastructure</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] uppercase tracking-wider text-neutral-400 font-semibold">Status Type</label>
                    <select
                      value={type}
                      onChange={e => setType(e.target.value as any)}
                      className="bg-matte-black border border-charcoal-border px-3 py-2 text-xs text-white focus:border-gold-500 focus:outline-none rounded-sm appearance-none cursor-pointer"
                    >
                      <option value="ongoing">Ongoing</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] uppercase tracking-wider text-neutral-400 font-semibold">Location *</label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                    className="bg-matte-black border border-charcoal-border px-3 py-2 text-xs text-white focus:border-gold-500 focus:outline-none rounded-sm"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] uppercase tracking-wider text-neutral-400 font-semibold">Built-Up Area *</label>
                  <input
                    type="text"
                    required
                    value={area}
                    onChange={e => setArea(e.target.value)}
                    placeholder="e.g. 5.1 Million Sq Ft"
                    className="bg-matte-black border border-charcoal-border px-3 py-2 text-xs text-white focus:border-gold-500 focus:outline-none rounded-sm"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] uppercase tracking-wider text-neutral-400 font-semibold">Contract Value *</label>
                  <input
                    type="text"
                    required
                    value={value}
                    onChange={e => setValue(e.target.value)}
                    placeholder="e.g. ₹ 857 Cr"
                    className="bg-matte-black border border-charcoal-border px-3 py-2 text-xs text-white focus:border-gold-500 focus:outline-none rounded-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] uppercase tracking-wider text-neutral-400 font-semibold">Units count</label>
                  <input
                    type="text"
                    value={units}
                    onChange={e => setUnits(e.target.value)}
                    placeholder="3726"
                    className="bg-matte-black border border-charcoal-border px-3 py-2 text-xs text-white focus:border-gold-500 focus:outline-none rounded-sm"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] uppercase tracking-wider text-neutral-400 font-semibold">Start date</label>
                  <input
                    type="text"
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                    placeholder="April 2021"
                    className="bg-matte-black border border-charcoal-border px-3 py-2 text-xs text-white focus:border-gold-500 focus:outline-none rounded-sm"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] uppercase tracking-wider text-neutral-400 font-semibold">Target completion</label>
                  <input
                    type="text"
                    value={completionDate}
                    onChange={e => setCompletionDate(e.target.value)}
                    placeholder="December 2026"
                    className="bg-matte-black border border-charcoal-border px-3 py-2 text-xs text-white focus:border-gold-500 focus:outline-none rounded-sm"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] uppercase tracking-wider text-neutral-400 font-semibold">Progress %</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={progress}
                    onChange={e => setProgress(Number(e.target.value))}
                    className="bg-matte-black border border-charcoal-border px-3 py-2 text-xs text-white focus:border-gold-500 focus:outline-none rounded-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] uppercase tracking-wider text-neutral-400 font-semibold">Contract Model</label>
                  <input
                    type="text"
                    value={contractType}
                    onChange={e => setContractType(e.target.value)}
                    placeholder="e.g. Turnkey Project / Shell & Core"
                    className="bg-matte-black border border-charcoal-border px-3 py-2 text-xs text-white focus:border-gold-500 focus:outline-none rounded-sm"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] uppercase tracking-wider text-neutral-400 font-semibold">Tower Config</label>
                  <input
                    type="text"
                    value={towers}
                    onChange={e => setTowers(e.target.value)}
                    placeholder="e.g. 12 Towers (2B+Stilt+23 Floors)"
                    className="bg-matte-black border border-charcoal-border px-3 py-2 text-xs text-white focus:border-gold-500 focus:outline-none rounded-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] uppercase tracking-wider text-neutral-400 font-semibold">Concrete volume (optional)</label>
                  <input
                    type="text"
                    value={concreteVolume}
                    onChange={e => setConcreteVolume(e.target.value)}
                    placeholder="e.g. 2,60,000 cum"
                    className="bg-matte-black border border-charcoal-border px-3 py-2 text-xs text-white focus:border-gold-500 focus:outline-none rounded-sm"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] uppercase tracking-wider text-neutral-400 font-semibold">Steel qty (optional)</label>
                  <input
                    type="text"
                    value={steelQty}
                    onChange={e => setSteelQty(e.target.value)}
                    placeholder="e.g. 25,500 Mt"
                    className="bg-matte-black border border-charcoal-border px-3 py-2 text-xs text-white focus:border-gold-500 focus:outline-none rounded-sm"
                  />
                </div>
              </div>

              {/* Image Manager Section */}
              <div className="flex flex-col gap-3 border border-charcoal-border bg-matte-black/40 p-5 rounded-sm">
                <span className="text-[10px] uppercase tracking-wider text-gold-500 font-bold block">
                  Project Gallery & Images
                </span>

                {/* Previews Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-2">
                  {images.map((url, idx) => (
                    <div key={idx} className="relative aspect-[16/10] bg-graphite-gray border border-charcoal-border rounded-sm overflow-hidden group">
                      <img
                        src={url}
                        alt={`Project image ${idx + 1}`}
                        className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-300"
                      />
                      <div className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="p-1.5 bg-matte-black/80 hover:bg-rose-500 text-white rounded-xs border border-charcoal-border transition-colors cursor-pointer"
                          title="Remove image"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="absolute bottom-1 left-1 bg-matte-black/60 px-1.5 py-0.5 rounded-xs text-[8px] text-neutral-400">
                        Image #{idx + 1}
                      </div>
                    </div>
                  ))}

                  {/* Loading Spinner Skeleton */}
                  {isUploading && (
                    <div className="relative aspect-[16/10] bg-graphite-gray border border-charcoal-border rounded-sm flex items-center justify-center">
                      <Loader2 className="w-5 h-5 text-gold-500 animate-spin" />
                      <span className="text-[8px] text-neutral-400 absolute bottom-1">Uploading...</span>
                    </div>
                  )}

                  {/* Upload Trigger Area */}
                  <label className="relative aspect-[16/10] bg-matte-black hover:bg-graphite-gray border border-dashed border-charcoal-border hover:border-gold-500/50 rounded-sm flex flex-col items-center justify-center cursor-pointer transition-all">
                    <Upload className="w-5 h-5 text-neutral-400 hover:text-gold-500 mb-1" />
                    <span className="text-[8px] uppercase tracking-wider text-neutral-400 font-semibold">Upload Image</span>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleFileUpload}
                      disabled={isUploading}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Add External URL Input */}
                <div className="flex gap-2.5 mt-3 pt-3 border-t border-charcoal-border/30">
                  <div className="flex-grow flex flex-col gap-1">
                    <label className="text-[8px] uppercase tracking-widest text-neutral-500 font-semibold">Add External URL instead</label>
                    <input
                      type="text"
                      value={externalUrl}
                      onChange={e => setExternalUrl(e.target.value)}
                      placeholder="e.g. https://images.unsplash.com/photo-..."
                      className="w-full bg-matte-black border border-charcoal-border focus:border-gold-500 px-3 py-1.5 text-xs text-white focus:outline-none rounded-xs placeholder-neutral-700"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleAddExternalUrl}
                    className="self-end px-4 py-2 border border-charcoal-border hover:border-gold-500/50 hover:bg-gold-500 hover:text-matte-black text-neutral-300 font-semibold text-[10px] uppercase tracking-wider rounded-xs transition-all cursor-pointer"
                  >
                    Add URL
                  </button>
                </div>

                {/* Curated Gallery */}
                <div className="mt-4 pt-4 border-t border-charcoal-border/30">
                  <span className="text-[9px] uppercase tracking-widest text-neutral-400 font-semibold block mb-2">
                    Quick Select Curated Images
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {CURATED_IMAGES.map((item, idx) => {
                      const isSelected = images.includes(item.url);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            if (isSelected) {
                              setImages(prev => prev.filter(u => u !== item.url));
                            } else {
                              setImages(prev => [...prev, item.url]);
                            }
                          }}
                          className={`relative aspect-[16/10] bg-graphite-gray border rounded-sm overflow-hidden text-left cursor-pointer transition-all group ${
                            isSelected ? 'border-gold-500 ring-1 ring-gold-500' : 'border-charcoal-border hover:border-neutral-500'
                          }`}
                        >
                          <img
                            src={item.url}
                            alt={item.label}
                            className={`w-full h-full object-cover transition-all ${
                              isSelected ? 'opacity-90 grayscale-0' : 'opacity-50 grayscale hover:opacity-75'
                            }`}
                          />
                          <div className="absolute inset-0 bg-matte-black/20 group-hover:bg-transparent transition-all" />
                          <div className="absolute top-1 right-1 bg-matte-black/60 p-0.5 rounded-full border border-charcoal-border flex items-center justify-center">
                            <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center ${
                              isSelected ? 'bg-gold-500 text-matte-black' : 'bg-transparent'
                            }`}>
                              {isSelected && <Check className="w-2.5 h-2.5 stroke-[3] text-matte-black" />}
                            </div>
                          </div>
                          <div className="absolute bottom-0 inset-x-0 bg-matte-black/75 px-1.5 py-0.5 text-[7px] text-neutral-300 truncate">
                            {item.label}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] uppercase tracking-wider text-neutral-400 font-semibold">Description *</label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className="bg-matte-black border border-charcoal-border px-3 py-2 text-xs text-white focus:border-gold-500 focus:outline-none rounded-sm resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] uppercase tracking-wider text-neutral-400 font-semibold">Excavation/Erection Challenges</label>
                  <textarea
                    rows={2}
                    value={challenges}
                    onChange={e => setChallenges(e.target.value)}
                    className="bg-matte-black border border-charcoal-border px-3 py-2 text-xs text-white focus:border-gold-500 focus:outline-none rounded-sm resize-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] uppercase tracking-wider text-neutral-400 font-semibold">Engineering Solutions</label>
                  <textarea
                    rows={2}
                    value={solutions}
                    onChange={e => setSolutions(e.target.value)}
                    className="bg-matte-black border border-charcoal-border px-3 py-2 text-xs text-white focus:border-gold-500 focus:outline-none rounded-sm resize-none"
                  />
                </div>
              </div>

              <div className="mt-4 flex gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setEditingProject(null);
                    setIsNewProjectModalOpen(false);
                  }}
                  className="px-4 py-2 border border-charcoal-border text-neutral-400 hover:text-white rounded-sm cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-gold-500 hover:bg-gold-400 text-matte-black font-semibold rounded-sm cursor-pointer"
                >
                  Save Project Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
