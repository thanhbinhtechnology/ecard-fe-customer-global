import Sidebar from '@/components/layout/Sidebar';
import { MOCK_GUESTS } from '@/lib/constants';
import Link from 'next/link';
import { getInitials } from '@/lib/utils';

export default function GuestListPage() {
  return (
    <div className="flex h-screen bg-background-light overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8 lg:p-12">
        <div className="max-w-6xl mx-auto space-y-8">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <h1 className="text-4xl font-black text-text-main">Danh sách khách mời & phản hồi</h1>
              <p className="text-gray-500 text-lg">Quản lý danh sách khách mời và theo dõi phản hồi trực tiếp.</p>
            </div>
            <div className="flex gap-3">
              <button className="px-6 py-3 bg-white border border-gray-200 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-50 transition-all">
                <span className="material-symbols-outlined text-[20px]">ios_share</span> Xuất CSV
              </button>
              <button className="px-6 py-3 bg-primary text-text-main rounded-xl font-bold flex items-center gap-2 hover:brightness-105 shadow-md transition-all">
                <span className="material-symbols-outlined text-[20px]">add</span> Thêm khách mời
              </button>
            </div>
          </header>

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
             {[
               { label: 'Total Invited', val: '150', icon: 'mail', trend: '+2%' },
               { label: 'Confirmed', val: '85', icon: 'check_circle', trend: '56%' },
               { label: 'Pending', val: '45', icon: 'schedule', trend: 'Awaiting' },
               { label: 'Declined', val: '20', icon: 'cancel', trend: '13%' },
             ].map((s, i) => (
               <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-black text-gray-400 uppercase tracking-widest">{s.label}</span>
                    <span className="material-symbols-outlined text-gray-300">{s.icon}</span>
                  </div>
                  <div className="flex items-baseline justify-between">
                     <span className="text-3xl font-black">{s.val}</span>
                     <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${i === 0 ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-500'}`}>{s.trend}</span>
                  </div>
               </div>
             ))}
          </section>

          <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm">
             <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="relative w-full md:w-80">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                  <input type="text" placeholder="Search guests..." className="w-full pl-10 h-10 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-primary/20 text-sm" />
                </div>
                <div className="flex gap-1 bg-gray-50 p-1 rounded-xl">
                   {['All', 'Attending', 'Pending', 'Declined'].map(tab => (
                     <button key={tab} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${tab === 'All' ? 'bg-white shadow-sm text-text-main' : 'text-gray-400 hover:text-text-main'}`}>{tab}</button>
                   ))}
                </div>
             </div>
             <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead className="bg-gray-50 text-xs font-black text-gray-400 uppercase tracking-widest">
                     <tr>
                        <th className="px-6 py-4">Tên khách mời</th>
                        <th className="px-6 py-4">Trạng thái</th>
                        <th className="px-6 py-4">Số lượng</th>
                        <th className="px-6 py-4">Thực đơn</th>
                        <th className="px-6 py-4">Ngày cập nhật</th>
                        <th className="px-6 py-4 text-right">Hành động</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                     {MOCK_GUESTS.map((g, i) => (
                       <tr key={i} className="hover:bg-gray-50 transition-colors group">
                          <td className="px-6 py-5">
                             <div className="flex items-center gap-3">
                                <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                                   {getInitials(g.name)}
                                </div>
                                <div>
                                   <p className="font-bold text-sm">{g.name}</p>
                                   <p className="text-[10px] text-gray-400 font-medium">{g.email}</p>
                                </div>
                             </div>
                          </td>
                          <td className="px-6 py-5">
                             <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                               g.status === 'Attending' ? 'bg-green-50 text-green-600' :
                               g.status === 'Pending' ? 'bg-orange-50 text-orange-600' :
                               'bg-red-50 text-red-600'
                             }`}>
                                <span className={`size-1.5 rounded-full ${
                                  g.status === 'Attending' ? 'bg-green-500' :
                                  g.status === 'Pending' ? 'bg-orange-500' :
                                  'bg-red-500'
                                }`}></span>
                                {g.status}
                             </span>
                          </td>
                          <td className="px-6 py-5 text-sm text-gray-600">{g.party}</td>
                          <td className="px-6 py-5 text-sm text-gray-600">{g.meal}</td>
                          <td className="px-6 py-5 text-xs text-gray-400">{g.date}</td>
                          <td className="px-6 py-5 text-right">
                            <button className="text-gray-400 hover:text-primary">
                              <span className="material-symbols-outlined">more_vert</span>
                            </button>
                          </td>
                       </tr>
                     ))}
                  </tbody>
               </table>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
}
