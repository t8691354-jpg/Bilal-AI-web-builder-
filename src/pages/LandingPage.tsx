import React from 'react';
import { motion } from 'motion/react';
import { Wand2, Zap, Globe, Shield, ArrowRight, Layout, Sparkles } from 'lucide-react';
import { useAuthStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';

export default function LandingPage() {
  const { setUser } = useAuthStore();
  const navigate = useNavigate();

  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        // In a real production app, you'd send the authorization code to your backend
        // For this implementation, we'll use the access token to get user info
        const res = await axios.get('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
        });
        
        const userData = res.data;
        setUser({
          sub: userData.sub,
          email: userData.email,
          name: userData.name,
          picture: userData.picture,
        }, tokenResponse.access_token);
        
        navigate('/dashboard');
      } catch (error) {
        console.error('Login Failed:', error);
        alert('Login failed. Please check your Google Client ID configuration.');
      }
    },
    onError: () => {
      console.log('Login Failed');
      alert('Login failed. Make sure you have configured the Google Client ID correctly.');
    },
  });

  const handleGoogleLogin = () => {
    if (!process.env.GOOGLE_CLIENT_ID) {
      alert('Please configure GOOGLE_CLIENT_ID in the Secrets panel first.');
      return;
    }
    login();
  };

  return (
    <div className="relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100/50 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-100/50 rounded-full blur-[120px]" />
      </div>

      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
            <Wand2 size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight">Bilal AI</span>
        </div>
        <div className="flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors">Features</a>
          <a href="#templates" className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors">Templates</a>
          <button 
            onClick={handleGoogleLogin}
            className="px-5 py-2.5 bg-neutral-900 text-white rounded-full text-sm font-medium hover:bg-neutral-800 transition-all shadow-lg shadow-neutral-200"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-32 px-8 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles size={14} />
            Next Gen AI Website Builder
          </div>
          <h1 className="text-6xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">
            Build your dream website <br />
            <span className="text-blue-600">in seconds with AI</span>
          </h1>
          <p className="text-xl text-neutral-500 max-w-2xl mx-auto mb-12 leading-relaxed">
            Stop struggling with complex builders. Just type your vision, and Bilal AI will generate a professional, responsive website tailored to your needs.
          </p>
          <div className="flex items-center justify-center gap-4">
            <button 
              onClick={handleGoogleLogin}
              className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-semibold hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center gap-2 group"
            >
              Start Building Free
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-white border border-neutral-200 text-neutral-900 rounded-2xl font-semibold hover:bg-neutral-50 transition-all">
              View Templates
            </button>
          </div>
        </motion.div>

        {/* Hero Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-24 relative"
        >
          <div className="bg-white rounded-3xl shadow-2xl border border-neutral-100 overflow-hidden aspect-video max-w-5xl mx-auto">
            <img 
              src="https://picsum.photos/seed/dashboard/1200/800" 
              alt="App Preview" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Floating Elements */}
          <div className="absolute -top-12 -right-12 bg-white p-6 rounded-2xl shadow-xl border border-neutral-100 hidden lg:block">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
                <Zap size={18} />
              </div>
              <div className="text-left">
                <div className="text-sm font-bold">AI Generated</div>
                <div className="text-xs text-neutral-400">Ready in 3.2s</div>
              </div>
            </div>
            <div className="w-32 h-2 bg-neutral-100 rounded-full overflow-hidden">
              <div className="w-full h-full bg-green-500" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold tracking-tight mb-4">Everything you need to grow</h2>
            <p className="text-neutral-500">Powerful features to help you build and scale your online presence.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Wand2 className="text-blue-600" />,
                title: "AI Generation",
                desc: "Complete layouts and copy generated specifically for your business niche."
              },
              {
                icon: <Layout className="text-purple-600" />,
                title: "Visual Editor",
                desc: "Intuitive drag-and-drop interface to customize every detail without code."
              },
              {
                icon: <Globe className="text-emerald-600" />,
                title: "SEO Optimized",
                desc: "Built-in SEO tools to ensure your website ranks high on search engines."
              },
              {
                icon: <Zap className="text-amber-600" />,
                title: "Fast Performance",
                desc: "Lightning fast loading speeds for better user experience and conversion."
              },
              {
                icon: <Shield className="text-rose-600" />,
                title: "Secure Hosting",
                desc: "Enterprise-grade security and reliable hosting for your peace of mind."
              },
              {
                icon: <Sparkles className="text-indigo-600" />,
                title: "Custom Themes",
                desc: "Switch between professional themes and fonts with a single click."
              }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-3xl border border-neutral-100 hover:border-blue-100 hover:bg-blue-50/30 transition-all group">
                <div className="w-12 h-12 bg-neutral-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-neutral-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-8 border-t border-neutral-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              <Wand2 size={18} />
            </div>
            <span className="text-lg font-bold tracking-tight">Bilal AI</span>
          </div>
          <div className="flex items-center gap-8 text-sm text-neutral-500">
            <a href="#" className="hover:text-neutral-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-neutral-900 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-neutral-900 transition-colors">Contact</a>
          </div>
          <div className="text-sm text-neutral-400">
            © 2024 Bilal AI Web Builder. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
