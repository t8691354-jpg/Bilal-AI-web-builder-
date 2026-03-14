import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Wand2, 
  Save, 
  Rocket, 
  Monitor, 
  Tablet, 
  Smartphone, 
  Plus, 
  Settings, 
  ChevronLeft,
  Layers,
  Palette,
  Type as TypeIcon,
  Trash2,
  GripVertical,
  Sparkles,
  RefreshCw,
  Eye,
  X
} from 'lucide-react';
import { useBuilderStore } from '../store/useStore';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
import { generateWebsiteStructure, regenerateSectionContent } from '../services/geminiService';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

// Sortable Item Component
function SortableSection({ section, onEdit, onRemove }: any) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: section.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : 1,
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style}
      className={`group relative p-4 bg-white border border-neutral-200 rounded-2xl mb-3 hover:border-blue-300 transition-all ${isDragging ? 'opacity-50 shadow-lg' : ''}`}
    >
      <div className="flex items-center gap-3">
        <div {...attributes} {...listeners} className="cursor-grab text-neutral-400 hover:text-neutral-600">
          <GripVertical size={18} />
        </div>
        <div className="flex-1">
          <div className="text-sm font-bold capitalize">{section.type}</div>
          <div className="text-xs text-neutral-400 truncate max-w-[150px]">
            {section.content.title || section.content.copyright || 'No title'}
          </div>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={() => onEdit(section)} className="p-1.5 text-neutral-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
            <Settings size={16} />
          </button>
          <button onClick={() => onRemove(section.id)} className="p-1.5 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Editor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentProject, addSection, removeSection, reorderSections, updateSection, updateTheme } = useBuilderStore();
  const [viewMode, setViewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [activeTab, setActiveTab] = useState<'sections' | 'theme' | 'ai'>('ai');
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedSection, setSelectedSection] = useState<any>(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const oldIndex = currentProject.data.sections.findIndex((s) => s.id === active.id);
      const newIndex = currentProject.data.sections.findIndex((s) => s.id === over.id);
      reorderSections(arrayMove(currentProject.data.sections, oldIndex, newIndex));
    }
  };

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    try {
      const structure = await generateWebsiteStructure(prompt);
      // Replace current sections with generated ones
      reorderSections(structure.sections);
      setActiveTab('sections');
    } catch (error) {
      console.error('Generation failed');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRegenerate = async (section: any) => {
    setIsGenerating(true);
    try {
      const newContent = await regenerateSectionContent(section.type, section.content);
      updateSection(section.id, newContent);
    } catch (error) {
      console.error('Regeneration failed');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-neutral-100 overflow-hidden">
      {/* Top Bar */}
      <header className="h-14 bg-white border-b border-neutral-200 px-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-neutral-100 rounded-lg">
            <ChevronLeft size={20} />
          </button>
          <div className="h-6 w-px bg-neutral-200" />
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm">{currentProject.name}</span>
            <span className="px-2 py-0.5 bg-neutral-100 text-[10px] font-bold uppercase tracking-wider rounded text-neutral-500">Draft</span>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-neutral-100 p-1 rounded-xl">
          <button 
            onClick={() => setViewMode('desktop')}
            className={`p-1.5 rounded-lg transition-all ${viewMode === 'desktop' ? 'bg-white shadow-sm text-blue-600' : 'text-neutral-500 hover:text-neutral-900'}`}
          >
            <Monitor size={18} />
          </button>
          <button 
            onClick={() => setViewMode('tablet')}
            className={`p-1.5 rounded-lg transition-all ${viewMode === 'tablet' ? 'bg-white shadow-sm text-blue-600' : 'text-neutral-500 hover:text-neutral-900'}`}
          >
            <Tablet size={18} />
          </button>
          <button 
            onClick={() => setViewMode('mobile')}
            className={`p-1.5 rounded-lg transition-all ${viewMode === 'mobile' ? 'bg-white shadow-sm text-blue-600' : 'text-neutral-500 hover:text-neutral-900'}`}
          >
            <Smartphone size={18} />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-all">
            <Save size={18} />
            Save
          </button>
          <button 
            onClick={() => window.open(`/preview/${id || 'temp'}`, '_blank')}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-neutral-900 text-white rounded-xl hover:bg-neutral-800 transition-all shadow-lg shadow-neutral-200"
          >
            <Rocket size={18} />
            Publish
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-80 bg-white border-r border-neutral-200 flex flex-col z-10">
          <div className="flex border-b border-neutral-200">
            <button 
              onClick={() => setActiveTab('ai')}
              className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${activeTab === 'ai' ? 'border-blue-600 text-blue-600' : 'border-transparent text-neutral-400 hover:text-neutral-600'}`}
            >
              <div className="flex items-center justify-center gap-2">
                <Wand2 size={14} />
                AI Builder
              </div>
            </button>
            <button 
              onClick={() => setActiveTab('sections')}
              className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${activeTab === 'sections' ? 'border-blue-600 text-blue-600' : 'border-transparent text-neutral-400 hover:text-neutral-600'}`}
            >
              <div className="flex items-center justify-center gap-2">
                <Layers size={14} />
                Sections
              </div>
            </button>
            <button 
              onClick={() => setActiveTab('theme')}
              className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${activeTab === 'theme' ? 'border-blue-600 text-blue-600' : 'border-transparent text-neutral-400 hover:text-neutral-600'}`}
            >
              <div className="flex items-center justify-center gap-2">
                <Palette size={14} />
                Theme
              </div>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'ai' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold mb-2">Generate Website</h3>
                  <p className="text-xs text-neutral-500 mb-4">Describe your business and Bilal AI will build it for you.</p>
                  <textarea 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g. A modern coffee shop in London called 'The Bean' with a minimalist aesthetic..."
                    className="w-full h-32 p-4 bg-neutral-50 border border-neutral-200 rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                  />
                  <button 
                    onClick={handleGenerate}
                    disabled={isGenerating || !prompt}
                    className="w-full mt-4 py-3 bg-blue-600 text-white rounded-2xl font-bold text-sm hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-2"
                  >
                    {isGenerating ? <RefreshCw size={18} className="animate-spin" /> : <Sparkles size={18} />}
                    Generate Website
                  </button>
                </div>
                <div className="pt-6 border-t border-neutral-100">
                  <h3 className="text-sm font-bold mb-4">Templates</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {['Business', 'Portfolio', 'Startup', 'Agency', 'Blog', 'E-commerce'].map((t) => (
                      <button key={t} className="p-3 text-xs font-medium bg-neutral-50 border border-neutral-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all text-left">
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'sections' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold">Page Structure</h3>
                  <button 
                    onClick={() => addSection('hero')}
                    className="p-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-all"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                
                <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                  <SortableContext items={currentProject.data.sections.map(s => s.id)} strategy={verticalListSortingStrategy}>
                    {currentProject.data.sections.map((section) => (
                      <SortableSection 
                        key={section.id} 
                        section={section} 
                        onEdit={setSelectedSection}
                        onRemove={removeSection}
                      />
                    ))}
                  </SortableContext>
                </DndContext>

                {currentProject.data.sections.length === 0 && (
                  <div className="text-center py-12 border-2 border-dashed border-neutral-100 rounded-3xl">
                    <Layers size={32} className="mx-auto text-neutral-200 mb-4" />
                    <p className="text-xs text-neutral-400">No sections added yet.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'theme' && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-sm font-bold mb-4">Color Palette</h3>
                  <div className="grid grid-cols-5 gap-3">
                    {['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'].map((color) => (
                      <button 
                        key={color}
                        onClick={() => updateTheme({ primary: color })}
                        className={`w-full aspect-square rounded-full border-2 transition-all ${currentProject.data.theme.primary === color ? 'border-neutral-900 scale-110' : 'border-transparent hover:scale-105'}`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-bold mb-4">Typography</h3>
                  <div className="space-y-2">
                    {['Inter', 'Space Grotesk', 'Playfair Display', 'JetBrains Mono'].map((font) => (
                      <button 
                        key={font}
                        onClick={() => updateTheme({ font })}
                        className={`w-full p-3 text-left rounded-xl border transition-all ${currentProject.data.theme.font === font ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-neutral-50 border-neutral-200 text-neutral-600 hover:border-neutral-300'}`}
                        style={{ fontFamily: font }}
                      >
                        {font}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-bold mb-4">Appearance</h3>
                  <div className="flex p-1 bg-neutral-100 rounded-xl">
                    <button 
                      onClick={() => updateTheme({ mode: 'light' })}
                      className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${currentProject.data.theme.mode === 'light' ? 'bg-white shadow-sm' : 'text-neutral-500'}`}
                    >
                      Light
                    </button>
                    <button 
                      onClick={() => updateTheme({ mode: 'dark' })}
                      className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${currentProject.data.theme.mode === 'dark' ? 'bg-white shadow-sm' : 'text-neutral-500'}`}
                    >
                      Dark
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Main Preview Area */}
        <main className="flex-1 relative overflow-hidden flex flex-col items-center p-8">
          <div 
            className={`bg-white shadow-2xl transition-all duration-500 overflow-y-auto overflow-x-hidden ${
              viewMode === 'desktop' ? 'w-full h-full rounded-2xl' : 
              viewMode === 'tablet' ? 'w-[768px] h-full rounded-2xl' : 
              'w-[375px] h-full rounded-2xl'
            }`}
            style={{ fontFamily: currentProject.data.theme.font }}
          >
            {currentProject.data.sections.length > 0 ? (
              currentProject.data.sections.map((section) => (
                <div key={section.id} className="relative group/section">
                  <SectionRenderer section={section} theme={currentProject.data.theme} />
                  <div className="absolute inset-0 border-2 border-transparent group-hover/section:border-blue-400 pointer-events-none transition-all" />
                  <div className="absolute top-4 right-4 opacity-0 group-hover/section:opacity-100 transition-opacity flex gap-2">
                    <button 
                      onClick={() => handleRegenerate(section)}
                      className="p-2 bg-white shadow-lg rounded-xl text-blue-600 hover:bg-blue-50 transition-all"
                      title="Regenerate with AI"
                    >
                      <RefreshCw size={16} className={isGenerating ? 'animate-spin' : ''} />
                    </button>
                    <button 
                      onClick={() => setSelectedSection(section)}
                      className="p-2 bg-white shadow-lg rounded-xl text-neutral-600 hover:bg-neutral-100 transition-all"
                    >
                      <Settings size={16} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-12">
                <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center text-blue-600 mb-8">
                  <Wand2 size={40} />
                </div>
                <h2 className="text-3xl font-bold mb-4">Start your AI journey</h2>
                <p className="text-neutral-500 max-w-md">Use the AI Builder in the sidebar to generate your website or add sections manually to get started.</p>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Section Editor Modal */}
      <AnimatePresence>
        {selectedSection && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-8 bg-black/20 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
                <h3 className="font-bold text-lg capitalize">Edit {selectedSection.type}</h3>
                <button onClick={() => setSelectedSection(null)} className="p-2 hover:bg-neutral-100 rounded-xl transition-all">
                  <X size={20} />
                </button>
              </div>
              <div className="p-8 space-y-6 max-h-[60vh] overflow-y-auto">
                {Object.entries(selectedSection.content).map(([key, value]: [string, any]) => (
                  <div key={key}>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">{key}</label>
                    {typeof value === 'string' ? (
                      <textarea 
                        value={value}
                        onChange={(e) => updateSection(selectedSection.id, { [key]: e.target.value })}
                        className="w-full p-4 bg-neutral-50 border border-neutral-200 rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      />
                    ) : (
                      <div className="p-4 bg-neutral-50 rounded-2xl text-xs text-neutral-400 italic">
                        Complex data structure. Use AI to regenerate or edit in full mode.
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="p-6 bg-neutral-50 flex justify-end gap-3">
                <button 
                  onClick={() => setSelectedSection(null)}
                  className="px-6 py-2.5 font-bold text-sm text-neutral-600 hover:text-neutral-900 transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => setSelectedSection(null)}
                  className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-sm hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
                >
                  Save Changes
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Section Renderer Component
function SectionRenderer({ section, theme }: any) {
  const { type, content } = section;
  const isDark = theme.mode === 'dark';
  
  const baseClasses = cn(
    "py-20 px-8 transition-colors duration-500",
    isDark ? "bg-neutral-900 text-white" : "bg-white text-neutral-900"
  );

  switch (type) {
    case 'hero':
      return (
        <section className={cn(baseClasses, "text-center min-h-[60vh] flex flex-col justify-center")}>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">{content.title}</h1>
          <p className="text-xl opacity-70 max-w-2xl mx-auto mb-10 leading-relaxed">{content.subtitle}</p>
          <button 
            className="px-8 py-4 rounded-2xl font-bold transition-all shadow-xl"
            style={{ backgroundColor: theme.primary, color: '#fff' }}
          >
            {content.cta}
          </button>
        </section>
      );
    case 'about':
      return (
        <section className={baseClasses}>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">{content.title}</h2>
            <p className="text-lg opacity-70 leading-relaxed">{content.text}</p>
          </div>
        </section>
      );
    case 'services':
    case 'features':
      return (
        <section className={baseClasses}>
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">{content.title}</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {content.items?.map((item: any, i: number) => (
                <div key={i} className={cn("p-8 rounded-3xl border transition-all", isDark ? "border-neutral-800 bg-neutral-800/50" : "border-neutral-100 bg-neutral-50")}>
                  <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                  <p className="opacity-70 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    case 'testimonials':
      return (
        <section className={cn(baseClasses, "bg-neutral-50", isDark && "bg-neutral-800")}>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-12">{content.title}</h2>
            <div className="space-y-8">
              {content.items?.map((item: any, i: number) => (
                <div key={i} className="italic text-2xl opacity-80">
                  "{item.text}"
                  <div className="mt-4 text-sm font-bold not-italic opacity-100">— {item.name}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    case 'pricing':
      return (
        <section className={baseClasses}>
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">{content.title}</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {content.plans?.map((plan: any, i: number) => (
                <div key={i} className={cn("p-8 rounded-3xl border flex flex-col", isDark ? "border-neutral-800" : "border-neutral-100")}>
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="text-4xl font-bold mb-6">{plan.price}<span className="text-sm opacity-50">/mo</span></div>
                  <button 
                    className="mt-auto w-full py-3 rounded-xl font-bold transition-all"
                    style={{ backgroundColor: theme.primary, color: '#fff' }}
                  >
                    Get Started
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    case 'contact':
      return (
        <section className={baseClasses}>
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">{content.title}</h2>
            <p className="text-lg opacity-70 mb-8">Reach out to us at <span className="font-bold">{content.email}</span></p>
            <div className="space-y-4">
              <input type="text" placeholder="Name" className={cn("w-full p-4 rounded-xl border", isDark ? "bg-neutral-800 border-neutral-700" : "bg-neutral-50 border-neutral-200")} />
              <input type="email" placeholder="Email" className={cn("w-full p-4 rounded-xl border", isDark ? "bg-neutral-800 border-neutral-700" : "bg-neutral-50 border-neutral-200")} />
              <textarea placeholder="Message" className={cn("w-full p-4 rounded-xl border h-32", isDark ? "bg-neutral-800 border-neutral-700" : "bg-neutral-50 border-neutral-200")} />
              <button 
                className="w-full py-4 rounded-xl font-bold transition-all"
                style={{ backgroundColor: theme.primary, color: '#fff' }}
              >
                Send Message
              </button>
            </div>
          </div>
        </section>
      );
    case 'products':
      return (
        <section className={baseClasses}>
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">{content.title}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {content.items?.map((item: any, i: number) => (
                <div key={i} className={cn("rounded-3xl border overflow-hidden", isDark ? "border-neutral-800" : "border-neutral-100")}>
                  <img src={item.image} alt={item.name} className="w-full aspect-square object-cover" referrerPolicy="no-referrer" />
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                    <div className="text-lg font-bold text-blue-600 mb-4">{item.price}</div>
                    <button className="w-full py-2 bg-neutral-900 text-white rounded-xl text-sm font-bold">Add to Cart</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    case 'footer':
      return (
        <footer className={cn("py-12 px-8 border-t transition-colors duration-500", isDark ? "bg-neutral-900 border-neutral-800 text-neutral-400" : "bg-white border-neutral-100 text-neutral-500")}>
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <div className="font-bold text-neutral-900 dark:text-white">Bilal AI</div>
            <div className="text-sm">{content.copyright}</div>
          </div>
        </footer>
      );
    default:
      return <div className="p-8 text-center text-neutral-400">Section type "{type}" not implemented yet.</div>;
  }
}
