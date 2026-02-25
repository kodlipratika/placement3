import { FolderOpen } from 'lucide-react';

export default function ResourcesPage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <FolderOpen className="w-6 h-6 text-primary" />
        <h2 className="text-2xl font-bold text-gray-900">Resources</h2>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <p className="text-gray-500 text-sm">Curated study materials, cheat sheets, and interview preparation guides.</p>
      </div>
    </div>
  );
}
