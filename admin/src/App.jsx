import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import OverviewDashboard from './components/OverviewDashboard';
import ProjectManager from './components/ProjectManager';
import ProjectEditorModal from './components/ProjectEditorModal';
import GitHubImporter from './components/GitHubImporter';
import OpenSourceManager from './components/OpenSourceManager';
import ProfileEditor from './components/ProfileEditor';
import CMSManager from './components/CMSManager';
import ResumeAssetManager from './components/ResumeAssetManager';
import MediaLibrary from './components/MediaLibrary';
import MessagesInbox from './components/MessagesInbox';
import SettingsManager from './components/SettingsManager';
import ActivityLogView from './components/ActivityLogView';
import AdminCommandPalette from './components/AdminCommandPalette';
import LoginView from './components/LoginView';
import {
  checkAuthMe,
  logoutAdmin,
  fetchAllProjects,
  fetchDuplicateProjects,
  bulkProjectAction,
  fetchStats,
  fetchMessages,
  fetchProfile,
  fetchAllOpenSource,
  fetchAdminContent,
  fetchActivityLogs,
  createProject,
  updateProject,
  togglePublish,
  toggleFeature,
  reorderProjects,
  deleteProject,
  toggleMessageRead,
  toggleMessageStar,
  toggleMessageArchive,
  deleteMessage,
} from './services/api';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [projects, setProjects] = useState([]);
  const [duplicates, setDuplicates] = useState({ groups: [], totalDuplicates: 0 });
  const [openSourcePRs, setOpenSourcePRs] = useState([]);
  const [contentData, setContentData] = useState(null);
  const [stats, setStats] = useState(null);
  const [messages, setMessages] = useState([]);
  const [profile, setProfile] = useState(null);
  const [activityLogs, setActivityLogs] = useState([]);
  const [editingProject, setEditingProject] = useState(null);
  const [isCreatingProject, setIsCreatingProject] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    return window.localStorage.getItem('studio-theme') === 'light' ? 'light' : 'dark';
  });

  const showToast = useCallback((text, type = 'success') => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        window.localStorage.setItem('studio-theme', next);
      } catch {}
      return next;
    });
  }, []);

  const loadDashboardData = useCallback(async (isSilent = false) => {
    if (!isSilent) setRefreshing(true);
    try {
      const [projData, dupData, statsData, msgData, profData, osData, cmsData, actData] =
        await Promise.all([
          fetchAllProjects(),
          fetchDuplicateProjects().catch(() => ({ groups: [], totalDuplicates: 0 })),
          fetchStats(),
          fetchMessages(),
          fetchProfile(),
          fetchAllOpenSource().catch(() => []),
          fetchAdminContent().catch(() => null),
          fetchActivityLogs().catch(() => ({ items: [] })),
        ]);
      setProjects(projData);
      setDuplicates(dupData || { groups: [], totalDuplicates: 0 });
      setStats(statsData);
      setMessages(msgData);
      setProfile(profData.profile);
      setOpenSourcePRs(osData);
      setContentData(cmsData);
      setActivityLogs(actData?.items || []);
    } catch (err) {
      console.error('Failed to load dashboard collections:', err);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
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
      } catch {
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };
    checkAuthentication();

    const handleUnauthorized = () => {
      setIsAuthenticated(false);
      setAdminUser(null);
      showToast('Session expired. Please sign in again.', 'error');
    };

    window.addEventListener('mirai:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('mirai:unauthorized', handleUnauthorized);
  }, [loadDashboardData, showToast]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLogout = async () => {
    try {
      await logoutAdmin();
    } catch {}
    setIsAuthenticated(false);
    setAdminUser(null);
    showToast('Signed out of harsh.world Studio.');
  };

  const handleTogglePublish = async (id, currentStatus) => {
    try {
      const updated = await togglePublish(id, currentStatus);
      setProjects((prev) => prev.map((p) => (p.id === id ? updated : p)));
      showToast(`"${updated.title}" ${updated.published ? 'published' : 'moved to drafts'}.`);
      fetchStats().then(setStats).catch(() => {});
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleToggleFeature = async (id, currentStatus) => {
    try {
      const updated = await toggleFeature(id, currentStatus);
      setProjects((prev) => prev.map((p) => (p.id === id ? updated : p)));
      showToast(`"${updated.title}" ${updated.featured ? 'featured' : 'unfeatured'}.`);
      fetchStats().then(setStats).catch(() => {});
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleMoveProject = async (id, direction) => {
    const currentIndex = projects.findIndex((p) => p.id === id);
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
      showToast('Project display order saved.');
    } catch {
      showToast('Failed to save project order', 'error');
      loadDashboardData(true);
    }
  };

  const handleBulkProjectAction = async (payload) => {
    try {
      const res = await bulkProjectAction(payload);
      showToast(`Bulk ${payload.action} applied to ${res.updatedCount} project(s).`);
      await loadDashboardData(true);
    } catch (err) {
      showToast(err.message || 'Bulk action failed', 'error');
    }
  };

  const handleSaveProject = async (projectData) => {
    try {
      if (editingProject?.id) {
        const updated = await updateProject(editingProject.id, projectData);
        setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
        showToast(`"${updated.title}" saved.`);
      } else {
        const created = await createProject(projectData);
        setProjects((prev) => [...prev, created]);
        showToast(`"${created.title}" created.`);
      }
      setEditingProject(null);
      setIsCreatingProject(false);
      loadDashboardData(true);
    } catch (err) {
      showToast(err.message || 'Failed to save project', 'error');
    }
  };

  const handleDeleteProject = async (id, title) => {
    if (!window.confirm(`Permanently delete "${title}"?`)) return;
    try {
      await deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      showToast(`Deleted "${title}".`);
      loadDashboardData(true);
    } catch (err) {
      showToast(err.message || 'Failed to delete project', 'error');
    }
  };

  const handleToggleMessageRead = async (id, currentRead) => {
    try {
      const updated = await toggleMessageRead(id, currentRead);
      setMessages((prev) => prev.map((m) => (m.id === id ? updated : m)));
      fetchStats().then(setStats).catch(() => {});
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleToggleMessageStar = async (id, currentStar) => {
    try {
      const updated = await toggleMessageStar(id, currentStar);
      setMessages((prev) => prev.map((m) => (m.id === id ? updated : m)));
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleToggleMessageArchive = async (id, currentArchive) => {
    try {
      const updated = await toggleMessageArchive(id, currentArchive);
      setMessages((prev) => prev.map((m) => (m.id === id ? updated : m)));
      showToast(updated.archived ? 'Inquiry archived.' : 'Inquiry restored to inbox.');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleDeleteMessage = async (id) => {
    if (!window.confirm('Permanently delete this inquiry?')) return;
    try {
      await deleteMessage(id);
      setMessages((prev) => prev.filter((m) => m.id !== id));
      showToast('Inquiry deleted.');
      fetchStats().then(setStats).catch(() => {});
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const unreadCount = useMemo(
    () => messages.filter((m) => !m.read && !m.archived).length,
    [messages]
  );

  if (loading) {
    return (
      <div
        data-studio-theme={theme}
        className="min-h-screen flex items-center justify-center text-sm"
        style={{ backgroundColor: 'var(--st-bg)', color: 'var(--st-muted)' }}
      >
        Loading harsh.world Studio...
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <MotionConfig reducedMotion="user">
        <LoginView
          theme={theme}
          onToggleTheme={toggleTheme}
          onLoginSuccess={(admin) => {
            setIsAuthenticated(true);
            setAdminUser(admin);
            loadDashboardData(true);
          }}
        />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-studio-theme={theme}
        className="min-h-screen flex transition-colors duration-200"
        style={{ backgroundColor: 'var(--st-bg)', color: 'var(--st-text)' }}
      >
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((v) => !v)}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          unreadCount={unreadCount}
          adminUser={adminUser}
          onLogout={handleLogout}
        />

        <div className="flex-1 min-w-0 flex flex-col">
          <Header
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
            onOpenCommandPalette={() => setCommandOpen(true)}
            theme={theme}
            onToggleTheme={toggleTheme}
            onRefresh={() => loadDashboardData(false)}
            refreshing={refreshing}
            unreadCount={unreadCount}
            adminUser={adminUser}
          />

          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                {activeTab === 'overview' && (
                  <OverviewDashboard
                    projects={projects}
                    openSourcePRs={openSourcePRs}
                    contentData={contentData}
                    messages={messages}
                    duplicates={duplicates}
                    activityLogs={activityLogs}
                    onSelectTab={setActiveTab}
                    onNewProject={() => setIsCreatingProject(true)}
                    onEditProject={(p) => setEditingProject(p)}
                  />
                )}

                {activeTab === 'projects' && (
                  <ProjectManager
                    projects={projects}
                    duplicates={duplicates}
                    onNewProject={() => setIsCreatingProject(true)}
                    onOpenGitHub={() => setActiveTab('github')}
                    onEditProject={(p) => setEditingProject(p)}
                    onTogglePublish={handleTogglePublish}
                    onToggleFeature={handleToggleFeature}
                    onMoveProject={handleMoveProject}
                    onDeleteProject={handleDeleteProject}
                    onBulkAction={handleBulkProjectAction}
                  />
                )}

                {activeTab === 'open-source' && (
                  <OpenSourceManager
                    contributions={openSourcePRs}
                    onRefresh={() => loadDashboardData(true)}
                    showToast={showToast}
                  />
                )}

                {activeTab === 'github' && (
                  <GitHubImporter
                    onImportSuccess={() => {
                      loadDashboardData(true);
                      setActiveTab('projects');
                    }}
                  />
                )}

                {activeTab === 'profile' && (
                  <ProfileEditor
                    profile={profile}
                    onUpdate={() => loadDashboardData(true)}
                    showToast={showToast}
                  />
                )}

                {activeTab === 'skills' && (
                  <CMSManager
                    contentData={contentData}
                    initialSection="skills"
                    onRefresh={() => loadDashboardData(true)}
                  />
                )}

                {activeTab === 'journey' && (
                  <CMSManager
                    contentData={contentData}
                    initialSection="achievements"
                    onRefresh={() => loadDashboardData(true)}
                  />
                )}

                {activeTab === 'resume' && (
                  <ResumeAssetManager
                    profile={profile}
                    onUpdate={() => loadDashboardData(true)}
                  />
                )}

                {activeTab === 'media' && <MediaLibrary showToast={showToast} />}

                {activeTab === 'inbox' && (
                  <MessagesInbox
                    messages={messages}
                    onToggleRead={handleToggleMessageRead}
                    onToggleStar={handleToggleMessageStar}
                    onToggleArchive={handleToggleMessageArchive}
                    onDeleteMessage={handleDeleteMessage}
                  />
                )}

                {activeTab === 'settings' && (
                  <SettingsManager
                    contentData={contentData}
                    onRefresh={() => loadDashboardData(true)}
                  />
                )}

                {activeTab === 'activity' && <ActivityLogView />}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>

        {(editingProject || isCreatingProject) && (
          <ProjectEditorModal
            project={editingProject}
            onSave={handleSaveProject}
            onClose={() => {
              setEditingProject(null);
              setIsCreatingProject(false);
            }}
          />
        )}

        <AdminCommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          onSelectTab={setActiveTab}
          onNewProject={() => setIsCreatingProject(true)}
          projects={projects}
          onEditProject={(p) => setEditingProject(p)}
        />

        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              role="status"
              className="fixed bottom-5 right-5 z-50 studio-card px-4 py-3 flex items-center gap-2.5 shadow-xl"
              style={{
                borderColor:
                  toast.type === 'error' ? 'var(--st-danger)' : 'var(--st-success)',
              }}
            >
              {toast.type === 'error' ? (
                <AlertCircle className="w-4 h-4 shrink-0" style={{ color: 'var(--st-danger)' }} />
              ) : (
                <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--st-success)' }} />
              )}
              <span className="text-xs font-medium" style={{ color: 'var(--st-text)' }}>
                {toast.text}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
