import React, { useState } from 'react';
import {
  Briefcase,
  Users,
  Wrench,
  FolderKanban,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  Check,
  Upload
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  DEFAULT_TEAM_MEMBERS,
  DEFAULT_PROJECTS,
  DEFAULT_CLIENTS,
  DEFAULT_SERVICES
} from '../../data/defaultData';
import {
  TeamMemberItem,
  ProjectShowcaseItem,
  ClientLogoItem,
  ServiceOfferingItem
} from '../../types';
import { ResilientImage } from '../ResilientImage';
import { MEDIA_ASSETS } from '../../utils/mediaAssets';

type SubTab = 'projects' | 'services' | 'clients' | 'teamMembers';

export const CompanyPeopleProjectsTab: React.FC = () => {
  const {
    siteContent,
    updateSiteContent,
    sectionVisibility,
    toggleComponentVisibility,
    uploadMediaAsset
  } = useApp();

  const [activeSub, setActiveSub] = useState<SubTab>('projects');
  const [notice, setNotice] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const projects: ProjectShowcaseItem[] =
    Array.isArray(siteContent?.projects) && siteContent.projects.length > 0
      ? siteContent.projects
      : DEFAULT_PROJECTS;

  const services: ServiceOfferingItem[] =
    Array.isArray(siteContent?.services) && siteContent.services.length > 0
      ? siteContent.services
      : DEFAULT_SERVICES;

  const clients: ClientLogoItem[] =
    Array.isArray(siteContent?.clients) && siteContent.clients.length > 0
      ? siteContent.clients
      : DEFAULT_CLIENTS;

  const teamMembers: TeamMemberItem[] =
    Array.isArray(siteContent?.teamMembers) && siteContent.teamMembers.length > 0
      ? siteContent.teamMembers
      : DEFAULT_TEAM_MEMBERS;

  // Forms aligned with canonical SQL types
  const [projForm, setProjForm] = useState({
    title: '',
    clientRegion: '',
    commodity: '',
    impact: '',
    year: new Date().getFullYear().toString(),
    imageUrl: MEDIA_ASSETS.heroExportPort
  });
  const [srvForm, setSrvForm] = useState({ title: '', highlight: '', summary: '' });
  const [clientForm, setClientForm] = useState({ name: '', sector: '', region: '' });
  const [teamForm, setTeamForm] = useState({
    name: '',
    role: '',
    expertise: '',
    bio: '',
    imageUrl: ''
  });

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 2600);
  };

  const handleUploadImage = async (
    file: File | undefined,
    onUrl: (url: string) => void
  ) => {
    if (!file) return;
    setUploading(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = String(reader.result || '');
      const asset = await uploadMediaAsset({
        name: file.name,
        dataUrl,
        category: activeSub
      });
      setUploading(false);
      if (asset?.url) {
        onUrl(asset.url);
        flash('Image uploaded to SQL Media Library.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projForm.title.trim()) return;
    const next: ProjectShowcaseItem[] = [
      ...projects,
      { id: 'proj-' + Date.now(), ...projForm }
    ];
    await updateSiteContent('projects', next);
    setProjForm({
      title: '',
      clientRegion: '',
      commodity: '',
      impact: '',
      year: new Date().getFullYear().toString(),
      imageUrl: MEDIA_ASSETS.heroExportPort
    });
    flash('Project saved to SQL and synced to About Us.');
  };

  const handleDeleteProject = async (id: string) => {
    await updateSiteContent('projects', projects.filter((p) => p.id !== id));
    flash('Project removed.');
  };

  const handleAddService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!srvForm.title.trim()) return;
    const next: ServiceOfferingItem[] = [
      ...services,
      { id: 'srv-' + Date.now(), ...srvForm }
    ];
    await updateSiteContent('services', next);
    setSrvForm({ title: '', highlight: '', summary: '' });
    flash('Service saved to SQL and synced to About Us.');
  };

  const handleDeleteService = async (id: string) => {
    await updateSiteContent('services', services.filter((s) => s.id !== id));
    flash('Service removed.');
  };

  const handleAddClient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientForm.name.trim()) return;
    const next: ClientLogoItem[] = [
      ...clients,
      { id: 'cli-' + Date.now(), ...clientForm }
    ];
    await updateSiteContent('clients', next);
    setClientForm({ name: '', sector: '', region: '' });
    flash('Client saved to SQL and synced to About Us.');
  };

  const handleDeleteClient = async (id: string) => {
    await updateSiteContent('clients', clients.filter((c) => c.id !== id));
    flash('Client removed.');
  };

  const handleAddTeam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamForm.name.trim()) return;
    const next: TeamMemberItem[] = [
      ...teamMembers,
      { id: 'team-' + Date.now(), ...teamForm }
    ];
    await updateSiteContent('teamMembers', next);
    setTeamForm({ name: '', role: '', expertise: '', bio: '', imageUrl: '' });
    flash('Team member saved to SQL and synced to About Us.');
  };

  const handleDeleteTeam = async (id: string) => {
    await updateSiteContent('teamMembers', teamMembers.filter((t) => t.id !== id));
    flash('Team member removed.');
  };

  const subTabs: { id: SubTab; label: string; count: number; icon: React.ReactNode }[] = [
    { id: 'projects', label: 'Projects', count: projects.length, icon: <FolderKanban className="w-4 h-4" /> },
    { id: 'services', label: 'Services', count: services.length, icon: <Wrench className="w-4 h-4" /> },
    { id: 'clients', label: 'Clients', count: clients.length, icon: <Briefcase className="w-4 h-4" /> },
    { id: 'teamMembers', label: 'Team Members', count: teamMembers.length, icon: <Users className="w-4 h-4" /> }
  ];

  const isCurrentVisible = sectionVisibility.components[activeSub];

  return (
    <div className="space-y-6">
      {/* Sub-Tabs + Visibility Switch */}
      <div className="bg-white rounded-2xl border border-[#e3ede0] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs">
        <div className="flex flex-wrap gap-2">
          {subTabs.map((tab) => {
            const active = activeSub === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSub(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  active
                    ? 'bg-[#1b4d27] text-white shadow-xs'
                    : 'bg-[#f4f7ee] text-gray-700 hover:bg-[#e8f3e2]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                    active ? 'bg-white/20 text-white' : 'bg-white text-gray-600'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => toggleComponentVisibility(activeSub, !isCurrentVisible)}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 ${
            isCurrentVisible
              ? 'bg-[#e8f3e2] text-[#1b4d27] border border-[#b9d9b2]'
              : 'bg-gray-100 text-gray-600 border border-gray-200'
          }`}
        >
          {isCurrentVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          <span>{isCurrentVisible ? 'Visible on About Us' : 'Hidden on About Us'}</span>
        </button>
      </div>

      {notice && (
        <div className="p-3 rounded-xl bg-[#e8f3e2] border border-[#b9d9b2] text-xs font-semibold text-[#1b4d27] flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>{notice}</span>
        </div>
      )}

      {/* PROJECTS */}
      {activeSub === 'projects' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddProject}
            className="lg:col-span-5 bg-white rounded-2xl border border-[#e3ede0] p-5 space-y-3 text-xs h-fit"
          >
            <h3 className="font-heading text-sm font-bold text-[#172e18]">Add Export Project / Case Study</h3>
            <input
              type="text"
              required
              placeholder="Project Title (e.g., European Cement Kiln Supply)"
              value={projForm.title}
              onChange={(e) => setProjForm({ ...projForm, title: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-[#f9fbf7]"
            />
            <div className="grid grid-cols-2 gap-2.5">
              <input
                type="text"
                required
                placeholder="Client Region (e.g., Rotterdam, EU)"
                value={projForm.clientRegion}
                onChange={(e) => setProjForm({ ...projForm, clientRegion: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-[#f9fbf7]"
              />
              <input
                type="text"
                required
                placeholder="Year (e.g., 2026)"
                value={projForm.year}
                onChange={(e) => setProjForm({ ...projForm, year: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-[#f9fbf7]"
              />
            </div>
            <input
              type="text"
              required
              placeholder="Commodity Supplied (e.g., ENplus-A1 Wood Pellets)"
              value={projForm.commodity}
              onChange={(e) => setProjForm({ ...projForm, commodity: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-[#f9fbf7]"
            />
            <textarea
              rows={3}
              required
              placeholder="Volume & measurable impact (e.g., 45,000 MT/yr replacing thermal coal)..."
              value={projForm.impact}
              onChange={(e) => setProjForm({ ...projForm, impact: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-[#f9fbf7]"
            />
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Image URL or upload to SQL"
                value={projForm.imageUrl}
                onChange={(e) => setProjForm({ ...projForm, imageUrl: e.target.value })}
                className="flex-1 px-3 py-2 rounded-xl border border-gray-300 bg-[#f9fbf7]"
              />
              <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#f0f7eb] hover:bg-[#e1efda] text-[#1b4d27] font-bold border border-[#cbe1c3] cursor-pointer shrink-0">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploading ? '...' : 'Upload'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleUploadImage(e.target.files?.[0], (url) =>
                      setProjForm((prev) => ({ ...prev, imageUrl: url }))
                    )
                  }
                />
              </label>
            </div>
            <button
              type="submit"
              className="w-full bg-[#1b4d27] hover:bg-[#2a6e3a] text-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Save Project to SQL</span>
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {projects.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl border border-[#e3ede0] p-4 flex items-center gap-4"
              >
                <div className="w-20 h-16 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                  <ResilientImage
                    src={p.imageUrl || MEDIA_ASSETS.heroExportPort}
                    alt={p.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-[#172e18] truncate">{p.title}</span>
                    <span className="text-[10px] font-bold bg-[#e8f3e2] text-[#1b4d27] px-2 py-0.5 rounded-md shrink-0">
                      {p.year}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#2a6e3a] font-semibold">
                    {p.commodity} · {p.clientRegion}
                  </p>
                  <p className="text-xs text-gray-600 line-clamp-2 mt-0.5">{p.impact}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteProject(p.id)}
                  className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 cursor-pointer shrink-0"
                  title="Delete project"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SERVICES */}
      {activeSub === 'services' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddService}
            className="lg:col-span-5 bg-white rounded-2xl border border-[#e3ede0] p-5 space-y-3 text-xs h-fit"
          >
            <h3 className="font-heading text-sm font-bold text-[#172e18]">Add Service Offering</h3>
            <input
              type="text"
              required
              placeholder="Service Name"
              value={srvForm.title}
              onChange={(e) => setSrvForm({ ...srvForm, title: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-[#f9fbf7]"
            />
            <input
              type="text"
              placeholder="Badge / Highlight (e.g., ASTM Lab Audited)"
              value={srvForm.highlight}
              onChange={(e) => setSrvForm({ ...srvForm, highlight: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-[#f9fbf7]"
            />
            <textarea
              rows={3}
              required
              placeholder="Describe how Richmount Biofuels delivers this service..."
              value={srvForm.summary}
              onChange={(e) => setSrvForm({ ...srvForm, summary: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-[#f9fbf7]"
            />
            <button
              type="submit"
              className="w-full bg-[#1b4d27] hover:bg-[#2a6e3a] text-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Save Service to SQL</span>
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {services.map((s) => (
              <div
                key={s.id}
                className="bg-white rounded-2xl border border-[#e3ede0] p-4 flex items-start justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-[#172e18]">{s.title}</span>
                    {s.highlight && (
                      <span className="text-[10px] font-bold bg-[#e8f3e2] text-[#1b4d27] px-2 py-0.5 rounded-md">
                        {s.highlight}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-600 mt-1">{s.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteService(s.id)}
                  className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CLIENTS */}
      {activeSub === 'clients' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddClient}
            className="lg:col-span-5 bg-white rounded-2xl border border-[#e3ede0] p-5 space-y-3 text-xs h-fit"
          >
            <h3 className="font-heading text-sm font-bold text-[#172e18]">Add Client / Buyer Partner</h3>
            <input
              type="text"
              required
              placeholder="Client / Company Name"
              value={clientForm.name}
              onChange={(e) => setClientForm({ ...clientForm, name: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-[#f9fbf7]"
            />
            <input
              type="text"
              required
              placeholder="Industry Sector (e.g., Thermal Power)"
              value={clientForm.sector}
              onChange={(e) => setClientForm({ ...clientForm, sector: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-[#f9fbf7]"
            />
            <input
              type="text"
              required
              placeholder="Region / Market (e.g., Germany / EU)"
              value={clientForm.region}
              onChange={(e) => setClientForm({ ...clientForm, region: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-[#f9fbf7]"
            />
            <button
              type="submit"
              className="w-full bg-[#1b4d27] hover:bg-[#2a6e3a] text-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Save Client to SQL</span>
            </button>
          </form>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 h-fit">
            {clients.map((c) => (
              <div
                key={c.id}
                className="bg-white rounded-2xl border border-[#e3ede0] p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="font-bold text-sm text-[#172e18] truncate">{c.name}</div>
                  <div className="text-xs text-gray-600 truncate">{c.sector}</div>
                  <div className="text-[11px] font-semibold text-[#2a6e3a] mt-0.5">{c.region}</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteClient(c.id)}
                  className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TEAM MEMBERS */}
      {activeSub === 'teamMembers' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddTeam}
            className="lg:col-span-5 bg-white rounded-2xl border border-[#e3ede0] p-5 space-y-3 text-xs h-fit"
          >
            <h3 className="font-heading text-sm font-bold text-[#172e18]">Add Team Member</h3>
            <input
              type="text"
              required
              placeholder="Full Name"
              value={teamForm.name}
              onChange={(e) => setTeamForm({ ...teamForm, name: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-[#f9fbf7]"
            />
            <input
              type="text"
              required
              placeholder="Job Title / Role"
              value={teamForm.role}
              onChange={(e) => setTeamForm({ ...teamForm, role: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-[#f9fbf7]"
            />
            <input
              type="text"
              required
              placeholder="Expertise / Experience (e.g., 18+ Yrs Bulk Logistics)"
              value={teamForm.expertise}
              onChange={(e) => setTeamForm({ ...teamForm, expertise: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-[#f9fbf7]"
            />
            <textarea
              rows={3}
              required
              placeholder="Short leadership bio..."
              value={teamForm.bio}
              onChange={(e) => setTeamForm({ ...teamForm, bio: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-[#f9fbf7]"
            />
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Photo URL (optional)"
                value={teamForm.imageUrl}
                onChange={(e) => setTeamForm({ ...teamForm, imageUrl: e.target.value })}
                className="flex-1 px-3 py-2 rounded-xl border border-gray-300 bg-[#f9fbf7]"
              />
              <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#f0f7eb] hover:bg-[#e1efda] text-[#1b4d27] font-bold border border-[#cbe1c3] cursor-pointer shrink-0">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploading ? '...' : 'Photo'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleUploadImage(e.target.files?.[0], (url) =>
                      setTeamForm((prev) => ({ ...prev, imageUrl: url }))
                    )
                  }
                />
              </label>
            </div>
            <button
              type="submit"
              className="w-full bg-[#1b4d27] hover:bg-[#2a6e3a] text-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Save Team Member to SQL</span>
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-2xl border border-[#e3ede0] p-4 flex items-start justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  {member.imageUrl ? (
                    <div className="w-12 h-12 rounded-xl overflow-hidden border border-[#dce7d7] shrink-0">
                      <ResilientImage src={member.imageUrl} alt={member.name} className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-[#1b4d27] text-white font-bold flex items-center justify-center shrink-0">
                      {member.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                    </div>
                  )}
                  <div>
                    <div className="font-bold text-sm text-[#172e18]">{member.name}</div>
                    <div className="text-xs font-semibold text-[#2a6e3a]">{member.role}</div>
                    <div className="text-[11px] text-gray-400">{member.expertise}</div>
                    <p className="text-xs text-gray-600 mt-1">{member.bio}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteTeam(member.id)}
                  className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
