import Sidebar from '@/components/layout/Sidebar';
import StudioHeader from '@/components/layout/StudioHeader';

export default function ReportsPage() {
  return (
    <div className="flex h-screen bg-background-light overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <StudioHeader title="Báo cáo" />
        <div className="max-w-6xl mx-auto p-8 lg:p-12">
          <h1 className="text-2xl font-black mb-4">Báo cáo</h1>
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-gray-600">
            Trang trống để hiển thị báo cáo.
          </div>
        </div>
      </main>
    </div>
  );
}
