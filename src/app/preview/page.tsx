import Link from 'next/link';
import Image from 'next/image';

export default function PreviewPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#fffbf7]">
      <header className="h-16 bg-white/80 backdrop-blur fixed top-0 w-full z-50 border-b border-gray-100 flex items-center justify-between px-6">
        <div className="flex items-center gap-2">
           <span className="material-symbols-outlined text-primary icon-filled">favorite</span>
           <span className="font-bold text-lg">Thiệp Thanh Bình</span>
        </div>
        <Link 
          href="/studio/template/new"
          className="px-6 py-2 bg-text-main text-white rounded-full font-bold text-sm shadow-md hover:bg-black transition-all"
        >
           Back to Editor
        </Link>
      </header>

      <main className="flex-1 pt-16 flex flex-col items-center">
        {/* Guest View Invitation Content */}
        <article className="w-full max-w-[480px] bg-white min-h-screen shadow-2xl relative">
          <section className="h-[600px] relative overflow-hidden">
            <Image 
              src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop" 
              alt="Jane and John"
              fill
              className="object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute bottom-16 left-0 w-full text-center text-white px-8 space-y-4">
              <span className="text-xs font-black uppercase tracking-[0.4em] text-primary">We are getting married</span>
              <h1 className="text-6xl font-serif italic">Jane & John</h1>
              <p className="text-lg opacity-80">October 24, 2024 • Tuscany</p>
            </div>
          </section>

          <section className="p-12 space-y-20">
            {/* Countdown */}
            <div className="grid grid-cols-4 gap-4">
              {[
                { v: '24', l: 'Days' },
                { v: '08', l: 'Hours' },
                { v: '30', l: 'Mins' },
                { v: '00', l: 'Secs' },
              ].map(t => (
                <div key={t.l} className="bg-gray-50 p-4 rounded-2xl flex flex-col items-center gap-1 shadow-inner">
                  <span className="text-2xl font-black">{t.v}</span>
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{t.l}</span>
                </div>
              ))}
            </div>

            {/* Story */}
            <div className="text-center space-y-6">
              <h2 className="text-3xl font-black">Our Story</h2>
              <p className="text-gray-500 leading-relaxed text-lg italic">
                &quot;We met five years ago at a small coffee shop in downtown. It started with a spilled latte and ended with a conversation that lasted until closing time.&quot;
              </p>
            </div>

            {/* Itinerary */}
            <div className="space-y-10">
              <h2 className="text-3xl font-black text-center">Itinerary</h2>
              <div className="space-y-8 relative before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-px before:bg-gray-100">
                {[
                  { icon: 'church', title: 'Ceremony', time: '5:00 PM', desc: 'The Garden Gazebo' },
                  { icon: 'restaurant', title: 'Dinner & Toasts', time: '6:30 PM', desc: 'Grand Ballroom' },
                  { icon: 'music_note', title: 'Party', time: '9:00 PM', desc: 'Terrace Lounge' },
                ].map((step, i) => (
                  <div key={i} className="flex gap-6 relative z-10">
                    <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shadow-sm border border-white shrink-0">
                      <span className="material-symbols-outlined text-[20px]">{step.icon}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{step.title}</h4>
                      <p className="text-primary font-black text-xs uppercase tracking-widest">{step.time}</p>
                      <p className="text-gray-400 text-sm mt-1">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RSVP Button */}
            <div className="text-center">
              <button className="px-12 py-4 bg-primary text-text-main rounded-full font-black text-lg shadow-xl hover:scale-105 transition-transform">
                RSVP Now
              </button>
            </div>
          </section>
        </article>
      </main>
    </div>
  );
}
