import React from 'react';
import { useParams } from 'react-router-dom';
import { useBuilderStore } from '../store/useStore';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Preview() {
  const { currentProject } = useBuilderStore();
  const { theme, sections } = currentProject.data;
  const isDark = theme.mode === 'dark';

  return (
    <div 
      className={cn("min-h-screen transition-colors duration-500", isDark ? "bg-neutral-900 text-white" : "bg-white text-neutral-900")}
      style={{ fontFamily: theme.font }}
    >
      {sections.map((section) => (
        <SectionRenderer key={section.id} section={section} theme={theme} />
      ))}
    </div>
  );
}

function SectionRenderer({ section, theme }: any) {
  const { type, content } = section;
  const isDark = theme.mode === 'dark';
  
  const baseClasses = cn(
    "py-24 px-8 transition-colors duration-500",
    isDark ? "bg-neutral-900 text-white" : "bg-white text-neutral-900"
  );

  switch (type) {
    case 'hero':
      return (
        <section className={cn(baseClasses, "text-center min-h-[80vh] flex flex-col justify-center")}>
          <div className="max-w-5xl mx-auto">
            <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight tracking-tight">{content.title}</h1>
            <p className="text-2xl opacity-70 max-w-3xl mx-auto mb-12 leading-relaxed">{content.subtitle}</p>
            <button 
              className="px-10 py-5 rounded-2xl font-bold text-lg transition-all shadow-2xl hover:scale-105 active:scale-95"
              style={{ backgroundColor: theme.primary, color: '#fff' }}
            >
              {content.cta}
            </button>
          </div>
        </section>
      );
    case 'about':
      return (
        <section className={baseClasses}>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8">{content.title}</h2>
            <p className="text-xl opacity-70 leading-relaxed">{content.text}</p>
          </div>
        </section>
      );
    case 'services':
    case 'features':
      return (
        <section className={baseClasses}>
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-16 text-center">{content.title}</h2>
            <div className="grid md:grid-cols-3 gap-12">
              {content.items?.map((item: any, i: number) => (
                <div key={i} className={cn("p-10 rounded-[2rem] border transition-all", isDark ? "border-neutral-800 bg-neutral-800/30" : "border-neutral-100 bg-neutral-50")}>
                  <h3 className="text-2xl font-bold mb-6">{item.title}</h3>
                  <p className="text-lg opacity-70 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    case 'testimonials':
      return (
        <section className={cn(baseClasses, "bg-neutral-50", isDark && "bg-neutral-800/50")}>
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-16">{content.title}</h2>
            <div className="grid gap-12">
              {content.items?.map((item: any, i: number) => (
                <div key={i} className="relative">
                  <div className="text-3xl md:text-4xl font-medium opacity-90 leading-snug">
                    "{item.text}"
                  </div>
                  <div className="mt-8 text-lg font-bold opacity-100">— {item.name}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    case 'pricing':
      return (
        <section className={baseClasses}>
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-16 text-center">{content.title}</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {content.plans?.map((plan: any, i: number) => (
                <div key={i} className={cn("p-10 rounded-[2.5rem] border flex flex-col", isDark ? "border-neutral-800" : "border-neutral-100")}>
                  <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                  <div className="text-5xl font-bold mb-8">{plan.price}<span className="text-lg opacity-50 font-normal">/mo</span></div>
                  <ul className="space-y-4 mb-10 opacity-70">
                    <li>✓ Premium Support</li>
                    <li>✓ Custom Domain</li>
                    <li>✓ AI Generation</li>
                  </ul>
                  <button 
                    className="mt-auto w-full py-4 rounded-2xl font-bold transition-all hover:opacity-90"
                    style={{ backgroundColor: theme.primary, color: '#fff' }}
                  >
                    Select Plan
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
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8">{content.title}</h2>
            <p className="text-xl opacity-70 mb-12">Reach out to us at <span className="font-bold underline decoration-2 underline-offset-4">{content.email}</span></p>
            <div className="space-y-6 text-left">
              <div className="grid md:grid-cols-2 gap-6">
                <input type="text" placeholder="Name" className={cn("w-full p-5 rounded-2xl border outline-none focus:ring-2 focus:ring-blue-500 transition-all", isDark ? "bg-neutral-800 border-neutral-700" : "bg-neutral-50 border-neutral-200")} />
                <input type="email" placeholder="Email" className={cn("w-full p-5 rounded-2xl border outline-none focus:ring-2 focus:ring-blue-500 transition-all", isDark ? "bg-neutral-800 border-neutral-700" : "bg-neutral-50 border-neutral-200")} />
              </div>
              <textarea placeholder="Message" className={cn("w-full p-5 rounded-2xl border h-40 outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none", isDark ? "bg-neutral-800 border-neutral-700" : "bg-neutral-50 border-neutral-200")} />
              <button 
                className="w-full py-5 rounded-2xl font-bold text-lg transition-all shadow-xl hover:opacity-90"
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
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-16 text-center">{content.title}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
              {content.items?.map((item: any, i: number) => (
                <div key={i} className={cn("rounded-[2.5rem] border overflow-hidden transition-all hover:shadow-2xl hover:-translate-y-2", isDark ? "border-neutral-800 bg-neutral-800/30" : "border-neutral-100 bg-neutral-50")}>
                  <img src={item.image} alt={item.name} className="w-full aspect-square object-cover" referrerPolicy="no-referrer" />
                  <div className="p-10">
                    <h3 className="text-2xl font-bold mb-3">{item.name}</h3>
                    <div className="text-2xl font-bold text-blue-600 mb-8">{item.price}</div>
                    <button className="w-full py-4 bg-neutral-900 text-white rounded-2xl font-bold transition-all hover:bg-neutral-800">Add to Cart</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    case 'footer':
      return (
        <footer className={cn("py-16 px-8 border-t transition-colors duration-500", isDark ? "bg-neutral-900 border-neutral-800 text-neutral-400" : "bg-white border-neutral-100 text-neutral-500")}>
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                <span className="font-bold">B</span>
              </div>
              <span className="text-xl font-bold text-neutral-900 dark:text-white">Bilal AI</span>
            </div>
            <div className="flex gap-8 text-sm font-medium">
              <a href="#" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-neutral-900 dark:hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-neutral-900 dark:hover:text-white transition-colors">GitHub</a>
            </div>
            <div className="text-sm">{content.copyright}</div>
          </div>
        </footer>
      );
    default:
      return null;
  }
}
