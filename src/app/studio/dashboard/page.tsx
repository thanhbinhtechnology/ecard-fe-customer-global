import Link from 'next/link';
import Image from 'next/image';
import Sidebar from '@/components/layout/Sidebar';
import StudioHeader from '@/components/layout/StudioHeader';
import { MOCK_INVITATIONS } from '@/lib/constants';

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-background-light overflow-hidden">
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        <StudioHeader title="Dashboard" />
        <div className="max-w-7xl mx-auto p-4 lg:p-6 space-y-10">
          <h1 className="text-2xl font-black">Dashboard</h1>
          {/* <div className="space-y-2">
            <h1 className="text-3xl font-black text-text-main">Welcome back</h1>
            <p className="text-gray-500 text-lg">Manage your invitations and event details.</p>
          </div>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'Total Views', value: '1,240', trend: '+12%', icon: 'visibility' },
              { label: 'Invitations Created', value: '1', trend: '', icon: 'drafts' },
              { label: 'RSVP Count', value: '85', trend: '56%', icon: 'group' },
            ].map((stat, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-lg transition-all group">
                <div className="flex justify-between items-start mb-6">
                  <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">{stat.label}</span>
                  <div className="size-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <span className="material-symbols-outlined">{stat.icon}</span>
                  </div>
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-black">{stat.value}</span>
                  {stat.trend && <span className="text-green-500 font-bold text-sm">{stat.trend}</span>}
                </div>
              </div>
            ))}
          </section>

          <section className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-black">My Invitations</h2>
              <Link 
                href="/studio/template/new"
                className="flex items-center gap-2 bg-primary text-white font-bold px-6 py-3 rounded-xl shadow-lg hover:brightness-105 transition-transform"
              >
                <span className="material-symbols-outlined">add</span>
                Create New Invitation
              </Link>
            </div>

            {MOCK_INVITATIONS.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MOCK_INVITATIONS.map(inv => (
                  <div key={inv.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200 group">
                    <div className="aspect-video bg-gray-100 relative overflow-hidden">
                       <Image 
                         src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop" 
                         alt={inv.title}
                         width={600}
                         height={400}
                         className="w-full h-full object-cover transition-transform group-hover:scale-110" 
                       />
                       <div className="absolute top-4 right-4 bg-green-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase">
                         {inv.status}
                       </div>
                    </div>
                    <div className="p-6 space-y-4">
                      <h3 className="text-xl font-bold">{inv.title}</h3>
                      <div className="flex justify-between items-center text-sm text-gray-500 font-medium">
                        <span>{inv.date}</span>
                        <div className="flex gap-4">
                          <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">visibility</span>{inv.views}</span>
                          <span className="flex items-center gap-1"><span className="material-symbols-outlined text-xs">group</span>{inv.rsvps}</span>
                        </div>
                      </div>
                      <div className="pt-2 flex gap-2">
                        <Link href="/studio/template/new" className="flex-1 py-3 bg-gray-50 rounded-xl font-bold hover:bg-gray-100 transition-all text-center">Edit</Link>
                        <Link href="/studio/preview" className="flex-1 py-3 bg-gray-50 rounded-xl font-bold hover:bg-gray-200 transition-all text-center">Preview</Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white border-2 border-dashed border-gray-200 rounded-2xl py-20 flex flex-col items-center text-center gap-6">
                <div className="size-20 bg-primary/10 rounded-xl flex items-center justify-center text-primary border border-gray-200">
                  <span className="material-symbols-outlined text-4xl">drafts</span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">Your Journey Starts Here</h3>
                  <p className="text-gray-500 max-w-md">You haven&apos;t created any invitations yet. Browse our premium romantic templates to start designing your perfect day.</p>
                </div>
                <Link href="/studio/template/new" className="bg-text-main text-white font-bold px-8 py-3 rounded-xl hover:opacity-90 transition-all">
                  Create Design
                </Link>
              </div>
            )}
          </section> */}
        </div>
      </main>
    </div>
  );
}
