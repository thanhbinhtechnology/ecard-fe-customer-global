import Sidebar from '@/components/layout/Sidebar';
import { MOCK_GUESTBOOK_MESSAGES } from '@/lib/constants';

export default function GuestbookPage() {
  return (
    <div className="flex h-screen bg-background-light overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8 lg:p-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          <div className="lg:col-span-2 space-y-8">
            <header className="space-y-2">
              <h1 className="text-4xl font-black text-text-main">Guestbook Management</h1>
              <p className="text-gray-500 text-lg">Manage wishes, approve messages, and reply to your guests.</p>
            </header>

            <section className="flex gap-4 p-2 bg-white rounded-2xl shadow-sm border border-gray-100">
               <button className="px-6 py-2 bg-primary text-text-main rounded-xl font-bold text-sm shadow-md">All Messages</button>
               <button className="px-6 py-2 text-gray-400 font-bold text-sm hover:text-primary transition-all">Pending <span className="ml-1 bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full text-[10px]">1</span></button>
               <button className="px-6 py-2 text-gray-400 font-bold text-sm hover:text-primary transition-all">Hidden</button>
            </section>

            <div className="space-y-6">
               {MOCK_GUESTBOOK_MESSAGES.map((m, i) => (
                 <div key={i} className={`p-8 rounded-3xl border transition-all ${m.status === 'pending' ? 'bg-orange-50/50 border-orange-100 shadow-sm relative' : 'bg-white border-gray-100 shadow-sm'}`}>
                    {m.status === 'pending' && (
                      <div className="absolute top-8 right-8 flex items-center gap-1.5 bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                         <span className="material-symbols-outlined text-xs">schedule</span> Pending
                      </div>
                    )}
                    <div className="flex gap-6">
                       <div className="size-14 rounded-full bg-gray-100 border-2 border-white shadow-md flex items-center justify-center font-black text-gray-400 shrink-0">
                          {m.name[0]}
                       </div>
                       <div className="space-y-4 flex-1">
                          <div>
                             <h4 className="font-bold text-lg">{m.name}</h4>
                             <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{m.time}</p>
                          </div>
                          <p className="text-gray-600 leading-relaxed text-sm">{m.msg}</p>
                          
                          {m.reply && (
                            <div className="bg-primary/5 p-4 rounded-2xl border-l-4 border-primary space-y-1">
                               <p className="text-[10px] font-black text-primary uppercase tracking-widest">You replied:</p>
                               <p className="text-gray-500 text-sm italic">&quot;{m.reply}&quot;</p>
                            </div>
                          )}

                          <div className="flex items-center gap-6 pt-2">
                             <button className="flex items-center gap-1.5 text-gray-400 hover:text-primary text-xs font-bold transition-all"><span className="material-symbols-outlined text-[18px]">reply</span> Reply</button>
                             {m.status === 'pending' ? (
                               <button className="flex items-center gap-1.5 text-green-600 text-xs font-bold"><span className="material-symbols-outlined text-[18px]">check_circle</span> Approve</button>
                             ) : (
                               <button className="flex items-center gap-1.5 text-gray-400 hover:text-red-500 text-xs font-bold"><span className="material-symbols-outlined text-[18px]">visibility_off</span> Hide</button>
                             )}
                             <button className="ml-auto text-gray-300 hover:text-red-500"><span className="material-symbols-outlined">delete</span></button>
                          </div>
                       </div>
                    </div>
                 </div>
               ))}
            </div>
          </div>

          <aside className="space-y-6">
             <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                <h3 className="text-xl font-black">Share Guestbook</h3>
                <p className="text-gray-500 text-sm">Let guests know where to leave their wishes.</p>
                <div className="aspect-square bg-gray-50 rounded-2xl border border-dashed border-gray-200 flex flex-col items-center justify-center p-8 gap-4 group cursor-pointer hover:border-primary transition-all">
                   <div className="size-full bg-gradient-to-br from-gray-100 to-gray-200 rounded animate-pulse"></div>
                </div>
                <div className="flex gap-2">
                   <div className="flex-1 h-12 bg-gray-50 rounded-xl px-4 flex items-center text-xs font-mono text-gray-400 border border-gray-100 truncate">weddingly.com/u/sarah-tom</div>
                   <button className="size-12 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 hover:text-primary transition-all"><span className="material-symbols-outlined text-[20px]">content_copy</span></button>
                </div>
                <button className="w-full py-4 bg-primary text-text-main font-black rounded-2xl shadow-lg shadow-primary/20">Download QR Code</button>
             </div>

             <div className="bg-primary/10 p-8 rounded-3xl border border-primary/20 space-y-3">
                <div className="flex items-center gap-2 text-primary">
                  <span className="material-symbols-outlined icon-filled">lightbulb</span>
                  <h4 className="font-bold text-sm">Pro Tip</h4>
                </div>
                <p className="text-gray-600 text-xs leading-relaxed font-medium">Replying to guests within 24 hours makes them feel appreciated. You can also feature your favorite wishes on the home page.</p>
             </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
