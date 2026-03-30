'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import { TEMPLATES } from '@/lib/constants';

export default function GalleryPage() {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredTemplates = TEMPLATES.filter(t => 
    (activeFilter === 'All' || t.style === activeFilter) &&
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col bg-background-light min-h-screen">
      <Navbar />
      <main className="flex-1 px-4 md:px-10 lg:px-20 py-10 max-w-[1440px] mx-auto w-full space-y-10">
        <header className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h1 className="text-4xl font-black text-text-main">Choose Your Perfect Design</h1>
            <p className="text-gray-500 text-lg">Find a template that tells your unique love story.</p>
          </div>
          <div className="relative w-full md:w-[400px]">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">search</span>
            <input 
              type="text" 
              placeholder="Search templates..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-14 pl-12 rounded-2xl border-gray-200 focus:border-primary focus:ring-primary shadow-sm" 
            />
          </div>
        </header>

        <div className="flex flex-col lg:flex-row gap-10">
          <aside className="w-full lg:w-64 shrink-0 space-y-8">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
               <h3 className="font-black text-lg mb-6">Occasion</h3>
               <div className="space-y-4">
                  {['Wedding', 'Save the Date', 'Bridal Shower', 'Rehearsal Dinner'].map(o => (
                    <label key={o} className="flex items-center gap-3 cursor-pointer group">
                       <input type="checkbox" className="size-5 rounded border-gray-200 text-primary focus:ring-primary" />
                       <span className="text-sm font-bold text-gray-600 group-hover:text-primary transition-colors">{o}</span>
                    </label>
                  ))}
               </div>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
               <h3 className="font-black text-lg mb-6">Style</h3>
               <div className="flex flex-wrap gap-2">
                  {['All', 'Floral', 'Modern', 'Minimalist', 'Luxury', 'Rustic'].map(s => (
                    <button 
                      key={s} 
                      onClick={() => setActiveFilter(s)}
                      className={`px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeFilter === s ? 'bg-primary text-text-main shadow-md' : 'bg-gray-50 text-gray-400 hover:text-primary'}`}
                    >
                      {s}
                    </button>
                  ))}
               </div>
            </div>
          </aside>

          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTemplates.map(t => (
              <div key={t.id} className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-2xl transition-all">
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                   <Image 
                     src={t.image} 
                     alt={t.name} 
                     width={400}
                     height={533}
                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                   />
                   <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3 px-6 text-center">
                      <Link 
                        href="/studio/template/new"
                        className="w-full py-3 bg-primary text-text-main rounded-xl font-black text-sm shadow-xl hover:scale-105 transition-all"
                      >
                        Use Template
                      </Link>
                      <button className="w-full py-3 bg-white/20 backdrop-blur border border-white/40 text-white rounded-xl font-black text-sm hover:bg-white/30 transition-all flex items-center justify-center gap-2">
                         <span className="material-symbols-outlined text-sm">visibility</span> Preview
                      </button>
                   </div>
                   {t.isNew && (
                     <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black text-primary uppercase shadow-md">New</div>
                   )}
                   {t.isPro && (
                     <div className="absolute top-4 right-4 bg-text-main text-white px-3 py-1 rounded-full text-[10px] font-black uppercase shadow-md">Pro</div>
                   )}
                </div>
                <div className="p-6 flex justify-between items-center">
                   <div className="space-y-1">
                      <h4 className="font-bold text-lg truncate w-40">{t.name}</h4>
                      <div className="flex gap-2">
                         {t.category.map(c => (
                           <span key={c} className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{c}</span>
                         ))}
                      </div>
                   </div>
                   <button className="size-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 hover:text-primary transition-all">
                      <span className="material-symbols-outlined">favorite</span>
                   </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
