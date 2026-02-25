import { BookOpen } from 'lucide-react';

export default function PracticePage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <BookOpen className="w-6 h-6 text-primary" />
        <h2 className="text-2xl font-bold text-gray-900">Practice</h2>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <p className="text-gray-500 text-sm">Browse practice problems by topic, difficulty, and company tags.</p>
      </div>
    </div>
  );
}
