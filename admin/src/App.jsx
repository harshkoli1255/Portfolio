import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import StatsCards from './components/StatsCards';
import ProjectManager from './components/ProjectManager';
import ProjectEditorModal from './components/ProjectEditorModal';
import GitHubImporter from './components/GitHubImporter';
import OpenSourceManager from './components/OpenSourceManager';
import CMSManager from './components/CMSManager';
import ResumeAssetManager from './components/ResumeAssetManager';
import MessagesInbox from './components/MessagesInbox';
import SettingsManager from './components/SettingsManager';
import LoginView from './components/LoginView';
import { 
  checkAuthMe, logoutAdmin, fetchAllProjects, fetchStats, fetchMessages, 
  fetchProfile, fetchAllOpenSource, fetchAdminContent, createProject, 
  updateProject, togglePublish, toggleFeature, reorderProjects, deleteProject, 
  toggleMessageRead, deleteMessage 
} from './services/api';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [activeTab, setActiveTab] = useState('projects');
  const [projects, setProjects] = useState([]);
  const [openSourcePRs, setOpenSourcePRs] = useState([]);
  const [contentData, setContentData] = useState(null);
  const [stats, setStats] = useState(null);
  const [messages, setMessages] = useState([]);
  const [profile, setProfile] = useState(null);
  const [editingProject, setEditingProject] = useState(null);
  const [isCreatingProject, setIsCreatingProject] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (text, type = 'success') => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 3500);
  };

  const checkAuthentication = async () => {
    try {
      const res = await checkAuthMe();
      if (res.authenticated) {
        setIsAuthenticated(true);
        setAdminUser(res.admin);
        loadDashboardData(true);
      } else {
        setIsAuthenticated(false);
      }
    } catch (e) {
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const loadDashboardData = async (isSilent = false) => {
    if (!isSilent) setRefreshing(true);
    try {
      const [projData, statsData, msgData, profData, osData, cmsData] = await Promise.all([
        fetchAllProjects(),
        fetchStats(),
        fetchMessages(),
        fetchProfile(),
        fetchAllOpenSource().catch(() => []),
        fetchAdminContent().catch(() => null)
      ]);
      setProjects(projData);
      setStats(statsData);
      setMessages(msgData);
      setProfile(profData.profile);
      setOpenSourcePRs(osData);
      setContentData(cmsData);
    } catch (err) {
      console.error('Failed to load dashboard collections:', err);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    checkAuthentication();

    const handleUnauthorized = () => {
      setIsAuthenticated(false);
      setAdminUser(null);
      showToast('Session expired. Please log in again.', 'error');
    };

    window.addEventListener('mirai:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('mirai:unauthorized', handleUnauthorized);
  }, []);

  const handleLogout = async () => {
    try {
      await logoutAdmin();
    } catch (e) {}
    setIsAuthenticated(false);
    setAdminUser(null);
    showToast('Securely logged out.');
  };

  const handleTogglePublish = async (id, currentStatus) => {
    try {
      const updated = await togglePublish(id, currentStatus);
      setProjects(prev => prev.map(p => p.id === id ? updated : p));
      showToast(`Project "${updated.title}" ${updated.published ? 'Published to Public Portfolio' : 'Unpublished (Draft)'}`);
      fetchStats().then(setStats);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleToggleFeature = async (id, currentStatus) => {
    try {
      const updated = await toggleFeature(id, currentStatus);
      setProjects(prev => prev.map(p => p.id === id ? updated : p));
      showToast(`Project "${updated.title}" ${updated.featured ? 'Featured on Spotlight' : 'Standard'}`);
      fetchStats().then(setStats);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleMoveProject = async (id, direction) => {
    const currentIndex = projects.findIndex(p => p.id === id);
    if (currentIndex === -1) return;

    const targetIndex = direction === 'UP' ? currentIndex - 1 : currentIndex + 1;
    if (targetIndex < 0 || targetIndex >= projects.length) return;

    const nextProjects = [...projects];
    const temp = nextProjects[currentIndex];
    nextProjects[currentIndex] = nextProjects[targetIndex];
    nextProjects[targetIndex] = temp;

    const payload = nextProjects.map((p, idx) => ({ id: p.id, order_index: idx + 1 }));
    setProjects(nextProjects.map((p, idx) => ({ ...p, order_index: idx + 1 })));

    try {
      await reorderProjects(payload);
      showToast('Project display priority updated in SQLite');
    } catch (err) {
      showToast('Failed to save reorder', 'error');
      loadDashboardData(true);
    }
  };

  const handleSaveProject = async (projectData) => {
    try {
      if (editingProject?.id) {
        const updated = await updateProject(editingProject.id, projectData);
        setProjects(prev => prev.map(p => p.id === updated.id ? updated : p));
        showToast(`Project "${updated.title}" updated successfully`);
      } else {
        const created = await createProject(projectData);
        setProjects(prev => [...prev, created]);
        showToast(`Project "${created.title}" created successfully`);
      }
      setEditingProject(null);
      setIsCreatingProject(false);
      fetchStats().then(setStats);
    } catch (err) {
      showToast(err.message || 'Operation failed', 'error');
    }
  };

  const handleDeleteProject = async (id, title) => {
    if (!window.confirm(`Are you sure you want to permanently delete "${title}"?`)) return;
    try {
      await deleteProject(id);
      setProjects(prev => prev.filter(p => p.id !== id));
      showToast(`Project "${title}" deleted`);
      fetchStats().then(setStats);
    } catch (err) {
      showToast(err.message || 'Failed to delete project', 'error');
    }
  };

  const handleToggleMessageRead = async (id, currentRead) => {
    try {
      const updated = await toggleMessageRead(id, currentRead);
      setMessages(prev => prev.map(m => m.id === id ? updated : m));
      fetchStats().then(setStats);
    } catch (err) {
      showToast('Failed to update message status', 'error');
    }
  };

  const handleDeleteMessage = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    try {
      await deleteMessage(id);
      setMessages(prev => prev.filter(m => m.id !== id));
      showToast('Message removed');
      fetchStats().then(setStats);
    } catch (err) {
      showToast('Failed to delete message', 'error');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-base-100 flex flex-col items-center justify-center font-mono gap-3">
        <span className="loading loading-ring loading-lg text-primary"></span>
        <p className="text-xs text-base-content/60 uppercase">Verifying Administrative Clearance...</p>
      </div>
    );
  }

  // Unauthenticated view
  if (!isAuthenticated) {
    return (
      <LoginView
        onLoginSuccess={(user) => {
          setIsAuthenticated(true);
          setAdminUser(user);
          loadDashboardData(true);
          showToast(`Welcome back, @${user.username}`);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-base-100 text-base-content flex">
      {/* Toast Alert */}
      {toast && (
        <div className="toast toast-top toast-end z-50">
          <div className={`alert ${toast.type === 'error' ? 'alert-error' : 'alert-success'} font-mono text-xs shadow-lg`}>
            {toast.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
            <span>{toast.text}</span>
          </div>
        </div>
      )}

      {/* Persistent Left Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        stats={stats}
        admin={adminUser}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        <Header onRefresh={() => loadDashboardData(true)} refreshing={refreshing} />

        <main className="flex-1 p-6 sm:p-8 max-w-7xl w-full mx-auto space-y-6">
          {/* Quick Stats Overview */}
          <StatsCards stats={stats} />

          {/* Active Tab View */}
          {activeTab === 'projects' && (
            <ProjectManager
              projects={projects}
              onTogglePublish={handleTogglePublish}
              onToggleFeature={handleToggleFeature}
              onMoveProject={handleMoveProject}
              onEditProject={(p) => setEditingProject(p)}
              onDeleteProject={handleDeleteProject}
              onCreateProject={() => setIsCreatingProject(true)}
              onRefresh={() => loadDashboardData(true)}
            />
          )}

          {activeTab === 'opensource' && (
            <OpenSourceManager
              contributions={openSourcePRs}
              onRefresh={() => loadDashboardData(true)}
              defaultUsername={contentData?.settings?.github_username || 'saadeghi'}
            />
          )}

          {activeTab === 'github' && (
            <GitHubImporter
              onImportSuccess={() => loadDashboardData(true)}
              defaultUsername={contentData?.settings?.github_username || 'saadeghi'}
            />
          )}

          {activeTab === 'cms' && (
            <CMSManager
              contentData={contentData}
              onRefresh={() => loadDashboardData(true)}
            />
          )}

          {activeTab === 'assets' && (
            <ResumeAssetManager
              profile={profile}
              onRefresh={() => loadDashboardData(true)}
            />
          )}

          {activeTab === 'messages' && (
            <MessagesInbox
              messages={messages}
              onToggleRead={handleToggleMessageRead}
              onDeleteMessage={handleDeleteMessage}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsManager
              contentData={contentData}
              onRefresh={() => loadDashboardData(true)}
            />
          )}
        </main>
      </div>

      {/* Project Editor Modal */}
      {(isCreatingProject || editingProject) && (
        <ProjectEditorModal
          project={editingProject}
          onSave={handleSaveProject}
          onClose={() => {
            setIsCreatingProject(false);
            setEditingProject(null);
          }}
        />
      )}
    </div>
  );
}
