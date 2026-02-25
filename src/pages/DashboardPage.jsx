import { LayoutDashboard } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <LayoutDashboard className="w-6 h-6 text-primary" />
        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {['Problems Solved', 'Mock Interviews', 'Assessments'].map((label, i) => (
          <div key={label} className="bg-white rounded-xl border border-gray-200 p-5">
            <p className="text-sm text-gray-500">{label}</p>
            <p className="mt-1 text-3xl font-bold text-gray-900">{[42, 7, 3][i]}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 bg-white rounded-xl border border-gray-200 p-6">
        <p className="text-gray-500 text-sm">Your recent activity and progress will appear here.</p>
      </div>
    </div>
  );
}
