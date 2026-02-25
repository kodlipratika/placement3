import { ClipboardList } from 'lucide-react';

export default function AssessmentsPage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <ClipboardList className="w-6 h-6 text-primary" />
        <h2 className="text-2xl font-bold text-gray-900">Assessments</h2>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <p className="text-gray-500 text-sm">Take timed assessments to evaluate your placement readiness.</p>
      </div>
    </div>
  );
}
