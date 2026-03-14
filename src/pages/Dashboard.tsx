import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  MoreVertical, 
  ExternalLink, 
  Trash2, 
  Edit3, 
  Layout, 
  Clock,
  Wand2,
  LogOut,
  User,
  Globe,
  Zap
} from 'lucide-react';
import { useAuthStore, useBuilderStore } from '../store/useStore';
import { motion } from 'motion/react';
import axios from 'axios';

export default function Dashboard() {
  const { user, logout, token } = useAuthStore();
  const { setProject } = useBuilderStore();
  const navigate = useNavigate();
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      // In a real app, fetch from backend
      // const res = await axios.get('/api/projects', { headers: { Authorization: `Bearer ${token}` } });
      // setProjects(res.data);
      
      // Mock data for demo
      setProjects([
        { id: '1', name: 'My Portfolio', updatedAt: new Date(), preview: 'https://picsum.photos/seed/p1/400/300' },
        { id: '2', name: 'Startup Landing', updatedAt: new Date(), preview: 'https://picsum.photos/seed/p2/400/300' },
      ]);
    } catch (error) {
      console.error('Failed to fetch projects');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateNew = () => {
    setProject({
      id: null,
      name: 'New Website',
      data: {
        theme: { primary: '#3b82f6', font: 'Inter', mode: 'light' },
        sections: [],
      },
    });
    navigate('/editor');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <header className="h-16 border-b border-neutral-200 bg-white px-8 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
            <Wand2 size={18} />
          </div>
          <span className="font-bold tracking-tight">Bilal AI</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 px-3 py-1.5 rounded-full bg-neutral-50 border border-neutral-200">
            <img src={user?.picture} alt={user?.name} className="w-6 h-6 rounded-full" />
            <span className="text-sm font-medium">{user?.name}</span>
          </div>
          <button 
            onClick={handleLogout}
            className="p-2 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-all"
          >
            <LogOut size={20} />
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-8 py-12">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">My Websites</h1>
            <p className="text-neutral-500">Manage and edit your AI-generated websites.</p>
          </div>
          <button 
            onClick={handleCreateNew}
            className="px-6 py-3 bg-blue-600 text-white rounded-2xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2"
          >
            <Plus size={20} />
            Create New Website
          </button>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { label: 'Total Websites', value: projects.length, icon: <Layout className="text-blue-600" /> },
            { label: 'Published', value: '0', icon: <Globe className="text-emerald-600" /> },
            { label: 'AI Credits', value: 'Unlimited', icon: <Zap className="text-amber-600" /> },
          ].map((stat, i) => (
            <div key={i} className="p-6 bg-white rounded-3xl border border-neutral-200 flex items-center gap-4">
              <div className="w-12 h-12 bg-neutral-50 rounded-2xl flex items-center justify-center">
                {stat.icon}
              </div>
              <div>
                <div className="text-sm text-neutral-500">{stat.label}</div>
                <div className="text-2xl font-bold">{stat.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-64 bg-neutral-100 rounded-3xl animate-pulse" />
            ))}
          </div>
        ) : projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="group bg-white rounded-3xl border border-neutral-200 overflow-hidden hover:shadow-xl hover:shadow-neutral-200 transition-all"
              >
                <div className="aspect-video bg-neutral-100 relative overflow-hidden">
                  <img 
                    src={project.preview} 
                    alt={project.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <button 
                      onClick={() => navigate(`/editor/${project.id}`)}
                      className="p-3 bg-white text-neutral-900 rounded-2xl hover:bg-neutral-100 transition-all"
                    >
                      <Edit3 size={20} />
                    </button>
                    <button 
                      onClick={() => window.open(`/preview/${project.id}`, '_blank')}
                      className="p-3 bg-white text-neutral-900 rounded-2xl hover:bg-neutral-100 transition-all"
                    >
                      <ExternalLink size={20} />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-lg">{project.name}</h3>
                    <button className="p-1 text-neutral-400 hover:text-neutral-900">
                      <MoreVertical size={18} />
                    </button>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-neutral-500">
                    <Clock size={14} />
                    Updated {new Date(project.updatedAt).toLocaleDateString()}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-neutral-50 rounded-3xl border-2 border-dashed border-neutral-200">
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6">
              <Layout className="text-neutral-400" size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">No websites yet</h3>
            <p className="text-neutral-500 mb-8">Start by creating your first AI-powered website.</p>
            <button 
              onClick={handleCreateNew}
              className="px-6 py-3 bg-neutral-900 text-white rounded-2xl font-semibold hover:bg-neutral-800 transition-all"
            >
              Create New Website
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
