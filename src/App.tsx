import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { useAuthStore } from './store/useStore';
import { 
  Layout, 
  Plus, 
  Settings, 
  LogOut, 
  Monitor, 
  Smartphone, 
  Tablet, 
  Save, 
  Rocket, 
  Layers, 
  Palette, 
  Type as TypeIcon,
  ChevronLeft,
  Wand2,
  Trash2,
  GripVertical,
  Menu,
  X,
  User,
  ExternalLink,
  ShoppingBag,
  Briefcase,
  UserCircle,
  Zap,
  Globe,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Pages
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Editor from './pages/Editor';
import Preview from './pages/Preview';

export default function App() {
  const { user } = useAuthStore();

  return (
    <Router>
      <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route 
            path="/dashboard" 
            element={user ? <Dashboard /> : <Navigate to="/" />} 
          />
          <Route 
            path="/editor/:id?" 
            element={user ? <Editor /> : <Navigate to="/" />} 
          />
          <Route path="/preview/:id" element={<Preview />} />
        </Routes>
      </div>
    </Router>
  );
}
