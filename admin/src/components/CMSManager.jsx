import React, { useState } from 'react';
import { 
  BookOpen, Plus, Trash2, Edit3, Award, GraduationCap, Trophy, 
  BookmarkCheck, Zap, Briefcase, ExternalLink, Save, X 
} from 'lucide-react';
import { createCMSItem, updateCMSItem, deleteCMSItem } from '../services/api';

export default function CMSManager({ contentData, onRefresh }) {
  const [activeSection, setActiveSection] = useState('skills'); // 'skills' | 'experiences' | 'education' | 'achievements' | 'hackathons' | 'certifications'
  const [modalItem, setModalItem] = useState(null);
  const [isNew, setIsNew] = useState(false);
  const [formData, setFormData] = useState({});

  const sections = [
    { id: 'skills', label: 'Technical Skills', icon: Zap, list: contentData?.skills || [] },
    { id: 'experiences', label: 'Work Experience', icon: Briefcase, list: contentData?.experiences || [] },
    { id: 'education', label: 'Education', icon: GraduationCap, list: contentData?.education || [] },
    { id: 'achievements', label: 'Honors & Awards', icon: Award, list: contentData?.achievements || [] },
    { id: 'hackathons', label: 'Hackathons', icon: Trophy, list: contentData?.hackathons || [] },
    { id: 'certifications', label: 'Certifications', icon: BookmarkCheck, list: contentData?.certifications || [] },
  ];

  const currentSection = sections.find(s => s.id === activeSection);

  const handleOpenAdd = () => {
    setIsNew(true);
    let defaults = {};
    if (activeSection === 'skills') defaults = { name: '', category: 'Frontend & Creative', level: 90 };
    else if (activeSection === 'experiences') defaults = { role: '', company: '', period: '', description: '' };
    else if (activeSection === 'education') defaults = { degree: '', institution: '', period: '', description: '' };
    else if (activeSection === 'achievements') defaults = { title: '', organization: '', date: '', description: '', proof_url: '' };
    else if (activeSection === 'hackathons') defaults = { project_name: '', hackathon: '', award: '', date: '', link: '', description: '' };
    else if (activeSection === 'certifications') defaults = { name: '', issuer: '', issue_date: '', credential_id: '', credential_url: '' };
    setFormData(defaults);
    setModalItem({});
  };

  const handleOpenEdit = (item) => {
    setIsNew(false);
    setFormData({ ...item });
    setModalItem(item);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (isNew) {
        await createCMSItem(activeSection, formData);
      } else {
        await updateCMSItem(activeSection, modalItem.id, formData);
      }
      setModalItem(null);
      if (onRefresh) onRefresh();
    } catch (err) {
      alert('Operation failed: ' + err.message);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete item "${title}"?`)) return;
    try {
      await deleteCMSItem(activeSection, id);
      if (onRefresh) onRefresh();
    } catch (err) {
      alert('Delete failed: ' + err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-white/10 pb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-base-content flex items-center gap-2">
            <BookOpen size={20} className="text-primary" />
            <span>Curriculum Vitae & Content Management</span>
          </h2>
          <p className="text-xs text-base-content/50 font-mono mt-0.5">
            Manage your professional timeline, academic background, technical mastery, and credentials.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="btn btn-sm btn-primary text-black font-semibold text-xs gap-1.5 font-mono"
        >
          <Plus size={15} /> Add Record
        </button>
      </div>

      {/* Subtabs */}
      <div className="flex border-b border-white/10 gap-2 overflow-x-auto font-mono text-xs">
        {sections.map(s => {
          const Icon = s.icon;
          const isActive = activeSection === s.id;
          return (
            <button
              key={s.id}
              onClick={() => setActiveSection(s.id)}
              className={`pb-3 flex items-center gap-2 font-bold cursor-pointer whitespace-nowrap transition-all ${
                isActive
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-base-content/60 hover:text-base-content'
              }`}
            >
              <Icon size={14} />
              <span>{s.label} ({s.list.length})</span>
            </button>
          );
        })}
      </div>

      {/* Item Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentSection?.list.map(item => (
          <div key={item.id} className="admin-card p-5 border border-white/5 hover:border-white/20 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <h3 className="font-bold text-sm text-base-content">
                    {item.name || item.role || item.degree || item.title || item.project_name}
                  </h3>
                  <div className="text-xs text-primary font-mono mt-0.5">
                    {item.company || item.institution || item.organization || item.hackathon || item.issuer || item.category}
                  </div>
                </div>

                {item.level !== undefined && (
                  <span className="badge badge-sm badge-outline font-mono text-xs">
                    {item.level}%
                  </span>
                )}
                {item.period && (
                  <span className="badge badge-xs font-mono text-base-content/60">
                    {item.period}
                  </span>
                )}
                {item.award && (
                  <span className="badge badge-xs badge-secondary font-mono">
                    {item.award}
                  </span>
                )}
              </div>

              {item.description && (
                <p className="text-xs text-base-content/70 line-clamp-2 mt-2 leading-relaxed">
                  {item.description}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/5 mt-4">
              <div className="text-[11px] font-mono text-base-content/40">
                {item.is_demo ? <span className="text-warning">Demo Record</span> : 'Production'}
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleOpenEdit(item)}
                  className="btn btn-xs btn-ghost btn-square text-base-content/70 hover:text-primary"
                >
                  <Edit3 size={13} />
                </button>
                <button
                  onClick={() => handleDelete(item.id, item.name || item.role || item.title || 'item')}
                  className="btn btn-xs btn-ghost btn-square text-base-content/70 hover:text-error"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {currentSection?.list.length === 0 && (
          <div className="col-span-2 text-center py-16 admin-card text-base-content/50 font-mono text-xs">
            No entries cataloged in {currentSection?.label}. Click "Add Record" above to create one.
          </div>
        )}
      </div>

      {/* Editor Modal */}
      {modalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-base-200 border border-white/10 rounded-2xl w-full max-w-lg shadow-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
              <h3 className="font-bold text-base text-base-content">
                {isNew ? `Add ${currentSection.label} Record` : 'Edit Record'}
              </h3>
              <button onClick={() => setModalItem(null)} className="btn btn-xs btn-circle btn-ghost">✕</button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              {/* Skills fields */}
              {activeSection === 'skills' && (
                <>
                  <div>
                    <label className="label text-xs font-mono text-base-content/70 pb-1">SKILL NAME *</label>
                    <input
                      type="text" required value={formData.name || ''}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="input input-bordered w-full text-sm bg-base-100"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label text-xs font-mono text-base-content/70 pb-1">CATEGORY</label>
                      <input
                        type="text" required value={formData.category || ''}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="input input-bordered w-full text-sm bg-base-100"
                      />
                    </div>
                    <div>
                      <label className="label text-xs font-mono text-base-content/70 pb-1">PROFICIENCY (1-100)</label>
                      <input
                        type="number" min="1" max="100" value={formData.level || 90}
                        onChange={(e) => setFormData({ ...formData, level: parseInt(e.target.value) || 90 })}
                        className="input input-bordered w-full text-sm bg-base-100 font-mono"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Experiences fields */}
              {activeSection === 'experiences' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label text-xs font-mono text-base-content/70 pb-1">ROLE / TITLE *</label>
                      <input
                        type="text" required value={formData.role || ''}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className="input input-bordered w-full text-sm bg-base-100"
                      />
                    </div>
                    <div>
                      <label className="label text-xs font-mono text-base-content/70 pb-1">ORGANIZATION / COMPANY *</label>
                      <input
                        type="text" required value={formData.company || ''}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="input input-bordered w-full text-sm bg-base-100"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="label text-xs font-mono text-base-content/70 pb-1">PERIOD / DURATION *</label>
                    <input
                      type="text" required value={formData.period || ''}
                      onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                      placeholder="e.g. 2023 - Present"
                      className="input input-bordered w-full text-sm bg-base-100 font-mono"
                    />
                  </div>
                  <div>
                    <label className="label text-xs font-mono text-base-content/70 pb-1">DESCRIPTION</label>
                    <textarea
                      rows={3} value={formData.description || ''}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="textarea textarea-bordered w-full text-sm bg-base-100"
                    ></textarea>
                  </div>
                </>
              )}

              {/* Education fields */}
              {activeSection === 'education' && (
                <>
                  <div>
                    <label className="label text-xs font-mono text-base-content/70 pb-1">DEGREE / PROGRAM *</label>
                    <input
                      type="text" required value={formData.degree || ''}
                      onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                      className="input input-bordered w-full text-sm bg-base-100"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label text-xs font-mono text-base-content/70 pb-1">INSTITUTION *</label>
                      <input
                        type="text" required value={formData.institution || ''}
                        onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                        className="input input-bordered w-full text-sm bg-base-100"
                      />
                    </div>
                    <div>
                      <label className="label text-xs font-mono text-base-content/70 pb-1">PERIOD *</label>
                      <input
                        type="text" required value={formData.period || ''}
                        onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                        className="input input-bordered w-full text-sm bg-base-100 font-mono"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="label text-xs font-mono text-base-content/70 pb-1">DESCRIPTION</label>
                    <textarea
                      rows={2} value={formData.description || ''}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="textarea textarea-bordered w-full text-sm bg-base-100"
                    ></textarea>
                  </div>
                </>
              )}

              {/* Achievements fields */}
              {activeSection === 'achievements' && (
                <>
                  <div>
                    <label className="label text-xs font-mono text-base-content/70 pb-1">HONOR / AWARD TITLE *</label>
                    <input
                      type="text" required value={formData.title || ''}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="input input-bordered w-full text-sm bg-base-100"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label text-xs font-mono text-base-content/70 pb-1">ORGANIZATION</label>
                      <input
                        type="text" value={formData.organization || ''}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        className="input input-bordered w-full text-sm bg-base-100"
                      />
                    </div>
                    <div>
                      <label className="label text-xs font-mono text-base-content/70 pb-1">DATE / YEAR</label>
                      <input
                        type="text" value={formData.date || ''}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="input input-bordered w-full text-sm bg-base-100 font-mono"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="label text-xs font-mono text-base-content/70 pb-1">VERIFICATION URL</label>
                    <input
                      type="url" value={formData.proof_url || ''}
                      onChange={(e) => setFormData({ ...formData, proof_url: e.target.value })}
                      className="input input-bordered w-full text-sm bg-base-100 font-mono"
                    />
                  </div>
                </>
              )}

              {/* Hackathons fields */}
              {activeSection === 'hackathons' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label text-xs font-mono text-base-content/70 pb-1">PROJECT NAME *</label>
                      <input
                        type="text" required value={formData.project_name || ''}
                        onChange={(e) => setFormData({ ...formData, project_name: e.target.value })}
                        className="input input-bordered w-full text-sm bg-base-100"
                      />
                    </div>
                    <div>
                      <label className="label text-xs font-mono text-base-content/70 pb-1">HACKATHON EVENT *</label>
                      <input
                        type="text" required value={formData.hackathon || ''}
                        onChange={(e) => setFormData({ ...formData, hackathon: e.target.value })}
                        className="input input-bordered w-full text-sm bg-base-100"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label text-xs font-mono text-base-content/70 pb-1">AWARD / PLACEMENT *</label>
                      <input
                        type="text" required value={formData.award || ''}
                        onChange={(e) => setFormData({ ...formData, award: e.target.value })}
                        placeholder="e.g. Winner - Grand Prize"
                        className="input input-bordered w-full text-sm bg-base-100"
                      />
                    </div>
                    <div>
                      <label className="label text-xs font-mono text-base-content/70 pb-1">DATE</label>
                      <input
                        type="text" value={formData.date || ''}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="input input-bordered w-full text-sm bg-base-100 font-mono"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Certifications fields */}
              {activeSection === 'certifications' && (
                <>
                  <div>
                    <label className="label text-xs font-mono text-base-content/70 pb-1">CERTIFICATION NAME *</label>
                    <input
                      type="text" required value={formData.name || ''}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="input input-bordered w-full text-sm bg-base-100"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label text-xs font-mono text-base-content/70 pb-1">ISSUER *</label>
                      <input
                        type="text" required value={formData.issuer || ''}
                        onChange={(e) => setFormData({ ...formData, issuer: e.target.value })}
                        className="input input-bordered w-full text-sm bg-base-100"
                      />
                    </div>
                    <div>
                      <label className="label text-xs font-mono text-base-content/70 pb-1">ISSUE DATE</label>
                      <input
                        type="text" value={formData.issue_date || ''}
                        onChange={(e) => setFormData({ ...formData, issue_date: e.target.value })}
                        className="input input-bordered w-full text-sm bg-base-100 font-mono"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="label text-xs font-mono text-base-content/70 pb-1">CREDENTIAL URL</label>
                    <input
                      type="url" value={formData.credential_url || ''}
                      onChange={(e) => setFormData({ ...formData, credential_url: e.target.value })}
                      className="input input-bordered w-full text-sm bg-base-100 font-mono"
                    />
                  </div>
                </>
              )}

              <div className="flex justify-end gap-2 pt-4 border-t border-white/10">
                <button type="button" onClick={() => setModalItem(null)} className="btn btn-sm btn-ghost font-mono text-xs">
                  Cancel
                </button>
                <button type="submit" className="btn btn-sm btn-primary text-black font-semibold font-mono text-xs">
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
