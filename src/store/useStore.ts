import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  sub: string;
  email: string;
  name: string;
  picture: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  setUser: (user: User | null, token: string | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      setUser: (user, token) => set({ user, token }),
      logout: () => set({ user: null, token: null }),
    }),
    {
      name: 'auth-storage',
    }
  )
);

interface WebsiteSection {
  id: string;
  type: 'hero' | 'about' | 'services' | 'features' | 'testimonials' | 'pricing' | 'blog' | 'contact' | 'footer' | 'products';
  content: any;
}

interface WebsiteData {
  theme: {
    primary: string;
    font: string;
    mode: 'light' | 'dark';
  };
  sections: WebsiteSection[];
}

interface BuilderState {
  currentProject: {
    id: string | null;
    name: string;
    data: WebsiteData;
  };
  setProject: (project: any) => void;
  updateSection: (id: string, content: any) => void;
  addSection: (type: WebsiteSection['type'], index?: number) => void;
  removeSection: (id: string) => void;
  reorderSections: (sections: WebsiteSection[]) => void;
  updateTheme: (theme: Partial<WebsiteData['theme']>) => void;
}

export const useBuilderStore = create<BuilderState>((set) => ({
  currentProject: {
    id: null,
    name: 'Untitled Website',
    data: {
      theme: {
        primary: '#3b82f6',
        font: 'Inter',
        mode: 'light',
      },
      sections: [],
    },
  },
  setProject: (project) => set({ currentProject: project }),
  updateSection: (id, content) => set((state) => ({
    currentProject: {
      ...state.currentProject,
      data: {
        ...state.currentProject.data,
        sections: state.currentProject.data.sections.map((s) => 
          s.id === id ? { ...s, content: { ...s.content, ...content } } : s
        ),
      },
    },
  })),
  addSection: (type, index) => set((state) => {
    const newSection: WebsiteSection = {
      id: Math.random().toString(36).substring(7),
      type,
      content: getDefaultContent(type),
    };
    const newSections = [...state.currentProject.data.sections];
    if (typeof index === 'number') {
      newSections.splice(index, 0, newSection);
    } else {
      newSections.push(newSection);
    }
    return {
      currentProject: {
        ...state.currentProject,
        data: {
          ...state.currentProject.data,
          sections: newSections,
        },
      },
    };
  }),
  removeSection: (id) => set((state) => ({
    currentProject: {
      ...state.currentProject,
      data: {
        ...state.currentProject.data,
        sections: state.currentProject.data.sections.filter((s) => s.id !== id),
      },
    },
  })),
  reorderSections: (sections) => set((state) => ({
    currentProject: {
      ...state.currentProject,
      data: {
        ...state.currentProject.data,
        sections,
      },
    },
  })),
  updateTheme: (theme) => set((state) => ({
    currentProject: {
      ...state.currentProject,
      data: {
        ...state.currentProject.data,
        theme: { ...state.currentProject.data.theme, ...theme },
      },
    },
  })),
}));

function getDefaultContent(type: WebsiteSection['type']) {
  switch (type) {
    case 'hero':
      return { title: 'Welcome to Our Website', subtitle: 'The best solution for your business', cta: 'Get Started' };
    case 'about':
      return { title: 'About Us', text: 'We are a dedicated team of professionals...' };
    case 'services':
      return { title: 'Our Services', items: [{ title: 'Web Design', desc: 'Beautiful and functional' }] };
    case 'features':
      return { title: 'Features', items: [{ title: 'Fast', desc: 'Optimized for speed' }] };
    case 'testimonials':
      return { title: 'Testimonials', items: [{ name: 'John Doe', text: 'Amazing service!' }] };
    case 'pricing':
      return { title: 'Pricing', plans: [{ name: 'Basic', price: '$19' }] };
    case 'blog':
      return { title: 'Latest News', posts: [{ title: 'Hello World', date: '2024-03-14' }] };
    case 'contact':
      return { title: 'Contact Us', email: 'hello@example.com' };
    case 'products':
      return { 
        title: 'Our Products', 
        items: [
          { id: '1', name: 'Premium Coffee Beans', price: '$24.99', image: 'https://picsum.photos/seed/coffee/400/400' },
          { id: '2', name: 'Espresso Machine', price: '$299.00', image: 'https://picsum.photos/seed/espresso/400/400' }
        ] 
      };
    case 'footer':
      return { copyright: '© 2024 Bilal AI Web Builder' };
    default:
      return {};
  }
}
